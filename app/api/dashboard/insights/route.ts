import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const supabase = await createServerSupabaseClient();
    const businessId = getBusinessIdFromRequest(request);

    // Try to get cached insights first (less than 24h old)
    let cachedQuery = supabase
      .from("ai_insights")
      .select("*")
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(10);

    if (businessId) {
      cachedQuery = cachedQuery.eq("business_id", businessId);
    }

    const { data: cachedInsights } = await cachedQuery;

    if (cachedInsights && cachedInsights.length > 0) {
      return NextResponse.json({ success: true, data: cachedInsights, cached: true });
    }

    // Generate fresh insights
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    let tasksQuery = supabase.from("tasks").select("status, priority, due_date, updated_at, created_at");
    let meetingsQuery = supabase.from("meetings").select("id").gte("date", thirtyDaysAgo.toISOString());
    let contactsQuery = supabase.from("contacts").select("id").gte("created_at", thirtyDaysAgo.toISOString());

    if (businessId) {
      tasksQuery = tasksQuery.eq("business_id", businessId);
      meetingsQuery = meetingsQuery.eq("business_id", businessId);
      contactsQuery = contactsQuery.eq("business_id", businessId);
    }

    const { data: allTasks } = await tasksQuery;
    const { data: meetings } = await meetingsQuery;
    const { data: contacts } = await contactsQuery;

    const tasks = allTasks ?? [];
    const completed = tasks.filter((t) => t.status === "done" && new Date(t.updated_at) >= thirtyDaysAgo);
    const created = tasks.filter((t) => new Date(t.created_at) >= thirtyDaysAgo);
    const overdue = tasks.filter((t) => t.due_date && new Date(t.due_date) < now && t.status !== "done");
    const highPriorityStale = tasks.filter((t) =>
      t.priority === "high" && t.status !== "done" &&
      (now.getTime() - new Date(t.updated_at).getTime()) > 5 * 24 * 60 * 60 * 1000
    );

    const metricsContext = `
Metricas dos ultimos 30 dias:
- Tarefas concluidas: ${completed.length}
- Tarefas criadas: ${created.length}
- Tarefas atrasadas agora: ${overdue.length}
- Tarefas de alta prioridade paradas (5+ dias): ${highPriorityStale.length}
- Total de tarefas no sistema: ${tasks.length}
- Reunioes realizadas: ${meetings?.length ?? 0}
- Novos contatos CRM: ${contacts?.length ?? 0}
- Tarefas a fazer: ${tasks.filter((t) => t.status === "todo").length}
- Tarefas em andamento: ${tasks.filter((t) => t.status === "in-progress").length}
`;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ success: false, error: "GEMINI_API_KEY nao configurada" }, { status: 500 });
    }

    const client = new GoogleGenerativeAI(apiKey);
    const model = client.getGenerativeModel({
      model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: 2048,
      },
    });

    const prompt = `Voce e um analista de produtividade. Baseado nas metricas abaixo, gere de 3 a 5 insights em portugues do Brasil.

${metricsContext}

Responda APENAS com um JSON array. Cada item deve ter:
- "type": "alerta" | "tendencia" | "conquista" | "sugestao"
- "title": titulo curto (max 60 chars)
- "description": descricao em 1-2 frases
- "severity": "info" | "warning" | "critical"
- "recommendation": acao recomendada em 1 frase

Exemplos de insights relevantes:
- Alertar sobre tarefas atrasadas ou paradas
- Destacar conquistas (muitas tarefas concluidas)
- Sugerir melhorias baseadas nos dados
- Identificar tendencias (crescimento ou queda)`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const insights = JSON.parse(text);

    // Save insights to database with 24h expiry
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();

    if (Array.isArray(insights) && insights.length > 0) {
      const rows = insights.map((insight: { type: string; title: string; description: string; severity: string; recommendation: string }) => ({
        type: insight.type,
        title: insight.title,
        description: insight.description,
        severity: insight.severity,
        recommendation: insight.recommendation,
        expires_at: expiresAt,
      }));

      // Delete old insights and insert new ones
      await supabase.from("ai_insights").delete().lt("expires_at", now.toISOString());
      await supabase.from("ai_insights").insert(rows);
    }

    return NextResponse.json({ success: true, data: insights, cached: false });
  } catch (error) {
    console.error("[GET /api/dashboard/insights]", error);
    return NextResponse.json({ success: false, error: "Erro ao gerar insights" }, { status: 500 });
  }
}

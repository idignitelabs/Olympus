import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { subWeeks } from "date-fns";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const { id } = await params;
    const supabase = await createServerSupabaseClient();

    // Fetch project
    const { data: project, error: projectError } = await supabase
      .from("projects")
      .select("id, name")
      .eq("id", id)
      .single();

    if (projectError || !project) {
      return NextResponse.json({ success: false, error: "Projeto nao encontrado" }, { status: 404 });
    }

    // Fetch all project tasks
    const { data: tasks } = await supabase
      .from("tasks")
      .select("id, status, priority, due_date, created_at, updated_at")
      .eq("project_id", id);

    const allTasks = tasks ?? [];
    const remaining = allTasks.filter((t) => t.status !== "done");
    const completed = allTasks.filter((t) => t.status === "done");

    // Calculate velocity (completed tasks per week over last 4 weeks)
    const now = new Date();
    const weeklyVelocity: number[] = [];

    for (let i = 0; i < 4; i++) {
      const weekStart = subWeeks(now, i + 1);
      const weekEnd = subWeeks(now, i);
      const count = completed.filter((t) => {
        const d = new Date(t.updated_at);
        return d >= weekStart && d < weekEnd;
      }).length;
      weeklyVelocity.push(count);
    }

    const avgVelocity = weeklyVelocity.reduce((a, b) => a + b, 0) / weeklyVelocity.length;
    const weeksRemaining = avgVelocity > 0 ? Math.ceil(remaining.length / avgVelocity) : null;
    const estimatedDate = weeksRemaining
      ? new Date(now.getTime() + weeksRemaining * 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
      : null;

    // Determine confidence
    const velocityVariance = weeklyVelocity.reduce((sum, v) => sum + Math.pow(v - avgVelocity, 2), 0) / weeklyVelocity.length;
    const hasEnoughData = completed.length >= 4;
    let confidence: "alta" | "media" | "baixa" = "baixa";
    if (hasEnoughData && velocityVariance < 2) confidence = "alta";
    else if (hasEnoughData) confidence = "media";

    // Use AI for qualitative analysis
    const apiKey = process.env.GEMINI_API_KEY;
    let riskFactors: string[] = [];
    let recommendations: string[] = [];

    if (apiKey) {
      const client = new GoogleGenerativeAI(apiKey);
      const model = client.getGenerativeModel({
        model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
        generationConfig: { responseMimeType: "application/json", maxOutputTokens: 1024 },
      });

      const overdue = remaining.filter((t) => t.due_date && new Date(t.due_date) < now);
      const highPriority = remaining.filter((t) => t.priority === "high");

      const prompt = `Analise o projeto "${project.name}" e forneca fatores de risco e recomendacoes em portugues.

Dados:
- Tarefas restantes: ${remaining.length}
- Tarefas concluidas: ${completed.length}
- Velocidade media: ${avgVelocity.toFixed(1)} tarefas/semana
- Tarefas atrasadas: ${overdue.length}
- Tarefas alta prioridade pendentes: ${highPriority.length}
- Previsao: ${weeksRemaining ? `${weeksRemaining} semanas` : "insuficiente"}
- Confianca: ${confidence}

Responda com JSON: { "riskFactors": ["fator1", "fator2"], "recommendations": ["rec1", "rec2"] }
Maximo 3 itens cada. Seja conciso.`;

      try {
        const result = await model.generateContent(prompt);
        const parsed = JSON.parse(result.response.text());
        riskFactors = parsed.riskFactors || [];
        recommendations = parsed.recommendations || [];
      } catch {
        // AI analysis optional
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        projectName: project.name,
        totalTasks: allTasks.length,
        completedTasks: completed.length,
        remainingTasks: remaining.length,
        avgVelocity: Math.round(avgVelocity * 10) / 10,
        weeklyVelocity,
        estimatedDate,
        weeksRemaining,
        confidence,
        riskFactors,
        recommendations,
      },
    });
  } catch (error) {
    console.error("[GET /api/projects/[id]/forecast]", error);
    return NextResponse.json({ success: false, error: "Erro ao gerar previsao" }, { status: 500 });
  }
}

# Story 3.8 — IA Avancada: Insights e Previsoes

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Alta
> **Complexidade:** Alta
> **Estimativa:** 3 dias
> **Status:** [x] Concluida
> **Dependencias:** Gemini API, Story 3.1 (Dashboard)
> **Data de conclusao:** 2026-02-16

## Objetivo
Usar IA para gerar insights automaticos baseados em metricas e prever data de conclusao de projetos.

## Criterios de Aceitacao

### Insights Automaticos Baseados em Metricas
- [x] Endpoint GET /api/dashboard/insights
- [x] Gemini analisa metricas agregadas (tarefas, reunioes, CRM)
- [x] Retorna array de insights em portugues (tipo: info/warning/success)
- [x] Cache in-memory de 1 hora para evitar chamadas excessivas
- [x] Cron diario as 7h para pre-gerar insights (daily-insights)
- [x] Componente InsightsPanel exibe insights no dashboard
- [x] Icons por tipo (Lightbulb, AlertTriangle, CheckCircle2)

### Previsao de Conclusao de Projetos
- [x] Endpoint GET /api/projects/[id]/forecast
- [x] Calcula velocidade media (tarefas concluidas/semana nas ultimas 4 semanas)
- [x] Estima semanas restantes e data de conclusao
- [x] Determina confianca da previsao (alta/media/baixa)
- [x] Gemini analisa fatores de risco qualitativos
- [x] Retorna recomendacoes baseadas em dados
- [x] Exibe tarefas atrasadas e alta prioridade pendentes

## Implementacao

### Arquivos Criados
- `app/api/dashboard/insights/route.ts` - Gera insights automaticos via Gemini
- `app/api/cron/daily-insights/route.ts` - Cron que pre-gera insights diarios
- `app/api/projects/[id]/forecast/route.ts` - Previsao de conclusao de projeto
- `components/dashboard/insights-panel.tsx` - UI para exibir insights no dashboard

### Arquivo Modificado
- `vercel.json` - Adiciona schedule para daily-insights (diario 7h)
- `app/(dashboard)/dashboard/page.tsx` - Integra InsightsPanel

## Stack Tecnica
- Google Gemini 2.0 Flash (via @google/generative-ai)
- responseMimeType: "application/json" para respostas estruturadas
- date-fns (subWeeks para calculo de velocidade)
- Cache in-memory com TTL de 1 hora

## Notas
- Insights sao gerados em portugues com prompt detalhado
- Cache evita chamadas repetidas ao Gemini (economia de custos)
- Previsao usa metodo de velocidade linear (completed tasks/week)
- Confianca determinada por: dados suficientes (4+ tarefas) + baixa variancia
- Gemini recebe contexto completo: tarefas restantes, velocidade, atrasadas, high priority
- Fatores de risco e recomendacoes limitados a 3 itens cada (concisao)
- Endpoint de forecast retorna null se nao houver dados suficientes

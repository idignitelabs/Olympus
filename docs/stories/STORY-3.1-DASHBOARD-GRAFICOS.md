# Story 3.1 — Dashboard com Graficos

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Alta
> **Complexidade:** Media
> **Estimativa:** 2-3 dias
> **Status:** [x] Concluida
> **Dependencias:** Recharts instalado
> **Data de conclusao:** 2026-02-16

## Objetivo
Adicionar visualizacoes graficas ao dashboard para dar visibilidade estrategica sobre tarefas, projetos e CRM.

## Criterios de Aceitacao

### API de Estatisticas
- [x] Endpoint GET /api/dashboard/stats
- [x] Tarefas por status (todo, in-progress, done)
- [x] Tarefas por prioridade (low, medium, high)
- [x] Tarefas concluidas por semana (ultimas 8 semanas)
- [x] Contagem de tarefas atrasadas
- [x] Contatos CRM por origem

### Graficos
- [x] PieChart de tarefas por status (azul, amarelo, verde)
- [x] BarChart de tarefas por prioridade (vermelho, amarelo, verde)
- [x] AreaChart de tarefas concluidas por semana (gradiente roxo)
- [x] PieChart de contatos por origem (paleta rotativa)

### Integracao
- [x] Graficos adicionados ao dashboard existente (abaixo do conteudo atual)
- [x] Loading state com spinner
- [x] Alerta visual para tarefas atrasadas
- [x] Responsivo com grid 2 colunas

## Arquivos Criados/Modificados
- app/api/dashboard/stats/route.ts (NOVO)
- components/dashboard/dashboard-charts.tsx (NOVO)
- app/(dashboard)/dashboard/page.tsx (MODIFICADO - import + componente)
- package.json (recharts adicionado)

## Stack Tecnica
- Recharts 3.7.0 (PieChart, BarChart, AreaChart, ResponsiveContainer)
- Supabase (queries agregadas)

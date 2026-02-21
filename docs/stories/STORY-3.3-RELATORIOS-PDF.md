# Story 3.3 — Relatorios PDF

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Media
> **Complexidade:** Media
> **Estimativa:** 2 dias
> **Status:** [x] Concluida
> **Dependencias:** Nenhuma
> **Data de conclusao:** 2026-02-16

## Objetivo
Permitir exportacao de relatorios de projeto em formato PDF profissional.

## Criterios de Aceitacao
- [x] Componente React PDF com layout profissional
- [x] Header com nome do projeto, descricao e data
- [x] Secao de estatisticas (total, concluidas, em andamento, atrasadas)
- [x] Tabela de tarefas com colunas: Tarefa, Status, Prioridade, Responsavel, Prazo
- [x] Footer com "Gerado por Gestao Ignite" e numeracao de pagina
- [x] Endpoint GET /api/reports/project/[id] retorna PDF
- [x] Content-Disposition: attachment para download automatico
- [x] Resolucao de nomes de responsaveis via team_members

## Arquivos Criados
- lib/pdf/project-report.tsx
- app/api/reports/project/[id]/route.ts

## Stack Tecnica
- @react-pdf/renderer 4.3.2
- Dynamic import server-side para otimizacao

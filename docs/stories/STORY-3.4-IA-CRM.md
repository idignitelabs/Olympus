# Story 3.4 — IA no CRM (Sugestao de Proxima Acao)

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Media
> **Complexidade:** Media
> **Estimativa:** 2 dias
> **Status:** [x] Concluida
> **Dependencias:** Gemini API Key, CRM implementado
> **Data de conclusao:** 2026-02-16

## Objetivo
Usar IA para sugerir a proxima acao com cada contato do CRM, baseado no historico de interacoes.

## Criterios de Aceitacao

### API de Sugestao
- [x] Endpoint GET /api/contacts/[id]/suggest
- [x] Busca contato e ultimas 20 interacoes
- [x] Prompt em portugues para Gemini com contexto completo
- [x] Resposta JSON: action, channel, urgency, message
- [x] Autenticacao obrigatoria

### Componente UI
- [x] Card com icone Sparkles e titulo "Sugestao IA"
- [x] Exibe acao recomendada, canal e urgencia
- [x] Badge colorido por urgencia (vermelho=alta, amarelo=media, verde=baixa)
- [x] Mensagem sugerida em box discreto
- [x] Botao de refresh para nova sugestao
- [x] Loading state com skeleton
- [x] Error state com retry

## Arquivos Criados
- app/api/contacts/[id]/suggest/route.ts
- components/crm/ai-suggestion.tsx

## Stack Tecnica
- Google Gemini 2.0 Flash (via @google/generative-ai)
- responseMimeType: "application/json"

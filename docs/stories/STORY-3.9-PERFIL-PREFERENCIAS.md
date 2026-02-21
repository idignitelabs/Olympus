# Story 3.9 — Perfil e Preferencias de Usuario

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Media
> **Complexidade:** Baixa
> **Estimativa:** 2 dias
> **Status:** [x] Concluida
> **Dependencias:** Nenhuma
> **Data de conclusao:** 2026-02-16

## Objetivo
Permitir que usuarios personalizem seu perfil com foto, nome e configurem preferencias de notificacao.

## Criterios de Aceitacao

### Perfil de Usuario
- [x] Pagina /profile com formulario de edicao
- [x] Upload de foto de perfil (avatar)
- [x] Editar nome e email
- [x] Visualizacao de informacoes da conta
- [x] Salvar alteracoes via API

### Upload de Avatar
- [x] Endpoint POST /api/profile/avatar
- [x] Upload para Supabase Storage bucket "avatars"
- [x] Validacao de tipo (image/jpeg, image/png, image/webp)
- [x] Validacao de tamanho (max 2MB)
- [x] Gera URL publica para o avatar
- [x] Atualiza campo avatar_url em team_members

### Configuracao de Preferencias
- [x] Secao "Preferencias de Notificacao" na pagina profile
- [x] Toggle para notificacoes por email
- [x] Toggle para notificacoes de tarefas atribuidas
- [x] Toggle para notificacoes de prazos proximos
- [x] Toggle para resumos semanais
- [x] Endpoint PATCH /api/profile/notifications
- [x] Salva preferencias em tabela user_preferences

### API de Perfil
- [x] Endpoint GET /api/profile - Retorna perfil do usuario logado
- [x] Endpoint PATCH /api/profile - Atualiza nome e outras infos
- [x] Autenticacao obrigatoria em todos os endpoints

## Implementacao

### Arquivos Criados
- `app/(dashboard)/profile/page.tsx` - Pagina de perfil e preferencias
- `app/api/profile/route.ts` - GET e PATCH para perfil
- `app/api/profile/avatar/route.ts` - POST para upload de avatar
- `app/api/profile/notifications/route.ts` - GET e PATCH para preferencias

## Stack Tecnica
- Supabase Storage (bucket "avatars")
- Next.js App Router (Server Actions para upload)
- shadcn/ui (Form, Input, Switch, Avatar)
- Validacao de tipos MIME e tamanho de arquivo

## Notas
- Avatar e armazenado como URL publica no campo avatar_url de team_members
- Preferencias de notificacao sao consultadas pelos cron jobs antes de enviar emails
- Se user_preferences nao existe para o usuario, valores default sao true
- Upload valida extensao e MIME type para evitar arquivos maliciosos
- Bucket "avatars" deve ter politica RLS publica para leitura
- Maximo de 2MB por avatar para evitar uploads pesados

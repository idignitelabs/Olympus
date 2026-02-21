# Guia de Contribuicao - Gestao Ignite

> Para desenvolvedores humanos e agentes de IA.

---

## Setup do Ambiente

### Pre-requisitos
- Node.js 18+
- npm (ou pnpm/yarn)
- Conta no Supabase (free tier)
- Conta Google Cloud (para OAuth)
- API keys: OpenAI, Gemini, Anthropic (opcional)

### Instalacao

```bash
# 1. Clonar repositorio
git clone <repo-url>
cd gestao-ignite

# 2. Instalar dependencias
npm install

# 3. Configurar ambiente
cp .env.example .env
# Preencher as variaveis no .env

# 4. Configurar banco de dados
# Executar lib/supabase/schema.sql no Supabase SQL Editor

# 5. Rodar
npm run dev
```

### Comandos

| Comando | Descricao |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (http://localhost:3000) |
| `npm run build` | Build de producao |
| `npm run start` | Servidor de producao |
| `npm run lint` | Verificar erros de lint |

---

## Estrutura do Projeto

```
app/               # Rotas e paginas (Next.js App Router)
  (auth)/          # Rotas publicas (login)
  (dashboard)/     # Rotas protegidas (sidebar layout)
  api/             # API Routes (REST)
components/
  ui/              # Componentes base (shadcn/ui)
  layout/          # Layout (sidebar, header, providers)
lib/
  supabase/        # Clients e schema do banco
  api-clients/     # Clientes de APIs externas
  auth.ts          # Configuracao NextAuth
  validations.ts   # Schemas Zod
  utils.ts         # Utilidades
types/             # Definicoes TypeScript
docs/              # Documentacao do projeto
```

---

## Convencoes de Codigo

### Nomenclatura
- **Arquivos:** kebab-case (`task-card.tsx`, `api-clients/`)
- **Componentes:** PascalCase (`TaskCard`, `MeetingList`)
- **Funcoes/variaveis:** camelCase (`createTask`, `meetingData`)
- **Constantes:** UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)
- **Tipos/Interfaces:** PascalCase (`Task`, `MeetingFormData`)
- **Rotas API:** kebab-case (`/api/extract-tasks`)

### Componentes React
```typescript
'use client'

interface TaskCardProps {
  task: Task
  onUpdate: (id: string, data: Partial<Task>) => void
}

export function TaskCard({ task, onUpdate }: TaskCardProps) {
  // Estado local
  // Handlers
  // Return JSX
}
```

### API Routes
```typescript
// Sempre seguir o padrao: auth -> validate -> operate -> respond
// Sempre retornar { success, data?, error? }
// Sempre usar try-catch
// Sempre validar input com Zod
```

### Idioma
- **UI:** Portugues (PT-BR) - todos os textos vistos pelo usuario
- **Codigo:** Ingles - variaveis, funcoes, comentarios tecnicos
- **Commits:** Ingles - convencao padrao
- **Documentacao:** Portugues - para acessibilidade da equipe

---

## Fluxo de Trabalho

### Branches
```
main              # Producao
develop           # Desenvolvimento (base para features)
feature/xxx       # Nova funcionalidade
fix/xxx           # Correcao de bug
docs/xxx          # Documentacao
```

### Commits
Usar Conventional Commits:
```
feat: add contact list page [CRM]
fix: kanban drag-drop not working on mobile
docs: update roadmap with phase 2
chore: upgrade next.js to 16.2
refactor: extract task card component
```

### Pull Requests
1. Criar branch a partir de `develop`
2. Implementar feature/fix
3. Verificar: `npm run lint` e `npm run build`
4. Criar PR com descricao clara
5. Merge apos revisao

---

## Adicionando Novas Features

### 1. Nova Pagina

```
1. Criar arquivo em app/(dashboard)/nova-pagina/page.tsx
2. Adicionar link na Sidebar (components/layout/sidebar.tsx)
3. A rota ja esta protegida pelo middleware
```

### 2. Nova API Route

```
1. Criar arquivo em app/api/nome/route.ts
2. Adicionar schema Zod em lib/validations.ts
3. Adicionar tipos em types/
4. Seguir padrao de auth + validate + operate
```

### 3. Novo Componente shadcn/ui

```bash
npx shadcn@latest add nome-do-componente
# Instala em components/ui/
```

### 4. Nova Tabela no Banco

```
1. Criar SQL de migracao em lib/supabase/migrations/
2. Executar no Supabase SQL Editor
3. Adicionar tipos em types/database.ts
4. Adicionar politicas RLS
5. Documentar em docs/data-model/DATA-MODEL.md
```

---

## Troubleshooting

### Erro de autenticacao
- Verificar AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET no .env
- Verificar redirect URI no Google Cloud Console
- Limpar cookies do browser

### Erro de Supabase
- Verificar NEXT_PUBLIC_SUPABASE_URL e chaves no .env
- Verificar se o schema SQL foi executado
- Verificar politicas RLS

### Erro de IA
- Verificar OPENAI_API_KEY (Whisper)
- Verificar GEMINI_API_KEY (extracao primaria)
- Se Gemini falhar, verifica ANTHROPIC_API_KEY (fallback)
- Verificar limites de uso das APIs

### Build falhando
```bash
npm run lint    # Verificar erros de lint
npx tsc --noEmit  # Verificar erros de tipo
```

---

## Para Agentes de IA

Se voce e uma IA (Claude, GPT, Copilot, etc.) trabalhando neste projeto:

1. **Leia primeiro:**
   - `docs/business/BUSINESS-CONTEXT.md` - Entender o negocio
   - `docs/prd/PRD-v2.md` - Entender os requisitos
   - `docs/roadmap/ROADMAP.md` - Entender a priorizacao
   - `docs/data-model/DATA-MODEL.md` - Entender o banco
   - `docs/architecture/ARCHITECTURE-v2.md` - Entender a arquitetura

2. **Siga os padroes existentes** - Olhe como as features atuais foram implementadas antes de criar novas

3. **Atualize a documentacao** - Se mudar algo significativo, atualize os docs relevantes

4. **Idioma:** UI em portugues, codigo em ingles

5. **Stack:** Nao mude a stack sem discutir. Use o que ja esta configurado.

6. **Simplicidade:** Somos 3 usuarios. Nao over-engineer.

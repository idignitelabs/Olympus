# Protocolo de Sessao - Gestao Ignite

## INICIO DE SESSAO (OBRIGATORIO)

Ao iniciar QUALQUER nova conversa neste projeto, ANTES de executar qualquer tarefa:

1. **Ler as stories ativas:** Escanear `docs/stories/STORY-*.md` e ler o header de cada uma (primeiras 10 linhas)
2. **Ler o roadmap:** Abrir `docs/roadmap/ROADMAP.md` para visao geral das fases
3. **Comunicar ao usuario:** Resumir brevemente o estado atual baseado nas stories

### Exemplo de abertura:
```
Estado atual do projeto:

Stories:
- Story 2.1 (CRM): [x] Implementada
- Story 2.2 (WhatsApp): [ ] Nao Iniciada
- Story 2.3 (Calendario): [x] Implementada

Fase atual: 2 (CRM + WhatsApp + Calendario)
Proxima story pendente: 2.2 (WhatsApp)

Como deseja prosseguir?
```

## DURANTE A SESSAO

1. **Stories:** Ao trabalhar em uma story, ler o arquivo completo em `docs/stories/STORY-X.X-*.md`
2. **Checkboxes:** Marcar `[x]` nos itens completados da story IMEDIATAMENTE apos concluir
3. **Status da story:** Atualizar o campo `Status:` no header da story quando mudar (ex: `[ ] Nao Iniciada` → `[~] Em Andamento` → `[x] Concluida`)
4. **Roadmap:** Ao concluir uma story, atualizar os checkboxes correspondentes em `docs/roadmap/ROADMAP.md`

## FINAL DE SESSAO

Nenhuma acao especial necessaria. As stories ja foram atualizadas durante o trabalho.

Se o usuario pedir um resumo de encerramento:
- Listar o que foi feito (baseado nos checkboxes marcados)
- Indicar proximos passos (baseado nos checkboxes pendentes)

## CONVENCAO DE STATUS NAS STORIES

O header de cada story deve seguir este formato:
```
> **Status:** [ ] Nao Iniciada
> **Status:** [~] Em Andamento
> **Status:** [x] Concluida
```

## REGRAS

- Stories em `docs/stories/` sao a UNICA fonte de verdade por feature
- ROADMAP.md e a visao macro (fases + checkboxes de alto nivel)
- NAO existe mais PROJECT-STATUS.md — foi eliminado por ser fragil e requerer manutencao manual
- Ao criar uma nova feature, criar a story PRIMEIRO
- Ao concluir uma story, sincronizar os checkboxes no ROADMAP.md

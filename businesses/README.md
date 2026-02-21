# Businesses Directory

> Diretorio central de todos os negocios gerenciados pelo sistema Gestao Ignite.

## Negocios Ativos

| Negocio | Tipo | Estagio | Briefing |
|---------|------|---------|----------|
| **Ignite** | Agencia de Marketing | Operando | [briefing.md](./ignite/briefing.md) |
| **Timo** | SaaS Mobile-First | MVP / Tracao | [briefing.md](./timo/briefing.md) |

## Estrutura por Negocio

```
businesses/{negocio}/
├── briefing.md       # Briefing estrategico (source of truth)
├── clients/          # Clientes (se aplicavel)
├── campaigns/        # Campanhas ativas
├── product/          # Docs de produto (se SaaS)
├── growth/           # Estrategia de growth
└── docs/             # PRDs, metricas, documentacao geral
```

## Como Usar

Agentes ZEUS (copy-chief, story-chief, traffic-masters) devem ler o `briefing.md` do negocio antes de executar qualquer comando:

```
# Exemplo: copy para Timo
1. Ler businesses/timo/briefing.md
2. Executar *write-copy com contexto do Timo

# Exemplo: copy para Ignite
1. Ler businesses/ignite/briefing.md
2. Executar *write-copy com contexto da Ignite
```

## Adicionando um Novo Negocio

1. Criar diretorio: `businesses/{nome}/`
2. Criar `briefing.md` com briefing estrategico completo
3. Criar subdiretorios conforme necessidade
4. (Opcional) Criar squad dedicado em `squads/{nome}-squad/`

---

*Gestao Ignite — Multi-Business Management*

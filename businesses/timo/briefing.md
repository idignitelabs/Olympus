# BRIEFING ESTRATEGICO — TIMO

> Documento confidencial | Versao 1.0 | Fevereiro 2026
> Elaborado para: Equipe de Marketing, Growth & Vendas

---

## Sumario Executivo

**Timo** e um aplicativo mobile-first (SaaS) que ajuda pais a identificar ingredientes nocivos em produtos infantis (0-3 anos). Combina escaneamento inteligente de produtos, analise por IA (Google Gemini) e recomendacoes personalizadas baseadas no perfil unico de cada bebe.

**Modelo:** Freemium com assinatura PRO recorrente (mensal/anual).

**Mercado:** Brasil (primario), com expansao para America Latina.

**Estagio:** MVP lancado (v1.2.0) — fase de tracao e validacao de Product-Market Fit.

---

## 1. Produto / Servico

### O que estamos vendendo?

**Tipo:** SaaS mobile-first (web app responsivo) — assinatura recorrente.

**Proposta de valor central:**
> Assistente inteligente de compras que analisa produtos infantis em segundos, com recomendacoes personalizadas baseadas no perfil do seu bebe.

### Funcionalidades Principais

| Funcionalidade | Free | PRO |
|----------------|------|-----|
| Escaneamento por codigo de barras/QR | 3/dia | Ilimitado |
| Analise de seguranca (Safe/Caution/Unsafe) | Basica | Detalhada com breakdown por ingrediente |
| Historico de escaneamentos | 8 dias | Ilimitado |
| Perfis de bebes | 1 perfil | Ilimitados |
| Assistente IA (Timi) | Limitado/mes | Ilimitado |
| Comparacao de produtos | Limitada | Ilimitada |
| Selecao de Ouro (curadoria premium) | Bloqueado | Desbloqueado |
| Alertas proativos | Bloqueado | Desbloqueado |
| Conteudo educativo (Guide & Learn) | Acesso parcial | Acesso completo |
| Recomendacoes personalizadas por alergia | Basico | Completo |

### Diferenciais Tecnicos

1. **Algoritmo "Worst Offender"** — Um unico ingrediente nocivo torna o produto inseguro. Nao existe media que "dilua" o risco.
2. **Fragrancia = Sempre Alto Risco** — Qualquer produto com "Parfum" ou "Fragrance" e automaticamente classificado como VERMELHO (score 3.0), independente dos outros ingredientes.
3. **Override por Perfil** — Se o bebe tem alergia documentada, o sistema sobrescreve a classificacao geral com alerta personalizado.
4. **Principio da Precaucao** — Ingredientes nao catalogados sao tratados como RISCO (score 3.0, indicador roxo).

### Escala de Seguranca

| Status | Cor | Score | Label |
|--------|-----|-------|-------|
| Seguro | Verde | 8.0 - 10.0 | "Super Seguro" |
| Cautela | Laranja | 5.0 - 7.9 | "Use com Cautela" |
| Inseguro | Vermelho | 0.0 - 4.9 | "Nao Recomendado" |
| Em Analise | Roxo | 3.0 | "Ingredientes em analise" |

### Precificacao

| Plano | Preco | Economia | Posicionamento |
|-------|-------|----------|----------------|
| **Mensal** | R$ 29,90/mes | — | Preco cheio |
| **Anual** | R$ 14,99/mes (R$ 179,90/ano) | 50% off | Melhor custo-beneficio |
| **Founders** | R$ 7,50/mes | 75% off | Escassez real — vagas limitadas |

### Garantia & Confianca

- **Garantia de 7 dias** (money-back, sem perguntas)
- **Cancele quando quiser** (sem fidelidade, sem multa)
- **Trial implicito** via tier Free (o usuario experimenta antes de pagar)

---

## 2. Publico-Alvo

### Perfil do Prospect

| Atributo | Detalhe |
|----------|---------|
| **Quem** | Maes e pais de bebes de 0-3 anos; gestantes montando enxoval |
| **Faixa etaria** | 25-40 anos |
| **Perfil** | Conscientes sobre saude, tech-savvy, classe media/media-alta |
| **Comportamento** | Pesquisam antes de comprar; leem rotulos; buscam validacao |
| **Canais** | Instagram, grupos de maes (Facebook/WhatsApp), blogs maternos, pediatras |
| **Geo** | Brasil (2,7 milhoes de nascimentos/ano; ~8 milhoes de criancas 0-3) |

### Maior Dor / Frustracao

1. **Rotulos indecifraaveis** — Nomenclatura INCI e inacessivel para leigos. Ninguem sabe o que e "Methylisothiazolinone" ou "Sodium Laureth Sulfate".

2. **Informacao contraditoria** — Blogs dizem uma coisa, influencers dizem outra, pediatra diz outra. Nao ha fonte unica confiavel.

3. **Medo real de causar dano** — Pele do bebe e ate 5x mais fina que a do adulto. Dermatites, alergias e irritacoes sao problemas reais e frequentes.

4. **Tempo escasso** — Pais de recem-nascidos nao tem horas para pesquisar cada produto. Precisam de respostas rapidas no corredor da farmacia.

5. **Confianca cega em marcas** — "Se e de marca conhecida, deve ser seguro" e uma crenca perigosa. Muitos produtos populares contem fragrancia e disruptores endocrinos.

### O que ja tentaram (e nao funciona)

| Tentativa | Por que falha |
|-----------|---------------|
| **Google/blogs** | Informacao fragmentada, contraditoria, desatualizada |
| **Grupos de maes** | Opiniao anedotica, sem base cientifica |
| **Apps genericos (Yuka, Think Dirty)** | Focados em adultos ou alimentos; sem personalizacao por bebe |
| **Perguntar ao pediatra** | Limitado a consultas; nao cobre todas as compras |
| **Ler rotulos manualmente** | Nomenclatura INCI incompreensivel para 99% dos pais |

---

## 3. Transformacao

### Resultado Concreto

| Metrica | Antes do Timo | Depois do Timo |
|---------|---------------|----------------|
| **Tempo de analise** | 30-60 min de pesquisa | < 60 segundos (um scan) |
| **Confianca na compra** | Incerteza, ansiedade | Decisao informada, baseada em ciencia |
| **Produtos inseguros evitados** | Descobria depois do uso | Identifica ANTES da compra |
| **Conhecimento sobre ingredientes** | Quase zero | Educacao progressiva via Guide & Learn |
| **Personalizacao** | Generica | Alertas especificos por alergia do bebe |

### Quem o Prospect se TORNA

**De:** Pai/mae ansioso(a), inseguro(a) sobre cada produto, dependente de opiniao alheia, com medo de errar.

**Para:** Pai/mae informado(a), confiante nas escolhas, capaz de tomar decisoes rapidas e embasadas no ponto de venda, referencia no grupo de amigos sobre seguranca infantil.

**Identidade aspiracional:**
> "Eu sou o tipo de pai/mae que sabe EXATAMENTE o que toca a pele do meu bebe."

### Transformacao Emocional

| Emocao Antes | Emocao Depois |
|-------------|---------------|
| Ansiedade ("sera que e seguro?") | Tranquilidade ("eu verifiquei") |
| Culpa ("comprei sem saber") | Orgulho ("escolhi com consciencia") |
| Dependencia ("preciso perguntar") | Autonomia ("eu sei avaliar") |
| Confusao ("tantas opcoes...") | Clareza ("este e o melhor pro meu bebe") |

---

## 4. Prova Social

### Status Atual (MVP — Fase de Construcao)

> **Nota:** O Timo esta em fase de MVP/tracao. A prova social esta sendo construida ativamente.

### Metricas-Alvo (6 meses)

| Metrica | Meta |
|---------|------|
| Usuarios ativos mensais (MAU) | 50.000 |
| Scans por usuario/mes | 10+ |
| Conversao Free → PRO | 5% |
| Receita mensal recorrente (MRR) | R$ 25.000 |
| Retencao D30 | 30% |
| NPS (Net Promoter Score) | 50+ |
| Avaliacoes 5 estrelas | 100+ |
| Mencoes organicas em redes | 10.000 |

### Metricas-Alvo (2-3 anos)

| Metrica | Meta |
|---------|------|
| MAU | 500.000 |
| MRR | R$ 500.000 |
| Produtos no banco | 100.000+ |
| Ingredientes catalogados | 800+ |
| Parcerias com marcas | 50+ |
| GMV Marketplace | R$ 2M/mes |

### Elementos de Autoridade Disponiveis

| Tipo | Status | Detalhe |
|------|--------|---------|
| Base cientifica | Ativo | Regulamentacao EU (1223/2009 Annex III), SCCS, INCI database |
| Algoritmo proprietario | Ativo | "Worst Offender" — metodologia unica no mercado |
| IA especializada | Ativo | Google Gemini treinada para analise de ingredientes infantis |
| Open Beauty Facts | Ativo | Integracao com maior banco de dados aberto de cosmeticos |
| Categorias de alergia | Ativo | 5 grupos (fragrancia, parabenos, sulfatos, corantes, dermatite) |

### Prova Social a Construir (Roadmap de Credibilidade)

1. **Depoimentos de maes** — Coleta via app pos-scan (NPS + review)
2. **Parcerias com pediatras** — Selo "Recomendado por Pediatras"
3. **Momfluencers** — 5 parcerias com influenciadoras de maternidade (meta 6 meses)
4. **Dados agregados** — "X mil produtos analisados", "X ingredientes de risco identificados"
5. **Cobertura de midia** — PR em portais de maternidade e saude
6. **Certificacao propria** — "Selo Timo" para marcas parceiras

---

## 5. Concorrencia

### Mapa Competitivo

| Concorrente | Foco | Personalizacao Bebe | IA | Ponto Fraco |
|-------------|------|---------------------|-----|-------------|
| **Think Dirty** | Cosmeticos adultos | Nao | Limitada | Nao e focado em bebes |
| **Yuka** | Alimentos + cosmeticos | Nao | Nao | Generico; sem perfil infantil |
| **OnSkin** | Cosmeticos geral | Parcial | Nao | UX boa mas sem foco 0-3 anos |
| **Blogs/grupos** | Opiniao | Nao | Nao | Fragmentado, anedotico, contraditorio |
| **Pediatra** | Consulta medica | Sim | Nao | Nao escala; limitado a consultas |
| **Timo** | **100% bebes 0-3** | **Sim (perfil + alergias)** | **Sim (Gemini)** | **MVP em construcao** |

### 5 Diferenciais Competitivos Inegociaveis

| # | Diferencial | Por que importa |
|---|-------------|-----------------|
| 1 | **100% focado em 0-3 anos** | Unico app do mercado com foco exclusivo na faixa etaria mais vulneravel |
| 2 | **Algoritmo "Worst Offender"** | Um ingrediente ruim = produto inseguro. Nao existe media que mascare o risco |
| 3 | **Personalizacao por perfil do bebe** | Alergias, sensibilidades e condicoes de pele do SEU bebe mudam a analise |
| 4 | **Fragrancia = Sempre Vermelho** | Posicionamento cientifico firme que nenhum concorrente adota |
| 5 | **IA conversacional (Timi)** | Assistente treinado especificamente para duvidas sobre ingredientes infantis |

### Por que escolher o Timo?

**Para o pai/mae que pesquisa:**
> "Os outros apps analisam tudo para todo mundo. O Timo e o unico que analisa especificamente para O SEU BEBE."

**Para o pai/mae pragmatico:**
> "Escaneia o codigo de barras, ve se e seguro em 3 segundos. Sem ler artigos, sem pesquisar no Google."

**Para o pai/mae cientifico:**
> "Baseado em regulamentacao europeia (EU 1223/2009), com banco de dados INCI e principio da precaucao para ingredientes desconhecidos."

---

## 6. Objetivo da Pagina (Estrategia de Conversao)

### Funil de Conversao

```
Visitante → Onboarding → Cadastro (Free) → Primeiro Scan → Ativacao → Paywall → PRO
```

### Detalhamento do Funil

| Etapa | Objetivo | CTA | Mecanismo |
|-------|----------|-----|-----------|
| **1. Splash** | Impactar visualmente | — | Animacao do logo (2-3s) |
| **2. Carousel** | Educar sobre valor | "Comecar" | 3 slides com proposta de valor |
| **3. Cadastro** | Capturar lead | "Criar conta" / "Entrar com Google" | Email + Google OAuth |
| **4. Dashboard** | Engajar | "Escanear primeiro produto" | Card destaque para scan |
| **5. Primeiro Scan** | Momento "AHA!" | "Escanear" | Resultado instantaneo |
| **6. Paywall** | Converter | "Assinar PRO" | Modal com planos |

### CTAs Principais

| Contexto | CTA Primario | CTA Secundario |
|----------|-------------|----------------|
| Onboarding | "Comecar Agora" | "Ja tenho conta" |
| Dashboard (Free) | "Escanear Produto" | "Explorar Guia" |
| Paywall (padrao) | "Assinar Plano Anual" | "Ver plano mensal" |
| Paywall (Founders) | "Garantir Minha Vaga" | "Ver outros planos" |
| Limite atingido | "Desbloquear Scans Ilimitados" | — |
| AI bloqueado | "Desbloqueie conversas ilimitadas" | — |

### Mensagens de Onboarding (Carousel)

| Slide | Titulo | Subtitulo |
|-------|--------|-----------|
| 1 | "Sua paz de espirito comeca aqui" | "Saiba exatamente o que toca a pele do seu pequeno" |
| 2 | "Inteligencia em um clique" | "Aponte a camera e deixe nossa IA ler as 'letras miudas' por voce" |
| 3 | "Escolhas seguras, sempre" | "Resultados verificados por especialistas para voce nunca mais ter duvidas" |

### Elementos de Urgencia & Escassez

| Elemento | Tipo | Detalhe |
|----------|------|---------|
| **Founders Offer** | Escassez real | Vagas limitadas com contador ao vivo ("X vagas restantes") |
| **75% off** | Ancora de preco | R$ 7,50/mes vs R$ 29,90/mes — economia dramatica |
| **Efeito visual** | Destaque | Borda amber, efeito shimmer, badge "Founders" |
| **Feature gating** | Urgencia contextual | Paywall aparece no momento exato que o usuario precisa do recurso |
| **First login upsell** | Timing estrategico | Modal de assinatura no primeiro login (2s de delay) |

### Sinais de Confianca no Paywall

- "Garantia de 7 dias" (badge verde)
- "Cancele quando quiser" (sem compromisso)
- Lista de beneficios PRO com icones verdes
- Comparacao visual Free vs PRO
- Economia percentual destacada

---

## 7. Metricas de Sucesso da Pagina

### KPIs Primarios

| KPI | Meta | Medicao |
|-----|------|---------|
| Taxa de cadastro (visitor → signup) | 30%+ | Supabase Auth |
| Tempo ate primeiro scan | < 60 segundos | Analytics |
| Taxa de ativacao (signup → 1o scan) | 70%+ | Scan history |
| Conversao Free → PRO | 5% | Stripe |
| Retencao D1 | 50%+ | Login tracking |
| Retencao D30 | 30% | Login tracking |

### KPIs Secundarios

| KPI | Meta |
|-----|------|
| Completude do perfil do bebe | 60-70% |
| Scans no D1 | 3+ |
| Tutorial completion rate | 80%+ |
| AI Assistant engagement | 20%+ dos users |

---

## 8. Categorias de Produtos (Cobertura)

### Atual (MVP)

- Cosmeticos & higiene (shampoos, sabonetes, cremes, locoes)
- Fraldas & lencos umedecidos
- Protetores solares
- Repelentes

### Roadmap

- Alimentacao infantil (papinhas, snacks)
- Vitaminas & suplementos
- Formulas infantis
- Brinquedos & acessorios
- Roupas & texteis
- Produtos de limpeza domestica

---

## 9. Stack Tecnico (Resumo)

| Camada | Tecnologia |
|--------|------------|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS |
| Backend | Supabase (PostgreSQL + RLS + Auth + Storage) |
| IA | Google Gemini API |
| Pagamentos | Stripe (Checkout + Customer Portal + Webhooks) |
| Scan | html5-qrcode (barcode/QR) |
| Dados externos | Open Beauty Facts + Open Food Facts |
| Deploy | Compativel com AI Studio (HashRouter) |

---

## 10. Visao de Longo Prazo

### Fase 1 — MVP (Atual)
Validacao de PMF. Onboarding, scan, analise basica, primeiros assinantes.

### Fase 2 — Enhanced
OCR (foto do rotulo), analise detalhada, gamificacao, comparacao, sustentabilidade.

### Fase 3 — Monetizacao & Escala
Alertas proativos, cartao digital do bebe, afiliados, marketplace, parcerias com marcas.

### Visao Final
> Ser a plataforma de referencia global para seguranca de produtos infantis — o "Waze dos rotulos de bebe" — onde nenhum pai compra um produto sem antes consultar o Timo.

---

## Apendice: Taglines & Copy Bank

| Uso | Copy |
|-----|------|
| Tagline principal | "Porque consciencia e o novo essencial do enxoval" |
| Login | "Bem-vindo ao Cuidado Seguro" |
| Subtitulo login | "Protegendo o futuro, um ingrediente por vez" |
| Elevator pitch | "Escaneia, analisa, protege. Em 3 segundos." |
| Proposta PRO | "Tudo ilimitado. Protecao completa." |
| Founders | "Seja um dos primeiros. Preco de fundador, para sempre." |
| Urgencia | "X vagas restantes no plano Founders" |
| Identidade | "Eu sei o que toca a pele do meu bebe." |

---

> **Documento mantido por:** Equipe de Produto Timo
> **Ultima atualizacao:** Fevereiro 2026
> **Proxima revisao:** Apos validacao de PMF (meta: Agosto 2026)

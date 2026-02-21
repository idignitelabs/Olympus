# Task: Análise de Investimento

**Task ID:** analisar-investimento
**Version:** 1.0
**Purpose:** Analisar instrumentos de investimento em startups (SAFE, Mútuo Conversível, Equity), avaliar term sheets e modelar o impacto na cap table e na diluição dos fundadores.
**Specialist:** @brad-feld
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| tipo_instrumento | string | Sim | Tipo de instrumento: SAFE, Mútuo Conversível ou Equity direto |
| term_sheet | file/text | Sim | Documento do term sheet ou proposta de investimento |
| cap_table_atual | file/text | Sim | Cap table atual da empresa (sócios, percentuais, opções, etc.) |
| valor_investimento | number | Sim | Valor do investimento sendo proposto (R$ ou USD) |
| valuation_proposto | number | Não | Valuation pré-money proposto pelo investidor |
| fase_empresa | string | Sim | Fase da empresa: Pré-seed, Seed, Série A, etc. |
| proximo_round | string | Não | Expectativa do próximo round de captação |
| objetivo_captacao | text | Não | Para que o capital captado será utilizado |

---

## Steps

### Step 1: Tipo de Instrumento — SAFE, Mútuo Conversível ou Equity
**Action:** Identificar e explicar o instrumento de investimento proposto. Para SAFE: analisar discount rate, valuation cap, MFN clause, tipo (pré-money ou pós-money). Para Mútuo Conversível: analisar taxa de juros, prazo, condições de conversão, evento qualificador. Para Equity direto: analisar estrutura societária, tipo de ações/quotas, direitos preferenciais. Comparar o instrumento proposto com alternativas de mercado e identificar qual seria mais adequado para a fase da empresa.
**Output:** Análise detalhada do tipo de instrumento com pontos favoráveis, desfavoráveis e comparativo com alternativas.

### Step 2: Term Sheet Review
**Action:** Analisar cada cláusula do term sheet com foco em: (a) Econômicas: valuation, percentual de participação, dividendos preferenciais, liquidation preference, anti-dilution provisions. (b) Controle: direitos de voto, board composition, quorum qualificado, direito de veto (protective provisions). (c) Saída: tag-along, drag-along, right of first refusal (ROFR), lock-up period, preferência de liquidação. (d) Proteções do investidor: pro-rata rights, information rights, audit rights. Identificar cláusulas não-padrão ou abusivas.
**Output:** Análise cláusula a cláusula do term sheet com classificação: Padrão de Mercado / Acima do Mercado (favorável ao investidor) / Abaixo do Mercado (favorável ao fundador).

### Step 3: Valuation Analysis
**Action:** Avaliar o valuation proposto utilizando múltiplos métodos: (a) Análise de múltiplos de mercado para a fase e setor da empresa, (b) Benchmarking com rounds públicos comparáveis, (c) Método de Berkus para estágios pré-receita, (d) Análise de DCF simplificado se houver receita, (e) Scorecard method comparando com startups similares. Emitir opinião sobre se o valuation está adequado, alto ou baixo, e qual a faixa razoável para negociação.
**Output:** Análise de valuation com 3 metodologias, faixa razoável recomendada e argumentos de negociação.

### Step 4: Cap Table Impact
**Action:** Modelar o impacto do investimento na cap table. Calcular: participação de cada sócio após o investimento, participação do investidor pós-money, efeito das cláusulas de anti-dilution (se houver), impacto do option pool (se houver criação ou expansão de pool). Apresentar a cap table: antes do investimento, imediatamente após, e após conversão (no caso de SAFE ou Mútuo Conversível).
**Output:** Tabela comparativa de cap table em 3 momentos com percentuais e valores absolutos de participação.

### Step 5: Dilution Modeling
**Action:** Projetar a diluição dos fundadores em cenários futuros: (a) Cenário Base — próximo round conforme planejado, (b) Cenário Pessimista — down round ou bridge financing, (c) Cenário Otimista — unicorn trajectory. Para cada cenário, calcular participação final dos fundadores, participação do investidor atual, liquidation preference stack e retorno esperado em diferentes múltiplos de saída (3x, 5x, 10x). Identificar cliff points onde a diluição se torna problemática.
**Output:** Modelo de diluição com 3 cenários e tabela de retornos por múltiplo de saída para cada classe de acionista.

### Step 6: Recomendação
**Action:** Consolidar toda a análise em uma recomendação estruturada contendo: (a) Parecer geral sobre o deal — aceitar, negociar ou recusar, (b) Lista de pontos não-negociáveis a defender, (c) Lista de pontos para negociar com posição de abertura e de fechamento, (d) Riscos jurídicos e financeiros do deal no formato atual, (e) Próximos passos recomendados (due diligence, advogado especializado, contrapropostas específicas), (f) Comparativo com alternativas de captação disponíveis.
**Output:** Memorando de recomendação com parecer, pontos de negociação e próximos passos.

---

## Output

Relatório completo de análise de investimento contendo:
1. Sumário executivo com recomendação geral
2. Análise do instrumento de investimento
3. Review detalhado do term sheet
4. Análise de valuation com benchmarking
5. Modelos de cap table (antes / depois / conversão)
6. Projeção de diluição em 3 cenários
7. Memorando de recomendação e negociação

---

## Quality Criteria

- [ ] Tipo de instrumento identificado e comparado com alternativas
- [ ] Todas as cláusulas do term sheet analisadas individualmente
- [ ] Valuation avaliado com pelo menos 2 metodologias
- [ ] Cap table modelada em todos os momentos relevantes
- [ ] Diluição projetada em mínimo 3 cenários
- [ ] Cláusulas não-padrão ou abusivas identificadas
- [ ] Recomendação clara com pontos de negociação priorizados
- [ ] Análise de retorno calculada em múltiplos de saída
- [ ] Riscos jurídicos e financeiros documentados

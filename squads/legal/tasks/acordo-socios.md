# Task: Acordo de Sócios

**Task ID:** acordo-socios
**Version:** 1.0
**Purpose:** Elaborar ou revisar um Acordo de Sócios completo e equilibrado, cobrindo participação societária, cláusulas de saída, vesting, non-compete, governança e mecanismos de resolução de conflitos.
**Specialist:** @societarista
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| nome_empresa | string | Sim | Razão social e CNPJ da empresa |
| tipo_societario | string | Sim | Tipo societário: Ltda. ou S.A. |
| socios | text | Sim | Lista de sócios com nome, CPF/CNPJ, percentual de participação atual e função na empresa |
| fase_empresa | string | Sim | Fase da empresa: Pré-operacional, Operacional, Captou investimento, Matura |
| investidores | boolean | Sim | Há investidores externos com participação na empresa? |
| acordo_existente | boolean | Sim | Já existe um acordo de sócios vigente? |
| acordo_atual | file/text | Não | Texto do acordo vigente, se existir (para revisão) |
| preocupacoes_principais | text | Não | Principais preocupações ou conflitos que motivam a criação/revisão do acordo |
| opcao_saida_prevista | boolean | Não | Há previsão de saída de algum sócio no médio prazo? |

---

## Steps

### Step 1: Definição de Cotas e Participação Societária
**Action:** Estruturar a base de participação societária do acordo: (a) Percentual de cotas/ações de cada sócio — ordinária e preferencial, se S.A., (b) Critérios de avaliação das cotas para fins do acordo (método de valuation a ser utilizado em caso de compra e venda), (c) Restrições à transferência de participação societária (lock-up period, direito de preferência), (d) Previsão de aumento de capital e regras de subscrição pro-rata, (e) Política de dividendos e distribuição de lucros — obrigatoriedade mínima, periodicidade, aprovação necessária, (f) Pró-labore de sócios administradores — valor, aprovação, reajuste. Verificar consistência com o Contrato Social / Estatuto vigente.
**Output:** Bloco de participação societária com percentuais, critérios de avaliação, política de dividendos e regras de transferência.

### Step 2: Cláusulas de Saída — Tag-Along e Drag-Along
**Action:** Redigir as cláusulas de saída societária: (a) Tag-Along (Direito de Acompanhamento) — se um sócio vender sua participação para terceiro, os demais sócios têm direito de vender nas mesmas condições proporcionalmente; definir percentual mínimo de tag-along (100% é padrão para startups); (b) Drag-Along (Direito de Arraste) — se sócios representando determinado percentual (ex: 70%) aprovarem a venda da empresa, os demais são obrigados a vender nas mesmas condições; protege investidores e sócios majoritários; definir threshold de ativação; (c) Right of First Refusal (ROFR) — direito de preferência dos sócios existentes na compra de cotas antes de oferta a terceiros; (d) Come-Along — variante do tag-along com obrigatoriedade de venda pelos minoritários; (e) Shoot-Out / Buy-Sell — mecanismo de saída compulsória em caso de impasse. Para cada cláusula: definir prazo de exercício, metodologia de precificação e procedimento formal.
**Output:** Cláusulas de saída completas com tag-along, drag-along, ROFR e mecanismos de compra compulsória.

### Step 3: Vesting e Cliff
**Action:** Estruturar o regime de vesting para sócios fundadores e colaboradores-chave: (a) Período total de vesting — padrão 4 anos com cliff de 1 ano para fundadores, (b) Tipo de vesting: tempo (time-based), performance (milestone-based) ou híbrido, (c) Cliff — percentual que veste ao final do período de cliff (padrão 25% em 1 ano), (d) Vesting acelerado — single trigger (change of control) e double trigger (change of control + demissão sem justa causa), (e) Boa saída vs. Má saída — definição de Good Leaver e Bad Leaver com diferentes consequências para as cotas não vestidas, (f) Reverse vesting — para sócios fundadores em estágio inicial, o inverso do vesting padrão, (g) Precificação das cotas não vestidas em caso de saída (custo histórico ou valor de mercado). Redigir tabela de vesting schedule com datas e percentuais.
**Output:** Cláusula de vesting completa com schedule, cliff, aceleração, definições de Good/Bad Leaver e precificação.

### Step 4: Non-Compete e Non-Solicitation
**Action:** Redigir as cláusulas de não-concorrência e não-aliciamento com limites juridicamente válidos: (a) Non-Compete — proibição de atuação em negócios concorrentes após a saída; definir: prazo (máximo recomendado 2 anos para ter validade no Brasil), abrangência geográfica (nacional/estadual/por cidade), atividades abrangidas (lista específica de atividades proibidas); considerar necessidade de contraprestação financeira para validade jurídica no Brasil, (b) Non-Solicitation de Colaboradores — proibição de contratar ou aliciar funcionários da empresa após a saída; prazo e abrangência, (c) Non-Solicitation de Clientes — proibição de abordar clientes e prospects da empresa; definir lista de clientes protegidos ou critério de identificação, (d) Confidencialidade — proteção de informações estratégicas, segredos de negócio, tecnologia e dados de clientes sem limite temporal, (e) Penalidade por descumprimento — cláusula penal proporcional e executável. Verificar compatibilidade com entendimento do STJ sobre limites do non-compete.
**Output:** Cláusulas de non-compete, non-solicitation e confidencialidade com prazo, abrangência e penalidades.

### Step 5: Governança Corporativa
**Action:** Estruturar as regras de governança interna da empresa: (a) Estrutura de gestão — sócio(s) administrador(es), poderes, mandato e remuneração; Conselho de Administração se houver (composição, quórum, periodicidade); Conselho Fiscal se aplicável; (b) Reuniões de sócios — frequência mínima, convocação (prazo, forma), quórum de instalação e deliberação ordinários, (c) Matérias de deliberação qualificada — lista de decisões que exigem quórum especial (ex: maioria absoluta ou unanimidade): alteração de contrato social, aprovação de orçamento, contratação de dívida acima de valor X, alienação de ativos relevantes, emissão de novas participações, mudança de objeto social, dissolução da empresa; (d) Direitos dos minoritários — informação, auditoria, proteção contra abuso; (e) Política de conflito de interesses — sócio com interesse conflitante deve se abster de votar.
**Output:** Estrutura de governança completa com órgãos, competências, quórum e matérias de deliberação qualificada.

### Step 6: Resolução de Conflitos e Cláusula de Deadlock
**Action:** Estruturar os mecanismos de resolução de conflitos societários: (a) Negociação direta — prazo mínimo para tentativa de resolução amigável entre as partes (ex: 30 dias), (b) Mediação — mediador neutro indicado por câmara de mediação ou escolhido de comum acordo; vinculante ou não? custo dividido igualmente, (c) Arbitragem — câmara de arbitragem (CAM-CCBC, CCBC, AMCHAM, ICC Brasil são referências), sede, idioma, lei aplicável, número de árbitros; definir se é obrigatória para todos os conflitos ou apenas para valores acima de determinado threshold, (d) Cláusula de Deadlock — o que ocorre quando os sócios não chegam a acordo em matéria relevante após todos os mecanismos acima: shoot-out (Russian Roulette), Texas Shoot-Out, mediação compulsória, dissolução parcial, direito de compra pelo sócio majoritário; definir valor mínimo do impasse para ativar o mecanismo, (e) Dissolução — condições para dissolução voluntária da sociedade e procedimento de liquidação.
**Output:** Cláusulas de resolução de conflitos com fluxo de escalonamento, mecanismo de deadlock e condições de dissolução.

---

## Output

Acordo de Sócios completo contendo:
1. Qualificação das partes e objeto do acordo
2. Estrutura de participação e política de dividendos
3. Cláusulas de saída (tag-along, drag-along, ROFR)
4. Regime de vesting com schedule e definições de saída
5. Non-compete, non-solicitation e confidencialidade
6. Estrutura de governança corporativa
7. Mecanismos de resolução de conflitos e deadlock
8. Disposições gerais (vigência, alteração, lei aplicável)

---

## Quality Criteria

- [ ] Percentuais de participação consistentes com o Contrato Social
- [ ] Tag-along e drag-along com percentuais e procedimentos definidos
- [ ] Vesting schedule completo com cliff, aceleração e Good/Bad Leaver
- [ ] Non-compete com prazo máximo de 2 anos e abrangência geográfica definida
- [ ] Matérias de quórum qualificado listadas exaustivamente
- [ ] Cláusula de deadlock com mecanismo operacional claro
- [ ] Arbitragem ou mediação com câmara e regras definidas
- [ ] Penalidades para descumprimento proporcionais e executáveis
- [ ] Acordo compatível com o Código Civil e a Lei das S.A. (se aplicável)
- [ ] Todas as cláusulas de saída com metodologia de precificação definida

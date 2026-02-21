# Task: Planejamento Tributário

**Task ID:** planejamento-tributario
**Version:** 1.0
**Purpose:** Realizar diagnóstico tributário completo da empresa, analisar os regimes de tributação disponíveis, simular cenários e recomendar a estrutura mais eficiente, incluindo avaliação de holding structure.
**Specialist:** @tributarista
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| nome_empresa | string | Sim | Razão social e CNPJ da empresa |
| regime_atual | string | Sim | Regime tributário atual: Simples Nacional, Lucro Presumido, Lucro Real ou MEI |
| faturamento_anual | number | Sim | Faturamento bruto anual atual ou projetado (R$) |
| atividade_principal | string | Sim | CNAE principal e descrição da atividade |
| atividades_secundarias | string | Não | CNAEs secundários, se houver |
| folha_pagamento | number | Não | Valor mensal da folha de pagamento (R$) |
| margem_lucro | number | Não | Margem de lucro líquida aproximada (%) |
| estado_sede | string | Sim | Estado e município da sede (para alíquotas de ISS e benefícios estaduais) |
| socios | text | Não | Estrutura de sócios (quantidade, percentuais, se PF ou PJ) |
| distribuicao_lucros | number | Não | Valor anual distribuído como lucros/dividendos para sócios (R$) |
| creditos_pis_cofins | boolean | Não | A empresa gera créditos de PIS/COFINS? |

---

## Steps

### Step 1: Diagnóstico Atual
**Action:** Levantar a situação tributária atual completa da empresa: (a) Regime tributário vigente e data de opção, (b) Carga tributária efetiva atual — IRPJ, CSLL, PIS, COFINS, ISS/ICMS, INSS patronal, FGTS, (c) Obrigações acessórias atendidas (SPED, ECF, ECD, DCTF, DEFIS, etc.), (d) Histórico de faturamento dos últimos 12 meses, (e) Identificação de benefícios fiscais vigentes utilizados, (f) Pendências ou passivos tributários existentes. Calcular a alíquota efetiva total de tributação sobre o faturamento bruto.
**Output:** Diagnóstico tributário atual com carga efetiva total, obrigações acessórias e passivos identificados.

### Step 2: Análise de Regimes Tributários
**Action:** Analisar a elegibilidade e adequação dos três regimes tributários para a empresa. Para o Simples Nacional: verificar se a empresa pode optar (faturamento até R$ 4,8M, atividade permitida, sócios elegíveis), calcular alíquota efetiva pelo anexo aplicável, identificar benefícios e restrições. Para o Lucro Presumido: calcular tributação sobre o percentual de presunção aplicável à atividade, analisar PIS/COFINS cumulativo (3,65%), verificar teto de faturamento (R$ 78M). Para o Lucro Real: calcular IRPJ (15% + adicional de 10%) e CSLL (9%) sobre lucro real, analisar PIS/COFINS não-cumulativo (9,25% com créditos), verificar se é regime obrigatório. Para cada regime: calcular a alíquota efetiva total e o imposto anual estimado.
**Output:** Tabela comparativa dos 3 regimes com alíquota efetiva, imposto estimado anual e requisitos de cada um.

### Step 3: Simulação de Cenários
**Action:** Construir simulações financeiras detalhadas para cada regime tributário aplicável, considerando: (a) Faturamento atual e projetado para 3 anos, (b) Economia tributária em cada regime vs. o atual, (c) Custo de mudança de regime (impactos operacionais, obrigações acessórias adicionais), (d) Break-even de faturamento para troca de regime ser vantajosa, (e) Sensibilidade da análise a variações de margem de lucro. Apresentar os resultados em formato de tabela e análise de cenários (pessimista, base, otimista).
**Output:** Modelo de simulação tributária com 3 cenários de faturamento para cada regime e análise de economia projetada.

### Step 4: Holding Structure
**Action:** Avaliar se a criação de uma holding (pura ou mista) é vantajosa para a estrutura da empresa, analisando: (a) Holding Patrimonial — proteção de ativos, segregação de patrimônio pessoal e empresarial, (b) Holding Operacional — otimização tributária de grupo empresarial, (c) Tributação de dividendos — análise da proposta de tributação de dividendos (reforma tributária), (d) Distribuição de lucros isenta vs. pró-labore tributado via IRPF, (e) Holding para planejamento sucessório — ITCMD e doações com reserva de usufruto, (f) Custos de implementação e manutenção da estrutura de holding, (g) Riscos de desconsideração da personalidade jurídica. Calcular o custo-benefício da estrutura de holding.
**Output:** Análise de viabilidade da holding com estrutura recomendada, custo de implementação e economia projetada.

### Step 5: Planejamento de Execução
**Action:** Elaborar o plano de implementação das recomendações tributárias, incluindo: (a) Regime tributário recomendado e calendário de mudança (opção pelo Simples é em janeiro, Lucro Real/Presumido também), (b) Ações de otimização dentro do regime atual que podem ser implementadas imediatamente, (c) Aproveitamento de créditos tributários existentes não utilizados, (d) Revisão de classificações fiscais de produtos/serviços (NCM, CNAE), (e) Verificação de incentivos fiscais regionais ou setoriais aplicáveis (Sudene, Sudam, ZFM, Lei do Bem, etc.), (f) Calendário de obrigações acessórias e pontos de atenção, (g) Ações de regularização de passivos tributários (parcelamentos, transação tributária). Definir responsáveis e prazos para cada ação.
**Output:** Plano de execução tributário com cronograma, responsáveis, economia projetada e ROI de cada ação.

---

## Output

Relatório de Planejamento Tributário contendo:
1. Diagnóstico tributário atual com carga efetiva
2. Análise comparativa dos regimes tributários aplicáveis
3. Simulação de cenários com economia projetada por regime
4. Análise de viabilidade de holding (se aplicável)
5. Recomendação de regime e estrutura ótima
6. Plano de execução com cronograma e responsáveis
7. Estimativa de economia tributária anual

---

## Quality Criteria

- [ ] Carga tributária efetiva atual calculada corretamente
- [ ] Todos os tributos relevantes incluídos na análise (IRPJ, CSLL, PIS, COFINS, ISS/ICMS, INSS)
- [ ] Elegibilidade para cada regime verificada (faturamento, atividade, sócios)
- [ ] Simulação construída para mínimo 3 cenários de faturamento
- [ ] Impacto da folha de pagamento considerado na análise do Simples
- [ ] Créditos de PIS/COFINS modelados no Lucro Real
- [ ] Holding avaliada do ponto de vista patrimonial e sucessório
- [ ] Reforma tributária e tributação de dividendos mencionada como risco
- [ ] Plano de execução com prazos e calendário tributário
- [ ] Economia tributária projetada calculada em valores absolutos

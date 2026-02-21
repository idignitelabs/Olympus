# Task: Avaliação de Contratação (CLT vs PJ)

**Task ID:** avaliar-contratacao
**Version:** 1.0
**Purpose:** Analisar o risco de pejotização em uma relação de trabalho e recomendar o modelo de contratação adequado (CLT, PJ ou autônomo), com análise de custo comparativo e risco trabalhista.
**Specialist:** @trabalhista
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| descricao_atividade | text | Sim | Descrição detalhada das atividades que serão exercidas pelo trabalhador |
| cargo_funcao | string | Sim | Cargo ou função a ser exercida |
| remuneracao_prevista | number | Sim | Remuneracao mensal bruta pretendida (R$) |
| jornada_prevista | string | Sim | Jornada de trabalho prevista (horários, dias da semana, carga horária) |
| local_trabalho | string | Sim | Local onde o trabalho será realizado (sede da empresa, remoto, campo, etc.) |
| exclusividade | boolean | Sim | O trabalhador prestará serviços exclusivamente para esta empresa? |
| forma_execucao | text | Não | Como o trabalho será supervisionado e executado na prática |
| outros_clientes | text | Não | O trabalhador já presta serviços para outros clientes atualmente? |
| modelo_pretendido | string | Sim | Modelo de contratação pretendido: CLT, PJ (pessoa jurídica) ou Autônomo |
| setor_atividade_fim | text | Não | Atividade-fim da empresa contratante |

---

## Steps

### Step 1: Análise da Atividade
**Action:** Analisar a natureza da atividade a ser desempenhada e sua relação com a atividade-fim da empresa: (a) A atividade é essencial, permanente ou eventual para o negócio?, (b) A atividade pode ser exercida por um profissional autônomo de mercado?, (c) Há substitutividade — a empresa pode contratar qualquer pessoa para esta função?, (d) A atividade exige formação técnica específica ou ferramentas próprias do profissional?, (e) Qual o contexto de mercado para este tipo de contratação no setor?. Identificar precedentes jurisprudenciais relevantes do TST para atividades similares.
**Output:** Parecer sobre a natureza da atividade e sua compatibilidade teórica com contratação como PJ/autônomo.

### Step 2: Verificação dos Elementos da Relação de Emprego
**Action:** Analisar os quatro elementos caracterizadores da relação de emprego segundo os arts. 2º e 3º da CLT, sendo que a presença de TODOS configura vínculo empregatício:

**Subordinação:** O trabalhador receberá ordens, diretrizes e supervisão direta? Terá que cumprir determinações sobre como, quando e onde executar o trabalho? Existe hierarquia funcional com um superior direto? Registrar indicativos de subordinação presentes (S) ou ausentes (N).

**Habitualidade:** O trabalho é contínuo e regular, ou eventual? A prestação de serviços ocorre com frequência definida e previsível? A ausência de previsão de término indica habitualidade.

**Pessoalidade:** O serviço deve ser prestado pessoalmente, sem possibilidade de substituição por preposto? O contrato é intuito personae (vinculado à pessoa específica)?

**Onerosidade:** Há remuneração pelo trabalho? (Este elemento raramente está ausente em relações comerciais).

Calcular o índice de risco de vínculo: cada elemento presente soma 25%, resultando em 0-100%.
**Output:** Análise de cada elemento com evidências, classificação (presente/ausente/parcial) e índice de risco de vínculo.

### Step 3: Risco de Pejotização
**Action:** Com base na análise dos elementos do Step 2, avaliar o risco de reconhecimento judicial de vínculo empregatício (pejotização). Considerar: (a) Entendimento do TST sobre pejotização — Súmula 331 e jurisprudência recente, (b) Características adicionais de risco: fornecimento de equipamentos pela empresa, integração à equipe interna, participação em reuniões e treinamentos obrigatórios, vedação de trabalhar para concorrentes, controle de jornada formal ou informal, (c) Porte da empresa e histórico do setor em fiscalizações do MTE, (d) Impacto financeiro em caso de reconhecimento de vínculo — calcular passivo trabalhista estimado (FGTS + multa 40%, férias, 13º, aviso prévio, contribuições previdenciárias, juros e correção por 5 anos), (e) Classificar o risco: BAIXO / MÉDIO / ALTO / CRÍTICO.
**Output:** Avaliação de risco de pejotização com classificação, indicativos de risco identificados e passivo trabalhista estimado.

### Step 4: Custo Comparativo CLT vs PJ
**Action:** Calcular o custo total mensal e anual para cada modelo de contratação:

**Custo CLT (para a empresa):** Salário bruto + INSS patronal (20%) + FGTS (8%) + RAT + terceiros (Sistema S ~5,8%) + provisão de férias + 1/3 férias + 13º salário + provisão de rescisão (FGTS + multa). Custo total estimado: 65-80% acima do salário bruto.

**Custo PJ (para a empresa):** Valor do contrato mensal + encargos sobre nota fiscal (ISS, retenções). Sem encargos trabalhistas diretos.

**Custo PJ (para o trabalhador — impacta negociação):** IRPJ + CSLL + PIS + COFINS + ISS + pró-labore + INSS gestor. Calcular o valor equivalente líquido que torna a contratação PJ financeiramente equivalente à CLT.

Apresentar tabela comparativa com valor bruto, custo total para empresa, custo de rescisão estimado e break-even.
**Output:** Tabela comparativa de custos CLT vs PJ com custo total, encargos discriminados e equivalência financeira.

### Step 5: Recomendação
**Action:** Emitir recomendação fundamentada sobre o modelo de contratação, considerando: (a) Risco jurídico de pejotização vs. custo do vínculo CLT, (b) Se o modelo PJ for recomendado: listar as salvaguardas contratuais e operacionais obrigatórias para reduzir o risco de vínculo (múltiplos clientes, equipamentos próprios, autonomia de execução, substituição por preposto, etc.), (c) Se o modelo CLT for recomendado: opções para otimização de custo (PLR, benefícios em VR/VA, seguro saúde corporativo sem tributação), (d) Alternativas intermediárias: contrato de trabalho intermitente (art. 452-A CLT), cooperativa de trabalho, trabalho autônomo exclusivo com limites legais, (e) Cláusulas obrigatórias para contrato de prestação de serviços PJ que minimizem risco trabalhista.
**Output:** Recomendação final com modelo sugerido, justificativa, salvaguardas necessárias e próximos passos.

---

## Output

Relatório de Avaliação de Contratação contendo:
1. Análise da natureza da atividade
2. Verificação dos 4 elementos da relação de emprego (com índice de risco)
3. Avaliação de risco de pejotização com passivo estimado
4. Tabela comparativa de custos CLT vs PJ
5. Recomendação fundamentada com salvaguardas
6. Minuta de cláusulas essenciais para contrato PJ (se aplicável)

---

## Quality Criteria

- [ ] Todos os 4 elementos da relação de emprego analisados individualmente
- [ ] Evidências concretas coletadas para cada elemento (presente/ausente)
- [ ] Índice de risco de vínculo calculado com metodologia documentada
- [ ] Passivo trabalhista estimado em caso de reconhecimento de vínculo
- [ ] Custo total CLT calculado com todos os encargos (65-80% sobre salário)
- [ ] Equivalência financeira CLT vs PJ calculada para o trabalhador
- [ ] Jurisprudência do TST relevante mencionada
- [ ] Salvaguardas contratuais e operacionais para o modelo PJ listadas
- [ ] Risco classificado em escala BAIXO / MÉDIO / ALTO / CRÍTICO
- [ ] Recomendação clara com justificativa jurídica e econômica

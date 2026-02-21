# Task: Revisão de Contrato

**Task ID:** revisar-contrato
**Version:** 1.0
**Purpose:** Realizar análise jurídica completa de um contrato, identificando cláusulas de risco e propondo recomendações de alteração.
**Specialist:** @ken-adams
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| contrato | file/text | Sim | Texto ou arquivo do contrato a ser revisado |
| tipo_contrato | string | Sim | Tipo do contrato (prestação de serviços, compra e venda, parceria, etc.) |
| partes | string | Sim | Identificação das partes envolvidas (contratante / contratado) |
| posicao_cliente | string | Sim | Qual parte o cliente representa no contrato |
| objetivo_negocio | text | Não | Contexto do negócio por trás do contrato |
| prazo | string | Não | Prazo de vigência ou data de assinatura prevista |

---

## Steps

### Step 1: Leitura Completa do Contrato
**Action:** Realizar a leitura integral do documento, identificando a estrutura geral, as partes, o objeto do contrato e a legislação aplicável. Mapear o número total de cláusulas e a organização lógica do instrumento.
**Output:** Sumário estrutural do contrato com identificação de partes, objeto, prazo, valor (se houver) e lei aplicável.

### Step 2: Identificação de Cláusulas de Risco
**Action:** Analisar cada cláusula em busca de disposições que possam gerar riscos jurídicos, financeiros ou operacionais para o cliente. Classificar os riscos em: ALTO (vermelho), MÉDIO (amarelo) e BAIXO (verde). Focar em: responsabilidade ilimitada, penalidades desproporcionais, exclusividades abusivas, renúncia de direitos, cláusulas unilaterais.
**Output:** Lista de cláusulas de risco numeradas com classificação de severidade e descrição do risco identificado.

### Step 3: Análise de Obrigações
**Action:** Mapear todas as obrigações assumidas por cada parte. Separar obrigações de fazer, não fazer e dar. Verificar se as obrigações são equilibradas e razoáveis. Identificar obrigações que podem ser difíceis de cumprir ou que criam dependência excessiva.
**Output:** Tabela de obrigações por parte com avaliação de viabilidade e equilíbrio contratual.

### Step 4: Verificação de Termos Vagos e Ambíguos
**Action:** Identificar expressões, termos e cláusulas com redação ambígua, subjetiva ou que permitam interpretações contraditórias. Exemplos: "a critério exclusivo de uma das partes", "prazo razoável", "melhor esforço" sem definição, ausência de critérios objetivos para rescisão.
**Output:** Lista de termos vagos com proposta de redação alternativa mais precisa para cada um.

### Step 5: Recomendações de Alteração
**Action:** Para cada risco identificado nos Steps 2, 3 e 4, elaborar recomendação específica de alteração com: (a) redação sugerida da cláusula modificada, (b) justificativa jurídica da alteração, (c) classificação de prioridade (essencial / recomendada / opcional). Ordenar as recomendações por prioridade e impacto.
**Output:** Relatório de recomendações com redações sugeridas, justificativas e priorização.

### Step 6: Risk-Based Scoring
**Action:** Calcular o score de risco global do contrato com base nos riscos identificados. Utilizar a seguinte ponderação: risco ALTO = 10 pontos cada, MÉDIO = 5 pontos, BAIXO = 1 ponto. Classificar o resultado: 0-10 = Baixo Risco, 11-30 = Risco Moderado, 31-60 = Risco Elevado, 61+ = Risco Crítico. Apresentar também a distribuição de riscos por categoria (financeiro, operacional, jurídico, reputacional).
**Output:** Score final de risco, classificação do contrato, gráfico de distribuição de riscos e recomendação geral (assinar / negociar / recusar).

---

## Output

Relatório completo de revisão contratual contendo:
1. Sumário executivo com score de risco e recomendação geral
2. Análise estrutural do contrato
3. Mapa de cláusulas de risco com severidade
4. Tabela de obrigações por parte
5. Lista de termos vagos com redações sugeridas
6. Relatório de recomendações priorizadas
7. Conclusão e próximos passos

---

## Quality Criteria

- [ ] Todas as cláusulas do contrato foram analisadas individualmente
- [ ] Riscos classificados em ALTO, MÉDIO e BAIXO com justificativa
- [ ] Obrigações de ambas as partes mapeadas e avaliadas
- [ ] Termos vagos identificados com redação alternativa sugerida
- [ ] Todas as recomendações têm justificativa jurídica
- [ ] Score de risco calculado com metodologia documentada
- [ ] Relatório escrito em linguagem acessível ao cliente
- [ ] Priorização clara das alterações essenciais vs. opcionais

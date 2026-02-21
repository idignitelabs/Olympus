# Checklist: Decisão de Regime Tributário

**Checklist ID:** tax-regime-decision
**Version:** 1.0
**Purpose:** Guiar a análise e decisão sobre o regime tributário mais adequado para a empresa (Simples Nacional, Lucro Presumido ou Lucro Real), coletando todos os dados necessários para a simulação e recomendação.
**Specialist:** @tributarista
**Uso:** Aplicar antes da task `planejamento-tributario` como coleta de dados estruturada, ou como checklist de revisão anual durante o período de opção de regime (janeiro de cada ano).

---

## Dados Necessários — Coleta Estruturada

*Preencher todos os campos antes de iniciar a análise. Campos marcados com * são obrigatórios.*

---

## 1. Faturamento Anual

- [ ] **1.1*** Faturamento bruto dos últimos 12 meses (R$): _______________
- [ ] **1.2*** Faturamento projetado para os próximos 12 meses (R$): _______________
- [ ] **1.3** Faturamento projetado para os próximos 3 anos (R$): _______________
- [ ] **1.4** Sazonalidade: o faturamento é uniforme ou concentrado em determinados meses?
- [ ] **1.5** O faturamento é proveniente de serviços, comércio ou indústria (ou misto)?
- [ ] **1.6** Qual percentual do faturamento é para pessoa jurídica (B2B) vs. pessoa física (B2C)?
- [ ] **1.7** O faturamento é predominantemente tributado pelo ISS (serviços) ou ICMS (comércio)?

**Verificação de elegibilidade imediata:**
- Faturamento até R$ 81.000/ano → Elegível para MEI
- Faturamento até R$ 4.800.000/ano → Elegível para Simples Nacional (verificar restrições)
- Faturamento até R$ 78.000.000/ano → Elegível para Lucro Presumido
- Acima de R$ 78.000.000/ano → Lucro Real obrigatório

**Observações:**

---

## 2. Atividade e CNAE

- [ ] **2.1*** CNAE principal: _________________ Descrição: _______________________
- [ ] **2.2** CNAEs secundários (listar todos): _______________
- [ ] **2.3** Verificar se a atividade é vedada ao Simples Nacional (art. 17 LC 123/2006)?
- [ ] **2.4** Verificar o Anexo do Simples aplicável (I a V) para a atividade principal?
- [ ] **2.5** Verificar o percentual de presunção de lucro para Lucro Presumido (8%, 16% ou 32%)?
- [ ] **2.6** A empresa presta serviços sujeitos ao fator "r" no Simples Nacional?
- [ ] **2.7** Há atividades mistas que podem ser tributadas por anexos diferentes no Simples?
- [ ] **2.8** A atividade está sujeita a algum tributo específico não coberto pelos regimes padrão (ex: IOF, CIDE)?

**Anexos do Simples Nacional conforme atividade:**
- Anexo I: Comércio
- Anexo II: Indústria
- Anexo III: Serviços (locação, instalação, manutenção, escritório)
- Anexo IV: Serviços (construção, limpeza, vigilância, advocacia)
- Anexo V: Serviços (TI, engenharia, medicina, contabilidade, corretagem)

**Observações:**

---

## 3. Folha de Pagamento

- [ ] **3.1*** Valor total da folha de pagamento mensal (pró-labore + CLT + estagiários) (R$): _______________
- [ ] **3.2*** Folha de pagamento como percentual do faturamento bruto: ____%
- [ ] **3.3** Cálculo do fator "r" (folha/receita bruta 12 meses) para Simples Anexo V: ____%
  - Fator r ≥ 28%: Simples tributado pelo Anexo III (mais vantajoso)
  - Fator r < 28%: Simples tributado pelo Anexo V (pode ser desvantajoso)
- [ ] **3.4** O INSS patronal no regime CLT está calculado (20% + RAT + Sistema S)?
- [ ] **3.5** Há PLR (Participação nos Lucros e Resultados) pago regularmente?
- [ ] **3.6** Há benefícios em VR, VA, plano de saúde (impacto na folha e tributação)?
- [ ] **3.7** Há previsão de crescimento da equipe que mudaria a folha nos próximos 2 anos?

**Observações:**

---

## 4. Margem de Lucro

- [ ] **4.1*** Margem de lucro líquida atual aproximada: ____%
- [ ] **4.2*** Margem de lucro operacional (EBITDA margin): ____%
- [ ] **4.3** A margem é estável ou oscila muito ao longo do ano?
- [ ] **4.4** Há previsão de variação relevante da margem nos próximos 2 anos?
- [ ] **4.5** Qual o percentual de custos e despesas dedutíveis do faturamento (no Lucro Real)?

**Referência para análise:**
- Margem > 32% (serviços) ou > 8% (comércio/indústria): Lucro Presumido pode ser vantajoso
- Margem < percentual de presunção do LP: Lucro Real pode ser mais vantajoso
- Margem muito baixa ou prejuízo: Lucro Real (não paga IRPJ/CSLL sobre prejuízo)

**Observações:**

---

## 5. Créditos de PIS/COFINS

- [ ] **5.1*** A empresa tem insumos, aluguéis, energia elétrica e outros gastos que geram crédito de PIS/COFINS?
- [ ] **5.2** Valor estimado de créditos mensais de PIS/COFINS disponíveis (R$): _______________
- [ ] **5.3** Créditos de PIS/COFINS como percentual do faturamento bruto: ____%
- [ ] **5.4** A empresa tem saldo credor acumulado de PIS/COFINS não aproveitado?
- [ ] **5.5** A empresa vende para clientes que se creditam de PIS/COFINS (impacta precificação)?
- [ ] **5.6** A empresa realiza exportações (isenção de PIS/COFINS sobre exportações)?

**Referência para análise:**
- No Lucro Real: PIS = 1,65% / COFINS = 7,6% com aproveitamento de créditos (sistema não-cumulativo)
- No Lucro Presumido: PIS = 0,65% / COFINS = 3% sem créditos (sistema cumulativo)
- No Simples: PIS e COFINS incluídos na alíquota unificada (sem crédito para clientes LP/LR)
- Créditos de PIS/COFINS significativos favorecem o Lucro Real

**Observações:**

---

## 6. Planejamento de Distribuição de Lucros

- [ ] **6.1*** Os sócios ou acionistas pretendem retirar lucros da empresa regularmente?
- [ ] **6.2*** Valor anual previsto de distribuição de lucros/dividendos (R$): _______________
- [ ] **6.3** O pró-labore dos sócios administradores está sendo pago (obrigatório para contribuição previdenciária)?
- [ ] **6.4** Qual o valor do pró-labore mensal por sócio (R$): _______________
- [ ] **6.5** A estrutura atual separa adequadamente pró-labore (tributado pelo IRPF) de dividendos (isentos)?
- [ ] **6.6** Os sócios têm outras fontes de renda que impactam sua alíquota de IRPF?
- [ ] **6.7** Avaliar o risco de tributação de dividendos pela Reforma Tributária (monitorar PLP 68/2024)?
- [ ] **6.8** Há previsão de holding para otimizar a distribuição de resultados entre empresas do grupo?

**Referência para análise:**
- Dividendos distribuídos por empresas do Simples, LP e LR são isentos de IRPF para o sócio PF (atualmente)
- Pró-labore é tributado pelo IRPF e pelo INSS (11% do sócio, até o teto)
- A Reforma Tributária (2024-2025) pode mudar a tributação de dividendos — acompanhar legislação

**Observações:**

---

## Resumo para Simulação Tributária

| Dado | Valor Coletado | Status |
|------|----------------|--------|
| Faturamento Bruto Anual | R$ | [ ] OK / [ ] Pendente |
| CNAE Principal e Anexo Simples | | [ ] OK / [ ] Pendente |
| % Presunção LP | % | [ ] OK / [ ] Pendente |
| Folha de Pagamento Mensal | R$ | [ ] OK / [ ] Pendente |
| Fator "r" Simples Anexo V | % | [ ] OK / [ ] Pendente |
| Margem de Lucro Líquida | % | [ ] OK / [ ] Pendente |
| Créditos PIS/COFINS Mensais | R$ | [ ] OK / [ ] Pendente |
| Distribuição de Lucros Anual | R$ | [ ] OK / [ ] Pendente |
| Pró-labore Total Mensal | R$ | [ ] OK / [ ] Pendente |

**Dados coletados:** ___/9

**Elegibilidade Confirmada:**
- [ ] Simples Nacional: [ ] Elegível | [ ] Inelegível (motivo: _______________)
- [ ] Lucro Presumido: [ ] Elegível | [ ] Inelegível (motivo: _______________)
- [ ] Lucro Real: [ ] Sempre elegível (regime universal)

**Próximo Passo:** Iniciar simulação tributária comparativa com os dados acima → Task `planejamento-tributario`

**Responsável pelo levantamento:** **Data:**

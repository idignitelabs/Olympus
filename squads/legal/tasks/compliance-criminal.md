# Task: Compliance Criminal Empresarial

**Task ID:** compliance-criminal
**Version:** 1.0
**Purpose:** Estruturar ou avaliar o Programa de Compliance Criminal de uma empresa, cobrindo mapeamento de riscos penais, programa de integridade, canal de denúncias, treinamento, monitoramento e relatórios.
**Specialist:** @pierpaolo-bottini
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| nome_empresa | string | Sim | Nome da empresa e segmento de atuação |
| porte_empresa | string | Sim | Porte: MEI, ME, EPP, Médio ou Grande Porte |
| setor | string | Sim | Setor de atividade (saúde, financeiro, construção, tecnologia, etc.) |
| exposicao_publica | boolean | Sim | A empresa contrata com o poder público ou tem contratos governamentais? |
| programa_existente | boolean | Sim | Já existe algum programa de compliance implementado? |
| descricao_programa | text | Não | Descrição do programa atual, se existir |
| incidentes_anteriores | text | Não | Histórico de incidentes, investigações ou penalidades anteriores |
| estrutura_atual | text | Não | Estrutura organizacional e número de colaboradores |

---

## Steps

### Step 1: Mapeamento de Riscos Penais
**Action:** Identificar os riscos de responsabilização penal corporativa relevantes para a empresa, considerando: Lei Anticorrupção (Lei 12.846/2013), crimes contra a ordem econômica (Lei 8.137/1990), lavagem de dinheiro (Lei 9.613/1998), crimes ambientais (Lei 9.605/1998), crimes tributários, crimes cibernéticos, crimes trabalhistas, responsabilidade criminal de administradores (art. 135 do CTN). Para cada risco identificado: classificar probabilidade (Alta/Média/Baixa) e impacto (Alto/Médio/Baixo), resulta em score de prioridade.
**Output:** Matriz de riscos penais com probabilidade, impacto, score e controles existentes vs. necessários.

### Step 2: Programa de Compliance — Estruturação
**Action:** Estruturar ou avaliar o Programa de Integridade conforme os 7 pilares da Lei Anticorrupção e as diretrizes da CGU/AGU. Verificar e recomendar: (a) Comprometimento da Alta Direção (tone at the top), (b) Análise de perfil e risco da empresa (risk assessment), (c) Regras e instrumentos (código de conduta, políticas internas), (d) Comunicação e treinamento, (e) Canal de denúncias, (f) Investigações internas, (g) Due diligence em terceiros (fornecedores, parceiros). Avaliar maturidade atual em escala 1-5 para cada pilar.
**Output:** Diagnóstico de maturidade do programa com gap analysis e plano de implementação por pilar.

### Step 3: Canal de Denúncia — Estruturação e Avaliação
**Action:** Avaliar ou estruturar o canal de denúncias seguindo os requisitos legais e de efetividade: (a) Anonimato garantido ao denunciante, (b) Canais múltiplos (telefone, e-mail, plataforma online, caixa física), (c) Independência do canal — preferencialmente gerenciado por terceiro, (d) Política de não-retaliação documentada e comunicada, (e) Procedimento de recebimento, triagem e investigação das denúncias, (f) Prazo e responsável para retorno ao denunciante, (g) Registro e reporte das ocorrências. Verificar conformidade com Lei 14.457/2022 (CIPA e assédio) e com requisitos setoriais específicos.
**Output:** Especificação técnica do canal de denúncias, política de não-retaliação e fluxo de tratamento de casos.

### Step 4: Treinamento e Capacitação
**Action:** Elaborar plano de treinamento em compliance criminal para a empresa, segmentado por público: (a) Alta Direção e Conselho — responsabilidades e riscos individuais dos administradores, (b) Gestores — identificação de situações de risco, obrigações de reporte, (c) Colaboradores — código de conduta, situações proibidas, como usar o canal de denúncias, (d) Terceiros — fornecedores e parceiros com acesso a informações sensíveis. Para cada público: frequência, formato (presencial/online/híbrido), conteúdo mínimo, avaliação de aprendizagem e registro de participação.
**Output:** Plano de treinamento anual com matriz de públicos, conteúdos, frequências e métricas de aderência.

### Step 5: Monitoramento e Auditoria
**Action:** Definir o sistema de monitoramento contínuo do programa de compliance, incluindo: (a) KPIs do programa (taxa de treinamento, volume de denúncias, tempo médio de resolução, número de investigações abertas/encerradas), (b) Auditorias internas periódicas (mínimo anual), (c) Auditoria de terceiros de alto risco, (d) Monitoramento de transações suspeitas, (e) Revisão periódica das políticas (mínimo bienal ou em caso de mudança normativa), (f) Indicadores de alerta antecipado (red flags). Definir responsáveis por cada atividade de monitoramento e linha de reporte.
**Output:** Dashboard de KPIs do compliance, calendário de auditorias e sistema de alertas com responsáveis.

### Step 6: Relatórios e Governança
**Action:** Estruturar o sistema de relatórios e governança do programa: (a) Relatório de Compliance — frequência, formato, destinatários (Board, Conselho Fiscal, Acionistas), (b) Reporte a órgãos reguladores quando exigido (BACEN, CVM, ANATEL, ANS, etc.), (c) Comunicação de incidentes materiais, (d) Relatório anual de integridade (para empresas com obrigação legal), (e) Mecanismos de melhoria contínua baseados nos relatórios, (f) Documentação do programa para defesa em eventual investigação pública. Verificar necessidade de nomear Compliance Officer ou Chief Compliance Officer com autonomia funcional.
**Output:** Framework de governança do compliance com estrutura de relatórios, responsáveis e calendário anual.

---

## Output

Programa de Compliance Criminal estruturado contendo:
1. Matriz de riscos penais por probabilidade e impacto
2. Diagnóstico de maturidade do programa (gap analysis)
3. Especificação do canal de denúncias e política de não-retaliação
4. Plano de treinamento anual segmentado por público
5. Dashboard de KPIs e sistema de monitoramento
6. Framework de governança e estrutura de relatórios
7. Cronograma de implementação / aprimoramento

---

## Quality Criteria

- [ ] Todos os riscos penais relevantes ao setor da empresa identificados
- [ ] Matriz de risco com probabilidade e impacto documentados
- [ ] Os 7 pilares da Lei Anticorrupção avaliados individualmente
- [ ] Canal de denúncias atende requisitos de anonimato e independência
- [ ] Plano de treinamento cobre todos os públicos relevantes
- [ ] KPIs mensuráveis definidos para o programa
- [ ] Calendário de auditorias e revisões estabelecido
- [ ] Estrutura de reporte à alta direção definida
- [ ] Conformidade com Lei 12.846/2013 e portarias da CGU verificada
- [ ] Documentação adequada para defesa em investigações identificada

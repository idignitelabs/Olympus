# Checklist: Conformidade LGPD

**Checklist ID:** lgpd-compliance
**Version:** 1.0
**Purpose:** Avaliar o nível de conformidade da empresa com a Lei Geral de Proteção de Dados Pessoais (Lei 13.709/2018), identificando gaps e priorizando ações de adequação.
**Specialist:** @lgpd-specialist
**Uso:** Aplicar durante a task `adequacao-lgpd` ou como auditoria periódica de conformidade LGPD. Avaliar cada item como: Conforme / Em Andamento / Não Conforme / N/A.

---

## Escala de Avaliação

- **[C]** Conforme — requisito plenamente atendido com evidência documentada
- **[EA]** Em Andamento — implementação iniciada, mas não concluída
- **[NC]** Não Conforme — requisito ausente ou não atendido (gap crítico)
- **[N/A]** Não Aplicável — requisito não se aplica ao porte ou operação da empresa

Itens **[NC]** em categorias essenciais representam risco de sanção pela ANPD (art. 52 LGPD: multas de até R$ 50 milhões por infração).

---

## 1. Mapeamento de Dados Pessoais (RAT)

- [ ] **1.1** Existe um Registro de Atividades de Tratamento (RAT) documentado e atualizado?
- [ ] **1.2** Todos os fluxos de coleta de dados pessoais foram mapeados (website, apps, formulários, contratos)?
- [ ] **1.3** Dados de colaboradores (RH) foram incluídos no mapeamento?
- [ ] **1.4** Dados de fornecedores e parceiros foram incluídos no mapeamento?
- [ ] **1.5** Dados sensíveis (saúde, biometria, origem racial, crenças, etc.) foram identificados e segregados?
- [ ] **1.6** Dados de menores de 18 anos foram identificados e têm tratamento específico?
- [ ] **1.7** O armazenamento de cada tipo de dado foi mapeado (banco de dados, planilhas, nuvem, papel)?
- [ ] **1.8** O compartilhamento com terceiros (operadores, controladores conjuntos) foi mapeado?
- [ ] **1.9** O prazo de retenção para cada categoria de dado foi definido?
- [ ] **1.10** O RAT é revisado quando há mudança relevante nos processos de tratamento?

**Conformidade:** ___/10 **Observações:**

---

## 2. Bases Legais para o Tratamento

- [ ] **2.1** Cada atividade de tratamento tem uma base legal definida e documentada (art. 7º ou 11 LGPD)?
- [ ] **2.2** Não há tratamentos de dados sem base legal identificada?
- [ ] **2.3** O consentimento, quando utilizado como base legal, é específico por finalidade?
- [ ] **2.4** O consentimento é coletado por ação afirmativa (opt-in) e não por omissão ou pré-marcação?
- [ ] **2.5** Tratamentos baseados em obrigação legal têm a norma específica identificada?
- [ ] **2.6** Tratamentos baseados em interesses legítimos têm LIA (Legitimate Interest Assessment) documentado?
- [ ] **2.7** Dados sensíveis utilizam exclusivamente as bases legais do art. 11 (consentimento específico, etc.)?
- [ ] **2.8** O tratamento de dados de menores respeita os requisitos de consentimento parental (art. 14)?

**Conformidade:** ___/8 **Observações:**

---

## 3. Consentimento

- [ ] **3.1** O mecanismo de coleta de consentimento é por opt-in (ativo e não ambíguo)?
- [ ] **3.2** O consentimento é separado por finalidade (não um consentimento genérico para tudo)?
- [ ] **3.3** O titular pode revogar o consentimento de forma fácil, gratuita e a qualquer momento?
- [ ] **3.4** Há registro comprobatório do consentimento com timestamp e versão do termo?
- [ ] **3.5** Os cookie banners permitem recusar cookies não essenciais de forma tão simples quanto aceitar?
- [ ] **3.6** O consentimento não condiciona o serviço principal ao aceite de uso secundário dos dados?
- [ ] **3.7** Os efeitos da revogação do consentimento são comunicados ao titular?
- [ ] **3.8** Para menores de 16 anos: há mecanismo de verificação de consentimento parental?

**Conformidade:** ___/8 **Observações:**

---

## 4. Políticas de Privacidade Publicadas

- [ ] **4.1** A Política de Privacidade está publicada em local de fácil acesso (site, app, contrato)?
- [ ] **4.2** A política está escrita em linguagem clara e acessível ao titular (art. 9º LGPD)?
- [ ] **4.3** A política informa: quais dados são coletados, finalidade, base legal e prazo de retenção?
- [ ] **4.4** A política informa: com quem os dados são compartilhados e para quê?
- [ ] **4.5** A política informa: como o titular pode exercer seus direitos (art. 18 LGPD)?
- [ ] **4.6** A política informa: dados de contato do DPO (Encarregado)?
- [ ] **4.7** Há Política de Cookies conforme os tipos utilizados (essenciais, analíticos, marketing)?
- [ ] **4.8** Há Política de Retenção e Descarte de Dados definindo prazos por categoria?
- [ ] **4.9** Há aviso de privacidade específico para colaboradores (recrutamento e admissão)?
- [ ] **4.10** A data da última atualização da política está indicada?

**Conformidade:** ___/10 **Observações:**

---

## 5. DPO (Encarregado) Nomeado

- [ ] **5.1** Um DPO (Encarregado pelo Tratamento) foi formalmente nomeado?
- [ ] **5.2** Os dados de contato do DPO estão publicamente disponíveis (site, contrato, app)?
- [ ] **5.3** O DPO tem autonomia para exercer sua função sem interferência de áreas de negócio?
- [ ] **5.4** O DPO reporta diretamente à Alta Direção?
- [ ] **5.5** O DPO possui conhecimento adequado em direito, TI e gestão de privacidade?
- [ ] **5.6** O DPO tem recursos (tempo, ferramentas, orçamento) adequados para a função?
- [ ] **5.7** O DPO é o ponto de contato para os titulares exercerem seus direitos?
- [ ] **5.8** O DPO é o ponto de contato para comunicação com a ANPD?
- [ ] **5.9** Para empresas obrigadas: o DPO foi registrado/comunicado à ANPD conforme regulamentação?

**Conformidade:** ___/9 **Observações:**

---

## 6. RIPD — Relatório de Impacto à Proteção de Dados

- [ ] **6.1** Foi verificado se alguma atividade de tratamento exige RIPD (dados sensíveis, larga escala, decisões automatizadas)?
- [ ] **6.2** O RIPD foi elaborado para todas as atividades de alto risco identificadas?
- [ ] **6.3** O RIPD descreve os riscos potenciais para os titulares e sua gravidade?
- [ ] **6.4** O RIPD inclui as medidas de mitigação adotadas para cada risco?
- [ ] **6.5** O RIPD inclui avaliação do risco residual após as mitigações?
- [ ] **6.6** Decisões automatizadas com efeito jurídico têm o direito de revisão documentado (art. 20)?
- [ ] **6.7** O RIPD é revisado quando há mudança relevante no tratamento de dados?
- [ ] **6.8** Medidas de segurança técnicas (criptografia, controle de acesso, logs) estão implementadas?

**Conformidade:** ___/8 **Observações:**

---

## 7. Plano de Resposta a Incidentes

- [ ] **7.1** Existe um Plano de Resposta a Incidentes de Segurança com Dados formalmente documentado?
- [ ] **7.2** O plano define o que constitui um incidente reportável?
- [ ] **7.3** Há uma equipe de resposta designada com responsabilidades e contatos definidos?
- [ ] **7.4** O prazo de notificação à ANPD (em casos de risco relevante) está definido no plano?
- [ ] **7.5** Há template de comunicação para a ANPD em caso de incidente?
- [ ] **7.6** Há template de comunicação para os titulares afetados em caso de incidente?
- [ ] **7.7** Existe um Registro de Incidentes para documentar todos os eventos, investigados ou não?
- [ ] **7.8** O plano é testado periodicamente (simulações / tabletop exercises)?

**Conformidade:** ___/8 **Observações:**

---

## 8. Contratos com Operadores e Parceiros

- [ ] **8.1** Todos os fornecedores que processam dados pessoais em nome da empresa foram identificados?
- [ ] **8.2** Há cláusulas de proteção de dados nos contratos com operadores (art. 37 LGPD)?
- [ ] **8.3** Os contratos com operadores definem as finalidades do tratamento permitidas?
- [ ] **8.4** Os contratos com operadores incluem obrigação de segurança e sigilo?
- [ ] **8.5** Os contratos com operadores incluem direito de auditoria pela empresa controladora?
- [ ] **8.6** Os contratos com operadores abordam notificação obrigatória em caso de incidente?
- [ ] **8.7** Transferências internacionais de dados têm mecanismo de adequação (Standard Contractual Clauses ou equivalente)?
- [ ] **8.8** Serviços de nuvem estrangeiros (AWS, Google Cloud, Azure, etc.) têm avaliação de conformidade?

**Conformidade:** ___/8 **Observações:**

---

## Score Final de Conformidade LGPD

| Área | Total Itens | Conforme | Em Andamento | Não Conforme | N/A |
|------|-------------|----------|--------------|--------------|-----|
| 1. Mapeamento de Dados | 10 | | | | |
| 2. Bases Legais | 8 | | | | |
| 3. Consentimento | 8 | | | | |
| 4. Políticas de Privacidade | 10 | | | | |
| 5. DPO | 9 | | | | |
| 6. RIPD | 8 | | | | |
| 7. Plano de Incidentes | 8 | | | | |
| 8. Contratos com Operadores | 8 | | | | |
| **TOTAL** | **69** | | | | |

**Nível de Conformidade:** ___ Conformes / 69 totais = _____%

**Classificação:**
- 90-100%: Conforme — manutenção e melhoria contínua
- 70-89%: Majoritariamente Conforme — gaps pontuais a endereçar
- 50-69%: Parcialmente Conforme — ação imediata nos gaps críticos
- 30-49%: Iniciante — programa de adequação urgente necessário
- 0-29%: Não Conforme — exposição severa ao risco regulatório

**Gaps Críticos (Itens NC de maior risco):**
1.
2.
3.

**Roadmap de Adequação — Próximos 90 dias:**
1.
2.
3.

**Auditado por:** **Data:**

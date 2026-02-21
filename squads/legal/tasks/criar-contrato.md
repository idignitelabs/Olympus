# Task: Criação de Contrato

**Task ID:** criar-contrato
**Version:** 1.0
**Purpose:** Elaborar um contrato personalizado e juridicamente robusto a partir do briefing do cliente, cobrindo todas as cláusulas essenciais e proteções necessárias.
**Specialist:** @ken-adams
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| tipo_contrato | string | Sim | Tipo de contrato desejado (prestação de serviços, parceria, SaaS, licença, NDA, etc.) |
| parte_cliente | string | Sim | Nome e qualificação completa do cliente (contratante ou contratado) |
| parte_contraparte | string | Sim | Nome e qualificação da outra parte |
| objetivo_negocio | text | Sim | Descrição do negócio ou operação que o contrato vai formalizar |
| valor_pagamento | string | Não | Valor, forma e condições de pagamento, se aplicável |
| prazo_vigencia | string | Não | Duração do contrato e condições de renovação |
| legislacao_aplicavel | string | Não | Lei ou foro de preferência (ex: lei brasileira, foro de São Paulo) |
| requisitos_especificos | text | Não | Requisitos ou proteções específicas solicitadas pelo cliente |

---

## Steps

### Step 1: Briefing do Objetivo
**Action:** Coletar e compreender completamente o propósito do contrato. Identificar: qual relação jurídica está sendo formalizada, qual o risco que o cliente quer mitigar, se há urgência ou prazo para assinatura. Fazer perguntas de elicitação se necessário para garantir clareza total do objetivo.
**Output:** Briefing consolidado com objetivo jurídico, partes e contexto de negócio claramente definidos.

### Step 2: Identificação das Partes Envolvidas
**Action:** Coletar a qualificação completa de todas as partes: nome completo ou razão social, CPF/CNPJ, endereço, representante legal (para pessoas jurídicas), cargo e poderes de representação. Verificar se a parte tem capacidade legal para contratar. Identificar se há necessidade de testemunhas, reconhecimento de firma ou registro em cartório.
**Output:** Bloco de qualificação das partes completo e juridicamente adequado.

### Step 3: Definição de Escopo
**Action:** Detalhar com precisão o objeto do contrato — o que será entregue, prestado ou realizado. Definir: entregáveis específicos, critérios de aceitação, exclusões expressas do escopo, condições de alteração do escopo (aditivos). Evitar linguagem vaga. Cada obrigação deve ser mensurável e verificável.
**Output:** Cláusula de objeto e escopo redigida com precisão, critérios claros e exclusões documentadas.

### Step 4: Cláusulas Essenciais
**Action:** Redigir o conjunto de cláusulas obrigatórias para o tipo de contrato identificado, incluindo: objeto, prazo, valor e forma de pagamento, obrigações de cada parte, direitos de cada parte, propriedade intelectual (quando aplicável), sigilo e confidencialidade, proteção de dados (LGPD), responsabilidade civil e limitações, penalidades e multas, rescisão e seus efeitos, vigência e renovação, cessão de direitos, lei aplicável e foro.
**Output:** Corpo principal do contrato com todas as cláusulas essenciais redigidas.

### Step 5: Cláusulas de Proteção
**Action:** Adicionar cláusulas de proteção específicas para o posicionamento do cliente no contrato, incluindo conforme aplicável: limitação de responsabilidade a valor máximo do contrato, cláusula penal proporcional, non-compete e non-solicitation com prazo e abrangência definidos, propriedade intelectual atribuída ao cliente, garantias contratuais e SLA, indemnização por violação de representações, cláusula de força maior bem definida, mecanismo de resolução de disputas (arbitragem ou mediação).
**Output:** Cláusulas de proteção adicionadas ao instrumento com justificativa de cada proteção inserida.

### Step 6: Revisão Final
**Action:** Realizar revisão completa do instrumento verificando: (a) consistência interna — nenhuma cláusula contradiz outra, (b) numeração e referências cruzadas corretas, (c) adequação à legislação vigente (CC/2002, CDC se aplicável, LGPD, CLT se houver relação de trabalho, etc.), (d) linguagem clara e sem ambiguidades, (e) formalidades legais presentes (local, data, assinaturas, testemunhas se necessário). Apresentar versão final ao cliente com campo de observações.
**Output:** Contrato final revisado e formatado, pronto para assinatura, com nota de orientação ao cliente sobre os próximos passos.

---

## Output

Instrumento contratual completo contendo:
1. Preâmbulo com qualificação das partes
2. Cláusulas de objeto e escopo
3. Cláusulas de prazo, valor e pagamento
4. Direitos e obrigações das partes
5. Cláusulas de proteção personalizadas
6. Disposições gerais (rescisão, responsabilidade, foro)
7. Espaço para assinaturas e testemunhas
8. Nota de orientação ao cliente

---

## Quality Criteria

- [ ] Qualificação completa de todas as partes incluída
- [ ] Objeto do contrato descrito com precisão e sem ambiguidade
- [ ] Todas as obrigações de cada parte claramente definidas
- [ ] Cláusulas de proteção adequadas ao posicionamento do cliente
- [ ] Conformidade com a legislação brasileira vigente verificada
- [ ] LGPD abordada quando há tratamento de dados pessoais
- [ ] Cláusula de rescisão clara com consequências definidas
- [ ] Foro e lei aplicável definidos
- [ ] Linguagem acessível sem perda de rigor jurídico
- [ ] Contrato revisado internamente antes da entrega

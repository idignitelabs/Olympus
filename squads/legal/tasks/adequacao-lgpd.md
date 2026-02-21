# Task: Adequação LGPD

**Task ID:** adequacao-lgpd
**Version:** 1.0
**Purpose:** Avaliar e estruturar a conformidade da empresa com a Lei Geral de Proteção de Dados (Lei 13.709/2018), cobrindo mapeamento de dados, bases legais, políticas, DPO, RIPD e plano de resposta a incidentes.
**Specialist:** @lgpd-specialist
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| nome_empresa | string | Sim | Razão social e CNPJ da empresa |
| setor | string | Sim | Setor de atividade da empresa |
| porte_empresa | string | Sim | Porte: MEI, ME, EPP, Médio ou Grande Porte |
| descricao_negocio | text | Sim | Descrição dos principais produtos/serviços e como a empresa opera |
| dados_coletados | text | Sim | Descrição dos dados pessoais coletados (clientes, colaboradores, fornecedores, usuários) |
| dados_sensiveis | boolean | Sim | A empresa trata dados pessoais sensíveis? (saúde, biometria, origem racial, crenças, etc.) |
| transferencia_internacional | boolean | Não | A empresa transfere dados para fora do Brasil (nuvem estrangeira, parceiros internacionais)? |
| nivel_adequacao_atual | string | Não | Nível de adequação atual estimado: Inicial, Parcial ou Avançado |
| dpo_existente | boolean | Não | Já há um DPO (Encarregado) nomeado? |
| incidente_anterior | boolean | Não | A empresa já sofreu algum incidente de segurança com dados pessoais? |

---

## Steps

### Step 1: Mapeamento de Dados Pessoais (Data Mapping)
**Action:** Realizar o inventário completo dos dados pessoais tratados pela empresa, identificando para cada fluxo de dados: (a) Categoria de dados: identificação (nome, CPF, e-mail), contato (telefone, endereço), financeiros, comportamentais, sensíveis (saúde, biometria, religião, orientação sexual, etc.), (b) Titulares dos dados: clientes, colaboradores, fornecedores, usuários da plataforma, menores de idade, (c) Finalidade do tratamento: para que os dados são utilizados, (d) Base legal que justifica o tratamento (a definir no Step 2), (e) Origem dos dados: coletados diretamente, de terceiros, público geral, (f) Armazenamento: onde ficam (banco de dados, planilhas, e-mail, nuvem, papel), por quanto tempo, (g) Compartilhamento: com quem os dados são compartilhados (operadores, controladores conjuntos, terceiros), (h) Transferência internacional: se aplicável. Documentar em Registro de Atividades de Tratamento (RAT).
**Output:** Registro de Atividades de Tratamento (RAT) completo com todos os fluxos de dados mapeados.

### Step 2: Base Legal por Tratamento
**Action:** Para cada atividade de tratamento mapeada no Step 1, identificar e documentar a base legal aplicável conforme o art. 7º da LGPD (dados comuns) e art. 11 (dados sensíveis): (a) Consentimento — livre, informado, específico e inequívoco; quando é adequado e quando não é recomendável como base legal única, (b) Contrato — execução de contrato com o titular ou procedimentos pré-contratuais, (c) Obrigação legal — cumprimento de obrigação legal ou regulatória pelo controlador, (d) Interesses legítimos — quando aplicável e como documentar o Legitimate Interest Assessment (LIA), (e) Proteção ao crédito — para dados de adimplência/inadimplência, (f) Outras bases: tutela da saúde, exercício regular de direitos, proteção da vida. Para dados sensíveis: bases restritas do art. 11 (consentimento específico, obrigação legal, políticas de saúde, exercício de direitos). Alertar para bases legais inadequadas identificadas na operação atual.
**Output:** Mapeamento de bases legais por atividade de tratamento, identificação de tratamentos sem base legal e recomendações de adequação.

### Step 3: Políticas de Privacidade e Documentação
**Action:** Elaborar ou revisar os documentos de privacidade da empresa: (a) Política de Privacidade Externa (para titulares — clientes, usuários): direitos dos titulares, dados coletados, finalidades, bases legais, prazo de retenção, compartilhamento, canal de contato com DPO, como exercer direitos, cookies (se website); deve ser clara, acessível e em linguagem simples; verificar se está publicada em local de fácil acesso, (b) Política de Privacidade Interna / Política de Proteção de Dados: diretrizes para colaboradores, o que é permitido e proibido no tratamento de dados, responsabilidades internas, (c) Política de Retenção e Descarte de Dados: prazo de guarda por categoria de dado (legal, contratual, operacional), procedimento de descarte seguro, (d) Política de Cookies: categorias, opt-in/opt-out, cookie banner com consentimento granular, (e) Avisos de privacidade específicos: para colaboradores (recrutamento, monitoramento), fornecedores, parceiros. Verificar conformidade com arts. 9º, 18 e 37 da LGPD.
**Output:** Conjunto de políticas de privacidade redigidas ou revisadas, com lista de documentos a publicar/distribuir.

### Step 4: Gestão do Consentimento
**Action:** Estruturar o mecanismo de coleta e gestão de consentimento para os casos em que ele é a base legal escolhida: (a) Requisitos do consentimento válido — livre (sem condicionamento ao serviço quando possível), informado (titular sabe o que está autorizando), específico (por finalidade) e inequívoco (ação afirmativa, não silêncio), (b) Mecanismos de coleta: checkbox opt-in (nunca pré-marcado), termo de consentimento assinado, registro de aceite digital com timestamp, (c) Gestão do consentimento: como registrar e armazenar a evidência de consentimento, (d) Retirada do consentimento: mecanismo fácil e gratuito para revogação a qualquer momento, efeitos da revogação nas operações, (e) Consentimento de menores — 16-18 anos: consentimento próprio; menor de 16 anos: consentimento dos pais ou responsáveis; verificação de idade, (f) Distinção entre consentimento e outros mecanismos: quando usar e quando substituir por interesses legítimos ou contrato. Criar fluxo de consentimento para cada ponto de coleta de dados.
**Output:** Framework de gestão de consentimento com mecanismos de coleta, armazenamento, revogação e tratamento de menores.

### Step 5: DPO — Nomeação e Estruturação
**Action:** Avaliar a necessidade e estruturar a função de Encarregado pelo Tratamento de Dados Pessoais (DPO): (a) Obrigatoriedade — verificar se a empresa é obrigada a ter DPO (grandes volumes de dados, dados sensíveis, atividade de risco); as microempresas e EPPs podem ser dispensadas por regulamento da ANPD, (b) Perfil do DPO — interno ou externo (DPO as a Service), pessoa física ou jurídica, conhecimentos necessários (direito, TI, gestão), (c) Atribuições legais do DPO (art. 41 LGPD): canal de comunicação com titulares, orientação a colaboradores, receber comunicações da ANPD, verificar cumprimento da LGPD, (d) Processo de nomeação: ato formal de nomeação, publicação dos dados de contato do DPO, registro na ANPD (quando exigido), (e) Autonomia — o DPO deve reportar diretamente à Alta Direção sem subordinação à área de negócios, (f) Ferramentas e recursos para o DPO exercer a função. Redigir o ato de nomeação e a descrição de função do DPO.
**Output:** Ato de nomeação do DPO, descrição de função, estrutura de reporte e canal de comunicação com titulares.

### Step 6: RIPD — Relatório de Impacto à Proteção de Dados
**Action:** Elaborar o Relatório de Impacto à Proteção de Dados Pessoais (RIPD) conforme art. 38 da LGPD e diretrizes da ANPD para as atividades de alto risco identificadas: (a) Identificar atividades de tratamento que exigem RIPD: dados sensíveis, dados de menores, dados em larga escala, vigilância sistemática, decisões automatizadas com efeitos jurídicos, (b) Para cada atividade de alto risco: descrever o tratamento, finalidade e necessidade, riscos identificados para os titulares (probabilidade e gravidade), medidas de mitigação adotadas ou planejadas, avaliação residual após mitigações, (c) Decisões automatizadas (art. 20 LGPD) — perfilamento, scoring de crédito, recomendações algorítmicas: direito de revisão pelo titular, explicação da lógica, contestação; (d) Medidas de segurança técnicas e organizacionais: criptografia, controle de acesso, logs, anonimização, pseudonimização, backups, testes de invasão (pentest), (e) Gestão de fornecedores e operadores: contratos de processamento de dados, cláusulas de responsabilidade, auditoria de fornecedores.
**Output:** RIPD completo para as atividades de alto risco, com análise de riscos, medidas de mitigação e avaliação residual.

### Step 7: Plano de Resposta a Incidentes
**Action:** Estruturar o Plano de Resposta a Incidentes de Segurança com Dados Pessoais: (a) Definição de incidente: o que constitui um incidente reportável (acesso não autorizado, vazamento, perda, alteração, destruição de dados pessoais), (b) Equipe de resposta — CSIRT ou equivalente: composição, responsabilidades, contatos de emergência, (c) Fluxo de resposta: detecção/identificação → contenção → avaliação de impacto → notificação → erradicação → recuperação → lições aprendidas, (d) Critérios de notificação à ANPD: incidentes com risco relevante para os titulares devem ser notificados em até 72 horas após o conhecimento (prazo recomendado pela ANPD; verificar regulamentação atual), (e) Notificação aos titulares: quando comunicar, forma (e-mail, push, comunicado público), linguagem adequada, direitos dos titulares no contexto do incidente, (f) Registro de incidentes: log de todos os incidentes, investigados ou não, com data, natureza, dados afetados, titulares impactados e ações tomadas, (g) Simulações e testes do plano — tabletop exercises semestrais. Definir templates de comunicação para ANPD e para titulares.
**Output:** Plano de Resposta a Incidentes completo com fluxo, responsáveis, critérios de notificação e templates de comunicação.

---

## Output

Programa de Adequação LGPD completo contendo:
1. Registro de Atividades de Tratamento (RAT)
2. Mapeamento de bases legais por tratamento
3. Conjunto de políticas de privacidade (externa, interna, retenção, cookies)
4. Framework de gestão de consentimento
5. Ato de nomeação e estruturação do DPO
6. RIPD para atividades de alto risco
7. Plano de Resposta a Incidentes
8. Roadmap de implementação e manutenção

---

## Quality Criteria

- [ ] Todos os fluxos de dados pessoais mapeados no RAT
- [ ] Dados sensíveis identificados e segregados no mapeamento
- [ ] Base legal documentada para cada atividade de tratamento
- [ ] Tratamentos sem base legal identificados e endereçados
- [ ] Política de privacidade externa em linguagem acessível ao titular
- [ ] Consentimento: opt-in ativo, específico e revogável
- [ ] DPO nomeado com dados de contato publicados
- [ ] RIPD elaborado para todas as atividades de alto risco
- [ ] Plano de resposta a incidentes com prazo de 72h para ANPD
- [ ] Contratos com operadores incluem cláusulas de proteção de dados
- [ ] Conformidade verificada com arts. 7º, 11, 18, 37, 38 e 41 da LGPD

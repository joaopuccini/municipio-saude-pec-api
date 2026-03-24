# PRD - Handover para Desenvolvedor Front-end
## Projeto: Município Saúde - PEC API

### 1. Visão Geral
Este documento descreve as funcionalidades e requisitos de negócio da API do Prontuário Eletrônico do Cidadão (PEC) para a implementação da interface do usuário. O sistema visa modernizar o fluxo clínico municipal, desde a recepção até a consulta médica especializada.

---

### 2. Personas e Acessos (RBAC)
O front-end deve adaptar a interface baseando-se no perfil do usuário logado:

- **Recepcionista**: Cadastra cidadãos, abre atendimentos e gerencia a fila inicial.
- **Enfermeiro(a)**: Acessa a fila de triagem, registra sinais vitais (peso, altura, PA) e classifica o risco.
- **Médico(a)**: Realiza a consulta SOAP, prescreve medicamentos, solicita exames e emite documentos.
- **Administrador**: Gestão técnica total (acesso via bypass em permissões).

---

### 3. Módulos e Fluxos de Usuário

#### 3.1. Autenticação e Sessão
- **Login**: Autenticação via Email/CPF + Senha.
- **Token**: Uso de par `access_token` (curto) e `refresh_token` (longo com rotação).
- **Segurança**: Bloqueio de funcionalidades baseado em Claims de permissões (Ex: `prontuario.cadastrar`).

#### 3.2. Cadastro de Cidadão (CRM do Paciente)
- **Busca**: Pesquisa rápida por CPF, CNS ou Nome.
- **Cadastro**: Coleta de dados demográficos, endereço e contatos.
- **Histórico**: Acesso à Linha do Tempo (Timeline) a partir do perfil do cidadão.

#### 3.3. Recepção e Gestão de Fila
- **Check-in**: Vincular um cidadão a uma Unidade de Saúde (UBS) com uma queixa principal.
- **Fila Dinâmica**: Lista de espera ordenada por Prioridade (0 a 4) e Horário de Chegada.

#### 3.4. Triagem (Sinais Vitais)
- **Aferição**: Interface para entrada de Peso (kg), Altura (m), PA (sistólica/diastólica), Temperatura e Saturação O2.
- **Feedback**: Exibição em tempo real do IMC calculado.
- **Classificação**: Seleção por cores (Sistema Manchester): Azul, Verde, Amarelo, Laranja, Vermelho.

#### 3.5. Consultório Médico (SOAP)
- **Interface Estruturada**: 4 abas ou seções (Subjetivo, Objetivo, Avaliação, Plano).
- **Diagnóstico (Assess)**: Busca e inserção de códigos CID-10 (múltiplos diagnósticos).
- **Plano (Plan)**: 
    - Prescrição de Medicamentos com posologia.
    - Solicitação de Exames com flag de Urgência.
    - Emissão de Atestados com justificativa de afastamento.

#### 3.6. Linha do Tempo Clínica (Timeline)
- **Visualização**: Feed cronológico reverso de todos os eventos do paciente.
- **Detalhes**: Expandir um atendimento para ver quem foi o médico, o que foi prescrito e quais diagnósticos foram feitos.

---

### 4. Requisitos de UX e Design
- **Snake Case**: A API consome e retorna dados em `snake_case` (Ex: `data_nascimento`).
- **Performance**: As listagens de fila devem ser leves para operação rápida em computadores de baixo custo.
- **Feedback Visual**: Confirmações claras ao salvar registros clínicos (transações atômicas).
- **Acessibilidade**: Suporte a leitores de tela e navegação por teclado para médicos em fluxo intenso.

---

### 5. Documentação de Suporte
- **Swagger**: `/swagger` (Especificação completa de campos e verbos).
- **Base URL**: Definida pelo ambiente (Ex: `http://localhost:3000`).

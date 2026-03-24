# PRD - Product Requirements Document: Prontuário Eletrônico Municipal Robusto

## 1. Visão Geral do Produto
O Prontuário Eletrônico Municipal Robusto é um repositório de informações mantidas de forma eletrônica que armazena dados de saúde, clínicos e administrativos dos cidadãos [1]. O objetivo principal é criar um Prontuário Eletrônico do Cidadão (PEC) de alta performance para substituir ou unificar sistemas legados como o e-SUS/PEC e o PEPE [2]. O sistema terá um foco especial na usabilidade para o profissional de saúde e na automação de hardware para agilizar o atendimento [2].

## 2. Objetivos e Benefícios
* **Para os Profissionais:** Centralizar os dados dos cidadãos, padronizar o lançamento de informações e reduzir o tempo de cada consulta (eliminando problemas de legibilidade) [3]. O sistema também atuará como uma ferramenta de organização do processo de trabalho e gerenciamento de filas [3].
* **Para a Gestão:** Fornecer acesso a dados consolidados para subsidiar o planejamento, acompanhar os processos das equipes das Unidades Básicas de Saúde (UBSs), melhorar o fluxo de pessoas e extinguir a necessidade de salas de arquivo físico [4].
* **Para o Cidadão:** Garantir a segurança do paciente, restringir o acesso aos dados clínicos apenas a profissionais cadastrados e evitar a perda de dados por degradação física de papel [5].

## 3. Funcionalidades Principais (Core Features)

### 3.1. Fluxo de Atendimento Clínico (Método SOAP)
O sistema deve suportar o registro clínico estruturado através do método SOAP [6]:
* **S (Subjetivo):** Registro do relato e queixas do paciente [6].
* **O (Objetivo):** Inserção de sinais vitais aferidos na triagem e dados do exame físico [6].
* **A (Avaliação):** Registro de hipóteses diagnósticas e classificação CID [6].
* **P (Plano):** Prescrição de medicamentos, emissão de atestados, solicitação de exames e encaminhamentos para outros pontos da rede de atenção [3, 6].

### 3.2. Automação e Hardware na Triagem
* **Impressão Automática:** O sistema deve imprimir automaticamente etiquetas térmicas ou pulseiras de identificação assim que os sinais vitais forem salvos no momento da triagem [6].
* **Identificação por QR Code:** As etiquetas/pulseiras devem conter um QR Code ofuscado [6]. A leitura deste QR Code abrirá um resumo rápido do paciente (alergias, últimos atendimentos, etc.), acessível apenas após a autenticação do médico [6].

### 3.3. Integração de Dados Cadastrais
* **Busca Automatizada:** Implementação de uma API para busca automática de dados cadastrais e endereço utilizando o CPF ou o número do Cartão SUS do paciente [7].

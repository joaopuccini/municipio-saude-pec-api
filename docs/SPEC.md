# SPEC - Technical Specifications Document: Prontuário Eletrônico Municipal Robusto

## 1. Arquitetura do Sistema (System Design)
A arquitetura baseia-se em uma abordagem de **Microserviços desacoplados** [2]. Esta escolha arquitetural, aliada ao uso de *Load Balancers* (Balanceadores de Carga), tem como objetivo suportar de maneira escalável os picos de acesso que ocorrem rotineiramente nos períodos matinais nas Unidades Básicas de Saúde (UBSs) [2].

## 2. Stack Tecnológico (Backend)
* **Linguagem e Framework:** O backend será desenvolvido em **Node.js** utilizando **TypeScript** e o framework **NestJS** para garantir uma estrutura modular e tipagem estática [2].

## 3. Bancos de Dados
O armazenamento será dividido conforme a característica e a temporalidade dos dados para garantir alta performance [2]:
* **Cassandra:** Banco de dados NoSQL focado em alta disponibilidade e escalabilidade, utilizado para armazenar o histórico clínico de longo prazo, suportando bilhões de registros sem degradação de performance [2].
* **Redis:** Banco de dados em memória, utilizado como cache. Será responsável por gerenciar as filas de triagem e o cache de IDs, garantindo respostas em tempo real durante o fluxo de atendimento da UBS [2].

## 4. Segurança, Privacidade e Conformidade (LGPD)
Como o sistema lida com dados sensíveis de saúde, a segurança é um pilar estrutural:
* **Ofuscação de IDs:** Utilização de **HashIDs** para ofuscar os identificadores nas URLs dos prontuários, evitando enumeração e acessos indevidos [6].
* **Autenticação:** O acesso ao resumo do paciente via leitura de QR Code exige obrigatoriamente a autenticação prévia do médico no sistema [6].
* **Auditoria:** Implementação de logs de auditoria total de acesso e modificação, garantindo conformidade rigorosa com a Lei Geral de Proteção de Dados (LGPD) [6]. O sistema deve restringir o acesso para que apenas profissionais de saúde cadastrados visualizem dados clínicos [5].
* **Backup e Resiliência:** Registro seguro de dados com políticas de backup fáceis de restaurar, prevenindo perdas de informações [4, 5].

## 5. Integrações Externas e Periféricos
* **API de Cadastro:** Integração com base governamental/municipal para resolução de CPF e Cartão SUS, retornando dados demográficos e endereço [7].
* **Hardware:** Integração com impressoras térmicas para emissão automatizada de etiquetas e pulseiras na etapa de triagem [6].

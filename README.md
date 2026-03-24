# 🏥 Município Saúde PEC API

[![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=flat&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Node.js](https://img.shields.io/badge/node.js-6DA55F?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Apache Cassandra](https://img.shields.io/badge/Cassandra-%231287B1.svg?style=flat&logo=apachecassandra&logoColor=white)](https://cassandra.apache.org/)
[![Redis](https://img.shields.io/badge/redis-%23DD0031.svg?style=flat&logo=redis&logoColor=white)](https://redis.io/)
[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=flat&logo=Prisma&logoColor=white)](https://www.prisma.io/)

API de alto desempenho para **Gestão de Prontuário Eletrônico Municipal (PEC)**. Projetada para ser o núcleo de inteligência de uma rede de saúde pública municipal (APS/UBS), focando em robustez, automação de hardware e conformidade rigorosa com os processos clínicos do SUS.

---

## 🚀 Diferenciais Técnicos

### 🏗️ Arquitetura de Missão Crítica
Construída com **NestJS** e **TypeScript**, a API utiliza os padrões de design mais modernos (Dependency Injection, Modular Design) para garantir escalabilidade e manutenibilidade a longo prazo.

### 📊 Persistência de Dados Híbrida
- **Apache Cassandra**: Armazenamento massivo para bilhões de registros clínicos (evoluções, exames, histórico). Garante disponibilidade contínua e escalabilidade horizontal para décadas de dados operacionais.
- **Relacional (Prisma + PostgreSQL)**: Gestão de entidades transacionais como Usuários, Unidades de Saúde e Configurações do sistema.
- **Redis**: Gerenciamento de filas de triagem e fluxo de atendimento em tempo real com latência ultra-baixa.

### 🔒 Segurança e Privacidade (LGPD)
- **HashIDs**: Ofuscação nativa de identificadores internos em URLs e comunicações externas.
- **Auditoria Total**: Logs imutáveis para cada acesso ou modificação em dados sensíveis do cidadão.
- **Criptografia**: Proteção de dados em repouso e em trânsito.

### 📠 Automação de Hardware
Fluxo integrado para comunicação com **impressoras térmicas**, permitindo a impressão automática de etiquetas com QR Codes para:
- Triagem rápida.
- Solicitações de exames.
- Pulseiras de identificação.

---

## 🩺 Funcionalidades Core

| Funcionalidade | Descrição |
| :--- | :--- |
| **Método SOAP Nativo** | Estrutura de dados otimizada para o registro de evolução clínica (Subjetivo, Objetivo, Avaliação e Plano). |
| **Gestão de Fluxo** | Monitoramento em tempo real do tempo de espera e status de atendimento na unidade. |
| **Interoperabilidade** | Integração com APIs externas para validação de CPF/CNS e endereços (correios/governo). |
| **Segurança do Paciente** | Prescrições e atestados digitais legíveis e rastreáveis, eliminando erros de interpretação. |

---

## 🛠️ Stack Tecnológica

- **Framework**: [NestJS](https://nestjs.com/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Bancos de Dados**: 
  - [Apache Cassandra](https://cassandra.apache.org/) (Série Temporal/Clínico)
  - [PostgreSQL](https://www.postgresql.org/) (Relacional via [Prisma](https://www.prisma.io/))
- **Cache/Fila**: [Redis](https://redis.io/)
- **Documentação**: [Swagger / OpenAPI](https://swagger.io/)

---

## ⚙️ Configuração Local

### Pré-requisitos
- Node.js >= 18.x
- Docker & Docker Compose

### Instalação
1. Clone o repositório
   ```bash
   git clone https://github.com/joaopuccini/municipio-saude-pec-api.git
   ```
2. Instale as dependências
   ```bash
   npm install
   ```
3. Suba os serviços de infraestrutura
   ```bash
   docker-compose up -d
   ```
4. Configure o `.env` seguindo o `.env.example`
5. Execute as migrações (se aplicável)
   ```bash
   npx prisma migrate dev
   ```
6. Inicie o servidor
   ```bash
   npm run start:dev
   ```

---

## 📄 Licença

Este projeto é de uso exclusivo e restrito. Copyright © 2026 Município Saúde.

# 🤖 PROMPTS PARA AI AGENT - Use Estes Exatamente

**Copie e Cole Um Desses Prompts Exatamente Como Está Abaixo**

---

## 📋 PROMPT 1: Implementar Novo Módulo (Mais Comum)

```
Você é um especialista em arquitetura NestJS.

Leia PRIMEIRO:
- docs/arquitetura/INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md
- docs/arquitetura/EXEMPLOS-REAIS-CODIGO.md

Você vai implementar um novo módulo seguindo EXATAMENTE o checklist de 60 itens de INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md

O módulo é: [NOME_DO_MODULO]
Descrição: [DESCRIÇÃO_DO_MODULO]
Entidades: [LISTAR CAMPOS/PROPRIEDADES]

Siga:
1. Checklist de 60 itens em INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md
2. Use templates de EXEMPLOS-REAIS-CODIGO.md como base
3. Regras mandatórias: SEMPRE Either em Repository, SEMPRE Logger, SEMPRE DTO
4. Crie testes POSTMAN conforme seção 6 de INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md
5. Sync permissões ao final: npm run sync:permissoes-controllers

Você terá sucesso? Responda SIM e comece!
```

**Como usar:**
```
Substitua:
- [NOME_DO_MODULO] → ex: "Departamentos", "Equipamentos", "Configurações"
- [DESCRIÇÃO_DO_MODULO] → ex: "Gerenciar departamentos da saúde"
- [LISTAR CAMPOS] → ex: "nome, codigo, descricao, gerente_id"
```

---

## 📋 PROMPT 2: Entender a Arquitetura Primeiro

```
Leia PRIMEIRO:
- docs/arquitetura/COMECE-AQUI-GUIA-INICIO-RAPIDO.md
- docs/arquitetura/RESUMO-EXECUTIVO-2MIN.md
- docs/arquitetura/QUICK-REFERENCE-ARQUITETURA.md

Depois responda com suas próprias palavras:

1. O que é Either Pattern e por que usamos Left/Right?
2. Como RequestId e Logger funcionam juntos?
3. Qual é a ordem de camadas (Controller → ? → ? → ?)?
4. Por que NUNCA retornar Entity do Service?
5. O que é @RequirePermissions e como funciona?

Depois de entender, você está pronto para implementar módulos!
```

---

## 📋 PROMPT 3: Implementar com Banco de Dados Novo

```
Você é especialista em NestJS + Prisma.

Leia:
- docs/arquitetura/PREMISSA-ARQUITETURA-PROJETO-BASE.md (seção Database)
- docs/arquitetura/INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md

Vou implementar um novo módulo COM uma NOVA tabela no Prisma.

Módulo: [NOME]
Tabela Prisma:
  - nome: [NOME_TABELA]
  - campos: [LISTAR: campo1 (tipo), campo2 (tipo), ...]
  - relacionamentos: [ex: usuario_id → Usuario]

Seu trabalho:
1. Adicionar model ao prisma/schema.prisma
2. Executar: npm run prisma:generate
3. Se tabela nova: npm run prisma:migrate:dev
4. Depois seguir checklist de 60 itens de INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md

Pode começar? SIM/NÃO
```

---

## 📋 PROMPT 4: Corrigir Módulo Existente

```
Você é especialista em NestJS e padrões arquiteturais.

Leia PRIMEIRO:
- docs/arquitetura/INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md (seção Regras Mandatórias)
- docs/arquitetura/QUICK-REFERENCE-ARQUITETURA.md (seção Anti-patterns)

Vou passsar um módulo que NÃO está seguindo o padrão.

Problemas encontrados:
1. [DESCREVER PROBLEMA]
2. [DESCREVER PROBLEMA]
3. [DESCREVER PROBLEMA]

Você vai:
1. Verificar contra checklist de INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md
2. Listar o que está errado
3. Corrigir seguindo os padrões
4. Executar os 6 testes de validação

Pronto? SIM
```

---

## 📋 PROMPT 5: Implementar Testes POSTMAN

```
Você é especialista em testes API e POSTMAN.

Leia:
- docs/arquitetura/EXEMPLOS-REAIS-CODIGO.md (seção 7 - Testes POSTMAN)

Vou implementar testes para o módulo: [NOME_MODULO]

Seu trabalho:
1. Criar 6 testes (login, POST, GET, PATCH, DELETE, LIST)
2. Conforme exemplo em EXEMPLOS-REAIS-CODIGO.md seção 7
3. Documentar cada teste com comentários
4. Testar todos os status codes (201, 200, 404, 400, 403)

Endpoints a testar:
- POST /[modulos] → 201
- GET /[modulos]/:id → 200
- PATCH /[modulos]/:id → 200
- DELETE /[modulos]/:id → 204
- GET /[modulos]?page=1&limit=10 → 200
- SEM token → 401

Pode começar? SIM
```

---

## 📋 PROMPT 6: Ajuda com Dúvida Específica

```
Leia:
- docs/arquitetura/QUICK-REFERENCE-ARQUITETURA.md
- docs/arquitetura/MAPA-MENTAL-ARQUITETURA.md

Tenho dúvida sobre: [DESCREVER DÚVIDA]

Exemplos:
- "Como funciona Either Pattern no Repository?"
- "Por que Logger precisa de RequestContext?"
- "Qual a ordem correta de camadas?"
- "Como validar DTOs com class-validator?"
- "Como sincronizar permissões?"

Explicar com exemplo de código se possível.
```

---

## 📋 PROMPT 7: Revisar Código Antes de Commitar

```
Você é reviewer de código em arquitetura NestJS.

Leia:
- docs/arquitetura/INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md (Checklist final - 50 itens)

Vou passar código do módulo: [NOME]

Você vai:
1. Verificar contra todos os 50 itens do checklist final
2. Listar o que está OK e o que precisa corrigir
3. Marcar como "PRONTO PARA COMMIT" se tudo passar
4. Sugerir correções se necessário

Aqui está o código:
[COLAR CÓDIGO]
```

---

## 📋 PROMPT 8: Gerar Documentação do Módulo

```
Leia:
- docs/arquitetura/EXEMPLOS-REAIS-CODIGO.md (seção 4 - Controller)

Vou gerar documentação para o módulo: [NOME]

Seu trabalho:
1. Extrair endpoints do Controller
2. Documentar cada um com:
   - Método HTTP
   - URL
   - Parâmetros
   - Body (exemplo)
   - Response (exemplo)
   - Status codes possíveis
   - Permissões necessárias
3. Formato: Markdown pronto para README

Endpoints:
[LISTAR ENDPOINTS]
```

---

## 📋 PROMPT 9: Setup Inicial (Primeira Vez)

```
Você é especialista em NestJS.

Este é meu PRIMEIRO módulo no projeto.

Leia TUDO:
1. docs/arquitetura/COMECE-AQUI-GUIA-INICIO-RAPIDO.md
2. docs/arquitetura/RESUMO-EXECUTIVO-2MIN.md
3. docs/arquitetura/QUICK-REFERENCE-ARQUITETURA.md
4. docs/arquitetura/MAPA-MENTAL-ARQUITETURA.md
5. docs/arquitetura/EXEMPLOS-REAIS-CODIGO.md
6. docs/arquitetura/INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md

Depois:
1. Confirme que entendeu os padrões
2. Confirme que consegue implementar o módulo de exemplo (Departamentos)
3. Liste os 5 conceitos principais
4. Estou pronto para implementar meu PRIMEIRO módulo

Módulo: [NOME_PRIMEIRO_MODULO]

Você entendeu? Responda com "SIM, entendi" e listar os 5 conceitos.
```

---

## 📋 PROMPT 10: Implementar com Relacionamentos Complexos

```
Você é especialista em Prisma + NestJS + relacionamentos.

Leia:
- docs/arquitetura/PREMISSA-ARQUITETURA-PROJETO-BASE.md (seção Business Logic)
- docs/arquitetura/INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md

Vou implementar módulo COM relacionamentos:

Módulo: [NOME]
Entidade principal: [NOME_ENTIDADE]
Relacionamentos:
  - [CAMPO] → [TABELA_RELACIONADA] (1:N / N:N)
  - [CAMPO] → [TABELA_RELACIONADA] (1:N / N:N)

Seu trabalho:
1. Adicionar models ao Prisma schema
2. Criar migration
3. Implementar Repository com includes corretos
4. Validar relacionamentos no Service
5. Testar endpoints com dados relacionados

Estrutura:
[DESCREVER ESTRUTURA]

Pode começar? SIM
```

---

## 🎯 QUAL PROMPT USAR?

| Situação | Prompt |
|----------|--------|
| **Implementar novo módulo** | PROMPT 1 |
| **Entender arquitetura** | PROMPT 2 |
| **Novo módulo + banco novo** | PROMPT 3 |
| **Corrigir módulo errado** | PROMPT 4 |
| **Fazer testes POSTMAN** | PROMPT 5 |
| **Dúvida específica** | PROMPT 6 |
| **Revisar antes de commit** | PROMPT 7 |
| **Gerar documentação** | PROMPT 8 |
| **Primeira vez** | PROMPT 9 |
| **Relacionamentos complexos** | PROMPT 10 |

---

## 🚀 EXEMPLO PRÁTICO

### Você quer implementar módulo "Equipamentos"

```
Copie e cole EXATAMENTE:

Você é um especialista em arquitetura NestJS.

Leia PRIMEIRO:
- docs/arquitetura/INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md
- docs/arquitetura/EXEMPLOS-REAIS-CODIGO.md

Você vai implementar um novo módulo seguindo EXATAMENTE o checklist de 60 itens de INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md

O módulo é: Equipamentos
Descrição: Gerenciar equipamentos médicos e hospitalares
Entidades: 
  - id (Int)
  - nome (String)
  - codigo (String)
  - descricao (String)
  - departamento_id (Int) → Departamento
  - ativo (Boolean)
  - criadoEm (DateTime)

Siga:
1. Checklist de 60 itens em INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md
2. Use templates de EXEMPLOS-REAIS-CODIGO.md como base
3. Regras mandatórias: SEMPRE Either em Repository, SEMPRE Logger, SEMPRE DTO
4. Crie testes POSTMAN conforme seção 6 de INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md
5. Sync permissões ao final: npm run sync:permissoes-controllers

Você terá sucesso? Responda SIM e comece!
```

AI vai responder: **SIM** e começar a implementar!

---

## ✨ DICAS IMPORTANTES

✅ **Sempre referencie os docs** - "Leia docs/arquitetura/..."  
✅ **Seja específico** - Diga exatamente o que quer  
✅ **Use templates** - AI saberá que deve seguir padrão de EXEMPLOS-REAIS  
✅ **Mencione checklist** - AI vai validar contra 60 itens  
✅ **Peça testes** - AI fará os 6 testes POSTMAN  
✅ **Sincronize permissões** - Sempre no final: `npm run sync:permissoes-controllers`

---

**Use um dos prompts acima e seu Agent implementará perfeitamente!** 🚀

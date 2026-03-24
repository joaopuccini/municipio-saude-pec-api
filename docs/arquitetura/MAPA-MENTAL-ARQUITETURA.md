# 🧠 MAPA MENTAL - Arquitetura Visual

## 1. FLUXO DE UMA REQUISIÇÃO

```
┌─────────────────────────────────────────────────────────────────────┐
│                        HTTP REQUEST                                 │
│                       (POST /usuarios)                              │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│              LoggingInterceptor                                      │
│  ✓ Gera UUID: 550e8400-e29b-41d4-a716-446655440000                 │
│  ✓ Executa RequestContextService.run(uuid)                         │
│  ✓ Loga: "Requisição recebida"                                     │
│  ✓ RequestId fica "flutuando" via AsyncLocalStorage                │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│              Controller (UsuariosController)                         │
│  ✓ @Post('/usuarios')                                              │
│  ✓ @RequirePermissions('usuarios.criar')                           │
│  ✓ @UseGuards(JwtAuthGuard, PermissionsGuard)                      │
│  ✓ @Body() dto: CreateUsuarioDto ← validado aqui!                 │
│  ✓ Chama: this.service.create(dto)                                │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│              Service (UsuariosService)                              │
│  ✓ this.logger.info('Criando usuário')  ← requestId automático!   │
│  ✓ Validações de negócio                                           │
│  ✓ Chama: this.repository.create(dto)                             │
│  ✓ Verifica: if (result.isLeft()) throw Error                     │
│  ✓ Retorna: this.mapToDto(result.success) ← DTO!                  │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│              Repository (UsuariosRepository)                         │
│  ✓ this.logger.info('Criando usuário')  ← requestId automático!   │
│  ✓ Chama: this.prismaAdapter.create()                             │
│  ✓ Retorna: Either<Error, Usuario>                                │
│    ├─ if isLeft → return left(error)                              │
│    └─ if isRight → return right(usuario)                          │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│              PrismaAdapter                                           │
│  ✓ Wraps: this.prisma.usuario.create({...})                        │
│  ✓ Retorna: Either<Error, Usuario>                                │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│              PostgreSQL                                              │
│  ✓ INSERT INTO usuarios (...)                                      │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼ (resposta)
┌─────────────────────────────────────────────────────────────────────┐
│  {                                                                  │
│    "id": 1,                                                         │
│    "nomeCompleto": "João Silva",                                   │
│    "email": "joao@example.com",                                    │
│    "criadoEm": "2026-03-24T10:30:45.123Z"                          │
│  }  ← DTO (nunca retorna Entity)                                   │
│                                                                     │
│  [LOG] 2026-03-24T10:30:45.123Z [550e8400...] Usuário criado      │
│        ↑ RequestId automático do LoggingInterceptor               │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. ESTRUTURA DE MÓDULO

```
src/[MODULO]/
│
├── [modulo].module.ts
│   └── @Module({
│       controllers: [[MODULO]Controller],
│       providers: [[MODULO]Service],
│       exports: [[MODULO]Service]
│   })
│
├── [modulo].controller.ts
│   ├── @Controller('[modulos]')
│   ├── @UseGuards(JwtAuthGuard, PermissionsGuard)
│   ├── @RequirePermissions('[modulo].criar')
│   ├── @Post()
│   ├── @Get(':id')
│   ├── @Patch(':id')
│   ├── @Delete(':id')
│   └── Injeta → Service
│
├── [modulo].service.ts
│   ├── constructor(
│   │   private repository: [MODULO]Repository,
│   │   private logger: LoggerService
│   │ )
│   ├── async create(dto) → [MODULO]Dto
│   ├── async getById(id) → [MODULO]Dto
│   ├── async update(id, dto) → [MODULO]Dto
│   ├── async delete(id) → void
│   └── private mapToDto(entity) → [MODULO]Dto
│
├── [modulo].dto.ts
│   ├── export class Create[MODULO]Dto
│   │   └── @IsNotEmpty() @IsString() @MaxLength(200) campo: string;
│   ├── export class Update[MODULO]Dto
│   │   └── @IsOptional() @IsString() campo?: string;
│   └── export class [MODULO]Dto
│       └── id, campo, criadoEm, ...
│
src/infrastructure/repositories/[MODULO]/
│
└── [modulo].repository.ts
    ├── constructor(
    │   private prismaAdapter: PrismaAdapterService,
    │   private logger: LoggerService
    │ )
    ├── async create(data) → Either<Error, Entity>
    ├── async findById(id) → Either<Error, Entity>
    ├── async findMany(where) → Either<Error, Entity[]>
    ├── async update(id, data) → Either<Error, Entity>
    └── async delete(id) → Either<Error, void>
```

---

## 3. EITHER PATTERN - Esquerda vs Direita

```
            Promise<Either<Error, Usuario>>
                          │
                    ┌─────┴─────┐
                    │           │
                    ▼           ▼
              Left (Erro)   Right (Sucesso)
                    │           │
              isLeft() = true   isRight() = true
              error: Error      success: Usuario
                    │           │
                    ▼           ▼
              Jogar exceção  Usar .success
              NotFoundException/BadRequestException


// USO
const result = await this.repository.findById(id);

if (result.isLeft()) {              if (result.isRight()) {
  ┌─────────────────────────┐      ┌─────────────────────────┐
  │ Erro!                   │      │ Sucesso!                │
  │ throw new Error();       │      │ return result.success;  │
  └─────────────────────────┘      └─────────────────────────┘
}

// ❌ NUNCA faça isso:
return result.success;  // ← CRASH se isLeft!
```

---

## 4. LAYERS - Responsabilidades

```
┌──────────────────────────────────────────────────────────┐
│                  CONTROLLER LAYER                        │
│  ✓ Recebe HTTP request                                  │
│  ✓ Valida autenticação (JWT)                            │
│  ✓ Valida autorização (Permissões)                      │
│  ✓ Valida DTO (class-validator)                         │
│  ✓ Chama Service (nunca direto Repository)              │
│  ✓ Retorna DTO (nunca Entity)                           │
│  ✓ HTTP status codes apropriados                        │
└────────────────┬─────────────────────────────────────────┘
                 │ chama
                 ▼
┌──────────────────────────────────────────────────────────┐
│                  SERVICE LAYER                           │
│  ✓ Lógica de negócio (domain rules)                     │
│  ✓ Orquestra múltiplas operações                        │
│  ✓ Valida regras de negócio                             │
│  ✓ Mapeia Entity → DTO                                  │
│  ✓ Lança exceções HTTP se necessário                    │
│  ✓ Loga operações importantes                           │
│  ✓ Chama Repository                                     │
└────────────────┬─────────────────────────────────────────┘
                 │ chama + verifica Either
                 ▼
┌──────────────────────────────────────────────────────────┐
│                  REPOSITORY LAYER                        │
│  ✓ Acesso a dados (CRUD)                                │
│  ✓ Retorna Either<Error, Entity>                        │
│  ✓ Loga operações de BD                                 │
│  ✓ Nunca lança exceção (retorna Left)                   │
│  ✓ Injeta PrismaAdapterService                          │
│  ✓ Nunca chamado direto do Controller                   │
└────────────────┬─────────────────────────────────────────┘
                 │ chama
                 ▼
┌──────────────────────────────────────────────────────────┐
│                  PRISMA ADAPTER                          │
│  ✓ Wraps Prisma Client                                  │
│  ✓ Retorna Either<Error, any>                           │
│  ✓ Tratamento de erros padronizado                      │
└────────────────┬─────────────────────────────────────────┘
                 │ chama
                 ▼
┌──────────────────────────────────────────────────────────┐
│                  PRISMA CLIENT                           │
│  ✓ Comunicação com PostgreSQL                           │
│  ✓ Queries, Mutations                                   │
└────────────────┬─────────────────────────────────────────┘
                 │ SQL
                 ▼
┌──────────────────────────────────────────────────────────┐
│                  PostgreSQL                              │
│  ✓ Persistência de dados                                │
│  ✓ ACID transactions                                    │
└──────────────────────────────────────────────────────────┘
```

---

## 5. VALIDAÇÕES - Em Que Camada?

```
Request vem com dados inválidos
│
├─ Validação DTO (class-validator)
│  └─ @IsNotEmpty, @IsEmail, @MaxLength, etc.
│     ├─ Falha? → 400 Bad Request (Controller)
│     └─ Sucesso? → vai para Service
│
├─ Validações de Negócio (Service)
│  └─ Email já existe? Departamento existe? ...
│     ├─ Falha? → 409 Conflict / 400 BadRequest (Service)
│     └─ Sucesso? → vai para Repository
│
└─ Validações de Dados (Repository)
   └─ Erro ao inserir no BD? FK violada? ...
      ├─ Falha? → Left(error) (Repository)
      └─ Sucesso? → Right(entity) (Repository)


ORDEM DE VALIDAÇÃO:
1. DTO (mais rápido - rejeita ruído)
2. Negócio (regras da aplicação)
3. Banco (constraints)
```

---

## 6. LOGGER COM REQUESTID

```
Console Output:
┌────────────────────────────────────────────────────────┐
│ [LOG] 2026-03-24T10:30:45.123Z [550e8400-e29b...      │
│                                  ↑ RequestId           │
│                              AsyncLocalStorage         │
│                                  ↓                     │
│       LoggingInterceptor → RequestContextService       │
│       ↓                                                │
│       LoggerService (service, repository) autom!      │
│                                                        │
│ [INFO] 2026-03-24T10:30:46.001Z [550e8400-e29b...   │
│ [INFO] 2026-03-24T10:30:46.101Z [550e8400-e29b...   │
│ [INFO] 2026-03-24T10:30:46.201Z [550e8400-e29b...   │
│                                                        │
│ → Todos os logs da requisição com MESMO UUID!        │
│   Fácil rastrear o fluxo completo!                  │
└────────────────────────────────────────────────────────┘
```

---

## 7. PERMISSÕES - Fluxo

```
Request chega com Authorization header
│
├─ JwtAuthGuard
│  └─ Valida token JWT
│     ├─ Inválido? → 401 Unauthorized
│     └─ Válido? → extrai user.permissoes[] do payload
│
├─ PermissionsGuard
│  └─ Lê @RequirePermissions([...])
│     ├─ User tem permissão? → continua
│     └─ Não tem? → 403 Forbidden
│
└─ Executa endpoint


@RequirePermissions('usuarios.criar', 'usuarios.gerenciar')
┌──────────┬──────────────────────────────────┐
│          │                                  │
▼          ▼                                  ▼
Se user tiver 'usuarios.criar' OU 'usuarios.gerenciar'
→ Executa
Senão
→ 403 Forbidden
```

---

## 8. INJEÇÃO DE DEPENDÊNCIAS - Padrão

```
app.module.ts
│
├─ @Module({
│    imports: [SharedModule, RepositoriesModule, UsuariosModule]
│  })
│
├─ UsuariosModule
│  └─ @Module({
│       providers: [UsuariosService],
│       controllers: [UsuariosController],
│       exports: [UsuariosService]
│     })
│
├─ UsuariosService
│  └─ constructor(
│       private repository: UsuariosRepository,  ← injetado
│       private logger: LoggerService            ← injetado
│     )
│
└─ UsuariosController
   └─ constructor(
        private service: UsuariosService        ← injetado
      )


REGRA: Sempre constructor injection (NestJS)
       Nunca: new Service()
```

---

## 9. PIPELINE DE TESTES

```
Implementou módulo novo?
│
├─ [ ] Manual Test (POSTMAN)
│  ├─ [ ] POST (create) com dados válidos → 201
│  ├─ [ ] POST com DTO inválido → 400
│  ├─ [ ] GET/:id → 200
│  ├─ [ ] SEM autenticação → 401
│  ├─ [ ] COM autenticação ERRADA → 403
│  └─ [ ] Verificar logs tem requestId
│
├─ [ ] Swagger Documentation
│  ├─ [ ] Endpoints aparecem em http://localhost:3000/api
│  ├─ [ ] Descrições corretas
│  └─ [ ] Parâmetros documentados
│
└─ [ ] Permissões sincronizadas
   ├─ [ ] npm run sync:permissoes-controllers executado
   └─ [ ] Permissões aparecem na tabela `Permissao`
```

---

## 10. CHECKLIST RÁPIDA - Antes de Commitar

```
MODULE
  [ ] arquivo [modulo].module.ts
  [ ] @Module({ controllers, providers })
  [ ] export class [Modulo]Module {}

DTO
  [ ] arquivo [modulo].dto.ts
  [ ] Create[Modulo]Dto com @IsNotEmpty, @IsString, etc.
  [ ] Update[Modulo]Dto com @IsOptional
  [ ] [Modulo]Dto com campos de resposta

REPOSITORY
  [ ] arquivo src/infrastructure/repositories/[modulo]/
  [ ] Retorna Either<Error, T> em TUDO
  [ ] Método findById, findMany, create, update, delete
  [ ] this.logger.info() em cada método

SERVICE
  [ ] arquivo [modulo].service.ts
  [ ] Verifica result.isLeft() antes de .success
  [ ] Lança exceções HTTP apropriadas
  [ ] Mapeia Entity → DTO em mapToDto()
  [ ] Nunca retorna Entity diretamente

CONTROLLER
  [ ] arquivo [modulo].controller.ts
  [ ] Todos endpoints com @RequirePermissions
  [ ] Todos com @UseGuards(JwtAuthGuard, PermissionsGuard)
  [ ] Todos com @ApiOperation, @ApiResponse
  [ ] Injeta Service (não Repository)
  [ ] @Post, @Get, @Patch, @Delete

REGISTRO
  [ ] Módulo adicionado em app.module.ts imports
  [ ] npm run sync:permissoes-controllers executado
  [ ] Permissões criadas no seed se necessário

TESTES
  [ ] POSTMAN: POST válido → 201
  [ ] POSTMAN: GET/:id → 200
  [ ] POSTMAN: SEM token → 401
  [ ] POSTMAN: SEM permissão → 403
  [ ] POSTMAN: DTO inválido → 400
  [ ] Console: logs têm requestId
  [ ] Swagger: http://localhost:3000/api mostra endpoints
```

---

## 11. STACK RESUMIDO

```
Frontend
  ├─ Web (React)
  └─ Mobile (React Native)

Backend ← VOCÊ ESTÁ AQUI
  ├─ NestJS 10 (Framework)
  ├─ TypeScript (Linguagem)
  ├─ Prisma 5.14 (ORM)
  ├─ PostgreSQL (Banco)
  ├─ JWT (Autenticação)
  ├─ class-validator (Validação DTO)
  ├─ Swagger/OpenAPI (Documentação)
  └─ Nodemailer (Email)

Padrões
  ├─ Clean Architecture
  ├─ Repository Pattern
  ├─ Either Pattern (Functional Error Handling)
  ├─ Dependency Injection
  └─ Module-Based Organization

Ferramentas
  ├─ POSTMAN/Insomnia (testar API)
  ├─ prisma studio (ver dados)
  ├─ npm run start:dev (hot reload)
  └─ npm run sync:permissoes-controllers (sincronizar perms)
```

---

## 12. GLOSSÁRIO RÁPIDO

| Termo | O quê |
|-------|-------|
| **DTO** | Data Transfer Object - classe com validações |
| **Entity** | Model do Prisma - representação no BD |
| **Either** | Left (erro) ou Right (sucesso) |
| **Repository** | Acesso a dados (CRUD) |
| **Service** | Lógica de negócio |
| **Controller** | REST endpoints |
| **Guard** | Middleware de segurança (autenticação, permissões) |
| **Interceptor** | Middleware que intercepta requisição/resposta |
| **RequestId** | UUID único para rastrear requisição |
| **AsyncLocalStorage** | Armazena dados por requisição (não global) |
| **PrismaAdapter** | Wraps Prisma Client com Either pattern |
| **Permission** | Controle granular de acesso |

---

**REFERÊNCIA VISUAL PRONTA PARA CONSULTA**

Use este mapa mental para entender a arquitetura em alto nível!


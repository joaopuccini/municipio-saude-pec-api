# ⚡ QUICK REFERENCE - Resumo Visual da Arquitetura

## 🏗️ Estrutura do Projeto (Visual)

```
epi-management-api/
│
├── src/
│   ├── auth/                          # Autenticação e Guards
│   ├── common/                        # Exceções, Decoradores, Interceptores
│   │   ├── interceptors/
│   │   │   └── logging.interceptor.ts  ⭐ (Gera requestId)
│   │   └── errors/
│   │
│   ├── shared/                        # 🔑 NÚCLEO REUTILIZÁVEL
│   │   ├── types/
│   │   │   └── either.ts              ⭐ Either<Error, Success>
│   │   ├── services/
│   │   │   ├── logger/
│   │   │   │   └── logger.service.ts  ⭐ (usa RequestId automático)
│   │   │   ├── request-context.service.ts ⭐ (AsyncLocalStorage)
│   │   │   ├── email.service.ts
│   │   │   └── cloudflare-r2.service.ts
│   │   ├── utils/
│   │   ├── helpers/
│   │   └── constants/
│   │
│   ├── infrastructure/                # 🗄️ PERSISTÊNCIA
│   │   ├── db/
│   │   │   └── prisma/
│   │   │       └── prisma-adapter.service.ts (wraps Prisma Client)
│   │   └── repositories/
│   │       ├── [modulo]/
│   │       │   └── [modulo].repository.ts   ⭐ (Either Pattern)
│   │       └── ...
│   │
│   ├── [MODULOS] x 20+                # 🔄 PATTERN: Um módulo por domínio
│   │   ├── usuarios/
│   │   │   ├── usuarios.module.ts      (Declaração)
│   │   │   ├── usuarios.controller.ts  (REST Endpoints)
│   │   │   ├── usuarios.service.ts     (Business Logic)
│   │   │   └── usuarios.dto.ts         (Validações)
│   │   ├── epis/
│   │   ├── estoque/
│   │   ├── solicitacoes/
│   │   ├── entregas/
│   │   ├── ... (15+ mais)
│   │   └── dds/
│   │
│   └── main.ts                        # Bootstrap
│
├── prisma/
│   ├── schema.prisma                  # ⭐ Definição de modelos
│   └── migrations/
│
├── package.json
├── tsconfig.json
└── docs/
    ├── PREMISSA-ARQUITETURA-PROJETO-BASE.md  ⭐ LEIA PRIMEIRO
    └── INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md   ⭐ PARA IMPLEMENTAR
```

---

## 🔑 CAMADAS - Como os Dados Fluem

```
HTTP Request
    ↓
[LoggingInterceptor] - Gera UUID requestId, inicia RequestContext
    ↓
[Controller] - Valida JWT, permissões, DTO
    ↓
[Service] - Lógica de negócio, validações, mapeia Entity→DTO
    ↓
[Repository] - Acessa banco, retorna Either<Error, T>
    ↓
[PrismaAdapter] - Wrapper do Prisma Client
    ↓
[PostgreSQL]
    ↓
Response
```

---

## 🔄 PADRÃO EITHER - Tratamento de Erros

```typescript
// ESQUERDA = Erro  |  DIREITA = Sucesso

Promise<Either<Error, Usuário>>

const result = await this.repository.findById(123);

if (result.isLeft()) {           // ← Erro
  throw new NotFoundException();
}

return result.success;           // ← Sucesso
```

**Resumo:**
- `isLeft()` = erro
- `isRight()` = sucesso
- Verificar SEMPRE antes de acessar `.success`

---

## 📝 VALIDAÇÃO - DTOs com class-validator

```typescript
export class CreateUsuarioDto {
  @IsNotEmpty()      // Obrigatório
  @IsString()        // Tipo
  @MaxLength(200)    // Comprimento máximo
  nomeCompleto: string;

  @IsEmail()         // Email válido
  email: string;

  @IsOptional()      // Pode ser vazio
  @IsInt()
  departamentoId?: number;
}
```

---

## 🪵 LOGGING - Com RequestId Automático

```typescript
// INJETAR
constructor(private readonly logger: LoggerService) {}

// USAR (requestId é automático!)
this.logger.info('Mensagem', 'NomeContexto');
this.logger.error('Erro', error.stack, 'NomeContexto');

// SAÍDA
[INFO] 2026-03-24T10:30:45.123Z [550e8400-e29b-41d4-a716-446655440000] Mensagem

// O UUID vem do LoggingInterceptor automaticamente!
```

---

## 🔐 PERMISSÕES - Controle de Acesso

```typescript
@RequirePermissions('usuarios.criar', 'usuarios.gerenciar')
@Post()
@UseGuards(JwtAuthGuard, PermissionsGuard)
async create(@Body() dto: CreateUsuarioDto) {
  // Só executa se user tem uma das permissões
}
```

**Padrão:** `[modulo].[acao]`
- Exemplos: `usuarios.criar`, `epis.editar`, `estoque.visualizar`

---

## 🏛️ IMPLEMENTAR NOVO MÓDULO - Passos

### 1️⃣ Criar Estrutura
```bash
mkdir src/[modulo]/
touch src/[modulo]/{[modulo].module,controller,service,dto}.ts
touch src/infrastructure/repositories/[modulo]/[modulo].repository.ts
```

### 2️⃣ DTOs (Validação)
```typescript
export class Create[Modulo]Dto {
  @IsNotEmpty() @IsString() campo: string;
}
```

### 3️⃣ Repository (Acesso Dados)
```typescript
async create(data): Promise<Either<Error, Entity>> {
  const result = await this.prismaAdapter.create('[modulo]', { data });
  return result.isLeft() ? left(result.error) : right(result.success);
}
```

### 4️⃣ Service (Lógica)
```typescript
async create(dto) {
  const result = await this.repository.create(dto);
  if (result.isLeft()) throw new Error();
  return this.mapToDto(result.success);
}
```

### 5️⃣ Controller (REST)
```typescript
@RequirePermissions('[modulo].criar')
@Post()
async create(@Body() dto: Create[Modulo]Dto) {
  return this.service.create(dto);
}
```

### 6️⃣ Module (Registração)
```typescript
@Module({
  controllers: [[Modulo]Controller],
  providers: [[Modulo]Service]
})
export class [Modulo]Module {}
```

### 7️⃣ Registrar em app.module.ts
```typescript
@Module({
  imports: [
    // ... outros
    [Modulo]Module  // ← adicione aqui
  ]
})
```

### 8️⃣ Sincronizar Permissões
```bash
npm run sync:permissoes-controllers
```

---

## 📚 Classes Principais - O Que Injetar

| Classe | O que faz | Onde injetar |
|--------|-----------|------------|
| `LoggerService` | Logging com requestId | Service, Repository, Controller |
| `RequestContextService` | Gerencia contexto async | Interceptor |
| `PrismaAdapterService` | Wraps Prisma Client | Repository |
| `[Modulo]Repository` | CRUD com Either | Service |
| `[Modulo]Service` | Lógica negócio | Controller |

---

## ⚙️ Scripts Essenciais

| Script | O quê |
|--------|-------|
| `npm run start:dev` | Dev com hot-reload |
| `npm run prisma:generate` | Regenerar Prisma (após schema.prisma) |
| `npm run prisma:migrate:dev` | Criar migration (nova tabela) |
| `npm run sync:permissoes-controllers` | Sincronizar permissões |
| `npm run prisma:studio` | UI para ver dados |

---

## 🚨 REGRAS DE OURO

✅ **SEMPRE**
- [ ] Retornar `Either<Error, T>` no Repository
- [ ] Verificar `.isLeft()` antes de `.success`
- [ ] Logar operações importantes
- [ ] Usar DTO, nunca Entity
- [ ] Colocar `@RequirePermissions` em todo endpoint
- [ ] Mapear Entity → DTO no Service

❌ **NUNCA**
- [ ] Acessar `.success` sem verificar `.isLeft()`
- [ ] Chamar Repository do Controller
- [ ] Retornar Entity do Service/Controller
- [ ] Esquecer de logar
- [ ] Importar Entity em DTOs
- [ ] Deixar endpoint sem permissão

---

## 📋 TEMPLATE MÍNIMO - Copiar/Colar

### DTO
```typescript
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateXDto {
  @IsNotEmpty() @IsString() nome: string;
}

export class XDto {
  id: number;
  nome: string;
}
```

### Repository
```typescript
@Injectable()
export class XRepository {
  constructor(
    private prismaAdapter: PrismaAdapterService,
    private logger: LoggerService
  ) {}

  async create(data: any): Promise<Either<Error, any>> {
    const result = await this.prismaAdapter.create('x', { data });
    return result.isLeft() ? left(result.error) : right(result.success);
  }
}
```

### Service
```typescript
@Injectable()
export class XService {
  constructor(
    private repo: XRepository,
    private logger: LoggerService
  ) {}

  async create(dto: CreateXDto): Promise<XDto> {
    const result = await this.repo.create(dto);
    if (result.isLeft()) throw new Error();
    return { id: result.success.id, nome: result.success.nome };
  }
}
```

### Controller
```typescript
@Controller('x')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class XController {
  constructor(private service: XService) {}

  @RequirePermissions('x.criar')
  @Post()
  async create(@Body() dto: CreateXDto): Promise<XDto> {
    return this.service.create(dto);
  }
}
```

### Module
```typescript
@Module({
  controllers: [XController],
  providers: [XService]
})
export class XModule {}
```

---

## 🧪 TESTE RÁPIDO

```bash
# 1. Login para pegar token
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sistema.com","senha":"admin123"}'

# 2. Usar token nos endpoints
curl -X GET http://localhost:3000/usuarios \
  -H "Authorization: Bearer [TOKEN_AQUI]"

# 3. Ver logs no console
# Procure por: [LOG] ... [uuid] mensagem
```

---

## 📖 DOCUMENTAÇÃO COMPLETA

Quer saber mais? Leia:

1. **PREMISSA-ARQUITETURA-PROJETO-BASE.md** - Tudo em detalhes
2. **INSTRUCOES-AI-AGENT-IMPLEMENTACAO.md** - Passo a passo para implementar
3. Examinar módulo: `src/usuarios/` - Exemplo completo

---

**FIM DO QUICK REFERENCE**

*Use este documento para referência rápida. Para detalhes, consulte os documentos de Premissa e Instruções.*

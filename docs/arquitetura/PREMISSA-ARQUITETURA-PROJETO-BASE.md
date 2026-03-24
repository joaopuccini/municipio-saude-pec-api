# 🏗️ PREMISSA ARQUITETURAL - ESTRUTURA BASE PARA PROJETOS

**Data:** Março 2026  
**Objetivo:** Servir como documentação de padrões e estrutura base para AI Agent implementar novos serviços mantendo consistência arquitetural.

---

## 📊 OVERVIEW - Estrutura Geral do Projeto

### Stack Tecnológico
```
Frontend: Web/Mobile (React/React Native)
├── REST API (backend)
└── Notificações em Tempo Real

Backend:
├── NestJS 10 (Framework)
├── Prisma 5.14 (ORM)
├── PostgreSQL (Banco de Dados)
├── JWT (Autenticação)
├── Cloudflare R2 / AWS S3 (Storage)
└── Nodemailer (Email)

Padrões:
├── Clean Architecture
├── Repository Pattern
├── Either Pattern (Functional Error Handling)
└── Module-Based Organization
```

### Estrutura de Diretórios (Raiz)

```
src/
├── auth/                      # Autenticação e Autorização
├── common/                    # Componentes compartilhados (exceções, decoradores)
├── infrastructure/            # Persistência (Prisma, Repositories)
│   ├── db/
│   │   └── prisma/            # PrismaAdapterService
│   └── repositories/          # Repositories com Either Pattern
├── shared/                    # 🔑 NÚCLEO REUTILIZÁVEL (veja sessão abaixo)
│   ├── types/                 # Either, enums
│   ├── services/
│   │   ├── logger/            # LoggerService com RequestContext
│   │   ├── request-context.service.ts
│   │   ├── email.service.ts
│   │   └── cloudflare-r2.service.ts
│   ├── config/                # Configurações globais
│   ├── constants/             # Constantes do sistema
│   ├── helpers/               # Utilitários reutilizáveis
│   └── utils/                 # Data, string transformations
│
├── [MÓDULOS]/                 # 🔑 PADRÃO: Um módulo por domínio
│   ├── [modulo].module.ts     # Declaração e imports (Factory Pattern)
│   ├── [modulo].controller.ts # REST endpoints + Swagger
│   ├── [modulo].service.ts    # Business Logic
│   └── [modulo].dto.ts        # DTOs com class-validator
│
└── main.ts                    # Bootstrap
```

---

## 🔑 NÚCLEO REUTILIZÁVEL - `/shared`

Todos os projetos devem seguir esta estrutura em `/shared`:

### 1️⃣ **Either Type** - Tratamento Funcional de Erros

**Local:** `src/shared/types/either.ts`

```typescript
// PADRÃO EITHER - Left (erro) ou Right (sucesso)
export type Either<E, S> = Left<E, S> | Right<E, S>;

export class Left<E, S> {
  constructor(error: E) { this._error = error; }
  get error() { return this._error; }
  isLeft(): this is Left<E, S> { return true; }
  isRight(): this is Right<E, S> { return false; }
}

export class Right<E, S> {
  constructor(success: S) { this._success = success; }
  get success() { return this._success; }
  isLeft(): this is Left<E, S> { return false; }
  isRight(): this is Right<E, S> { return true; }
}

// Factories
export function left<E, S = never>(error: E): Either<E, S> {
  return new Left<E, S>(error);
}

export function right<S, E = never>(success: S): Either<E, S> {
  return new Right<E, S>(success);
}
```

**USO NO REPOSITORY:**
```typescript
// Repository retorna Either
async findById(id: number): Promise<Either<Error, Usuario>> {
  const result = await this.prismaAdapter.findUnique('usuario', {
    where: { id }
  });
  
  if (result.isLeft()) {
    return left(new Error('Usuário não encontrado'));
  }
  
  return right(result.success);
}
```

**USO NO CONTROLLER/SERVICE:**
```typescript
// SEMPRE verificar se é Left antes de acessar .success
async getUser(id: number) {
  const result = await this.repository.findById(id);
  
  // ✅ CORRETO - Verifica antes
  if (result.isLeft()) {
    throw new NotFoundException('Usuário não encontrado');
  }
  
  return result.success; // Agora é seguro
}
```

---

### 2️⃣ **LoggerService** - Logging com RequestContext

**Local:** `src/shared/services/logger/logger.service.ts`

```typescript
@Injectable()
export class LoggerService implements NestLoggerService {
  constructor(
    private readonly requestContextService: RequestContextService
  ) {}

  log(message: any, context?: string): void {
    const requestId = this.requestContextService.getRequestId();
    console.log(`[LOG] ${timestamp} [${requestId || context}] ${message}`);
  }

  error(message: any, trace?: string, context?: string): void {
    const requestId = this.requestContextService.getRequestId();
    console.error(`[ERROR] ${timestamp} [${requestId || context}] ${message}`);
    if (trace) console.error(trace);
  }

  info(message: any, context?: string): void { /* ... */ }
  warn(message: any, context?: string): void { /* ... */ }
  debug(message: any, context?: string): void { /* ... */ }
}
```

**USO EM QUALQUER CLASSE:**
```typescript
@Injectable()
export class UsuariosService {
  private readonly context = 'UsuariosService';

  constructor(
    private readonly logger: LoggerService,
    private readonly repository: UsuariosRepository
  ) {}

  async create(dto: CreateUsuarioDto) {
    this.logger.info('Iniciando criação de usuário', this.context);
    // Lógica...
    this.logger.error('Erro ao criar', error.stack, this.context);
  }
}
```

---

### 3️⃣ **RequestContextService** - Rastreamento de Requisição

**Local:** `src/shared/services/request-context.service.ts`

```typescript
@Injectable()
export class RequestContextService {
  private readonly asyncLocalStorage = 
    new AsyncLocalStorage<{ requestId: string }>();

  run<T>(requestId: string, fn: () => T): T {
    const store = { requestId };
    return this.asyncLocalStorage.run(store, fn);
  }

  getRequestId(): string | undefined {
    const store = this.asyncLocalStorage.getStore();
    return store?.requestId;
  }
}
```

**Fluxo:** Interceptor → RequestContextService → Logger (com requestId)

---

### 4️⃣ **LoggingInterceptor** - Middleware de Logging

**Local:** `src/common/interceptors/logging.interceptor.ts`

```typescript
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(
    private readonly logger: LoggerService,
    private readonly requestContextService: RequestContextService
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const requestId = randomUUID();
    
    this.logger.info(
      `Requisição: ${request.method} ${request.url}`, 
      requestId
    );

    // 🔑 Executa tudo dentro do contexto da requisição
    return this.requestContextService.run(requestId, () => {
      return next.handle();
    });
  }
}
```

**Registro Global em `app.module.ts`:**
```typescript
@Module({
  providers: [
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor }
  ]
})
export class AppModule {}
```

---

## 🏛️ PADRÃO DO MÓDULO - Como Implementar

Cada módulo segue este padrão **PADRONIZADO**:

### Estrutura Mínima de um Módulo
```
src/[MODULO]/
├── [modulo].module.ts        # Registra controller, service, providers
├── [modulo].controller.ts    # Endpoints HTTP com Swagger
├── [modulo].service.ts       # Lógica de negócio
├── [modulo].dto.ts           # Data Transfer Objects
└── (opcional)
    ├── [modulo].repository.ts
    ├── [modulo].interface.ts
    └── dto/
        ├── create-[modulo].dto.ts
        └── update-[modulo].dto.ts
```

### 1️⃣ **MODULE** - Declaração

**`usuarios.module.ts`:**
```typescript
@Module({
  controllers: [UsuariosController],
  providers: [UsuariosService],
  exports: [UsuariosService], // Se outro módulo precisar
})
export class UsuariosModule {}
```

---

### 2️⃣ **REPOSITORY** - Persistência com Either

**`src/infrastructure/repositories/usuarios/usuarios.repository.ts`:**

```typescript
@Injectable()
export class UsuariosRepository {
  private readonly context = 'UsuariosRepository';

  constructor(
    private readonly prismaAdapter: PrismaAdapterService,
    private readonly logger: LoggerService
  ) {}

  // 🔑 PADRÃO: Sempre retorna Either<Error, T>
  async findById(id: number): Promise<Either<Error, Usuario>> {
    this.logger.info(`Buscando usuário ${id}`, this.context);

    const result = await this.prismaAdapter.findUnique('usuario', {
      where: { id },
      include: { departamento: true, funcao: true }
    });

    if (result.isLeft()) {
      this.logger.error(`Erro ao buscar usuário ${id}`, this.context);
      return left(result.error);
    }

    if (!result.success) {
      return left(new Error('Usuário não encontrado'));
    }

    return right(result.success);
  }

  // CRUD Completo
  async create(data: CreateUsuarioData): Promise<Either<Error, Usuario>> {
    const result = await this.prismaAdapter.create('usuario', { data });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async update(id: number, data: UpdateUsuarioData): Promise<Either<Error, Usuario>> {
    const result = await this.prismaAdapter.update('usuario', {
      where: { id },
      data
    });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async delete(id: number): Promise<Either<Error, void>> {
    const result = await this.prismaAdapter.delete('usuario', {
      where: { id }
    });
    return result.isLeft() ? left(result.error) : right(undefined);
  }

  async findMany(where?: any): Promise<Either<Error, Usuario[]>> {
    const result = await this.prismaAdapter.findMany('usuario', { where });
    return result.isLeft() ? left(result.error) : right(result.success);
  }
}
```

---

### 3️⃣ **SERVICE** - Lógica de Negócio

**`usuarios.service.ts`:**

```typescript
@Injectable()
export class UsuariosService {
  private readonly context = 'UsuariosService';

  constructor(
    private readonly repository: UsuariosRepository,
    private readonly logger: LoggerService
  ) {}

  // Business logic aqui
  async createUser(dto: CreateUsuarioDto): Promise<UsuarioDto> {
    this.logger.info('Iniciando criação de usuário', this.context);

    // Validações
    if (!dto.email) {
      throw new BadRequestException('Email é obrigatório');
    }

    // 🔑 Usar Either do repository
    const existingResult = await this.repository.findByEmail(dto.email);
    
    if (existingResult.isRight()) { // Se Right = usuário existe
      throw new ConflictException('Email já cadastrado');
    }

    // Criar novo
    const createResult = await this.repository.create({
      email: dto.email,
      nomeCompleto: dto.nomeCompleto,
      // ...
    });

    if (createResult.isLeft()) {
      this.logger.error('Erro ao criar usuário', this.context);
      throw new InternalServerErrorException('Erro ao criar usuário');
    }

    this.logger.info(`Usuário criado: ${createResult.success.id}`, this.context);
    return this.mapToDto(createResult.success);
  }

  // Mapear Entity para DTO
  private mapToDto(usuario: Usuario): UsuarioDto {
    return {
      id: usuario.id,
      nomeCompleto: usuario.nomeCompleto,
      email: usuario.email,
      // ...
    };
  }
}
```

---

### 4️⃣ **DTO** - Validação de Dados

**`usuarios.dto.ts`:**

```typescript
import { IsNotEmpty, IsEmail, MaxLength, IsString, IsOptional } from 'class-validator';

export class CreateUsuarioDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  nomeCompleto: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(20)
  cpf: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  telefone?: string;
}

export class UpdateUsuarioDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  nomeCompleto?: string;

  @IsOptional()
  @IsEmail()
  email?: string;
}

export class UsuarioDto {
  id: number;
  nomeCompleto: string;
  email: string;
  cpf: string;
  criadoEm: Date;
}
```

---

### 5️⃣ **CONTROLLER** - Endpoints REST

**`usuarios.controller.ts`:**

```typescript
@ApiTags('Usuários')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly service: UsuariosService) {}

  @RequirePermissions('usuarios.criar')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ 
    summary: 'Criar usuário',
    description: 'Cria um novo usuário no sistema com validações'
  })
  @ApiResponse({
    status: 201,
    description: 'Usuário criado com sucesso',
    type: UsuarioDto
  })
  async create(@Body() dto: CreateUsuarioDto): Promise<UsuarioDto> {
    return this.service.createUser(dto);
  }

  @RequirePermissions('usuarios.visualizar')
  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Usuário encontrado',
    type: UsuarioDto
  })
  async findById(@Param('id', ParseIntPipe) id: number): Promise<UsuarioDto> {
    return this.service.getById(id);
  }

  @RequirePermissions('usuarios.editar')
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUsuarioDto
  ): Promise<UsuarioDto> {
    return this.service.updateUser(id, dto);
  }

  @RequirePermissions('usuarios.deletar')
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.deleteUser(id);
  }

  @RequirePermissions('usuarios.visualizar')
  @Get()
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.service.listAll(page, limit);
  }
}
```

---

## 🔐 AUTORIZAÇÃO - Permissões e Guards

### Padrão de Permissões

```typescript
// 🔑 Decorador @RequirePermissions no controller
@RequirePermissions('usuarios.criar', 'usuarios.gerenciar')
@Post()
async create(@Body() dto: CreateUsuarioDto) {
  // ...
}
```

### Guards Padrão

```typescript
// 1. JwtAuthGuard - Valida token JWT
// 2. PermissionsGuard - Valida se usuário tem permissões

@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('usuarios')
export class UsuariosController {}
```

### Endpoints Públicos (sem autenticação)

```typescript
@Public()  // Decora método ou classe
@Post('login')
async login(@Body() dto: LoginDto) {
  // Sem autenticação necessária
}
```

---

## 📝 VALIDAÇÃO DE DADOS

### Class Validator Decorators

```typescript
// Comuns
@IsNotEmpty()           // Campo obrigatório
@IsOptional()           // Campo opcional
@IsEmail()              // Validar email
@IsString()             // Tipo string
@IsNumber()             // Tipo number
@IsInt()                // Integer
@IsBoolean()            // Boolean
@IsArray()              // Array
@IsEnum(MyEnum)         // Enum

// Números
@Min(0)                 // Mínimo
@Max(100)               // Máximo
@IsPositive()           // Positivo

// Strings
@MinLength(3)           // Comprimento mínimo
@MaxLength(200)         // Comprimento máximo
@Matches(/regex/)       // Validar regex (CPF, telefone)

// Arrays
@ArrayMinSize(1)        // Mínimo de itens
@ArrayMaxSize(10)       // Máximo de itens
@ArrayUnique()          // Sem duplicatas

// Relacionais
@ValidateNested()       // Validar objetos aninhados
@Type(() => SubDto)     // Especificar tipo (para transformação)
```

---

## 🔍 EXEMPLO COMPLETO - Módulo `Departamentos`

Vamos usar como exemplo um módulo simples mas completo:

### Estrutura
```
src/departamentos/
├── departamentos.module.ts
├── departamentos.controller.ts
├── departamentos.service.ts
├── departamentos.dto.ts
└── (Repository em) src/infrastructure/repositories/departamentos/
```

### 1. DTO
```typescript
// departamentos.dto.ts
export class CreateDepartamentoDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  nome: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  codigo: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  descricao?: string;
}

export class DepartamentoDto {
  id: number;
  nome: string;
  codigo: string;
  descricao?: string;
  criadoEm: Date;
}
```

### 2. Repository
```typescript
@Injectable()
export class DepartamentosRepository {
  private readonly context = 'DepartamentosRepository';

  constructor(
    private readonly prismaAdapter: PrismaAdapterService,
    private readonly logger: LoggerService
  ) {}

  async create(
    data: CreateDepartamentoData
  ): Promise<Either<Error, Departamento>> {
    this.logger.info('Criando departamento', this.context);
    const result = await this.prismaAdapter.create('departamento', { data });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async findByCodigo(codigo: string): Promise<Either<Error, Departamento>> {
    const result = await this.prismaAdapter.findFirst('departamento', {
      where: { codigo }
    });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async findById(id: number): Promise<Either<Error, Departamento>> {
    const result = await this.prismaAdapter.findUnique('departamento', {
      where: { id }
    });
    return result.isLeft() ? left(result.error) : right(result.success);
  }
}
```

### 3. Service
```typescript
@Injectable()
export class DepartamentosService {
  private readonly context = 'DepartamentosService';

  constructor(
    private readonly repository: DepartamentosRepository,
    private readonly logger: LoggerService
  ) {}

  async create(dto: CreateDepartamentoDto): Promise<DepartamentoDto> {
    this.logger.info('Criando departamento', this.context);

    // Validar duplicação
    const existsResult = await this.repository.findByCodigo(dto.codigo);
    if (existsResult.isRight()) {
      throw new ConflictException('Código de departamento já existe');
    }

    // Criar
    const createResult = await this.repository.create(dto);
    if (createResult.isLeft()) {
      throw new InternalServerErrorException('Erro ao criar departamento');
    }

    return this.mapToDto(createResult.success);
  }

  async getById(id: number): Promise<DepartamentoDto> {
    const result = await this.repository.findById(id);
    if (result.isLeft()) {
      throw new NotFoundException('Departamento não encontrado');
    }
    return this.mapToDto(result.success);
  }

  private mapToDto(entity: Departamento): DepartamentoDto {
    return {
      id: entity.id,
      nome: entity.nome,
      codigo: entity.codigo,
      descricao: entity.descricao,
      criadoEm: entity.criadoEm,
    };
  }
}
```

### 4. Controller
```typescript
@ApiTags('Departamentos')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('departamentos')
export class DepartamentosController {
  constructor(private readonly service: DepartamentosService) {}

  @RequirePermissions('departamentos.criar')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar departamento' })
  @ApiResponse({ status: 201, type: DepartamentoDto })
  async create(@Body() dto: CreateDepartamentoDto): Promise<DepartamentoDto> {
    return this.service.create(dto);
  }

  @RequirePermissions('departamentos.visualizar')
  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  async findById(@Param('id', ParseIntPipe) id: number): Promise<DepartamentoDto> {
    return this.service.getById(id);
  }
}
```

### 5. Module
```typescript
@Module({
  controllers: [DepartamentosController],
  providers: [DepartamentosService],
  exports: [DepartamentosService],
})
export class DepartamentosModule {}
```

---

## 🎯 CHECKLIST PARA IMPLEMENTAR NOVO MÓDULO

Quando seu AI Agent implementar um novo módulo, use este checklist:

### Fase 1: Setup
- [ ] Criar pasta `src/[modulo]/`
- [ ] Criar `[modulo].module.ts` com @Module decorator
- [ ] Registrar módulo em `app.module.ts` (imports array)
- [ ] Criar repository em `src/infrastructure/repositories/[modulo]/`

### Fase 2: Data Layer
- [ ] Criar `[modulo].dto.ts` com class-validator decorators
- [ ] Adicionar model ao `prisma/schema.prisma` (se novo)
- [ ] Executar: `npm run prisma:generate`
- [ ] Criar `[modulo].repository.ts` com métodos CRUD + Either pattern

### Fase 3: Business Logic
- [ ] Criar `[modulo].service.ts` com lógica de negócio
- [ ] Usar repository (Either pattern)
- [ ] Usar LoggerService para logging
- [ ] Mapear Entity → DTO

### Fase 4: Presentation
- [ ] Criar `[modulo].controller.ts` com endpoints REST
- [ ] Decorar com @RequirePermissions('modulo.acao')
- [ ] Adicionar @ApiOperation, @ApiResponse (Swagger)
- [ ] Usar Guards: JwtAuthGuard, PermissionsGuard

### Fase 5: Permissões
- [ ] Adicionar permissões ao seed em `prisma/seeds/`
- [ ] Executar: `npm run sync:permissoes-controllers`

### Fase 6: Testes
- [ ] Teste com POSTMAN/Insomnia
- [ ] Validar autenticação (JWT)
- [ ] Validar autorização (permissões)
- [ ] Validar logging (RequestContext)

---

## 🚨 ANTI-PATTERNS - O QUE NÃO FAZER

### ❌ Não fazer
```typescript
// ❌ ERRADO: Não verificar Either antes de acessar
const user = await this.repository.findById(id);
return user.success;  // CRASH se isLeft()!

// ❌ ERRADO: Não usar Logger
async create(dto) {
  const result = await this.repo.create(dto);
  // Sem logging!
  return result;
}

// ❌ ERRADO: Lógica no Controller
@Post()
async create(@Body() dto) {
  // Validações aqui!
  if (!dto.email) throw new Error();
  
  // Business logic aqui!
  const user = await this.prisma.usuario.create();
  return user;
}

// ❌ ERRADO: Sem DTOs
@Post()
async create(@Body() usuario: Usuario) {  // Entity, não DTO!
  // ...
}

// ❌ ERRADO: Endpoints sem permissões
@Get()
async list() {  // Qualquer um pode acessar!
  return this.service.getAll();
}
```

### ✅ CORRETO
```typescript
// ✅ CORRETO: Verificar Either
const result = await this.repository.findById(id);
if (result.isLeft()) {
  throw new NotFoundException('Não encontrado');
}
return result.success;

// ✅ CORRETO: Logger em tudo
async create(dto) {
  this.logger.info('Iniciando criação', this.context);
  const result = await this.repo.create(dto);
  this.logger.info('Criado com sucesso', this.context);
  return result;
}

// ✅ CORRETO: Camadas bem definidas
// Controller → Service → Repository
@Post()
async create(@Body() dto: CreateDto) {
  return this.service.create(dto);  // Service cuida de tudo
}

// ✅ CORRETO: Sempre usar DTO
@Post()
async create(@Body() dto: CreateUsuarioDto) {
  return this.service.create(dto);
}

// ✅ CORRETO: Sempre com permissões
@RequirePermissions('usuarios.criar')
@Post()
async create(@Body() dto: CreateUsuarioDto) {
  return this.service.create(dto);
}
```

---

## 📦 SCRIPTS ESSENCIAIS

```bash
# Development
npm run start:dev          # Hot reload
npm run api                # Alias para start:dev

# Database
npm run prisma:generate    # Após mudanças no schema
npm run prisma:migrate:dev # Criar migração
npm run prisma:studio      # UI para ver dados

# Permissões
npm run sync:permissoes-controllers  # Sincronizar permissions

# Seeds
npm run seed               # Executar seed inicial

# Testing
npm run test              # Unit tests
npm run test:e2e          # E2E tests
npm run test:cov          # Coverage
```

---

## 🔗 INTEGRAÇÃO - Padrão de Injeção de Dependências

```typescript
// ✅ Sempre usar constructor injection (NestJS)
@Injectable()
export class UsuariosService {
  constructor(
    private readonly repository: UsuariosRepository,
    private readonly logger: LoggerService,
    private readonly emailService: EmailService
  ) {}
}

// Registrar em Module
@Module({
  providers: [UsuariosService, UsuariosRepository],
  exports: [UsuariosService]
})
export class UsuariosModule {}
```

---

## 🎓 RESUMO VISUAL - Fluxo de uma Requisição

```
HTTP Request
    ↓
[LoggingInterceptor]
    ├── Gera UUID (requestId)
    ├── Executa RequestContextService.run(requestId)
    └── Loga: "Requisição recebida"
    ↓
[Controller]
    ├── @RequirePermissions('modulo.acao')
    ├── Valida JWT (JwtAuthGuard)
    ├── Valida permissões (PermissionsGuard)
    ├── Recebe DTO validado (class-validator)
    └── Chama Service
    ↓
[Service]
    ├── LoggerService.info() - com requestId automático!
    ├── Business Logic
    ├── Chama Repository
    └── Mapeia Entity → DTO
    ↓
[Repository]
    ├── LoggerService.info() - com requestId automático!
    ├── Usa PrismaAdapterService
    ├── Retorna Either<Error, T>
    └── Service verifica isLeft/isRight
    ↓
HTTP Response ✅
```

---

## 📋 TEMPLATE RÁPIDO - Copiar e Colar

### Module Template
```typescript
import { Module } from '@nestjs/common';
import { [MODULO]Controller } from './[modulo].controller';
import { [MODULO]Service } from './[modulo].service';

@Module({
  controllers: [[MODULO]Controller],
  providers: [[MODULO]Service],
  exports: [[MODULO]Service],
})
export class [MODULO]Module {}
```

### Service Template
```typescript
import { Injectable } from '@nestjs/common';
import { LoggerService } from '../shared/services/logger/logger.service';
import { [MODULO]Repository } from '../infrastructure/repositories/[modulo]/[modulo].repository';
import { Create[MODULO]Dto, Update[MODULO]Dto, [MODULO]Dto } from './[modulo].dto';

@Injectable()
export class [MODULO]Service {
  private readonly context = '[MODULO]Service';

  constructor(
    private readonly repository: [MODULO]Repository,
    private readonly logger: LoggerService,
  ) {}

  async create(dto: Create[MODULO]Dto): Promise<[MODULO]Dto> {
    this.logger.info('Criando [modulo]', this.context);
    // TODO: implementar
  }

  async getById(id: number): Promise<[MODULO]Dto> {
    // TODO: implementar
  }

  private mapToDto(entity: any): [MODULO]Dto {
    return { /* TODO */ };
  }
}
```

### Controller Template
```typescript
import { 
  Body, Controller, Delete, Get, HttpCode, HttpStatus, 
  Param, ParseIntPipe, Patch, Post, UseGuards 
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { [MODULO]Service } from './[modulo].service';
import { Create[MODULO]Dto, Update[MODULO]Dto, [MODULO]Dto } from './[modulo].dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';

@ApiTags('[MODULO]')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('[modulo-plural]')
export class [MODULO]Controller {
  constructor(private readonly service: [MODULO]Service) {}

  @RequirePermissions('[modulo].criar')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar [modulo]' })
  @ApiResponse({ status: 201, type: [MODULO]Dto })
  async create(@Body() dto: Create[MODULO]Dto): Promise<[MODULO]Dto> {
    return this.service.create(dto);
  }

  @RequirePermissions('[modulo].visualizar')
  @Get(':id')
  @ApiOperation({ summary: 'Obter [modulo] por ID' })
  async getById(@Param('id', ParseIntPipe) id: number): Promise<[MODULO]Dto> {
    return this.service.getById(id);
  }
}
```

---

## 🔑 KEY TAKEAWAYS PARA O AI AGENT

1. **SEMPRE usar Either pattern no Repository**
   - Retorno: `Promise<Either<Error, T>>`
   - Verificar: `if (result.isLeft()) { ... }`

2. **SEMPRE usar Logger**
   - Injetar: `LoggerService`
   - Usar: `this.logger.info/error/warn/debug('msg', context)`
   - RequestId é automático!

3. **SEMPRE validar com DTOs**
   - class-validator decorators
   - Controller recebe DTO, nunca Entity

4. **SEMPRE ter permissões**
   - `@RequirePermissions('modulo.acao')`
   - Mesmo que seja admin, sempre colocar

5. **SEMPRE seguir struktura de módulo**
   - Module → Controller → Service → Repository
   - Dependency Injection via Constructor
   - Exports no Module para reutilização

6. **SEMPRE testar com:**
   - Login (gerar JWT)
   - Usar token nos headers (Authorization: Bearer TOKEN)
   - Verificar se permissões estão sincronizadas
   - Checkar logs (devem ter requestId)

---

**FIM DA PREMISSA ARQUITETURAL**

Use este documento como referência sempre que implementar novos módulos!

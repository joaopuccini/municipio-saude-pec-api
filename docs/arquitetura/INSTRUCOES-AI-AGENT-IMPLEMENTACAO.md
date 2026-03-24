# 🤖 INSTRUÇÕES PARA AI AGENT - Implementação de Serviços

**Objetivo:** Direcionar o AI Agent para implementar novos módulos/serviços seguindo **exatamente** o padrão arquitetural do projeto.

---

## 🎯 ANTES DE COMEÇAR

Toda vez que for implementar um novo módulo/serviço, o AI Agent deve:

1. **Ler este documento**
2. **Consultar** [PREMISSA-ARQUITETURA-PROJETO-BASE.md](PREMISSA-ARQUITETURA-PROJETO-BASE.md)
3. **Examinar um módulo existente** como referência (ex: `src/usuarios/`, `src/departamentos/`)
4. **Seguir rigorosamente o checklist**

---

## 📋 CHECKLIST EXECUTOR - Ordem de Implementação

### FASE 1: Análise e Design (Sem código ainda)

```
[ ] 1. Ler especificação/PRD da feature
[ ] 2. Identificar o domínio (ex: "Usuários", "EPIs", "Estoque")
[ ] 3. Consultar Prisma schema: models que serão usados
[ ] 4. Listar operações CRUD necessárias
[ ] 5. Definir permissões (ex: "usuarios.criar", "usuarios.editar")
[ ] 6. Identificar validações de negócio necessárias
```

### FASE 2: Estrutura Básica (Criar arquivos)

```
[ ] 7. Criar pasta: src/[modulo]/
[ ] 8. Criar [modulo].module.ts vazio
[ ] 9. Criar [modulo].controller.ts vazio
[ ] 10. Criar [modulo].service.ts vazio
[ ] 11. Criar [modulo].dto.ts vazio
[ ] 12. Criar repository: src/infrastructure/repositories/[modulo]/[modulo].repository.ts
```

### FASE 3: Data Transfer Objects (DTOs)

```
[ ] 13. Implementar CREATE DTO com class-validator
[ ] 14. Implementar UPDATE DTO com @IsOptional()
[ ] 15. Implementar RESPONSE DTO (entidade limpa)
```

### FASE 4: Repository Layer

```
[ ] 16. Injetar: PrismaAdapterService, LoggerService
[ ] 17. Implementar findById() → Either<Error, Entity>
[ ] 18. Implementar findMany() → Either<Error, Entity[]>
[ ] 19. Implementar create() → Either<Error, Entity>
[ ] 20. Implementar update() → Either<Error, Entity>
[ ] 21. Implementar delete() → Either<Error, void>
[ ] 22. Adicionar métodos específicos de busca se necessário
[ ] 23. VERIFICAR: Toda operação retorna Either
[ ] 24. VERIFICAR: Logger.info() em todo método
```

### FASE 5: Service Layer

```
[ ] 25. Injetar: Repository, LoggerService
[ ] 26. Implementar create(dto) com validações de negócio
[ ] 27. Implementar getById(id) retornando DTO
[ ] 28. Implementar update(id, dto) com validações
[ ] 29. Implementar delete(id)
[ ] 30. Implementar listAll() com paginação se necessário
[ ] 31. Implementar mapToDto(entity) privado
[ ] 32. VERIFICAR: Trata resultado do Repository (isLeft/isRight)
[ ] 33. VERIFICAR: Loga operações importantes
[ ] 34. VERIFICAR: Retorna DTO, nunca Entity
```

### FASE 6: Controller Layer

```
[ ] 35. Injetar: Service
[ ] 36. Implementar POST (create) com @RequirePermissions
[ ] 37. Implementar GET /:id com @RequirePermissions
[ ] 38. Implementar PATCH /:id com @RequirePermissions
[ ] 39. Implementar DELETE /:id com @RequirePermissions
[ ] 40. Implementar GET (list) com paginação
[ ] 41. Adicionar @ApiOperation em cada endpoint
[ ] 42. Adicionar @ApiResponse em cada endpoint
[ ] 43. Adicionar @ApiParam para parâmetros
[ ] 44. VERIFICAR: Todos endpoints têm @RequirePermissions
[ ] 45. VERIFICAR: UseGuards(JwtAuthGuard, PermissionsGuard)
```

### FASE 7: Module Registration

```
[ ] 46. Implementar @Module no [modulo].module.ts
[ ] 47. Registrar Controller
[ ] 48. Registrar Service em providers
[ ] 49. Exportar Service se outro módulo precisar
[ ] 50. Registrar módulo em app.module.ts (imports array)
```

### FASE 8: Permissões

```
[ ] 51. Listar todas as permissões necessárias
[ ] 52. Adicionar ao seed de permissões se necessário
[ ] 53. Executar: npm run sync:permissoes-controllers
[ ] 54. VERIFICAR: Permissões aparecem no banco
```

### FASE 9: Database (se novo modelo)

```
[ ] 55. Adicionar modelo ao prisma/schema.prisma se necessário
[ ] 56. Executar: npm run prisma:generate
[ ] 57. Se nova tabela: npm run prisma:migrate:dev
```

### FASE 10: Validação Final

```
[ ] 58. Testar com POSTMAN/Insomnia
[ ] 59. Verificar autenticação (JWT válido)
[ ] 60. Verificar autorização (sem permissão = 403)
[ ] 61. Verificar validação DTO (campo inválido = erro)
[ ] 62. Verificar logging (console deve mostrar requestId)
[ ] 63. Verificar Swagger (GET /api)
```

---

## 🔴 REGRAS MANDATÓRIAS - NUNCA QUEBRAR

### Either Pattern
```typescript
// ✅ OBRIGATÓRIO em Repository
async create(data: CreateData): Promise<Either<Error, Entity>> {
  const result = await this.prismaAdapter.create('entity', { data });
  return result.isLeft() ? left(result.error) : right(result.success);
}

// ✅ OBRIGATÓRIO em Service
const result = await this.repository.findById(id);
if (result.isLeft()) {
  throw new NotFoundException('Não encontrado');
}
return this.mapToDto(result.success);
```

### Logger em Tudo
```typescript
// ✅ OBRIGATÓRIO em todo método importante
async create(dto) {
  this.logger.info('Iniciando criação', this.context);
  // ... código ...
  this.logger.info('Criado com sucesso', this.context);
}
```

### Permissões Sempre
```typescript
// ✅ OBRIGATÓRIO em todo endpoint
@RequirePermissions('modulo.acao')
@Post()
async create(@Body() dto: CreateDto) { }
```

### DTOs Sempre
```typescript
// ✅ OBRIGATÓRIO - nunca aceitar Entity diretamente
@Post()
async create(@Body() dto: CreateDto) { }  // DTO

// ❌ PROIBIDO
@Post()
async create(@Body() entity: Usuario) { }  // Entity
```

### Injeção de Dependências
```typescript
// ✅ OBRIGATÓRIO - sempre constructor injection
constructor(
  private readonly service: Service,
  private readonly logger: LoggerService
) {}

// ❌ PROIBIDO
new Service()  // Instanciar manualmente
```

---

## 🛠️ TEMPLATES PRONTOS PARA COPIAR

### Template 1: DTO Completo
```typescript
import { IsNotEmpty, IsEmail, MaxLength, IsString, IsOptional, IsInt } from 'class-validator';

export class Create[MODULO]Dto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  campo1: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  @IsInt()
  outroId?: number;
}

export class Update[MODULO]Dto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  campo1?: string;

  @IsOptional()
  @IsEmail()
  email?: string;
}

export class [MODULO]Dto {
  id: number;
  campo1: string;
  email: string;
  criadoEm: Date;
}
```

### Template 2: Repository Completo
```typescript
import { Injectable } from '@nestjs/common';
import { Either, left, right } from '../../../shared/types/either';
import { PrismaAdapterService } from '../../db/prisma/prisma-adapter.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { [MODULO] } from '@prisma/client';

interface Create[MODULO]Data {
  campo1: string;
  email: string;
  // ... outros campos
}

@Injectable()
export class [MODULO]Repository {
  private readonly context = '[MODULO]Repository';

  constructor(
    private readonly prismaAdapter: PrismaAdapterService,
    private readonly logger: LoggerService,
  ) {}

  async create(data: Create[MODULO]Data): Promise<Either<Error, [MODULO]>> {
    this.logger.info('Criando [modulo]', this.context);
    const result = await this.prismaAdapter.create('[modulo]', { data });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async findById(id: number): Promise<Either<Error, [MODULO]>> {
    this.logger.info(`Buscando [modulo] ${id}`, this.context);
    const result = await this.prismaAdapter.findUnique('[modulo]', {
      where: { id }
    });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async findMany(where?: any): Promise<Either<Error, [MODULO][]>> {
    const result = await this.prismaAdapter.findMany('[modulo]', { where });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async update(id: number, data: Partial<Create[MODULO]Data>): Promise<Either<Error, [MODULO]>> {
    this.logger.info(`Atualizando [modulo] ${id}`, this.context);
    const result = await this.prismaAdapter.update('[modulo]', {
      where: { id },
      data
    });
    return result.isLeft() ? left(result.error) : right(result.success);
  }

  async delete(id: number): Promise<Either<Error, void>> {
    this.logger.info(`Deletando [modulo] ${id}`, this.context);
    const result = await this.prismaAdapter.delete('[modulo]', {
      where: { id }
    });
    return result.isLeft() ? left(result.error) : right(undefined);
  }
}
```

### Template 3: Service Completo
```typescript
import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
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

    // Validações de negócio
    const existsResult = await this.repository.findByEmail(dto.email);
    if (existsResult.isRight()) {
      throw new ConflictException('Email já existe');
    }

    // Criar
    const result = await this.repository.create(dto);
    if (result.isLeft()) {
      throw new BadRequestException('Erro ao criar');
    }

    this.logger.info(`[MODULO] criado: ${result.success.id}`, this.context);
    return this.mapToDto(result.success);
  }

  async getById(id: number): Promise<[MODULO]Dto> {
    const result = await this.repository.findById(id);
    if (result.isLeft()) {
      throw new NotFoundException('[MODULO] não encontrado');
    }
    return this.mapToDto(result.success);
  }

  async update(id: number, dto: Update[MODULO]Dto): Promise<[MODULO]Dto> {
    // Verificar se existe
    await this.getById(id);

    const result = await this.repository.update(id, dto);
    if (result.isLeft()) {
      throw new BadRequestException('Erro ao atualizar');
    }

    return this.mapToDto(result.success);
  }

  async delete(id: number): Promise<void> {
    await this.getById(id);
    const result = await this.repository.delete(id);
    if (result.isLeft()) {
      throw new BadRequestException('Erro ao deletar');
    }
  }

  private mapToDto(entity: any): [MODULO]Dto {
    return {
      id: entity.id,
      campo1: entity.campo1,
      email: entity.email,
      criadoEm: entity.criadoEm,
    };
  }
}
```

### Template 4: Controller Completo
```typescript
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Query, UseGuards, DefaultValuePipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags, ApiQuery } from '@nestjs/swagger';
import { [MODULO]Service } from './[modulo].service';
import { Create[MODULO]Dto, Update[MODULO]Dto, [MODULO]Dto } from './[modulo].dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';

@ApiTags('[MODULO]')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('[modulos]')
export class [MODULO]Controller {
  constructor(private readonly service: [MODULO]Service) {}

  @RequirePermissions('[modulo].criar')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar [modulo]' })
  @ApiResponse({ status: 201, description: 'Criado com sucesso', type: [MODULO]Dto })
  async create(@Body() dto: Create[MODULO]Dto): Promise<[MODULO]Dto> {
    return this.service.create(dto);
  }

  @RequirePermissions('[modulo].visualizar')
  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiOperation({ summary: 'Obter [modulo] por ID' })
  @ApiResponse({ status: 200, type: [MODULO]Dto })
  async findById(@Param('id', ParseIntPipe) id: number): Promise<[MODULO]Dto> {
    return this.service.getById(id);
  }

  @RequirePermissions('[modulo].visualizar')
  @Get()
  @ApiOperation({ summary: 'Listar [modulos]' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async list(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.service.list(page, limit);
  }

  @RequirePermissions('[modulo].editar')
  @Patch(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiOperation({ summary: 'Atualizar [modulo]' })
  @ApiResponse({ status: 200, type: [MODULO]Dto })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Update[MODULO]Dto,
  ): Promise<[MODULO]Dto> {
    return this.service.update(id, dto);
  }

  @RequirePermissions('[modulo].deletar')
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', type: Number })
  @ApiOperation({ summary: 'Deletar [modulo]' })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.delete(id);
  }
}
```

### Template 5: Module Completo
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

---

## 🧪 TESTES OBRIGATÓRIOS

Após implementação, testar em POSTMAN/Insomnia:

### Teste 1: Autenticação
```
POST http://localhost:3000/auth/login
{
  "email": "admin@sistema.com",
  "senha": "admin123"
}
→ Resposta: { access_token: "...", token_type: "Bearer" }
```

### Teste 2: Autorização (Sem permissão)
```
Headers:
- Authorization: Bearer [TOKEN_INVALIDO]

GET http://localhost:3000/[modulos]
→ Resposta 401: Unauthorized
```

### Teste 3: Criar com DTO válido
```
Headers:
- Authorization: Bearer [TOKEN_VÁLIDO]
- Content-Type: application/json

POST http://localhost:3000/[modulos]
{
  "campo1": "valor",
  "email": "test@email.com"
}
→ Resposta 201: { id: 1, campo1: "valor", ... }
```

### Teste 4: Validação DTO (campo obrigatório faltando)
```
POST http://localhost:3000/[modulos]
{
  "email": "test@email.com"
  // falta campo1
}
→ Resposta 400: Bad Request (campo1 is required)
```

### Teste 5: Logging (Verificar console)
```
Executar qualquer requisição
Verificar console para: [LOG] ... [requestId] Requisição recebida...
```

### Teste 6: Swagger Documentation
```
Acessar: http://localhost:3000/api
Verificar:
- Endpoints aparecem
- Descrições corretas
- Parâmetros documentados
```

---

## 🚨 CHECKLIST FINAL - Antes de Considerar Pronto

```
[ ] Arquivo [modulo].module.ts existe e tem @Module
[ ] Arquivo [modulo].controller.ts existe com endpoints
[ ] Arquivo [modulo].service.ts existe com lógica
[ ] Arquivo [modulo].dto.ts existe com validações
[ ] Arquivo repository está em src/infrastructure/repositories/[modulo]/
[ ] Todos endpoints têm @RequirePermissions
[ ] Todos endpoints têm @ApiOperation, @ApiResponse
[ ] Repository retorna Either<Error, T>
[ ] Service verifica isLeft antes de acessar .success
[ ] Service mapeia Entity para DTO
[ ] Controller injeta Service (não Repository)
[ ] Todos métodos têm this.logger.info()
[ ] Module está registrado em app.module.ts
[ ] npm run sync:permissoes-controllers foi executado
[ ] Endpoints testados em POSTMAN com JWT válido
[ ] Endpoints retornam 403 sem permissão
[ ] Endpoints retornam 400 com DTO inválido
[ ] Swagger mostra documentação
[ ] RequestId aparece nos logs
```

---

## 🎯 EXEMPLO REAL - Módulo Pronto

Para referência, examine um módulo existente:

- `src/usuarios/` - COMPLETO E PRONTO
- `src/departamentos/` - SIMPLES E BOM EXEMPLO
- `src/epis/` - COMPLETO COM VALIDAÇÕES

Copie a estrutura desses módulos!

---

## 📞 SUPORTE - Quando Dúvida

1. **Dúvida sobre Either?** → Leia: [PREMISSA-ARQUITETURA-PROJETO-BASE.md#-either-type](PREMISSA-ARQUITETURA-PROJETO-BASE.md#-either-type)

2. **Dúvida sobre Logger?** → Leia: [PREMISSA-ARQUITETURA-PROJETO-BASE.md#-loggerservice](PREMISSA-ARQUITETURA-PROJETO-BASE.md#-loggerservice)

3. **Dúvida sobre Permissões?** → Leia: [PREMISSA-ARQUITETURA-PROJETO-BASE.md#-autorização---permissões-e-guards](PREMISSA-ARQUITETURA-PROJETO-BASE.md#-autorização---permissões-e-guards)

4. **Dúvida sobre DTOs?** → Leia: [PREMISSA-ARQUITETURA-PROJETO-BASE.md#-validação-de-dados](PREMISSA-ARQUITETURA-PROJETO-BASE.md#-validação-de-dados)

5. **Quer um exemplo?** → Examine `src/usuarios/` - é o módulo mais completo

---

**LEMBRE-SE:** Qualidade > Velocidade. Se tiver dúvida, pare e verifique o padrão nos módulos existentes!


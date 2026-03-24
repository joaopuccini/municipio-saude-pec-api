# 💡 EXEMPLOS REAIS DO PROJETO

Exemplos reais extraídos do código existente em `src/usuarios/` como referência.

---

## 1️⃣ DTO COMPLETO

**Arquivo:** `src/usuarios/user.dto.ts`

```typescript
import { IsNotEmpty, IsString, IsEmail, MaxLength, IsOptional, Matches, IsInt, IsArray, IsISO8601 } from 'class-validator';

/**
 * DTO para criação de usuário
 * Contém todas as validações de entrada
 */
export class CreateUsuarioDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  nomeCompleto: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(20)
  @Matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, {
    message: 'CPF deve estar no formato 000.000.000-00'
  })
  cpf: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  matricula: string;

  @IsNotEmpty()
  @IsEmail()
  @MaxLength(150)
  email: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(20)
  telefone: string;

  @IsNotEmpty()
  @IsISO8601()
  dataAdmissao: string;

  @IsNotEmpty()
  @IsISO8601()
  dataNascimento: string;

  @IsOptional()
  @IsInt()
  funcaoId?: number;

  @IsOptional()
  @IsInt()
  departamentoId?: number;

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  grupoIds?: number[];
}

/**
 * DTO para atualização de usuário
 * Todos os campos são opcionais (atualização parcial)
 */
export class UpdateUsuarioDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  nomeCompleto?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefone?: string;

  @IsOptional()
  @IsInt()
  departamentoId?: number;

  @IsOptional()
  @IsInt()
  funcaoId?: number;

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  grupoIds?: number[];
}

/**
 * DTO de resposta para usuário
 * Nunca retorna senhas ou dados sensíveis
 */
export class UsuarioDto {
  id: number;
  nomeCompleto: string;
  cpf: string;
  matricula: string;
  email: string;
  telefone: string;
  dataAdmissao: Date;
  dataNascimento: Date;
  imagemUrl?: string;
  ativo: boolean;
  criadoEm: Date;
  atualizadoEm: Date;

  departamento?: {
    id: number;
    nome: string;
  };

  funcao?: {
    id: number;
    nome: string;
  };

  grupos?: Array<{
    id: number;
    nome: string;
  }>;
}
```

---

## 2️⃣ REPOSITORY COM EITHER

**Arquivo:** `src/infrastructure/repositories/usuarios/usuarios.repository.ts` (extraído)

```typescript
import { Injectable, BadRequestException } from '@nestjs/common';
import { Usuario } from '@prisma/client';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';
import { PrismaAdapterService } from '../../db/prisma/prisma-adapter.service';

interface CreateUsuarioData {
  nomeCompleto: string;
  cpf: string;
  matricula: string;
  dataAdmissao: string;
  dataNascimento: string;
  email: string;
  telefone?: string;
  senhaHash?: string;
  status?: string;
  funcaoId?: number;
  departamentoId?: number;
}

/**
 * Repository para operações de usuários
 * Todos os métodos retornam Either<Error, T>
 * Nunca lança exceção, sempre retorna Left(error) se falhar
 */
@Injectable()
export class UsuariosRepository {
  private readonly context = 'UsuariosRepository';

  constructor(
    private readonly prismaAdapter: PrismaAdapterService,
    private readonly logger: LoggerService,
  ) {}

  /**
   * Cria um novo usuário com grupos vinculados
   * @param usuarioData - Dados do usuário
   * @param grupoIds - IDs dos grupos a vincular (opcional)
   * @returns Either<Error, Usuario> - Sucesso ou erro
   */
  async create(
    usuarioData: CreateUsuarioData,
    grupoIds?: number[]
  ): Promise<Either<Error, Usuario>> {
    this.logger.info(
      `Iniciando criação de usuário: ${usuarioData.email}`,
      this.context
    );

    const data: any = { ...usuarioData };

    // Validar e vincular grupos se fornecidos
    if (grupoIds && grupoIds.length > 0) {
      data.grupos = {
        create: grupoIds.map(grupoId => ({
          grupoId,
          active: true,
        })),
      };

      const gruposExistentes = await this.prismaAdapter.findMany('grupo', {
        where: { id: { in: grupoIds } },
      });

      if (gruposExistentes.isLeft() || gruposExistentes.success.length !== grupoIds.length) {
        this.logger.error(
          `Grupos inválidos fornecidos`,
          this.context
        );
        return left(new BadRequestException('Um ou mais grupos não existem'));
      }
    }

    const result = await this.prismaAdapter.create('usuario', {
      data,
      include: {
        funcao: true,
        departamento: true,
        grupos: {
          include: { grupo: true }
        }
      }
    });

    if (result.isLeft()) {
      this.logger.error(
        `Erro ao criar usuário: ${result.error.message}`,
        this.context
      );
      return left(result.error);
    }

    this.logger.info(
      `Usuário criado com sucesso: ID ${result.success.id}`,
      this.context
    );

    return right(result.success as Usuario);
  }

  /**
   * Busca usuário por ID
   * @param id - ID do usuário
   * @returns Either<Error, Usuario>
   */
  async findById(id: number): Promise<Either<Error, Usuario>> {
    this.logger.info(`Buscando usuário ID: ${id}`, this.context);

    const result = await this.prismaAdapter.findUnique('usuario', {
      where: { id },
      include: {
        funcao: true,
        departamento: true,
        grupos: { include: { grupo: true } },
        permissoes: { include: { permissao: true } }
      }
    });

    if (result.isLeft()) {
      this.logger.error(
        `Erro ao buscar usuário ${id}: ${result.error.message}`,
        this.context
      );
      return left(result.error);
    }

    if (!result.success) {
      return left(new Error('Usuário não encontrado'));
    }

    return right(result.success as Usuario);
  }

  /**
   * Busca usuário por CPF
   * @param cpf - CPF do usuário
   * @returns Either<Error, Usuario> ou Left com erro
   */
  async findByCpf(cpf: string): Promise<Either<Error, Usuario>> {
    const result = await this.prismaAdapter.findFirst('usuario', {
      where: { cpf },
      include: { funcao: true, departamento: true }
    });

    if (result.isLeft()) {
      return left(result.error);
    }

    return right(result.success as Usuario);
  }

  /**
   * Busca usuário por email
   * @param email - Email do usuário
   * @returns Either<Error, Usuario>
   */
  async findByEmail(email: string): Promise<Either<Error, Usuario>> {
    const result = await this.prismaAdapter.findFirst('usuario', {
      where: { email },
      include: { funcao: true, departamento: true }
    });

    if (result.isLeft()) {
      return left(result.error);
    }

    return right(result.success as Usuario);
  }

  /**
   * Busca vários usuários com filtros
   * @param where - Condições de filtro do Prisma
   * @returns Either<Error, Usuario[]>
   */
  async findMany(where?: any): Promise<Either<Error, Usuario[]>> {
    const result = await this.prismaAdapter.findMany('usuario', {
      where,
      include: {
        funcao: true,
        departamento: true,
        grupos: { include: { grupo: true } }
      }
    });

    if (result.isLeft()) {
      this.logger.error(
        `Erro ao buscar usuários: ${result.error.message}`,
        this.context
      );
      return left(result.error);
    }

    return right(result.success as Usuario[]);
  }

  /**
   * Atualiza um usuário
   * @param id - ID do usuário
   * @param data - Dados a atualizar
   * @param grupoIds - IDs dos grupos (opcional, substitui os antigos)
   * @returns Either<Error, Usuario>
   */
  async update(
    id: number,
    data: Partial<CreateUsuarioData>,
    grupoIds?: number[]
  ): Promise<Either<Error, Usuario>> {
    this.logger.info(`Atualizando usuário ID: ${id}`, this.context);

    const updateData: any = { ...data };

    // Atualizar grupos se fornecidos
    if (grupoIds) {
      updateData.grupos = {
        deleteMany: {}, // Remove grupos antigos
        create: grupoIds.map(grupoId => ({
          grupoId,
          active: true
        }))
      };
    }

    const result = await this.prismaAdapter.update('usuario', {
      where: { id },
      data: updateData,
      include: {
        funcao: true,
        departamento: true,
        grupos: { include: { grupo: true } }
      }
    });

    if (result.isLeft()) {
      this.logger.error(
        `Erro ao atualizar usuário: ${result.error.message}`,
        this.context
      );
      return left(result.error);
    }

    this.logger.info(`Usuário ${id} atualizado com sucesso`, this.context);
    return right(result.success as Usuario);
  }

  /**
   * Deleta um usuário
   * @param id - ID do usuário
   * @returns Either<Error, void>
   */
  async delete(id: number): Promise<Either<Error, void>> {
    this.logger.info(`Deletando usuário ID: ${id}`, this.context);

    const result = await this.prismaAdapter.delete('usuario', {
      where: { id }
    });

    if (result.isLeft()) {
      this.logger.error(
        `Erro ao deletar usuário: ${result.error.message}`,
        this.context
      );
      return left(result.error);
    }

    this.logger.info(`Usuário ${id} deletado com sucesso`, this.context);
    return right(undefined);
  }
}
```

---

## 3️⃣ SERVICE COM VALIDAÇÕES

**Arquivo:** `src/usuarios/usuarios.service.ts` (extraído)

```typescript
import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { UsuariosRepository } from '../infrastructure/repositories/usuarios/usuarios.repository';
import { LoggerService } from '../shared/services/logger/logger.service';
import { CreateUsuarioDto, UpdateUsuarioDto, UsuarioDto } from './user.dto';
import * as bcrypt from 'bcrypt';

/**
 * Service para lógica de negócio de usuários
 * - Valida regras de negócio
 * - Trata erros do repository
 * - Mapeia Entity para DTO
 */
@Injectable()
export class UsuariosService {
  private readonly context = 'UsuariosService';

  constructor(
    private readonly usuariosRepository: UsuariosRepository,
    private readonly logger: LoggerService,
  ) {}

  /**
   * Cria um novo usuário
   * @param createUsuarioDto - Dados do novo usuário
   * @returns UsuarioDto
   * @throws BadRequestException, ConflictException
   */
  async create(createUsuarioDto: CreateUsuarioDto): Promise<UsuarioDto> {
    this.logger.info(
      `Iniciando criação de usuário: ${createUsuarioDto.email}`,
      this.context
    );

    // Validação 1: Campos obrigatórios (mas DTOs já validam...)
    if (!createUsuarioDto.nomeCompleto) {
      throw new BadRequestException('O nome completo é obrigatório.');
    }

    // Validação 2: CPF único
    const usuarioComCpf = await this.usuariosRepository.findByCpf(
      createUsuarioDto.cpf
    );
    if (usuarioComCpf.isRight()) { // isRight() = existe!
      throw new ConflictException(
        `Já existe um usuário cadastrado com o CPF '${createUsuarioDto.cpf}'.`
      );
    }

    // Validação 3: Email único
    const usuarioComEmail = await this.usuariosRepository.findByEmail(
      createUsuarioDto.email
    );
    if (usuarioComEmail.isRight()) { // isRight() = existe!
      throw new ConflictException(
        `Já existe um usuário cadastrado com o email '${createUsuarioDto.email}'.`
      );
    }

    // Hash da senha
    const senhaHash = createUsuarioDto.email
      ? await bcrypt.hash(createUsuarioDto.email, 10)
      : undefined;

    // Criar usuário no repository
    const result = await this.usuariosRepository.create(
      {
        ...createUsuarioDto,
        senhaHash,
      },
      createUsuarioDto.grupoIds
    );

    // Tratar erro do repository
    if (result.isLeft()) {
      this.logger.error(
        `Erro ao criar usuário: ${result.error.message}`,
        this.context
      );
      throw new InternalServerErrorException('Erro ao criar usuário');
    }

    this.logger.info(
      `Usuário criado com sucesso: ID ${result.success.id}`,
      this.context
    );

    // Retornar DTO (nunca Entity!)
    return this.mapToDto(result.success);
  }

  /**
   * Busca usuário por ID
   * @param id - ID do usuário
   * @returns UsuarioDto
   * @throws NotFoundException
   */
  async getById(id: number): Promise<UsuarioDto> {
    this.logger.info(`Buscando usuário ID: ${id}`, this.context);

    const result = await this.usuariosRepository.findById(id);

    // Tratar Either
    if (result.isLeft()) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return this.mapToDto(result.success);
  }

  /**
   * Busca vários usuários com paginação
   * @param page - Número da página
   * @param limit - Quantidade por página
   * @returns Usuários paginados
   */
  async listAll(page: number = 1, limit: number = 10) {
    this.logger.info(`Listando usuários: page ${page}, limit ${limit}`, this.context);

    const skip = (page - 1) * limit;

    const result = await this.usuariosRepository.findMany({
      skip,
      take: limit
    });

    if (result.isLeft()) {
      throw new InternalServerErrorException('Erro ao listar usuários');
    }

    return {
      data: result.success.map(u => this.mapToDto(u)),
      page,
      limit,
      total: result.success.length
    };
  }

  /**
   * Atualiza um usuário
   * @param id - ID do usuário
   * @param updateUsuarioDto - Dados a atualizar
   * @returns UsuarioDto atualizado
   * @throws NotFoundException, ConflictException
   */
  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto
  ): Promise<UsuarioDto> {
    this.logger.info(`Atualizando usuário ID: ${id}`, this.context);

    // Verificar se existe
    await this.getById(id);

    // Validação: Se mudou email, verificar se não existe outro com este email
    if (updateUsuarioDto.email) {
      const existingEmail = await this.usuariosRepository.findByEmail(
        updateUsuarioDto.email
      );
      if (existingEmail.isRight()) {
        throw new ConflictException('Email já está em uso');
      }
    }

    // Atualizar
    const result = await this.usuariosRepository.update(
      id,
      updateUsuarioDto,
      updateUsuarioDto.grupoIds
    );

    if (result.isLeft()) {
      throw new InternalServerErrorException('Erro ao atualizar usuário');
    }

    this.logger.info(`Usuário ${id} atualizado com sucesso`, this.context);
    return this.mapToDto(result.success);
  }

  /**
   * Deleta um usuário
   * @param id - ID do usuário
   * @throws NotFoundException
   */
  async delete(id: number): Promise<void> {
    this.logger.info(`Deletando usuário ID: ${id}`, this.context);

    // Verificar se existe
    await this.getById(id);

    // Deletar
    const result = await this.usuariosRepository.delete(id);

    if (result.isLeft()) {
      throw new InternalServerErrorException('Erro ao deletar usuário');
    }

    this.logger.info(`Usuário ${id} deletado com sucesso`, this.context);
  }

  /**
   * Mapeia Entity (Prisma) para DTO
   * Remove dados sensíveis (senhas, etc)
   * @param usuario - Entity do Prisma
   * @returns UsuarioDto
   */
  private mapToDto(usuario: any): UsuarioDto {
    return {
      id: usuario.id,
      nomeCompleto: usuario.nomeCompleto,
      cpf: usuario.cpf,
      matricula: usuario.matricula,
      email: usuario.email,
      telefone: usuario.telefone,
      dataAdmissao: usuario.dataAdmissao,
      dataNascimento: usuario.dataNascimento,
      ativo: usuario.ativo,
      criadoEm: usuario.criadoEm,
      atualizadoEm: usuario.atualizadoEm,
      imagemUrl: usuario.imagemUrl,

      // Incluir relacionamentos se disponíveis
      departamento: usuario.departamento ? {
        id: usuario.departamento.id,
        nome: usuario.departamento.nome,
      } : undefined,

      funcao: usuario.funcao ? {
        id: usuario.funcao.id,
        nome: usuario.funcao.nome,
      } : undefined,

      grupos: usuario.grupos ? usuario.grupos.map((ug: any) => ({
        id: ug.grupo.id,
        nome: ug.grupo.nome,
      })) : undefined,
    };
  }
}
```

---

## 4️⃣ CONTROLLER COM ENDPOINTS

**Arquivo:** `src/usuarios/usuarios.controller.ts` (extraído)

```typescript
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  DefaultValuePipe,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto, UpdateUsuarioDto, UsuarioDto } from './user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Usuários')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  /**
   * Criar novo usuário
   * POST /usuarios
   */
  @RequirePermissions('usuarios.criar', 'usuarios.gerenciar')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Criar novo usuário',
    description: `
Cria um novo usuário no sistema. Campos obrigatórios:
- nomeCompleto
- cpf (formato: 000.000.000-00)
- email
- dataAdmissao
- dataNascimento
- matricula

Opcional:
- grupoIds (IDs dos grupos para vincular)
- departamentoId
- funcaoId
    `,
  })
  @ApiBody({ type: CreateUsuarioDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Usuário criado com sucesso',
    type: UsuarioDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Dados inválidos',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Email ou CPF já existe',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Sem permissão',
  })
  async create(@Body() createUsuarioDto: CreateUsuarioDto): Promise<UsuarioDto> {
    return this.usuariosService.create(createUsuarioDto);
  }

  /**
   * Buscar usuário por ID
   * GET /usuarios/:id
   */
  @RequirePermissions('usuarios.visualizar', 'usuarios.gerenciar')
  @Get(':id')
  @ApiOperation({
    summary: 'Buscar usuário por ID',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'ID do usuário',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Usuário encontrado',
    type: UsuarioDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Usuário não encontrado',
  })
  async findById(
    @Param('id', ParseIntPipe) id: number
  ): Promise<UsuarioDto> {
    return this.usuariosService.getById(id);
  }

  /**
   * Listar todos os usuários com paginação
   * GET /usuarios?page=1&limit=10
   */
  @RequirePermissions('usuarios.visualizar', 'usuarios.gerenciar')
  @Get()
  @ApiOperation({
    summary: 'Listar usuários',
    description: 'Lista todos os usuários com paginação',
  })
  @ApiQuery({
    name: 'page',
    type: Number,
    required: false,
    description: 'Número da página',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    type: Number,
    required: false,
    description: 'Quantidade de registros por página',
    example: 10,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de usuários',
  })
  async list(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.usuariosService.listAll(page, limit);
  }

  /**
   * Atualizar usuário
   * PATCH /usuarios/:id
   */
  @RequirePermissions('usuarios.editar', 'usuarios.gerenciar')
  @Patch(':id')
  @ApiOperation({
    summary: 'Atualizar usuário',
    description: 'Atualiza dados do usuário (atualização parcial)',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'ID do usuário',
  })
  @ApiBody({ type: UpdateUsuarioDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Usuário atualizado',
    type: UsuarioDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Usuário não encontrado',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<UsuarioDto> {
    return this.usuariosService.update(id, updateUsuarioDto);
  }

  /**
   * Deletar usuário
   * DELETE /usuarios/:id
   */
  @RequirePermissions('usuarios.deletar', 'usuarios.gerenciar')
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Deletar usuário',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'ID do usuário',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Usuário deletado',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Usuário não encontrado',
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.usuariosService.delete(id);
  }
}
```

---

## 5️⃣ MODULE

**Arquivo:** `src/usuarios/usuarios.module.ts`

```typescript
import { Module } from '@nestjs/common';
import { UsuariosController } from './usuarios.controller';
import { UsuariosService } from './usuarios.service';

/**
 * Módulo de Usuários
 * - Declaração dos controllers e services
 * - Exporta UsuariosService para outros módulos usarem
 */
@Module({
  controllers: [UsuariosController],
  providers: [UsuariosService],
  exports: [UsuariosService],
})
export class UsuariosModule {}
```

---

## 6️⃣ LOGGER EM AÇÃO

**Exemplo de logs gerados durante operação:**

```
[LOG] 2026-03-24T10:30:45.123Z [550e8400-e29b-41d4-a716-446655440000] Requisição recebida. URL: /usuarios, Método: POST
[INFO] 2026-03-24T10:30:45.125Z [550e8400-e29b-41d4-a716-446655440000] Iniciando criação de usuário: joao@example.com
[INFO] 2026-03-24T10:30:45.128Z [550e8400-e29b-41d4-a716-446655440000] UsuariosService
[INFO] 2026-03-24T10:30:45.135Z [550e8400-e29b-41d4-a716-446655440000] Buscando CPF: 123.456.789-00
[INFO] 2026-03-24T10:30:45.137Z [550e8400-e29b-41d4-a716-446655440000] UsuariosRepository
[INFO] 2026-03-24T10:30:45.145Z [550e8400-e29b-41d4-a716-446655440000] Buscando email: joao@example.com
[INFO] 2026-03-24T10:30:45.150Z [550e8400-e29b-41d4-a716-446655440000] Iniciando criação de usuário: joao@example.com
[INFO] 2026-03-24T10:30:45.180Z [550e8400-e29b-41d4-a716-446655440000] Usuário criado com sucesso: ID 123
[INFO] 2026-03-24T10:30:45.182Z [550e8400-e29b-41d4-a716-446655440000] Usuário criado com sucesso: ID 123

{
  "id": 123,
  "nomeCompleto": "João Silva",
  "email": "joao@example.com",
  ...
}
```

**Note:** Todos os logs têm o MESMO `[550e8400-e29b-41d4-a716-446655440000]`!

---

## 7️⃣ TESTE COM POSTMAN

### Teste 1: Login (Pegar Token)
```http
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "admin@sistema.com",
  "senha": "admin123"
}

Response 200:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 86400
}
```

### Teste 2: Criar Usuário (com permissão)
```http
POST http://localhost:3000/usuarios
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "nomeCompleto": "João Silva",
  "cpf": "123.456.789-00",
  "matricula": "001001",
  "email": "joao@example.com",
  "telefone": "(11) 98765-4321",
  "dataAdmissao": "2026-01-01",
  "dataNascimento": "1990-05-15",
  "departamentoId": 1,
  "grupoIds": [1, 2]
}

Response 201:
{
  "id": 1,
  "nomeCompleto": "João Silva",
  "email": "joao@example.com",
  "cpf": "123.456.789-00",
  "ativo": true,
  "criadoEm": "2026-03-24T10:30:45.123Z",
  "departamento": {
    "id": 1,
    "nome": "Tecnologia"
  },
  "grupos": [
    { "id": 1, "nome": "Eletricistas" },
    { "id": 2, "nome": "Mecânicos" }
  ]
}
```

### Teste 3: Buscar Usuário
```http
GET http://localhost:3000/usuarios/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Response 200:
{
  "id": 1,
  "nomeCompleto": "João Silva",
  ...
}
```

### Teste 4: Listar com Paginação
```http
GET http://localhost:3000/usuarios?page=1&limit=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Response 200:
{
  "data": [
    { "id": 1, "nomeCompleto": "João Silva", ... },
    { "id": 2, "nomeCompleto": "Maria Santos", ... }
  ],
  "page": 1,
  "limit": 10,
  "total": 2
}
```

### Teste 5: Atualizar Usuário
```http
PATCH http://localhost:3000/usuarios/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "telefone": "(11) 99999-9999",
  "departamentoId": 2
}

Response 200:
{
  "id": 1,
  "nomeCompleto": "João Silva",
  "telefone": "(11) 99999-9999",
  ...
}
```

### Teste 6: Deletar Usuário
```http
DELETE http://localhost:3000/usuarios/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Response 204:
(sem conteúdo)
```

---

**FIM DOS EXEMPLOS REAIS**

Estes exemplos são extraídos diretamente do código em produção no projeto!


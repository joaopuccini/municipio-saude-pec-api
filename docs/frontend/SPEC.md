# SPEC - Especificação Técnica Detalhada (Handover)
## Projeto: Município Saúde - PEC API

### 1. Endpoint Base e Documentação Visual
- **Swagger UI**: `http://localhost:3000/swagger` (Acesso interativo para testes)
- **Base URL**: `http://localhost:3000`
- **Padrão de Dados**: `snake_case` em todos os campos JSON.

---

### 2. Autenticação (`/auth`)
#### 2.1. Login (POST `/auth/login`)
**Request Body:**
```json
{
  "email": "string (email válido)",
  "senha": "string (mínimo 6 caracteres)"
}
```
**Response (200 OK):**
```json
{
  "access_token": "JWT String",
  "refresh_token": "UUID/Hash String",
  "usuario": {
    "id": "number",
    "nome_completo": "string",
    "perfil": "ADMINISTRADOR | MEDICO | ENFERMEIRO | RECEPCIONISTA",
    "permissoes": ["slug.permissao", ...]
  }
}
```

---

### 3. Gestão de Cidadãos (`/cidadaos`)
#### 3.1. Criar Cidadão (POST `/cidadaos`)
**Request Body:**
```json
{
  "nome_completo": "string (mínimo 3 caracteres)",
  "cpf": "string (11 dígitos numéricos)",
  "cns": "string (15 dígitos numéricos - opcional)",
  "data_nascimento": "string (YYYY-MM-DD)",
  "sexo": "M | F | OUTRO",
  "telefone": "string (opcional)",
  "email": "string (opcional)",
  "endereco": {
    "cep": "string (8 dígitos)",
    "logradouro": "string",
    "numero": "string",
    "bairro": "string",
    "cidade": "string",
    "estado": "string (2 letras)"
  }
}
```

---

### 4. Fluxo de Atendimento e Triagem (`/atendimentos`)
#### 4.1. Abrir Atendimento (POST `/atendimentos`)
**Request Body:**
```json
{
  "cidadao_id": "number (ID interno)",
  "ubs_id": "number (ID da Unidade)",
  "queixa_principal": "string (relato inicial)",
  "prioridade": "number (0: Normal, 1: Preferencial, 2: Urgente...)"
}
```

#### 4.2. Registrar Triagem (POST `/atendimentos/triagem`)
**Request Body:**
```json
{
  "atendimento_id": "number",
  "peso": "number (kg)",
  "altura": "number (metros, ex: 1.75)",
  "pressao_arterial_sistolica": "number (ex: 120)",
  "pressao_arterial_diastolica": "number (ex: 80)",
  "temperatura": "number (Celsius, ex: 36.5)",
  "frequencia_cardiaca": "number (bpm - opcional)",
  "frequencia_respiratoria": "number (rpm - opcional)",
  "saturacao_o2": "number (% - opcional)",
  "classificacao_risco": "VERDE | AZUL | AMARELO | LARANJA | VERMELHO",
  "alergias": "string (opcional)"
}
```
*Obs: O IMC é calculado automaticamente no backend e retornado no objeto `triagem`.*

---

### 5. Consulta Médica - Registro SOAP (`/atendimentos/:atendimento_id/soap`)
**Request Body (Completo):**
```json
{
  "atendimento_id": "number",
  "subjetivo": "string (relato livre da anamnese)",
  "objetivo_notas": "string (notas do exame físico)",
  "avaliacao_notas": "string (conclusão/hipóteses)",
  "plano_notas": "string (orientações gerais)",
  "diagnosticos": [
    {
      "cid_codigo": "string (ex: J06.9)",
      "cid_nome": "string (opcional)",
      "e_principal": "boolean"
    }
  ],
  "prescricoes": [
    {
      "medicamento_nome": "string",
      "posologia": "string (ex: 1 gota de 8/8h)",
      "quantidade": "string (opcional)",
      "uso_continuo": "boolean"
    }
  ],
  "exames": [
    {
      "exame_nome": "string (ex: Hemograma)",
      "justificativa": "string",
      "urgente": "boolean"
    }
  ]
}
```
*Obs: O envio deste Body marca o Atendimento como FINALIZADO.*

---

### 6. Linha do Tempo Clínica (`/cidadaos/:id/historico`)
**GET Response (Consolidada):**
```json
{
  "cidadao_id": 1,
  "nome_completo": "João Silva",
  "timeline": [
    {
      "id": "number (atendimento_id)",
      "data": "ISO Date",
      "status": "FINALIZADO | AGUARDANDO_TRIAGEM | ...",
      "unidade_nome": "string",
      "profissional_nome": "string",
      "triagem_resumo": { "peso": 70, "imc": 22.5, "classificacao": "VERDE", ... },
      "soap_resumo": {
        "diagnosticos": ["CID - Nome"],
        "medicamentos": ["Nome (Posologia)"],
        "exames": ["Nome"]
      }
    }
  ]
}
```

---

### 7. Emissão de Documentos (`/atendimentos/:id/documentos`)
#### 7.1. Gerar Atestado/Laudo (POST)
**Request Body:**
```json
{
  "atendimento_id": "number",
  "tipo": "ATESTADO | DECLARACAO_COMPARECIMENTO | RELATORIO_MEDICO",
  "conteudo": "string (texto livre com a redação do documento)",
  "cid_codigo": "string (opcional - sigilo médico)",
  "dias_afastamento": "number (opcional)"
}
```
**Response (Inclui Assinatura Digital):**
```json
{
  "id": "number",
  "autenticacao_hash": "string (Hash SHA-256 para validade jurídica)",
  "criado_em": "ISO Date"
}
```

---

### 8. Padrão de Erro Global
```json
{
  "success": false,
  "status_code": 400,
  "timestamp": "ISO-DATE",
  "path": "/url",
  "message": ["Erro 1", "Erro 2"],
  "errors": "Bad Request"
}
```

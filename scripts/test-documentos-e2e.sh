#!/bin/bash

# 📜 Teste E2E de Emissão de Documentos Clínicos
# Este script simula o médico gerando um atestado após a consulta.

BASE_URL="http://localhost:3000"
ADMIN_EMAIL="admin@municipio.saude.br"
ADMIN_PASS="Admin@2026!"

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}=== Iniciando Teste de Emissão de Documentos ===${NC}\n"

# 1. LOGIN
echo -n "🔑 1. Autenticando... "
LOGIN_RES=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$ADMIN_EMAIL\",\"senha\":\"$ADMIN_PASS\"}")
ACCESS_TOKEN=$(echo $LOGIN_RES | jq -r '.access_token')
echo -e "${GREEN}LOGADO!${NC}"

# 2. SELECIONAR UM ATENDIMENTO (Usaremos o último ID criado no teste anterior ou criamos um novo)
# Para este teste, vamos listar os atendimentos abertos ou pegar o ID 3 que sabemos que existe.
ATENDIMENTO_ID=3

# 3. EMITIR ATESTADO MÉDICO
echo -n "📄 2. Emitindo Atestado Médico para Atendimento #$ATENDIMENTO_ID... "
DOC_RES=$(curl -s -X POST "$BASE_URL/atendimentos/$ATENDIMENTO_ID/documentos" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"atendimento_id\": $ATENDIMENTO_ID,
    \"tipo\": \"ATESTADO\",
    \"conteudo\": \"Atesto para os devidos fins que o paciente necessita de 3 dias de repouso.\",
    \"cid_codigo\": \"J06.9\",
    \"dias_afastamento\": 3
  }")

if echo $DOC_RES | grep -q "success\":false"; then
    echo -e "${RED}ERRO na emissão do documento!${NC}"
    echo "Resposta: $DOC_RES"
    exit 1
fi

DOC_ID=$(echo $DOC_RES | jq -r '.id')
HASH=$(echo $DOC_RES | jq -r '.autenticacao_hash')
echo -e "${GREEN}EMITIDO! ID: $DOC_ID${NC}"
echo -e "${YELLOW}Hash de Autenticidade: $HASH${NC}"

# 4. VISUALIZAR DOCUMENTO (Simulando o paciente ou verificação)
echo -e "\n${YELLOW}🔍 3. Visualizando Documento Gerado:${NC}"
curl -s -X GET "$BASE_URL/atendimentos/$ATENDIMENTO_ID/documentos/$DOC_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'

echo -e "\n${BLUE}=== Teste de Documentos Concluído! ===${NC}"

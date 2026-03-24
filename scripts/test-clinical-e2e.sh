#!/bin/bash

# 🏥 Teste E2E do Fluxo Clínico - Health PEC API
# Este script simula um dia de trabalho completo: Login -> Cadastro -> Triagem -> Consulta -> Histórico

BASE_URL="http://localhost:3000"
ADMIN_EMAIL="admin@municipio.saude.br"
ADMIN_PASS="Admin@2026!"

# Cores para saída
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}=== Iniciando Teste de Fluxo Ponta a Ponta (E2E) ===${NC}\n"

# 1. LOGIN
echo -n "🔑 1. Autenticando profissional... "
LOGIN_RES=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$ADMIN_EMAIL\",\"senha\":\"$ADMIN_PASS\"}")

ACCESS_TOKEN=$(echo $LOGIN_RES | jq -r '.access_token')

if [ "$ACCESS_TOKEN" == "null" ] || [ -z "$ACCESS_TOKEN" ]; then
    echo -e "${RED}ERRO${NC}"
    echo "Resposta: $LOGIN_RES"
    exit 1
fi
echo -e "${GREEN}LOGADO!${NC}"

# 2. CADASTRAR CIDADÃO
echo -n "👤 2. Cadastrando novo cidadão... "
CIDADAO_RES=$(curl -s -X POST "$BASE_URL/cidadaos" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "nome_completo": "Cidadao Teste E2E",
    "cpf": "0'$(date +%s)'",
    "cns": "'$(date +%s%N | cut -c1-15)'",
    "data_nascimento": "1990-05-20",
    "sexo": "M"
  }')

CIDADAO_ID=$(echo $CIDADAO_RES | jq -r '.id')
if [ "$CIDADAO_ID" == "null" ] || [ -z "$CIDADAO_ID" ]; then
    echo -e "${RED}ERRO no cadastro de cidadão!${NC}"
    echo "Resposta: $CIDADAO_RES"
    exit 1
fi
echo -e "${GREEN}ID: $CIDADAO_ID${NC}"

# 3. ABRIR ATENDIMENTO (RECEPÇÃO)
echo -n "🏥 3. Abrindo atendimento na recepção... "
ATENDIMENTO_RES=$(curl -s -X POST "$BASE_URL/atendimentos" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"cidadao_id\": $CIDADAO_ID,
    \"ubs_id\": 1,
    \"queixa_principal\": \"Paciente com febre e falta de ar\",
    \"prioridade\": 1
  }")

ATENDIMENTO_ID=$(echo $ATENDIMENTO_RES | jq -r '.id')
if [ "$ATENDIMENTO_ID" == "null" ] || [ -z "$ATENDIMENTO_ID" ]; then
    echo -e "${RED}ERRO ao abrir atendimento!${NC}"
    echo "Resposta: $ATENDIMENTO_RES"
    exit 1
fi
echo -e "${GREEN}ID Atendimento: $ATENDIMENTO_ID${NC}"

# 4. TRIAGEM (AFERIR SINAIS VITAIS)
echo -n "🌡️  4. Realizando triagem (Enfermagem)... "
TRIAGEM_RES=$(curl -s -X POST "$BASE_URL/atendimentos/triagem" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"atendimento_id\": $ATENDIMENTO_ID,
    \"peso\": 75.5,
    \"altura\": 1.75,
    \"pressao_arterial_sistolica\": 130,
    \"pressao_arterial_diastolica\": 90,
    \"temperatura\": 38.2,
    \"saturacao_o2\": 95,
    \"classificacao_risco\": \"AMARELO\"
  }")

IMC=$(echo $TRIAGEM_RES | jq -r '.triagem.imc')
echo -e "${GREEN}OK (IMC calculado: $IMC)${NC}"

# 5. CONSULTA MÉDICA (SOAP)
echo -n "👨‍⚕️ 5. Realizando atendimento médico (SOAP)... "
SOAP_RES=$(curl -s -X POST "$BASE_URL/atendimentos/$ATENDIMENTO_ID/soap" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"atendimento_id\": $ATENDIMENTO_ID,
    \"subjetivo\": \"Paciente relata cansaço e discreta dispneia.\",
    \"objetivo_notas\": \"Murmúrios vesiculares presentes, sem ruídos adventícios.\",
    \"avaliacao_notas\": \"Possível quadro de IVAS com febre.\",
    \"plano_notas\": \"Repouso e ingestão de líquidos.\",
    \"diagnosticos\": [
      { \"cid_codigo\": \"J06.9\", \"cid_nome\": \"Infecção aguda das vias aéreas superiores, não especificada\", \"e_principal\": true }
    ],
    \"prescricoes\": [
      { \"medicamento_nome\": \"Dipirona 500mg\", \"posologia\": \"1 comprimido se dor ou febre\", \"quantidade\": \"10\" }
    ]
  }")

if echo $SOAP_RES | grep -q "success\":false"; then
    echo -e "${RED}ERRO no SOAP!${NC}"
    echo "Resposta: $SOAP_RES"
    exit 1
fi
echo -e "${GREEN}FINALIZADO!${NC}"

# 6. VERIFICAR LINHA DO TEMPO
echo -e "\n${YELLOW}📜 6. Conferindo Histórico Clínico (Timeline):${NC}"
curl -s -X GET "$BASE_URL/cidadaos/$CIDADAO_ID/historico" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'

echo -e "\n${BLUE}=== Teste Concluído com Sucesso! ===${NC}"

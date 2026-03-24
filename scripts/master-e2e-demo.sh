#!/bin/bash

# 🚀 MASTER DEMO E2E - Health PEC API
# Este script executa a jornada completa do paciente e profissional.

BASE_URL="http://localhost:3000"
ADMIN_EMAIL="admin@municipio.saude.br"
ADMIN_PASS="Admin@2026!"

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}==================================================${NC}"
echo -e "${BLUE}   DEMONSTRAÇÃO DE PRODUTO: HEALTH PEC API       ${NC}"
echo -e "${BLUE}==================================================${NC}\n"

# 1. LOGIN
echo -n "🔑 [SISTEMA] Autenticando profissional... "
LOGIN_RES=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$ADMIN_EMAIL\",\"senha\":\"$ADMIN_PASS\"}")
ACCESS_TOKEN=$(echo $LOGIN_RES | jq -r '.access_token')
echo -e "${GREEN}LOGADO!${NC}"

# 2. CADASTRAR CIDADÃO
echo -n "👤 [RECEPÇÃO] Cadastrando novo cidadão... "
CIDADAO_RES=$(curl -s -X POST "$BASE_URL/cidadaos" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"nome_completo\": \"Paciente Demo $(date +%H%M%S)\",
    \"cpf\": \"$(date +%s%N | cut -c1-11)\",
    \"cns\": \"$(date +%s%N | cut -c1-15)\",
    \"data_nascimento\": \"1985-10-12\",
    \"sexo\": \"F\"
  }")
CIDADAO_ID=$(echo $CIDADAO_RES | jq -r '.id')
echo -e "${GREEN}Cidadão criado com ID: $CIDADAO_ID${NC}"

# 3. ABRIR ATENDIMENTO
echo -n "🏥 [RECEPÇÃO] Alinhando paciente na fila de triagem... "
ATENDIMENTO_RES=$(curl -s -X POST "$BASE_URL/atendimentos" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"cidadao_id\": $CIDADAO_ID,
    \"ubs_id\": 1,
    \"queixa_principal\": \"Febre alta e dores no corpo\",
    \"prioridade\": 1
  }")
ATEND_ID=$(echo $ATENDIMENTO_RES | jq -r '.id')
echo -e "${GREEN}Atendimento #$ATEND_ID aberto.${NC}"

# 4. TRIAGEM
echo -n "🌡️  [ENFERMAGEM] Realizando triagem e sinais vitais... "
TRIAGEM_RES=$(curl -s -X POST "$BASE_URL/atendimentos/triagem" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"atendimento_id\": $ATEND_ID,
    \"peso\": 68,
    \"altura\": 1.65,
    \"pressao_arterial_sistolica\": 110,
    \"pressao_arterial_diastolica\": 70,
    \"temperatura\": 39.1,
    \"saturacao_o2\": 98,
    \"classificacao_risco\": \"LARANJA\"
  }")
IMC=$(echo $TRIAGEM_RES | jq -r '.triagem.imc')
echo -e "${GREEN}Triagem concluída. IMC: $IMC. Status: AGUARDANDO MÉDICO.${NC}"

# 5. CONSULTA MÉDICA (SOAP)
echo -n "👨‍⚕️ [MÉDICO] Realizando atendimento clínico (SOAP)... "
SOAP_RES=$(curl -s -X POST "$BASE_URL/atendimentos/$ATEND_ID/soap" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"atendimento_id\": $ATEND_ID,
    \"subjetivo\": \"Paciente relata febre iniciada ontem à noite.\",
    \"objetivo_notas\": \"Estado geral regular, hidratado, eupneico.\",
    \"avaliacao_notas\": \"Suspeita de Dengue / Síndrome Gripal.\",
    \"plano_notas\": \"Solicitado hemograma e prescrito sintomáticos.\",
    \"diagnosticos\": [
      { \"cid_codigo\": \"A90\", \"cid_nome\": \"Dengue [dengue clássica]\", \"e_principal\": true }
    ],
    \"prescricoes\": [
      { \"medicamento_nome\": \"Dipirona 500mg/ml\", \"posologia\": \"40 gotas se febre\", \"quantidade\": \"1\" }
    ],
    \"exames\": [
      { \"exame_nome\": \"Hemograma Completo\", \"justificativa\": \"Investigação de plaquetopenia\", \"urgente\": true }
    ]
  }")
echo -e "${GREEN}Consulta finalizada.${NC}"

# 6. EMITIR ATESTADO
echo -n "📄 [MÉDICO] Emitindo Atestado Médico para o paciente... "
DOC_RES=$(curl -s -X POST "$BASE_URL/atendimentos/$ATEND_ID/documentos" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"atendimento_id\": $ATEND_ID,
    \"tipo\": \"ATESTADO\",
    \"conteudo\": \"Atesto que o paciente necessita de 5 dias de afastamento das atividades laborais.\",
    \"cid_codigo\": \"A90\",
    \"dias_afastamento\": 5
  }")
HASH=$(echo $DOC_RES | jq -r '.autenticacao_hash')
echo -e "${GREEN}Atestado emitido! Hash: $HASH${NC}"

# 7. HISTÓRICO CONSOLIDADO
echo -e "\n${YELLOW}📜 [DADOS] Visualizando o Histórico Clínico Unificado (Timeline):${NC}"
curl -s -X GET "$BASE_URL/cidadaos/$CIDADAO_ID/historico" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'

echo -e "\n${BLUE}==================================================${NC}"
echo -e "${BLUE}   DEMONSTRAÇÃO CONCLUÍDA COM SUCESSO!           ${NC}"
echo -e "${BLUE}==================================================${NC}"

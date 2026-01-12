#!/bin/bash
# Script para testar integração Frontend + Backend

API="http://localhost:8080/api"

echo "🧪 Teste de Integração Frontend + Backend"
echo "=========================================="

# Teste 1: GET Attendances (vazio)
echo -e "\n1️⃣  GET /api/attendances"
curl -s "$API/attendances" | jq . || echo "[]"

# Teste 2: POST novo funcionário
echo -e "\n2️⃣  POST /api/funcionarios"
curl -s -X POST "$API/funcionarios" \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João da Silva",
    "cargo": "Operador",
    "salario": 2500.00
  }' | jq .

# Teste 3: GET funcionários
echo -e "\n3️⃣  GET /api/funcionarios"
curl -s "$API/funcionarios" | jq .

# Teste 4: POST nova produção
echo -e "\n4️⃣  POST /api/producoes"
curl -s -X POST "$API/producoes" \
  -H "Content-Type: application/json" \
  -d '{
    "data": "2024-01-15",
    "quantidade": 150,
    "turno": "manhã",
    "observacoes": "Produção normal"
  }' | jq .

# Teste 5: POST novo clima
echo -e "\n5️⃣  POST /api/climas"
curl -s -X POST "$API/climas" \
  -H "Content-Type: application/json" \
  -d '{
    "data": "2024-01-15",
    "condicaoManha": "ensolarado",
    "condicaoTarde": "nublado",
    "temperatura": 28.5,
    "observacoes": "Dia típico de verão"
  }' | jq .

echo -e "\n✅ Testes concluídos!"

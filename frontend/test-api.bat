@echo off
REM Script para testar integração Frontend + Backend no Windows

setlocal enabledelayedexpansion

set API=http://localhost:8080/api

echo.
echo 🧪 Teste de Integração Frontend + Backend
echo ==========================================

REM Teste 1: GET Attendances
echo.
echo 1️⃣  GET /api/attendances
curl -s "%API%/attendances"

REM Teste 2: POST novo funcionário
echo.
echo.
echo 2️⃣  POST /api/funcionarios
curl -s -X POST "%API%/funcionarios" ^
  -H "Content-Type: application/json" ^
  -d "{\"nome\": \"João da Silva\", \"cargo\": \"Operador\", \"salario\": 2500.00}"

REM Teste 3: GET funcionários
echo.
echo.
echo 3️⃣  GET /api/funcionarios
curl -s "%API%/funcionarios"

REM Teste 4: POST nova produção
echo.
echo.
echo 4️⃣  POST /api/producoes
curl -s -X POST "%API%/producoes" ^
  -H "Content-Type: application/json" ^
  -d "{\"data\": \"2024-01-15\", \"quantidade\": 150, \"turno\": \"manhã\", \"observacoes\": \"Produção normal\"}"

REM Teste 5: POST novo clima
echo.
echo.
echo 5️⃣  POST /api/climas
curl -s -X POST "%API%/climas" ^
  -H "Content-Type: application/json" ^
  -d "{\"data\": \"2024-01-15\", \"condicaoManha\": \"ensolarado\", \"condicaoTarde\": \"nublado\", \"temperatura\": 28.5, \"observacoes\": \"Dia típico de verão\"}"

echo.
echo.
echo ✅ Testes concluídos!

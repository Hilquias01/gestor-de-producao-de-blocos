#!/bin/bash
# Script para popular dados de teste no banco

API="http://localhost:8080/api"

echo "📊 Populating test data..."

# Funcionários
echo -n "Creating employees..."
curl -s -X POST "$API/funcionarios" -H "Content-Type: application/json" \
  -d '{"nome":"João Silva","cargo":"Operador","salario":2500,"ativo":true}' > /dev/null
curl -s -X POST "$API/funcionarios" -H "Content-Type: application/json" \
  -d '{"nome":"Maria Santos","cargo":"Supervisor","salario":3500,"ativo":true}' > /dev/null
curl -s -X POST "$API/funcionarios" -H "Content-Type: application/json" \
  -d '{"nome":"Pedro Oliveira","cargo":"Operador","salario":2500,"ativo":true}' > /dev/null
echo " ✅"

# Attendances
echo -n "Creating attendances..."
curl -s -X POST "$API/attendances" -H "Content-Type: application/json" \
  -d '{"date":"2024-01-15","employeeName":"João Silva","checkIn":"06:00","checkOut":"14:00","status":"presente"}' > /dev/null
curl -s -X POST "$API/attendances" -H "Content-Type: application/json" \
  -d '{"date":"2024-01-15","employeeName":"Maria Santos","checkIn":"07:00","checkOut":"15:00","status":"presente"}' > /dev/null
curl -s -X POST "$API/attendances" -H "Content-Type: application/json" \
  -d '{"date":"2024-01-15","employeeName":"Pedro Oliveira","status":"falta","justification":"Médico"}' > /dev/null
echo " ✅"

# Produção
echo -n "Creating production records..."
curl -s -X POST "$API/producoes" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-15","quantidade":150,"turno":"manhã","observacoes":"Normal"}' > /dev/null
curl -s -X POST "$API/producoes" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-15","quantidade":180,"turno":"tarde","observacoes":"Ótima produção"}' > /dev/null
curl -s -X POST "$API/producoes" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-14","quantidade":140,"turno":"noite","observacoes":"Máquina lenta"}' > /dev/null
echo " ✅"

# Clima
echo -n "Creating climate records..."
curl -s -X POST "$API/climas" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-15","condicaoManha":"ensolarado","condicaoTarde":"nublado","temperatura":28.5}' > /dev/null
curl -s -X POST "$API/climas" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-14","condicaoManha":"nublado","condicaoTarde":"chuvoso","temperatura":22.0}' > /dev/null
echo " ✅"

# Material
echo -n "Creating material records..."
curl -s -X POST "$API/materiais" -H "Content-Type: application/json" \
  -d '{"tipo":"Cimento","quantidade":1000,"unidade":"kg","minimo":500}' > /dev/null
curl -s -X POST "$API/materiais" -H "Content-Type: application/json" \
  -d '{"tipo":"Areia","quantidade":2000,"unidade":"m3","minimo":500}' > /dev/null
curl -s -X POST "$API/materiais" -H "Content-Type: application/json" \
  -d '{"tipo":"Água","quantidade":5000,"unidade":"L","minimo":1000}' > /dev/null
echo " ✅"

# Manutenção
echo -n "Creating maintenance records..."
curl -s -X POST "$API/manutencoes" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-15","maquina":"Prensa 01","descricao":"Limpeza geral","valor":250.00,"status":"concluída"}' > /dev/null
curl -s -X POST "$API/manutencoes" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-14","maquina":"Prensa 02","descricao":"Lubrificação","valor":150.00,"status":"concluída"}' > /dev/null
curl -s -X POST "$API/manutencoes" -H "Content-Type: application/json" \
  -d '{"data":"2024-01-16","maquina":"Vibrador","descricao":"Reparação de motor","valor":800.00,"status":"em andamento"}' > /dev/null
echo " ✅"

echo ""
echo "✅ Test data created successfully!"
echo ""
echo "📈 Summary:"
echo "   - 3 Employees"
echo "   - 3 Attendance records"
echo "   - 3 Production records"
echo "   - 2 Climate records"
echo "   - 3 Material records"
echo "   - 3 Maintenance records"

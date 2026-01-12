@echo off
setlocal enabledelayedexpansion

set API=http://localhost:8080/api

echo.
echo 📊 Populating test data...
echo.

REM Funcionários
echo Creating employees...
curl -s -X POST "%API%/funcionarios" -H "Content-Type: application/json" -d "{\"nome\":\"João Silva\",\"cargo\":\"Operador\",\"salario\":2500,\"ativo\":true}" > nul
curl -s -X POST "%API%/funcionarios" -H "Content-Type: application/json" -d "{\"nome\":\"Maria Santos\",\"cargo\":\"Supervisor\",\"salario\":3500,\"ativo\":true}" > nul
curl -s -X POST "%API%/funcionarios" -H "Content-Type: application/json" -d "{\"nome\":\"Pedro Oliveira\",\"cargo\":\"Operador\",\"salario\":2500,\"ativo\":true}" > nul
echo ✅ 3 Employees created

REM Attendances
echo Creating attendances...
curl -s -X POST "%API%/attendances" -H "Content-Type: application/json" -d "{\"date\":\"2024-01-15\",\"employeeName\":\"João Silva\",\"checkIn\":\"06:00\",\"checkOut\":\"14:00\",\"status\":\"presente\"}" > nul
curl -s -X POST "%API%/attendances" -H "Content-Type: application/json" -d "{\"date\":\"2024-01-15\",\"employeeName\":\"Maria Santos\",\"checkIn\":\"07:00\",\"checkOut\":\"15:00\",\"status\":\"presente\"}" > nul
curl -s -X POST "%API%/attendances" -H "Content-Type: application/json" -d "{\"date\":\"2024-01-15\",\"employeeName\":\"Pedro Oliveira\",\"status\":\"falta\",\"justification\":\"Médico\"}" > nul
echo ✅ 3 Attendance records created

REM Produção
echo Creating production records...
curl -s -X POST "%API%/producoes" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-15\",\"quantidade\":150,\"turno\":\"manhã\",\"observacoes\":\"Normal\"}" > nul
curl -s -X POST "%API%/producoes" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-15\",\"quantidade\":180,\"turno\":\"tarde\",\"observacoes\":\"Ótima produção\"}" > nul
curl -s -X POST "%API%/producoes" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-14\",\"quantidade\":140,\"turno\":\"noite\",\"observacoes\":\"Máquina lenta\"}" > nul
echo ✅ 3 Production records created

REM Clima
echo Creating climate records...
curl -s -X POST "%API%/climas" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-15\",\"condicaoManha\":\"ensolarado\",\"condicaoTarde\":\"nublado\",\"temperatura\":28.5}" > nul
curl -s -X POST "%API%/climas" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-14\",\"condicaoManha\":\"nublado\",\"condicaoTarde\":\"chuvoso\",\"temperatura\":22.0}" > nul
echo ✅ 2 Climate records created

REM Material
echo Creating material records...
curl -s -X POST "%API%/materiais" -H "Content-Type: application/json" -d "{\"tipo\":\"Cimento\",\"quantidade\":1000,\"unidade\":\"kg\",\"minimo\":500}" > nul
curl -s -X POST "%API%/materiais" -H "Content-Type: application/json" -d "{\"tipo\":\"Areia\",\"quantidade\":2000,\"unidade\":\"m3\",\"minimo\":500}" > nul
curl -s -X POST "%API%/materiais" -H "Content-Type: application/json" -d "{\"tipo\":\"Água\",\"quantidade\":5000,\"unidade\":\"L\",\"minimo\":1000}" > nul
echo ✅ 3 Material records created

REM Manutenção
echo Creating maintenance records...
curl -s -X POST "%API%/manutencoes" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-15\",\"maquina\":\"Prensa 01\",\"descricao\":\"Limpeza geral\",\"valor\":250.00,\"status\":\"concluída\"}" > nul
curl -s -X POST "%API%/manutencoes" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-14\",\"maquina\":\"Prensa 02\",\"descricao\":\"Lubrificação\",\"valor\":150.00,\"status\":\"concluída\"}" > nul
curl -s -X POST "%API%/manutencoes" -H "Content-Type: application/json" -d "{\"data\":\"2024-01-16\",\"maquina\":\"Vibrador\",\"descricao\":\"Reparação de motor\",\"valor\":800.00,\"status\":\"em andamento\"}" > nul
echo ✅ 3 Maintenance records created

echo.
echo ✅ Test data created successfully!
echo.
echo 📈 Summary:
echo    - 3 Employees
echo    - 3 Attendance records
echo    - 3 Production records
echo    - 2 Climate records
echo    - 3 Material records
echo    - 3 Maintenance records
echo.
echo Open http://localhost:3000 to see the data!

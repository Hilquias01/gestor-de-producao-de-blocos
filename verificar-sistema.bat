@echo off
chcp 65001 > nul
cls

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║     ✅ VERIFICADOR DO SISTEMA GESTOR DE BLOCOS    ║
echo ╚════════════════════════════════════════════════════╝
echo.

REM Teste Backend
echo 🧪 Testando Backend (localhost:8080)...
curl -s http://localhost:8080/api/funcionarios > nul 2>&1
if %errorlevel% equ 0 (
  echo ✅ Backend está RODANDO
) else (
  echo ❌ Backend NÃO está rodando
  echo    Execute: cd backend ^&^& mvnw spring-boot:run -DskipTests
)

echo.

REM Teste Frontend
echo 🧪 Testando Frontend (localhost:3000)...
curl -s http://localhost:3000 > nul 2>&1
if %errorlevel% equ 0 (
  echo ✅ Frontend está RODANDO
) else (
  echo ❌ Frontend NÃO está rodando
  echo    Execute: cd frontend ^&^& python -m http.server 3000
)

echo.

REM IP Local
echo 🧪 Detectando IP local...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /C:"IPv4"') do (
  set TMPIP=%%a
  goto :got_ip
)
:got_ip
set IP=%TMPIP: =%
echo ✅ IP encontrado: %IP%
echo    Acesso no celular: http://%IP%:3000

echo.
echo ═══════════════════════════════════════════════════════════
echo 📱 RESUMO:
echo.
echo Computador:  http://localhost:3000
echo Celular:     http://%IP%:3000
echo Backend:     http://localhost:8080
echo.
echo ═══════════════════════════════════════════════════════════

pause

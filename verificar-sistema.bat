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
set FRONTEND_PORT=3000
set FRONTEND_DESC=Frontend (Legacy)
if exist gestor-blocos-frontend\\package.json (
  set FRONTEND_PORT=4200
  set FRONTEND_DESC=Frontend (Angular)
)

echo 🧪 Testando %FRONTEND_DESC% (localhost:%FRONTEND_PORT%)...
curl -s http://localhost:%FRONTEND_PORT% > nul 2>&1
if %errorlevel% equ 0 (
  echo ✅ %FRONTEND_DESC% está RODANDO
) else (
  echo ❌ %FRONTEND_DESC% NÃO está rodando
  if "%FRONTEND_PORT%"=="4200" (
    echo    Execute: cd gestor-blocos-frontend ^&^& npm start
  ) else (
    echo    Execute: cd frontend ^&^& python -m http.server 3000
  )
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
echo    Acesso no celular: http://%IP%:%FRONTEND_PORT%

echo.
echo ═══════════════════════════════════════════════════════════
echo 📱 RESUMO:
echo.
echo Computador:  http://localhost:%FRONTEND_PORT%
echo Celular:     http://%IP%:%FRONTEND_PORT%
echo Backend:     http://localhost:8080
echo.
echo ═══════════════════════════════════════════════════════════

pause

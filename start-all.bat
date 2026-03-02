@echo off
chcp 65001 > nul
cls

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║       🧱 Gestor de Blocos - Sistema Completo      ║
echo ╚════════════════════════════════════════════════════╝
echo.

REM Detectar IP local
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /C:"IPv4"') do (
  set IP=%%a
  goto :got_ip
)
:got_ip
set IP=%IP: =%

REM Iniciar Backend
echo 📡 Iniciando Backend (Spring Boot)...
start /b cmd /c "cd backend && mvnw spring-boot:run -DskipTests"
timeout /t 5 /nobreak

REM Iniciar Frontend (Angular preferencial / Legacy fallback)
set FRONTEND_PORT=3000
if exist gestor-blocos-frontend\\package.json (
  echo 📱 Iniciando Frontend (Angular)...
  set FRONTEND_PORT=4200
  start /b cmd /c "cd gestor-blocos-frontend && npm start -- --host 0.0.0.0 --port %FRONTEND_PORT%"
  timeout /t 8 /nobreak
) else (
  echo 📱 Iniciando Frontend (HTTP Server - Legacy)...
  start /b cmd /c "cd frontend && python -m http.server 3000"
  timeout /t 3 /nobreak
)

cls
echo.
echo ╔════════════════════════════════════════════════════╗
echo ║           ✅ SISTEMA INICIADO COM SUCESSO          ║
echo ╚════════════════════════════════════════════════════╝
echo.
echo 🖥️  NO COMPUTADOR:
echo    Frontend: http://localhost:%FRONTEND_PORT%
echo.
echo 📱 NO CELULAR (mesma rede WiFi):
echo    Frontend: http://%IP%:%FRONTEND_PORT%
echo.
echo 🔧 SERVIÇOS:
echo    Backend:  http://localhost:8080
echo    H2 Console: http://localhost:8080/h2-console
echo.
echo ⏹️  Para parar: Feche as janelas de terminal
echo.
pause

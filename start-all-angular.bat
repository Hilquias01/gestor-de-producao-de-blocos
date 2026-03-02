@echo off
chcp 65001 > nul
cls

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║    🧱 Gestor de Blocos - Sistema Completo (ANGULAR)║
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

REM Iniciar Frontend Angular
echo 📱 Iniciando Frontend (Angular)...
start /b cmd /c "cd gestor-blocos-frontend && npm start -- --host 0.0.0.0 --port 4200"
timeout /t 8 /nobreak

cls
echo.
echo ╔════════════════════════════════════════════════════╗
echo ║           ✅ SISTEMA INICIADO COM SUCESSO          ║
echo ╚════════════════════════════════════════════════════╝
echo.
echo 🖥️  NO COMPUTADOR:
echo    Frontend: http://localhost:4200
echo    Backend:  http://localhost:8080
echo.
echo 📱 NO CELULAR (mesma rede WiFi):
echo    Frontend: http://%IP%:4200
echo    Backend:  http://%IP%:8080
echo.
echo 🔧 SERVIÇOS:
echo    H2 Console: http://localhost:8080/h2-console
echo.
echo ⏹️  Para parar: Feche as janelas de terminal
echo.
pause

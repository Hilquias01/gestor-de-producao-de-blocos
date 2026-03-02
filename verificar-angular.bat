@echo off
echo.
echo ╔════════════════════════════════════════════════════╗
echo ║     Verificação de Estrutura do Projeto Angular    ║
echo ╚════════════════════════════════════════════════════╝
echo.

echo 📁 Estrutura de Pastas:
if exist gestor-blocos-frontend\src\app\components\dashboard echo ✅ Dashboard
if exist gestor-blocos-frontend\src\app\components\producao echo ✅ Produção
if exist gestor-blocos-frontend\src\app\components\funcionario echo ✅ Funcionário
if exist gestor-blocos-frontend\src\app\components\attendance echo ✅ Attendance
if exist gestor-blocos-frontend\src\app\components\material echo ✅ Material
if exist gestor-blocos-frontend\src\app\components\manutencao echo ✅ Manutenção
if exist gestor-blocos-frontend\src\app\components\clima echo ✅ Clima
if exist gestor-blocos-frontend\src\app\components\relatorios echo ✅ Relatórios
if exist gestor-blocos-frontend\src\app\services echo ✅ Services
echo.

echo 📄 Arquivos Principais:
if exist gestor-blocos-frontend\src\app\app.routes.ts echo ✅ app.routes.ts (Rotas configuradas)
if exist gestor-blocos-frontend\src\app\app.config.ts echo ✅ app.config.ts (Config)
if exist gestor-blocos-frontend\src\app\app.component.ts echo ✅ app.component.ts (Shell)
if exist gestor-blocos-frontend\src\app\services\api.service.ts echo ✅ api.service.ts (API)
echo.

echo 🔧 Configuração:
if exist gestor-blocos-frontend\angular.json echo ✅ angular.json
if exist gestor-blocos-frontend\tsconfig.json echo ✅ tsconfig.json
if exist gestor-blocos-frontend\package.json echo ✅ package.json
echo.

echo 📦 Dependências:
if exist gestor-blocos-frontend\node_modules echo ✅ Dependencies instaladas (node_modules)
echo.

echo 🚀 Para iniciar:
echo.
echo   Opção 1 (Recomendado):
echo   start-all-angular.bat
echo.
echo   Opção 2 (Manual):
echo   Terminal 1: cd backend ^&^& mvnw spring-boot:run
echo   Terminal 2: cd gestor-blocos-frontend ^&^& npm start
echo.
echo   Opção 3 (Frontend só):
echo   cd gestor-blocos-frontend
echo   npm start
echo.
echo   Frontend será acessível em:
echo   http://localhost:4200
echo.
pause

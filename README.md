# Gestor de Blocos - Sistema Completo

![Gestor de Blocos](https://img.shields.io/badge/Status-Production%20Ready-green) ![Version](https://img.shields.io/badge/Version-1.0-blue) ![License](https://img.shields.io/badge/License-MIT-orange)

**Sistema de gestão de produção de blocos de concreto** com backend Spring Boot 3.5.9 e frontend **Angular 21** (standalone) responsivo.

## 📋 Resumo Executivo

Um **sistema completo, pronto para produção** que gerencia operações de manufatura de blocos de concreto, permitindo rastreamento de produção, presença de funcionários, manutenção de máquinas, inventário de materiais e condições climáticas.

**Características-Chave:**
- ✅ **Frontend Angular 21**: Componentes standalone + TypeScript
- ✅ **Mobile-Ready**: Interface responsiva (celular/tablet/desktop)
- ✅ **REST API Completa**: 40+ endpoints documentados
- ✅ **Validação Automática**: Validação em nível de campo no backend
- ✅ **CRUD Completo**: Criar, ler, atualizar, deletar em todos os módulos
- ✅ **Responsivo**: Otimizado para mobile, tablet e desktop
- ✅ **Fácil Deploy**: Backend em Spring Boot + frontend build (arquivos estáticos)

## 🏗️ Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Celular)                    │
│           Angular 21 + TypeScript                         │
│               http://localhost:4200                       │
└────────────────┬────────────────────────────────────────┘
                 │ HTTP/REST
                 ↓
┌─────────────────────────────────────────────────────────┐
│                Backend (Spring Boot)                     │
│          Java 17 + Spring Boot 3.5.9                     │
│     http://localhost:8080 ou seu-servidor:8080          │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │  7 Módulos de Negócio                           │   │
│  │  ├─ Attendance (Presença)                       │   │
│  │  ├─ Producao (Produção)                         │   │
│  │  ├─ Funcionario (Funcionários)                  │   │
│  │  ├─ Clima (Condições Climáticas)               │   │
│  │  ├─ Manutencao (Manutenção)                     │   │
│  │  ├─ Material (Inventário)                       │   │
│  │  └─ Relatorios (Relatórios)                     │   │
│  └──────────────────────────────────────────────────┘   │
└────────────────┬────────────────────────────────────────┘
                 │ SQL
                 ↓
        ┌────────────────────┐
        │   H2 Database      │
        │ (In-Memory/Arquivo)│
        └────────────────────┘
```

## 📁 Estrutura do Projeto

```
gestor-blocos-backend/
├── backend/                          # Spring Boot API
│   ├── src/main/java/br/com/gestorblocos/backend/
│   │   ├── attendance/               # Module: Presença
│   │   ├── producao/                 # Module: Produção
│   │   ├── funcionario/              # Module: Funcionários
│   │   ├── clima/                    # Module: Clima
│   │   ├── manutencao/               # Module: Manutenção
│   │   ├── material/                 # Module: Material
│   │   ├── relatorios/               # Module: Relatórios
│   │   ├── exception/                # Global error handling
│   │   └── BackendApplication.java    # Main class
│   ├── src/test/java/                # Unit tests
│   ├── pom.xml                       # Maven dependencies
│   ├── application.properties        # Configuration
│   └── README.md                     # Backend docs
│
├── gestor-blocos-frontend/            # Frontend Angular 21
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/            # Páginas (dashboard + módulos)
│   │   │   └── services/api.service.ts# Cliente HTTP (REST)
│   │   └── styles.css                 # Estilos globais
│   ├── package.json                   # Scripts npm
│   └── README.md                      # Docs do frontend
│
└── README.md                         # This file
```

## 🚀 Quick Start

### Pré-requisitos

- **Java 17 JDK** (baixe em https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- **Maven 3.6+** (ou use `./mvnw` incluído)
- **Node.js 18+** (recomendado) + **npm**
- **cURL** (para testes da API)

### 1. Iniciar Backend

```bash
cd backend

# Compilar
mvnw clean install

# Executar servidor
mvnw spring-boot:run

# O servidor inicia em http://localhost:8080
# H2 Console: http://localhost:8080/h2-console
```

### 2. Iniciar Frontend (Angular)

```bash
cd gestor-blocos-frontend

npm install
npm start -- --host 0.0.0.0 --port 4200
```

Acesse em seu navegador: **http://localhost:4200**

### 3. Iniciar Tudo (Windows, recomendado)

Execute na raiz do projeto:
```bash
start-all.bat
```

## 📱 Usando no Celular

### Opção 1: Wi‑Fi (desenvolvimento)
1. Inicie com `start-all.bat` (ou `npm start -- --host 0.0.0.0 --port 4200` no frontend)
2. No celular (mesma rede), acesse: `http://<seu-ip>:4200`
3. Para o celular acessar a API, evite `localhost` no `API_URL` (ajuste em `gestor-blocos-frontend/src/app/services/api.service.ts`)

### Opção 2: Produção
1. Build do frontend:
   - `cd gestor-blocos-frontend`
   - `npm install`
   - `npm run build`
2. Publique a pasta `dist/gestor-blocos-frontend/` em um servidor web (Nginx/Apache)
3. Configure o `API_URL` para apontar para o backend em produção

## 🔌 API REST

### Base URL
- **Development**: `http://localhost:8080/api`
- **Production**: `https://seu-servidor.com/api`

### Endpoints Principais

#### 👷 Presença (Attendance)
```
GET    /api/attendances              # Listar todas
POST   /api/attendances              # Criar
GET    /api/attendances/{id}         # Obter um
PUT    /api/attendances/{id}         # Atualizar
DELETE /api/attendances/{id}         # Deletar
```

#### 🧱 Produção
```
GET    /api/producoes                # Listar todas
POST   /api/producoes                # Criar
GET    /api/producoes/{id}           # Obter um
PUT    /api/producoes/{id}           # Atualizar
DELETE /api/producoes/{id}           # Deletar
```

#### 👨‍💼 Funcionários
```
GET    /api/funcionarios             # Listar todos
POST   /api/funcionarios             # Criar
GET    /api/funcionarios/{id}        # Obter um
PUT    /api/funcionarios/{id}        # Atualizar
DELETE /api/funcionarios/{id}        # Deletar
```

#### 🌦️ Clima
```
GET    /api/climas                   # Listar todos
POST   /api/climas                   # Criar
GET    /api/climas/{id}              # Obter um
PUT    /api/climas/{id}              # Atualizar
DELETE /api/climas/{id}              # Deletar
```

#### 🛠️ Manutenção
```
GET    /api/manutencoes              # Listar todas
POST   /api/manutencoes              # Criar
GET    /api/manutencoes/{id}         # Obter uma
PUT    /api/manutencoes/{id}         # Atualizar
DELETE /api/manutencoes/{id}         # Deletar
```

#### 📦 Material
```
GET    /api/materiais                # Listar todos
POST   /api/materiais                # Criar
GET    /api/materiais/{id}           # Obter um
PUT    /api/materiais/{id}           # Atualizar
DELETE /api/materiais/{id}           # Deletar
```

#### 📈 Relatórios
```
GET    /api/relatorios/presenca      # Resumo de presença
GET    /api/relatorios/producao      # Resumo de produção
GET    /api/relatorios/periodo       # Resumo por período
```

### Exemplo de Requisição

```bash
# Criar nova presença
curl -X POST http://localhost:8080/api/attendances \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "employeeName": "João Silva",
    "checkIn": "06:00",
    "checkOut": "14:00",
    "status": "presente"
  }'

# Resposta:
{
  "id": 1,
  "date": "2024-01-15",
  "employeeName": "João Silva",
  "checkIn": "06:00",
  "checkOut": "14:00",
  "status": "presente",
  "justification": null
}
```

## 🔐 Validação e Erro Handling

### Validação de Campo

Todos os campos obrigatórios são validados no backend:

```json
{
  "timestamp": "2024-01-15T10:30:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "Erro de validação dos dados enviados",
  "fieldErrors": [
    {
      "field": "employeeName",
      "message": "Nome do funcionário é obrigatório"
    },
    {
      "field": "status",
      "message": "Status é obrigatório"
    }
  ]
}
```

### Tratamento de Erros

- **400 Bad Request**: Validação falhou
- **404 Not Found**: Recurso não encontrado
- **500 Internal Server Error**: Erro do servidor

## 💾 Banco de Dados

### Configuração
- **Tipo**: H2 (em memória por padrão)
- **Arquivo**: Pode ser alterado em `application.properties`
- **Console**: http://localhost:8080/h2-console

### Credenciais H2
```
JDBC URL: jdbc:h2:mem:gestorblocos
User: sa
Password: (deixar em branco)
```

### Esquema

O banco é criado automaticamente com as seguintes tabelas:
- `attendances` - Registros de presença
- `producoes` - Registros de produção
- `funcionarios` - Funcionários
- `climas` - Condições climáticas
- `manutencoes` - Registros de manutenção
- `materiais` - Inventário de materiais

## 🧪 Testes

### Testes da API

```bash
# Exemplo (listar funcionários)
curl http://localhost:8080/api/funcionarios

# Exemplo (listar produções)
curl http://localhost:8080/api/producoes
```

### Testes Unitários (Backend)

```bash
cd backend
mvnw test
```

## 📚 Documentação

- **Backend**: Ver [backend/README.md](backend/README.md)
- **Frontend (Angular)**: Ver [gestor-blocos-frontend/README.md](gestor-blocos-frontend/README.md)
- **Setup Angular**: Ver [ANGULAR_SETUP.md](ANGULAR_SETUP.md)
- **Checkout/Funções**: Ver [CHECKOUT_DO_SISTEMA.md](CHECKOUT_DO_SISTEMA.md)

## 🛠️ Troubleshooting

### Frontend não conecta ao backend

1. Verifique se backend está rodando: `curl http://localhost:8080/api/attendances`
2. Verifique `API_URL` em `gestor-blocos-frontend/src/app/services/api.service.ts`
3. Verifique CORS habilitado (já está no código)

### Dados não aparecem no frontend

1. Verifique console (F12) para erros JavaScript
2. Verifique aba Network (F12) para erros HTTP
3. Confirme o `API_URL` (evite `localhost` se estiver acessando pelo celular)

### Erro de validação ao criar registro

Verifique campos obrigatórios no formulário:
- Presença: date, employeeName, status
- Produção: data, quantidade, turno
- Funcionário: nome, cargo, ativo

### Porta 8080 já em uso

```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

## 🚀 Deployment

### Produção - Backend

```bash
# Build
mvnw clean package

# Deploy JAR
java -jar target/backend-0.0.1-SNAPSHOT.jar

# Ou usar Docker:
docker build -t gestor-blocos .
docker run -p 8080:8080 gestor-blocos
```

### Produção - Frontend (Angular)

```bash
cd gestor-blocos-frontend

# Build
npm ci
npm run build

# Publique a pasta:
# dist/gestor-blocos-frontend/
```

Em produção, ajuste o `API_URL` em `gestor-blocos-frontend/src/app/services/api.service.ts` para o endereço do backend.

## 📊 Módulos de Negócio

### 1️⃣ Dashboard
- Resumo diário de produção
- Estatísticas de presença
- Condições climáticas atuais
- Atalhos para ações rápidas
- Registros recentes

### 2️⃣ Presença (Attendance)
- Check-in / Check-out
- Registro de faltas
- Justificativas
- Histórico
- Filtros por nome e status

### 3️⃣ Produção
- Registro de quantidade produzida
- Turnos (manhã, tarde, noite)
- Observações
- Rastreamento de produção
- Filtros por turno

### 4️⃣ Clima
- Condições climáticas (ensolarado, nublado, chuvoso)
- Temperatura
- Observações do dia
- Histórico climático

### 5️⃣ Manutenção
- Registro de manutenções
- Máquinas/equipamentos
- Custos de manutenção
- Status (pendente, em andamento, concluída)
- Filtros por status

### 6️⃣ Material
- Inventário de materiais
- Quantidade e unidade
- Quantidade mínima
- Alertas de baixo estoque
- Tipos de material

### 7️⃣ Relatórios
- Resumo de presença por período
- Resumo de produção por período
- Filtros por data
- Estatísticas cruzadas

## 🔄 Workflow Típico

```
1. Operador checa presença
   └─> Seleciona "Presença"
   └─> Clica "Novo Registro"
   └─> Preenche formulário
   └─> Salva (POST /api/attendances)

2. Após produção, registra quantidade
   └─> Seleciona "Produção"
   └─> Clica "Novo Registro"
   └─> Preenche (quantidade, turno)
   └─> Salva (POST /api/producoes)

3. Ao final do turno, verifica clima
   └─> Seleciona "Clima"
   └─> Registra condições do dia
   └─> Salva (POST /api/climas)

4. Gerente consulta relatórios
   └─> Seleciona "Relatórios"
   └─> Define período
   └─> Visualiza resumos
```

## 💡 Features Futuras

- [ ] Autenticação (login/logout)
- [ ] Múltiplos usuários com permissões
- [ ] Gráficos e dashboards avançados
- [ ] Exportação PDF/Excel
- [ ] Integração com foto de check-in
- [ ] Notificações push
- [ ] Offline-first (sincronização)
- [ ] Dark mode
- [ ] Histórico de alterações (audit log)

## 📞 Suporte

Para problemas:
1. Verifique logs do backend: `tail -f backend.log`
2. Verifique console do navegador (F12)
3. Teste endpoints com cURL
4. Consulte [Troubleshooting](#troubleshooting)

## 📄 Licença

MIT License - veja LICENSE file para detalhes

## ✨ Créditos

- **Backend**: Spring Boot 3.5.9, Java 17, Spring Data JPA
- **Frontend**: Angular 21, TypeScript
- **Database**: H2 In-Memory Database
- **Build**: Maven + npm (Angular CLI)

---

**Versão**: 1.0.0  
**Última Atualização**: 2026-03-02  
**Status**: ✅ Production Ready

🎉 **Pronto para usar!** Abra `http://localhost:4200` no seu navegador!

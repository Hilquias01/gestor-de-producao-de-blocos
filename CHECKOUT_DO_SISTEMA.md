# Checkout do Sistema — Gestor de Produção de Blocos

Data do checkout: **2026-03-02**

## 1) O que o sistema faz (visão de negócio)

O **Gestor de Produção de Blocos** é um sistema para operar uma fábrica de blocos de concreto, cobrindo:

- **Produção diária** (quantidade produzida por data/turno, observações)
- **Presença de funcionários** (status de presença por dia, justificativas e horários)
- **Cadastro de funcionários** (cargo e status ativo/inativo)
- **Registro de clima** (condições manhã/tarde, temperatura, observações)
- **Manutenção de máquinas** (registro, custo, status, consultas)
- **Materiais/estoque** (quantidade atual, mínimo para alerta, unidade, consultas)
- **Relatórios inteligentes** (cruza presença × produção e identifica dias críticos)

## 2) Stack e arquitetura (visão técnica)

### Backend
- **Java 17** + **Spring Boot 3.5.9**
- **Spring Web (REST)** + **Spring Data JPA**
- **Bean Validation** (`@Valid`, `@NotBlank`, `@NotNull`, etc.)
- Banco **H2 in-memory** (dev) com `ddl-auto=update`
- Tratamento global de erros via `GlobalExceptionHandler`

Estrutura por módulo (padrão repetido):
`Entity → Repository → Service → Controller`

### Frontend
- **Angular 21** (standalone components) + TypeScript
- Rotas por módulo (dashboard + 7 páginas principais)
- Serviço central `ApiService` para chamadas HTTP

## 3) Módulos (funções do sistema)

### 3.1 Presença (`Attendance`)
Objetivo: registrar a presença diária de cada colaborador.

**Campos principais (backend):**
- `date` (LocalDate)
- `employeeName` (string)
- `status` (presente/falta/atestado/ferias…)
- `checkIn`, `checkOut` (string HH:mm)
- `justification` (string)

### 3.2 Produção (`Producao`)
Objetivo: registrar o volume produzido por data e turno.

**Campos principais:**
- `data` (LocalDate)
- `quantidade` (int)
- `turno` (string)
- `observacoes` (string)

### 3.3 Funcionários (`Funcionario`)
Objetivo: manter cadastro e status operacional (ativo/inativo).

**Campos principais:**
- `nome` (string)
- `cargo` (string)
- `ativo` (boolean)

### 3.4 Clima (`Clima`)
Objetivo: registrar condições climáticas para correlacionar com operação/produção.

**Campos principais:**
- `data` (LocalDate)
- `condicaoManha`, `condicaoTarde` (string)
- `temperatura` (double, opcional)
- `observacoes` (string, opcional)

### 3.5 Manutenção (`Manutencao`)
Objetivo: registrar histórico e custo de manutenção de máquinas.

**Campos principais:**
- `data` (LocalDate)
- `maquina` (string)
- `descricao` (string)
- `valor` (double)
- `status` (string)

### 3.6 Materiais (`Material`)
Objetivo: controlar estoque atual + nível mínimo (alerta).

**Campos principais:**
- `tipo` (string)
- `quantidade` (double)
- `unidade` (string)
- `minimo` (double)

### 3.7 Relatórios (`Relatorios`)
Objetivo: análises cruzando módulos (principalmente **Presença** e **Produção**):
- Total de produção por período/turno
- Resumo de presença (presentes/faltas/atestados/férias)
- Produtividade média (produção ÷ presentes)
- Dias com baixa presença, baixa produção e problemas combinados
- Resumo por funcionário no período

## 4) API (endpoints principais)

Base: `http://localhost:8080/api`

### 4.1 Presença
- `GET /attendances`
- `POST /attendances`
- `GET /attendances/{id}`
- `PUT /attendances/{id}`
- `DELETE /attendances/{id}`
- `GET /attendances/buscar/nome?nome=...`
- `GET /attendances/buscar/status?status=...`
- `GET /attendances/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /attendances/buscar/nome-periodo?nome=...&inicio=...&fim=...`

### 4.2 Produção
- `GET /producoes`
- `POST /producoes`
- `GET /producoes/{id}`
- `PUT /producoes/{id}`
- `DELETE /producoes/{id}`
- `GET /producoes/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /producoes/buscar/turno?turno=...`

### 4.3 Funcionários
- `GET /funcionarios`
- `POST /funcionarios`
- `GET /funcionarios/{id}`
- `PUT /funcionarios/{id}`
- `DELETE /funcionarios/{id}`
- `PUT /funcionarios/{id}/desativar`
- `GET /funcionarios/buscar/nome?nome=...`
- `GET /funcionarios/buscar/cargo?cargo=...`
- `GET /funcionarios/filtro/ativos`
- `GET /funcionarios/filtro/inativos`

### 4.4 Materiais
- `GET /materiais`
- `POST /materiais`
- `GET /materiais/{id}`
- `PUT /materiais/{id}`
- `DELETE /materiais/{id}`
- `GET /materiais/buscar/tipo?tipo=...`
- `GET /materiais/alerta/minimo`

### 4.5 Manutenção
- `GET /manutencoes`
- `POST /manutencoes`
- `GET /manutencoes/{id}`
- `PUT /manutencoes/{id}`
- `DELETE /manutencoes/{id}`
- `GET /manutencoes/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /manutencoes/buscar/maquina?maquina=...`
- `GET /manutencoes/buscar/status?status=...`
- `GET /manutencoes/custo/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`

### 4.6 Clima
- `GET /climas`
- `POST /climas`
- `GET /climas/{id}`
- `PUT /climas/{id}`
- `DELETE /climas/{id}`
- `GET /climas/buscar/data?data=YYYY-MM-DD`
- `GET /climas/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /climas/buscar/condicao?condicao=...`

### 4.7 Relatórios
- `GET /relatorios/presenca?inicio=...&fim=...`
- `GET /relatorios/producao/total?inicio=...&fim=...`
- `GET /relatorios/producao/turno?inicio=...&fim=...&turno=...`
- `GET /relatorios/analise/produtividade?inicio=...&fim=...`
- `GET /relatorios/analise/dias-baixa-presenca?inicio=...&fim=...&percentual=0.3`
- `GET /relatorios/analise/dias-baixa-producao?inicio=...&fim=...&quantidade=50`
- `GET /relatorios/analise/problemas-combinados?inicio=...&fim=...&percentualFaltas=0.3&producaoMin=50`
- `GET /relatorios/funcionario?nome=...&inicio=...&fim=...`

## 5) O que dá para melhorar (e o que “deveríamos” melhorar)

### 5.1 Prioridade alta (recomendado antes de produção real)
- **Autenticação e autorização** (login + perfis/roles); hoje a API está aberta.
- **Banco persistente** (Postgres/MySQL) + **migrações** (Flyway/Liquibase); H2 in-memory perde dados ao reiniciar.
- **CORS restrito por ambiente** (ex.: permitir somente `http://localhost:4200` em dev e o domínio em prod).
- **Padronização de valores de domínio** (ex.: status de presença/manutenção) com **enum** ou validação por lista.
- **Relacionamentos de dados**: `Attendance.employeeName` deveria virar referência (`funcionarioId`) para evitar duplicidade/erro de digitação.
- **Observabilidade**: logs estruturados, healthcheck (Actuator), métricas básicas.

### 5.2 Prioridade média (qualidade e escala)
- **DTOs + mapeamento** (não expor entidades JPA diretamente).
- **Paginação e filtros** em listagens (`GET /...` pode crescer muito).
- **Testes**: pelo menos integração de controllers e regras dos relatórios.
- **OpenAPI/Swagger** para documentação viva dos endpoints.
- **Perfis** (`application-dev.properties`, `application-prod.properties`) e variáveis de ambiente.

### 5.3 Funcionalidades de negócio que agregam valor
- **Receitas/consumo de materiais por tipo de bloco** e cálculo de custo por unidade.
- **Ordens de produção** + metas diárias/semanais e acompanhamento por turno.
- **Agenda de manutenção preventiva** + alertas (por data/horímetro).
- **Relatórios exportáveis** (CSV/PDF) com filtros avançados.
- **Dashboards** (gráficos) e KPIs (OEE simplificado, absenteísmo, desperdício).

## 6) Estado atual do Git (importante)

- Existe repositório Git local na raiz (`branch main`).
- O diretório `backend/` está estruturado como **submodule**, e recomenda-se manter um `.gitmodules` corretamente configurado para clones funcionarem.


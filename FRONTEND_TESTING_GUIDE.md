# ✅ Guia de Testes (Frontend Angular)

Data: **2026-03-02**

Este guia é um roteiro manual para validar a UI Angular e a integração com a API.

## 1) Subir o sistema

### Opção rápida (Windows)
Na raiz do projeto, execute:
```bash
start-all.bat
```

### Opção manual
**Terminal 1 (Backend):**
```bash
cd backend
mvnw spring-boot:run -DskipTests
```

**Terminal 2 (Frontend Angular):**
```bash
cd gestor-blocos-frontend
npm install
npm start -- --host 0.0.0.0 --port 4200
```

Acesse:
- Frontend: `http://localhost:4200`
- Backend: `http://localhost:8080/api`
- H2 Console: `http://localhost:8080/h2-console` (JDBC: `jdbc:h2:mem:gestorblocos`, user: `sa`)

## 2) Checklist por módulo (CRUD)

Para cada módulo abaixo, validar:
- [ ] Listagem carrega sem erro
- [ ] Criar novo registro
- [ ] Editar registro existente
- [ ] Deletar registro
- [ ] Erros de validação aparecem (campos obrigatórios)

### Produção
- Campos: `data`, `quantidade`, `turno`, `observacoes`

### Funcionários
- Campos: `nome`, `cargo`, `ativo`

### Presença
- Campos: `employeeName`, `date`, `status` (opcional: `checkIn`, `checkOut`, `justification`)

### Materiais
- Campos: `tipo`, `quantidade`, `unidade`, `minimo`
- Validar badge: **OK** vs **Abaixo do mínimo**

### Manutenção
- Campos: `maquina`, `descricao`, `data`, `valor`, `status`

### Clima
- Campos: `data`, `condicaoManha`, `condicaoTarde`, `temperatura`

## 3) Checklist de relatórios

Abra a página **Relatórios** e validar:
- [ ] Relatório **Presença (resumo)** retorna JSON com totais
- [ ] **Produção (total)** retorna um número
- [ ] **Produção (por turno)** retorna um número
- [ ] **Produtividade** retorna JSON com `produtividadeMedia`
- [ ] **Dias com baixa presença/produção** retorna lista de datas
- [ ] **Funcionário (resumo)** retorna JSON (percentual de presença)

## 4) Debug rápido

No navegador:
- Abra o DevTools (F12)
- Aba **Network**: conferir chamadas para `http://localhost:8080/api/...`
- Aba **Console**: conferir erros de CORS/404/400

## 5) Teste no celular (opcional)

1. Inicie com `start-all.bat` (ou `npm start -- --host 0.0.0.0`)
2. Acesse no celular: `http://<IP_DO_PC>:4200`
3. Ajuste `API_URL` em `gestor-blocos-frontend/src/app/services/api.service.ts` para `http://<IP_DO_PC>:8080/api`


# ✅ Teste Rápido do Projeto Angular

## 🚀 Passo a Passo para Começar

### 1. Abra 2 Terminais

**Terminal 1 (Backend):**
```bash
cd c:\Users\Pc\Documents\gestor-blocos-backend\backend
mvnw spring-boot:run
```

Você verá:
```
Started in X seconds
* Backend rodando em http://localhost:8080
* H2 Console em http://localhost:8080/h2-console
```

**Terminal 2 (Frontend Angular):**
```bash
cd c:\Users\Pc\Documents\gestor-blocos-backend\gestor-blocos-frontend
npm start
```

Você verá:
```
✔ Compiled successfully.
localhost:4200 - 1.2 MB / 450 KB
Application bundle generation complete.
```

### 2. Acesse no Navegador

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080/api
- **H2 Console**: http://localhost:8080/h2-console (user: sa, password: vazio)

### 3. Teste a Funcionalidade

#### ✅ Clique em "Produção"
```
Você verá:
1. Tabela vazia (primeira execução)
2. Botão "+ Nova Produção"
3. Clique no botão → Abre modal
4. Preencha:
   - Data: 2026-01-13
   - Quantidade: 100
   - Turno: manhã
   - Observações: (opcional)
5. Clique em "Salvar"
6. Veja a linha aparecer na tabela!
7. Clique em "Editar" para modificar
8. Clique em "Deletar" para remover
```

#### ✅ Clique em "Funcionários"
```
Mesmo fluxo de CRUD:
1. Novo
2. Preencha: Nome, Cargo, Ativo (Sim/Não)
3. Salvar
4. Editar/Deletar
```

#### ✅ Clique em "Presença"
```
1. Registre presença
2. Veja cores mudam por status (presente=verde, falta=vermelho, etc)
```

#### ✅ Clique em "Materiais"
```
1. Cadastre um material
2. Preencha: Tipo, Quantidade, Unidade e Mínimo (alerta)
3. O status mostra "OK" ou "Abaixo do mínimo"
```

#### ✅ Clique em "Relatórios"
```
1. Selecione um tipo de relatório
2. Ajuste período (início/fim)
3. Clique em "Gerar relatório"
```

#### ✅ Teste "Dashboard"
```
1. Volte para Dashboard
2. Verá estatísticas em tempo real:
   - Total de Produções
   - Total de Funcionários
   - Total de Materiais
   - Total de Manutenções
```

### 4. Console Developer

**F12 → Network Tab:**
```
Veja as requisições HTTP:
GET http://localhost:8080/api/producoes
POST http://localhost:8080/api/producoes
PUT http://localhost:8080/api/producoes/1
DELETE http://localhost:8080/api/producoes/1
```

**F12 → Console Tab:**
```
Sem erros = Sucesso! ✅
Erros de CORS = Verifique @CrossOrigin no backend
```

### 5. H2 Database Console

Abra: http://localhost:8080/h2-console

```
Login:
- URL: jdbc:h2:mem:gestorblocos
- User: sa
- Password: (deixe em branco)

Clique em Connect

Execute queries:
SELECT * FROM producoes;
SELECT * FROM funcionarios;
SELECT * FROM attendances;
```

## 🎯 Checklist de Validação

- [ ] Frontend carrega em http://localhost:4200
- [ ] Navbar aparece com todos os links
- [ ] Dashboard mostra estatísticas
- [ ] Consegue criar nova produção
- [ ] Tabela atualiza com novo item
- [ ] Consegue editar produção
- [ ] Consegue deletar produção
- [ ] Mesmos testes funcionam em Funcionários, Presença, etc
- [ ] Network tab mostra requisições para http://localhost:8080/api
- [ ] H2 Console mostra dados no banco

## 🐛 Troubleshooting

### ❌ "Cannot GET /app/components..."
**Causa**: Frontend não compilou corretamente
**Solução**: `npm run build` e depois `npm start`

### ❌ "Failed to connect to localhost:8080"
**Causa**: Backend não está rodando
**Solução**: Verifique Terminal 1 e execute `mvnw spring-boot:run`

### ❌ "CORS error" no console
**Causa**: Backend sem @CrossOrigin
**Solução**: Verifique todos os @RestController têm `@CrossOrigin(origins = "*")`

### ❌ "404 Not Found" nas requisições
**Causa**: URL da API está errada
**Solução**: Verifique `api.service.ts` → `API_URL = 'http://localhost:8080/api'`

### ❌ "npm ERR! code ERESOLVE"
**Causa**: Conflito de dependências
**Solução**: `npm install --legacy-peer-deps`

### ❌ Porta 4200 já em uso
**Solução**: `ng serve --port 5000` ou encerre o processo

## 🎨 Testar Responsivo

1. F12 → Device Toggle (Ctrl+Shift+M)
2. Escolha iPhone/iPad/Android
3. Navegue pelos componentes
4. Navbar deve ficar vertical em mobile

## 📊 Monitorar Performance

F12 → Application Tab:
```
Network:
- Size of app bundle: ~500KB
- Time to interactive: < 3s

Console:
- Sem erro de JavaScript
- Sem warning vermelho
```

## ✨ Próximas Funcionalidades para Testar (Quando Implementadas)

```
- [ ] Busca/filtro em tabelas
- [ ] Paginação
- [ ] Ordenação de colunas
- [ ] Exportar PDF/CSV
- [ ] Gráficos no Dashboard
- [ ] Autenticação
- [ ] Dark mode
```

## 🎓 Arquitetura Testada

```
User Action (Click)
    ↓
Component Handler (TypeScript)
    ↓
ApiService.createProducao(data)
    ↓
HttpClient.post('http://localhost:8080/api/producoes', data)
    ↓
Backend Spring Boot
    ↓
H2 Database
    ↓
JSON Response
    ↓
Component.subscribe({ next: (data) => { } })
    ↓
UI atualiza com novo item ✅
```

## 📝 Logs Esperados

**Console (F12):**
```
✓ GET /api/producoes 200 OK
✓ POST /api/producoes 200 OK
✓ PUT /api/producoes/1 200 OK
✓ DELETE /api/producoes/1 204 No Content
```

**Terminal Frontend:**
```
✔ Compiled successfully.
```

**Terminal Backend:**
```
Starting DemoApplication
Tomcat started on port(s): 8080
```

## 🎉 Sucesso!

Se você conseguiu:
1. Ver a UI carregando em http://localhost:4200
2. Criar uma produção
3. Ver ela na tabela
4. Editar a produção
5. Deletar a produção

## ✅ PARABÉNS! Seu projeto Angular está funcionando!

---

Qualquer dúvida, verifique:
- `ANGULAR_SETUP.md` - Documentação completa
- `MIGRACAO_ANGULAR_RESUMO.md` - Resumo da migração
- Terminal de erros para mensagens específicas

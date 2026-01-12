# Frontend - Gestor de Blocos

📱 **Interface mobile-first em HTML/CSS/JavaScript puro** para gerenciar produção de blocos de concreto.

## ✨ Características

- **Zero Dependências**: HTML5, CSS3, JavaScript vanilla (sem frameworks)
- **Mobile-First**: Responsivo e otimizado para celulares
- **Sem Build**: Abra diretamente no navegador (arquivo local ou servidor web)
- **CRUD Completo**: Criar, ler, atualizar e deletar em todos os módulos
- **API Integration**: Conecta ao backend Spring Boot em localhost:8080
- **Componentes Inteligentes**: Dashboard, Presença, Produção, Clima, Manutenção, Material, Relatórios

## 📂 Estrutura

```
frontend/
├── index.html                 # Página principal com layout HTML
├── css/
│   ├── styles.css            # Estilos globais (453 linhas)
│   ├── responsive.css        # Breakpoints responsivos (146 linhas)
│   └── components.css        # Componentes UI (434 linhas)
├── js/
│   ├── config.js             # Configurações (API URL, timeouts, cores)
│   ├── api.js                # Cliente HTTP para REST (252 linhas)
│   ├── app.js                # App shell e navegação (179 linhas)
│   ├── utils/
│   │   ├── date.js           # Utilitários de data (73 linhas)
│   │   ├── format.js         # Formatação (moeda, número, %) (66 linhas)
│   │   └── validation.js     # Validadores (email, data, etc) (92 linhas)
│   └── components/
│       ├── dashboard.js      # Dashboard com resumos (168 linhas)
│       ├── attendance.js     # Módulo de Presença (206 linhas)
│       ├── producao.js       # Módulo de Produção (171 linhas)
│       └── clima.js          # Clima, Manutenção, Material, Relatórios (390 linhas)
└── README.md                 # Este arquivo
```

## 🚀 Como Usar

### 1. Abrir no Navegador

**Desktop (localhost)**:
```bash
# Navegue até:
file:///C:/Users/Pc/Documents/gestor-blocos-backend/frontend/index.html
```

**Celular (com servidor local)**:
```bash
# Terminal na pasta frontend:
python3 -m http.server 3000

# Ou com Node.js:
npx http-server -p 3000

# Acesse de outro dispositivo:
http://[seu-ip]:3000
```

### 2. Configurar Backend

Edite `js/config.js` para apontar para seu backend:

```javascript
const CONFIG = {
    API_URL: 'http://localhost:8080',  // Alterar conforme necessário
    TIMEOUT: 5000,
    // ...
};
```

### 3. Começar a Usar

1. Certifique-se que o backend Spring Boot está rodando em `localhost:8080`
2. Abra `index.html` no navegador
3. Navegue pelos módulos usando os botões no topo
4. Crie registros, edite e delete conforme necessário

## 📱 Módulos

### 📊 Dashboard
- Resumo diário de produção
- Estatísticas de presença
- Condições climáticas
- Atalhos rápidos para ações comuns

### 👷 Presença
- Registrar check-in/check-out
- Justificar faltas
- Visualizar histórico
- Filtrar por funcionário ou status

### 🧱 Produção
- Registrar blocos produzidos
- Informar turno (manhã, tarde, noite)
- Adicionar observações
- Filtrar por turno

### 🌦️ Clima
- Registrar condições climáticas
- Reportar temperatura
- Observações do dia

### 🛠️ Manutenção
- Registrar manutenções de equipamentos
- Rastrear custos
- Acompanhar status (pendente, em andamento, concluída)

### 📦 Material
- Gerenciar inventário
- Alertas de baixo estoque
- Controle de quantidade mínima

### 📈 Relatórios
- Resumos por período
- Estatísticas cruzadas
- Filtros por data

## 🎨 Design System

### Cores
- **Primária**: Azul `#3b82f6`
- **Sucesso**: Verde `#10b981`
- **Aviso**: Amarelo `#f59e0b`
- **Erro**: Vermelho `#ef4444`

### Espaçamento
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px

### Breakpoints
- **Mobile**: 0-480px
- **Tablet**: 480-768px
- **Desktop**: 768-1024px
- **HD**: 1024px+

## 🔧 Desenvolvimento

### Adicionar Novo Campo a um Módulo

1. **Editar formulário** em `js/components/<modulo>.js`:
```javascript
openForm(id = null) {
    app.openModal('Título', `
        <form id="form-id" class="form">
            <div class="form-group">
                <label>Novo Campo *</label>
                <input type="text" name="novo_campo" required>
            </div>
            <!-- ... -->
        </form>
    `);
}
```

2. **Atualizar renderização**:
```javascript
renderList(items, parent) {
    // Adicionar ${item.novo_campo} no template
}
```

### Adicionar Novo Módulo

1. Criar arquivo `js/components/novo.js`:
```javascript
const NovoComponent = {
    async render() { /* carrega dados */ },
    renderList(items, parent) { /* mostra lista */ },
    openForm(id) { /* abre modal */ },
    async edit(id) { /* atualiza */ },
    async delete(id) { /* deleta */ }
};
```

2. Adicionar ao HTML (`index.html`):
```html
<div id="novo-page" class="page">
    <div id="novo-container"></div>
</div>
```

3. Adicionar rota em `js/app.js`:
```javascript
case 'novo':
    await NovoComponent.render();
    break;
```

4. Adicionar botão de navegação em `index.html`:
```html
<button class="nav-btn" data-page="novo">
    <span class="icon">🎯</span>
    <span class="label">Novo</span>
</button>
```

## 🐛 Troubleshooting

**"Falha ao conectar ao backend"**
- Verifique se Spring Boot está rodando em localhost:8080
- Confira `API_URL` em `config.js`
- Verifique CORS no backend

**"Elementos não aparecem"**
- Limpe cache do navegador (Ctrl+Shift+Del)
- Verifique console (F12) para erros

**"Formulário não salva"**
- Verifique validação em `utils/validation.js`
- Verifique resposta da API no console

## 📚 Referências

- **API Backend**: [README Backend](../backend/README.md)
- **MDN HTML**: https://developer.mozilla.org/pt-BR/docs/Web/HTML
- **MDN CSS**: https://developer.mozilla.org/pt-BR/docs/Web/CSS
- **MDN JavaScript**: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript
- **Fetch API**: https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API

## ✅ Checklist de Produção

- [ ] Verificar `API_URL` em `config.js` aponta para servidor correto
- [ ] Testar todos os módulos (CRUD completo)
- [ ] Verificar erros de validação do backend
- [ ] Testar em pelo menos 2 dispositivos móveis
- [ ] Configurar CORS no backend se necessário
- [ ] Fazer backup dos dados antes de usar em produção
- [ ] Treinar operadores no uso do sistema

## 📞 Suporte

Para problemas, verifique:
1. Console do navegador (F12)
2. Logs do backend (localhost:8080/h2-console)
3. Configurações de rede (firewall, proxy)
4. Versão do navegador (suporta ES6+)

---

**Última atualização**: 2024  
**Versão**: 1.0  
**Status**: Production Ready ✅

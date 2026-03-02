# 🧱 Gestor de Blocos - Frontend Angular

## 📋 Visão Geral

Frontend em **Angular 21** com arquitetura moderna de componentes standalone, substituindo a versão anterior em vanilla JavaScript. Sistema completo de gestão de produção de blocos de concreto com interface responsiva.

## 🏗️ Arquitetura

### Estrutura de Pastas

```
gestor-blocos-frontend/
├── src/
│   ├── app/
│   │   ├── components/              # Componentes de página
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.component.html
│   │   │   │   └── dashboard.component.css
│   │   │   ├── producao/
│   │   │   ├── funcionario/
│   │   │   ├── attendance/
│   │   │   ├── material/
│   │   │   ├── manutencao/
│   │   │   ├── clima/
│   │   │   └── relatorios/
│   │   ├── services/
│   │   │   └── api.service.ts       # Cliente HTTP centralizado
│   │   ├── app.component.ts         # Shell principal (nav + router)
│   │   ├── app.routes.ts            # Definição de rotas
│   │   ├── app.config.ts            # Providers e config
│   │   └── styles-shared.css        # Estilos compartilhados
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── angular.json
├── tsconfig.json
├── package.json
└── README.md
```

## 🚀 Quick Start

### 1. Instalação
```bash
cd gestor-blocos-frontend
npm install --legacy-peer-deps
```

### 2. Desenvolvimento
```bash
npm start
# Abre http://localhost:4200 automaticamente
```

### 3. Build Produção
```bash
npm run build
# Saída em ./dist/gestor-blocos-frontend/
```

### 4. Rodar Backend + Frontend
Na raiz do repositório:
```bash
start-all-angular.bat   # Windows
# ou manualmente:
# Terminal 1: cd backend && mvnw spring-boot:run
# Terminal 2: cd gestor-blocos-frontend && npm start
```

## 📱 Componentes

### Standalone Components

Todos os componentes usam a arquitetura **standalone** (Angular 14+):

```typescript
@Component({
  selector: 'app-producao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producao.component.html',
  styleUrls: ['./producao.component.css']
})
export class ProducaoComponent { }
```

### Padrão de Componente de Página

Cada página segue o padrão:

1. **TypeScript**: Lógica, API calls, gerenciamento de estado
2. **HTML**: Template com data binding e event listeners
3. **CSS**: Estilos específicos (reutiliza estilos compartilhados)

**Exemplo - Producao:**
```typescript
export class ProducaoComponent implements OnInit {
  producoes: any[] = [];
  loading = false;
  showForm = false;
  formData: any = {};

  constructor(private apiService: ApiService) {}

  ngOnInit() { this.loadProducoes(); }
  
  loadProducoes() {
    this.apiService.getProducoes().subscribe({
      next: (data) => this.producoes = data,
      error: (err) => this.error = 'Erro ao carregar'
    });
  }

  saveProducao() {
    const op = this.editingId 
      ? this.apiService.updateProducao(this.editingId, this.formData)
      : this.apiService.createProducao(this.formData);
    op.subscribe(() => this.loadProducoes());
  }

  deleteProducao(id: number) {
    if (confirm('Tem certeza?')) {
      this.apiService.deleteProducao(id).subscribe(() => this.loadProducoes());
    }
  }
}
```

## 🔀 Rotas (app.routes.ts)

```typescript
export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, data: { title: 'Dashboard' } },
  { path: 'producao', component: ProducaoComponent, data: { title: 'Produção' } },
  { path: 'funcionario', component: FuncionarioComponent, data: { title: 'Funcionários' } },
  { path: 'attendance', component: AttendanceComponent, data: { title: 'Presença' } },
  { path: 'material', component: MaterialComponent, data: { title: 'Material' } },
  { path: 'manutencao', component: ManutencaoComponent, data: { title: 'Manutenção' } },
  { path: 'clima', component: ClimaComponent, data: { title: 'Clima' } },
  { path: 'relatorios', component: RelatoriosComponent, data: { title: 'Relatórios' } },
  { path: '**', redirectTo: '/dashboard' }
];
```

## 🌐 Serviço de API (api.service.ts)

Centraliza todas as requisições HTTP:

```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Produção
  getProducoes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/producoes`);
  }

  createProducao(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/producoes`, data);
  }

  updateProducao(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/producoes/${id}`, data);
  }

  deleteProducao(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/producoes/${id}`);
  }

  // ... Métodos similares para outros módulos
}
```

## 🎨 Estilos

### Estrutura CSS

- **styles.css**: Reset global e base
- **styles-shared.css**: Classes reutilizáveis (.btn, .table, .modal, .form-group)
- **{componente}.component.css**: Estilos específicos

### Classes Globais

```css
/* Botões */
.btn, .btn-primary, .btn-secondary, .btn-info, .btn-danger, .btn-sm

/* Tabelas */
.table, .table-responsive

/* Modais */
.modal-overlay, .modal, .modal-header, .modal-body, .modal-footer

/* Formulários */
.form-group, .form-control

/* Alertas */
.alert, .alert-error

/* Loading */
.loading
```

## 🔄 Fluxo de Dados

```
Componente → Router → API Service → HttpClient → Backend
                                        ↓
Componente ← Observable (subscribe) ← JSON Response
```

**Exemplo:**
```typescript
// 1. Componente dispara ação
saveProducao() {
  // 2. API Service faz requisição
  this.apiService.createProducao(this.formData)
    // 3. Subscribe ao Observable
    .subscribe({
      next: (response) => {
        // 4. Sucesso: atualiza lista
        this.loadProducoes();
        this.closeForm();
      },
      error: (err) => {
        // 5. Erro: exibe mensagem
        this.error = 'Erro ao salvar';
      }
    });
}
```

## 🛠️ Configuração

### Alterar URL da API

Em `src/app/services/api.service.ts`:

```typescript
const CONFIG = {
  API_URL: 'http://localhost:8080/api',  // ← Altere aqui
  TIMEOUT: 30000,
  // ...
};
```

### Ambiente

Para ambientes (dev, prod), crie:

```typescript
// environment.ts
export const environment = {
  apiUrl: 'http://localhost:8080/api'
};

// environment.prod.ts
export const environment = {
  apiUrl: 'https://api.producao.com'
};
```

E use no service:

```typescript
import { environment } from '../../environments/environment';

export class ApiService {
  private apiUrl = environment.apiUrl;
}
```

## 📦 Dependências Principais

- **Angular 21**: Framework
- **RxJS**: Programação reativa (Observables)
- **TypeScript 5.6**: Linguagem
- **Bootstrap 5** (opcional): Para adicionar depois se necessário

## 🧪 Testes

```bash
# Rodar testes unitários
npm test

# Cobertura de testes
npm test -- --code-coverage
```

## 📱 Responsivo

A aplicação é **mobile-first**:

```css
/* Mobile (padrão) */
.nav-links { flex-direction: column; }

/* Desktop */
@media (min-width: 768px) {
  .nav-links { flex-direction: row; }
}
```

## 🚢 Deploy

### Build Otimizado
```bash
npm run build
# Cria ./dist/gestor-blocos-frontend/ (~500KB gzipado)
```

### Servir Estaticamente
```bash
# Python
python -m http.server 4200

# Node
npx http-server dist/gestor-blocos-frontend/ -p 4200

# Nginx
server {
  listen 4200;
  root /path/to/dist/gestor-blocos-frontend/;
  try_files $uri $uri/ /index.html;
}
```

## ⚡ Performance

- **Lazy Loading**: Rotas podem ser carregadas sob demanda (configurável em app.routes.ts)
- **OnPush Change Detection**: (opcional) Para otimizar rendering
- **Tree Shaking**: Build automático remove código não utilizado
- **Bundle Analysis**: `npm run build -- --stats-json && webpack-bundle-analyzer dist/stats.json`

## 🐛 Troubleshooting

### CORS Error
Se receber erro de CORS ao chamar API:

```typescript
// Backend (Java Spring)
@CrossOrigin(origins = "http://localhost:4200")
// ou dev: @CrossOrigin(origins = "*")
```

### Porta 4200 em Uso
```bash
# Usar porta diferente
ng serve --port 5000
```

### Module não encontrado
```bash
# Limpar cache do Node
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## 📚 Recursos

- [Angular Docs](https://angular.io/docs)
- [RxJS Docs](https://rxjs.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

## 🔐 Segurança (Próximos Passos)

- [ ] Adicionar autenticação JWT
- [ ] HTTPS em produção
- [ ] Validação de CSRF
- [ ] Content Security Policy (CSP)
- [ ] Rate limiting no backend

## 📝 Notas

- Todos os componentes são **standalone** (sem NgModule)
- Usando **standalone API** do Angular (14+)
- Bootstrap automático em `main.ts` com `bootstrapApplication()`
- Configuração centralizada em `app.config.ts`

---

**Versão**: 1.0.0  
**Angular**: 21.0.0  
**TypeScript**: 5.6.2  
**Última atualização**: 13 de janeiro de 2026

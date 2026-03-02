# Gestor de Blocos Frontend - Angular

## Estrutura do Projeto

```
gestor-blocos-frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── dashboard/          # Página inicial com estatísticas
│   │   │   ├── producao/           # Gestão de produção
│   │   │   ├── funcionario/        # Gestão de funcionários
│   │   │   ├── attendance/         # Registro de presença
│   │   │   ├── material/           # Gestão de materiais
│   │   │   ├── manutencao/         # Gestão de manutenção
│   │   │   ├── clima/              # Registro de clima
│   │   │   └── relatorios/         # Relatórios
│   │   ├── services/
│   │   │   └── api.service.ts      # Cliente HTTP para APIs
│   │   ├── app.component.ts        # Componente raiz
│   │   ├── app.routes.ts           # Rotas da aplicação
│   │   └── app.config.ts           # Configuração da app
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── tsconfig.json
└── package.json
```

## Rodando a Aplicação

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm start
# Abre em http://localhost:4200
```

### Build para Produção
```bash
npm run build
# Arquivos em ./dist/
```

## Estrutura dos Componentes

Cada componente tem a seguinte estrutura:

```
componente/
├── componente.component.ts    # Lógica do componente
├── componente.component.html  # Template
└── componente.component.css   # Estilos
```

## Serviço de API

O arquivo `ApiService` centraliza todas as requisições HTTP:

```typescript
// Exemplo de uso em um componente
constructor(private apiService: ApiService) {}

ngOnInit() {
  this.apiService.getProducoes().subscribe(data => {
    this.producoes = data;
  });
}
```

## Rotas

As rotas estão definidas em `app.routes.ts`:

- `/dashboard` - Dashboard inicial
- `/producao` - Produção
- `/funcionario` - Funcionários
- `/attendance` - Presença
- `/material` - Material
- `/manutencao` - Manutenção
- `/clima` - Clima
- `/relatorios` - Relatórios

## Componentes Standalone

Todos os componentes usam a nova arquitetura standalone do Angular 14+, sem necessidade de módulos.

## Configuração da API

O URL da API é definido em `services/api.service.ts`:

```typescript
const CONFIG = {
  API_URL: 'http://localhost:8080/api',
  TIMEOUT: 30000,
  // ... outras configs
};
```

Altere `API_URL` conforme necessário para sua ambiente.

# Copilot Instructions - Gestor de Blocos

**Sistema de gestão de produção de blocos de concreto** com backend Spring Boot 3.5.9 (Java 17) e frontend **Angular 21**.

## 🎯 Quick Context

- **Backend**: Spring Boot REST API (7 modules: attendance, producao, funcionario, material, manutencao, clima, relatorios)
- **Frontend**: Angular 21 (standalone components)
- **Database**: H2 in-memory (development)
- **Build**: Maven (backend), npm/Angular CLI (frontend)
- **Java Version**: Java 17
- **Frontend Dev Server**: Angular `ng serve`
- **Key Pattern**: Strict module architecture (Entity → Repository → Service → Controller)

---

## 🏗️ Backend Architecture

### Module Pattern (Strict)
Every business domain (`attendance`, `producao`, `funcionario`, `material`, `manutencao`, `clima`, `relatorios`) follows **exactly 4 files**:

```
br.com.gestorblocos.backend.<module>/
├── <Entity>.java              # @Entity + @Table + JPA annotations
├── <Entity>Repository.java    # extends JpaRepository<Entity, Long>
├── <Entity>Service.java       # @Service + business logic + constructor injection
└── <Entity>Controller.java    # @RestController + @RequestMapping("/api/<plural>")
```

**Example: Producao module**
- `Producao.java` - JPA entity with fields: `id`, `data`, `quantidade`, `turno`, `observacoes`
- `ProducaoRepository.java` - Custom queries: `findByDataBetween()`, `findByTurno()`
- `ProducaoService.java` - CRUD operations, business calculations
- `ProducaoController.java` - REST endpoints at `/api/producoes/*`

### Critical Design Rules

1. **Constructor Injection (Always)**
   ```java
   public ProducaoController(ProducaoService service) {
       this.service = service;  // Never use @Autowired
   }
   ```

2. **Jakarta Persistence (Java 17+)**
   ```java
   import jakarta.persistence.*; // NOT javax.persistence
   @Entity
   @Table(name = "producoes")
   public class Producao {
       @Id
       @GeneratedValue(strategy = GenerationType.IDENTITY)
       private Long id;
       // Required: empty constructor
       public Producao() {}
   }
   ```

3. **Service Layer Isolation**
   - Controllers call services, never repositories directly
   - Services handle repository queries + business rules
   - Services throw `RuntimeException` for "not found" → GlobalExceptionHandler catches it → 404 JSON response

4. **REST Conventions**
   - Paths: `/api/<plural-resource>` (e.g., `/api/producoes`, `/api/funcionarios`)
   - All controllers: `@CrossOrigin(origins = "*")` (development convenience; restrict in production)
   - Standard HTTP: GET (200), POST (200), PUT (200), DELETE (204), error (400/404/500)

5. **Repository Query Naming**
   - Spring Data convention: `findByFieldName`, `findByFieldBetween`
   - Common patterns: `findByDataBetween()` for date ranges, `findByContainingIgnoreCase()` for search

### Data Persistence

- **H2 Console**: `http://localhost:8080/h2-console` (jdbc:h2:mem:gestorblocos, user: sa, password: empty)
- **Auto DDL**: `spring.jpa.hibernate.ddl-auto=update` (auto-creates/updates tables on startup)
- **SQL Logging**: Enabled (`spring.jpa.show-sql=true`) for debugging

### Error Handling

`GlobalExceptionHandler` centralizes all errors:
- **Validation errors** (`@Valid` failures) → 400 JSON with field-level errors
- **Not found** (`RuntimeException`) → 404 JSON
- **Generic exceptions** → 500 JSON

Example error response:
```json
{
  "status": 400,
  "error": "Validation Failed",
  "message": "Erro de validação dos dados enviados",
  "path": "/api/producoes",
  "fieldErrors": [
    {"field": "quantidade", "message": "must not be null", "rejectedValue": null}
  ]
}
```

---

## 🎨 Frontend Architecture (Angular 21)

### Current Migration Status
- ✅ **Angular project** em `gestor-blocos-frontend/` (standalone components)
- ✅ **Páginas**: dashboard, producao, funcionario, attendance, material, manutencao, clima, relatorios
- ✅ **ApiService** centraliza as chamadas REST (incluindo relatórios)

### Angular Component Structure
Each module gets a standalone component with lifecycle patterns:

```
gestor-blocos-frontend/src/app/components/
├── dashboard/
│   ├── dashboard.component.ts         # async data load + template logic
│   ├── dashboard.component.html       # reactive template
│   └── dashboard.component.css        # component styles
├── producao/
├── funcionario/
├── attendance/
├── material/
├── manutencao/
├── clima/
└── relatorios/
```

### Frontend API Communication

**ApiService Pattern** (`services/api.service.ts`):
```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) { }

  getProducoes() { return this.http.get<Producao[]>('/api/producoes'); }
  getProducaoById(id: number) { return this.http.get<Producao>(`/api/producoes/${id}`); }
  createProducao(data: Producao) { return this.http.post<Producao>('/api/producoes', data); }
  updateProducao(id: number, data: Producao) { return this.http.put<Producao>(`/api/producoes/${id}`, data); }
  deleteProducao(id: number) { return this.http.delete(`/api/producoes/${id}`); }
}
```

**Component Usage Pattern**:
```typescript
export class ProducaoComponent implements OnInit {
  producoes: Producao[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.apiService.getProducoes().subscribe(
      (data) => this.producoes = data,
      (error) => console.error('API Error:', error)
    );
  }
}
```

### Routing Configuration
`app.routes.ts` uses standalone routing:
```typescript
export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'producao', component: ProducaoComponent },
  { path: 'funcionario', component: FuncionarioComponent },
  // ... more routes
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];
```

### Angular CLI Commands
```bash
cd gestor-blocos-frontend
npm install                    # Install dependencies (919 packages)
npm start                      # Run dev server on :4200
npm run build                  # Production build
npm run test                   # Run tests
ng g c components/<page>       # Generate new component
```

---

## 🔄 Data Flow (Backend ↔ Frontend)

1. **Frontend**: User clicks button → Component fires `api.getProducoes()`
2. **API Client**: Constructs `GET /api/producoes`, handles timeout + response parsing
3. **Backend**: Controller → Service → Repository → H2 → JSON response
4. **Frontend**: Component renders JSON data into HTML template

**Date sync**: Frontend uses ISO strings (`2026-01-15`), backend `LocalDate` automatically serializes/deserializes.

---

## 🛠️ Build & Run Workflow

### Backend
```bash
cd backend

# Build
./mvnw clean install

# Run (auto-uses Java 25 from oracleJdk-25/)
./mvnw spring-boot:run
# Starts on http://localhost:8080

# Test
./mvnw test

# H2 Console
open http://localhost:8080/h2-console
```

### Frontend (Angular)
```bash
cd gestor-blocos-frontend

# Install dependencies
npm install

# Development server
npm start
# Runs on http://localhost:4200

# Production build
npm run build

# Tests
npm run test
```

### Full Stack (Windows) - Recommended
```bash
# Terminal 1 - Backend
cd backend
mvnw.cmd spring-boot:run

# Terminal 2 - Frontend
cd gestor-blocos-frontend
npm start

# Access: http://localhost:4200 (frontend)
#         http://localhost:8080/api/* (backend)
#         http://localhost:8080/h2-console (database)
```

### Prerequisites (Windows)
- **Java 17+**: Instale e configure `JAVA_HOME`
- **Maven**: Uses `mvnw.cmd` (included, no installation needed)
- **Node.js**: Required for Angular (`npm` comes with Node)
  - Download: https://nodejs.org/ (LTS recommended)
  - Check: `node --version` and `npm --version`

---

## 📋 Common Implementation Tasks

### Adding a New Backend Module

1. Create `src/main/java/br/com/gestorblocos/backend/<module>/` folder
2. Create Entity: `<Entity>.java` with `@Entity`, `@Table`, `@Id @GeneratedValue`, empty constructor
3. Create Repository: `<Entity>Repository extends JpaRepository<Entity, Long>`
4. Create Service: `@Service` with constructor injection, CRUD + custom methods
5. Create Controller: `@RestController @RequestMapping("/api/<plural>") @CrossOrigin`
6. Test: Call endpoints via Angular app or curl

### Adding a New Angular Component

1. Generate: `ng g c components/<page> --skip-tests` (creates folder with 3 files)
2. Implement `OnInit`: Inject `ApiService`, load data in `ngOnInit()`
3. Template: Use `*ngIf` for loading, `*ngFor` for lists, `(click)` for events
4. Service call pattern:
   ```typescript
   this.apiService.getProducoes().subscribe(
     (data) => { this.data = data; },
     (error) => { console.error(error); }
   );
   ```
5. Register route: Add to `app.routes.ts`

### Adding a Custom Repository Query

In `<Entity>Repository`, add Spring Data method:
```java
public interface ProducaoRepository extends JpaRepository<Producao, Long> {
    List<Producao> findByDataBetween(LocalDate inicio, LocalDate fim);
    List<Producao> findByTurnoAndData(String turno, LocalDate data);
}
```

Service calls it:
```java
public List<Producao> buscarPorTurnoEData(String turno, LocalDate data) {
    return repository.findByTurnoAndData(turno, data);
}
```

### Debugging

- **Backend SQL**: Check console output (SQL logging enabled) or `http://localhost:8080/h2-console`
- **Backend API**: Test endpoints with Postman, cURL, or browser DevTools Network tab
- **Frontend**: Angular DevTools (Chrome extension), Network tab, console logs
- **Date issues**: Use ISO format (`2026-01-15`), `LocalDate` serializes automatically

---

## ⚠️ Common Pitfalls

| ❌ Don't | ✅ Do |
|---------|-------|
| Field injection `@Autowired` | Constructor injection in all services |
| `javax.persistence.*` | `jakarta.persistence.*` |
| Calling repository from controller | Go through service layer always |
| Missing empty constructor in entity | Add `public <Entity>() {}` |
| String status like "concluída" as Java enum | Keep as String for DB simplicity |
| Timeout issues in frontend | Increase `CONFIG.TIMEOUT` (default 30s) |
| Forgetting `@Table(name = "...")` | Always use snake_case plural table names |

---

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| [backend/pom.xml](backend/pom.xml) | Maven dependencies (Spring Boot, H2, Validation) |
| [backend/src/main/resources/application.properties](backend/src/main/resources/application.properties) | H2 config, JPA settings |
| [backend/src/main/java/br/com/gestorblocos/backend/exception/GlobalExceptionHandler.java](backend/src/main/java/br/com/gestorblocos/backend/exception/GlobalExceptionHandler.java) | Centralized error handling |
| [gestor-blocos-frontend/src/app/services/api.service.ts](gestor-blocos-frontend/src/app/services/api.service.ts) | HTTP client for all REST endpoints |
| [gestor-blocos-frontend/src/app/app.routes.ts](gestor-blocos-frontend/src/app/app.routes.ts) | Angular routing configuration |
| [gestor-blocos-frontend/src/app/app.component.ts](gestor-blocos-frontend/src/app/app.component.ts) | Root component (shell) |
| [gestor-blocos-frontend/package.json](gestor-blocos-frontend/package.json) | Frontend dependencies and npm scripts |

---

## 🚀 Production Notes

- Set `spring.jpa.show-sql=false` before production (performance)
- Restrict `@CrossOrigin` to specific origins in production
- Use persistent database (e.g., PostgreSQL) instead of H2
- Bundle/minify frontend JS/CSS for deployment
- Consider adding authentication (JWT) before public deployment

---

## 🎓 Conventions Summary

- **Java naming**: `PascalCase` entities (Producao), `snake_case` tables (producoes)
- **API routes**: Always `/api/` prefix, plural resource names, HTTP verbs for actions
- **Frontend**: Component-based, async/await pattern, centralized API client
- **Dates**: Use `LocalDate` (backend), ISO strings (frontend)
- **Errors**: Throw `RuntimeException` in services, let GlobalExceptionHandler respond
- **DI**: Constructor injection everywhere, never `@Autowired`

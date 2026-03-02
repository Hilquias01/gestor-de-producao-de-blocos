# 🔌 Integração Backend ↔ Frontend (Angular)

Data: **2026-03-02**

Este documento descreve o **contrato prático** entre:
- **Backend** (Spring Boot): `http://localhost:8080/api`
- **Frontend** (Angular): `http://localhost:4200`

> Observação: os endpoints abaixo refletem o backend atual (com rotas de busca em `/buscar/...`) e o frontend Angular (CRUD + relatórios).

## 1) JSON esperado por módulo

### Presença (`Attendance`)
```json
{
  "id": 1,
  "date": "2026-01-15",
  "employeeName": "João",
  "checkIn": "07:00",
  "checkOut": "17:00",
  "status": "presente",
  "justification": "..."
}
```

### Produção (`Producao`)
```json
{
  "id": 1,
  "data": "2026-01-15",
  "quantidade": 100,
  "turno": "manhã",
  "observacoes": "..."
}
```

### Funcionários (`Funcionario`)
```json
{
  "id": 1,
  "nome": "Maria",
  "cargo": "Operador",
  "ativo": true
}
```

### Materiais (`Material`)
```json
{
  "id": 1,
  "tipo": "cimento",
  "quantidade": 10.5,
  "unidade": "sacos",
  "minimo": 5
}
```

### Manutenção (`Manutencao`)
```json
{
  "id": 1,
  "data": "2026-01-15",
  "maquina": "Prensa 01",
  "descricao": "Troca de correia",
  "valor": 350.0,
  "status": "concluída"
}
```

### Clima (`Clima`)
```json
{
  "id": 1,
  "data": "2026-01-15",
  "condicaoManha": "ensolarado",
  "condicaoTarde": "nublado",
  "temperatura": 28.5,
  "observacoes": "..."
}
```

## 2) Endpoints CRUD (usados pelo frontend)

### Presença
- `GET /attendances`
- `POST /attendances`
- `PUT /attendances/{id}`
- `DELETE /attendances/{id}`

### Produção
- `GET /producoes`
- `POST /producoes`
- `PUT /producoes/{id}`
- `DELETE /producoes/{id}`

### Funcionários
- `GET /funcionarios`
- `POST /funcionarios`
- `PUT /funcionarios/{id}`
- `DELETE /funcionarios/{id}`

### Materiais
- `GET /materiais`
- `POST /materiais`
- `PUT /materiais/{id}`
- `DELETE /materiais/{id}`

### Manutenção
- `GET /manutencoes`
- `POST /manutencoes`
- `PUT /manutencoes/{id}`
- `DELETE /manutencoes/{id}`

### Clima
- `GET /climas`
- `POST /climas`
- `PUT /climas/{id}`
- `DELETE /climas/{id}`

## 3) Endpoints de busca (backend)

> Estes endpoints existem no backend e podem ser adicionados no frontend quando necessário.

### Presença
- `GET /attendances/buscar/nome?nome=...`
- `GET /attendances/buscar/status?status=...`
- `GET /attendances/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /attendances/buscar/nome-periodo?nome=...&inicio=YYYY-MM-DD&fim=YYYY-MM-DD`

### Produção
- `GET /producoes/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /producoes/buscar/turno?turno=...`

### Funcionários
- `GET /funcionarios/buscar/nome?nome=...`
- `GET /funcionarios/buscar/cargo?cargo=...`
- `GET /funcionarios/filtro/ativos`
- `GET /funcionarios/filtro/inativos`

### Materiais
- `GET /materiais/buscar/tipo?tipo=...`
- `GET /materiais/alerta/minimo`

### Manutenção
- `GET /manutencoes/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /manutencoes/buscar/maquina?maquina=...`
- `GET /manutencoes/buscar/status?status=...`
- `GET /manutencoes/custo/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`

### Clima
- `GET /climas/buscar/data?data=YYYY-MM-DD`
- `GET /climas/buscar/periodo?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /climas/buscar/condicao?condicao=...`

## 4) Relatórios (backend) + parâmetros

- `GET /relatorios/presenca?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /relatorios/producao/total?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /relatorios/producao/turno?inicio=YYYY-MM-DD&fim=YYYY-MM-DD&turno=manhã`
- `GET /relatorios/analise/produtividade?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`
- `GET /relatorios/analise/dias-baixa-presenca?inicio=YYYY-MM-DD&fim=YYYY-MM-DD&percentual=0.3`
- `GET /relatorios/analise/dias-baixa-producao?inicio=YYYY-MM-DD&fim=YYYY-MM-DD&quantidade=50`
- `GET /relatorios/analise/problemas-combinados?inicio=YYYY-MM-DD&fim=YYYY-MM-DD&percentualFaltas=0.3&producaoMin=50`
- `GET /relatorios/funcionario?nome=João&inicio=YYYY-MM-DD&fim=YYYY-MM-DD`

## 5) Notas importantes (para evitar bugs)

- **Datas**: sempre em `YYYY-MM-DD` (Angular `<input type="date">` já entrega nesse formato).
- **Celular**: se acessar o frontend pelo celular, ajuste `API_URL` para o IP do computador (não use `localhost`).
- **Validação**: o backend valida campos obrigatórios e retorna erro 400 com detalhes por campo.


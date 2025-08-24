# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Endpoints

### 🧑 Pessoas

#### Listar todas as pessoas

```http
GET /pessoas
```

**Resposta:**

```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@email.com"
  }
]
```

#### Buscar pessoa por ID

```http
GET /pessoas/:id
```

**Resposta:**

```json
{
  "id": 1,
  "nome": "João Silva",
  "email": "joao@email.com"
}
```

#### Criar nova pessoa

```http
POST /pessoas
Content-Type: application/json
```

**Body:**

```json
{
  "nome": "João Silva",
  "email": "joao@email.com"
}
```

**Resposta:**

```json
{
  "id": 1,
  "nome": "João Silva",
  "email": "joao@email.com"
}
```

#### Atualizar pessoa

```http
PUT /pessoas/:id
Content-Type: application/json
```

**Body:**

```json
{
  "nome": "João Santos",
  "email": "joao.santos@email.com"
}
```

#### Excluir pessoa

```http
DELETE /pessoas/:id
```

**Resposta:**

```json
{
  "message": "Pessoa excluída com sucesso"
}
```

### 🚗 Carros

#### Listar todos os carros

```http
GET /carros
```

**Resposta:**

```json
[
  {
    "id": 1,
    "modelo": "Civic",
    "marca": "Honda",
    "ano": 2022
  }
]
```

#### Buscar carro por ID

```http
GET /carros/:id
```

#### Criar novo carro

```http
POST /carros
Content-Type: application/json
```

**Body:**

```json
{
  "modelo": "Civic",
  "marca": "Honda",
  "ano": 2022
}
```

#### Atualizar carro

```http
PUT /carros/:id
Content-Type: application/json
```

#### Excluir carro

```http
DELETE /carros/:id
```

### 🔗 Associações

#### Listar todas as associações

```http
GET /associacoes
```

**Resposta:**

```json
[
  {
    "id": 1,
    "pessoaId": 1,
    "carroId": 1,
    "pessoa": {
      "id": 1,
      "nome": "João Silva",
      "email": "joao@email.com"
    },
    "carro": {
      "id": 1,
      "modelo": "Civic",
      "marca": "Honda",
      "ano": 2022
    }
  }
]
```

#### Criar nova associação

```http
POST /associacoes
Content-Type: application/json
```

**Body:**

```json
{
  "pessoaId": 1,
  "carroId": 1
}
```

#### Excluir associação

```http
DELETE /associacoes/:id
```

#### Buscar carros de uma pessoa

```http
GET /associacoes/pessoa/:pessoaId/carros
```

**Resposta:**

```json
{
  "pessoa": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@email.com"
  },
  "carros": [
    {
      "id": 1,
      "modelo": "Civic",
      "marca": "Honda",
      "ano": 2022
    }
  ]
}
```

#### Buscar pessoas de um carro

```http
GET /associacoes/carro/:carroId/pessoas
```

**Resposta:**

```json
{
  "carro": {
    "id": 1,
    "modelo": "Civic",
    "marca": "Honda",
    "ano": 2022
  },
  "pessoas": [
    {
      "id": 1,
      "nome": "João Silva",
      "email": "joao@email.com"
    }
  ]
}
```

## Códigos de Status

- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Dados inválidos
- `404` - Não encontrado
- `500` - Erro interno do servidor

## Erros Comuns

### Email duplicado

```json
{
  "error": "Email já está em uso"
}
```

### Associação duplicada

```json
{
  "error": "Associação já existe entre esta pessoa e este carro"
}
```

### Dependências existentes

```json
{
  "error": "Não é possível excluir a pessoa. Existem associações com carros."
}
```

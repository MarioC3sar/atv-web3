# Atividade 1 - Prisma ORM

Sistema de gerenciamento de pessoas e carros desenvolvido com **Node.js**, **Express**, **Prisma ORM**, **PostgreSQL** e **TypeScript**.

## 📋 Requisitos

- Node.js (versão 16 ou superior)
- PostgreSQL
- npm ou yarn
- TypeScript

## 🚀 Como executar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar banco de dados

Edite o arquivo `.env` com suas configurações do PostgreSQL:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco?schema=public"
PORT=3000
```

### 3. Executar migração do banco de dados

```bash
npx prisma migrate dev --name init
```

### 4. Gerar o Prisma Client

```bash
npx prisma generate
```

### 5. Compilar TypeScript (para produção)

```bash
npm run build
```

### 6. Iniciar o servidor

```bash
# Produção (código compilado)
npm start

# Desenvolvimento (com ts-node)
npm run dev
```

### 7. Acessar a aplicação

Abra o navegador em: `http://localhost:3000`

## 📁 Estrutura do Projeto

```
├── prisma/
│   └── schema.prisma             # Schema do banco de dados
├── controllers/
│   ├── carroController.ts        # Controlador de carros
│   ├── pessoaController.ts       # Controlador de pessoas
│   └── associacaoController.ts   # Controlador de associações
├── routes/
│   ├── carroRoutes.ts            # Rotas de carros
│   ├── pessoaRoutes.ts           # Rotas de pessoas
│   └── associacaoRoutes.ts       # Rotas de associações
├── dist/                         # Código TypeScript compilado
├── public/
│   ├── index.html                # Frontend
│   ├── styles.css                # Estilos
│   └── script.js                 # JavaScript do frontend
├── server.ts                     # Servidor Express (TypeScript)
├── seed.ts                       # Script de dados de exemplo
├── tsconfig.json                 # Configuração do TypeScript
├── package.json
└── .env                          # Variáveis de ambiente
```

## 🛠️ Funcionalidades

### ✅ Exercício 1 - Schema Prisma

- [x] Modelo de dados com Pessoa, Carro e PessoaPorCarro
- [x] Relacionamentos N:N configurados
- [x] Migração gerando tabelas: `pessoa`, `carro`, `pessoa_por_carro`

### ✅ Exercício 2 - CRUD Carro

- [x] Criar um carro
- [x] Listar todos os carros
- [x] Buscar carro por ID
- [x] Atualizar carro por ID
- [x] Excluir carro por ID

### ✅ Exercício 3 - CRUD Pessoa

- [x] Criar uma pessoa
- [x] Listar todas as pessoas
- [x] Buscar pessoa por ID
- [x] Atualizar pessoa por ID
- [x] Excluir pessoa por ID

### ✅ Exercício 4 - Associação Pessoa x Carro

- [x] Associar uma pessoa a um carro
- [x] Listar todas as associações (com dados de pessoa e carro)
- [x] Excluir uma associação existente
- [x] Buscar carros de uma pessoa
- [x] Buscar pessoas de um carro

### ✅ Exercício 5 - Frontend

- [x] Página para cadastrar pessoas
- [x] Página para cadastrar carros
- [x] Página para listar associações (pessoa ↔ carro)
- [x] Botões para excluir e atualizar registros
- [x] Interface moderna e responsiva

## 🔗 Endpoints da API

### Pessoas

- `GET /api/pessoas` - Listar todas as pessoas
- `GET /api/pessoas/:id` - Buscar pessoa por ID
- `POST /api/pessoas` - Criar nova pessoa
- `PUT /api/pessoas/:id` - Atualizar pessoa
- `DELETE /api/pessoas/:id` - Excluir pessoa

### Carros

- `GET /api/carros` - Listar todos os carros
- `GET /api/carros/:id` - Buscar carro por ID
- `POST /api/carros` - Criar novo carro
- `PUT /api/carros/:id` - Atualizar carro
- `DELETE /api/carros/:id` - Excluir carro

### Associações

- `GET /api/associacoes` - Listar todas as associações
- `GET /api/associacoes/:id` - Buscar associação por ID
- `POST /api/associacoes` - Criar nova associação
- `DELETE /api/associacoes/:id` - Excluir associação
- `GET /api/associacoes/pessoa/:pessoaId/carros` - Carros de uma pessoa
- `GET /api/associacoes/carro/:carroId/pessoas` - Pessoas de um carro

## 🛠️ Scripts Disponíveis

- `npm start` - Iniciar servidor em produção (código compilado)
- `npm run dev` - Iniciar servidor em modo desenvolvimento (ts-node)
- `npm run build` - Compilar TypeScript para JavaScript
- `npm run db:migrate` - Executar migrações
- `npm run db:generate` - Gerar Prisma Client
- `npm run db:studio` - Abrir Prisma Studio
- `npm run db:seed` - Popular banco com dados de exemplo

## 📊 Prisma Studio

Para visualizar e gerenciar os dados graficamente:

```bash
npm run db:studio
```

## 🎨 Interface

A interface web inclui:

- Design moderno com gradientes e animações
- Sistema de abas para navegação
- Formulários com validação
- Tabelas responsivas
- Modais de confirmação
- Mensagens de sucesso/erro
- Layout totalmente responsivo

## 🔒 Validações

- Email único para pessoas
- Prevenção de associações duplicadas
- Validação de campos obrigatórios
- Prevenção de exclusão com dependências
- Tratamento de erros abrangente

## 🏗️ Tecnologias Utilizadas

- **Backend**: Node.js, Express.js, TypeScript
- **ORM**: Prisma
- **Banco de Dados**: PostgreSQL
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Estilização**: CSS Grid, Flexbox, Gradientes
- **Tipagem**: TypeScript com tipagem estrita
- **Compilação**: tsc (TypeScript Compiler)
- **Desenvolvimento**: ts-node para execução direta
# atv-web3

# Itera API

Estrutura inicial do backend em Node.js e TypeScript. Esta etapa entrega o servidor, a configuração por ambiente, a validação de entrada, o tratamento padronizado de erros e a documentação dos endpoints. Não inclui banco de dados, autenticação nem regras de negócio.

## Pré-requisitos

- Node.js `>= 22.18`
- npm
- Docker e Docker Compose, apenas se for executar via container

## Instalação

```bash
npm install
cp .env.example .env
```

## Variáveis de ambiente

A aplicação carrega, nesta ordem de prioridade:

1. variáveis já definidas no processo (shell ou container)
2. `.env.development`, `.env.test` ou `.env.production`, conforme `NODE_ENV`
3. `.env`
4. valores padrão do ambiente em `src/config/environments`

Se alguma variável estiver presente e for inválida, a API encerra na inicialização e lista o problema. `NODE_ENV` ausente assume `development`.

| Variável      | Obrigatória | Padrão                  | Descrição                             |
| ------------- | ----------- | ----------------------- | ------------------------------------- |
| `NODE_ENV`    | não         | `development`           | `development`, `test` ou `production` |
| `PORT`        | não         | `3000` (`3001` em test) | Porta HTTP                            |
| `HOST`        | não         | `0.0.0.0`               | Host de escuta                        |
| `LOG_LEVEL`   | não         | `debug` em development  | `debug`, `info`, `warn` ou `error`    |
| `API_PREFIX`  | não         | `/api/v1`               | Prefixo das rotas de domínio          |
| `CORS_ORIGIN` | não         | `*`                     | Origem permitida pelo CORS            |
| `BODY_LIMIT`  | não         | `1mb`                   | Tamanho máximo do JSON                |

## Execução local

```bash
npm run dev
```

O modo de desenvolvimento executa o TypeScript diretamente com `node --watch`. Para o build de produção:

```bash
npm run build
npm start
```

A API fica em `http://localhost:3000`. A documentação interativa fica em `http://localhost:3000/docs`.

## Docker

```bash
docker compose up --build
```

O container sobe em modo `production` na porta `3000` e usa `GET /health` como healthcheck. Variáveis definidas no `docker-compose.yml` têm prioridade sobre um `.env` local.

## Endpoints

| Método | Caminho            | Descrição                   |
| ------ | ------------------ | --------------------------- |
| `GET`  | `/health`          | Disponibilidade do processo |
| `POST` | `/api/v1/examples` | Cria um exemplo em memória  |
| `GET`  | `/docs`            | Swagger UI                  |
| `GET`  | `/docs.json`       | Documento OpenAPI           |

`POST /api/v1/examples` aceita:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com"
}
```

`name` é obrigatório, com 2 a 80 caracteres. `email` é opcional. Os registros existem só no processo atual e somem ao reiniciar.

## Respostas

Sucesso:

```json
{
  "success": true,
  "data": {}
}
```

Erro:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Requisição inválida",
    "details": [{ "path": "name", "message": "Nome é obrigatório" }]
  }
}
```

| Situação          | HTTP | `code`             |
| ----------------- | ---- | ------------------ |
| JSON inválido     | 400  | `INVALID_JSON`     |
| Entrada inválida  | 400  | `VALIDATION_ERROR` |
| Rota inexistente  | 404  | `NOT_FOUND`        |
| Falha não tratada | 500  | `INTERNAL_ERROR`   |

Em `production`, o erro 500 não inclui stack. Fora de produção, `details` pode trazer a mensagem e o stack para depuração.

## Estrutura

```text
src/
  server.ts            sobe o processo
  app.ts               monta o Express
  config/              ambiente e variáveis
  routes/
  controllers/
  services/
  validators/
  middlewares/         404 e erro global
  errors/
  http/                formato das respostas
  docs/                OpenAPI gerado pelos schemas Zod
```

## Scripts

| Script           | Uso                        |
| ---------------- | -------------------------- |
| `npm run dev`    | Desenvolvimento com reload |
| `npm run build`  | Compila para `dist/`       |
| `npm start`      | Executa o build            |
| `npm run lint`   | ESLint                     |
| `npm run format` | Prettier                   |

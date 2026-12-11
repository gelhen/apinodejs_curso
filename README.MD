# API em Node.js com Express

Este projeto usa Node.js para criar uma API HTTP com Express, variáveis de ambiente, validação de dados e integração com banco de dados por meio do Prisma.

## Requisitos

- Node.js
- npm

## Inicialização do projeto

O primeiro comando cria o arquivo `package.json`, que contém as informações e dependências do projeto:

```sh
npm init -y
```

A opção `-y` aceita automaticamente os valores padrão e evita as perguntas interativas do npm.

## Instalação das dependências

Execute:

```sh
npm i express dotenv zod @prisma/client
```

- `express`: framework usado para criar o servidor, rotas e middleware da API.
- `dotenv`: carrega variáveis de ambiente de um arquivo `.env`.
- `zod`: valida e transforma dados recebidos por requisições.
- `@prisma/client`: biblioteca usada pela aplicação para acessar o banco de dados por meio do Prisma.

O npm registra essas bibliotecas na seção `dependencies` do `package.json` e realiza o download delas para a pasta `node_modules`.

## Próximos passos

Para iniciar o desenvolvimento da API, será necessário:

1. Criar o arquivo principal da aplicação, por exemplo `index.js` ou `src/server.js`.
2. Configurar o servidor Express e iniciar o processo de execução.
3. Adicionar as rotas HTTP da aplicação.
4. Criar o arquivo `.env` para dados sensíveis e configurações locais.
5. Configurar o Prisma e o banco de dados antes de usar `@prisma/client`.

Exemplo de inicialização básica do Express:

```js
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API em execução" });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
```

Não envie arquivos `.env` com senhas ou tokens para o controle de versão. O `.env` deve ser adicionado ao `.gitignore`.

Dependencia de Desenvolvimento

- nodemom , para deixar o serviço rodando
- prisma banco de dados

```sh
npm i -D nodemon prisma
```

No arquivo [text](package.json)
incluir dentro da chave Scripts
dev para desebvolvimento
start para producao

```js
    "dev": "nodemon src/server.js",
    "start" : "node src/server.js",
    "primsa:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev --name init",
    "prisma:deploy": "prisma migrate deploy",
    "prisma:studio": "prisma studio"

```

Estos son **scripts de npm**: puedes ejecutarlos desde la terminal con `npm run <nombre>`. Por ejemplo, `npm run dev`.

- **`dev`** — Ejecuta `src/server.js` con Nodemon. Reinicia el servidor automáticamente cuando detecta cambios en los archivos.
- **`start`** — Ejecuta `src/server.js` con Node.js, sin reinicio automático. Se suele usar para iniciar la aplicación en producción.
- **`primsa:generate`** — Ejecuta `prisma generate`, que genera el cliente de Prisma según el esquema. **Hay un error tipográfico en el nombre**: debería ser `"prisma:generate"`. Tal como está, se ejecuta con `npm run primsa:generate`.
- **`prisma:migrate`** — Ejecuta `prisma migrate dev --name init`. Crea y aplica una migración en desarrollo con el nombre `init`; normalmente se usa al configurar o cambiar la base de datos.
- **`prisma:deploy`** — Ejecuta las migraciones ya creadas que todavía no se han aplicado. Se usa normalmente al desplegar la aplicación; no crea migraciones nuevas.
- **`prisma:studio`** — Abre Prisma Studio, una interfaz visual para consultar y modificar los datos de la base de datos.

Para usar los comandos de Prisma, asegúrate de tener Prisma instalado y configurado en el proyecto.


Criar pasta *src* e dentro o arquivo *server.js*

```js
```

### iniciar prisma no projeto
Estabelece todos os arquivos base que o prisma precisa para executar no projeto

```sh
npx prisma init
```

Gerar manco de dados

```sh
npm run prisma:generate
or
npx prisma generate
```
Depois

```sh
npm prisma validate
```

### Rodar o projeto

```sh
npm run dev
```

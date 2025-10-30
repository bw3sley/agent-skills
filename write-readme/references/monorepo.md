# Monorepo README

One README at the root that introduces the product and points to the packages, and one README inside each package that explains how to run that package. This is the shape of T21 Arena Park and brev.ly. Both are in Portuguese; in English the headings are the right-hand column.

| Portuguese | English |
|---|---|
| 💻 Sobre o Projeto | 💻 About the Project |
| :octocat: Repositórios | :octocat: Repositories |
| 🚀 Como Executar | 🚀 Running |
| 📝 Licença | 📝 License |
| 💡 Ideia | 💡 Idea |
| 📝 Documentação | 📝 Documentation |
| 🔧 Configuração do ambiente | 🔧 Environment setup |
| 🚀 Tecnologias | 🚀 Technologies |

## Root README

````markdown
<p align="center">
  <img alt="Logo <Name>" src="./<package>/.github/logo.png" width="200px" />
</p>

<p align="center">
<One-sentence tagline.>
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre o projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#octocat-repositórios">Repositórios</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-licença">Licença</a>
</p>

## 💻 Sobre o Projeto

O **<Name>** é <what it is and who it is for>. <Second paragraph: what it lets people do, and the goal.>

## :octocat: Repositórios

Cada pasta possui documentação própria com instruções de ambiente e execução:

- [api](./api/README.md)
- [web](./web/README.md)

## 📝 Licença

Este projeto está sob a licença MIT. Consulte o arquivo `LICENSE.md` para mais detalhes.
````

- When the packages must start in an order, add `## 🚀 Como Executar` before the license with numbered steps: start the API, start the web, and the URLs of the app and of the API docs. Add `<a href="#-como-executar">Como executar</a>` to the nav between Repositórios and Licença.
- A `docs/` folder with requirements, roles or flows gets its own bullet list under Repositórios or a `## 📚 Documentação` section linking each file.
- The logo lives in `<package>/.github/logo.png` (or `.svg`). The root links the logo of the package that has it, and when copies exist in several packages, each README uses its own. Describe each package with one line when the names aren't obvious.

## Package README

````markdown
<p align="center">
  <img alt="Logo <Name>" src=".github/logo.png" width="200px" />
</p>

<p align="center">
<The same tagline as the root.>
</p>

<p align="center">
  <a href="#-ideia">Ideia</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-documentação">Documentação</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-configuração-do-ambiente">Configuração do ambiente</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-tecnologias">Tecnologias</a>
</p>

## 💡 Ideia

<What this package is for inside the product, 2 or 3 sentences. Not a copy of the root text.>

## 📝 Documentação

Você pode acessar a documentação da API:

- **Online:** [Scalar](<url>).
- **Local**: Após rodar a API localmente, acesse `/reference`.

## 🔧 Configuração do ambiente

1. **Clone o repositório**:

```bash
git clone https://github.com/bw3sley/<repo>.git
```

2. **Instale as dependências**:

```bash
npm install
```

3. **Configuração do banco de dados com Docker**:

```bash
docker compose up -d
```

4. **Crie um arquivo `.env` na raiz do pacote com as seguintes variáveis**:

```bash
DATABASE_URL="postgresql://docker:docker@localhost:5432/<db>"
PORT=3333
JWT_SECRET=""
```

Você também pode copiar o que está dentro do arquivo `.env.example`.

5. **Rode as migrations**:

```bash
npm run db:migrate
```

6. **Inicie o servidor de desenvolvimento**:

```bash
npm run dev
```

## 🚀 Tecnologias

- Node.js
- Fastify
- Drizzle ORM
- PostgreSQL
- TypeScript
- Zod
````

- Keep only the steps the package needs. A web package has no database step, and its `.env` is usually `VITE_API_URL="http://localhost:3333"`. The `Documentação` section and its nav link exist only in packages that serve API docs.
- The step names, the file name (`.env` or `.env.local`) and the command names must match the package: read its `package.json` and `.env.example`. Don't carry a name over from another package.
- The clone step in a monorepo clones the root, then `cd` into the package folder.
- Variables hold example values from `.env.example`, empty strings for keys and secrets. The block above is an example: use the names of the package in front of you, not `JWT_SECRET` or a database it doesn't have.
- Use the package manager the package uses (`pnpm install`, `pnpm dev`), and say in the environment step when tests need a separate database (`.env.test`).
- API docs: use the real path of the docs (`/docs`, `/reference`) and the real UI (Swagger UI or Scalar). Add an "Online" link only when a public URL exists.

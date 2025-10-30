# App README

For one app or site. English; this is the shape of slidown, valoroast and palavreco.

## Template

````markdown
# <Name>

<a href="https://github.com/bw3sley/<repo>/blob/main/LICENSE.md">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License"/>
</a>

</br>

![Preview Screen](./src/assets/cover.png)

## 💻 About this project

<What it is, in the user's words about what it does: one paragraph with the main flow. End with [Try <Name>](<live url>). if there is a live URL.>

<Why it exists, one short paragraph, only if the user told you or the old README says it.>

I'll be happy if you could send me any feedback about the project, code, structure or anything that you can report that could make me better as a developer!

And you can use this project as you wish!

## :octocat: Cloning repo

```bash
$ git clone https://github.com/bw3sley/<repo>.git

$ cd <repo>

$ npm install

$ npm run dev
```

## 🚀 Built with

This project was built with:

- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- Radix UI
- Zustand
- oxlint and oxfmt

## 📩 Reach me out

You can reach me at bw3sley@gmail.com or connect with me at [LinkedIn](https://www.linkedin.com/in/bw3sley)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE.md](./LICENSE.md) file for details.
````

## In Portuguese

When the README is in Portuguese, translate the headings and the fixed sentences like this:

| English | Portuguese |
|---|---|
| 💻 About this project | 💻 Sobre o projeto |
| :octocat: Cloning repo | :octocat: Clonando o repositório |
| 🚀 Built with | 🚀 Tecnologias |
| This project was built with: | Este projeto foi feito com: |
| ⚠️ Disclaimer | ⚠️ Aviso |
| 📩 Reach me out | 📩 Fale comigo |
| 📝 License | 📝 Licença |

- Feedback: "Vou ficar feliz se você puder me mandar qualquer feedback sobre o projeto, o código, a estrutura ou qualquer coisa que possa me ajudar a ser um desenvolvedor melhor!" and "E você pode usar este projeto como quiser!"
- Contact: "Você pode falar comigo em bw3sley@gmail.com ou se conectar comigo no [LinkedIn](https://www.linkedin.com/in/bw3sley)"
- License: "Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE.md](./LICENSE.md) para mais detalhes."

## Adapting it

- **Cover path** is `./src/assets/cover.png` in Vite apps and `./assets/cover.png` in Next.js apps. Use the file that exists.
- **Cloning repo** holds the commands in order, each separated by a blank line, with the `$` prompt. Use the project's package manager in place of `npm`, and write `install`, not `ci`, even when a lockfile exists. Add what the app needs: `cp .env.example .env.local`, `docker compose up -d`, `npm run db:migrate`. After the block, one sentence names the variables to fill first and the address the app runs at (`http://localhost:5173` for Vite, `http://localhost:3000` for Next.js).
- **Built with** is the stack list from `package.json`. Name the data layer and AI SDK when they matter (`Neon Postgres and Drizzle ORM`, `Vercel AI SDK with OpenAI`).
- **Disclaimer.** Add `## ⚠️ Disclaimer` between "Built with" and "Reach me out" when the app uses a trademark or an unofficial API (a game, a brand, a scraped source): say it isn't endorsed by the owner and that the data may break.
- A project that has an API and a web app in one repo is a monorepo: use `monorepo.md`.

# Calibrated Examples

These examples reflect the expected style: short, practical, specific, and suitable for a TIL repository or MDX blog.

## Example 1

### Input

- use `git pull --rebase`
- keeps history linear
- avoids extra merge commits
- `git rebase --abort` cancels the rebase

### Output

```md

---
title: "Usar `git pull --rebase` em vez de `git pull`"
author: "bw3sley"
slug: "use-git-pull-rebase-instead-of-git-pull"
tags:
  - git
  - rebase
created_at: "2026-07-01"

---

# Usar `git pull --rebase` em vez de `git pull`

O comando `git pull --rebase` reaplica seus commits locais sobre as alterações vindas do repositório remoto, mantendo o histórico linear e evitando commits extras de merge.

Se houver conflitos durante o rebase, é possível abortar a operação e voltar ao estado anterior.

```sh
git pull --rebase origin main
git rebase --abort
```
```

## Example 2

### Input

- nginx
- hide version from `Server` header
- use `server_tokens off`
- set it in `nginx.conf`

### Output

```md

---
title: "Desativar a versão no header `Server` do NGINX"
author: "bw3sley"
slug: "hide-nginx-server-version-header"
tags:
  - nginx
  - headers
  - security
created_at: "2026-07-01"

---

# Desativar a versão no header `Server` do NGINX

Para evitar expor a versão do NGINX nas respostas HTTP, desative os `server_tokens` na configuração global.

Isso normalmente é feito no bloco `http` do arquivo `nginx.conf`.

```nginx
http {
    server_tokens off;
}
```
```

## Example 3

### Input

- HTTP 1xx
- informational responses
- request still in progress
- 100 Continue
- 101 Switching Protocols
- 103 Early Hints

### Output

```md

---
title: "Entendendo códigos HTTP 1xx"
author: "bw3sley"
slug: "understanding-http-1xx-status-codes"
tags:
  - http
  - status-codes
created_at: "2026-07-01"

---

# Entendendo códigos HTTP 1xx

Os códigos HTTP entre `100` e `199` representam respostas informativas. Eles indicam que a requisição foi recebida e que o processamento ainda está em andamento.

Alguns exemplos comuns são `100 Continue`, `101 Switching Protocols` e `103 Early Hints`.

Exemplo: `101 Switching Protocols` é usado quando o servidor aceita mudar de protocolo, como em conexões com WebSocket.
```

## Example 4

### Input

- start an existing Docker container
- use `docker start`
- can use name or container id

### Output

```md

---
title: "Rodar um container já criado"
author: "bw3sley"
slug: "start-an-existing-docker-container"
tags:
  - docker
  - containers
created_at: "2026-07-01"

---

# Rodar um container já criado

Para iniciar um container Docker que já foi criado anteriormente, use o comando `docker start`.

Você pode informar tanto o nome quanto o ID do container.

```bash
docker start NOME_DO_CONTAINER
docker start ID_DO_CONTAINER
```
```

## Example 5

### Input

- create a commit in the past
- use `git commit --date`
- example with "1 year ago"

### Output

```md

---
title: "Criar um commit no passado"
author: "bw3sley"
slug: "create-a-git-commit-in-the-past"
tags:
  - git
  - commits
created_at: "2026-07-01"

---

# Criar um commit no passado

É possível definir uma data personalizada ao criar um commit usando a flag `--date`.

Isso pode ser útil em cenários específicos de reconstrução de histórico ou testes.

```shell
git commit --date="1 year ago" -m "🎉: initial commit"
```
```
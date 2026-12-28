---
title: Docker cheat sheet
description: Commands, Dockerfile and Compose on one page.
sidebar:
  label: Cheat sheet
---

## Containers

| Command | Does |
| --- | --- |
| `docker run --rm -it image sh` | Try an image, and leave nothing behind |
| `docker run -d --name db -p 127.0.0.1:3306:3306 …` | In the background, reachable from this machine only |
| `docker ps -a` | List all, including stopped ones |
| `docker logs -f name` | Follow the output |
| `docker exec -it name sh` | A shell inside a running one |
| `docker stop name`, `docker rm name` | Stop, delete |
| `docker cp name:/app/log.txt .` | Copy a file out |
| `docker stats` | Memory and processor use |

## Images

| Command | Does |
| --- | --- |
| `docker build -t name .` | Build |
| `docker build --check .` | Look for mistakes without building |
| `docker build --no-cache --pull .` | Start again with the newest base |
| `docker image ls`, `docker history name` | Sizes, and what each layer adds |
| `docker system df`, `docker system prune` | Disk use, clean up |

## Compose

| Command | Does |
| --- | --- |
| `docker compose up -d --build` | Build and start |
| `docker compose up -d --wait` | Return when healthy |
| `docker compose logs -f web` | Follow one service |
| `docker compose exec web sh` | Shell in a running service |
| `docker compose run --rm web …` | One command in a new container |
| `docker compose config` | The file with everything filled in |
| `docker compose down` | Delete the containers, keep the data |
| `docker compose down -v` | Delete the data too |

## Dockerfile for Node

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

## Compose with a database

```yaml
services:
  db:
    image: mysql:8.4
    environment:
      MYSQL_DATABASE: app
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
    volumes:
      - db-data:/var/lib/mysql
    healthcheck:
      test: ["CMD-SHELL", "mysqladmin ping -h 127.0.0.1 -uroot -p$$MYSQL_ROOT_PASSWORD"]
      interval: 5s
      timeout: 5s
      retries: 20

  web:
    build: .
    environment:
      DATABASE_URL: mysql://root:${MYSQL_ROOT_PASSWORD}@db:3306/app
    ports:
      - "3000:3000"
    depends_on:
      db:
        condition: service_healthy

volumes:
  db-data:
```

`$$` is a real dollar sign. A single one would be filled in by Compose.

## `.dockerignore`

```text
**/node_modules
**/dist
**/.env
.git
```

## Quick decisions

| Question | Answer |
| --- | --- |
| Does it change rarely? | Higher up in the Dockerfile |
| Needed to build but not to run? | First stage only |
| Would I miss the data? | Volume |
| Container to container? | The service's name and the inside port |
| Browser to container? | `localhost` and the published port |
| Must something be finished first? | `depends_on` with a condition |
| Is it a secret? | Give it when starting, never when building |
| Which tag? | A main version, never `latest` |

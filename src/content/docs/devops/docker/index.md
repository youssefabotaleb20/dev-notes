---
title: Docker
description: What Docker is, when to use it, when not to, and the order to read these notes in.
---

Docker packs a program together with everything it needs to run: the language, the libraries, the settings files. The package is called an **image**. Running it gives you a **container**, which behaves the same on your laptop, in CI and on a server.

The idea to hold on to is that **an image is a recipe's result, and a container is disposable**. You don't repair a container. You change the recipe, build a new image and start again.

The examples come from TaskFlow (Node and MongoDB) and Cedar Clinic (Django and MySQL).

## When to use it

- **To run a database or another service locally** without installing it. This is worth it even if you never build an image.
- **Several parts that must work together,** such as an app, a database and a mail catcher. One command starts all of them.
- **Your host runs containers,** or the app has to move between hosts.
- **New people join.** "Install Docker and run this" replaces a page of instructions.

## When not to

- **A static site or a small app on a host that builds it for you.** Vercel and GitHub Pages take the code directly. My live demos run that way, and the Docker setup is for local use and CI.
- **As a security wall.** Containers share the machine's kernel. They separate programs, but they aren't virtual machines.
- **For a script you run once.**

## The vocabulary

| Word | Meaning |
| --- | --- |
| **Image** | A read-only package of files plus a start command |
| **Container** | A running (or stopped) copy of an image, with its own thin layer of changes |
| **Dockerfile** | The recipe for an image |
| **Layer** | The files that one step of the recipe changed |
| **Registry** | A place to store images, such as Docker Hub |
| **Tag** | A label on an image: `mysql:8.4` |
| **Volume** | Storage that outlives the container |
| **Compose** | A file that describes several containers and starts them together |

## Reading order

1. [Images and containers](/dev-notes/devops/docker/ideas/images-and-containers/): what's running, and what's lost when it stops
2. [Writing a Dockerfile](/dev-notes/devops/docker/ideas/writing-a-dockerfile/): the instructions, and the start command
3. [Layers and the cache](/dev-notes/devops/docker/ideas/layers-and-cache/): why the order of the lines matters
4. [Small and safe images](/dev-notes/devops/docker/ideas/small-and-safe-images/): stages, users and secrets
5. [Dockerfiles for each language](/dev-notes/devops/docker/ideas/recipes/): Node.js, Python, static sites and PHP
6. [Volumes](/dev-notes/devops/docker/ideas/volumes/): keeping data
7. [Ports and networks](/dev-notes/devops/docker/ideas/ports-and-networks/): what `localhost` means now
8. [Compose](/dev-notes/devops/docker/ideas/compose/): several containers, in the right order
9. [Publishing images](/dev-notes/devops/docker/ideas/publishing-images/): tags, registries and CI
10. [Running it on a server](/dev-notes/devops/docker/ideas/on-a-server/): restarts, limits, HTTPS and updates
11. [When it doesn't work](/dev-notes/devops/docker/ideas/when-it-doesnt-work/): finding out why

## Official docs

[docs.docker.com](https://docs.docker.com/) has a good [Dockerfile reference](https://docs.docker.com/reference/dockerfile/) and [Compose reference](https://docs.docker.com/reference/compose-file/). If they disagree with these notes, trust them.

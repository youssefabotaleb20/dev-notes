---
title: When it doesn't work
description: A short routine for finding out why a container stops, can't connect or doesn't show your change.
sidebar:
  order: 11
---

Go from the outside in: is it running, what did it say, what does it look like inside?

```bash
docker ps -a                    # running, and stopped with their exit codes
docker logs my-app              # what it printed
docker inspect my-app           # settings, network, mounts
docker exec -it my-app sh       # look around inside
```

If it stops too quickly for `exec`, start the image with a shell in place of the program:

```bash
docker run --rm -it --entrypoint sh my-app
```

Then run the start command by hand and read the error.

## Exit codes

| Code | Usually |
| --- | --- |
| 0 | The program finished. It had nothing to keep doing |
| 1 | The program failed. Read the log |
| 126, 127 | The command can't be run, or doesn't exist. A wrong path, or a script without permission to run |
| 137 | Killed. Out of memory, or it ignored the request to stop |
| 143 | Stopped by a normal `SIGTERM` |

## It can't connect

| You see | Check |
| --- | --- |
| `ECONNREFUSED 127.0.0.1` | The app is looking for the database in its own container. Use the service's name |
| `ENOTFOUND db` | The name is wrong, or they aren't in the same network |
| Refused, only in the first seconds | It started before the database was ready. Add a health check |
| The browser gets no answer | Is the port published? Does the program listen on `0.0.0.0`? |
| Port is already allocated | Something else uses it. Change the left number |

## My change isn't there

1. Did you build again? `docker compose up` alone reuses the old image. Add `--build`.
2. Is the file left out by `.dockerignore`?
3. Is an old volume lying on top of the new files?
4. Is the value [baked in while building](/dev-notes/devops/docker/ideas/small-and-safe-images/#values-that-are-baked-in)?

## It works on my machine

- **A different processor.** Newer Macs are ARM, and most servers are x86. An image built on one may not run on the other. Build with `--platform linux/amd64`.
- **Capital letters.** A Mac treats `Button.tsx` and `button.tsx` as the same file. Linux doesn't.
- **A file that isn't in git.** You have it, and the build server doesn't.
- **A different tag.** You pulled `latest` in March.

## The disk is full

```bash
docker system df       # what's using it
docker system prune    # stopped containers, unused networks, untagged images, build cache
docker image prune -a  # every image that no container uses
```

None of these touch volumes. `docker volume prune` does, so read the list first.

## In one line

Read the log, then go inside and run it yourself.

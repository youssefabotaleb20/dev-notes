---
title: Images and containers
description: The difference between the two, what happens to files when a container goes away, and tags.
sidebar:
  order: 1
---

```bash
docker run --rm -it python:3.13-slim python
```

This downloads an image if you don't have it, starts a container from it and gives you a Python prompt. When you leave, `--rm` deletes the container. Nothing was installed on your machine.

An image is like a class and a container like an object made from it. You can start ten containers from one image. Each has its own processes, network address and files.

## It isn't a virtual machine

| | Container | Virtual machine |
| --- | --- | --- |
| Contains | Your program and its libraries | A whole operating system |
| Kernel | Shared with the host | Its own |
| Starts in | Under a second | Much longer |
| Separation | Good | Stronger |

Containers are a Linux feature. On a Mac or on Windows, Docker runs one small Linux machine and puts all the containers inside it.

## A container lives as long as its main program

The image names one command to run. When that program ends, the container stops. So a container that "stops straight away" usually has a program that crashed or had nothing to do.

## Changes are thrown away

The image is read-only. Files that a container writes go in a thin layer on top, which belongs to that one container. **Delete the container and they're gone.** Stopping and starting it again keeps them.

This is why databases need a [volume](/dev-notes/devops/docker/ideas/volumes/), and why installing something by hand inside a container is only good for trying things out.

## Tags move

A tag is a label that can be put on a different image later.

| Tag | You get |
| --- | --- |
| `node:latest` | Whatever is newest today. Next month it's something else |
| `node:22-alpine` | The newest 22.x. Small fixes arrive, big changes don't |
| `node:22.24.0-alpine` | This version. The base system underneath can still be updated |
| `node@sha256:…` | Exactly these bytes, always |

For most projects the second is a good balance. Never use `latest` for something you need to work next month.

## Which kind of base

- **`-slim`:** Debian with little in it. A safe choice.
- **`-alpine`:** much smaller, with a different C library (musl). Some packages have no ready-made build for it, and are slow to compile or behave differently.
- **No ending:** full Debian with compilers. Good for building, large for running.

TaskFlow uses Alpine because it has no native packages. Cedar Clinic uses slim, because its MySQL driver is compiled.

## In one line

Keep the recipe, throw away the container.

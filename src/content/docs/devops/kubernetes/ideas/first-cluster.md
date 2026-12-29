---
title: A cluster on your laptop
description: Installing kind and kubectl, starting an app, and reading a manifest.
sidebar:
  order: 1
---

You need two tools. **kubectl** talks to a cluster. **kind** makes one inside Docker, for free, and removes it just as easily.

```bash
brew install kind kubectl        # on a Mac. Docker must be running
kind create cluster --name play
kubectl get nodes                # one node, "Ready"
```

## Run something

```yaml
# hello.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hello
spec:
  replicas: 2
  selector:
    matchLabels:
      app: hello
  template:
    metadata:
      labels:
        app: hello
    spec:
      containers:
        - name: hello
          image: nginx:1.30-alpine
          ports:
            - containerPort: 80
```

```bash
kubectl apply -f hello.yaml
kubectl get pods                               # two pods
kubectl port-forward deployment/hello 8080:80  # open http://localhost:8080
kubectl delete pod -l app=hello                # delete them both…
kubectl get pods                               # …and there are two new ones
```

That last step is all of Kubernetes in small. You removed the pods, but not the wish for two pods.

## How to read any manifest

Every object has the same four parts:

| Part | Question |
| --- | --- |
| `apiVersion` and `kind` | What sort of thing is it? |
| `metadata` | What is it called, and which labels does it carry? |
| `spec` | How should it be? You write this |
| `status` | How is it? Kubernetes writes this |

A Deployment contains a **template** for its pods. That's why there's a `spec` inside the `spec`. The outer one is about the Deployment and the inner one about each pod.

**Labels** connect things. The Deployment looks after pods with `app: hello`, because its `selector` says so. The selector and the labels in the template must match.

You don't have to remember the fields:

```bash
kubectl explain deployment.spec.strategy
```

## Your own image

kind has its own image store, so an image you build has to be copied in:

```bash
docker build -t my-app:local .
kind load docker-image my-app:local --name play
```

Use `imagePullPolicy: IfNotPresent` for it, and don't call it `latest`. With `latest`, Kubernetes always asks the internet, where your image doesn't exist.

## Which cluster am I talking to?

```bash
kubectl config get-contexts
kubectl config use-context kind-play
```

Look before you delete anything. More than one live system has been removed by someone who thought they were on their laptop.

```bash
kind delete cluster --name play   # everything gone
```

## In one line

Write down what should exist, apply it, and watch the cluster put it back when you break it.

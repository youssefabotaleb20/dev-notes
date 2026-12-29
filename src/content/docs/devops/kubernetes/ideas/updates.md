---
title: Updates
description: Replacing a version without a break, going back, and changing the database along the way.
sidebar:
  order: 6
---

Change the image in the file and apply it:

```yaml
spec:
  replicas: 2
  strategy:
    rollingUpdate:
      maxUnavailable: 0   # never fewer than two
      maxSurge: 1         # one extra at a time
```

Kubernetes starts a new pod, waits until it's **ready**, and only then stops an old one, until all are new. If the new one never gets ready, the update stops there and the old ones keep working. That's why the readiness probe is the most valuable line in the file.

```bash
kubectl rollout status deployment/web     # waits, and fails if it doesn't work out
kubectl rollout history deployment/web
kubectl rollout undo deployment/web       # back to the version before
```

`rollout status` belongs in every pipeline. `kubectl apply` only says that the wish was accepted.

If your files are in git, put the old version back there too. Otherwise the next apply brings the problem back.

## Use exact versions

`shop:latest` can be something different tomorrow. The file doesn't change, so Kubernetes sees nothing to do, and going back is impossible. Tag images with a version or with the commit.

## Stopping politely

When a pod is stopped, two things happen at once: it's removed from the Service, and it gets `SIGTERM`. For a moment, requests can still arrive at a pod that's closing. Waiting a few seconds first solves it:

```yaml
          lifecycle:
            preStop:
              sleep: {seconds: 5}
```

And start the app so that it really receives the signal. `CMD npm start` puts npm and a shell in between, while `CMD ["node", "server.js"]` doesn't.

## The database is shared

During an update, **old and new code run together** and use the same database. A migration that renames a column breaks the old pods while they're still answering. So do it in steps, each one its own deploy:

1. Add the new column. Both versions work.
2. Write to both and copy the old values.
3. Read from the new one.
4. Remove the old one, when no old code is left.

It feels slow, and it's what makes step 3 reversible.

## In one line

New pods must prove they're ready before old ones go, and the database must fit both.

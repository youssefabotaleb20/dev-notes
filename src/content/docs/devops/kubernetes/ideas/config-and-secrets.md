---
title: Settings and secrets
description: Keeping settings outside the image, and what a Secret does and doesn't protect.
sidebar:
  order: 4
---

One image runs on your laptop, in the test system and live. Only the settings differ.

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: shop-config
data:
  LOG_LEVEL: info
  MAIL_HOST: mail
---
apiVersion: v1
kind: Secret
metadata:
  name: shop-secrets
stringData:
  DATABASE_URL: mysql://shop:not-a-real-password@db:3306/shop
```

All of them become environment variables with two entries:

```yaml
      containers:
        - name: web
          image: shop:1.4.0
          envFrom:
            - configMapRef: {name: shop-config}
            - secretRef: {name: shop-secrets}
```

Values in a ConfigMap must be text. Write `"0"` and `"true"` in quotes, or the file is refused.

## What a Secret is

A Secret is stored as Base64, and that's **not encryption**. Anyone can turn it back:

```python
import base64

print(base64.b64decode("bm90LWEtcmVhbC1wYXNzd29yZA==").decode())
# → not-a-real-password
```

What it gives you is a separate kind of object, so you can allow people to read settings and not secrets. Three rules:

1. **Never commit one** with a real value.
2. **Limit who can read them** with [rights](/dev-notes/devops/kubernetes/ideas/scaling-and-security/). Anyone who may create a pod in the namespace can also read its secrets.
3. **Ask for encryption at rest.** Managed clusters offer it.

Where the real value comes from:

| Way | How |
| --- | --- |
| By hand | `kubectl create secret generic shop-secrets --from-env-file=.env.live` |
| Sealed Secrets | Encrypted in the repository. Only the cluster can open it |
| External Secrets | The cluster fetches it from a vault, such as AWS Secrets Manager |

## Changing a setting changes nothing

Environment variables are read when a container starts. Edit the ConfigMap, and the running pods still have the old value. Either restart them:

```bash
kubectl rollout restart deployment/web
```

or let Kustomize add a hash to the name, so that each change makes a new ConfigMap and therefore new pods. That's in [Kustomize and Helm](/dev-notes/devops/kubernetes/ideas/kustomize-and-helm/).

Settings can also be mounted as files. Those do get updated after a while, but your app has to read them again.

## In one line

Settings in a ConfigMap, passwords in a Secret that isn't in git, and a restart after each change.

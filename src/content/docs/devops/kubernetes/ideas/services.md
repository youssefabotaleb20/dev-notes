---
title: Services
description: A fixed name for pods that keep changing.
sidebar:
  order: 3
---

Pods come and go, each with a new address. A Service has one address that stays, and passes requests on to the pods whose **labels match**.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  selector:
    app: api
  ports:
    - port: 80          # the Service listens here
      targetPort: http  # and sends to this port of the pod, by number or by name
```

Inside the cluster, every other pod can now use `http://api`. In another namespace it's `http://api.shop`, and the full name is `api.shop.svc.cluster.local`.

## The types

| Type | Reachable from | For |
| --- | --- | --- |
| `ClusterIP`, the default | Inside the cluster | Nearly everything |
| `NodePort` | A high port on every node | Experiments |
| `LoadBalancer` | The internet, through the cloud's load balancer | The one front door |
| Headless, `clusterIP: None` | Inside, straight to each pod | Databases in a StatefulSet |

Don't give every app a `LoadBalancer`. Each costs money. Use one door and share it, see [Traffic from outside](/dev-notes/devops/kubernetes/ideas/ingress/).

## When nothing answers

A Service that finds no pods isn't an error. It's just empty. This is the first thing to look at:

```bash
kubectl get endpointslices -l kubernetes.io/service-name=api
```

| You see | Reason |
| --- | --- |
| No addresses | The `selector` doesn't match the pods' labels, or no pod is ready |
| Addresses, but "connection refused" | `targetPort` is wrong, or the app listens only on `127.0.0.1` |

The last one is common. Inside a container, `localhost` means only that container. The app has to listen on `0.0.0.0`.

Only pods that are **ready** get traffic, so the readiness probe decides who's in the list.

## Try it from inside

```bash
kubectl run tmp --rm -it --image=busybox:1.38 --restart=Never -- wget -qO- http://api
```

That starts a small pod, makes one request and removes itself. If it works from there and not from your laptop, the Service is fine and the door is the problem.

## In one line

Talk to names, never to pod addresses, and check the endpoints when nothing answers.

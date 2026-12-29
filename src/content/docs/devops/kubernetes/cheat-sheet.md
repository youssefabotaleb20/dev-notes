---
title: Kubernetes cheat sheet
description: Commands, kinds and usual causes on one page.
sidebar:
  label: Cheat sheet
---

## Every day

| Want | Command |
| --- | --- |
| Which cluster? | `kubectl config current-context` |
| Stay in one namespace | `kubectl config set-context --current --namespace=shop` |
| See what's there | `kubectl get pods,services,deployments -o wide` |
| What would change? | `kubectl diff -k k8s/live` |
| Apply | `kubectl apply -k k8s/live` |
| Wait for the update | `kubectl rollout status deployment/web` |
| Go back | `kubectl rollout undo deployment/web` |
| Restart | `kubectl rollout restart deployment/web` |
| Reach it from the laptop | `kubectl port-forward service/web 8080:80` |
| A shell inside | `kubectl exec -it deployment/web -- sh` |
| What does a field mean? | `kubectl explain pod.spec.containers.resources` |
| Run a CronJob now | `kubectl create job now --from=cronjob/NAME` |

## Which kind

| Need | Kind |
| --- | --- |
| Equal copies | Deployment |
| Copies with their own disk | StatefulSet |
| One on each machine | DaemonSet |
| Once, or on a schedule | Job, CronJob |
| A name inside the cluster | Service |
| A door from outside | Ingress, or Gateway with HTTPRoute |
| Settings, passwords | ConfigMap, Secret |
| A disk | PersistentVolumeClaim |
| More copies when busy | HorizontalPodAutoscaler |

## When it's broken

| See | Do |
| --- | --- |
| `Pending`, `ImagePullBackOff` | `kubectl describe pod`, read the events |
| `CrashLoopBackOff` | `kubectl logs --previous` |
| Exit code 137 | Raise the memory limit, or find the leak |
| `0/1` ready | Check the readiness probe |
| Service doesn't answer | `kubectl get endpointslices` |
| New setting ignored | `kubectl rollout restart` |
| Job can't be changed | Delete it, or use a new name |

## Before it goes live

Exact image versions, two copies or more, a readiness probe, requests and a memory limit, an ordinary user, no passwords in git, a database with backups, and somebody who gets told when it breaks.

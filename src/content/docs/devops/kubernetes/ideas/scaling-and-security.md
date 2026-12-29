---
title: Scaling and security
description: More copies when it's busy, and as few rights as possible.
sidebar:
  order: 12
---

## More copies

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: web
spec:
  scaleTargetRef: {apiVersion: apps/v1, kind: Deployment, name: web}
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: {type: Utilization, averageUtilization: 70}
```

The percentage is of the CPU **request**, so without requests it can't work. It also needs metrics-server. When you use this, take `replicas` out of the Deployment, or each apply sets it back.

More pods only help if the pods are what's slow. Ten web pods with twenty connections each are two hundred connections to the same database.

A **PodDisruptionBudget** says how many must stay while machines are being updated:

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: web
spec:
  minAvailable: 1
  selector:
    matchLabels: {app: web}
```

## A container without power

```yaml
    spec:
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        runAsUser: 1000
        seccompProfile: {type: RuntimeDefault}
      containers:
        - name: web
          image: shop:1.4.0
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities: {drop: ["ALL"]}
```

If someone breaks into the app, they're an ordinary user who can't write files and has no key to the cluster. With a read-only disk, give the app an `emptyDir` at `/tmp`.

A namespace can insist on it, with the label `pod-security.kubernetes.io/enforce: restricted`.

## Who may do what

**RBAC** has two halves: a Role lists rights, and a RoleBinding gives them to somebody.

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: deployer
  namespace: shop
rules:
  - apiGroups: ["apps"]
    resources: ["deployments"]
    verbs: ["get", "list", "watch", "patch"]
```

`ClusterRole` and `ClusterRoleBinding` are the same for the whole cluster. Give a pipeline a Role in one namespace, not `cluster-admin`.

## Who may talk to whom

By default, **every pod can reach every other one**, in all namespaces. This lets only the web pods reach the database:

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: db-from-web-only
spec:
  podSelector:
    matchLabels: {app: db}
  policyTypes: ["Ingress"]
  ingress:
    - from: [{podSelector: {matchLabels: {app: web}}}]
      ports: [{port: 3306}]
```

It needs a network plugin that supports it. If yours doesn't, the policy is accepted and does nothing, so try it out.

## Keep it up to date

A Kubernetes version gets fixes for about 14 months, with three new ones a year. On a managed cluster, the control part is updated for you. Your manifests aren't, and old `apiVersion`s do disappear.

## In one line

Scale on requests that are true, and give each pod only the rights and connections it uses.

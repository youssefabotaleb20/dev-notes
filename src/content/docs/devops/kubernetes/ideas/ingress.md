---
title: Traffic from outside
description: Domains, paths and HTTPS, with Ingress and with its successor, Gateway API.
sidebar:
  order: 9
---

One front door receives all requests and shares them out by domain and path. It has two parts: a **controller**, which is a real proxy running in the cluster, and **rules**, which you write. Without a controller, the rules do nothing at all, and there's no error.

## Ingress

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt
spec:
  ingressClassName: traefik
  tls:
    - hosts: ["shop.example.com"]
      secretName: shop-tls
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service: {name: api, port: {number: 80}}
          - path: /
            pathType: Prefix
            backend:
              service: {name: web, port: {number: 80}}
```

The longest matching path wins. **cert-manager** sees the annotation, gets a free certificate and renews it.

## Which controller

**ingress-nginx**, the one in most tutorials, was [retired in March 2026](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/). It gets no more security fixes, so don't start with it, and plan to move if you have it. Its name is easily confused with NGINX Ingress Controller, a different product by the company F5.

Others, such as Traefik, or the one your cloud provides, understand the same Ingress files. What doesn't move along are the annotations that belong to one controller.

## Gateway API

Ingress still works and won't disappear, but it doesn't get new features. The Kubernetes project recommends **Gateway API** for new things. It splits the work between two people:

```yaml
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway               # by whoever runs the cluster: the door and the certificates
metadata:
  name: public
spec:
  gatewayClassName: traefik
  listeners:
    - name: https
      port: 443
      protocol: HTTPS
      hostname: "*.example.com"
      tls:
        certificateRefs: [{name: example-tls}]
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute             # by whoever writes the app: where requests go
metadata:
  name: shop
spec:
  parentRefs: [{name: public}]
  hostnames: ["shop.example.com"]
  rules:
    - matches: [{path: {type: PathPrefix, value: /api}}]
      backendRefs: [{name: api, port: 80}]
    - backendRefs: [{name: web, port: 80}]
```

Sharing traffic between two versions, or changing headers, is part of the standard here. It isn't built into the cluster, so its definitions are installed first, usually together with the controller.

## On your laptop

For a quick look, `kubectl port-forward service/web 8080:80` is enough. For real host names, addresses such as `shop.localtest.me` always lead to your own machine.

## Behind the proxy

Your app now sees the proxy's address instead of the visitor's, and plain HTTP instead of HTTPS. Tell it to trust the `X-Forwarded-For` and `X-Forwarded-Proto` headers, but only because it can't be reached in any other way.

## In one line

Install a controller that's still maintained, write rules for it, and use Gateway API for new clusters.

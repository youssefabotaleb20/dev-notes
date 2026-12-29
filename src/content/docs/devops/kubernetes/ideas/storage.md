---
title: Storage
description: Disks that outlive a pod, and whether a database belongs in the cluster at all.
sidebar:
  order: 7
---

A container's files are gone when it's replaced. To keep something, ask for a disk:

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: uploads
spec:
  accessModes: ["ReadWriteOnce"]
  resources:
    requests:
      storage: 5Gi
```

| Object | Who writes it | Means |
| --- | --- | --- |
| **PersistentVolumeClaim** | You | "I need 5 GB" |
| **PersistentVolume** | Usually made for you | The real disk |
| **StorageClass** | The cluster | Which kind of disk, and how it's made |

Then mount it:

```yaml
    spec:
      containers:
        - name: web
          image: shop:1.4.0
          volumeMounts:
            - {name: uploads, mountPath: /data/uploads}
      volumes:
        - name: uploads
          persistentVolumeClaim: {claimName: uploads}
```

`ReadWriteOnce` means **one machine at a time**. Two pods on two machines can't share such a disk, and a rolling update can hang, because the new pod waits for a disk that the old one still has. For uploaded files, object storage such as S3 is nearly always the better answer.

`emptyDir` is a disk that lives as long as the pod. Use it for temporary files.

## StatefulSet

For databases. Compared with a Deployment, each pod keeps:

- **its name:** `mysql-0`, `mysql-1`
- **its disk:** `volumeClaimTemplates` makes one for each pod, and `mysql-0` always gets the same one back
- **its order:** they start and stop one after another

It comes with a headless Service, so that others can reach exactly `mysql-0.mysql`.

A StatefulSet does **not** make a database copy its data to the second pod. Three replicas of a plain MySQL image are three separate, empty databases.

## Should the database be in the cluster?

For learning and testing, yes. For real data, use a managed database unless you have a good reason. Backups, updates and switching over when one fails are the hard part, and a StatefulSet does none of them. If it must be inside, use an **operator**, a program that knows how to run that database, such as CloudNativePG for PostgreSQL.

## Deleting

Deleting a StatefulSet keeps its claims, on purpose. Deleting a **claim**, or the namespace it's in, usually deletes the disk and the data. Check `RECLAIM POLICY` in `kubectl get pv` before you do that.

## In one line

Claim a disk for what must survive, and keep the important database somewhere that makes backups for you.

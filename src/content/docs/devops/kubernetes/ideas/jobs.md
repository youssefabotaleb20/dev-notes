---
title: Jobs
description: "Work that finishes: migrations, imports and tasks on a schedule."
sidebar:
  order: 8
---

A Deployment restarts whatever ends. A **Job** wants it to end, successfully, once.

```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: migrate-1-4-0
spec:
  backoffLimit: 4
  ttlSecondsAfterFinished: 86400
  template:
    spec:
      restartPolicy: Never
      containers:
        - name: migrate
          image: shop:1.4.0
          command: ["python", "manage.py", "migrate", "--noinput"]
```

- `backoffLimit`: how often to try again, with longer and longer pauses.
- `restartPolicy`: `Never` makes a new pod each time and keeps the old one with its log. `OnFailure` restarts in the same pod.
- `ttlSecondsAfterFinished`: tidy up after a day.

**A Job can't be changed.** Applying it again with a new image gives an error. Put the version in the name as above, use `generateName`, or delete it first.

```bash
kubectl wait --for=condition=complete job/migrate-1-4-0 --timeout=300s
kubectl logs job/migrate-1-4-0
```

## On a schedule

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: nightly-report
spec:
  schedule: "30 2 * * *"
  timeZone: "Africa/Cairo"
  concurrencyPolicy: Forbid
  startingDeadlineSeconds: 600
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: Never
          containers:
            - name: report
              image: shop:1.4.0
              command: ["python", "manage.py", "send_report"]
```

The five fields are minute, hour, day, month and weekday. Without `timeZone` it's nearly always UTC.

| `concurrencyPolicy` | If the last one is still running |
| --- | --- |
| `Allow`, the default | Both run |
| `Forbid` | This one is skipped |
| `Replace` | The old one is stopped |

Try it without waiting for the night:

```bash
kubectl create job report-now --from=cronjob/nightly-report
```

## Running twice must be harmless

Kubernetes promises that a job runs **about** once. A machine can fail right after the email was sent and before the job was marked as done. Then it runs again, and `Forbid` doesn't help with that.

So write down what's finished, one item at a time, and skip it the next time. For emails and payments, claim the item in the database *before* you send. That's what the last of the [SQL pitfalls](/dev-notes/data/sql/pitfalls/) is about.

## Migrations: Job or init container?

With several web pods, an init container that migrates runs several times at once. A Job runs once, and the web pods can wait for it. Another way is a step in the pipeline before the update.

## In one line

A Job runs until it succeeds, so make each run safe to repeat.

---
title: Cedar Clinic
description: A clinic booking system, and the ideas from these notes that it uses.
---

Patients book a free slot with a doctor and get emails about it. Staff run the day from a front desk page.

- **Live:** [cedar-clinic.vercel.app](https://cedar-clinic.vercel.app)
- **Code:** [github.com/youssefabotaleb20/cedar-clinic](https://github.com/youssefabotaleb20/cedar-clinic)
- **Built with:** Python, Django, MySQL, Docker, Kubernetes

## Python and Django ideas it shows

- [One place for the booking rules](/dev-notes/backend/django/how-i-used-it/#one-place-for-the-booking-rules)
- [A daily job on a host without a command line](/dev-notes/backend/django/how-i-used-it/#a-daily-job-on-a-host-without-a-command-line)
- [Free times without a table of times](/dev-notes/languages/python/how-i-used-it/#free-times-without-a-table-of-times)

## SQL ideas it shows

- [One booking per slot, and cancelled ones don't count](/dev-notes/data/sql/how-i-used-it/#one-booking-per-slot-and-cancelled-ones-dont-count)
- [Lock the doctor, then look](/dev-notes/data/sql/how-i-used-it/#lock-the-doctor-then-look)
- [N+1 queries](/dev-notes/data/sql/ideas/n-plus-one/#when-the-second-question-isnt-a-simple-relation)
- All of the bugs in [Pitfalls](/dev-notes/data/sql/pitfalls/)

## Docker ideas it shows

- [Migrations that run once, before anything else](/dev-notes/devops/docker/how-i-used-it/#migrations-that-run-once-before-anything-else)
- [Starting the whole thing in CI](/dev-notes/devops/docker/how-i-used-it/#starting-the-whole-thing-in-ci)
- [CI fails and nobody changed anything](/dev-notes/devops/docker/pitfalls/#ci-fails-and-nobody-changed-anything)

## Kubernetes ideas it shows

- [Updates that never leave a gap](/dev-notes/devops/kubernetes/how-i-used-it/#updates-that-never-leave-a-gap)
- [The pipeline starts a real cluster](/dev-notes/devops/kubernetes/how-i-used-it/#the-pipeline-starts-a-real-cluster)
- [The app is healthy and never gets ready](/dev-notes/devops/kubernetes/pitfalls/#the-app-is-healthy-and-never-gets-ready)

## Also quoted in

- [JavaScript](/dev-notes/languages/javascript/how-i-used-it/)
- [Serverless and scheduled jobs](/dev-notes/backend/serverless-and-jobs/#how-i-used-it)
- [Transactional email](/dev-notes/backend/email/#how-i-used-it)
- [CI/CD with GitHub Actions](/dev-notes/devops/github-actions/#how-i-used-it)
- [pytest and PHPUnit](/dev-notes/testing/pytest-and-phpunit/#how-i-used-it)

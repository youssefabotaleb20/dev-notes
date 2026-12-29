---
title: Settings and going live
description: One settings file for every place, static files, scheduled work and the last checks.
sidebar:
  order: 13
---

## Settings from the environment

The same code runs on your computer, in CI and on the server. What differs comes from environment variables:

```python
DEBUG = env_bool("DJANGO_DEBUG", False)       # off unless somebody turns it on
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
ALLOWED_HOSTS = env_list("DJANGO_ALLOWED_HOSTS")
DATABASES = {"default": dj_database_url.config(default="sqlite:///db.sqlite3")}
```

`env_bool` and `env_list` are two small functions of your own. The point is that **the safe value is the default**. With `DEBUG` on, an error page shows visitors your settings and code.

## Before you open the doors

`python manage.py check --deploy` reads your settings and lists what's missing. The usual ones:

| Setting | Why |
| --- | --- |
| `DEBUG = False` | See above |
| `ALLOWED_HOSTS` | Which addresses the site answers to. A wrong one gives 400 |
| `CSRF_TRUSTED_ORIGINS` | With `https://`, or forms give 403 behind a proxy |
| `SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE` | Cookies over HTTPS only |
| `SECURE_PROXY_SSL_HEADER` | When a proxy handles HTTPS. Only if that proxy always sets the header |

`runserver` is for development only. In production use gunicorn: `gunicorn config.wsgi --bind 0.0.0.0:8000`.

## Static files

With `DEBUG` off, Django stops serving CSS and images, so a site that looked fine is suddenly unstyled. **WhiteNoise** serves them from the app itself, which is enough for most sites. `python manage.py collectstatic` gathers them into one folder during the build.

Files that people upload are different. They must not be in the app's folder, because that's replaced with every deploy. Use object storage.

## Commands

A script that needs your models goes in `library/management/commands/send_reminders.py`:

```python
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Email readers whose loan is due tomorrow. Safe to run often."

    def handle(self, *args, **options):
        self.stdout.write(f"Sent {send_due_reminders()}")
```

Run it from cron, a Kubernetes CronJob or whatever your host offers. Make it safe to run twice, because one day it will be. For a lot of background work, use a queue such as Celery.

## When you deploy

1. Install packages and run `collectstatic`.
2. Run `migrate`, once, not in every copy of the app.
3. Start the new version, and send it traffic when it answers.

An address like `/healthz` that runs `SELECT 1` tells the host and your monitoring that both the app and the database are there.

## Dates

With `USE_TZ = True`, the database holds UTC. Use `timezone.now()` for a moment and `timezone.localdate()` for "today". `date.today()` uses the server's zone, which is wrong for a few hours each day.

## In one line

Make the safe setting the default, run `check --deploy`, and treat jobs as something that may run twice.

---
title: Project and apps
description: Starting a project, what each file does, and where your own code goes.
sidebar:
  order: 1
---

```bash
python -m pip install "Django==5.2.*"
django-admin startproject config .   # the dot: don't add another folder
python manage.py startapp library
python manage.py migrate             # creates the tables for accounts and sessions
python manage.py createsuperuser
python manage.py runserver           # http://127.0.0.1:8000
```

Add your app to `INSTALLED_APPS` in `config/settings.py`. Until you do, Django doesn't see its models or templates.

## What's in the folder

```text
manage.py            run commands
config/
  settings.py        everything that can be configured
  urls.py            the main list of addresses
  wsgi.py            where a production server connects
library/
  models.py          tables
  views.py           answers to requests
  urls.py            this app's addresses (you create this one)
  forms.py           forms (you create this one)
  admin.py           what staff can manage
  migrations/        changes to the tables, in order. Commit them
  tests.py           or a tests/ folder
templates/           HTML
static/              CSS, JavaScript, images
```

## One app or many

Start with one. Split when a part could be explained without mentioning the other. Too many small apps that import each other are harder to follow than one large one.

## Where rules go

A view that does everything can't be used by the admin, a scheduled job or a test. A file for the rules, often called `services.py`, can:

```python
# library/services.py
class LoanError(Exception):
    """The message is safe to show."""


def lend(*, book, reader, due=None):
    if book.loans.filter(returned_at=None).exists():
        raise LoanError("That book is already out.")
    due = due or timezone.localdate() + timedelta(weeks=2)
    return Loan.objects.create(book=book, reader=reader, due=due)
```

Now the view, a command and the admin all call `lend`, and the rule exists once. Django doesn't ask for this file. It's a habit worth having.

## The shell

`python manage.py shell` opens Python with your project loaded, and it's the quickest way to try a query. In 5.2 your models are imported for you.

## In one line

A project is settings plus apps, and your own rules deserve a file that isn't `views.py`.

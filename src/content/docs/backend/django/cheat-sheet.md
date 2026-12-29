---
title: Django cheat sheet
description: Commands, queries and settings on one page.
sidebar:
  label: Cheat sheet
---

## Commands

| Command | Does |
| --- | --- |
| `manage.py runserver` | Development server |
| `manage.py makemigrations`, then `migrate` | Write and apply table changes |
| `manage.py makemigrations --check --dry-run` | Fails if one is missing (CI) |
| `manage.py shell` | Python with the project loaded |
| `manage.py test app.tests.Class.test_name` | One test |
| `manage.py createsuperuser` | An admin account |
| `manage.py check --deploy` | What's unsafe in the settings |
| `manage.py collectstatic --noinput` | Gather static files |

## Queries

| Want | Write |
| --- | --- |
| Or a 404 | `get_object_or_404(Book, pk=pk)` |
| OR | `filter(Q(a=1) \| Q(b=2))` |
| NOT | `exclude(a=1)` or `filter(~Q(a=1))` |
| Contains, starting with, in | `title__icontains`, `title__startswith`, `id__in` |
| Greater, between | `pages__gt`, `date__range=(a, b)` |
| By part of a date | `added_at__year=2026`, `added_at__date=day` |
| Through a relation | `author__name="Amira"` |
| Count for each | `annotate(n=Count("books"))` |
| One total | `aggregate(total=Sum("pages"))` |
| Add in the database | `update(pages=F("pages") + 1)` |
| To one, to many | `select_related("author")`, `prefetch_related("books")` |
| Lock | `select_for_update()` inside `atomic()` |
| See the SQL | `print(qs.query)` |

## Fields

| Field | For |
| --- | --- |
| `CharField(max_length=…)`, `TextField` | Short and long text |
| `DecimalField(max_digits=10, decimal_places=2)` | Money. Never `FloatField` |
| `DateTimeField(auto_now_add=True)`, `(auto_now=True)` | Created, last changed |
| `BooleanField(default=False)` | Yes or no |
| `EmailField`, `URLField`, `SlugField` | Checked text |
| `JSONField(default=dict)` | Loose data. `dict`, not `{}` |
| `UUIDField(default=uuid.uuid4)` | Ids nobody can guess. No brackets after `uuid4` |

## Which error is it?

| You see | Look at |
| --- | --- |
| 400 Bad Request at once | `ALLOWED_HOSTS` |
| 403 CSRF verification failed | `{% csrf_token %}`, `CSRF_TRUSTED_ORIGINS` |
| `NoReverseMatch` | The name or the arguments in `{% url %}` |
| `TemplateDoesNotExist` | `INSTALLED_APPS`, folder names |
| `no such table`, `Unknown column` | A migration hasn't run |
| `RelatedObjectDoesNotExist` | A one-to-one that was never created |
| `TransactionManagementError` | An error caught inside `atomic` |
| No CSS with `DEBUG=False` | Static files aren't served |

## Every view that changes data

Logged in, POST only, object belongs to the user, input through a form, rule in one place, redirect at the end.

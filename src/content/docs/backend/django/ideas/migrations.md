---
title: Migrations
description: How table changes are recorded, applied and kept safe on a live site.
sidebar:
  order: 3
---

When you change a model, the table doesn't change by itself:

```bash
python manage.py makemigrations   # compare models with migrations, write a file
python manage.py migrate          # run the files that haven't run here yet
python manage.py showmigrations   # which have run
python manage.py sqlmigrate library 0002   # see the SQL first
```

The files are code. Read each one before you commit it, and commit it **with** the model change. The database remembers which have run, so every copy of the site goes through the same steps.

Never edit a migration that has run anywhere else. Write a new one.

## Adding a required column

Existing rows need a value, so `makemigrations` asks for one. For a value that depends on the row, use three steps: add the column as nullable, fill it, then make it required.

```python
from django.db import migrations


def fill_slugs(apps, schema_editor):
    Book = apps.get_model("library", "Book")  # the model as it was at this point
    for book in Book.objects.filter(slug=None).iterator():
        book.slug = f"book-{book.pk}"
        book.save(update_fields=["slug"])


class Migration(migrations.Migration):
    dependencies = [("library", "0002_book_slug")]
    operations = [migrations.RunPython(fill_slugs, migrations.RunPython.noop)]
```

Use `apps.get_model`, not an import. The class in your code will change, and this file must keep working. Your own `save()` and methods don't exist on it.

## On a live site

For a moment, the old code runs against the new tables. So make changes that both can live with:

1. **Adding:** first the column, then the code that uses it.
2. **Removing:** first the code that uses it, then the column.
3. **Renaming:** add the new one, copy, switch, remove the old one later. A plain rename breaks the copy that's still running.

MySQL can't undo a migration that failed halfway, because it doesn't roll back table changes. PostgreSQL can. With MySQL, keep each migration small.

## Two people, one number

Two branches can both create a `0005_…`. Django then stops with "conflicting migrations". Run `makemigrations --merge`, or delete yours and make it again if it hasn't run anywhere else.

In CI, this fails when somebody forgot to make one:

```bash
python manage.py makemigrations --check --dry-run
```

## In one line

Every change to a table is a file in git, small enough to read and safe for the code that's still running.

---
title: Queries
description: Filtering, following relations, counting and changing, with the SQL each one becomes.
sidebar:
  order: 4
---

A query starts at `Model.objects`. Each step returns a new QuerySet, and **nothing runs until you use the result**.

```python
novels = Book.objects.filter(kind=Book.Kind.NOVEL)     # no query yet
novels = novels.exclude(pages=None).order_by("-pages")  # still none
for book in novels[:10]:                                # one query, with LIMIT 10
    print(book.title)
```

Looping, `list()`, `len()`, `bool()` and printing run it. The result is kept in that QuerySet, so a second loop over the same variable costs nothing. A new `.filter()` or `.all()` makes a new query.

## Asking

| Want | Write |
| --- | --- |
| One, which must exist | `Book.objects.get(pk=3)`. Raises `DoesNotExist` or `MultipleObjectsReturned` |
| The first or `None` | `.filter(...).first()` |
| Is there any? | `.filter(...).exists()` |
| How many? | `.count()` |
| Only some columns | `.values_list("id", "title")` |
| One column as a list | `.values_list("title", flat=True)` |

## Conditions

Two underscores follow a relation or name a comparison:

```python
Book.objects.filter(title__icontains="garden")      # LIKE '%garden%', ignoring case
Book.objects.filter(pages__gte=200, pages__lt=400)  # both must hold
Book.objects.filter(author__name="Amira")           # joins the author table
Book.objects.filter(pk__in=[1, 2, 3])
Loan.objects.filter(returned_at__isnull=True)
```

`filter(a, b)` means AND. For OR and NOT, use `Q`:

```python
from django.db.models import Q

Book.objects.filter(Q(title__icontains=term) | Q(author__name__icontains=term))
Loan.objects.filter(~Q(reader=user))
```

A condition across "many" can give the same row several times. `Author.objects.filter(books__pages__gt=100)` lists an author once for each long book. Add `.distinct()`.

## Numbers from the database

```python
from django.db.models import Avg, Count

Book.objects.aggregate(average=Avg("pages"))      # one dict: {'average': 240.0}

authors = Author.objects.annotate(                # one extra value for each author
    long_books=Count("books", filter=Q(books__pages__gte=300))
).order_by("-long_books")
```

Two `Count`s over two different relations in one query multiply each other. Give both `distinct=True`.

## Changing

```python
book = Book.objects.create(title="Reeds", author=amira)
book.pages = 210
book.save(update_fields=["pages"])       # write only this column

Loan.objects.filter(due__lt=today).update(due=today)   # one UPDATE for all
Book.objects.bulk_create([Book(...), Book(...)])       # one INSERT for all
reader, created = Author.objects.get_or_create(name="Amira")
```

`update()` and `bulk_create()` go straight to the database. They **don't call your `save()`** and don't send signals. If `save()` keeps some fields in step, you have to do that yourself.

`get_or_create` is only safe from duplicates if a unique constraint backs it.

## Change by calculating

```python
from django.db.models import F

Book.objects.filter(pk=3).update(pages=F("pages") + 1)
```

`F` refers to the column, so the database does the sum. Reading the number in Python and saving it back loses a change made by someone else in between.

## When you need SQL

Try the ORM first. For what it can't say, `Book.objects.raw("SELECT … WHERE id = %s", [book_id])` works. Always pass values as the second argument, and never put them into the string yourself: that's how SQL injection happens.

## In one line

A QuerySet is a question you keep refining, and it's sent once you look at the answer.

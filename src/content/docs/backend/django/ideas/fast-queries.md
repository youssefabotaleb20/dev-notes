---
title: Fast queries
description: Finding the page that asks a hundred times, and fixing it with one more word.
sidebar:
  order: 5
---

## The hundred queries

```python
for loan in Loan.objects.all():
    print(loan.book.title)   # one more query for each loan
```

A hundred loans, 101 queries. Every one is fast, so you notice only when there's real data. This is the [N+1 problem](/dev-notes/data/sql/ideas/n-plus-one/), and in Django it hides in templates and in methods too.

| Relation | Use | How it works |
| --- | --- | --- |
| To one: `loan.book`, `loan.book.author` | `select_related("book__author")` | A join in the same query |
| To many: `author.books.all()` | `prefetch_related("books")` | One more query, matched up in Python |

```python
loans = Loan.objects.select_related("book", "reader")
authors = Author.objects.prefetch_related("books")
```

A prefetch is used only by `.all()`. `author.books.filter(...)` asks the database again. To prefetch some of them, use a `Prefetch`:

```python
from django.db.models import Prefetch

long_books = Prefetch("books", queryset=Book.objects.filter(pages__gte=300), to_attr="long_books")
for author in Author.objects.prefetch_related(long_books):
    print(author.name, len(author.long_books))
```

## Seeing the queries

- **django-debug-toolbar** shows them on every page while you develop. Install it on day one.
- `print(queryset.query)` shows the SQL, and `queryset.explain()` shows the database's plan.
- A test can fix the number, so that it can't grow unnoticed:

```python
def test_list_uses_two_queries(self):
    with self.assertNumQueries(2):
        self.client.get("/books/")
```

## Ask for less

- `exists()` instead of `count() > 0` or loading rows to see whether there are any.
- `count()` when you need only the number. If you already have the list, `len()` is free.
- `.only("title")` leaves the other columns out. Reading one of them later costs a query each, so measure first.
- Split long lists into pages. For exports, `.iterator()` doesn't keep all rows in memory.

## Indexes

An index helps the columns you filter and sort by together. Foreign keys and unique fields have one already. Put the column you compare with `=` first:

```python
indexes = [models.Index(fields=["status", "date"])]   # WHERE status = ? AND date >= ?
```

## In one line

Name the relations you'll use before the loop begins, and let a test count the queries.

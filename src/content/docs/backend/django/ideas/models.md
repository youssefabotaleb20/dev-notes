---
title: Models
description: "Describing tables as classes: fields, relations, constraints and methods."
sidebar:
  order: 2
---

```python
from django.conf import settings
from django.db import models


class Author(models.Model):
    name = models.CharField(max_length=120)

    def __str__(self):
        return self.name


class Book(models.Model):
    class Kind(models.TextChoices):
        NOVEL = "novel", "Novel"
        GUIDE = "guide", "Guide"

    title = models.CharField(max_length=200)
    author = models.ForeignKey(Author, on_delete=models.PROTECT, related_name="books")
    kind = models.CharField(max_length=10, choices=Kind.choices, default=Kind.NOVEL)
    pages = models.PositiveIntegerField(null=True, blank=True)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["title"]
        constraints = [
            models.UniqueConstraint(fields=["author", "title"], name="one_title_per_author"),
        ]
        indexes = [models.Index(fields=["kind", "added_at"])]

    def __str__(self):
        return self.title


class Loan(models.Model):
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name="loans")
    reader = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="loans")
    due = models.DateField()
    returned_at = models.DateTimeField(null=True, blank=True)
```

Django adds an `id` by itself. `__str__` is what the admin and the shell show, so always write it.

## null and blank

They answer different questions. `null=True` lets the **database** hold nothing. `blank=True` lets a **form** be left empty. For numbers and dates you usually want both. For text, use only `blank=True`, so that "empty" is always `""` and never sometimes `NULL`.

## Relations

| Field | Means | From the other side |
| --- | --- | --- |
| `ForeignKey` | Many books, one author | `author.books.all()` |
| `OneToOneField` | One profile for each user | `user.profile` |
| `ManyToManyField` | Books and tags, any number each way | `tag.books.all()` |

`related_name` sets the name on the other side. Without it you get `book_set`.

`on_delete` is a decision about your data, so make it on purpose:

- `CASCADE`: delete these too. Right for parts that mean nothing alone.
- `PROTECT`: refuse. Right for anything with history, such as a doctor with past visits.
- `SET_NULL`: keep the row and forget the link. Needs `null=True`.

If a many-to-many link has data of its own, such as a date, write that table as a model. `Loan` above is one.

## Choices

`TextChoices` gives you a name in code, a value in the database and a label for people: `Book.Kind.NOVEL`, `"novel"`, `book.get_kind_display()`.

## Rules in the database

A check in Python can be skipped: by the shell, another program or two requests at once. A **constraint** can't.

```python
models.CheckConstraint(condition=models.Q(pages__gt=0), name="pages_above_zero")
```

A model's `clean()` method is only for forms and the admin. **`save()` doesn't call it.**

## Methods and properties

Put questions about one object on the model:

```python
@property
def is_late(self):
    return self.returned_at is None and self.due < timezone.localdate()
```

You can't filter by a property, because the database has never heard of it. For that, write the condition as a query.

## The user model

Refer to it as `settings.AUTH_USER_MODEL` in models and `get_user_model()` elsewhere. If there's any chance you'll want other fields or login by email, create your own user model **before the first migration**. Changing it later is hard.

## In one line

The model says what the data is, and constraints make it stay true.

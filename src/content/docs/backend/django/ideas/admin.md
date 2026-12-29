---
title: The admin
description: A complete back office for staff, and where to stop.
sidebar:
  order: 10
---

```python
from django.contrib import admin

from .models import Author, Book


class BookInline(admin.TabularInline):
    model = Book
    extra = 0


@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    search_fields = ["name"]
    inlines = [BookInline]


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ["title", "author", "kind", "added_at"]
    list_filter = ["kind"]
    search_fields = ["title", "author__name"]
    list_select_related = ["author"]
    autocomplete_fields = ["author"]
    readonly_fields = ["added_at"]
```

| Setting | Why |
| --- | --- |
| `list_display` | Columns. Can include your own methods |
| `list_select_related` | Stops one query for each row |
| `autocomplete_fields` | A search box. A normal list with 5,000 authors would freeze the page |
| `readonly_fields` | Shown and not editable |
| `inlines` | Edit the parts on the page of the whole |

## A button for many rows

```python
@admin.action(description="Mark as returned")
def mark_returned(self, request, queryset):
    count = queryset.filter(returned_at=None).update(returned_at=timezone.now())
    self.message_user(request, f"{count} loan(s) returned.")
```

Then add `actions = ["mark_returned"]`. Remember that `update()` skips `save()`. If a rule lives in `save()` or a service, loop over the rows and call it.

## Where to stop

The admin is for **people you trust** who understand the data. It isn't for customers, and it isn't good at a process with steps. When you find yourself changing its templates, build a page of your own.

To protect it: strong passwords, few superusers, permissions through groups, and logins limited where you can.

## In one line

Register your models on the first day, and build your own staff page only once people need a process and not a table.

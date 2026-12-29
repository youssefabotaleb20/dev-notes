---
title: Templates
description: Showing data, sharing one layout, and staying safe from other people's HTML.
sidebar:
  order: 7
---

```html
<!-- templates/base.html -->
<title>{% block title %}Library{% endblock %}</title>
{% for message in messages %}<p class="{{ message.tags }}">{{ message }}</p>{% endfor %}
<main>{% block content %}{% endblock %}</main>
```

```html
<!-- templates/library/book_list.html -->
{% extends "base.html" %}
{% block title %}Books{% endblock %}
{% block content %}
  {% for book in books %}
    <h2><a href="{% url 'library:book_detail' book.pk %}">{{ book.title }}</a></h2>
    <p>{{ book.author }}, added {{ book.added_at|date:"j F Y" }}</p>
  {% empty %}
    <p>No books yet.</p>
  {% endfor %}
{% endblock %}
```

`{{ }}` shows something and `{% %}` does something. The dot tries a dict key, then an attribute, then a list position, and calls it if it can be called without arguments. **A name that doesn't exist shows nothing**, without an error, so check spelling first when something is missing.

## Useful filters

| Write | For |
| --- | --- |
| `{{ text\|linebreaks }}` | Paragraphs from plain text |
| `{{ price\|floatformat:2 }}` | Two decimals |
| `{{ n }} book{{ n\|pluralize }}` | 1 book, 2 books |
| `{{ note\|default:"None" }}` | A replacement when it's empty |
| `{{ when\|timesince }}` | 3 days, 2 hours |
| `{{ text\|truncatewords:20 }}` | A short version |

`{% include "library/_card.html" with book=book %}` puts one template in another. For logic, write a small tag in `templatetags/`, or better, work it out in the view.

## Safety

Django escapes everything in `{{ }}`. If somebody names a book `<script>…`, the page shows the text and doesn't run it. `|safe` turns that off, so never use it on anything a person typed.

**Data for JavaScript** needs its own way, because escaping for HTML isn't right inside a script:

```html
{{ days|json_script:"days-data" }}
<script>
  const days = JSON.parse(document.getElementById('days-data').textContent);
</script>
```

## Queries hide here

`{{ book.author.name }}` in a loop can run a query each time, and `{{ author.books.count }}` always does. The template looks innocent. [Fast queries](/dev-notes/backend/django/ideas/fast-queries/) shows how to load them first.

## In one line

Keep decisions in the view, let the template show them, and never mark a visitor's text as safe.

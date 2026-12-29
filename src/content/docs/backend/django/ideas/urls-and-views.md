---
title: URLs and views
description: Connecting an address to a function, reading the request, and choosing the answer.
sidebar:
  order: 6
---

```python
# library/urls.py
from django.urls import path

from . import views

app_name = "library"
urlpatterns = [
    path("", views.book_list, name="book_list"),
    path("books/<int:pk>/", views.book_detail, name="book_detail"),
    path("books/<int:pk>/borrow/", views.borrow, name="borrow"),
]
```

```python
# config/urls.py
urlpatterns = [
    path("admin/", admin.site.urls),
    path("accounts/", include("django.contrib.auth.urls")),
    path("", include("library.urls")),
]
```

`<int:pk>` accepts only digits and passes a number. Never write an address by hand elsewhere. Ask for it by name, and you can change it in one place: `reverse("library:book_detail", args=[3])` in Python, `{% url 'library:book_detail' 3 %}` in a template.

## A view

```python
def book_detail(request, pk):
    book = get_object_or_404(Book.objects.select_related("author"), pk=pk)
    return render(request, "library/book_detail.html", {"book": book})
```

`get_object_or_404` is right whenever the id comes from the address. A plain `.get()` would turn a wrong link into a server error.

## A view that changes something

```python
@login_required
@require_POST
def borrow(request, pk):
    book = get_object_or_404(Book, pk=pk)
    try:
        lend(book=book, reader=request.user)
    except LoanError as exc:
        messages.error(request, str(exc))
    else:
        messages.success(request, f"{book.title} is yours for two weeks.")
    return redirect("library:book_detail", pk=pk)
```

- **Changes need POST.** Browsers, previews and search engines open links on their own.
- **Redirect after a successful POST.** Otherwise reloading the page sends it again.
- `messages` survive the redirect and are shown once.

## The request

| Write | Get |
| --- | --- |
| `request.method` | `"GET"`, `"POST"` |
| `request.GET.get("page", "1")` | From the address after `?`. Always text |
| `request.POST` | Form fields. Go through a form instead |
| `request.FILES` | Uploads |
| `request.user` | The user, or an anonymous one |
| `request.session["key"]` | Kept for this visitor between requests |
| `request.headers.get("Authorization")` | A header |
| `json.loads(request.body)` | A JSON body |

Text from the address can be anything. Handle the value that's missing, the one that makes no sense, and the one that's **almost** right, like 31 February.

## Class-based views

Django has classes for common pages. This is a list with pages, in five lines:

```python
class BookList(ListView):
    queryset = Book.objects.select_related("author")
    paginate_by = 20
    template_name = "library/book_list.html"
```

They're short when the page is ordinary. Once you override several methods to bend one, a function is easier to read. Both can live in one project.

## Middleware

Middleware wraps every request, in the order listed in the settings on the way in and the reverse on the way out. Order matters: authentication needs the session first. You rarely write one, but it's the place for things like a request id in every log line.

## In one line

A view finds the thing, calls the rule, and either renders a page or redirects.

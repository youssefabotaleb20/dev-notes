---
title: Forms
description: Checking what people send, showing what's wrong, and saving it.
sidebar:
  order: 8
---

A form does three jobs: it draws the fields, checks what comes back, and turns text into Python values.

```python
from django import forms


class LoanForm(forms.Form):
    due = forms.DateField(widget=forms.DateInput(attrs={"type": "date"}))
    note = forms.CharField(max_length=200, required=False)

    def clean_due(self):                       # one field
        due = self.cleaned_data["due"]
        if due <= timezone.localdate():
            raise forms.ValidationError("Pick a day after today.")
        return due

    def clean(self):                           # several fields together
        data = super().clean()
        if data.get("due") and data["due"].weekday() == 4 and not data.get("note"):
            raise forms.ValidationError("We're closed on Fridays. Say how you'll return it.")
        return data
```

In `clean`, use `.get()`: a field that failed its own check isn't in the data any more. **`clean_due` must return the value**, or the field becomes `None`.

## In the view

```python
def new_loan(request, pk):
    book = get_object_or_404(Book, pk=pk)
    form = LoanForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        lend(book=book, reader=request.user, due=form.cleaned_data["due"])
        return redirect("library:book_detail", pk=pk)
    return render(request, "library/new_loan.html", {"form": form, "book": book})
```

There's no `else` for errors. A form that failed falls through to the same `render`, with the text people typed and the messages beside the fields.

```html
<form method="post">
  {% csrf_token %}
  {{ form.as_div }}
  <button>Borrow</button>
</form>
```

Add `enctype="multipart/form-data"` for files, and pass `request.FILES` as the second argument. Without it, the upload is silently missing.

## Forms from a model

```python
class BookForm(forms.ModelForm):
    class Meta:
        model = Book
        fields = ["title", "author", "kind", "pages"]
```

`form.save()` creates the object. To edit one, pass `instance=book`. To add something the visitor mustn't choose:

```python
loan = form.save(commit=False)
loan.reader = request.user
loan.save()
```

**List the fields by name.** With `fields = "__all__"`, a field you add next year, such as `is_approved`, becomes editable by everyone.

## CSRF

Another site could contain a hidden form that posts to yours, and the visitor's browser would send their login cookie with it. `{% csrf_token %}` adds a value the other site can't know. A 403 "CSRF verification failed" nearly always means that the tag is missing, or that the site's address isn't in `CSRF_TRUSTED_ORIGINS`. Don't solve it with `@csrf_exempt`.

## In one line

Never read `request.POST` directly: let a form turn it into values you can trust.

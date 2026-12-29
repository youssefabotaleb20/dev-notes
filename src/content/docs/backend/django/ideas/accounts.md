---
title: Accounts and permissions
description: Logging in, signing up, and the check that's most often forgotten.
sidebar:
  order: 9
---

`path("accounts/", include("django.contrib.auth.urls"))` gives you login, logout and password reset. You write the templates in `registration/`, for instance `registration/login.html`. Logging out must be a POST.

```python
LOGIN_URL = "login"
LOGIN_REDIRECT_URL = "library:book_list"
LOGOUT_REDIRECT_URL = "library:book_list"
```

Passwords are stored as slow, salted hashes. Create users with `create_user(...)`. Setting `user.password = "text"` stores the text itself, and that account can never log in.

## Signing up

```python
def signup(request):
    form = UserCreationForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        user = form.save()
        login(request, user)
        return redirect("library:book_list")
    return render(request, "registration/signup.html", {"form": form})
```

## Two different questions

**Who are you?** `@login_required` answers that one and nothing more.

**Is this yours?** This is the one people forget. Without it, changing the number in the address opens someone else's data.

```python
@login_required
def loan_detail(request, pk):
    loan = get_object_or_404(Loan, pk=pk, reader=request.user)   # not just pk=pk
    ...
```

Someone else's loan gives a 404, the same answer as one that doesn't exist. That way nobody learns which numbers are real. Write a test for this on every page with an id in its address.

## Staff and permissions

| Check | Means |
| --- | --- |
| `user.is_authenticated` | Logged in |
| `user.is_staff` | May enter the admin |
| `user.is_superuser` | May do everything |
| `user.has_perm("library.change_book")` | Has this permission, directly or through a group |

Django creates add, change, delete and view permissions for each model. Give them to **groups** such as "Front desk", and put people in groups.

```python
@permission_required("library.change_book", raise_exception=True)
def edit_book(request, pk): ...
```

A hidden button isn't protection. The check belongs in the view.

## Redirects after login

`?next=/books/3/` sends people back to where they were. Django's own login view checks that it stays on your site. **If you read `next` yourself, check it yourself** with `url_has_allowed_host_and_scheme`. Otherwise a link to your site can send people to a copy of it that collects passwords.

## In one line

Check who it is, then check that the thing belongs to them, in the query itself.

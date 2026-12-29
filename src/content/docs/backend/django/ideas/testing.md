---
title: Testing
description: Tests with a real database that's clean every time, a pretend browser and a pretend mailbox.
sidebar:
  order: 12
---

```python
from django.test import TestCase
from django.urls import reverse


class BorrowTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.author = Author.objects.create(name="Amira")
        cls.book = Book.objects.create(title="Reeds", author=cls.author)
        cls.sara = User.objects.create_user("sara", password="long-pass-1")

    def test_must_log_in(self):
        url = reverse("library:borrow", args=[self.book.pk])
        self.assertRedirects(self.client.post(url), f"{reverse('login')}?next={url}")

    def test_borrowing_creates_a_loan(self):
        self.client.force_login(self.sara)
        response = self.client.post(reverse("library:borrow", args=[self.book.pk]), follow=True)
        self.assertContains(response, "is yours")
        self.assertEqual(self.sara.loans.count(), 1)
```

```bash
python manage.py test                     # everything
python manage.py test library.tests.BorrowTests.test_must_log_in
python manage.py test --keepdb --parallel  # faster
```

Django creates a separate test database. Every test runs in a transaction that's undone afterwards, so none can disturb another.

## What to test

1. **The rules**, by calling the service directly: a book that's out can't be lent.
2. **The borders:** not logged in, someone else's object, a wrong date in the address.
3. **One path through each page**, to see that it renders at all.

Don't test that Django works, for example that `CharField` has a maximum length.

## Useful tools

| Tool | For |
| --- | --- |
| `self.client.force_login(user)` | Skipping the login form |
| `mail.outbox` | Emails "sent" during the test |
| `self.captureOnCommitCallbacks(execute=True)` | Running `on_commit`, which never fires inside a `TestCase` |
| `self.assertNumQueries(3)` | Keeping N+1 away |
| `override_settings(DEBUG=True)` | Another setting for one test |
| `mock.patch("library.emails.send_mail")` | Replacing something outside. Patch the name **where it's used** |
| `call_command("send_reminders")` | Testing a command |

`TransactionTestCase` really commits. You need it for tests with threads and locks. It's much slower, so use it only there.

## Test on your real database

SQLite is fast and forgiving. It ignores `select_for_update`, and it's looser about lengths and types. Run the tests in CI on what you use in production.

pytest works too, with `pytest-django` and `@pytest.mark.django_db`.

## In one line

Test the rules directly and the borders through the client, on the database you really use.

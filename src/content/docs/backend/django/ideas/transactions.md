---
title: Transactions
description: Several changes that succeed or fail together, and two people who want the same thing.
sidebar:
  order: 11
---

By default each query is saved at once. If the third of four fails, the first two stay. `atomic` makes a group:

```python
from django.db import transaction


@transaction.atomic
def move_loan(loan, to_reader):
    loan.returned_at = timezone.now()
    loan.save(update_fields=["returned_at"])
    return Loan.objects.create(book=loan.book, reader=to_reader, due=loan.due)
```

An exception that **leaves** the block undoes everything in it. If you catch it inside, Django sees nothing wrong and saves.

After a database error in the middle of a block, no more queries work until the block ends. Put a small `atomic` around the step that may fail, and catch the error outside that one:

```python
try:
    with transaction.atomic():
        Loan.objects.create(...)
except IntegrityError:
    ...   # the outer transaction is still fine
```

## Two people at once

Reading "it's free" and then writing "it's mine" leaves a gap. Three ways to close it:

**Lock the row.** The second request waits here until the first one has finished:

```python
with transaction.atomic():
    book = Book.objects.select_for_update().get(pk=pk)
    if book.loans.filter(returned_at=None).exists():
        raise LoanError("That book is already out.")
    Loan.objects.create(book=book, reader=user, due=due)
```

It works only inside `atomic`. When you lock two rows, always do it in the same order everywhere. SQLite ignores row locks, so test this on your real database.

**Put the condition in the update.** Good for claiming something, with no lock to hold:

```python
claimed = Loan.objects.filter(pk=pk, returned_at=None).update(returned_at=timezone.now())
if not claimed:
    ...   # somebody was faster
```

**Let a constraint refuse it.** Always the last line of defence, whatever else you do. Catch `IntegrityError` and turn it into a sentence.

## Emails wait until it's saved

An email can't be taken back. If you send it inside the transaction and a later step fails, somebody has a confirmation for nothing.

```python
transaction.on_commit(lambda: send_receipt(loan))
```

It also runs outside the lock, so nobody waits for your mail server.

## In one line

Group what belongs together, lock or claim before you decide, and send messages after the commit.

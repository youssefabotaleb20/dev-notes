---
title: Conversations
description: The model forgets everything, so your code keeps the history and decides what to send.
sidebar:
  order: 3
---

```python
messages = []


def ask(question: str) -> str:
    messages.append({"role": "user", "content": question})
    response = client.messages.create(model=MODEL, max_tokens=2000, messages=messages)
    messages.append({"role": "assistant", "content": response.content})
    return "".join(b.text for b in response.content if b.type == "text")


ask("My appointment is on Tuesday.")
ask("Which day did I say?")   # works only because the first two messages are sent again
```

Add the **whole** `response.content`, not just its text. It can contain tool requests and thinking that the next request needs.

## Longer means dearer

Every question sends everything before it. The tenth question pays for the first nine again. Three ways to keep that under control:

| Way | Good for | Loses |
| --- | --- | --- |
| Cache the beginning | Any longer chat | Nothing |
| Send only the last few turns | Simple support chats | What was said early on |
| Summarise old turns | Long work on one thing | Details |

Both providers can do the summary for you. Look for "compaction" in their docs.

A new subject deserves a new conversation. Old material doesn't only cost money, it distracts.

## Keep it valid

A failure in the middle can leave a history that the API refuses: a tool request without a result, for example. Remember where the turn began, and go back there if it doesn't finish.

```python
checkpoint = len(messages)
try:
    ask(question)
except Exception:
    del messages[checkpoint:]
    raise
```

## Who keeps it

| Kept by | Good | Watch out |
| --- | --- | --- |
| The browser | Nothing stored on your server | The visitor can change it. Check the shape, and never keep a price or a permission in it |
| Your database | People can come back to it | It's personal data now. Decide when to delete it |
| The provider | Less to send | It depends on their rules, and you still pay for old tokens |

With OpenAI's Responses API, `previous_response_id` continues an earlier answer, and responses are stored by default. Pass `store=False` if you don't want that.

## Facts about the person

Things like a name or a language belong in a small record of your own that you add to each conversation. Don't hope that they'll be found in an old chat.

## In one line

The history is a list you own: send all of it, keep it valid, and shorten it on purpose.

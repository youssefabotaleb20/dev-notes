---
title: When it fails
description: "Two kinds of failure: requests that raise an error, and answers that arrive but aren't usable."
sidebar:
  order: 9
---

## The request failed

| Error | Means | Do |
| --- | --- | --- |
| 400 | Something in the request is wrong | Fix it. Trying again won't help |
| 401, 403 | The key is wrong, or isn't allowed to use this | Tell the owner of the key |
| 413 | Too large | Send less |
| 429 | Too many requests, or no credit left | Wait, or top up |
| 500, 529 | The provider is in trouble or overloaded | Wait and try again |

```python
try:
    response = client.messages.create(...)
except anthropic.AuthenticationError:
    message = "The API key was rejected."
except anthropic.RateLimitError:
    message = "It's busy right now. Try again in a minute."
except anthropic.APIStatusError as exc:
    log.warning("API error %s: %s", exc.status_code, exc.message)
    message = "Something went wrong. Please try again."
except anthropic.APIConnectionError:
    message = "Couldn't reach the service."
```

The order matters, from the special to the general. The SDKs already try again twice when that can help, with a growing pause, so **don't write your own loop around them**. Set `timeout` and `max_retries` to suit your feature: a person won't wait ten minutes.

One trap: OpenAI uses 429 for an empty account as well. Look at the error's `code`, because waiting won't fix `insufficient_quota`.

## The answer isn't usable

These come with status 200, so no error is raised:

| `stop_reason` | Means | Do |
| --- | --- | --- |
| `end_turn` | Finished | Use it |
| `tool_use` | Wants a tool | Run it and go on |
| `max_tokens` | Cut off | Say so, raise the limit, or ask for less. **Never run a tool request from it**, because it may be incomplete |
| `refusal` | Declined | Tell the person politely. Some filters are too careful, so offer another way to ask |

A finished answer can also be empty or wrong. Structure is checked by a schema, and truth by sources and people.

## What the person sees

Say what happened and what they can do. Keep what they typed. And don't show the provider's message, because it can contain details of your request.

If the feature isn't essential, let the page work without it. A summary that's missing shouldn't take the document with it.

## In one line

Check the error's type, then check the reason it stopped, and only then read the text.

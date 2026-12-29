---
title: Cost and speed
description: Counting tokens, caching the beginning, and picking the smallest model that does the job.
sidebar:
  order: 8
---

You pay for tokens in and tokens out, and those out cost about five times as much. A token is roughly four characters of English. Arabic and code need more tokens for the same length.

```python
count = client.messages.count_tokens(model=MODEL, messages=messages)
print(count.input_tokens)
```

Write down `response.usage` for every request from the first day, together with which feature it was for. Without that you'll be guessing.

## Work it out before you build

A support chat with 1,000 conversations a day, 6 questions in each, about 3,000 tokens in and 300 out for each question:

```python
questions = 1_000 * 6
price_in, price_out = 2.00, 10.00  # dollars for a million tokens, an example price

day = questions * (3_000 * price_in + 300 * price_out) / 1_000_000
print(f"${day:.0f} a day, ${day * 30:,.0f} a month")  # → $54 a day, $1,620 a month
```

Two thirds of that is input, and most of the input is the same each time. That's what caching is for.

## Caching

The provider can keep the beginning of a request, and reading it again costs a tenth or less. With Claude you ask for it, and `cache_control` on the request is the simplest way. OpenAI does it by itself.

It compares from the start and stops at the **first difference**. So:

- Put what never changes first: tools, system prompt, documents.
- Put what changes last: the question.
- **No date, name or random id in the system prompt.** One such line at the top makes everything after it new.
- Write JSON with sorted keys, so that the same data gives the same text.

Check it with `usage.cache_read_input_tokens`. If that stays 0, something at the beginning changes, or the text is too short to be kept. Entries are gone after some minutes without use.

## Choosing a model

Begin with a strong one, to see whether the task is possible at all. When it works and you have [tests](/dev-notes/ai/ai-apis/ideas/testing-answers/), try the smaller ones and keep the smallest that passes. Sorting messages needs much less than reviewing a contract.

Then look at the effort setting. A strong model at low effort is sometimes cheaper than a weak one that has to try twice. Compare the cost of a **finished task**, not of one request.

## Making it feel faster

1. Stream it.
2. Ask for shorter answers. Output takes most of the time.
3. Send several independent questions at once.
4. Use a smaller model or less effort for the easy steps.

## Limits that protect you

Set a spending limit in the provider's console, a limit per user in your app, and a limit on rounds in every tool loop. A bug in a loop can spend a month's money in a night.

## In one line

Keep the beginning identical, the answers short, and use the smallest model that passes your tests.

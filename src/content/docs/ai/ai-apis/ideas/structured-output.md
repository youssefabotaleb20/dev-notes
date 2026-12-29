---
title: Structured output
description: Getting data that fits a schema, so that code can use it.
sidebar:
  order: 5
---

"Answer in JSON" usually works, until one day there's a friendly sentence in front of it. With a schema, the API makes the answer fit:

```python
from typing import Literal

from pydantic import BaseModel, Field


class Ticket(BaseModel):
    topic: Literal["billing", "booking", "medical", "other"]
    urgent: bool = Field(description="True only if someone's health is at risk today")
    summary: str
    phone: str | None = Field(description="As written in the message, or null")


response = client.messages.parse(
    model=MODEL,
    max_tokens=2000,
    system="Sort messages for a clinic's front desk.",
    messages=[{"role": "user", "content": message}],
    output_format=Ticket,
)
if response.stop_reason != "end_turn":
    raise RuntimeError(f"No usable answer: {response.stop_reason}")
ticket = response.parsed_output
```

With OpenAI it's `client.responses.parse(..., text_format=Ticket)` and `response.output_parsed`.

## The right shape isn't the right answer

The schema promises that `topic` is one of the four. It doesn't promise that it's the correct one. So:

- **Give a way out.** `other` and `null` let the model say that it doesn't know. Without them it must invent something.
- **Describe the fields.** The descriptions are part of the prompt. Say where the line is, as with `urgent`.
- **Use choices, not free text**, wherever your code will compare.
- **Check what the schema can't**, in code: does the order number exist, is the end after the start?

## When it still fails

An answer that was cut off by `max_tokens` isn't complete JSON. A refusal isn't JSON at all. That's why the code looks at the stop reason first.

## Many at once

For ten thousand old messages, use the **batch API**. Results arrive later, at about half the price. Give each request an id, because the answers come back in any order.

## In one line

Let the schema fix the shape, give every field a way to say "unknown", and check the meaning yourself.

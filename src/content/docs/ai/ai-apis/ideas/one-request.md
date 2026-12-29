---
title: One request
description: The smallest program that talks to a model, and how to read what comes back.
sidebar:
  order: 1
---

```bash
python -m pip install anthropic
export ANTHROPIC_API_KEY=…     # from the provider's console. Never in the code
```

```python
import anthropic

MODEL = "claude-opus-5-6"  # check the provider's list for the current ones

client = anthropic.Anthropic()  # finds the key in the environment

response = client.messages.create(
    model=MODEL,
    max_tokens=2000,
    system="You help the front desk of a clinic. Answer in one short paragraph.",
    messages=[{"role": "user", "content": "How do I explain a missed appointment fee?"}],
)

for block in response.content:
    if block.type == "text":
        print(block.text)
print(response.stop_reason, response.usage.input_tokens, response.usage.output_tokens)
```

## What goes in

| Part | What it's for |
| --- | --- |
| `model` | Which one. Larger ones reason better, smaller ones are quicker and cheaper |
| `max_tokens` | A hard stop. The model doesn't know about it, so a low number cuts sentences off |
| `system` | Who it is and how it should behave |
| `messages` | The conversation so far, beginning with the user |

## What comes out

`content` is a **list of blocks**, not a string: text, a request to use a tool, or the model's thinking. Look at `type` before you read a block. Taking `content[0].text` works in the first example and breaks later.

`stop_reason` says why it ended. `end_turn` means that it was finished. The others are in [When it fails](/dev-notes/ai/ai-apis/ideas/errors/).

## Thinking

Newer models can work through a problem before they answer. On Claude you choose how much with `output_config={"effort": "low"}` up to `"max"`. More effort costs more tokens and time. Start in the middle, and raise it only if a test shows that it helps.

Older guides tell you to set `temperature`. Newer models from both providers often don't accept it. Say what you want in the prompt.

## The same with OpenAI

```python
from openai import OpenAI

client = OpenAI()  # OPENAI_API_KEY

response = client.responses.create(
    model="gpt-6.3-astra",
    instructions="You help the front desk of a clinic. Answer in one short paragraph.",
    input="How do I explain a missed appointment fee?",
)
print(response.output_text)
```

This is the Responses API, which OpenAI recommends for new projects. Many projects, Quill included, use the older Chat Completions API: `client.chat.completions.create(model=..., messages=[...])`. It's still supported.

## In one line

Send instructions and messages, read the blocks by type, and look at the reason it stopped.

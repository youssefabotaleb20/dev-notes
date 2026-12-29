---
title: AI API cheat sheet
description: Requests, reasons for stopping and decisions on one page. Checked in December 2026.
sidebar:
  label: Cheat sheet
---

## Claude and OpenAI side by side

| | Claude (Messages) | OpenAI (Responses) |
| --- | --- | --- |
| Call | `client.messages.create` | `client.responses.create` |
| Instructions | `system=` | `instructions=` |
| Conversation | `messages=[…]` | `input=[…]`, or `previous_response_id=` |
| Length | `max_tokens=` (required) | `max_output_tokens=` |
| Text | Blocks with `type == "text"` | `response.output_text` |
| Schema | `messages.parse(output_format=Model)` | `responses.parse(text_format=Model)` |
| Tool request | Block `tool_use`: `id`, `name`, `input` | Item `function_call`: `call_id`, `name`, `arguments` (text) |
| Tool result | `tool_result` with `tool_use_id` | `function_call_output` with `call_id` |
| Effort | `output_config={"effort": "medium"}` | `reasoning={"effort": "medium"}` |
| Stream | `with client.messages.stream(…)` | `stream=True` |
| Stored? | No history is kept for you | By default. `store=False` turns it off |

## Why it stopped (Claude)

| `stop_reason` | Next |
| --- | --- |
| `end_turn` | Use the answer |
| `tool_use` | Run the tools, send all results in one message |
| `max_tokens` | Cut off. Don't run tools from it |
| `refusal` | Tell the person |
| `pause_turn` | A tool on the provider's side needs more time. Send the answer back to go on |

## Order of a request

Tools, system prompt, documents, history, question. Same first, changing last.

## Quick decisions

| Question | Answer |
| --- | --- |
| Can code do it? | Then code does it |
| JSON needed? | A schema, never "answer in JSON" |
| It needs live data? | A tool |
| One document? | Send it whole |
| Many documents? | Search first |
| A big table? | Describe it, and give it a query tool |
| Nobody's waiting? | The batch API, about half the price |
| It sends, pays or deletes? | A person confirms |
| Same steps every time? | Ordinary code with single requests, not an agent |

## Before it goes live

Key on the server, limits per visitor and on spending, a limit on rounds, input checked, output escaped, usage logged without contents, an eval that passes, and a page that works when the API doesn't.

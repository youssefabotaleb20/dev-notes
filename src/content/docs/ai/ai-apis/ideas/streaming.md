---
title: Streaming
description: Showing the answer while it's being written, all the way to the browser.
sidebar:
  order: 4
---

A long answer can take half a minute. Streamed, the first words arrive in a second or two. The total time is the same, and it feels completely different.

```python
with client.messages.stream(
    model=MODEL,
    max_tokens=16000,
    messages=[{"role": "user", "content": "Explain database indexes to a beginner."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    message = stream.get_final_message()

print(message.stop_reason, message.usage.output_tokens)
```

`get_final_message()` puts the pieces together, so you still get the complete message for the history. Use streaming for any long answer, even without a person watching, because an ordinary request may run into a time limit.

## Through your server

The key stays on the server, so your server passes the pieces on. **Server-sent events** are the simplest way: plain text, one event after another, over a normal response.

```python
@app.post("/api/ask")
def ask(body: Question):
    def events():
        with client.messages.stream(
            model=MODEL, max_tokens=16000, messages=[{"role": "user", "content": body.text}]
        ) as stream:
            for text in stream.text_stream:
                yield f"data: {json.dumps({'type': 'text', 'text': text})}\n\n"
        yield 'data: {"type": "done"}\n\n'

    return StreamingResponse(
        events(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
```

- Wrap each piece in JSON. A line break in the text would otherwise end the event.
- Give events a **type**. Later you'll want to send tables, sources and errors as well.
- `X-Accel-Buffering: no` tells nginx not to collect the pieces and send them all at the end.

## In the browser

`EventSource` can only send GET requests, so for a question use `fetch` and read the body:

```js
const response = await fetch('/api/ask', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: question }),
});
const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
let buffer = '';
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  buffer += value;
  const events = buffer.split('\n\n');
  buffer = events.pop(); // the last one may be incomplete
  for (const event of events) show(JSON.parse(event.slice('data: '.length)));
}
```

The buffer matters. Pieces are cut anywhere, even in the middle of an event.

## What gets harder

- **Errors come late.** The status is already 200 when something fails halfway, so send an error event and show it.
- **People leave.** When the browser closes the connection, stop the request, or you pay for words that nobody reads.
- **Checking comes too late.** You can't take back a sentence. If an answer must be checked first, don't stream it.

## In one line

Stream to people, give each event a type, and expect it to stop halfway.

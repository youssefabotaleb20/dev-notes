---
title: Documents and search
description: Answering from your own files, with sources, when there's one document and when there are thousands.
sidebar:
  order: 7
---

## One document: send it

If it fits, put the whole thing in the request. It's the simplest way and often the best, because nothing can be missed.

```python
import base64
from pathlib import Path

pdf = base64.standard_b64encode(Path("contract.pdf").read_bytes()).decode()

response = client.messages.create(
    model=MODEL,
    max_tokens=4000,
    messages=[{
        "role": "user",
        "content": [
            {
                "type": "document",
                "source": {"type": "base64", "media_type": "application/pdf", "data": pdf},
                "title": "Contract",
                "citations": {"enabled": True},
                "cache_control": {"type": "ephemeral"},
            },
            {"type": "text", "text": "When can either side end this contract?"},
        ],
    }],
)
```

The document comes **before** the question. With `citations`, the answer says which passage and page each statement is from, and the quote is taken from the document and not written by the model. OpenAI has no such feature for a file in the request, so ask for page numbers in the prompt, and remember that those can be wrong.

Images work the same way, with `"type": "image"`. Models read screenshots, forms and charts well. They're less reliable at counting and at exact positions.

## A table: don't send it, query it

A model reading 10,000 rows is slow, dear and bad at adding up. Send a **description** of the table: columns, types, ranges and a few rows. Then give it a tool that filters and adds up. The model chooses the question and code works out the number.

## Thousands of documents: search first

This is called **RAG**, retrieval-augmented generation. It means: find the few passages that matter, and send only those.

1. **Cut** the documents into passages of a few paragraphs, along their headings. Keep the title and the section with each.
2. **Index** them. Ordinary full-text search finds exact words. An **embedding** turns text into numbers so that similar meanings are close, which finds "cancel" when the text says "terminate". Using both is best.
3. **Search** with the question, and take the best five to twenty.
4. **Answer** from those only, naming the source.

```python
# With PostgreSQL and pgvector: the ten passages closest in meaning, in this customer's documents only
rows = db.execute(
    "SELECT title, body FROM passages WHERE customer_id = %s ORDER BY embedding <=> %s LIMIT 10",
    (customer_id, question_embedding),
)
```

**When the answers are bad, look at the search first.** Print what was found. If the right passage isn't there, no prompt can help.

And check permissions **in the search**, as `customer_id` does above. Whatever the model has seen, it can repeat.

Often it's enough to give the model a search tool. It can then search again with better words.

## In one line

Send it whole if it fits, query it if it's a table, and search first if it's a library.

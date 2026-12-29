---
title: Testing answers
description: A small set of examples and a score, so that you know whether a change helped.
sidebar:
  order: 11
---

A prompt that looks better on one example can be worse on ten others. The answer is a set of examples with a score, called an **eval**. Thirty good ones are plenty to begin with.

1. **Collect** real inputs: ordinary ones, difficult ones, and each one that ever went wrong.
2. **Write down** what a good answer must contain. If two people disagree, the task isn't clear yet.
3. **Score** each answer with code where possible.
4. **Run it** before and after every change to a prompt, a model or a tool.

```python
cases = [
    ("My knee is swollen and I can't breathe well", {"topic": "medical", "urgent": True}),
    ("Can I move Tuesday to Thursday?", {"topic": "booking", "urgent": False}),
    ("You charged me twice", {"topic": "billing", "urgent": False}),
]


def classify(text):  # stands in for the request to the model
    return {"topic": "billing" if "charged" in text else "booking", "urgent": "breathe" in text}


passed = 0
for text, expected in cases:
    got = classify(text)
    ok = got == expected
    passed += ok
    if not ok:
        print("WRONG:", text, got)
print(f"{passed}/{len(cases)}")
# → WRONG: My knee is swollen and I can't breathe well {'topic': 'booking', 'urgent': True}
# → 2/3
```

## How to score

| Way | For |
| --- | --- |
| Equal | Categories, numbers, extracted facts |
| Contains, or doesn't | "Mentions the 14 days", "names no price" |
| A schema or a test run | Structure and code |
| Another model with clear criteria | Tone, completeness. Check it against your own judgement first |
| A person | The final word, on a sample |

Ask a judging model precise questions, such as "Does the answer name the deadline? Yes or no". "Rate from 1 to 10" gives numbers that mean nothing.

**Not all mistakes are equal.** Marking an emergency as ordinary is far worse than the reverse, so count those separately.

## Ordinary tests too

Your own code around the model needs normal tests: the tool loop, the checks, the error messages. Use a fake client that returns prepared answers. These tests are quick, free and always give the same result, so they run in CI. The eval costs money and varies a little, so run it when something about the prompt or the model changes.

## After it's live

Keep an eye on thumbs up and down, on questions that are asked twice, and on people who give up. Each bad answer becomes a new example.

## In one line

Collect thirty real examples, score them the same way each time, and change one thing at a time.

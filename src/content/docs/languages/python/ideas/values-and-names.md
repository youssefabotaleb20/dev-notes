---
title: Values and names
description: Sharing, copying, comparing, and which values count as false.
sidebar:
  order: 2
---

## Assigning never copies

```python
prices = [10, 20]
same = prices
same.append(30)
print(prices)  # → [10, 20, 30]

copy = prices.copy()
copy.append(40)
print(prices)  # → [10, 20, 30]
```

Strings, numbers and tuples can't be changed, so sharing them is harmless. Lists, dicts, sets and most objects can.

`.copy()` copies one level. For everything inside as well, use `copy.deepcopy`.

```python
grid = [[0] * 3] * 2
grid[0][0] = 1
print(grid)  # → [[1, 0, 0], [1, 0, 0]]

grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 1
print(grid)  # → [[1, 0, 0], [0, 0, 0]]
```

`* 2` repeated the same inner list. The comprehension makes a new one each time.

## Equal or the same

`==` asks whether two things have the same value. `is` asks whether they're one object. Use `is` for `None` and almost nothing else.

```python
a = [1, 2]
b = [1, 2]
print(a == b, a is b)  # → True False

result = None
print(result is None)  # → True
```

## What counts as false

`False`, `None`, `0`, `0.0`, `""`, and every empty collection. So `if items:` means "if there are any".

Be careful when zero or an empty string is a real answer:

```python
def label(discount=None):
    if discount:
        return f"{discount}% off"
    return "no discount set"


def better_label(discount=None):
    if discount is not None:
        return f"{discount}% off"
    return "no discount set"


print(label(0))  # → no discount set
print(better_label(0))  # → 0% off
```

`or` has the same trap: `limit or 50` turns a limit of 0 into 50.

## Numbers

Whole numbers have no size limit. Division with `/` always gives a float, and `//` rounds **down**, which matters below zero.

```python
print(7 / 2, 7 // 2, -7 // 2, 7 % 3)  # → 3.5 3 -4 1
print(0.1 + 0.2 == 0.3)  # → False
print(round(2.5), round(3.5))  # → 2 4

from decimal import Decimal

print(Decimal("0.10") + Decimal("0.20"))  # → 0.30
```

`round` sends a tie to the even neighbour. For money, use `Decimal` made from **text**, or whole cents. `Decimal(0.1)` copies the float's error.

## Unpacking

```python
first, *middle, last = [1, 2, 3, 4]
print(first, middle, last)  # → 1 [2, 3] 4

x, y = 1, 2
x, y = y, x
print(x, y)  # → 2 1
```

## In one line

Names point at objects, so before you change one, ask who else is holding it.

---
title: Classes and dataclasses
description: Objects with data and behaviour, the short way to write them, and what the double underscores do.
sidebar:
  order: 5
---

## A class

```python
class Account:
    fee = 2  # shared by every account

    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def withdraw(self, amount):
        if amount + self.fee > self.balance:
            raise ValueError("not enough money")
        self.balance -= amount + self.fee

    @property
    def is_empty(self):
        return self.balance == 0

    def __repr__(self):
        return f"Account({self.owner!r}, {self.balance})"


mine = Account("Sara", 100)
mine.withdraw(50)
print(mine, mine.is_empty)  # → Account('Sara', 48) False
```

- `self` is the object the method was called on. You write it in the definition and Python fills it in.
- `__init__` sets the object up.
- `@property` lets callers read `mine.is_empty` without brackets.
- `__repr__` is what you see in logs and errors. Always worth having.

A list as a class attribute (`items = []` in the class body) is shared by all objects. Set it in `__init__`.

## Dataclasses

Most classes only hold data. A dataclass writes `__init__`, `__repr__` and `==` for you:

```python
from dataclasses import dataclass, field


@dataclass
class Basket:
    owner: str
    items: list[str] = field(default_factory=list)


a = Basket("Omar")
a.items.append("mug")
print(a)  # → Basket(owner='Omar', items=['mug'])
print(a == Basket("Omar", ["mug"]))  # → True
```

`default_factory` makes a new list for each object. A plain `= []` is refused with an error.

Add `@dataclass(frozen=True)` for values that never change, such as a point or a setting. Frozen ones can be dict keys.

When the data comes from outside, use **Pydantic** instead. It looks the same, and it also checks and converts the values.

## Inheritance

```python
class Shape:
    def area(self):
        raise NotImplementedError

    def describe(self):
        return f"{type(self).__name__} of area {self.area()}"


class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side**2


print(Square(3).describe())  # → Square of area 9
```

The parent writes the steps, and each child fills in the part that differs. Use `super().__init__(...)` when the parent has its own setup. If two classes only share some data, give one an attribute of the other instead of inheriting.

## The double underscores

Special methods connect your class to the language:

| Write | So that this works |
| --- | --- |
| `__len__` | `len(x)`, and an empty one is false |
| `__iter__` | `for item in x` |
| `__contains__` | `item in x` |
| `__getitem__` | `x[0]` |
| `__eq__` and `__hash__` | `==`, and use in sets and as dict keys |
| `__enter__`, `__exit__` | `with x:` |

You don't need an interface or a parent class. If it has the right methods, it works. This is called duck typing.

## Fixed choices

```python
from enum import StrEnum


class Status(StrEnum):
    BOOKED = "booked"
    CANCELLED = "cancelled"


print(Status("booked") is Status.BOOKED, Status.BOOKED == "booked")  # → True True
```

A wrong value such as `Status("bookd")` raises an error at once, where a plain string would travel through the program.

## In one line

Use a dataclass for data, a normal class when behaviour matters, and Pydantic at the border.

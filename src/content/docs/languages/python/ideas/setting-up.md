---
title: Setting up
description: Virtual environments, packages, imports, and how to start a program.
sidebar:
  order: 1
---

## One environment for each project

Installing packages for the whole computer means two projects can't use different versions. A virtual environment is a folder with its own packages:

```bash
python3 -m venv .venv            # create it, once
source .venv/bin/activate        # use it in this terminal (Windows: .venv\Scripts\activate)
python -m pip install fastapi    # goes into .venv only
deactivate                       # stop using it
```

Never commit `.venv`. Commit the list of packages instead, so anyone can rebuild it.

`python -m pip` is safer than `pip` alone, because it always uses the `pip` of the Python you're running.

## Writing down what you need

The simple way is `requirements.txt` with exact versions:

```text
Django==5.2.18
whitenoise==6.12.0
```

```bash
python -m pip install -r requirements.txt
```

Pin exact versions for an app, so today's install and next month's match. Newer projects put this in `pyproject.toml`, which also holds the settings for tools such as Ruff and pytest. `uv` is a faster replacement for `venv` and `pip` together, and worth trying on a new project.

## Scripts and modules

Every file is a module. `import` runs it once and remembers it. A file that can be both run and imported uses this ending:

```python
def main() -> None:
    print("running as a program")


if __name__ == "__main__":
    main()
```

`__name__` is `"__main__"` only in the file you started. Without the check, importing the file for one function would run the whole program.

## Imports

```python
import json                             # a standard module
from pathlib import Path                # one name from it
from booking.models import Appointment  # your own package, from the project folder
from .emails import send_reminder       # a file beside this one
```

Relative imports with a dot work only when the file is part of a package that was imported. If you see "attempted relative import with no known parent package", you started a file inside a package directly. Start it as a module instead, from the project folder: `python -m booking.tasks`.

**Never name a file after a module you use.** A file called `random.py` or `email.py` gets imported instead of the real one, and the error you get makes no sense.

## Settings and secrets

Read them from the environment, and refuse to start if an important one is missing:

```python
import os

DEBUG = os.environ.get("DEBUG", "false").lower() in {"1", "true", "yes"}
SECRET_KEY = os.environ["SECRET_KEY"]  # KeyError at once, not a strange failure later
```

Environment variables are always text. `bool("false")` is `True`, because the text isn't empty.

## In one line

One virtual environment and one pinned list of packages for each project.

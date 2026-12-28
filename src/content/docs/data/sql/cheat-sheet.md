---
title: SQL cheat sheet
description: Queries, joins, changes and tables on one page.
sidebar:
  label: Cheat sheet
---

## Query

```sql
SELECT d.name, COUNT(a.id) AS visits      -- 5 columns
FROM doctors AS d                         -- 1 tables
LEFT JOIN appointments AS a ON a.doctor_id = d.id
WHERE d.specialty = 'Dentistry'           -- 2 rows
GROUP BY d.id, d.name                     -- 3 groups
HAVING COUNT(a.id) > 0                    -- 4 which groups
ORDER BY visits DESC, d.id                -- 6 order
LIMIT 10 OFFSET 0;                        -- 7 cut
```

The numbers are the order it runs in.

## Conditions

| Write | Matches |
| --- | --- |
| `IN ('a', 'b')` | Any of these |
| `BETWEEN 1 AND 5` | Both ends included |
| `LIKE 'You%'` | Starts with. `_` is exactly one character |
| `IS NULL`, `IS NOT NULL` | Never `= NULL` |
| `EXISTS (SELECT 1 …)` | There's at least one |
| `COALESCE(a, b)` | The first that isn't NULL |
| `CASE WHEN x THEN a ELSE b END` | A choice inside a query |

## Joins

| Join | Keeps |
| --- | --- |
| `JOIN` | Matches only |
| `LEFT JOIN` | Everything on the left |
| `LEFT JOIN … WHERE right.id IS NULL` | Left rows without a match |

## Window functions

```sql
SELECT id, day,
  ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY day, id) AS n,
  LAG(day) OVER (PARTITION BY patient_id ORDER BY day, id) AS previous,
  COUNT(*) OVER (PARTITION BY patient_id) AS total
FROM appointments;
```

## Change

```sql
INSERT INTO patients (id, name) VALUES (8, 'Nour');
UPDATE patients SET name = 'Nour H.' WHERE id = 8;
DELETE FROM patients WHERE id = 8;
```

## Tables

```sql
CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_id INT NOT NULL,
  body TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients (id) ON DELETE CASCADE
);
CREATE INDEX notes_by_patient ON notes (patient_id, created_at);
ALTER TABLE notes ADD COLUMN pinned BOOLEAN NOT NULL DEFAULT FALSE;
```

## Transactions

```sql
START TRANSACTION;
SELECT id FROM doctors WHERE id = 1 FOR UPDATE; -- others wait here
COMMIT;                                         -- or ROLLBACK
```

## Useful patterns

| Need | Pattern |
| --- | --- |
| Do two periods overlap? | `start < other_end AND end > other_start` |
| Latest row per group | `ROW_NUMBER()` in a `WITH`, then `WHERE n = 1` |
| Several counts at once | `SUM(CASE WHEN … THEN 1 ELSE 0 END)` |
| Do it once only | `UPDATE … WHERE id = ? AND status = 'old'`, then check the row count |
| A year of rows | `day >= '2027-01-01' AND day < '2028-01-01'` |

## Differences

| | MySQL | PostgreSQL | SQLite |
| --- | --- | --- | --- |
| Automatic id | `AUTO_INCREMENT` | `GENERATED ALWAYS AS IDENTITY` | `INTEGER PRIMARY KEY` |
| Insert or update | `ON DUPLICATE KEY UPDATE` | `ON CONFLICT … DO UPDATE` | `ON CONFLICT … DO UPDATE` |
| Join text | `CONCAT(a, b)` | `a \|\| b` | `a \|\| b` |
| Unique with `WHERE` | No | Yes | Yes |
| `FOR UPDATE` | Yes | Yes | No. One writer at a time |

## Quick decisions

| Question | Answer |
| --- | --- |
| Must this never happen? | A constraint |
| Slow query? | `EXPLAIN`, then an index |
| Slow page, fast queries? | Count the queries |
| Check, then write? | A constraint, a lock, or a condition in the update |
| Is it money? | `DECIMAL` |
| Text from a visitor? | A parameter |

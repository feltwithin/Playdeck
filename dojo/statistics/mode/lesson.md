---
topic: mode
title: The Mode of a Data Set
order: 31
kps:
  - key: mode
    title: The mode
    from: [median-and-mode]
---

# Lesson: full
:: id=mode-lesson minutes=20 title="The Mode of a Data Set"

## The mode
:: role=tutorial kp=mode

The median is the middle of the list. The **mode** is the value that occurs **most often**. You find it by counting, not by sorting, though a sorted list makes the counting easier.

A few things to keep in mind:

- The mode is a value from the data, not a count. If $4$ appears five times and nothing else is as common, the mode is $4$, not $5$.
- A data set can have **more than one mode**. If two values tie for the highest count, both are modes.
- If every value occurs equally often, no value stands out and we say there is no mode.
- The mode is the only one of the three centres that works for categories. "Solder bridge" can be the most common defect type, but you cannot average defect types.

---

## Example: a single mode
:: role=example kp=mode id=mode-sec1

A server logs the number of retries needed by each of eleven uploads:

$$2, \quad 1, \quad 3, \quad 2, \quad 2, \quad 4, \quad 1, \quad 2, \quad 3, \quad 2, \quad 5.$$

Find the mode.

**Tally each value.** Counting how often each one appears:

- $1$ appears $2$ times
- $2$ appears $5$ times
- $3$ appears $2$ times
- $4$ appears $1$ time
- $5$ appears $1$ time

**Pick the largest tally.** The value $2$ appears $5$ times, more than any other.

**The mode is $2$.** Check that the tallies add up to $11$, the number of uploads: $2 + 5 + 2 + 1 + 1 = 11$. If they did not, we would have missed one.

---

:: role=check kp=mode id=median-and-mode-lesson-check-3
? Find the mode of the data set:

$$7, \quad 9, \quad 7, \quad 3, \quad 9, \quad 7, \quad 5, \quad 3.$$

**Answer:** 7

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$ with $f(x)$ the number of times $x$ occurs. Tally: $3$ appears twice, $5$ once, $7$ three times, $9$ twice. The largest tally is $3$, belonging to the value $7$, so the mode is $7$.

---

:: role=check kp=mode id=median-and-mode-lesson-check-3b
? A batch of resistors is sorted into bins by nominal value, in ohms:

$$47, \quad 51, \quad 47, \quad 49, \quad 51, \quad 47, \quad 50, \quad 49, \quad 47.$$

Find the mode.

**Answer:** 47

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$ with $f(x)$ the number of times $x$ occurs. Tally: $47$ appears four times, $49$ twice, $50$ once, $51$ twice. The value $47$ has the largest tally, so the mode is $47\ \Omega$ (not $4$, which is only how often it occurs).

---

## Example: more than one mode
:: role=example kp=mode id=mode-sec2

Find the mode of

$$6, \quad 8, \quad 6, \quad 2, \quad 8, \quad 9, \quad 6, \quad 8, \quad 5.$$

**Tally.** $2$ appears once, $5$ once, $6$ three times, $8$ three times, $9$ once.

**Compare.** The highest tally is $3$, and it is shared. Neither $6$ nor $8$ beats the other.

**Both are modes: $6$ and $8$.** We list every value that reaches the top tally. Reporting only one of them would be wrong.

---

:: role=check kp=mode id=median-and-mode-lesson-check-4
? The data set below has exactly two modes. Find them.

$$4, \quad 7, \quad 4, \quad 1, \quad 7, \quad 3, \quad 5.$$

**Input:** $\text{mode} =$
**Answer:** 4
**Input:** $\text{mode} =$
**Answer:** 7
**Order:** any

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$; a tie for the top tally gives more than one mode. Tally: $1$, $3$ and $5$ appear once each, while $4$ and $7$ appear twice each. Two values tie for the top tally, so the modes are $4$ and $7$.

---

:: role=check kp=mode id=median-and-mode-lesson-check-4b
? The data set below has exactly two modes. Find them.

$$10, \quad 12, \quad 12, \quad 10, \quad 15, \quad 11, \quad 12, \quad 10, \quad 9.$$

**Input:** $\text{mode} =$
**Answer:** 10
**Input:** $\text{mode} =$
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$; a tie for the top tally gives more than one mode. Tally: $9$, $11$ and $15$ appear once; $10$ appears three times; $12$ appears three times. The top tally of $3$ is shared by $10$ and $12$, so those are the two modes.

---

## Example: the mode in a word problem
:: role=example kp=mode id=mode-sec3

A network engineer records the number of dropped connections on each of eight days:

$$3, \quad 1, \quad 2, \quad 3, \quad 0, \quad 2, \quad 4, \quad 5.$$

Find the mode of the daily drop counts.

**Read the question.** We want the drop count that occurs on the most days. The days themselves are not what we are counting.

**Tally the drop counts.** $0$, $1$, $4$ and $5$ each occur on one day. The count $2$ occurs on two days and so does $3$.

**Conclude.** The top tally is $2$ days, shared by the drop counts $2$ and $3$. The data set has two modes: **$2$ and $3$**.

---

:: role=check kp=mode id=median-and-mode-lesson-check-5
? A plant logs the number of cooling-fan failures in each of nine months:

$$1, \quad 0, \quad 2, \quad 1, \quad 1, \quad 3, \quad 0, \quad 1, \quad 2.$$

Find the mode.

**Answer:** 1

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$. The question asks for the failure count that occurs in the most months. Tally: $0$ occurs twice, $1$ four times, $2$ twice, $3$ once. The largest tally belongs to $1$, so the mode is $1$ failure per month.

---

:: role=check kp=mode id=median-and-mode-lesson-check-5b
? Eight machined parts have masses, in grams, of

$$5.2, \quad 5.0, \quad 5.2, \quad 5.1, \quad 5.0, \quad 5.3, \quad 5.4, \quad 5.5.$$

The data set has exactly two modes. Find them.

**Input:** $\text{mode} =$
**Answer:** 5.0
**Input:** $\text{mode} =$
**Answer:** 5.2
**Order:** any

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$; a tie for the top tally gives more than one mode. Tally: $5.0$ occurs twice and $5.2$ occurs twice. The others ($5.1$, $5.3$, $5.4$, $5.5$) occur once each. The top tally is shared, so the modes are $5.0$ g and $5.2$ g.

---

# Lesson: recap
:: id=mode-recap minutes=3 title="The mode: recap"

## The mode
:: role=tutorial kp=mode

The mode is the value that occurs most often. Tally each value and pick the largest tally. When the top tally is shared there are several modes, and when every value occurs equally often there is no mode. The mode is a data value, never the count itself.

---

## Example: the mode
:: role=example kp=mode

Data: $5, 9, 5, 2, 9, 7$. The tallies are $2$ once, $5$ twice, $7$ once and $9$ twice. The top tally of $2$ is shared, so the modes are $5$ and $9$.

---
topic: functions-and-evaluation
title: Functions and evaluating them
order: 100
kps:
  - key: evaluate-function
    title: "Recognising a function and evaluating it at numbers and expressions"
    prerequisites: []
---

# Lesson: full
:: id=evaluate-function-lesson minutes=12 title="Functions and evaluating them"

## One input, at most one output
:: role=tutorial kp=evaluate-function

Let $X$ be a set of inputs and $Y$ a set of outputs. A **function** $f : X \to Y$ is a rule that assigns to each input $x$ **at most one** output, written $f(x)$ and read "$f$ of $x$".

Think of $f$ as a machine: you feed in $x$, it hands back $f(x)$. The input $x$ is the **independent variable** (we choose it); the output is the **dependent variable** (it depends on $x$).

The key words are *at most one*. A rule that can hand back **two different outputs for the same input** is not a function. Two different inputs sharing one output is fine.

On a graph this is the **vertical line test**: a curve is the graph of a function exactly when no vertical line meets it more than once.

---

## Example: is the rule a function?
:: role=example kp=evaluate-function id=evaluate-function-sec1

Decide whether each rule makes $y$ a function of $x$.

(a) $y^2 = x + 1$. (b) $y = x^2 + 1$.

**Step 1: the test.** A rule is a function when every input gives **at most one** output. So for each rule, pick an input and count the outputs.

**Step 2: rule (a).** Take $x = 3$. Then $y^2 = 4$, so $y = 2$ **or** $y = -2$. One input has two outputs, so (a) is **not** a function. Its graph is a sideways parabola, and the vertical line $x = 3$ meets it twice.

**Step 3: rule (b).** For any $x$, the number $x^2 + 1$ is one definite number. So each input gives exactly one output, and (b) **is** a function.

**Step 4: the trap.** In (b) the inputs $x = 2$ and $x = -2$ share the output $5$. That is allowed: "one output per input" says nothing about two inputs sharing an output.

---

:: role=check kp=evaluate-function id=evaluate-function-check-1a
? Which of these rules is **not** a function of $x$?

1. $y = 3x - 7$
2. $y = \lvert x + 1 \rvert$
3. $y = x^3$
4. $y$ is any number with $x^2 + y^2 = 16$
5. $y = \sqrt{x}$, for $x \ge 0$

**Correct:** 4

**Solution:**
**Step:** A function gives each input at most one output. In option 4, the input $x = 0$ allows $y^2 = 16$, so $y = 4$ and $y = -4$: two outputs, so it is not a function (its graph is a circle). Option 5 is a function because $\sqrt{x}$ always means the non-negative root.

---

:: role=check kp=evaluate-function id=evaluate-function-check-1b
? A rule is given by the table below. Which statement is true?

| $x$ | $0$ | $1$ | $2$ | $1$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $5$ | $2$ | $5$ | $8$ | $3$ |

1. It is a function, because every $x$ has an output.
2. It is not a function, because the output $5$ appears twice.
3. It is not a function, because the input $1$ has two outputs, $2$ and $8$.
4. It is a function, because no output is negative.
5. It is not a function, because the input $3$ is missing.

**Correct:** 3

**Solution:**
**Step:** A function may not give one input two outputs. The input $1$ is sent to $2$ and to $8$, so this is not a function. The output $5$ appearing twice (for $x = 0$ and $x = 2$) is allowed, so option 2 has the rule backwards.

---

## Evaluating: replace every $x$, in brackets
:: role=tutorial kp=evaluate-function

To **evaluate** $f$ at an input, replace **every** $x$ in the formula by that input, wrapped in brackets. The input may be a number or a whole expression such as $a + h$ or $2a$.

For $f(x) = 2x^2 - 3x + 1$:

$$f(-1) = 2(-1)^2 - 3(-1) + 1 = 2 + 3 + 1 = 6.$$

The brackets matter: without them, $2 \cdot -1^2$ reads as $-2$, not $2$.

The input letter is only a name. $f(x) = 2x^2 - 3x + 1$ and $f(t) = 2t^2 - 3t + 1$ are the same function, and $f(a) = 2a^2 - 3a + 1$.

Three expressions that look alike are **different**:

- $f(a + h)$: put $a + h$ into $f$;
- $f(a) + h$: evaluate first, then add $h$;
- $2f(a)$ versus $f(2a)$: double the output, or double the input.

---

## Example: evaluating at an expression
:: role=example kp=evaluate-function id=evaluate-function-sec2

Let $f(x) = 2x^2 - 3x + 1$. Find and simplify $f(a + h)$.

**Step 1: substitute.** Replace every $x$ by $(a + h)$, in brackets:

$$f(a + h) = 2(a + h)^2 - 3(a + h) + 1.$$

**Step 2: expand the square.** $(a + h)^2 = a^2 + 2ah + h^2$, so $2(a + h)^2 = 2a^2 + 4ah + 2h^2$. Doubling every term of the square, not only the first, is where most slips happen.

**Step 3: distribute.** $-3(a + h) = -3a - 3h$: the $-3$ multiplies **both** terms.

**Step 4: collect.**

$$f(a + h) = 2a^2 + 4ah + 2h^2 - 3a - 3h + 1.$$

**Step 5: check with numbers.** Take $a = 1$, $h = 1$. Directly, $f(2) = 8 - 6 + 1 = 3$. The formula gives $2 + 4 + 2 - 3 - 3 + 1 = 3$ ✓. Note that $f(a + h)$ is not $f(a) + h$: here $f(1) + 1 = 0 + 1 = 1 \neq 3$.

---

:: role=check kp=evaluate-function id=evaluate-function-check-2a
? Let $f(x) = x^2 - 5x + 4$. Find $f(-2)$.

**Answer:** 18

**Solution:**
**Step:** Replace $x$ by $(-2)$ in brackets: $f(-2) = (-2)^2 - 5(-2) + 4 = 4 + 10 + 4 = 18$. Writing $-2^2 = -4$ without brackets gives the wrong value $10$.

---

:: role=check kp=evaluate-function id=evaluate-function-check-2b
? Let $f(x) = x^2 - 5x + 4$. Find and simplify $f(a + 1)$ in terms of $a$.

**Answer:** a^2-3a

**Solution:**
**Step:** Replace every $x$ by $(a + 1)$: $f(a + 1) = (a + 1)^2 - 5(a + 1) + 4 = a^2 + 2a + 1 - 5a - 5 + 4 = a^2 - 3a$.
**Step:** Check with $a = 1$: directly $f(2) = 4 - 10 + 4 = -2$, and $1 - 3 = -2$ ✓. The tempting $f(a) + 1 = a^2 - 5a + 5$ is a different expression.

---

# Lesson: recap
:: id=evaluate-function-recap minutes=3

## Method
:: role=tutorial kp=evaluate-function

A **function** gives each input **at most one** output (graph: every vertical line meets it at most once). Two inputs may share an output.

To **evaluate**, replace every $x$ by the input **in brackets**, then expand and collect. $f(a + h)$, $f(a) + h$, $2f(a)$ and $f(2a)$ are four different things.

Example: for $f(x) = x^2 + 3x$, $f(2a) = (2a)^2 + 3(2a) = 4a^2 + 6a$, while $2f(a) = 2a^2 + 6a$.

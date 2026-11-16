---
topic: piecewise-functions
title: Piecewise functions, absolute value, floor and ceiling
order: 120
kps:
  - key: piecewise-functions
    title: "Evaluating piecewise functions, rewriting absolute values, and using floor and ceiling"
    prerequisites: [functions-and-evaluation/evaluate-function]
---

# Lesson: full
:: id=piecewise-functions-lesson minutes=14 title="Piecewise functions, absolute value, floor and ceiling"

## Different formulas on different intervals
:: role=tutorial kp=piecewise-functions

A **piecewise** (case-defined) function uses different formulas on different parts of its domain, for example

$$f(x) = \begin{cases} -\frac23 x + 2, & x > 0, \\[4pt] -1, & x \le 0. \end{cases}$$

**To evaluate** a piecewise function:

1. look at the input and decide **which condition** it satisfies;
2. use **only** that piece's formula.

Watch the boundary. Here $x = 0$ belongs to the second piece because of the "$\le$", so $f(0) = -1$, while $f(3) = -\frac23(3) + 2 = 0$.

**On a graph**, each piece is drawn on its own interval only. An endpoint that is included gets a **solid dot**; one that is not gets an **open circle**. This $f$ jumps at $x = 0$: a solid dot at $(0, -1)$ and an open circle at $(0, 2)$.

---

## Example: evaluating at and near a boundary
:: role=example kp=piecewise-functions id=piecewise-functions-sec1

Let $g(x) = \begin{cases} x^2, & x < 1, \\ 3 - x, & x \ge 1. \end{cases}$ Find $g(-3)$, $g(1)$ and $g(4)$.

**Step 1: the rule.** For each input, first choose the piece by its condition, then substitute into that piece only.

**Step 2: $g(-3)$.** $-3 < 1$, so use $x^2$: $g(-3) = (-3)^2 = 9$.

**Step 3: $g(1)$.** $1$ satisfies $x \ge 1$, not $x < 1$, so use $3 - x$: $g(1) = 3 - 1 = 2$.

**Step 4: $g(4)$.** $4 \ge 1$, so $g(4) = 3 - 4 = -1$.

**Step 5: the trap.** At the boundary $x = 1$, using the first piece would give $1^2 = 1$. Always read the inequality signs: the "$\ge$" puts $1$ in the second piece.

---

:: role=check kp=piecewise-functions id=piecewise-functions-check-1a
? Let $f(x) = \begin{cases} 2x + 1, & x \le -1, \\ x^2 - 4, & x > -1. \end{cases}$ Find $f(-1) + f(3)$.

**Answer:** 4

**Solution:**
**Step:** $-1$ satisfies $x \le -1$, so $f(-1) = 2(-1) + 1 = -1$. $3 > -1$, so $f(3) = 9 - 4 = 5$. The sum is $-1 + 5 = 4$.

---

:: role=check kp=piecewise-functions id=piecewise-functions-check-1b
? Let $f(x) = \begin{cases} x + 2, & x < 1, \\ 4, & x \ge 1. \end{cases}$ What does the graph look like at $x = 1$?

1. An open circle at $(1, 3)$ and a solid dot at $(1, 4)$.
2. A solid dot at $(1, 3)$ and an open circle at $(1, 4)$.
3. Solid dots at both $(1, 3)$ and $(1, 4)$.
4. One unbroken line through $(1, 3)$.
5. Open circles at both $(1, 3)$ and $(1, 4)$.

**Correct:** 1

**Solution:**
**Step:** The left piece heads to $1 + 2 = 3$ but does not include $x = 1$ (strict $<$), so it ends with an open circle at $(1, 3)$. The right piece includes $x = 1$, so $f(1) = 4$ gets a solid dot. Option 3 would give one input two outputs.

---

## Floor and ceiling: rounding as a function
:: role=tutorial kp=piecewise-functions

The **floor** $\lfloor x \rfloor$ is the largest integer **at or below** $x$ (round down). The **ceiling** $\lceil x \rceil$ is the smallest integer **at or above** $x$ (round up):

$$\lfloor 2.3 \rfloor = 2, \quad \lceil 2.3 \rceil = 3, \quad \lfloor 4 \rfloor = \lceil 4 \rceil = 4, \quad \lfloor -1.5 \rfloor = -2, \quad \lceil -1.5 \rceil = -1.$$

For negative numbers "down" means further from zero, so $\lfloor -1.5 \rfloor = -2$, not $-1$.

Both are piecewise constant: their graphs are staircases. Prices that charge "per started unit" use the ceiling. A 2010 US letter cost $\$0.88$ for the first ounce and $\$0.17$ for each further ounce **or part of one**:

$$C(w) = 0.88 + 0.17\big(\lceil w \rceil - 1\big), \qquad w > 0.$$

---

## Example: a fare with started units
:: role=example kp=piecewise-functions id=piecewise-functions-sec2

Use $C(w) = 0.88 + 0.17\big(\lceil w \rceil - 1\big)$ to find the cost of a $2.3$ oz letter.

**Step 1: what the ceiling counts.** $\lceil w \rceil$ is the number of ounces **started**. The first one is in the base price; each of the other $\lceil w \rceil - 1$ costs $\$0.17$.

**Step 2: the ceiling.** $\lceil 2.3 \rceil = 3$: the letter has started its third ounce.

**Step 3: substitute.**

$$C(2.3) = 0.88 + 0.17(3 - 1) = 0.88 + 0.34 = 1.22.$$

**Step 4: check.** A letter between $2$ and $3$ ounces pays the base plus two extra ounces, $\$1.22$. Using the floor $\lfloor 2.3 \rfloor = 2$ would give $\$1.05$, the price of a letter of at most $2$ oz.

---

:: role=check kp=piecewise-functions id=piecewise-functions-check-2a
? Find $\lfloor -2.5 \rfloor$.

**Answer:** -3

**Solution:**
**Step:** The floor is the largest integer at or below $-2.5$. On the number line $-3$ lies below $-2.5$ and $-2$ above it, so $\lfloor -2.5 \rfloor = -3$. "Dropping the decimal" only works for positive numbers.

---

:: role=check kp=piecewise-functions id=piecewise-functions-check-2b
? Use $C(w) = 0.88 + 0.17\big(\lceil w \rceil - 1\big)$ to find the cost, in dollars, of a $4.2$ oz letter.

**Answer:** 1.56

**Solution:**
**Step:** $\lceil 4.2 \rceil = 5$ ounces started, so $C(4.2) = 0.88 + 0.17 \cdot 4 = 0.88 + 0.68 = 1.56$. The floor would give $1.39$, the price for at most $4$ oz.

---

## Absolute value is a piecewise function
:: role=tutorial kp=piecewise-functions

The **absolute value** is the distance to $0$:

$$\lvert u \rvert = \begin{cases} u, & u \ge 0, \\ -u, & u < 0. \end{cases}$$

For negative $u$, the formula $-u$ is positive: $\lvert -5 \rvert = -(-5) = 5$.

To remove the bars from $\lvert \text{expression} \rvert$, split where the **inside** changes sign, not at $x = 0$: keep the inside where it is $\ge 0$, and negate the whole inside where it is $< 0$. The graph of $\lvert ax + b \rvert$ is a V with its corner where the inside is $0$.

---

## Example: removing absolute value bars
:: role=example kp=piecewise-functions id=piecewise-functions-sec3

Write $f(x) = \lvert 2x + 6 \rvert$ as a piecewise function without bars.

**Step 1: the definition.** With $u = 2x + 6$: $\lvert u \rvert = u$ when $u \ge 0$, and $-u$ when $u < 0$.

**Step 2: where the inside changes sign.** $2x + 6 \ge 0 \iff x \ge -3$.

**Step 3: the two pieces.** For $x \ge -3$, $f(x) = 2x + 6$. For $x < -3$, negate the **whole** inside: $f(x) = -(2x + 6) = -2x - 6$.

$$\lvert 2x + 6 \rvert = \begin{cases} 2x + 6, & x \ge -3, \\ -2x - 6, & x < -3. \end{cases}$$

**Step 4: check.** At $x = -5$: $\lvert -10 + 6 \rvert = 4$, and the second piece gives $10 - 6 = 4$ ✓. The graph is a V with its corner at $(-3, 0)$.

---

:: role=check kp=piecewise-functions id=piecewise-functions-check-3a
? Which piecewise formula equals $\lvert x - 4 \rvert$?

1. $x - 4$ for $x \ge 0$; $\ -x + 4$ for $x < 0$
2. $x - 4$ for $x \ge 4$; $\ x + 4$ for $x < 4$
3. $x - 4$ for $x \ge 4$; $\ 4 - x$ for $x < 4$
4. $4 - x$ for $x \ge 4$; $\ x - 4$ for $x < 4$
5. $x + 4$ for $x \ge -4$; $\ -x - 4$ for $x < -4$

**Correct:** 3

**Solution:**
**Step:** The inside $x - 4$ is $\ge 0$ exactly when $x \ge 4$, where the bars can be dropped. For $x < 4$ negate the whole inside: $-(x - 4) = 4 - x$. Option 1 splits at $0$ instead of where the inside changes sign; option 2 forgets to negate the constant.

---

:: role=check kp=piecewise-functions id=piecewise-functions-check-3b
? Let $f(x) = \lvert x \rvert + \lfloor x \rfloor$. Find $f(-1.5)$.

**Answer:** -0.5

**Solution:**
**Step:** $\lvert -1.5 \rvert = 1.5$, and $\lfloor -1.5 \rfloor = -2$ (round down, away from $0$). So $f(-1.5) = 1.5 - 2 = -0.5$. Using $\lfloor -1.5 \rfloor = -1$ would give $0.5$.

---

# Lesson: recap
:: id=piecewise-functions-recap minutes=3

## Method
:: role=tutorial kp=piecewise-functions

**Piecewise:** pick the piece whose condition the input satisfies (read $<$ versus $\le$ at the boundary), then use only that formula. Graph: solid dot = included, open circle = not.

**Floor / ceiling:** $\lfloor x \rfloor$ rounds down, $\lceil x \rceil$ rounds up; for negatives, down is away from $0$. "Per started unit" prices use $\lceil \ \rceil$.

**Absolute value:** split $\lvert u \rvert$ where the inside $u$ changes sign; negate the whole inside where it is negative.

Example: $\lvert 3 - x \rvert = 3 - x$ for $x \le 3$, and $x - 3$ for $x > 3$.

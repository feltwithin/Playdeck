---
topic: domain-and-range
title: Domain, range and equal functions
order: 110
kps:
  - key: domain-and-range
    title: "Finding the domain and range of a formula, and deciding whether two functions are equal"
    prerequisites: [functions-and-evaluation/evaluate-function]
---

# Lesson: full
:: id=domain-and-range-lesson minutes=16 title="Domain, range and equal functions"

## What can go wrong in a formula
:: role=tutorial kp=domain-and-range

The **domain** $D$ of $f$ is the set of all inputs where $f(x)$ is defined. The **range** $R$ is the set of outputs it actually produces:

$$D = \{\, x \mid f(x) \text{ is defined} \,\}, \qquad R = \{\, f(x) \mid x \in D \,\}.$$

When a formula is given with no domain, the convention is: the domain is the **largest** set of real numbers where the formula makes sense. To find it, look for the operations that can fail on real numbers:

1. **Division:** the denominator must not be $0$.
2. **Even roots** ($\sqrt{\ }$, $\sqrt[4]{\ }$, …): the inside must be $\ge 0$.
3. **Logarithms** (later): the inside must be $> 0$.

Everything else (sums, products, powers, odd roots such as $\sqrt[3]{\ }$) works for every real number. A root that sits **in a denominator** has to be non-zero as well, so its inside must be $> 0$.

---

## Example: a root and a fraction together
:: role=example kp=domain-and-range id=domain-and-range-sec1

Find the domain of $f(x) = \dfrac{\sqrt{x + 2}}{x - 3}$.

**Step 1: list what can fail.** There is a square root **and** a division, so there are two conditions, and $x$ must satisfy both.

**Step 2: the root.** The inside must be non-negative: $x + 2 \ge 0$, that is $x \ge -2$.

**Step 3: the denominator.** It must not be zero: $x - 3 \ne 0$, that is $x \ne 3$.

**Step 4: combine.** Start from $[-2, \infty)$ and remove the single point $3$:

$$D = [-2, 3) \cup (3, \infty).$$

**Step 5: check the endpoints.** $x = -2$ is in: $f(-2) = \frac{\sqrt0}{-5} = 0$ is fine. $x = 3$ is out, since it divides by zero.

---

:: role=check kp=domain-and-range id=domain-and-range-check-1a
? What is the domain of $g(x) = \sqrt{6 - 2x}$?

1. $(-\infty, 3]$
2. $[3, \infty)$
3. $(-\infty, 3)$
4. $(-\infty, 6]$
5. $[-3, \infty)$

**Correct:** 1

**Solution:**
**Step:** A square root needs its inside $\ge 0$: $6 - 2x \ge 0$, so $6 \ge 2x$, that is $x \le 3$. The endpoint is included because $\sqrt0 = 0$ is defined. Option 2 flips the inequality and option 3 wrongly drops $x = 3$.

---

:: role=check kp=domain-and-range id=domain-and-range-check-1b
? What is the domain of $f(x) = \dfrac{1}{\sqrt{x - 1}}$?

1. $[1, \infty)$
2. $(-\infty, 1)$
3. $(1, \infty)$
4. $\mathbb{R}$ except $1$
5. $(0, \infty)$

**Correct:** 3

**Solution:**
**Step:** The root needs $x - 1 \ge 0$, and because it sits in the denominator it must also be non-zero. Together $x - 1 > 0$, so $D = (1, \infty)$. Option 1 forgets that $x = 1$ makes the denominator $\sqrt0 = 0$.

---

## The range: which outputs actually occur
:: role=tutorial kp=domain-and-range

The range is harder than the domain, because we must ask which outputs really happen. Two tools:

- **What can each piece produce?** A square $x^2$ is always $\ge 0$; a square root is always $\ge 0$. Build the output up from there.
- **Solve $f(x) = y$ for $x$.** The range is every $y$ for which a solution $x$ exists in the domain.

For example, $f(x) = x^2 + 1$: since $x^2 \ge 0$, every output is $\ge 1$, and each $y \ge 1$ occurs at $x = \sqrt{y - 1}$. So $R = [1, \infty)$.

---

## Example: domain and range of a root of a quadratic
:: role=example kp=domain-and-range id=domain-and-range-sec2

Find the domain and the range of $g(x) = \sqrt{9 - x^2}$.

**Step 1: domain.** The inside must be $\ge 0$: $9 - x^2 \ge 0$, so $x^2 \le 9$, that is $-3 \le x \le 3$. So $D = [-3, 3]$.

**Step 2: the inside on the domain.** $9 - x^2$ is largest when $x^2$ is smallest, at $x = 0$, where it equals $9$. It is smallest at the ends $x = \pm 3$, where it equals $0$. So the inside runs over $[0, 9]$.

**Step 3: take the root.** The square root is increasing, so $g$ runs from $\sqrt0 = 0$ up to $\sqrt9 = 3$:

$$R = [0, 3].$$

**Step 4: picture it.** $y = \sqrt{9 - x^2}$ is the top half of the circle $x^2 + y^2 = 9$: it spans $x$ from $-3$ to $3$ and $y$ from $0$ to $3$, as found.

---

:: role=check kp=domain-and-range id=domain-and-range-check-2a
? What is the range of $f(x) = 5 - x^2$?

1. $[5, \infty)$
2. $(-\infty, 5]$
3. $\mathbb{R}$
4. $[0, 5]$
5. $(-\infty, 0]$

**Correct:** 2

**Solution:**
**Step:** Since $x^2 \ge 0$, we have $-x^2 \le 0$ and so $5 - x^2 \le 5$. Every $y \le 5$ occurs, at $x = \sqrt{5 - y}$, so $R = (-\infty, 5]$. Option 1 forgets that subtracting $x^2$ makes the output smaller.

---

:: role=check kp=domain-and-range id=domain-and-range-check-2b
? What is the **largest** value in the range of $g(x) = \sqrt{16 - x^2}$?

**Answer:** 4

**Solution:**
**Step:** The inside $16 - x^2$ is largest at $x = 0$, where it is $16$, so the largest output is $\sqrt{16} = 4$. (The full range is $[0, 4]$; the domain is $[-4, 4]$.)

---

## Equal functions need equal domains
:: role=tutorial kp=domain-and-range

Two functions $f$ and $g$ are **equal** when they have the **same domain** and give the **same output** at every input of it. Formulas that simplify to the same thing are not enough, because simplifying can quietly change the domain.

For example, $\dfrac{x^2 - 4}{x - 2} = \dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$ only **for $x \ne 2$**. The left side is undefined at $x = 2$, while $x + 2$ equals $4$ there. Different domains, so the functions are different: the graph of the first is the line $y = x + 2$ with a **hole** at $(2, 4)$.

The input letter does not matter: $f(x) = x^2$ and $g(t) = t^2$ are the same function.

---

## Example: are these two functions equal?
:: role=example kp=domain-and-range id=domain-and-range-sec3

Is $f(x) = \dfrac{x^2 + 3x}{x}$ equal to $g(x) = x + 3$?

**Step 1: the definition.** Equal means same domain **and** same outputs. So find both domains first.

**Step 2: the domains.** $f$ divides by $x$, so $D(f) = \mathbb{R} \setminus \{0\}$. $g$ is a polynomial, so $D(g) = \mathbb{R}$.

**Step 3: the outputs where both exist.** For $x \ne 0$, $\dfrac{x(x + 3)}{x} = x + 3$, so the outputs agree there.

**Step 4: verdict.** The domains differ ($0$ is in $D(g)$ but not in $D(f)$), so $f \ne g$. Cancelling the $x$ silently assumed $x \ne 0$; that is the trap.

---

:: role=check kp=domain-and-range id=domain-and-range-check-3a
? **From Stewart §1.1 #1.** Let $f(x) = x + \sqrt{2 - x}$ and $g(u) = u + \sqrt{2 - u}$. Is $f = g$?

1. No, because they use different variables.
2. No, because $f$ is defined at $2$ but $g$ is not.
3. Yes: both have domain $(-\infty, 2]$ and the same rule.
4. Yes, but only for inputs $x \ge 0$.
5. No, because $g$ has a larger domain.

**Correct:** 3

**Solution:**
**Step:** The letter for the input does not matter: both say "add the input to the square root of $2$ minus the input". Both need $2 - x \ge 0$, so both domains are $(-\infty, 2]$. Same domain and same outputs, so $f = g$.

---

:: role=check kp=domain-and-range id=domain-and-range-check-3b
? Let $f(x) = \dfrac{x^2 - 9}{x + 3}$ and $g(x) = x - 3$. At which input is one of them defined and the other not?

**Answer:** -3

**Solution:**
**Step:** For $x \ne -3$, $\frac{(x - 3)(x + 3)}{x + 3} = x - 3$, so the outputs agree there. But $f$ divides by $x + 3$, so it is undefined at $x = -3$, where $g(-3) = -6$. The domains differ at $-3$, so $f \ne g$.

---

# Lesson: recap
:: id=domain-and-range-recap minutes=3

## Method
:: role=tutorial kp=domain-and-range

**Domain:** remove inputs that make a denominator $0$, an even root's inside negative, or a log's inside $\le 0$. A root in a denominator needs its inside $> 0$. Odd roots accept everything.

**Range:** build it from what each piece can produce ($x^2 \ge 0$, $\sqrt{\ } \ge 0$), or solve $f(x) = y$ for $x$.

**Equal functions:** same domain **and** same outputs. Cancelling a factor can change the domain.

Example: $h(x) = \sqrt{x + 4} + \dfrac{2}{x}$ needs $x \ge -4$ and $x \ne 0$, so $D = [-4, 0) \cup (0, \infty)$.

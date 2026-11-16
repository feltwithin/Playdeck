---
topic: choosing-a-constant
title: Choosing constants to make a function continuous
order: 410
kps:
  - key: choosing-a-constant
    title: "Finding the constants that make a piecewise function continuous everywhere"
    prerequisites: [continuity-on-intervals/continuity-on-intervals]
---

# Lesson: full
:: id=choosing-constant-lesson minutes=11 title="Choosing constants to make a function continuous"

## Continuity gives an equation
:: role=tutorial kp=choosing-a-constant

When a piecewise formula contains an unknown constant, continuity at a break point $a$ becomes an **equation**:

$$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a).$$

Compute each side with its own piece, keeping the constant as a letter, and set them equal. Each piece is usually continuous on its own interval, so the break points are the only conditions.

One unknown needs one break point; **two unknowns** need two break points, and their two equations are solved together.

---

## Example: one constant
:: role=example kp=choosing-a-constant id=choosing-constant-sec1

Find $a$ so that $f(x) = \begin{cases} ax^2 + 1, & x < -1, \\ x, & x \ge -1 \end{cases}$ is continuous everywhere.

**Step 1: where to look.** Each piece is a polynomial, so only $x = -1$ matters.

**Step 2: both sides.** Left: $a(-1)^2 + 1 = a + 1$. Right and value: $f(-1) = -1$.

**Step 3: solve.** $a + 1 = -1$, so $a = -2$.

**Step 4: check.** With $a = -2$, the left piece gives $-2 + 1 = -1$ at $x = -1$, matching the right piece ✓.

---

:: role=check kp=choosing-a-constant id=choosing-constant-check-1a
? Find $a$ so that $f(x) = \begin{cases} ax + 3, & x < 2, \\ x^2 - a, & x \ge 2 \end{cases}$ is continuous everywhere.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** At $x = 2$: left $2a + 3$, right and value $4 - a$. So $2a + 3 = 4 - a$, giving $3a = 1$ and $a = \frac13$.

---

:: role=check kp=choosing-a-constant id=choosing-constant-check-1b
? **From Stewart §1.8 #45.** Find $c$ so that $f(x) = \begin{cases} cx^2 + 2x, & x < 2, \\ x^3 - cx, & x \ge 2 \end{cases}$ is continuous everywhere.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** At $x = 2$: left $4c + 4$, right and value $8 - 2c$. So $4c + 4 = 8 - 2c$, giving $6c = 4$ and $c = \frac23$.

---

## Two constants, two break points
:: role=tutorial kp=choosing-a-constant

With two unknowns $a$ and $b$ and two break points, write the continuity equation at **each** break point. You get a linear system in $a$ and $b$; solve it by substitution or elimination, then check both break points.

If a piece is undefined at a break point as written (such as $\frac{x^2 - 4}{x - 2}$ at $2$), use its **limit** there: factor and cancel first.

---

## Example: two constants
:: role=example kp=choosing-a-constant id=choosing-constant-sec2

Find $a$ and $b$ so that $f(x) = \begin{cases} x^2 + a, & x < 1, \\ bx, & 1 \le x \le 2, \\ 2x + a, & x > 2 \end{cases}$ is continuous everywhere.

**Step 1: at $x = 1$.** Left $1 + a$, right and value $b$. So $1 + a = b$.

**Step 2: at $x = 2$.** Left and value $2b$, right $4 + a$. So $2b = 4 + a$.

**Step 3: solve.** Substitute $b = 1 + a$: $2 + 2a = 4 + a$, so $a = 2$ and $b = 3$.

**Step 4: check.** At $1$: $1 + 2 = 3 = 3 \cdot 1$ ✓. At $2$: $3 \cdot 2 = 6 = 4 + 2$ ✓.

---

:: role=check kp=choosing-a-constant id=choosing-constant-check-2a
? Let $f(x) = \begin{cases} ax + b, & x < 0, \\ x^2 + 1, & 0 \le x \le 1, \\ 3x + b, & x > 1. \end{cases}$ Find $b$ so that $f$ is continuous at $1$.

**Answer:** -1

**Solution:**
**Step:** At $x = 1$: left and value $1 + 1 = 2$, right $3 + b$. So $3 + b = 2$, giving $b = -1$.

---

:: role=check kp=choosing-a-constant id=choosing-constant-check-2b
? With $b = -1$ from the previous question, find $a$ so that $f$ is also continuous at $0$, or decide that no $a$ works.

1. $a = 0$
2. $a = 1$
3. $a = -1$
4. Any $a$ works, but $b$ would have to be $1$; so with $b = -1$, no $a$ works.
5. $a = 2$

**Correct:** 4

**Solution:**
**Step:** At $x = 0$: left $a \cdot 0 + b = b = -1$, right and value $0 + 1 = 1$. The constant $a$ drops out, and $-1 \ne 1$, so no choice of $a$ helps: continuity at $0$ would need $b = 1$.

---

# Lesson: recap
:: id=choosing-constant-recap minutes=2

## Method
:: role=tutorial kp=choosing-a-constant

At each break point, set left limit = right limit = value, computing each side with its own piece. One equation per break point; solve the system; check every break point.

Example: $f(x) = kx$ for $x \le 3$ and $x^2 - 3$ for $x > 3$ needs $3k = 6$, so $k = 2$.

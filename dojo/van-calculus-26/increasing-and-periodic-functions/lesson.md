---
topic: increasing-and-periodic-functions
title: Increasing, decreasing and periodic functions
order: 150
kps:
  - key: increasing-and-periodic
    title: "Finding where a function increases or decreases, and finding the period of a trigonometric function"
    prerequisites: [quadratic-functions/quadratic-functions]
---

# Lesson: full
:: id=increasing-and-periodic-lesson minutes=12 title="Increasing, decreasing and periodic functions"

## Increasing and decreasing on an interval
:: role=tutorial kp=increasing-and-periodic

A function $f$ is **increasing** on an interval $I$ if, for all $x_1, x_2$ in $I$,

$$x_1 < x_2 \implies f(x_1) \le f(x_2),$$

and **decreasing** on $I$ if $x_1 < x_2 \implies f(x_1) \ge f(x_2)$. (With strict inequalities we say *strictly* increasing or decreasing.) In words: moving right along the graph, an increasing function never goes down.

Whether a function increases depends on the **interval**. $x^2$ decreases on $(-\infty, 0)$ (for example $-3 < -2$ but $9 > 4$) and increases on $(0, \infty)$. A parabola switches at its vertex.

Be careful with gaps in the domain: $\frac1x$ decreases on $(-\infty, 0)$ and on $(0, \infty)$ separately, but **not** on their union, since $-1 < 1$ while $f(-1) = -1 < f(1) = 1$.

---

## Example: where a parabola falls
:: role=example kp=increasing-and-periodic id=increasing-and-periodic-sec1

On which interval is $f(x) = -2x^2 + 8x - 1$ increasing?

**Step 1: the shape.** $a = -2 < 0$, so the parabola opens downward: it rises up to the vertex and falls after it.

**Step 2: the vertex.** $x_v = -\frac{b}{2a} = -\frac{8}{-4} = 2$.

**Step 3: read the intervals.** It increases on $(-\infty, 2)$ and decreases on $(2, \infty)$.

**Step 4: check with numbers.** $f(0) = -1$, $f(1) = 5$, $f(2) = 7$, $f(3) = 5$: rising up to $x = 2$, then falling ✓.

---

:: role=check kp=increasing-and-periodic id=increasing-and-periodic-check-1a
? On which interval is $f(x) = (x - 3)^2$ decreasing?

1. $(3, \infty)$
2. $(-3, \infty)$
3. $(-\infty, 3)$
4. $(-\infty, -3)$
5. $\mathbb{R}$

**Correct:** 3

**Solution:**
**Step:** This is $x^2$ moved $3$ units right: an upward parabola with vertex at $x = 3$. It falls to the left of the vertex, on $(-\infty, 3)$. Option 4 uses the wrong sign for the vertex.

---

:: role=check kp=increasing-and-periodic id=increasing-and-periodic-check-1b
? Let $f(x) = \dfrac1x$. Which statement is true?

1. $f$ is decreasing on $(-\infty, 0) \cup (0, \infty)$.
2. $f$ is increasing on $(0, \infty)$.
3. $f$ is decreasing on $(0, \infty)$ and on $(-\infty, 0)$, but not on their union.
4. $f$ is increasing on $(-\infty, 0)$.
5. $f$ is neither increasing nor decreasing on any interval.

**Correct:** 3

**Solution:**
**Step:** On each side of $0$ a bigger $x$ gives a smaller $\frac1x$. Across the gap it fails: $-1 < 1$ but $f(-1) = -1 < f(1) = 1$. So option 1, which joins the two intervals, is the trap.

---

## Periodic functions
:: role=tutorial kp=increasing-and-periodic

A function is **periodic** with period $T > 0$ if $f(x + T) = f(x)$ for all $x$: its graph repeats every $T$ units. The smallest such $T$ is **the** period.

$\sin x$ and $\cos x$ have period $2\pi$; $\tan x$ and $\cot x$ have period $\pi$. For $b > 0$, the argument $bx$ runs through one full cycle while $x$ runs through $\frac1b$ of it, so

$$\text{period of } \sin(bx), \cos(bx) = \frac{2\pi}{b}, \qquad \text{period of } \tan(bx) = \frac{\pi}{b}.$$

So $\sin(2x)$ repeats twice as often as $\sin x$, and $\sin\frac x2$ half as often. Adding a constant or multiplying the whole function by a constant does not change the period.

---

## Example: the period of a transformed sine
:: role=example kp=increasing-and-periodic id=increasing-and-periodic-sec2

Find the period of $g(x) = 3\sin\!\left(\dfrac{x}{4}\right) + 1$.

**Step 1: what matters.** Only the factor in front of $x$ inside the sine changes the period. The $3$ (height) and the $+1$ (shift up) do not.

**Step 2: read $b$.** $\frac x4 = \frac14 x$, so $b = \frac14$.

**Step 3: apply the rule.** The period is $\dfrac{2\pi}{b} = \dfrac{2\pi}{1/4} = 8\pi$.

**Step 4: check.** $g(x + 8\pi) = 3\sin\!\left(\frac x4 + 2\pi\right) + 1 = g(x)$ ✓.

---

:: role=check kp=increasing-and-periodic id=increasing-and-periodic-check-2a
? Find the period of $f(x) = \sin(3x)$.

**Answer:** \frac{2\pi}{3}

**Solution:**
**Step:** $\sin(bx)$ has period $\frac{2\pi}{b}$, here $\frac{2\pi}{3}$. Check: $\sin\!\left(3\left(x + \frac{2\pi}{3}\right)\right) = \sin(3x + 2\pi) = \sin 3x$ ✓. Answering $6\pi$ multiplies instead of dividing.

---

:: role=check kp=increasing-and-periodic id=increasing-and-periodic-check-2b
? What is the period of $g(x) = \tan(2x)$?

**Answer:** \frac{\pi}{2}

**Solution:**
**Step:** $\tan x$ has period $\pi$, not $2\pi$, so $\tan(bx)$ has period $\frac{\pi}{b} = \frac{\pi}{2}$. Using the sine rule $\frac{2\pi}{b}$ by mistake gives $\pi$.

---

# Lesson: recap
:: id=increasing-and-periodic-recap minutes=3

## Method
:: role=tutorial kp=increasing-and-periodic

Increasing on $I$: $x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$. Always name the interval; a parabola switches at its vertex, and a gap in the domain splits the intervals.

Period: $f(x + T) = f(x)$. $\sin(bx)$, $\cos(bx)$: $\frac{2\pi}{b}$; $\tan(bx)$: $\frac{\pi}{b}$. Amplitude and vertical shift don't change it.

Example: $5\cos(\pi x) - 2$ has period $\frac{2\pi}{\pi} = 2$.

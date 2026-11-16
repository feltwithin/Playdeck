---
topic: chain-rule-from-values
title: The Chain Rule from Tables and Graphs
order: 620
kps:
  - key: chain-rule-from-values
    title: "Evaluating derivatives of compositions from tables of values and from graphs"
    prerequisites: [chains-inside-rules/chains-inside-rules]
---

# Lesson: full
:: id=chain-rule-from-values-lesson minutes=14 title="The Chain Rule from Tables and Graphs"

## The Chain Rule at a point
:: role=tutorial kp=chain-rule-from-values

Often we know only some **values** of $f$, $g$ and their derivatives, from a table or a graph, not formulas. The Chain Rule still works at a single point $a$:

$$(f\circ g)'(a) = f'\big(g(a)\big)\cdot g'(a).$$

**Order of work:**

1. Find $g(a)$ first. This is the point where the outer derivative $f'$ must be evaluated.
2. Read $f'\big(g(a)\big)$ and $g'(a)$.
3. Multiply.

The most common error is $f'(a)\cdot g'(a)$: evaluating the outer derivative at $a$ instead of at $g(a)$.

---

## Example: from a table
:: role=example kp=chain-rule-from-values id=chain-rule-from-values-sec1

**From Stewart §2.5 #63.** Use the table to find $h'(1)$ for $h(x) = f(g(x))$.

| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |
|---|---|---|---|---|
| $1$ | $3$ | $2$ | $4$ | $6$ |
| $2$ | $1$ | $8$ | $5$ | $7$ |
| $3$ | $7$ | $2$ | $7$ | $9$ |

**Step 1: the inner value.** $g(1) = 2$, so the outer derivative is needed at $2$.

**Step 2: read the derivatives.** $f'(2) = 5$ and $g'(1) = 6$.

**Step 3: multiply.** $h'(1) = f'(g(1))\,g'(1) = 5\cdot 6 = 30$.

**Step 4: the trap.** $f'(1)\,g'(1) = 4\cdot 6 = 24$ uses the wrong row for $f'$.

---

:: role=check kp=chain-rule-from-values id=chain-rule-from-values-check-1a
? Suppose $g(3) = 2$, $g'(3) = 4$, $f(3) = 7$, $f'(2) = -1$ and $f'(3) = 5$. Find $F'(3)$ for $F(x) = f(g(x))$.

**Answer:** -4

**Solution:**
**Step:** The inner value is $g(3) = 2$, so the outer derivative is needed at $2$, not at $3$: $f'(2) = -1$.
**Step:** Multiply by the inner derivative: $F'(3) = f'(g(3))\,g'(3) = (-1)\cdot 4 = -4$. The values $f(3)$ and $f'(3)$ are distractors.

---

:: role=check kp=chain-rule-from-values id=chain-rule-from-values-check-1b
? Suppose $f(1) = 2$ and $f'(1) = 5$. Find $h'(1)$ for $h(x) = [f(x)]^3$.

**Answer:** 60

**Solution:**
**Step:** Here the outer function is the cube and the inner is $f$: by the general power rule, $h'(x) = 3[f(x)]^2 f'(x)$.
**Step:** At $x = 1$, substitute the values: $h'(1) = 3\cdot 2^2\cdot 5 = 60$.

---

## Slopes read off a graph
:: role=tutorial kp=chain-rule-from-values

When $f$ and $g$ are given by **graphs made of straight segments**, the derivative at a point is the **slope of the segment** through that point:

$$\text{slope} = \frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1}.$$

At a **corner**, where two segments with different slopes meet, the derivative does not exist. If the Chain Rule needs a derivative at a corner, the composite's derivative may not exist either.

So: first read $g(a)$ off the graph, then find which segment of $f$ contains $g(a)$, and use its slope.

---

## Example: compositions from two graphs
:: role=example kp=chain-rule-from-values id=chain-rule-from-values-sec2

With $f$ and $g$ as in the graph, let $u(x) = f(g(x))$ and $v(x) = g(f(x))$. Find $u'(4)$ and $v'(3)$.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Step 1: slopes of the segments.** $f$: $-1$ on $[-1, 0]$, $\frac{4 - 0}{2 - 0} = 2$ on $[0, 2]$, $\frac{3 - 4}{6 - 2} = -\frac14$ on $[2, 6]$. $g$: $\frac{0 - 6}{2 - 0} = -3$ on $[0, 2]$, $\frac{2 - 0}{5 - 2} = \frac23$ on $[2, 5]$.

**Step 2: $u'(4)$.** $g(4) = 0 + \frac23\cdot 2 = \frac43$, which lies in $[0, 2]$ where $f$ has slope $2$. So $u'(4) = f'\!\left(\frac43\right)g'(4) = 2\cdot\frac23 = \frac43$.

**Step 3: $v'(3)$.** $f(3) = 4 - \frac14 = \frac{15}{4}$, which lies in $[2, 5]$ where $g$ has slope $\frac23$. And $f'(3) = -\frac14$.

**Step 4: so** $v'(3) = g'\!\left(\frac{15}4\right)f'(3) = \frac23\cdot\left(-\frac14\right) = -\frac16$.

---

:: role=check kp=chain-rule-from-values id=chain-rule-from-values-check-2a
? Using the same graphs of $f$ and $g$, find $w'(4)$ for $w(x) = g(g(x))$.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Answer:** -2

**Solution:**
**Step:** The inner value is $g(4) = \frac43$, which lies in $[0, 2]$, where $g$ has slope $-3$. So the outer derivative is $g'\!\left(\frac43\right) = -3$.
**Step:** The inner derivative is $g'(4) = \frac23$, so $w'(4) = (-3)\cdot\frac23 = -2$.

---

:: role=check kp=chain-rule-from-values id=chain-rule-from-values-check-2b
? Using the same graphs, find $v'\!\left(\frac12\right)$ for $v(x) = g(f(x))$.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Answer:** -6

**Solution:**
**Step:** The inner value is $f\!\left(\frac12\right) = 2\cdot\frac12 = 1$ (on the slope-$2$ segment through the origin), and $f'\!\left(\frac12\right) = 2$.
**Step:** At $1$, $g$ is on the segment with slope $-3$, so $v'\!\left(\frac12\right) = g'(1)\,f'\!\left(\frac12\right) = (-3)\cdot 2 = -6$.

---

# Lesson: recap
:: id=chain-rule-from-values-recap minutes=2

## Method
:: role=tutorial kp=chain-rule-from-values

$(f\circ g)'(a) = f'(g(a))\,g'(a)$: find $g(a)$ first, read $f'$ there, multiply by $g'(a)$. On a segment graph the derivative is the segment's slope; at a corner it does not exist.

Example: $g(2) = 5$, $g'(2) = 3$, $f'(5) = -2$ give $(f\circ g)'(2) = -6$.

---
topic: graph-transformations
title: Transformations of graphs
order: 220
kps:
  - key: graph-transformations
    title: "Shifting, stretching and reflecting graphs, and reading a formula as a sequence of transformations"
    prerequisites: [combining-and-composing/combining-and-composing]
---

# Lesson: full
:: id=graph-transformations-lesson minutes=15 title="Transformations of graphs"

## Shifts
:: role=tutorial kp=graph-transformations

Starting from $y = f(x)$ and a number $c > 0$:

| formula | graph |
|---|---|
| $y = f(x) + c$ | shift **up** $c$ |
| $y = f(x) - c$ | shift **down** $c$ |
| $y = f(x - c)$ | shift **right** $c$ |
| $y = f(x + c)$ | shift **left** $c$ |

A change **outside** $f$ acts on the outputs, so it moves the graph vertically, in the direction you expect. A change **inside** acts on the inputs and goes the **opposite** way: $f(x - 3)$ reaches the value $f(0)$ at $x = 3$, so the graph moves right.

---

## Example: shifting a parabola
:: role=example kp=graph-transformations id=graph-transformations-sec1

Describe $y = x^2 - 4x + 5$ as a transformation of $y = x^2$.

**Step 1: complete the square.** $x^2 - 4x + 5 = (x^2 - 4x + 4) + 1 = (x - 2)^2 + 1$.

**Step 2: read the inside.** $(x - 2)^2$ is $x^2$ with $x$ replaced by $x - 2$: shift **right** $2$.

**Step 3: read the outside.** $+1$ outside: shift **up** $1$.

**Step 4: check.** The vertex of $x^2$ moves from $(0, 0)$ to $(2, 1)$, and indeed $-\frac{b}{2a} = 2$ with value $4 - 8 + 5 = 1$ ✓.

---

:: role=check kp=graph-transformations id=graph-transformations-check-1a
? The graph of $y = \sqrt{x}$ is shifted $3$ units left and $2$ units down. Enter the new formula.

**Answer:** \sqrt{x+3}-2

**Solution:**
**Step:** Left $3$ is inside: $\sqrt{x + 3}$. Down $2$ is outside: subtract $2$. So $y = \sqrt{x + 3} - 2$. Writing $\sqrt{x - 3}$ moves right instead.

---

:: role=check kp=graph-transformations id=graph-transformations-check-1b
? How is the graph of $y = \lvert x - 2 \rvert$ obtained from $y = \lvert x \rvert$?

1. Shift up $2$.
2. Shift down $2$.
3. Shift right $2$.
4. Shift left $2$.
5. Reflect in the $x$-axis.

**Correct:** 3

**Solution:**
**Step:** The $-2$ is inside the bars, so it shifts the graph horizontally, opposite to its sign: right $2$. The corner moves from $(0, 0)$ to $(2, 0)$. Compare $\lvert x \rvert - 2$, which shifts down.

---

## Stretches and reflections
:: role=tutorial kp=graph-transformations

For $c > 1$:

| formula | graph |
|---|---|
| $y = c f(x)$ | stretch **vertically** by $c$ |
| $y = \frac1c f(x)$ | shrink vertically by $c$ |
| $y = f(cx)$ | shrink **horizontally** by $c$ |
| $y = f\left(\frac xc\right)$ | stretch horizontally by $c$ |
| $y = -f(x)$ | reflect in the **$x$-axis** |
| $y = f(-x)$ | reflect in the **$y$-axis** |

Again, inside acts the opposite way: $f(2x)$ runs through the graph twice as fast, so it is squeezed. This is why $\sin 2x$ has period $\pi$.

**Several transformations:** read them in the order you would compute: inside changes first (shift, then stretch or reflect), then outside ones (stretch or reflect, then shift).

---

## Example: three transformations
:: role=example kp=graph-transformations id=graph-transformations-sec2

Describe $y = 3 - 2\cos x$ as a sequence of transformations of $y = \cos x$.

**Step 1: rewrite in computing order.** $y = -2\cos x + 3$: take $\cos x$, multiply by $2$, change sign, add $3$.

**Step 2: stretch.** $2\cos x$: vertical stretch by $2$; the graph now runs between $-2$ and $2$.

**Step 3: reflect.** $-2\cos x$: reflect in the $x$-axis.

**Step 4: shift.** $+3$: shift up $3$. The final graph oscillates between $1$ and $5$, with value $1$ at $x = 0$.

---

:: role=check kp=graph-transformations id=graph-transformations-check-2a
? The graph of $y = e^x$ is reflected in the $y$-axis and then shifted up $1$. Enter the new formula.

**Answer:** e^{-x}+1

**Solution:**
**Step:** Reflecting in the $y$-axis replaces $x$ by $-x$: $e^{-x}$. Shifting up adds outside: $e^{-x} + 1$. Writing $-e^x + 1$ reflects in the $x$-axis instead.

---

:: role=check kp=graph-transformations id=graph-transformations-check-2b
? How is $y = 2\sqrt{x + 1}$ obtained from $y = \sqrt{x}$?

1. Shift right $1$, then stretch vertically by $2$.
2. Shift left $1$, then stretch vertically by $2$.
3. Shift left $1$, then shrink horizontally by $2$.
4. Stretch horizontally by $2$, then shift up $1$.
5. Shift up $1$, then stretch vertically by $2$.

**Correct:** 2

**Solution:**
**Step:** Inside, $x + 1$ shifts left $1$. Outside, the factor $2$ stretches vertically by $2$. Option 3 puts the factor inside, which would be $\sqrt{2(x + 1)}$.

---

# Lesson: recap
:: id=graph-transformations-recap minutes=3

## Method
:: role=tutorial kp=graph-transformations

Outside changes act on outputs (vertical, as expected): $f + c$ up, $cf$ stretch, $-f$ reflect in the $x$-axis. Inside changes act on inputs (horizontal, opposite): $f(x - c)$ right, $f(cx)$ shrink, $f(-x)$ reflect in the $y$-axis.

Read a formula in computing order: inside first, then the outside multiplications, then the outside additions.

Example: $1 - \frac1x$ is $\frac1x$ reflected in the $x$-axis, then shifted up $1$.

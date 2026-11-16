:: id=graph-transformations-01 kp=graph-transformations d=1 section=graph-transformations-sec1
? **From Stewart §1.3 #1.** The graph of $y = f(x)$ is shifted $3$ units to the right. Which formula gives the new graph?

1. $y = f(x) + 3$
2. $y = f(x) - 3$
3. $y = f(x - 3)$
4. $y = f(x + 3)$
5. $y = 3f(x)$

**Correct:** 3

**Solution:**
**Step:** A horizontal shift changes the **input**, so the $3$ goes inside the function, and inside changes act in the opposite direction to their sign.
**Step:** For the new graph to reach $f(0)$ at $x = 3$, we need the input $x - 3$: $y = f(x - 3)$ moves the graph right.
**Step:** $f(x + 3)$ shifts left, and $f(x) \pm 3$ shift up or down, because adding outside changes the output.

---

:: id=graph-transformations-02 kp=graph-transformations d=2 section=graph-transformations-sec2
? **From Stewart §1.3 #2.** How is the graph of $y = f(8x)$ obtained from the graph of $y = f(x)$?

1. Stretch vertically by a factor of $8$.
2. Shrink horizontally by a factor of $8$.
3. Stretch horizontally by a factor of $8$.
4. Shift left $8$ units.
5. Shrink vertically by a factor of $8$.

**Correct:** 2

**Solution:**
**Step:** The $8$ multiplies the **input**, so the change is horizontal, and inside changes act the opposite way from what the number suggests.
**Step:** $f(8x)$ reaches the value $f(8)$ already at $x = 1$: it runs through the graph $8$ times as fast, so the graph is squeezed towards the $y$-axis.
**Step:** So it is a horizontal shrink by $8$. A vertical stretch by $8$ would be $8f(x)$, with the $8$ outside.

---

:: id=graph-transformations-03 kp=graph-transformations d=2 section=graph-transformations-sec2
? **From Stewart §1.3 #2(e).** How is the graph of $y = -f(x) - 1$ obtained from the graph of $y = f(x)$?

1. Reflect in the $y$-axis, then shift down $1$.
2. Reflect in the $x$-axis, then shift down $1$.
3. Shift down $1$, then reflect in the $x$-axis.
4. Reflect in the $x$-axis, then shift up $1$.
5. Shift left $1$, then reflect in the $x$-axis.

**Correct:** 2

**Solution:**
**Step:** Both changes are outside $f$, so both act on the outputs: they are vertical. Read them in computing order: first negate, then subtract $1$.
**Step:** $-f(x)$ flips every output's sign: reflection in the $x$-axis.
**Step:** Then $-1$ moves everything down $1$.
**Step:** Option 3 does it in the other order, which gives $-(f(x) - 1) = -f(x) + 1$, a different graph.

---

:: id=graph-transformations-04 kp=graph-transformations d=1 section=graph-transformations-sec1
? **From Stewart §1.3 #10.** How is the graph of $y = (x - 3)^2$ obtained from $y = x^2$?

1. Shift up $3$.
2. Shift down $3$.
3. Shift right $3$.
4. Shift left $3$.
5. Stretch horizontally by $3$.

**Correct:** 3

**Solution:**
**Step:** The $-3$ sits inside the square, with $x$: it is a horizontal shift, in the opposite direction to its sign.
**Step:** $(x - 3)^2$ is $0$ at $x = 3$, where $x^2$ was $0$ at $x = 0$: the vertex has moved right $3$.
**Step:** So shift right $3$. The formula $x^2 - 3$ would shift down instead.

---

:: id=graph-transformations-05 kp=graph-transformations d=2 section=graph-transformations-sec2
? **From Stewart §1.3 #12.** How is the graph of $y = 1 - \dfrac1x$ obtained from $y = \dfrac1x$?

1. Shift up $1$.
2. Reflect in the $y$-axis, then shift up $1$.
3. Reflect in the $x$-axis, then shift up $1$.
4. Shift right $1$, then reflect in the $x$-axis.
5. Shift down $1$, then reflect in the $x$-axis.

**Correct:** 3

**Solution:**
**Step:** Rewrite in computing order: $y = -\frac1x + 1$. Both changes are outside, so both are vertical.
**Step:** $-\frac1x$ negates every output: reflection in the $x$-axis.
**Step:** $+1$ then shifts up $1$, so the horizontal asymptote moves from $y = 0$ to $y = 1$.
**Step:** For $\frac1x$ a reflection in the $y$-axis gives the same graph as one in the $x$-axis (it is odd), but the formula's minus sign is outside, so option 3 describes it.

---

:: id=graph-transformations-06 kp=graph-transformations d=3 section=graph-transformations-sec2
? **From Stewart §1.3 #13.** How is the graph of $y = 2\cos 3x$ obtained from $y = \cos x$?

1. Stretch horizontally by $3$ and vertically by $2$.
2. Shrink horizontally by $3$ and stretch vertically by $2$.
3. Shrink horizontally by $2$ and stretch vertically by $3$.
4. Shift right $3$ and up $2$.
5. Stretch vertically by $6$.

**Correct:** 2

**Solution:**
**Step:** Separate the inside from the outside. Inside, $3x$ multiplies the input; outside, $2$ multiplies the output.
**Step:** The inside factor $3$ squeezes the graph horizontally by $3$: the period becomes $\frac{2\pi}{3}$.
**Step:** The outside factor $2$ stretches it vertically by $2$: it now oscillates between $-2$ and $2$.
**Step:** Option 1 gets the inside direction wrong; option 5 multiplies the two numbers, but they act in different directions.

---

:: id=graph-transformations-07 kp=graph-transformations d=3 section=graph-transformations-sec1
? **From Stewart §1.3 #15.** Write $y = x^2 - 4x + 5$ as $(x - h)^2 + k$. Enter $h$ and $k$.

**Input:** $h =$
**Answer:** 2
**Input:** $k =$
**Answer:** 1

**Solution:**
**Step:** To see a parabola as a shifted $x^2$, complete the square: take half the coefficient of $x$, square it, and add and subtract it.
**Step:** Half of $-4$ is $-2$, and $(-2)^2 = 4$: $x^2 - 4x + 5 = (x^2 - 4x + 4) + 1 = (x - 2)^2 + 1$.
**Step:** So $h = 2$ and $k = 1$: the graph is $x^2$ shifted right $2$ and up $1$.
**Step:** Check by expanding: $(x - 2)^2 + 1 = x^2 - 4x + 4 + 1$ ✓.

---

:: id=graph-transformations-08 kp=graph-transformations d=2 section=graph-transformations-sec2
? **From Stewart §1.3 #17.** How is the graph of $y = 2 - \sqrt{x}$ obtained from $y = \sqrt{x}$?

1. Reflect in the $x$-axis, then shift up $2$.
2. Reflect in the $y$-axis, then shift up $2$.
3. Shift right $2$, then reflect in the $x$-axis.
4. Shift up $2$, then reflect in the $x$-axis.
5. Shift down $2$.

**Correct:** 1

**Solution:**
**Step:** Rewrite in computing order: $y = -\sqrt{x} + 2$. Both changes are outside the root.
**Step:** $-\sqrt{x}$ reflects the graph in the $x$-axis: it now goes downward from the origin.
**Step:** $+2$ shifts it up $2$, so it starts at $(0, 2)$ and falls.
**Step:** Option 4 does the shift first, which would give $-(\sqrt{x} + 2) = -\sqrt x - 2$.

---

:: id=graph-transformations-09 kp=graph-transformations d=3 section=graph-transformations-sec2
? **From Stewart §6.2 #13.** Starting with $y = e^x$, write the equation of the graph that results from reflecting in the $y$-axis and then in the $x$-axis.

**Answer:** -e^{-x}

**Solution:**
**Step:** Each reflection has its own place in the formula: reflecting in the $y$-axis changes the input ($x \to -x$), and reflecting in the $x$-axis changes the output (multiply by $-1$).
**Step:** In the $y$-axis: $e^x$ becomes $e^{-x}$.
**Step:** Then in the $x$-axis: $e^{-x}$ becomes $-e^{-x}$.
**Step:** So $y = -e^{-x}$. Check one point: $(0, 1)$ goes to $(0, 1)$ and then to $(0, -1)$, and $-e^0 = -1$ ✓.

---

:: id=graph-transformations-10 kp=graph-transformations d=4 section=graph-transformations-sec1
? **From Stewart §6.2 #14.** Write the equation of the graph that results from reflecting $y = e^x$ about the line $y = 4$.

**Answer:** 8-e^x

**Solution:**
**Step:** A reflection about a horizontal line keeps each $x$ and moves each output to the same distance on the other side of the line. A point at height $y$ goes to height $4 + (4 - y) = 8 - y$.
**Step:** Apply this to every output of $e^x$: the new height is $8 - e^x$.
**Step:** As a sequence of standard moves: reflect in the $x$-axis ($-e^x$), then shift up $8$.
**Step:** Check: $(0, 1)$ is $3$ below the line $y = 4$, so its image is $3$ above it, at $(0, 7)$; and $8 - e^0 = 7$ ✓.

---

:: id=graph-transformations-11 kp=graph-transformations d=4 section=graph-transformations-sec1
? **From Stewart §6.2 #14.** Write the equation of the graph that results from reflecting $y = e^x$ about the line $x = 2$.

**Answer:** e^{4-x}

**Solution:**
**Step:** A reflection about a vertical line keeps each height and mirrors the inputs: the point at $x$ goes to $2 + (2 - x) = 4 - x$. So the new graph at $x$ has the height the old one had at $4 - x$.
**Step:** That gives $y = e^{4 - x}$.
**Step:** As standard moves: reflect in the $y$-axis ($e^{-x}$), then shift right $4$ ($e^{-(x - 4)} = e^{4 - x}$).
**Step:** Check: the point $(0, 1)$ is $2$ left of the line, so its image is $2$ right of it, at $(4, 1)$; and $e^{4 - 4} = 1$ ✓.

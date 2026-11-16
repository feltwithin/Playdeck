:: id=combining-and-composing-01 kp=combining-and-composing d=1 section=combining-and-composing-sec1
? **From Stewart §1.3 #31.** Let $f(x) = x^3 + 2x^2$ and $g(x) = 3x^2 - 1$. Find $(f - g)(x)$.

**Answer:** x^3-x^2+1

**Solution:**
**Step:** The difference of two functions subtracts their outputs: $(f - g)(x) = f(x) - g(x) = (x^3 + 2x^2) - (3x^2 - 1)$.
**Step:** The minus sign applies to **both** terms of $g$: $-(3x^2 - 1) = -3x^2 + 1$.
**Step:** Collect like terms: $x^3 + 2x^2 - 3x^2 + 1 = x^3 - x^2 + 1$. Its domain is $\mathbb{R}$, since both are polynomials.

---

:: id=combining-and-composing-02 kp=combining-and-composing d=2 section=combining-and-composing-sec1
? **From Stewart §1.3 #31.** Let $f(x) = x^3 + 2x^2$ and $g(x) = 3x^2 - 1$. Find $(fg)(x)$, expanded.

**Answer:** 3x^5+6x^4-x^3-2x^2

**Solution:**
**Step:** The product multiplies the outputs: $(fg)(x) = (x^3 + 2x^2)(3x^2 - 1)$.
**Step:** Multiply each term of the first bracket by each term of the second: $x^3 \cdot 3x^2 = 3x^5$, $x^3 \cdot (-1) = -x^3$, $2x^2 \cdot 3x^2 = 6x^4$, $2x^2 \cdot (-1) = -2x^2$.
**Step:** In order of degree: $3x^5 + 6x^4 - x^3 - 2x^2$, defined for every real $x$.

---

:: id=combining-and-composing-03 kp=combining-and-composing d=3 section=combining-and-composing-sec1
? **From Stewart §1.3 #32.** Let $f(x) = \sqrt{3 - x}$ and $g(x) = \sqrt{x^2 - 1}$. What is the domain of $f + g$?

1. $[-1, 1]$
2. $(-\infty, 3]$
3. $(-\infty, -1] \cup [1, 3]$
4. $(-\infty, -1) \cup (1, 3]$
5. $[1, 3]$

**Correct:** 3

**Solution:**
**Step:** The domain of $f + g$ is the set of $x$ allowed in **both** functions: $D(f) \cap D(g)$.
**Step:** $D(f)$: $3 - x \ge 0$, so $x \le 3$. $D(g)$: $x^2 - 1 \ge 0$, so $x \le -1$ or $x \ge 1$.
**Step:** Intersect: from $x \le 3$ keep the parts with $x \le -1$ or $x \ge 1$, giving $(-\infty, -1] \cup [1, 3]$.
**Step:** Option 4 is the domain of $\frac fg$, which also removes $x = \pm 1$, where $g = 0$. Option 5 forgets the left part.

---

:: id=combining-and-composing-04 kp=combining-and-composing d=1 section=combining-and-composing-sec2
? **From Stewart §1.3 #33.** Let $f(x) = 3x + 5$ and $g(x) = x^2 + x$. Find $(f \circ g)(x)$.

**Answer:** 3x^2+3x+5

**Solution:**
**Step:** $(f \circ g)(x) = f(g(x))$: first apply $g$, then $f$. So take the formula of $f$ and replace its $x$ by $(x^2 + x)$.
**Step:** $f(x^2 + x) = 3(x^2 + x) + 5$.
**Step:** Expand: $3x^2 + 3x + 5$. Check at $x = 1$: $g(1) = 2$ and $f(2) = 11$; the formula gives $3 + 3 + 5 = 11$ ✓.

---

:: id=combining-and-composing-05 kp=combining-and-composing d=2 section=combining-and-composing-sec2
? **From Stewart §1.3 #33.** Let $f(x) = 3x + 5$ and $g(x) = x^2 + x$. Find $(g \circ g)(x)$, expanded.

**Answer:** x^4+2x^3+2x^2+x

**Solution:**
**Step:** $(g \circ g)(x) = g(g(x))$: replace each $x$ in $g$ by the whole of $g(x) = x^2 + x$.
**Step:** $g(x^2 + x) = (x^2 + x)^2 + (x^2 + x)$.
**Step:** Expand the square: $(x^2 + x)^2 = x^4 + 2x^3 + x^2$. Adding $x^2 + x$ gives $x^4 + 2x^3 + 2x^2 + x$.
**Step:** Check at $x = 1$: $g(1) = 2$, $g(2) = 6$, and $1 + 2 + 2 + 1 = 6$ ✓.

---

:: id=combining-and-composing-06 kp=combining-and-composing d=2 section=combining-and-composing-sec2
? **From Stewart §1.3 #34.** Let $f(x) = x^3 - 2$ and $g(x) = 1 - 4x$. Find $(g \circ f)(x)$.

**Answer:** 9-4x^3

**Solution:**
**Step:** $(g \circ f)(x) = g(f(x))$: apply $f$ first, then $g$. Replace the $x$ in $g(x) = 1 - 4x$ by $(x^3 - 2)$.
**Step:** $g(x^3 - 2) = 1 - 4(x^3 - 2) = 1 - 4x^3 + 8$.
**Step:** So $(g \circ f)(x) = 9 - 4x^3$. The other order, $f(g(x)) = (1 - 4x)^3 - 2$, is a different function.

---

:: id=combining-and-composing-07 kp=combining-and-composing d=3 section=combining-and-composing-sec2
? **From Stewart §1.3 #34.** Let $g(x) = 1 - 4x$. Find $(g \circ g)(x)$.

**Answer:** 16x-3

**Solution:**
**Step:** $(g \circ g)(x) = g(g(x))$: replace the $x$ in $g$ by the whole expression $(1 - 4x)$.
**Step:** $g(1 - 4x) = 1 - 4(1 - 4x)$.
**Step:** Distribute the $-4$ over both terms: $1 - 4 + 16x = 16x - 3$.
**Step:** Check at $x = 0$: $g(0) = 1$ and $g(1) = -3$; the formula gives $-3$ ✓. Composing two lines gives a line whose slope is the product of the slopes, $(-4)(-4) = 16$.

---

:: id=combining-and-composing-08 kp=combining-and-composing d=3 section=combining-and-composing-sec2
? **From Stewart §1.3 #39.** Find $f \circ g \circ h$ for $f(x) = 3x - 2$, $g(x) = \sin x$ and $h(x) = x^2$.

**Answer:** 3\sin(x^2)-2

**Solution:**
**Step:** $(f \circ g \circ h)(x) = f(g(h(x)))$: work from the inside out, starting with $h$, the rightmost function.
**Step:** $h(x) = x^2$. Then $g(h(x)) = \sin(x^2)$.
**Step:** Finally $f(\sin(x^2)) = 3\sin(x^2) - 2$.
**Step:** Applying them left to right instead would give $\sin(3x - 2)^2$-type answers; the circle notation always runs right to left.

---

:: id=combining-and-composing-09 kp=combining-and-composing d=4 section=combining-and-composing-sec2
? **From Stewart §1.3 #41.** Find $f \circ g \circ h$ for $f(x) = \sqrt{x - 3}$, $g(x) = x^2$ and $h(x) = x^3 + 2$. Simplify the expression under the root.

**Answer:** \sqrt{x^6+4x^3+1}

**Solution:**
**Step:** Work from the inside out: $h$ first, then $g$, then $f$.
**Step:** $h(x) = x^3 + 2$, then $g(h(x)) = (x^3 + 2)^2 = x^6 + 4x^3 + 4$.
**Step:** Finally $f$ subtracts $3$ and takes the root: $\sqrt{x^6 + 4x^3 + 4 - 3} = \sqrt{x^6 + 4x^3 + 1}$.
**Step:** Check at $x = 0$: $h(0) = 2$, $g(2) = 4$, $f(4) = 1$; and $\sqrt{0 + 0 + 1} = 1$ ✓.

---

:: id=combining-and-composing-10 kp=combining-and-composing d=3 section=combining-and-composing-sec2
? **From Stewart §1.3 #52.** Use the table to evaluate the compositions.

| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $f(x)$ | $3$ | $1$ | $4$ | $2$ | $2$ | $5$ |
| $g(x)$ | $6$ | $3$ | $2$ | $1$ | $2$ | $3$ |

**Input:** $f(g(1)) =$
**Answer:** 5
**Input:** $g(f(1)) =$
**Answer:** 2
**Input:** $(g \circ f)(3) =$
**Answer:** 1

**Solution:**
**Step:** For a composition from a table, look up the **inner** function first, then use its output as the input of the outer function.
**Step:** $f(g(1))$: $g(1) = 6$, then $f(6) = 5$.
**Step:** $g(f(1))$: $f(1) = 3$, then $g(3) = 2$.
**Step:** $(g \circ f)(3) = g(f(3))$: $f(3) = 4$, then $g(4) = 1$. Reading $f(g(3)) = f(2) = 1$ happens to give the same number here, but the method is different.

---

:: id=combining-and-composing-11 kp=combining-and-composing d=4 section=combining-and-composing-sec2
? **From Stewart §1.3 #57.** A ship moves at $30$ km/h parallel to a straight shoreline, $6$ km from shore. It passes a lighthouse at noon. The distance $s$ from the lighthouse is $s = f(d) = \sqrt{d^2 + 36}$, where $d$ is the distance travelled since noon, and $d = g(t) = 30t$ after $t$ hours. Find $(f \circ g)(t)$.

**Answer:** \sqrt{900t^2+36}

**Solution:**
**Step:** The composition chains the two relations: time gives distance travelled, and distance travelled gives distance from the lighthouse. So $(f \circ g)(t) = f(g(t)) = f(30t)$.
**Step:** Replace $d$ in $f(d) = \sqrt{d^2 + 36}$ by $30t$: $\sqrt{(30t)^2 + 36}$.
**Step:** $(30t)^2 = 900t^2$, so $(f \circ g)(t) = \sqrt{900t^2 + 36}$.
**Step:** It means: the distance from the lighthouse $t$ hours after noon. Check at $t = 0$: $\sqrt{36} = 6$ km, the ship's distance from shore ✓.

---

:: id=combining-and-composing-12 kp=combining-and-composing d=5 section=combining-and-composing-sec2
? **From Stewart §1.3 #63(b).** Let $f(x) = 3x + 5$ and $h(x) = 3x^2 + 3x + 2$. Find a function $g$ such that $f \circ g = h$.

**Answer:** x^2+x-1

**Solution:**
**Step:** This is a composition run backwards. We need $f(g(x)) = h(x)$, and $f$ is known: it multiplies its input by $3$ and adds $5$.
**Step:** So $3g(x) + 5 = 3x^2 + 3x + 2$.
**Step:** Solve for $g(x)$: $3g(x) = 3x^2 + 3x - 3$, so $g(x) = x^2 + x - 1$.
**Step:** Check: $f(g(x)) = 3(x^2 + x - 1) + 5 = 3x^2 + 3x + 2 = h(x)$ ✓.
**Step:** Because $f$ is a line, it can be undone step by step; that is what makes this reverse problem solvable.

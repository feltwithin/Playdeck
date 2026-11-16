:: id=chain-rule-from-values-01 kp=chain-rule-from-values d=1 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #61.** If $F(x) = f(g(x))$, where $f(-2) = 8$, $f'(-2) = 4$, $f'(5) = 3$, $g(5) = -2$ and $g'(5) = 6$, find $F'(5)$.

**Answer:** 24

**Solution:**
**Step:** By the Chain Rule at a point, $F'(5) = f'\big(g(5)\big)\cdot g'(5)$. First find the inner value: $g(5) = -2$.
**Step:** So the outer derivative is needed at $-2$: $f'(-2) = 4$. The inner derivative is $g'(5) = 6$.
**Step:** Multiply: $F'(5) = 4\cdot 6 = 24$. The values $f(-2)$ and $f'(5)$ are not needed; $f'(5)$ is the classic trap.

---

:: id=chain-rule-from-values-02 kp=chain-rule-from-values d=2 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #62.** If $h(x) = \sqrt{4 + 3f(x)}$, where $f(1) = 7$ and $f'(1) = 4$, find $h'(1)$.

**Answer:** \frac{6}{5}

**Solution:**
**Step:** The outer function is the square root and the inner is $4 + 3f(x)$, whose derivative is $3f'(x)$.
**Step:** So $h'(x) = \frac{3f'(x)}{2\sqrt{4 + 3f(x)}}$.
**Step:** At $x = 1$: the root is $\sqrt{4 + 3\cdot 7} = \sqrt{25} = 5$, and the top is $3\cdot 4 = 12$.
**Step:** So $h'(1) = \frac{12}{2\cdot 5} = \frac65$.

---

:: id=chain-rule-from-values-03 kp=chain-rule-from-values d=2 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #63.** Use the table to find $H'(1)$ for $H(x) = g(f(x))$.

| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |
|---|---|---|---|---|
| $1$ | $3$ | $2$ | $4$ | $6$ |
| $2$ | $1$ | $8$ | $5$ | $7$ |
| $3$ | $7$ | $2$ | $7$ | $9$ |

**Answer:** 36

**Solution:**
**Step:** Now $g$ is the outer function and $f$ the inner one: $H'(1) = g'\big(f(1)\big)\cdot f'(1)$.
**Step:** The inner value is $f(1) = 3$, so read the outer derivative in row $3$: $g'(3) = 9$.
**Step:** The inner derivative is $f'(1) = 4$, so $H'(1) = 9\cdot 4 = 36$. Using row $1$ for $g'$ would give the wrong $6\cdot 4 = 24$.

---

:: id=chain-rule-from-values-04 kp=chain-rule-from-values d=3 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #64.** With the same table, find $F'(2)$ for $F(x) = f(f(x))$.

| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |
|---|---|---|---|---|
| $1$ | $3$ | $2$ | $4$ | $6$ |
| $2$ | $1$ | $8$ | $5$ | $7$ |
| $3$ | $7$ | $2$ | $7$ | $9$ |

**Answer:** 20

**Solution:**
**Step:** Here $f$ is both the outer and the inner function, so $F'(2) = f'\big(f(2)\big)\cdot f'(2)$.
**Step:** The inner value is $f(2) = 1$, so the outer derivative is $f'(1) = 4$.
**Step:** The inner derivative is $f'(2) = 5$.
**Step:** Multiply: $F'(2) = 4\cdot 5 = 20$. The answer $5\cdot 5 = 25$ forgets to move to the row $f(2) = 1$.

---

:: id=chain-rule-from-values-05 kp=chain-rule-from-values d=3 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #64.** With the same table, find $G'(3)$ for $G(x) = g(g(x))$.

| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |
|---|---|---|---|---|
| $1$ | $3$ | $2$ | $4$ | $6$ |
| $2$ | $1$ | $8$ | $5$ | $7$ |
| $3$ | $7$ | $2$ | $7$ | $9$ |

**Answer:** 63

**Solution:**
**Step:** Here $g$ is both the outer and the inner function, so the Chain Rule gives $G'(3) = g'\big(g(3)\big)\cdot g'(3)$.
**Step:** The inner value is $g(3) = 2$, so read the outer derivative in row $2$, not row $3$: $g'(2) = 7$.
**Step:** The inner derivative is read in row $3$, the point we started from: $g'(3) = 9$.
**Step:** Multiply: $G'(3) = 7\cdot 9 = 63$. Squaring $g'(3)$ to get $81$ is the trap: the two factors come from different rows.

---

:: id=chain-rule-from-values-06 kp=chain-rule-from-values d=3 section=chain-rule-from-values-sec1
? **From Stewart Chapter 2 Review #59.** Suppose $f(1) = 2$, $f'(1) = 3$, $f(2) = 1$, $f'(2) = 2$, $g(1) = 3$, $g'(1) = 1$, $g(2) = 1$ and $g'(2) = 4$. Find $C'(2)$ for $C(x) = f(g(x))$.

**Answer:** 12

**Solution:**
**Step:** The Chain Rule at $2$: $C'(2) = f'\big(g(2)\big)\cdot g'(2)$.
**Step:** The inner value is $g(2) = 1$, so the outer derivative is $f'(1) = 3$.
**Step:** The inner derivative is read at the starting point $2$: $g'(2) = 4$.
**Step:** Multiply: $C'(2) = 3\cdot 4 = 12$. The trap $f'(2)\,g'(2) = 2\cdot 4 = 8$ evaluates $f'$ at the wrong point.

---

:: id=chain-rule-from-values-07 kp=chain-rule-from-values d=3 section=chain-rule-from-values-sec2
? **From Stewart §2.5 #65.** With $f$ and $g$ as in the graph, find $u'(1)$ for $u(x) = f(g(x))$.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Answer:** \frac{3}{4}

**Solution:**
**Step:** First the inner value: $g$ runs from $(0, 6)$ to $(2, 0)$ with slope $-3$, so $g(1) = 6 - 3 = 3$ and $g'(1) = -3$.
**Step:** The outer derivative is needed at $3$. That point is on the segment of $f$ from $(2, 4)$ to $(6, 3)$, with slope $\frac{3 - 4}{6 - 2} = -\frac14$.
**Step:** So $u'(1) = f'(3)\cdot g'(1) = \left(-\frac14\right)(-3)$.
**Step:** Therefore $u'(1) = \frac34$.

---

:: id=chain-rule-from-values-08 kp=chain-rule-from-values d=3 section=chain-rule-from-values-sec2
? **From Stewart §2.5 #65.** With $f$ and $g$ as in the graph, find $w'(1)$ for $w(x) = g(g(x))$.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Answer:** -2

**Solution:**
**Step:** $w'(1) = g'\big(g(1)\big)\cdot g'(1)$. On the first segment of $g$ (slope $-3$), $g(1) = 3$ and $g'(1) = -3$.
**Step:** The outer derivative is needed at $3$, which is on the segment of $g$ from $(2, 0)$ to $(5, 2)$, with slope $\frac{2 - 0}{5 - 2} = \frac23$.
**Step:** Multiply the outer slope by the inner slope: $w'(1) = \frac23\cdot(-3) = -2$.
**Step:** Using $g'(1) = -3$ for both factors would give $9$: the outer slope must be read where $g$ lands, at $x = 3$, not at $x = 1$.

---

:: id=chain-rule-from-values-09 kp=chain-rule-from-values d=4 section=chain-rule-from-values-sec2
? **From Stewart §2.5 #65.** With $f$ and $g$ as in the graph, what is $v'(1)$ for $v(x) = g(f(x))$?

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

1. $-6$
2. $\frac43$
3. $-3$
4. It does not exist, because $g$ has a corner at $f(1) = 2$
5. It does not exist, because $f$ has a corner at $x = 1$

**Correct:** 4

**Solution:**
**Step:** $v'(1) = g'\big(f(1)\big)\cdot f'(1)$. On the segment of $f$ from $(0, 0)$ to $(2, 4)$, $f(1) = 2$ and $f'(1) = 2$.
**Step:** So we need $g'(2)$. But $x = 2$ is where the two segments of $g$ meet, with slopes $-3$ and $\frac23$: a corner.
**Step:** At a corner the derivative does not exist, so $g'(2)$ is undefined and the Chain Rule gives no value for $v'(1)$.
**Step:** Option 5 is wrong because $f$ is smooth at $x = 1$; its corner is at $x = 2$. Options 1 and 3 each pick one of the two slopes at the corner.

---

:: id=chain-rule-from-values-10 kp=chain-rule-from-values d=4 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #69.** Suppose $r(x) = f\big(g(h(x))\big)$, where $h(1) = 2$, $g(2) = 3$, $h'(1) = 4$, $g'(2) = 5$ and $f'(3) = 6$. Find $r'(1)$.

**Answer:** 120

**Solution:**
**Step:** Three layers, so the Chain Rule gives three factors: $r'(1) = f'\big(g(h(1))\big)\cdot g'\big(h(1)\big)\cdot h'(1)$.
**Step:** Work from the inside out to find the points: $h(1) = 2$, and then $g(h(1)) = g(2) = 3$.
**Step:** So the factors are $f'(3) = 6$, $g'(2) = 5$ and $h'(1) = 4$.
**Step:** Multiply: $r'(1) = 6\cdot 5\cdot 4 = 120$.

---

:: id=chain-rule-from-values-11 kp=chain-rule-from-values d=4 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #71.** If $F(x) = f\big(3f(4f(x))\big)$, where $f(0) = 0$ and $f'(0) = 2$, find $F'(0)$.

**Answer:** 96

**Solution:**
**Step:** Find the inside values first: $f(0) = 0$, so $4f(0) = 0$, so $f(4f(0)) = f(0) = 0$, and then $3f(4f(0)) = 0$. Every layer sits at $0$.
**Step:** The Chain Rule gives $F'(x) = f'\big(3f(4f(x))\big)\cdot 3f'\big(4f(x)\big)\cdot 4f'(x)$.
**Step:** At $x = 0$ every $f'$ is evaluated at $0$, where it equals $2$.
**Step:** So $F'(0) = 2\cdot(3\cdot 2)\cdot(4\cdot 2) = 2\cdot 6\cdot 8 = 96$.

---

:: id=chain-rule-from-values-12 kp=chain-rule-from-values d=5 section=chain-rule-from-values-sec1
? **From Stewart §2.5 #72.** If $F(x) = f\big(xf(xf(x))\big)$, where $f(1) = 2$, $f(2) = 3$, $f'(1) = 4$, $f'(2) = 5$ and $f'(3) = 6$, find $F'(1)$.

**Answer:** 198

**Solution:**
**Step:** Name the layers. Let $p(x) = xf(x)$ and $q(x) = xf(p(x))$, so $F(x) = f(q(x))$ and $F'(1) = f'(q(1))\,q'(1)$.
**Step:** Innermost: $p(1) = 1\cdot f(1) = 2$, and by the Product Rule $p'(x) = f(x) + xf'(x)$, so $p'(1) = 2 + 4 = 6$.
**Step:** Middle: $q(1) = 1\cdot f(p(1)) = f(2) = 3$. By the Product Rule and the Chain Rule, $q'(x) = f(p(x)) + x\,f'(p(x))\,p'(x)$.
**Step:** So $q'(1) = f(2) + 1\cdot f'(2)\cdot 6 = 3 + 30 = 33$.
**Step:** Outer: $F'(1) = f'(q(1))\,q'(1) = f'(3)\cdot 33 = 6\cdot 33 = 198$.

:: id=piecewise-functions-01 kp=piecewise-functions d=1 section=piecewise-functions-sec1
? **From Stewart §1.1 #41.** Let
$$f(x) = \begin{cases} x + 2, & x < 0, \\ 1 - x, & x \ge 0. \end{cases}$$
Evaluate $f(-3)$, $f(0)$ and $f(2)$.

**Input:** $f(-3) =$
**Answer:** -1
**Input:** $f(0) =$
**Answer:** 1
**Input:** $f(2) =$
**Answer:** -1

**Solution:**
**Step:** For a piecewise function, first decide which condition the input satisfies, then use only that piece. The boundary is $x = 0$, and the "$\ge$" puts $0$ itself in the second piece.
**Step:** $-3 < 0$, so use $x + 2$: $f(-3) = -3 + 2 = -1$.
**Step:** $0 \ge 0$, so use $1 - x$: $f(0) = 1 - 0 = 1$. And $2 \ge 0$ gives $f(2) = 1 - 2 = -1$.

---

:: id=piecewise-functions-02 kp=piecewise-functions d=2 section=piecewise-functions-sec1
? **From Stewart §1.1 #42.** Let
$$f(x) = \begin{cases} 3 - \tfrac12 x, & x < 2, \\ 2x - 5, & x \ge 2. \end{cases}$$
Evaluate $f(-3)$, $f(0)$ and $f(2)$.

**Input:** $f(-3) =$
**Answer:** \frac{9}{2}
**Input:** $f(0) =$
**Answer:** 3
**Input:** $f(2) =$
**Answer:** -1

**Solution:**
**Step:** Choose the piece by the condition first. Inputs below $2$ use $3 - \frac12 x$; inputs $2$ and above use $2x - 5$.
**Step:** $-3 < 2$: $f(-3) = 3 - \frac12(-3) = 3 + \frac32 = \frac92$. Note that minus a negative half gives a plus.
**Step:** $0 < 2$: $f(0) = 3 - 0 = 3$. At the boundary, $2 \ge 2$ uses the second piece: $f(2) = 4 - 5 = -1$. Using the first piece at $x = 2$ would wrongly give $2$.

---

:: id=piecewise-functions-03 kp=piecewise-functions d=2 section=piecewise-functions-sec1
? **From Stewart §1.1 #43.** Let
$$f(x) = \begin{cases} x + 1, & x \le -1, \\ x^2, & x > -1. \end{cases}$$
Evaluate $f(-3)$, $f(0)$ and $f(2)$.

**Input:** $f(-3) =$
**Answer:** -2
**Input:** $f(0) =$
**Answer:** 0
**Input:** $f(2) =$
**Answer:** 4

**Solution:**
**Step:** The split is at $x = -1$: inputs at or below $-1$ use $x + 1$, inputs above $-1$ use $x^2$. Decide the piece before substituting.
**Step:** $-3 \le -1$, so $f(-3) = -3 + 1 = -2$.
**Step:** $0$ and $2$ are both greater than $-1$, so they use the square: $f(0) = 0^2 = 0$ and $f(2) = 2^2 = 4$.

---

:: id=piecewise-functions-04 kp=piecewise-functions d=2 section=piecewise-functions-sec1
? **From Stewart §1.1 #44.** Let
$$f(x) = \begin{cases} -1, & x \le 1, \\ 7 - 2x, & x > 1. \end{cases}$$
Evaluate $f(-3)$, $f(0)$ and $f(2)$.

**Input:** $f(-3) =$
**Answer:** -1
**Input:** $f(0) =$
**Answer:** -1
**Input:** $f(2) =$
**Answer:** 3

**Solution:**
**Step:** The first piece is the constant $-1$: every input $x \le 1$ gives $-1$, whatever its value. Only inputs above $1$ use $7 - 2x$.
**Step:** $-3 \le 1$ and $0 \le 1$, so $f(-3) = -1$ and $f(0) = -1$. A constant piece has no $x$ to substitute into.
**Step:** $2 > 1$, so $f(2) = 7 - 2(2) = 3$.

---

:: id=piecewise-functions-05 kp=piecewise-functions d=3 section=piecewise-functions-sec3
? **From Stewart §1.1 #45.** Which piecewise formula equals $f(x) = x + \lvert x \rvert$?

1. $2x$ for $x \ge 0$; $\ 0$ for $x < 0$
2. $2x$ for all $x$
3. $0$ for $x \ge 0$; $\ 2x$ for $x < 0$
4. $x$ for $x \ge 0$; $\ -x$ for $x < 0$
5. $2x$ for $x \ge 0$; $\ -2x$ for $x < 0$

**Correct:** 1

**Solution:**
**Step:** Remove the bars with the definition: $\lvert x \rvert = x$ when $x \ge 0$ and $\lvert x \rvert = -x$ when $x < 0$. Then add $x$ in each case.
**Step:** For $x \ge 0$: $f(x) = x + x = 2x$.
**Step:** For $x < 0$: $f(x) = x + (-x) = 0$.
**Step:** So the graph is the flat ray $y = 0$ on the left and the line $y = 2x$ on the right, meeting at the origin. Option 5 forgets that the two $x$'s cancel on the left.

---

:: id=piecewise-functions-06 kp=piecewise-functions d=2 section=piecewise-functions-sec3
? **From Stewart §1.1 #46.** The graph of $f(x) = \lvert x + 2 \rvert$ is a V shape. At what $x$ is its corner?

**Answer:** -2

**Solution:**
**Step:** For $\lvert u \rvert$ the two pieces meet where the inside $u$ is $0$: on one side the inside is positive and is kept, on the other it is negated. That meeting point is the corner of the V.
**Step:** Here the inside is $x + 2$, which is $0$ at $x = -2$. So $\lvert x + 2 \rvert = x + 2$ for $x \ge -2$ and $-x - 2$ for $x < -2$.
**Step:** The corner is at $(-2, 0)$. It is the graph of $\lvert x \rvert$ shifted $2$ units to the **left**, not the right.

---

:: id=piecewise-functions-07 kp=piecewise-functions d=3 section=piecewise-functions-sec3
? **From Stewart §1.1 #47.** Which piecewise formula equals $g(t) = \lvert 1 - 3t \rvert$?

1. $1 - 3t$ for $t \ge 0$; $\ 3t - 1$ for $t < 0$
2. $1 - 3t$ for $t \le \tfrac13$; $\ 3t - 1$ for $t > \tfrac13$
3. $3t - 1$ for $t \le \tfrac13$; $\ 1 - 3t$ for $t > \tfrac13$
4. $1 - 3t$ for $t \le 3$; $\ 3t - 1$ for $t > 3$
5. $1 + 3t$ for $t \le \tfrac13$; $\ 3t - 1$ for $t > \tfrac13$

**Correct:** 2

**Solution:**
**Step:** Split where the inside changes sign. Solve $1 - 3t \ge 0$: $1 \ge 3t$, so $t \le \frac13$. Note the direction: a **larger** $t$ makes the inside **smaller**.
**Step:** For $t \le \frac13$ the inside is non-negative, so $g(t) = 1 - 3t$.
**Step:** For $t > \frac13$ the inside is negative, so negate it: $g(t) = -(1 - 3t) = 3t - 1$.
**Step:** Check with $t = 1$: $\lvert 1 - 3 \rvert = 2$, and $3(1) - 1 = 2$ ✓. Option 3 swaps the pieces, the mistake of assuming the inside grows with $t$.

---

:: id=piecewise-functions-08 kp=piecewise-functions d=3 section=piecewise-functions-sec2
? A taxi charges $\$3$ for the first kilometre (or part of it) and $\$1.20$ for each further kilometre or part of one, so the fare is $F(d) = 3 + 1.2\big(\lceil d \rceil - 1\big)$ for $d > 0$. What is the fare, in dollars, for a trip of $4.3$ km?

**Answer:** 7.8

**Solution:**
**Step:** The ceiling $\lceil d \rceil$ counts the kilometres started, rounding **up**: any part of a kilometre is charged as a whole one. The first is in the $\$3$, and each of the other $\lceil d \rceil - 1$ costs $\$1.20$.
**Step:** $\lceil 4.3 \rceil = 5$, since the trip has started its fifth kilometre. So there are $5 - 1 = 4$ further kilometres to pay for.
**Step:** Substitute: $F(4.3) = 3 + 1.2 \cdot 4 = 3 + 4.8 = 7.8$ dollars.
**Step:** Using the floor instead, $\lfloor 4.3 \rfloor = 4$, would charge only $3 + 3.6 = 6.6$ and leave the last $0.3$ km free, which is not what "or part of one" means.

---

:: id=piecewise-functions-09 kp=piecewise-functions d=2 section=piecewise-functions-sec2
? Find $\lceil -3.7 \rceil + \lfloor 2.9 \rfloor$.

**Answer:** -1

**Solution:**
**Step:** The ceiling rounds **up** to the nearest integer at or above the number; the floor rounds **down** to the nearest integer at or below it. With negatives, "up" means towards zero.
**Step:** $\lceil -3.7 \rceil$: the integers around $-3.7$ are $-4$ (below) and $-3$ (above), so the ceiling is $-3$.
**Step:** $\lfloor 2.9 \rfloor = 2$, since $2$ is the largest integer not exceeding $2.9$. The sum is $-3 + 2 = -1$.

---

:: id=piecewise-functions-10 kp=piecewise-functions d=4 section=piecewise-functions-sec3
? **From Stewart §1.1 #48.** The function $f(t) = \lvert t \rvert + \lvert t + 1 \rvert$ is constant on one interval. What is its value there?

**Answer:** 1

**Solution:**
**Step:** With two absolute values, split at **each** point where an inside changes sign: $t = 0$ for $\lvert t \rvert$ and $t = -1$ for $\lvert t + 1 \rvert$. These two points cut the line into three intervals, and on each one both bars can be removed.
**Step:** For $t < -1$, both insides are negative: $f(t) = -t - (t + 1) = -2t - 1$.
**Step:** For $-1 \le t \le 0$, the first inside is negative and the second non-negative: $f(t) = -t + (t + 1) = 1$.
**Step:** For $t > 0$, both are positive: $f(t) = t + t + 1 = 2t + 1$.
**Step:** So $f$ is constant, equal to $1$, on $[-1, 0]$. This makes sense: $\lvert t \rvert + \lvert t + 1 \rvert$ is the sum of the distances from $t$ to $0$ and to $-1$, which is just $1$ when $t$ lies between them.

---

:: id=piecewise-functions-11 kp=piecewise-functions d=4 section=piecewise-functions-sec3
? **From Stewart §1.1 #50.** Let $g(x) = \big\lvert\, \lvert x \rvert - 1 \,\big\rvert$. Find the two values of $x$ where $g(x) = 0$.

**Input:**
**Answer:** 1
**Input:**
**Answer:** -1
**Order:** any

**Solution:**
**Step:** Work from the inside out. The inner $\lvert x \rvert$ is the distance from $x$ to $0$; then we subtract $1$ and take the absolute value of the result.
**Step:** At $x = 0$: $\lvert 0 \rvert - 1 = -1$, and $\lvert -1 \rvert = 1$. So $g(0) = 1$.
**Step:** $g(x) = 0$ exactly when the inside is $0$: $\lvert x \rvert - 1 = 0$, that is $\lvert x \rvert = 1$, so $x = 1$ or $x = -1$.
**Step:** The graph is a W: it falls from $1$ at $x = 0$ to $0$ at $x = \pm 1$, and rises again beyond them. The outer bars flip the dip between $-1$ and $1$ upwards.

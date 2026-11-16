:: id=domain-and-range-01 kp=domain-and-range d=1 section=domain-and-range-sec1
? **From Stewart §1.1 #31.** The domain of $f(x) = \dfrac{x + 4}{x^2 - 9}$ is all real numbers except two. Enter the two excluded values.

**Input:**
**Answer:** 3
**Input:**
**Answer:** -3
**Order:** any

**Solution:**
**Step:** The only operation here that can fail is the division: a denominator must never be $0$. The numerator $x + 4$ can be anything, including $0$. So we find where $x^2 - 9 = 0$.
**Step:** Solve: $x^2 = 9$, so $x = 3$ or $x = -3$. A square has two square roots, and forgetting the negative one is the usual slip.
**Step:** So the domain is every real number except $\pm 3$, that is $(-\infty, -3) \cup (-3, 3) \cup (3, \infty)$.

---

:: id=domain-and-range-02 kp=domain-and-range d=2 section=domain-and-range-sec1
? **From Stewart §1.1 #32.** The domain of $f(x) = \dfrac{2x^3 - 5}{x^2 + x - 6}$ is all real numbers except two. Enter the two excluded values.

**Input:**
**Answer:** -3
**Input:**
**Answer:** 2
**Order:** any

**Solution:**
**Step:** A fraction is undefined exactly where its denominator is $0$, so we solve $x^2 + x - 6 = 0$. The cubic on top does not matter for the domain.
**Step:** Factor the quadratic: we need two numbers with product $-6$ and sum $1$, namely $3$ and $-2$. So $x^2 + x - 6 = (x + 3)(x - 2)$.
**Step:** A product is $0$ when a factor is $0$: $x = -3$ or $x = 2$. The domain is $\{x \mid x \ne -3,\ x \ne 2\}$.

---

:: id=domain-and-range-03 kp=domain-and-range d=1 section=domain-and-range-sec1
? **From Stewart §1.1 #33.** What is the domain of $f(t) = \sqrt[3]{2t - 1}$?

1. $\left[\tfrac12, \infty\right)$
2. $\left(\tfrac12, \infty\right)$
3. $\mathbb{R}$
4. $(-\infty, \tfrac12]$
5. $\mathbb{R}$ except $\tfrac12$

**Correct:** 3

**Solution:**
**Step:** Only **even** roots need a non-negative inside. A cube root is an odd root, and it accepts negative numbers: for example $\sqrt[3]{-8} = -2$.
**Step:** The inside $2t - 1$ is a polynomial, defined for every $t$, and there is no division. So nothing can fail.
**Step:** The domain is all of $\mathbb{R}$. Option 1 treats the cube root as if it were a square root.

---

:: id=domain-and-range-04 kp=domain-and-range d=2 section=domain-and-range-sec1
? **From Stewart §1.1 #34.** What is the domain of $g(t) = \sqrt{3 - t} - \sqrt{2 + t}$?

1. $[-2, 3]$
2. $(-2, 3)$
3. $(-\infty, 3]$
4. $[-3, 2]$
5. $[-2, \infty)$

**Correct:** 1

**Solution:**
**Step:** There are two square roots, and **both** insides must be $\ge 0$, so $t$ must satisfy two conditions at once.
**Step:** The first root needs $3 - t \ge 0$, that is $t \le 3$. The second needs $2 + t \ge 0$, that is $t \ge -2$.
**Step:** Both hold exactly when $-2 \le t \le 3$, so the domain is $[-2, 3]$. The ends are included because $\sqrt0 = 0$ is fine. Options 3 and 5 each keep only one of the two conditions.

---

:: id=domain-and-range-05 kp=domain-and-range d=3 section=domain-and-range-sec1
? **From Stewart §1.1 #35.** What is the domain of $h(x) = \dfrac{1}{\sqrt[4]{x^2 - 5x}}$?

1. $[0, 5]$
2. $(-\infty, 0] \cup [5, \infty)$
3. $(0, 5)$
4. $(-\infty, 0) \cup (5, \infty)$
5. $\mathbb{R}$ except $0$ and $5$

**Correct:** 4

**Solution:**
**Step:** A fourth root is an even root, so its inside must be $\ge 0$. It also sits in the denominator, so it must not be $0$. Together the inside must be **strictly positive**: $x^2 - 5x > 0$.
**Step:** Factor: $x^2 - 5x = x(x - 5)$. This product is $0$ at $x = 0$ and $x = 5$, which split the line into three intervals.
**Step:** Test one point in each: $x = -1$ gives $(-1)(-6) = 6 > 0$; $x = 1$ gives $(1)(-4) = -4 < 0$; $x = 6$ gives $(6)(1) = 6 > 0$. So the product is positive for $x < 0$ and for $x > 5$.
**Step:** The domain is $(-\infty, 0) \cup (5, \infty)$. Option 2 includes $0$ and $5$, where the denominator would be $\sqrt[4]{0} = 0$.

---

:: id=domain-and-range-06 kp=domain-and-range d=4 section=domain-and-range-sec1
? **From Stewart §1.1 #36.** The domain of $F(u) = \dfrac{u + 1}{1 + \dfrac{1}{u + 1}}$ is all real numbers except two. Enter the two excluded values.

**Input:**
**Answer:** -1
**Input:**
**Answer:** -2
**Order:** any

**Solution:**
**Step:** This is a fraction inside a fraction, so there are **two** denominators that must not be $0$: the small one, $u + 1$, and the big one, $1 + \frac{1}{u + 1}$.
**Step:** The inner denominator: $u + 1 \ne 0$, so $u \ne -1$.
**Step:** The outer denominator: $1 + \frac{1}{u + 1} = 0$ means $\frac{1}{u + 1} = -1$, so $u + 1 = -1$, that is $u = -2$.
**Step:** Both values are excluded: $D = \{u \mid u \ne -1,\ u \ne -2\}$. The trap is to simplify the compound fraction first, which hides the inner condition $u \ne -1$.

---

:: id=domain-and-range-07 kp=domain-and-range d=4 section=domain-and-range-sec1
? **From Stewart §1.1 #37.** What is the domain of $F(p) = \sqrt{2 - \sqrt{p}}$?

1. $[0, \infty)$
2. $[0, 4]$
3. $(-\infty, 4]$
4. $[0, 2]$
5. $[4, \infty)$

**Correct:** 2

**Solution:**
**Step:** There are two square roots, one inside the other, and each needs a non-negative inside. Work from the inside out.
**Step:** The inner root $\sqrt{p}$ needs $p \ge 0$.
**Step:** The outer root needs $2 - \sqrt{p} \ge 0$, that is $\sqrt{p} \le 2$. Squaring both sides (both are non-negative) gives $p \le 4$.
**Step:** Both conditions together: $0 \le p \le 4$, so the domain is $[0, 4]$. Option 4 stops at $\sqrt p \le 2$ and forgets to square; option 3 forgets the inner condition $p \ge 0$.

---

:: id=domain-and-range-08 kp=domain-and-range d=3 section=domain-and-range-sec2
? **From Stewart §1.1 #38.** Find the domain and the range of $f(x) = \sqrt{4 - x^2}$.

1. Domain $[-2, 2]$, range $[0, 2]$
2. Domain $[-2, 2]$, range $[0, 4]$
3. Domain $[0, 2]$, range $[0, 2]$
4. Domain $\mathbb{R}$, range $[0, \infty)$
5. Domain $[-2, 2]$, range $[-2, 2]$

**Correct:** 1

**Solution:**
**Step:** Domain first: the inside of the root must be $\ge 0$, so $4 - x^2 \ge 0$, that is $x^2 \le 4$, or $-2 \le x \le 2$.
**Step:** On this domain the inside $4 - x^2$ is largest at $x = 0$ (value $4$) and smallest at $x = \pm 2$ (value $0$). So the inside covers $[0, 4]$.
**Step:** Taking the square root turns $[0, 4]$ into $[0, 2]$, because $\sqrt{0} = 0$ and $\sqrt{4} = 2$. So the range is $[0, 2]$.
**Step:** The graph is the top half of the circle $x^2 + y^2 = 4$, which confirms both answers. Option 2 forgets the root, and option 5 copies the domain into the range: a square root is never negative.

---

:: id=domain-and-range-09 kp=domain-and-range d=2 section=domain-and-range-sec2
? What is the **smallest** value in the range of $f(x) = 2x^2 + 7$?

**Answer:** 7

**Solution:**
**Step:** To find a range, ask what each piece can produce. The square $x^2$ is never negative, so $x^2 \ge 0$ for every $x$.
**Step:** Multiplying by $2$ keeps it non-negative, and adding $7$ shifts it up: $2x^2 + 7 \ge 7$.
**Step:** The value $7$ is reached at $x = 0$, so it is the smallest output. The full range is $[7, \infty)$.

---

:: id=domain-and-range-10 kp=domain-and-range d=3 section=domain-and-range-sec2
? What is the range of $g(x) = 3 - \sqrt{x + 1}$?

1. $[3, \infty)$
2. $(-\infty, 3]$
3. $[-1, \infty)$
4. $(-\infty, 3)$
5. $\mathbb{R}$

**Correct:** 2

**Solution:**
**Step:** Build the range from the pieces. The domain is $x \ge -1$, and on it the square root $\sqrt{x + 1}$ takes every value in $[0, \infty)$: it starts at $0$ at $x = -1$ and grows without bound.
**Step:** Subtracting the root from $3$ flips that set and shifts it: if $s \ge 0$, then $3 - s \le 3$.
**Step:** Every $y \le 3$ is reached (solve $3 - \sqrt{x + 1} = y$ to get $x = (3 - y)^2 - 1$), and $y = 3$ itself occurs at $x = -1$. So the range is $(-\infty, 3]$.
**Step:** Option 1 forgets the minus sign in front of the root; option 4 wrongly excludes the value $3$, which is reached.

---

:: id=domain-and-range-11 kp=domain-and-range d=2 section=domain-and-range-sec3
? **From Stewart §1.1 #2.** Let $f(x) = \dfrac{x^2 - x}{x - 1}$ and $g(x) = x$. Is $f = g$?

1. Yes, because $\frac{x^2 - x}{x - 1}$ simplifies to $x$.
2. No, because $1$ is in the domain of $g$ but not of $f$.
3. No, because $f(2) \ne g(2)$.
4. Yes, because both graphs are straight lines.
5. No, because $0$ is not in the domain of $f$.

**Correct:** 2

**Solution:**
**Step:** Two functions are equal when they have the same domain and the same output at every input of it. So compare the domains before trusting the simplification.
**Step:** $f$ divides by $x - 1$, so $1$ is not in its domain. $g(x) = x$ is defined everywhere, so $D(g) = \mathbb{R}$.
**Step:** For $x \ne 1$, $\frac{x(x - 1)}{x - 1} = x$, so the outputs agree (for example $f(2) = 2 = g(2)$, ruling out option 3).
**Step:** But the domains differ at $1$, so $f \ne g$. Option 1 is the trap: cancelling $x - 1$ assumes $x \ne 1$. The graph of $f$ is the line $y = x$ with a hole at $(1, 1)$.

---

:: id=domain-and-range-12 kp=domain-and-range d=5 section=domain-and-range-sec3
? **From Stewart §1.1 #40.** Let $F(t) = \dfrac{t^2 - 1}{t + 1}$. Its graph is a straight line with one point missing. Find the $t$-coordinate of the missing point.

**Answer:** -1

**Solution:**
**Step:** A graph has a missing point (a hole) where the formula is undefined but would otherwise continue smoothly. The formula divides by $t + 1$, so we look there.
**Step:** The domain excludes $t + 1 = 0$, that is $t = -1$. Everywhere else we may factor and cancel:
$$\frac{t^2 - 1}{t + 1} = \frac{(t - 1)(t + 1)}{t + 1} = t - 1, \quad t \ne -1.$$
**Step:** So the graph of $F$ is the line $y = t - 1$, except at $t = -1$. The line would pass through $(-1, -2)$ there, so the graph has a hole at $(-1, -2)$.
**Step:** The missing point has $t = -1$. This means $F$ is **not** the function $t - 1$, whose domain is all of $\mathbb{R}$.
**Step:** Check: $F(0) = \frac{-1}{1} = -1$ and $0 - 1 = -1$ ✓, but $F(-1) = \frac00$ is undefined. Holes like this one are exactly what limits will handle in Chapter 2b.

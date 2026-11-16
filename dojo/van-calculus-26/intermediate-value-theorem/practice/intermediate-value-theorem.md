:: id=ivt-01 kp=intermediate-value-theorem d=1 section=ivt-sec1
? **From Stewart Ch. 1 Review #49.** To show $x^5 - x^3 + 3x - 5 = 0$ has a root in $(1, 2)$, compute $f(1)$ and $f(2)$ for $f(x) = x^5 - x^3 + 3x - 5$.

**Input:** $f(1) =$
**Answer:** -2
**Input:** $f(2) =$
**Answer:** 25

**Solution:**
**Step:** The IVT needs a function continuous on $[1, 2]$ whose end values have opposite signs. $f$ is a polynomial, so it is continuous everywhere.
**Step:** $f(1) = 1 - 1 + 3 - 5 = -2$ and $f(2) = 32 - 8 + 6 - 5 = 25$.
**Step:** $-2 < 0 < 25$, so by the IVT there is a $c$ in $(1, 2)$ with $f(c) = 0$.

---

:: id=ivt-02 kp=intermediate-value-theorem d=2 section=ivt-sec1
? **From Stewart §1.8 #58.** Let $f(x) = x^5 - x^2 + 2x + 3$. Which interval must contain a root of $f(x) = 0$ by the IVT?

1. $(0, 1)$
2. $(1, 2)$
3. $(-1, 0)$
4. $(-2, -1)$
5. $(2, 3)$

**Correct:** 3

**Solution:**
**Step:** $f$ is a polynomial, so it is continuous on every interval; we look for an interval whose end values have opposite signs.
**Step:** $f(0) = 3 > 0$ and $f(-1) = -1 - 1 - 2 + 3 = -1 < 0$: a sign change on $(-1, 0)$.
**Step:** The other intervals show no sign change: $f(1) = 5$, $f(2) = 35$, $f(3) = 243 - 9 + 9 = 243$, all positive; $f(-2) = -32 - 4 - 4 + 3 = -37$ and $f(-1) = -1$, both negative.
**Step:** So the IVT guarantees a root in $(-1, 0)$ (it is about $-0.87$).

---

:: id=ivt-03 kp=intermediate-value-theorem d=2 section=ivt-sec2
? **From Stewart §1.8 #55.** Show that $\cos x = x$ has a solution in $(0, 1)$: compute $f(0)$ for $f(x) = \cos x - x$.

**Answer:** 1

**Solution:**
**Step:** To use the IVT on an equation, move everything to one side: $f(x) = \cos x - x$, a difference of continuous functions, so continuous on $[0, 1]$.
**Step:** $f(0) = \cos 0 - 0 = 1 > 0$.
**Step:** And $f(1) = \cos 1 - 1 \approx 0.540 - 1 = -0.460 < 0$. The sign changes, so the IVT gives a $c$ in $(0, 1)$ with $\cos c = c$.

---

:: id=ivt-04 kp=intermediate-value-theorem d=3 section=ivt-sec2
? **From Stewart §1.8 #54.** To show $\dfrac{2}{x} = x - \sqrt{x}$ has a solution in $(2, 3)$, let $f(x) = \dfrac2x - x + \sqrt{x}$. Compute $f(2)$, to two decimal places.

**Answer:** 0.41
**Tolerance:** 0.005

**Solution:**
**Step:** Rewrite the equation as $f(x) = 0$ with $f(x) = \frac2x - x + \sqrt x$. On $[2, 3]$ every part is continuous ($x \ne 0$ and $x \ge 0$), so the IVT applies.
**Step:** $f(2) = 1 - 2 + \sqrt2 \approx 1 - 2 + 1.414 = 0.41$.
**Step:** $f(3) = \frac23 - 3 + \sqrt3 \approx 0.667 - 3 + 1.732 = -0.60$.
**Step:** $f(2) > 0 > f(3)$, so by the IVT the equation has a solution in $(2, 3)$.

---

:: id=ivt-05 kp=intermediate-value-theorem d=3 section=ivt-sec2
? **From Stewart §1.8 #56.** To show $\sin x = x^2 - x$ has a solution in $(1, 2)$, which function and which signs do we use?

1. $f(x) = \sin x - x^2 + x$, with $f(1) = \sin 1 > 0$ and $f(2) = \sin 2 - 2 < 0$.
2. $f(x) = \sin x$, with $f(1) > 0$ and $f(2) > 0$.
3. $f(x) = x^2 - x$, with $f(1) = 0$.
4. $f(x) = \sin x - x^2 + x$, with both values positive.
5. $f(x) = \sin x + x^2 - x$, with $f(1) < 0$ and $f(2) > 0$.

**Correct:** 1

**Solution:**
**Step:** Move everything to one side: $\sin x - (x^2 - x) = 0$, so $f(x) = \sin x - x^2 + x$, continuous everywhere.
**Step:** $f(1) = \sin 1 - 1 + 1 = \sin 1 \approx 0.84 > 0$.
**Step:** $f(2) = \sin 2 - 4 + 2 \approx 0.91 - 2 = -1.09 < 0$.
**Step:** The sign change on $[1, 2]$ gives a solution by the IVT. Option 5 uses the wrong sign when moving $x^2 - x$ across.

---

:: id=ivt-06 kp=intermediate-value-theorem d=3 section=ivt-sec1
? **From Stewart Ch. 1 Review #50.** To show $2\sin x = 3 - 2x$ has a solution in $(0, 1)$, compute $f(0)$ for $f(x) = 2\sin x - 3 + 2x$.

**Answer:** -3

**Solution:**
**Step:** Write the equation as $f(x) = 0$ with $f(x) = 2\sin x - 3 + 2x$, continuous everywhere.
**Step:** At the left end: $f(0) = 2\sin 0 - 3 + 0 = -3$, which is negative.
**Step:** At the right end: $f(1) = 2\sin 1 - 3 + 2 \approx 1.683 - 1 = 0.683$, which is positive (with $x$ in radians).
**Step:** The sign changes on $[0, 1]$, so by the IVT the equation has a solution in $(0, 1)$.

---

:: id=ivt-07 kp=intermediate-value-theorem d=4 section=ivt-sec1
? **From Stewart §1.8 #52.** Suppose $f$ is continuous on $[1, 5]$ and the only solutions of $f(x) = 6$ are $x = 1$ and $x = 4$. If $f(2) = 8$, what can you say about $f(3)$?

1. $f(3) < 6$
2. $f(3) = 6$
3. $f(3) > 6$
4. $f(3) = 8$
5. Nothing can be said.

**Correct:** 3

**Solution:**
**Step:** Use the IVT as an argument by contradiction. Suppose $f(3) < 6$.
**Step:** Then on $[2, 3]$, $f$ goes from $8$ to below $6$, so by the IVT it takes the value $6$ somewhere strictly between $2$ and $3$.
**Step:** That would be a third solution of $f(x) = 6$, besides $1$ and $4$, which is impossible. And $f(3) = 6$ is impossible too, since $3$ is not a solution.
**Step:** So $f(3) > 6$. The graph stays above the line $y = 6$ between its two crossings at $1$ and $4$.

---

:: id=ivt-08 kp=intermediate-value-theorem d=4 section=ivt-sec2
? **From Stewart §1.8 #61.** How many zeros does $f(x) = \sin(x^3)$ have in the interval $(1, 2)$?

**Answer:** 2

**Solution:**
**Step:** $\sin u = 0$ exactly when $u$ is a multiple of $\pi$. Here $u = x^3$, and on $(1, 2)$ the inside $x^3$ runs from $1$ to $8$.
**Step:** The multiples of $\pi$ between $1$ and $8$ are $\pi \approx 3.14$ and $2\pi \approx 6.28$ ($3\pi \approx 9.42$ is too big).
**Step:** Since $x^3$ is continuous and increasing, by the IVT it takes each of these values exactly once: at $x = \sqrt[3]{\pi} \approx 1.46$ and $x = \sqrt[3]{2\pi} \approx 1.85$.
**Step:** So $\sin(x^3)$ has $2$ zeros in $(1, 2)$.

---

:: id=ivt-09 kp=intermediate-value-theorem d=5 section=ivt-sec2
? **From Stewart §1.8 #62.** Show that $f(x) = x^2 - 3 + \dfrac1x$ has two zeros in $(0, 2)$: compute $f(0.1)$, $f(1)$ and $f(2)$.

**Input:** $f(0.1) =$
**Answer:** 7.01
**Input:** $f(1) =$
**Answer:** -1
**Input:** $f(2) =$
**Answer:** 1.5

**Solution:**
**Step:** $f$ is continuous on $(0, 2]$ (only $x = 0$ is excluded), so the IVT applies on any closed interval inside it. Two zeros need two sign changes.
**Step:** $f(0.1) = 0.01 - 3 + 10 = 7.01 > 0$. Near $0$ the term $\frac1x$ dominates and makes $f$ large.
**Step:** $f(1) = 1 - 3 + 1 = -1 < 0$, and $f(2) = 4 - 3 + 0.5 = 1.5 > 0$.
**Step:** Signs $+, -, +$: by the IVT there is a zero in $(0.1, 1)$ and another in $(1, 2)$.
**Step:** We cannot start the interval at $0$, where $f$ is undefined; that is why a point like $0.1$ is used.

---

:: id=ivt-10 kp=intermediate-value-theorem d=4 section=ivt-sec1
? **From Stewart §1.8 #69.** Is there a number that is exactly $1$ more than its cube? Which reasoning settles it?

1. No: $x = x^3 + 1$ has no solution.
2. Yes: $f(x) = x^3 - x + 1$ is continuous with $f(-2) = -5 < 0 < 1 = f(-1)$, so it has a zero in $(-2, -1)$.
3. Yes: $x = 1$ works.
4. Yes: $f(x) = x^3 + x + 1$ changes sign on $(0, 1)$.
5. No: a cube always grows faster than $x$.

**Correct:** 2

**Solution:**
**Step:** "A number $1$ more than its cube" means $x = x^3 + 1$, that is $f(x) = x^3 - x + 1 = 0$.
**Step:** $f$ is a polynomial, so continuous. Look for a sign change: $f(-2) = -8 + 2 + 1 = -5$ and $f(-1) = -1 + 1 + 1 = 1$.
**Step:** By the IVT there is a zero in $(-2, -1)$: such a number exists (about $-1.32$).
**Step:** Option 3 fails ($1 \ne 1 + 1$), and option 4 uses the wrong function: $x^3 + x + 1$ is positive on $(0, 1)$.

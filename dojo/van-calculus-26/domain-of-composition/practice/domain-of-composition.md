:: id=domain-of-composition-01 kp=domain-of-composition d=1 section=domain-of-composition-sec1
? **From Stewart §1.3 #35.** Let $f(x) = \sqrt{x + 1}$ and $g(x) = 4x - 3$. The domain of $f \circ g$ is $[c, \infty)$. Find $c$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The domain of $f \circ g$ needs two things: $x$ in $D(g)$, and $g(x)$ in $D(f)$. The line $g$ accepts every $x$, so only the second condition matters.
**Step:** $D(f) = [-1, \infty)$, so we need $4x - 3 \ge -1$, that is $4x \ge 2$, so $x \ge \frac12$.
**Step:** The formula agrees: $f(g(x)) = \sqrt{4x - 2}$ needs $4x - 2 \ge 0$. So $c = \frac12$.

---

:: id=domain-of-composition-02 kp=domain-of-composition d=2 section=domain-of-composition-sec1
? **From Stewart §1.3 #35.** Let $f(x) = \sqrt{x + 1}$. Find $(f \circ f)(x)$; its domain is $[c, \infty)$. Find $c$.

**Answer:** -1

**Solution:**
**Step:** $(f \circ f)(x) = f(\sqrt{x + 1}) = \sqrt{\sqrt{x + 1} + 1}$. For the domain, check the inner and then the outer function.
**Step:** The inner root needs $x + 1 \ge 0$, so $x \ge -1$.
**Step:** The outer root needs $\sqrt{x + 1} + 1 \ge 0$. A square root is never negative, so this always holds. The domain is $[-1, \infty)$, and $c = -1$.

---

:: id=domain-of-composition-03 kp=domain-of-composition d=2 section=domain-of-composition-sec1
? Let $f(x) = \sqrt{x}$ and $g(x) = 6 - 2x$. The domain of $f \circ g$ is $(-\infty, c]$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** For $f \circ g$, $x$ must be in $D(g)$ (all reals, since $g$ is a line) and $g(x)$ must be in $D(f) = [0, \infty)$.
**Step:** So $6 - 2x \ge 0$, that is $2x \le 6$, or $x \le 3$.
**Step:** The domain is $(-\infty, 3]$, so $c = 3$. Note the direction: the negative slope of $g$ turns the condition into $x \le 3$, not $x \ge 3$.

---

:: id=domain-of-composition-04 kp=domain-of-composition d=3 section=domain-of-composition-sec1
? Let $f(x) = \dfrac{1}{x - 2}$ and $g(x) = x^2 - 7$. The domain of $f \circ g$ is all real numbers except two. Enter them.

**Input:**
**Answer:** 3
**Input:**
**Answer:** -3
**Order:** any

**Solution:**
**Step:** $g$ is a polynomial, so every $x$ is in $D(g)$. The outer $f$ forbids the input $2$, so we need $g(x) \ne 2$.
**Step:** Solve $g(x) = 2$: $x^2 - 7 = 2$, so $x^2 = 9$ and $x = \pm 3$.
**Step:** These two values are excluded. The formula confirms it: $f(g(x)) = \frac{1}{x^2 - 9}$ divides by zero exactly at $x = \pm 3$.
**Step:** The trap is to exclude $x = 2$, which is the forbidden **output** of $g$, not a forbidden input.

---

:: id=domain-of-composition-05 kp=domain-of-composition d=3 section=domain-of-composition-sec2
? Let $f(x) = x^2 + 3$ and $g(x) = \sqrt{2 - x}$. The domain of $f \circ g$ is $(-\infty, c]$. Find $c$.

**Answer:** 2

**Solution:**
**Step:** The domain of a composition is not read from the simplified formula alone. Check $x \in D(g)$ first, then $g(x) \in D(f)$.
**Step:** The formula simplifies: $f(g(x)) = (\sqrt{2 - x})^2 + 3 = 2 - x + 3 = 5 - x$, which looks defined everywhere.
**Step:** But $g$ runs first, and it needs $2 - x \ge 0$, that is $x \le 2$. The outer $f$ accepts any input.
**Step:** So the domain is $(-\infty, 2]$ and $c = 2$. The graph of $f \circ g$ is only half of the line $y = 5 - x$.

---

:: id=domain-of-composition-06 kp=domain-of-composition d=4 section=domain-of-composition-sec2
? **From Stewart §1.3 #37.** Let $f(x) = x + \dfrac1x$ and $g(x) = \dfrac{x + 1}{x + 2}$. The domain of $g \circ f$ excludes exactly two numbers. Enter them.

**Input:**
**Answer:** 0
**Input:**
**Answer:** -1
**Order:** any

**Solution:**
**Step:** For $g \circ f$, the inner function is $f$. First $x$ must be in $D(f)$: $f$ divides by $x$, so $x \ne 0$.
**Step:** Then $f(x)$ must be in $D(g)$: $g$ divides by its input plus $2$, so $f(x) \ne -2$.
**Step:** Solve $x + \frac1x = -2$: multiply by $x$ to get $x^2 + 2x + 1 = 0$, that is $(x + 1)^2 = 0$, so $x = -1$.
**Step:** So the excluded numbers are $0$ and $-1$. The simplified formula $\frac{x^2 + x + 1}{(x + 1)^2}$ shows the $-1$ but hides the $0$, which is why both conditions must be checked.

---

:: id=domain-of-composition-07 kp=domain-of-composition d=4 section=domain-of-composition-sec2
? **From Stewart §1.3 #37.** Let $g(x) = \dfrac{x + 1}{x + 2}$. The domain of $g \circ g$ excludes exactly two numbers. Enter them.

**Input:**
**Answer:** -2
**Input:**
**Answer:** -\frac{5}{3}
**Order:** any

**Solution:**
**Step:** Two conditions: $x$ must be in $D(g)$, so $x \ne -2$; and $g(x)$ must be in $D(g)$, so $g(x) \ne -2$.
**Step:** Solve $\frac{x + 1}{x + 2} = -2$: $x + 1 = -2x - 4$, so $3x = -5$ and $x = -\frac53$.
**Step:** So $-2$ and $-\frac53$ are excluded.
**Step:** The formula confirms it: $g(g(x)) = \frac{\frac{x + 1}{x + 2} + 1}{\frac{x + 1}{x + 2} + 2} = \frac{2x + 3}{3x + 5}$, which divides by zero at $x = -\frac53$; the lost $x \ne -2$ comes from the inner $g$.

---

:: id=domain-of-composition-08 kp=domain-of-composition d=3 section=domain-of-composition-sec2
? **From Stewart §1.3 #38.** Let $f(x) = \dfrac{x}{1 + x}$ and $g(x) = \sin 2x$. Which single number is not in the domain of $g \circ f$?

**Answer:** -1

**Solution:**
**Step:** For $g \circ f$, $f$ is the inner function. $x$ must be in $D(f)$: $f$ divides by $1 + x$, so $x \ne -1$.
**Step:** Then $f(x)$ must be in $D(g)$. Sine accepts every real number, so this adds no condition.
**Step:** So only $x = -1$ is excluded, and $g(f(x)) = \sin\frac{2x}{1 + x}$ is defined for all other $x$.
**Step:** In the other order, $f(g(x)) = \frac{\sin 2x}{1 + \sin 2x}$ excludes the infinitely many $x$ with $\sin 2x = -1$: the order changes the domain too.

---

:: id=domain-of-composition-09 kp=domain-of-composition d=5 section=domain-of-composition-sec2
? **From Stewart §1.3 #38.** Let $f(x) = \dfrac{x}{1 + x}$. The domain of $f \circ f$ excludes exactly two numbers. Enter them.

**Input:**
**Answer:** -1
**Input:**
**Answer:** -\frac{1}{2}
**Order:** any

**Solution:**
**Step:** Apply the two conditions. First, $x \in D(f)$: $1 + x \ne 0$, so $x \ne -1$.
**Step:** Second, $f(x) \in D(f)$: the output must not be $-1$. Solve $\frac{x}{1 + x} = -1$: $x = -1 - x$, so $2x = -1$ and $x = -\frac12$.
**Step:** So $-1$ and $-\frac12$ are excluded.
**Step:** The formula: $f(f(x)) = \frac{\frac{x}{1 + x}}{1 + \frac{x}{1 + x}} = \frac{x}{2x + 1}$. It shows the $-\frac12$ but not the $-1$, which only the inner function reveals.
**Step:** Check: at $x = 1$, $f(1) = \frac12$ and $f\left(\frac12\right) = \frac13$, and $\frac{1}{3} = \frac{1}{2 + 1}$ ✓.

---

:: id=domain-of-composition-10 kp=domain-of-composition d=4 section=domain-of-composition-sec1
? Let $f(x) = \sqrt{x - 1}$ and $g(x) = \sqrt{x}$. The domain of $f \circ g$ is $[c, \infty)$. Find $c$.

**Answer:** 1

**Solution:**
**Step:** Two conditions: $x \in D(g)$, so $x \ge 0$; and $g(x) \in D(f) = [1, \infty)$, so $\sqrt{x} \ge 1$.
**Step:** Both sides of $\sqrt x \ge 1$ are non-negative, so we may square: $x \ge 1$.
**Step:** Together, $x \ge 0$ and $x \ge 1$ give $x \ge 1$. So $c = 1$.
**Step:** Check: $f(g(1)) = \sqrt{1 - 1} = 0$ is defined, while $f(g(0.25)) = \sqrt{0.5 - 1}$ is not ✓.

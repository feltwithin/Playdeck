:: id=one-to-one-01 kp=one-to-one-and-inverse-values d=1 section=one-to-one-sec1
? **From Stewart §6.1 #9.** Is $f(x) = 2x - 3$ one-to-one?

1. Yes: it is a line with non-zero slope, so it never repeats a value.
2. No: $f(0) = f(3)$.
3. No: lines are never one-to-one.
4. Yes, but only for $x > 0$.
5. No: it takes negative values.

**Correct:** 1

**Solution:**
**Step:** A function is one-to-one when different inputs always give different outputs; equivalently, every horizontal line meets the graph at most once.
**Step:** $f$ is a line with slope $2 > 0$, so it is strictly increasing: if $x_1 < x_2$ then $f(x_1) < f(x_2)$. It never repeats a value.
**Step:** So $f$ is one-to-one on all of $\mathbb{R}$. Option 2 is false ($f(0) = -3$, $f(3) = 3$); only horizontal lines fail the test.

---

:: id=one-to-one-02 kp=one-to-one-and-inverse-values d=1 section=one-to-one-sec1
? **From Stewart §6.1 #10.** Is $f(x) = x^4 - 16$ one-to-one?

1. Yes, because it is a polynomial.
2. Yes, because it is increasing.
3. No, because $f(-2) = f(2) = 0$.
4. No, because $f(0)$ is negative.
5. Yes, because $x^4$ is never negative.

**Correct:** 3

**Solution:**
**Step:** To show a function is **not** one-to-one, one pair of different inputs with the same output is enough.
**Step:** An even power forgets the sign of the input: $(-2)^4 = 2^4 = 16$, so $f(-2) = f(2) = 0$.
**Step:** So $f$ is not one-to-one; the horizontal line $y = 0$ meets its graph twice. It is even, and an even function is never one-to-one (unless its domain is restricted).

---

:: id=one-to-one-03 kp=one-to-one-and-inverse-values d=2 section=one-to-one-sec1
? **From Stewart §6.1 #4.** A function is given by a table: $f(1) = 1.0$, $f(2) = 1.9$, $f(3) = 2.8$, $f(4) = 3.5$, $f(5) = 3.1$, $f(6) = 2.9$. Is $f$ one-to-one?

1. No, because it increases and then decreases.
2. Yes, because no two inputs share an output.
3. No, because $f(3)$ and $f(6)$ are close.
4. Yes, because every output is positive.
5. No, because $f(5) < f(4)$.

**Correct:** 2

**Solution:**
**Step:** One-to-one means no output appears twice. For a table, simply compare all the outputs.
**Step:** The outputs are $1.0, 1.9, 2.8, 3.5, 3.1, 2.9$. All six are different.
**Step:** So $f$ is one-to-one. Rising then falling does not matter on its own (options 1 and 5): what matters is whether any value is repeated, and none is.

---

:: id=one-to-one-04 kp=one-to-one-and-inverse-values d=2 section=one-to-one-sec1
? **From Stewart §6.1 #13–14.** Let $f(x) = 1 + \cos x$. Which statement is true?

1. $f$ is one-to-one on $\mathbb{R}$.
2. $f$ is one-to-one on $[0, 2\pi]$.
3. $f$ is not one-to-one on $\mathbb{R}$, but it is one-to-one on $[0, \pi]$.
4. $f$ is not one-to-one on any interval.
5. $f$ is one-to-one because it is periodic.

**Correct:** 3

**Solution:**
**Step:** On all of $\mathbb{R}$, $f$ repeats every $2\pi$: $f(0) = f(2\pi) = 2$. So it is not one-to-one there.
**Step:** On $[0, 2\pi]$ it still fails: $f\left(\frac{\pi}{2}\right) = f\left(\frac{3\pi}{2}\right) = 1$.
**Step:** On $[0, \pi]$, $\cos x$ decreases strictly from $1$ to $-1$, so $f$ decreases from $2$ to $0$ and never repeats a value: one-to-one.
**Step:** Periodicity is exactly what destroys one-to-one-ness, so option 5 has it backwards.

---

:: id=one-to-one-05 kp=one-to-one-and-inverse-values d=3 section=one-to-one-sec1
? **From Stewart §6.1 #15–16.** Which of these functions is one-to-one?

1. The height of a football as a function of time after it is kicked.
2. Your height as a function of your age.
3. The temperature at noon each day of the year.
4. The number of seconds that have passed since 1 January 2000, as a function of the date and time.
5. The amount of daylight on each day of the year.

**Correct:** 4

**Solution:**
**Step:** For each situation ask: can two different inputs give the same output? If yes, the function is not one-to-one.
**Step:** A football rises and falls, so it is at each height twice (option 1). Adults stay the same height for many years (option 2). Temperatures and daylight hours repeat across the year (options 3 and 5).
**Step:** The seconds counter increases strictly with time: two different moments always have different counts. So option 4 is one-to-one.
**Step:** This is the horizontal line test in words: a quantity that rises and falls, or stays flat, repeats values.

---

:: id=one-to-one-06 kp=one-to-one-and-inverse-values d=1 section=one-to-one-sec2
? **From Stewart §6.1 #17.** If $f$ is one-to-one and $f^{-1}(3) = 2$, find $f(2)$.

**Answer:** 3

**Solution:**
**Step:** By the definition of the inverse, $f^{-1}(y) = x$ means exactly $f(x) = y$.
**Step:** Here $f^{-1}(3) = 2$, with $y = 3$ and $x = 2$.
**Step:** So $f(2) = 3$. The inverse and the function hold the same pairs, read in opposite directions.

---

:: id=one-to-one-07 kp=one-to-one-and-inverse-values d=3 section=one-to-one-sec2
? **From Stewart §6.1 #18.** Let $f(x) = x^5 + x^3 + x$. Find $f^{-1}(3)$ and $f\big(f^{-1}(2)\big)$.

**Input:** $f^{-1}(3) =$
**Answer:** 1
**Input:** $f(f^{-1}(2)) =$
**Answer:** 2

**Solution:**
**Step:** $f$ is a sum of increasing odd powers, so it is strictly increasing and has an inverse. There is no formula for $f^{-1}$, so use the definition: $f^{-1}(3)$ is the $x$ with $f(x) = 3$.
**Step:** Try a simple input: $f(1) = 1 + 1 + 1 = 3$. So $f^{-1}(3) = 1$.
**Step:** For the second value use the cancellation rule $f(f^{-1}(y)) = y$: applying $f$ after $f^{-1}$ returns the input. So $f(f^{-1}(2)) = 2$.
**Step:** We never needed the value of $f^{-1}(2)$ itself, which is not a nice number.

---

:: id=one-to-one-08 kp=one-to-one-and-inverse-values d=3 section=one-to-one-sec2
? **From Stewart §6.1 #19.** If $h(x) = x + \sqrt{x}$, find $h^{-1}(6)$.

**Answer:** 4

**Solution:**
**Step:** $h^{-1}(6)$ is the input $x$ with $h(x) = 6$, so solve $x + \sqrt{x} = 6$.
**Step:** The root suggests trying perfect squares: $h(1) = 2$, $h(4) = 4 + 2 = 6$.
**Step:** So $h^{-1}(6) = 4$. It is the only solution, because $h$ is increasing on its domain $[0, \infty)$.
**Step:** Algebraically: with $u = \sqrt x$, $u^2 + u - 6 = 0$ gives $u = 2$ (reject $u = -3$, since a root is not negative), so $x = 4$ ✓.

---

:: id=one-to-one-09 kp=one-to-one-and-inverse-values d=4 section=one-to-one-sec2
? Let $f(x) = 2x^3 + x - 1$. Find $f^{-1}(17)$.

**Answer:** 2

**Solution:**
**Step:** $f$ is strictly increasing (both $2x^3$ and $x$ increase), so it is one-to-one and $f^{-1}(17)$ is the unique $x$ with $f(x) = 17$.
**Step:** Solving a cubic in general is hard, so try small whole numbers: $f(1) = 2 + 1 - 1 = 2$, $f(2) = 16 + 2 - 1 = 17$.
**Step:** The input $2$ gives the output $17$, so the inverse sends $17$ back to $2$: $f^{-1}(17) = 2$.
**Step:** Since $f$ is increasing, there can be no second solution. Answering $\frac{1}{f(17)}$ confuses the inverse function with the reciprocal.

---

:: id=one-to-one-10 kp=one-to-one-and-inverse-values d=4 section=one-to-one-sec2
? A one-to-one function $f$ has domain $[0, 5]$ and range $[-2, 9]$. What are the domain and range of $f^{-1}$?

1. Domain $[0, 5]$, range $[-2, 9]$
2. Domain $[-2, 9]$, range $[0, 5]$
3. Domain $\left[\frac15, \infty\right)$, range $\left[-\frac12, \frac19\right]$
4. Domain $[-5, 0]$, range $[-9, 2]$
5. Domain $[-2, 5]$, range $[0, 9]$

**Correct:** 2

**Solution:**
**Step:** The inverse undoes $f$: it takes the outputs of $f$ as its inputs and returns the inputs of $f$ as its outputs.
**Step:** So the domain of $f^{-1}$ is the range of $f$: $[-2, 9]$.
**Step:** And the range of $f^{-1}$ is the domain of $f$: $[0, 5]$.
**Step:** Option 3 treats $f^{-1}$ as the reciprocal $\frac1f$, and option 4 negates the intervals; neither is what an inverse does.

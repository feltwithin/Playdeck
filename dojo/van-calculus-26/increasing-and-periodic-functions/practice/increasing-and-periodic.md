:: id=increasing-and-periodic-01 kp=increasing-and-periodic d=1 section=increasing-and-periodic-sec1
? On which interval is $f(x) = x^2 + 4x$ increasing?

1. $(-\infty, -2)$
2. $(-2, \infty)$
3. $(2, \infty)$
4. $(-\infty, 2)$
5. $(-4, 0)$

**Correct:** 2

**Solution:**
**Step:** An upward parabola ($a = 1 > 0$) falls until its vertex and rises after it. So we need the vertex, $x_v = -\frac{b}{2a}$.
**Step:** $x_v = -\frac{4}{2} = -2$.
**Step:** So $f$ increases on $(-2, \infty)$. Option 5 lists the stretch between the $x$-intercepts $-4$ and $0$, which has nothing to do with rising or falling.

---

:: id=increasing-and-periodic-02 kp=increasing-and-periodic d=2 section=increasing-and-periodic-sec1
? A downward parabola $f(x) = -x^2 + 6x + 1$ is increasing on $(-\infty, c)$ and decreasing on $(c, \infty)$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** A downward parabola ($a = -1 < 0$) rises up to its vertex and falls after it, so $c$ is the $x$-coordinate of the vertex.
**Step:** $x_v = -\frac{b}{2a} = -\frac{6}{-2} = 3$.
**Step:** Check: $f(2) = 9$, $f(3) = 10$, $f(4) = 9$: the values rise to $x = 3$ and fall after it ✓.

---

:: id=increasing-and-periodic-03 kp=increasing-and-periodic d=3 section=increasing-and-periodic-sec1
? Which function is increasing on the whole real line?

1. $f(x) = -3x + 2$
2. $f(x) = x^2$
3. $f(x) = x^3$
4. $f(x) = \lvert x \rvert$
5. $f(x) = \dfrac1x$

**Correct:** 3

**Solution:**
**Step:** Increasing on $\mathbb{R}$ means: for every $x_1 < x_2$, $f(x_1) \le f(x_2)$. So each candidate must never go down anywhere, and one counterexample rules it out.
**Step:** $x^3$ passes: cubing keeps the order of numbers, negative ones included (for example $-2 < -1$ gives $-8 < -1$).
**Step:** The others fail. Option 1 has slope $-3 < 0$ and always falls. Options 2 and 4 fall on $(-\infty, 0)$: $-2 < -1$ but $4 > 1$ and $2 > 1$.
**Step:** Option 5 is not even defined at $0$, and it falls on each side. So only $x^3$ increases everywhere.

---

:: id=increasing-and-periodic-04 kp=increasing-and-periodic d=4 section=increasing-and-periodic-sec1
? On which intervals is $f(x) = \lvert x - 1 \rvert + 2$ decreasing and increasing?

1. Decreasing on $(-\infty, 1)$, increasing on $(1, \infty)$
2. Decreasing on $(-\infty, -1)$, increasing on $(-1, \infty)$
3. Increasing on $(-\infty, 1)$, decreasing on $(1, \infty)$
4. Decreasing on $(-\infty, 2)$, increasing on $(2, \infty)$
5. Increasing on all of $\mathbb{R}$

**Correct:** 1

**Solution:**
**Step:** Remove the bars by splitting where the inside changes sign, at $x = 1$. For $x \ge 1$, $f(x) = x - 1 + 2 = x + 1$; for $x < 1$, $f(x) = -(x - 1) + 2 = 3 - x$.
**Step:** On $(-\infty, 1)$ the formula $3 - x$ has slope $-1$, so $f$ decreases there.
**Step:** On $(1, \infty)$ the formula $x + 1$ has slope $1$, so $f$ increases there.
**Step:** The graph is a V with its corner at $(1, 2)$. Option 4 reads the corner's height as its $x$-coordinate, and option 2 gets the shift's direction wrong.

---

:: id=increasing-and-periodic-05 kp=increasing-and-periodic d=2 section=increasing-and-periodic-sec1
? Let $f$ be decreasing on $[0, 10]$. Which statement must be true?

1. $f(2) \le f(7)$
2. $f(7) \le f(2)$
3. $f(2) = f(7)$
4. $f(0) = 0$
5. $f(10) > 0$

**Correct:** 2

**Solution:**
**Step:** Decreasing on an interval means: whenever $x_1 < x_2$ in the interval, $f(x_1) \ge f(x_2)$. Moving right, the graph never goes up.
**Step:** Here $2 < 7$, both in $[0, 10]$, so $f(2) \ge f(7)$, which is the same as $f(7) \le f(2)$.
**Step:** Option 1 is the rule for increasing. Options 4 and 5 say something about individual values, which "decreasing" does not control.

---

:: id=increasing-and-periodic-06 kp=increasing-and-periodic d=1 section=increasing-and-periodic-sec2
? Find the period of $f(x) = \cos(4x)$.

**Answer:** \frac{\pi}{2}

**Solution:**
**Step:** For $b > 0$, $\cos(bx)$ has period $\frac{2\pi}{b}$: the inside $bx$ completes a full turn of $2\pi$ while $x$ moves by $\frac{2\pi}{b}$.
**Step:** Here $b = 4$, so the period is $\frac{2\pi}{4} = \frac{\pi}{2}$.
**Step:** Check: $\cos\!\left(4\left(x + \frac{\pi}{2}\right)\right) = \cos(4x + 2\pi) = \cos 4x$ ✓.

---

:: id=increasing-and-periodic-07 kp=increasing-and-periodic d=2 section=increasing-and-periodic-sec2
? **From Stewart §1.3 #16.** Find the period of $y = 1 + \sin(\pi x)$.

**Answer:** 2

**Solution:**
**Step:** Only the factor multiplying $x$ inside the sine affects the period; the $+1$ only shifts the graph up. The rule is: $\sin(bx)$ has period $\frac{2\pi}{b}$.
**Step:** Here $b = \pi$, so the period is $\frac{2\pi}{\pi} = 2$.
**Step:** Check: $1 + \sin(\pi(x + 2)) = 1 + \sin(\pi x + 2\pi) = 1 + \sin(\pi x)$ ✓. The graph repeats every $2$ units.

---

:: id=increasing-and-periodic-08 kp=increasing-and-periodic d=2 section=increasing-and-periodic-sec2
? **From Stewart §1.3 #19.** Find the period of $y = \sin\!\left(\tfrac12 x\right)$.

**Answer:** 4\pi

**Solution:**
**Step:** $\sin(bx)$ has period $\frac{2\pi}{b}$. A factor $b < 1$ slows the inside down, so the graph is stretched and the period gets longer.
**Step:** Here $b = \frac12$, so the period is $\frac{2\pi}{1/2} = 4\pi$.
**Step:** Check: $\sin\!\left(\frac12(x + 4\pi)\right) = \sin\!\left(\frac x2 + 2\pi\right) = \sin\frac x2$ ✓. Answering $\pi$ multiplies by $\frac12$ instead of dividing.

---

:: id=increasing-and-periodic-09 kp=increasing-and-periodic d=3 section=increasing-and-periodic-sec2
? **From Stewart §1.3 #22.** Find the period of $y = \tfrac14 \tan\!\left(x - \tfrac{\pi}{4}\right)$.

**Answer:** \pi

**Solution:**
**Step:** $\tan(bx)$ has period $\frac{\pi}{b}$, half the period of sine. We must check which parts of the formula can change it.
**Step:** The factor $\frac14$ in front only squashes the graph vertically, and $x - \frac{\pi}{4}$ only shifts it right. Neither changes how often it repeats.
**Step:** The coefficient of $x$ is $b = 1$, so the period is $\frac{\pi}{1} = \pi$.
**Step:** Check: $\tan\!\left(x + \pi - \frac{\pi}{4}\right) = \tan\!\left(x - \frac{\pi}{4}\right)$, since $\tan$ repeats every $\pi$ ✓.

---

:: id=increasing-and-periodic-10 kp=increasing-and-periodic d=4 section=increasing-and-periodic-sec2
? **From Stewart §1.3 #24.** Find the period of $y = \lvert \cos(\pi x) \rvert$.

**Answer:** 1

**Solution:**
**Step:** Start from the inside: $\cos(\pi x)$ has period $\frac{2\pi}{\pi} = 2$. Over one period it is positive for half the time and negative for the other half.
**Step:** The absolute value flips the negative half up, so it becomes a copy of the positive half: $\cos(\pi(x + 1)) = -\cos(\pi x)$, hence $\lvert\cos(\pi(x + 1))\rvert = \lvert\cos(\pi x)\rvert$.
**Step:** So the graph already repeats after $1$ unit. No smaller shift works: $\lvert\cos(\pi x)\rvert$ equals $1$ only at whole numbers, so the bumps are one unit apart.
**Step:** The period is $1$, half the period of $\cos(\pi x)$. Answering $2$ forgets what the bars do.

:: id=differentiability-01 kp=differentiability d=1 section=differentiability-sec1
? **From Stewart §2.3 #97.** Let $f(x) = x^2 + 1$ for $x < 1$ and $f(x) = x + 1$ for $x \ge 1$. Is $f$ differentiable at $1$?

1. Yes, since both pieces are polynomials.
2. Yes, since $f$ is continuous at $1$.
3. No: $f$ is continuous at $1$, but the one-sided derivatives are $2$ and $1$.
4. No: $f$ is not continuous at $1$.
5. Yes, with $f'(1) = \frac32$.

**Correct:** 3

**Solution:**
**Step:** At a break point, check continuity first and then compare the slopes from the two sides; differentiability needs both.
**Step:** Continuity: the left piece gives $1 + 1 = 2$ and the right piece $1 + 1 = 2$, so $f$ is continuous at $1$.
**Step:** Slopes: the left piece $x^2 + 1$ has slope $2x = 2$ at $1$; the right piece $x + 1$ has slope $1$. They differ, so there is a corner and $f'(1)$ does not exist.

---

:: id=differentiability-02 kp=differentiability d=2 section=differentiability-sec1
? **From Stewart §2.2 #60.** Let $f(x) = x + \lvert x \rvert$. Find $f'(x)$ for $x > 0$, and decide whether $f'(0)$ exists.

1. $f'(x) = 2$ for $x > 0$, and $f'(0)$ does not exist.
2. $f'(x) = 2$ for $x > 0$, and $f'(0) = 1$.
3. $f'(x) = 1$ for $x > 0$, and $f'(0) = 0$.
4. $f'(x) = 0$ for $x > 0$, and $f'(0)$ does not exist.
5. $f'(x) = 2x$ for $x > 0$, and $f'(0) = 0$.

**Correct:** 1

**Solution:**
**Step:** Remove the bars: $f(x) = 2x$ for $x \ge 0$ and $f(x) = 0$ for $x < 0$.
**Step:** For $x > 0$ the graph is the line $2x$, so $f'(x) = 2$; for $x < 0$ it is flat, so $f'(x) = 0$.
**Step:** At $0$ the one-sided derivatives are $2$ (right) and $0$ (left). They differ, so $f'(0)$ does not exist: a corner at the origin.
**Step:** Averaging them (option 2) is not a rule; a derivative exists only when the two sides agree.

---

:: id=differentiability-03 kp=differentiability d=3 section=differentiability-sec1
? **From Stewart §2.3 #99.** Where is $f(x) = \lvert x^2 - 9 \rvert$ **not** differentiable? Enter both points.

**Input:**
**Answer:** 3
**Input:**
**Answer:** -3
**Order:** any

**Solution:**
**Step:** An absolute value can create corners where its inside changes sign, here where $x^2 - 9 = 0$, at $x = \pm 3$. Away from those points $f$ is a polynomial (or its negative), so it is differentiable.
**Step:** For $\lvert x \rvert > 3$, $f(x) = x^2 - 9$ with slope $2x$; for $\lvert x \rvert < 3$, $f(x) = 9 - x^2$ with slope $-2x$.
**Step:** At $x = 3$ the slopes are $6$ (right) and $-6$ (left); at $x = -3$ they are $-6$ (left) and $6$ (right). The sides disagree at both points.
**Step:** So $f$ is not differentiable at $x = 3$ and $x = -3$, where the graph has corners.

---

:: id=differentiability-04 kp=differentiability d=4 section=differentiability-sec1
? **From Stewart §2.3 #104.** Find $m$ and $b$ so that $f(x) = x^2$ for $x \le 2$ and $f(x) = mx + b$ for $x > 2$ is differentiable everywhere.

**Input:** $m =$
**Answer:** 4
**Input:** $b =$
**Answer:** -4

**Solution:**
**Step:** Differentiable at the break point $2$ needs two things: continuity (the pieces meet) and equal slopes (no corner). That gives two equations.
**Step:** Equal slopes: the left piece $x^2$ has slope $2x = 4$ at $x = 2$, and the line has slope $m$. So $m = 4$.
**Step:** Continuity: the left value is $4$ and the right value is $2m + b = 8 + b$. So $8 + b = 4$, giving $b = -4$.
**Step:** The line $y = 4x - 4$ is exactly the tangent to $y = x^2$ at $x = 2$: the pieces join smoothly.

---

:: id=differentiability-05 kp=differentiability d=3 section=differentiability-sec2
? **From Stewart §2.2 #55.** Let $f(x) = \sqrt[3]{x}$. Which statement about $f'(0)$ is true?

1. $f'(0) = 0$.
2. $f'(0) = 1$.
3. $f'(0)$ does not exist: the difference quotient $h^{-2/3}$ tends to $\infty$, a vertical tangent.
4. $f'(0)$ does not exist, because $f$ is not continuous at $0$.
5. $f'(0) = \frac13$.

**Correct:** 3

**Solution:**
**Step:** Use the definition at $0$: $\frac{f(h) - f(0)}{h} = \frac{h^{1/3}}{h} = \frac{1}{h^{2/3}}$.
**Step:** $h^{2/3} = (h^{1/3})^2$ is positive and small on both sides, so the quotient tends to $\infty$.
**Step:** The limit does not exist, so $f'(0)$ does not exist. The function is continuous at $0$ (option 4 is wrong); the graph just becomes vertical there.
**Step:** Option 5 plugs $x = 0$ into a formula $\frac13 x^{-2/3}$ that is undefined there.

---

:: id=differentiability-06 kp=differentiability d=4 section=differentiability-sec2
? **From Stewart §2.1 #59.** Let $f(x) = x\sin\frac1x$ for $x \ne 0$ and $f(0) = 0$. Is $f$ differentiable at $0$?

1. Yes, $f'(0) = 0$.
2. Yes, $f'(0) = 1$.
3. No: $f$ is not continuous at $0$.
4. No: $f$ is continuous at $0$, but the difference quotient $\sin\frac1h$ has no limit.
5. No: $f$ has a vertical tangent at $0$.

**Correct:** 4

**Solution:**
**Step:** Continuity first: $\lvert x\sin\frac1x\rvert \le \lvert x \rvert \to 0$, so $f(x) \to 0 = f(0)$. $f$ is continuous at $0$.
**Step:** The difference quotient at $0$ is $\frac{f(h) - f(0)}{h} = \frac{h\sin\frac1h}{h} = \sin\frac1h$.
**Step:** $\sin\frac1h$ oscillates between $-1$ and $1$ as $h \to 0$ and has no limit, so $f'(0)$ does not exist.
**Step:** It is not a vertical tangent (option 5): the quotient stays bounded; it just never settles.

---

:: id=differentiability-07 kp=differentiability d=5 section=differentiability-sec1
? **From Stewart §2.3 #98.** Let $g(x) = 2x$ for $x < 0$, $g(x) = 2x - x^2$ for $0 \le x \le 2$, $g(x) = 2 - x$ for $x > 2$. At which number is $g$ not differentiable?

**Answer:** 2

**Solution:**
**Step:** Check each break point for continuity and matching slopes.
**Step:** At $x = 0$: both pieces give $0$, so $g$ is continuous. Slopes: the left piece has slope $2$, the middle piece $2 - 2x = 2$ at $0$. They match: differentiable at $0$.
**Step:** At $x = 2$: the middle piece gives $4 - 4 = 0$, the right piece $2 - 2 = 0$, so $g$ is continuous.
**Step:** Slopes at $2$: the middle piece has $2 - 2x = -2$, the right piece $-1$. They differ: a corner, so $g'(2)$ does not exist.
**Step:** So $g$ is differentiable everywhere except at $x = 2$.

---

:: id=differentiability-08 kp=differentiability d=2 section=differentiability-sec1
? **From Stewart §2.2 #58.** Where is the floor function $f(x) = \lfloor x \rfloor$ not differentiable, and what is $f'$ elsewhere?

1. At the integers; $f'(x) = 0$ elsewhere.
2. Nowhere; $f'(x) = 0$ everywhere.
3. At the integers; $f'(x) = 1$ elsewhere.
4. At $0$ only; $f'(x) = 0$ elsewhere.
5. Everywhere, because it is a step function.

**Correct:** 1

**Solution:**
**Step:** A function that is not continuous at a point cannot be differentiable there. The floor jumps by $1$ at every integer, so it is discontinuous, hence not differentiable, at each integer.
**Step:** Between two integers the floor is constant, and a constant has slope $0$.
**Step:** So $f'(x) = 0$ for every non-integer $x$, and $f'$ does not exist at the integers.

---

:: id=differentiability-09 kp=differentiability d=3 section=differentiability-sec2
? **From Stewart §2.2 #56.** Let $g(x) = x^{2/3}$. Find $g'(8)$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Away from $0$ the function is smooth, so $g'(8)$ exists. Use the power rule $\frac{d}{dx}x^n = nx^{n - 1}$, valid for every real $n$ at points where $x^{n - 1}$ is defined: $g'(x) = \frac23 x^{-1/3}$.
**Step:** At $x = 8$: $8^{1/3} = 2$, so $x^{-1/3} = \frac12$.
**Step:** $g'(8) = \frac23 \cdot \frac12 = \frac13$.
**Step:** At $x = 0$ the same formula would divide by $0$: that is the cusp, where $g$ is not differentiable.

---

:: id=differentiability-10 kp=differentiability d=4 section=differentiability-sec1
? **From Stewart §2.3 #100.** Let $h(x) = \lvert x - 1 \rvert + \lvert x + 2 \rvert$. Find $h'(x)$ for $-2 < x < 1$.

**Answer:** 0

**Solution:**
**Step:** Remove both absolute values on the interval $-2 < x < 1$ by checking the sign of each inside.
**Step:** There $x - 1 < 0$, so $\lvert x - 1 \rvert = 1 - x$; and $x + 2 > 0$, so $\lvert x + 2 \rvert = x + 2$.
**Step:** So $h(x) = (1 - x) + (x + 2) = 3$, a constant on this interval, and $h'(x) = 0$.
**Step:** Outside the interval the slopes are $-2$ (left of $-2$) and $2$ (right of $1$), so $h$ has corners at $x = -2$ and $x = 1$ and is not differentiable there.

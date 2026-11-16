:: id=infinite-limits-01 kp=infinite-limits d=1 section=infinite-limits-sec1
? **From Stewart §1.5 #29.** Find $\lim_{x \to 5^+} \dfrac{x + 1}{x - 5}$.

1. $\infty$
2. $-\infty$
3. $\frac65$
4. $0$
5. $1$

**Correct:** 1

**Solution:**
**Step:** Substitute first: the top approaches $6$ and the bottom $0$. A non-zero number over $0$ means the limit is infinite, and we only need its sign.
**Step:** The top is positive near $5$. From the right, $x > 5$, so $x - 5$ is a small **positive** number.
**Step:** Positive over small positive is large and positive, so the limit is $\infty$. From the left it would be $-\infty$.

---

:: id=infinite-limits-02 kp=infinite-limits d=2 section=infinite-limits-sec1
? **From Stewart §1.5 #32.** Find $\lim_{x \to 3^-} \dfrac{\sqrt{x}}{(x - 3)^5}$.

1. $\infty$
2. $-\infty$
3. $0$
4. $\sqrt3$
5. It does not exist, and it is not infinite.

**Correct:** 2

**Solution:**
**Step:** At $x = 3$ the top is $\sqrt3 > 0$ and the bottom is $0$: non-zero over zero, so the limit is $\pm\infty$.
**Step:** For $x < 3$, $x - 3$ is negative, and an **odd** power keeps the sign: $(x - 3)^5 < 0$.
**Step:** Positive over small negative gives $-\infty$. With an even power, such as $(x - 3)^4$, the bottom would be positive and the answer $\infty$.

---

:: id=infinite-limits-03 kp=infinite-limits d=3 section=infinite-limits-sec1
? **From Stewart §1.5 #33.** Find $\lim_{x \to -2^+} \dfrac{x - 1}{x^2(x + 2)}$.

1. $\infty$
2. $-\infty$
3. $-\frac34$
4. $0$
5. $\frac14$

**Correct:** 2

**Solution:**
**Step:** Substitute: the top is $-3$, and the bottom $x^2(x + 2)$ is $4 \cdot 0 = 0$. Non-zero over zero, so the limit is infinite; find the sign of each factor.
**Step:** The numerator $x - 1 \approx -3$ is negative.
**Step:** In the denominator, $x^2 \approx 4 > 0$, and for $x > -2$, $x + 2$ is a small positive number. So the bottom is small and positive.
**Step:** Negative over small positive is $-\infty$. Checking each factor's sign separately is the safest way with products in the denominator.

---

:: id=infinite-limits-04 kp=infinite-limits d=3 section=infinite-limits-sec1
? **From Stewart §1.5 #34.** Find $\lim_{x \to 0} \dfrac{x - 1}{x^2(x + 2)}$.

1. $\infty$
2. $-\infty$
3. It does not exist, because the two sides have opposite signs.
4. $-\frac12$
5. $0$

**Correct:** 2

**Solution:**
**Step:** At $x = 0$ the top is $-1$ and the bottom is $0$, so the limit is infinite, and we must check the sign on both sides.
**Step:** The top is negative near $0$. In the bottom, $x + 2 \approx 2 > 0$, and $x^2 > 0$ on **both** sides of $0$.
**Step:** So the bottom is small and positive on both sides, and the quotient is negative over small positive: $-\infty$ from each side.
**Step:** Since both sides agree, the two-sided limit is $-\infty$. Option 3 would be right if the zero factor had an odd power, like $x$ instead of $x^2$.

---

:: id=infinite-limits-05 kp=infinite-limits d=2 section=infinite-limits-sec1
? **From Stewart §1.5 #36.** Find $\lim_{x \to \pi^-} \cot x$.

1. $\infty$
2. $-\infty$
3. $0$
4. $1$
5. $-1$

**Correct:** 2

**Solution:**
**Step:** Write $\cot x = \frac{\cos x}{\sin x}$. At $x = \pi$: $\cos\pi = -1$ and $\sin\pi = 0$. Non-zero over zero, so the limit is infinite.
**Step:** Just to the left of $\pi$, $x$ is in the second quadrant, where $\sin x > 0$ (small and positive).
**Step:** So the quotient is $\frac{-1}{\text{small positive}}$, which tends to $-\infty$.

---

:: id=infinite-limits-06 kp=infinite-limits d=3 section=infinite-limits-sec1
? **From Stewart §1.5 #38.** Find $\lim_{x \to 2^-} \dfrac{x^2 - 2x}{x^2 - 4x + 4}$.

1. $\infty$
2. $-\infty$
3. $1$
4. $0$
5. $2$

**Correct:** 2

**Solution:**
**Step:** Substituting gives $\frac00$, so factor before deciding: $\frac{x(x - 2)}{(x - 2)^2}$.
**Step:** Cancel one factor $x - 2$ (allowed for $x \ne 2$): the quotient is $\frac{x}{x - 2}$.
**Step:** Now substituting gives $\frac20$: non-zero over zero. From the left, $x - 2 < 0$, and the top is $\approx 2 > 0$.
**Step:** Positive over small negative gives $-\infty$. Stopping at $\frac00$ and answering "$1$" is the trap: the factor $x - 2$ remains once in the bottom.

---

:: id=infinite-limits-07 kp=infinite-limits d=3 section=infinite-limits-sec1
? **From Stewart §1.5 #39.** Find $\lim_{x \to 2^+} \dfrac{x^2 - 2x - 8}{x^2 - 5x + 6}$.

1. $\infty$
2. $-\infty$
3. $6$
4. $0$
5. $-\frac{4}{3}$

**Correct:** 1

**Solution:**
**Step:** Substitute: the top is $4 - 4 - 8 = -8$ and the bottom $4 - 10 + 6 = 0$. Non-zero over zero, so the limit is infinite.
**Step:** Factor the bottom to read its sign: $x^2 - 5x + 6 = (x - 2)(x - 3)$.
**Step:** Just right of $2$: $x - 2$ is small positive and $x - 3 \approx -1$ is negative, so the bottom is small and **negative**.
**Step:** Negative over small negative is positive: the limit is $\infty$.

---

:: id=infinite-limits-08 kp=infinite-limits d=2 section=infinite-limits-sec1
? **From Stewart §1.5 #41.** Find $\lim_{x \to 1^-} \dfrac{1}{x^3 - 1}$.

1. $\infty$
2. $-\infty$
3. $0$
4. $\frac13$
5. $-1$

**Correct:** 2

**Solution:**
**Step:** At $x = 1$ the bottom $x^3 - 1$ is $0$ and the top is $1$: the limit is infinite.
**Step:** For $x < 1$, $x^3 < 1$, so $x^3 - 1$ is small and negative.
**Step:** One over a small negative number gives $-\infty$. From the right it would be $\infty$, so $x = 1$ is a vertical asymptote.

---

:: id=infinite-limits-09 kp=infinite-limits d=3 section=infinite-limits-sec2
? **From Stewart §1.5 #20.** Find $\lim_{x \to -3^+} \dfrac{x^2 - 3x}{x^2 - 9}$.

1. $\infty$
2. $-\infty$
3. $\frac12$
4. $1$
5. $0$

**Correct:** 2

**Solution:**
**Step:** Factor: $\frac{x(x - 3)}{(x - 3)(x + 3)} = \frac{x}{x + 3}$ for $x \ne 3$. The cancelled factor gives a hole at $3$, not at $-3$.
**Step:** At $x = -3$ the simplified form gives $\frac{-3}{0}$: non-zero over zero, so the limit is infinite.
**Step:** From the right of $-3$, $x + 3$ is small positive, and the top is negative.
**Step:** Negative over small positive gives $-\infty$. From the left it is $\infty$, so $x = -3$ is a vertical asymptote.

---

:: id=infinite-limits-10 kp=infinite-limits d=4 section=infinite-limits-sec2
? **From Stewart §3.4 #39.** Find the vertical asymptote of $f(x) = \dfrac{x^3 - x}{x^2 - 6x + 5}$.

**Answer:** 5

**Solution:**
**Step:** Vertical asymptotes come from zeros of the denominator that do **not** cancel. Factor both parts.
**Step:** Top: $x^3 - x = x(x - 1)(x + 1)$. Bottom: $x^2 - 6x + 5 = (x - 1)(x - 5)$.
**Step:** The factor $x - 1$ cancels: at $x = 1$ there is a hole, where the limit is $\frac{1 \cdot 2}{-4} = -\frac12$.
**Step:** The remaining zero of the bottom is $x = 5$, where the top is $5 \cdot 6 = 30 \ne 0$. So $x = 5$ is the only vertical asymptote.

---

:: id=infinite-limits-11 kp=infinite-limits d=4 section=infinite-limits-sec2
? **From Stewart §3.4 #38.** The function $f(x) = \dfrac{1 + x^4}{x^2 - x^4}$ has three vertical asymptotes. Enter them.

**Input:**
**Answer:** 0
**Input:**
**Answer:** 1
**Input:**
**Answer:** -1
**Order:** any

**Solution:**
**Step:** Factor the denominator completely: $x^2 - x^4 = x^2(1 - x^2) = x^2(1 - x)(1 + x)$. Its zeros are $0$, $1$ and $-1$.
**Step:** The numerator $1 + x^4$ is always at least $1$, so it is never $0$ and nothing cancels.
**Step:** At each zero of the bottom we get non-zero over zero, so each is a vertical asymptote: $x = 0$, $x = 1$, $x = -1$.
**Step:** Near $x = 0$ the bottom $x^2(1 - x^2)$ is positive on both sides, so $f \to \infty$ from both sides there.

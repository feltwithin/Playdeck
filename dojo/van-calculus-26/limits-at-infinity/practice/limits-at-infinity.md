:: id=limits-at-infinity-01 kp=limits-at-infinity d=1 section=limits-at-infinity-sec1
? **From Stewart §6.2 #26.** Find $\lim_{x \to \infty} e^{-x^2}$.

**Answer:** 0

**Solution:**
**Step:** For a composition, follow the inside first. As $x \to \infty$, $x^2 \to \infty$, so the exponent $-x^2 \to -\infty$.
**Step:** The exponential tends to $0$ when its exponent tends to $-\infty$: $e^u \to 0$ as $u \to -\infty$.
**Step:** So $e^{-x^2} \to 0$. The $x$-axis is a horizontal asymptote of this bell-shaped curve.

---

:: id=limits-at-infinity-02 kp=limits-at-infinity d=1 section=limits-at-infinity-sec1
? Find $\lim_{x \to \infty} \left(5 - \dfrac{4}{\sqrt{x}}\right)$.

**Answer:** 5

**Solution:**
**Step:** Use the building block $\frac{1}{x^n} \to 0$ as $x \to \infty$ for any power $n > 0$; here $\sqrt{x} = x^{1/2}$.
**Step:** So $\frac{4}{\sqrt x} \to 0$, and the difference tends to $5 - 0 = 5$.
**Step:** The line $y = 5$ is a horizontal asymptote, approached from below because $\frac{4}{\sqrt x} > 0$.

---

:: id=limits-at-infinity-03 kp=limits-at-infinity d=3 section=limits-at-infinity-sec1
? **From Stewart §6.2 #27.** Find $\lim_{x \to 2^+} e^{3/(2 - x)}$.

**Answer:** 0

**Solution:**
**Step:** Follow the exponent first. As $x \to 2^+$, $2 - x$ is a small **negative** number, and $3$ divided by a small negative number tends to $-\infty$.
**Step:** So the exponent $\frac{3}{2 - x} \to -\infty$.
**Step:** $e^u \to 0$ as $u \to -\infty$, so the limit is $0$.
**Step:** From the left, $2 - x$ is small positive, the exponent tends to $\infty$, and $e^{3/(2 - x)} \to \infty$: the two sides behave completely differently.

---

:: id=limits-at-infinity-04 kp=limits-at-infinity d=3 section=limits-at-infinity-sec1
? **From Stewart §6.2 #28.** Find $\lim_{x \to 2^-} e^{3/(2 - x)}$.

1. $0$
2. $\infty$
3. $-\infty$
4. $e^{3/2}$
5. $1$

**Correct:** 2

**Solution:**
**Step:** Look at the exponent first. For $x < 2$, $2 - x$ is a small **positive** number.
**Step:** $3$ divided by a small positive number grows without bound: the exponent tends to $\infty$.
**Step:** $e^u \to \infty$ as $u \to \infty$, so the limit is $\infty$.
**Step:** Option 1 is the right-hand limit, where the sign of $2 - x$ flips.

---

:: id=limits-at-infinity-05 kp=limits-at-infinity d=2 section=limits-at-infinity-sec2
? **From Stewart §3.4 #30.** Find $\lim_{x \to \infty} (x^2 - x^4)$.

1. $\infty$
2. $-\infty$
3. $0$
4. $1$
5. It does not exist and is not infinite.

**Correct:** 2

**Solution:**
**Step:** A polynomial behaves like its leading term far out. Factor it: $x^2 - x^4 = -x^4\left(1 - \frac{1}{x^2}\right)$.
**Step:** The bracket tends to $1$, and $-x^4 \to -\infty$.
**Step:** So the limit is $-\infty$. "$\infty - \infty$" is not $0$: the higher power wins.

---

:: id=limits-at-infinity-06 kp=limits-at-infinity d=3 section=limits-at-infinity-sec2
? **From Stewart §3.4 #54.** Find the end behaviour of $y = x^3(x + 2)^2(x - 1)$: what are $\lim_{x \to \infty} y$ and $\lim_{x \to -\infty} y$?

1. $\infty$ and $\infty$
2. $\infty$ and $-\infty$
3. $-\infty$ and $\infty$
4. $-\infty$ and $-\infty$
5. $0$ and $0$

**Correct:** 1

**Solution:**
**Step:** The end behaviour of a product of factors is set by the product of their leading terms: $x^3 \cdot x^2 \cdot x = x^6$, with coefficient $1$.
**Step:** So far out $y$ behaves like $x^6$: an even power with a positive coefficient.
**Step:** $x^6 \to \infty$ as $x \to \infty$ and also as $x \to -\infty$.
**Step:** So both limits are $\infty$. Multiplying out the whole product is unnecessary.

---

:: id=limits-at-infinity-07 kp=limits-at-infinity d=4 section=limits-at-infinity-sec2
? **From Stewart §3.4 #55.** Find the end behaviour of $y = (3 - x)(1 + x)^2(1 - x)^4$: what are $\lim_{x \to \infty} y$ and $\lim_{x \to -\infty} y$?

1. $\infty$ and $\infty$
2. $\infty$ and $-\infty$
3. $-\infty$ and $\infty$
4. $-\infty$ and $-\infty$
5. $0$ and $0$

**Correct:** 3

**Solution:**
**Step:** Multiply the leading terms of the factors: $(-x) \cdot (x)^2 \cdot (-x)^4 = -x \cdot x^2 \cdot x^4 = -x^7$.
**Step:** So far out $y$ behaves like $-x^7$: an odd power with a negative coefficient.
**Step:** As $x \to \infty$, $x^7 \to \infty$ so $-x^7 \to -\infty$. As $x \to -\infty$, $x^7 \to -\infty$ so $-x^7 \to \infty$.
**Step:** The answer is $-\infty$ on the right and $\infty$ on the left. Note that $(1 - x)^4$ has leading term $x^4$, positive, because the power is even.

---

:: id=limits-at-infinity-08 kp=limits-at-infinity d=2 section=limits-at-infinity-sec2
? **From Stewart §3.4 #53.** Find $\lim_{x \to -\infty} (x^4 - x^6)$.

1. $\infty$
2. $-\infty$
3. $0$
4. $1$
5. It does not exist and is not infinite.

**Correct:** 2

**Solution:**
**Step:** Only the leading term matters far out: $x^4 - x^6 = -x^6\left(1 - \frac{1}{x^2}\right)$, and the bracket tends to $1$.
**Step:** $x^6$ is an even power, so it tends to $\infty$ as $x \to -\infty$ as well.
**Step:** So $-x^6 \to -\infty$, and the limit is $-\infty$.

---

:: id=limits-at-infinity-09 kp=limits-at-infinity d=4 section=limits-at-infinity-sec1
? Find $\lim_{x \to \infty} \left(1 + \dfrac{1}{x}\right)^{3x}$. Enter the exact value.

**Answer:** e^3

**Solution:**
**Step:** The key limit is $\left(1 + \frac1x\right)^x \to e$ as $x \to \infty$. The exponent here is $3x$, so rewrite to expose that pattern.
**Step:** By the law $(a^m)^n = a^{mn}$: $\left(1 + \frac1x\right)^{3x} = \left[\left(1 + \frac1x\right)^x\right]^3$.
**Step:** The inside tends to $e$, and cubing is continuous, so the whole expression tends to $e^3$.
**Step:** "$1^\infty$" is not $1$: the base tends to $1$ but the exponent grows, and the balance between them gives $e^3 \approx 20.1$.

---

:: id=limits-at-infinity-10 kp=limits-at-infinity d=3 section=limits-at-infinity-sec2
? Which limit does **not** exist (and is not $\pm\infty$)?

1. $\lim_{x \to \infty} e^{-x}$
2. $\lim_{x \to \infty} \sin x$
3. $\lim_{x \to \infty} \dfrac{1}{x}$
4. $\lim_{x \to -\infty} 2^x$
5. $\lim_{x \to \infty} \dfrac{\cos x}{x}$

**Correct:** 2

**Solution:**
**Step:** A limit can fail by growing without bound or by oscillating. We want the one that oscillates without settling.
**Step:** $\sin x$ keeps returning to $1$ and to $-1$ as $x$ grows, so it has no limit at infinity.
**Step:** The others settle: $e^{-x} \to 0$, $\frac1x \to 0$, $2^x \to 0$ as $x \to -\infty$.
**Step:** Option 5 oscillates too, but its size is at most $\frac1x \to 0$, so it is squeezed to $0$: oscillation alone does not prevent a limit if the swings shrink.

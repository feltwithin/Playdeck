:: id=limit-laws-01 kp=limit-laws d=1 section=limit-laws-sec1
? **From Stewart §1.6 #1.** Given $\lim_{x \to 2} f(x) = 4$ and $\lim_{x \to 2} g(x) = -2$, find $\lim_{x \to 2} [g(x)]^3$.

**Answer:** -8

**Solution:**
**Step:** The power law says $\lim [g(x)]^n = \left[\lim g(x)\right]^n$ when the limit of $g$ exists.
**Step:** Here $\lim g = -2$, so we only need to cube that number: the limit is $(-2)^3$.
**Step:** $(-2)^3 = (-2)(-2)(-2) = -8$: an odd power keeps the minus sign, while an even power would remove it.

---

:: id=limit-laws-02 kp=limit-laws d=2 section=limit-laws-sec1
? **From Stewart §1.6 #1.** Given $\lim_{x \to 2} f(x) = 4$, $\lim_{x \to 2} g(x) = -2$ and $\lim_{x \to 2} h(x) = 0$, what can you say about $\lim_{x \to 2} \dfrac{g(x)}{h(x)}$?

1. It equals $0$.
2. It equals $-2$.
3. It does not exist: the top tends to $-2$ and the bottom to $0$.
4. It equals $\infty$.
5. It equals $-\frac12$.

**Correct:** 3

**Solution:**
**Step:** The quotient law needs the bottom limit to be non-zero. Here $\lim h = 0$, so the law cannot be used.
**Step:** The top tends to $-2 \ne 0$ while the bottom tends to $0$: the quotient grows without bound in size.
**Step:** So the limit does not exist. We cannot say it is $\infty$ (option 4): without knowing the sign of $h(x)$ near $2$, it might be $-\infty$, or differ on the two sides.

---

:: id=limit-laws-03 kp=limit-laws d=1 section=limit-laws-sec2
? **From Stewart §1.6 #4.** Find $\lim_{x \to -1} (x^4 - 3x)(x^2 + 5x + 3)$.

**Answer:** -4

**Solution:**
**Step:** By the product law, the limit of a product is the product of the limits, and each factor is a polynomial, so we may substitute.
**Step:** First factor: $(-1)^4 - 3(-1) = 1 + 3 = 4$. Second factor: $1 - 5 + 3 = -1$.
**Step:** Multiply: $4 \cdot (-1) = -4$.

---

:: id=limit-laws-04 kp=limit-laws d=2 section=limit-laws-sec2
? **From Stewart §1.6 #7.** Find $\lim_{x \to 8} \left(1 + \sqrt[3]{x}\right)\left(2 - 6x^2 + x^3\right)$.

**Answer:** 390

**Solution:**
**Step:** Use the product law and evaluate each factor at $x = 8$; both are defined there, so substitution works.
**Step:** The first factor: $\sqrt[3]{8} = 2$, because $2^3 = 8$, so $1 + \sqrt[3]{8} = 3$.
**Step:** The second factor: $x^2 = 64$ and $x^3 = 512$, so $2 - 6 \cdot 64 + 512 = 2 - 384 + 512 = 130$.
**Step:** By the product law the limit is the product of the two factor limits: $3 \cdot 130 = 390$.

---

:: id=limit-laws-05 kp=limit-laws d=2 section=limit-laws-sec2
? **From Stewart §1.6 #8.** Find $\lim_{t \to 2} \left(\dfrac{t^2 - 2}{t^3 - 3t + 5}\right)^2$.

**Answer:** \frac{4}{49}

**Solution:**
**Step:** Use the power law (limit of a square = square of the limit), then the quotient law, after checking the denominator.
**Step:** At $t = 2$ the denominator is $8 - 6 + 5 = 7 \ne 0$ and the numerator is $4 - 2 = 2$. So the inside tends to $\frac27$.
**Step:** Square it: $\left(\frac27\right)^2 = \frac{4}{49}$.

---

:: id=limit-laws-06 kp=limit-laws d=3 section=limit-laws-sec2
? **From Stewart §1.6 #9.** Find $\lim_{x \to 2} \sqrt{\dfrac{2x^2 + 1}{3x - 2}}$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** The root law lets us take the limit inside the root, provided the inside has a positive limit. So first find the limit of the fraction.
**Step:** At $x = 2$ the denominator is $6 - 2 = 4 \ne 0$, and the numerator is $8 + 1 = 9$.
**Step:** The fraction tends to $\frac94 > 0$, so the root law applies.
**Step:** The limit is $\sqrt{\frac94} = \frac32$.

---

:: id=limit-laws-07 kp=limit-laws d=3 section=limit-laws-sec1
? **From Stewart §1.6 #59.** If $\lim_{x \to 1} \dfrac{f(x) - 8}{x - 1} = 10$, find $\lim_{x \to 1} f(x)$.

**Answer:** 8

**Solution:**
**Step:** We cannot use the quotient law directly, because the bottom $x - 1$ tends to $0$. Instead write $f(x) - 8$ as a product whose limits we know.
**Step:** For $x \ne 1$, $f(x) - 8 = \frac{f(x) - 8}{x - 1} \cdot (x - 1)$.
**Step:** By the product law, $\lim (f(x) - 8) = 10 \cdot 0 = 0$.
**Step:** So $\lim f(x) = 8$. This makes sense: if the top did not tend to $0$, a quotient with a bottom tending to $0$ could not have a finite limit.

---

:: id=limit-laws-08 kp=limit-laws d=4 section=limit-laws-sec1
? **From Stewart §1.6 #60.** If $\lim_{x \to 0} \dfrac{f(x)}{x^2} = 5$, find $\lim_{x \to 0} \dfrac{f(x)}{x}$.

**Answer:** 0

**Solution:**
**Step:** Relate the unknown quotient to the known one by writing it as a product: for $x \ne 0$, $\frac{f(x)}{x} = \frac{f(x)}{x^2} \cdot x$.
**Step:** Both factors have limits: $\frac{f(x)}{x^2} \to 5$ and $x \to 0$.
**Step:** By the product law, $\lim \frac{f(x)}{x} = 5 \cdot 0 = 0$.
**Step:** In the same way, $f(x) = \frac{f(x)}{x^2} \cdot x^2 \to 5 \cdot 0 = 0$, so $\lim f(x) = 0$ as well.

---

:: id=limit-laws-09 kp=limit-laws d=2 section=limit-laws-sec2
? **From Stewart §1.8 #35.** Find $\lim_{x \to 2} x\sqrt{20 - x^2}$.

**Answer:** 8

**Solution:**
**Step:** The function is a product of $x$ and a root, both defined at $x = 2$ (the inside of the root is $16 > 0$). So substitute.
**Step:** Evaluate the root at $x = 2$: the inside is $20 - 2^2 = 16$, so $\sqrt{16} = 4$.
**Step:** Multiply by the other factor, $x = 2$: the limit is $2 \cdot 4 = 8$, by the product and root laws.

---

:: id=limit-laws-10 kp=limit-laws d=3 section=limit-laws-sec2
? **From Stewart §1.8 #37.** Find $\lim_{x \to \pi/4} x^2 \tan x$. Enter the exact value.

**Answer:** \frac{\pi^2}{16}

**Solution:**
**Step:** $\tan x$ is defined at $\frac{\pi}{4}$ (its cosine is not $0$), and $x^2$ is a polynomial, so their product allows direct substitution.
**Step:** $\left(\frac{\pi}{4}\right)^2 = \frac{\pi^2}{16}$, and $\tan\frac{\pi}{4} = 1$.
**Step:** The limit is $\frac{\pi^2}{16} \cdot 1 = \frac{\pi^2}{16} \approx 0.617$.
**Step:** Direct substitution would fail only where $\tan x$ is undefined, at $\frac{\pi}{2} + n\pi$.

---

:: id=limit-laws-11 kp=limit-laws d=4 section=limit-laws-sec2
? **From Stewart §1.8 #38.** Find $\lim_{x \to 2} \dfrac{x^3}{\sqrt{x^2 + x - 2}}$.

**Answer:** 4

**Solution:**
**Step:** Before substituting into a quotient, check that the denominator is not $0$ and that the root's inside is positive at $x = 2$.
**Step:** The inside is $4 + 2 - 2 = 4 > 0$, so the denominator is $\sqrt4 = 2 \ne 0$.
**Step:** The numerator is a polynomial, so substitute directly: $2^3 = 8$.
**Step:** By the quotient law (the bottom limit is $2$, not $0$), the limit is $\frac82 = 4$.

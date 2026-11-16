:: id=rational-infinity-01 kp=rational-limits-at-infinity d=1 section=rational-infinity-sec1
? **From Stewart §3.4 #7.** Find $\lim_{x \to \infty} \dfrac{2x^2 - 7}{5x^2 + x - 3}$.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Top and bottom both tend to $\infty$, so divide every term by the highest power in the denominator, $x^2$.
**Step:** The quotient becomes $\frac{2 - \frac{7}{x^2}}{5 + \frac1x - \frac{3}{x^2}}$, and each fraction with $x$ in its denominator tends to $0$.
**Step:** The limit is $\frac25$, the ratio of the leading coefficients, since the degrees are equal.

---

:: id=rational-infinity-02 kp=rational-limits-at-infinity d=2 section=rational-infinity-sec1
? **From Stewart §3.4 #12.** Find $\lim_{x \to -\infty} \dfrac{4x^3 + 6x^2 - 2}{2x^3 - 4x + 5}$.

**Answer:** 2

**Solution:**
**Step:** This is $\frac{\infty}{\infty}$-type at $-\infty$. Divide every term by $x^3$, the highest power in the denominator.
**Step:** The quotient becomes $\frac{4 + \frac6x - \frac{2}{x^3}}{2 - \frac{4}{x^2} + \frac{5}{x^3}}$; all the fractions tend to $0$ as $x \to -\infty$ too.
**Step:** The limit is $\frac42 = 2$. The direction ($-\infty$) does not matter for a rational function of equal degrees.

---

:: id=rational-infinity-03 kp=rational-limits-at-infinity d=3 section=rational-infinity-sec1
? **From Stewart §3.4 #13.** Find $\lim_{t \to \infty} \dfrac{\sqrt{t} + t^2}{2t - t^2}$.

**Answer:** -1

**Solution:**
**Step:** The highest power in the denominator is $t^2$. Divide every term by it, writing $\frac{\sqrt t}{t^2} = t^{-3/2}$.
**Step:** The quotient becomes $\frac{t^{-3/2} + 1}{\frac2t - 1}$.
**Step:** As $t \to \infty$, $t^{-3/2} \to 0$ and $\frac2t \to 0$, leaving $\frac{1}{-1}$.
**Step:** The limit is $-1$: the leading terms are $t^2$ on top and $-t^2$ in the bottom.

---

:: id=rational-infinity-04 kp=rational-limits-at-infinity d=3 section=rational-infinity-sec1
? **From Stewart §3.4 #15.** Find $\lim_{x \to \infty} \dfrac{(2x^2 + 1)^2}{(x - 1)^2(x^2 + x)}$.

**Answer:** 4

**Solution:**
**Step:** Find the degrees without expanding. The top is $(2x^2 + \dots)^2$, leading term $4x^4$. The bottom is $(x - 1)^2(x^2 + x)$, leading term $x^2 \cdot x^2 = x^4$.
**Step:** Equal degrees ($4$ and $4$), so dividing by $x^4$ leaves the ratio of the leading coefficients.
**Step:** In detail: $\frac{(2 + \frac{1}{x^2})^2}{(1 - \frac1x)^2(1 + \frac1x)} \to \frac{4}{1}$.
**Step:** So the limit is $\frac41 = 4$, found without expanding either product.

---

:: id=rational-infinity-05 kp=rational-limits-at-infinity d=2 section=rational-infinity-sec1
? **From Stewart §3.4 #25.** Find $\lim_{x \to \infty} \dfrac{x^4 - 3x^2 + x}{x^3 - x + 2}$.

1. $\infty$
2. $-\infty$
3. $1$
4. $0$
5. $3$

**Correct:** 1

**Solution:**
**Step:** Compare the degrees: $4$ on top, $3$ in the bottom. A higher top degree means the limit is $\pm\infty$; we need the sign.
**Step:** Divide by $x^3$: $\frac{x - \frac3x + \frac{1}{x^2}}{1 - \frac{1}{x^2} + \frac{2}{x^3}}$. The top behaves like $x \to \infty$ and the bottom tends to $1$.
**Step:** So the quotient tends to $\infty$: the graph has no horizontal asymptote.

---

:: id=rational-infinity-06 kp=rational-limits-at-infinity d=3 section=rational-infinity-sec1
? **From Stewart §3.4 #37.** Find the horizontal asymptote of $y = \dfrac{2x^2 + x - 1}{x^2 + x - 2}$. Enter the value $L$ in $y = L$.

**Answer:** 2

**Solution:**
**Step:** A horizontal asymptote is a finite limit as $x \to \pm\infty$. Divide by $x^2$, the highest power in the denominator.
**Step:** $\frac{2 + \frac1x - \frac{1}{x^2}}{1 + \frac1x - \frac{2}{x^2}} \to \frac21 = 2$ at both ends.
**Step:** So $y = 2$. (Its vertical asymptotes come from $x^2 + x - 2 = (x + 2)(x - 1)$: $x = -2$ and $x = 1$, since neither cancels with the top.)
**Step:** Note that a graph may cross its horizontal asymptote; the asymptote only describes the far ends.

---

:: id=rational-infinity-07 kp=rational-limits-at-infinity d=3 section=rational-infinity-sec2
? **From Stewart §3.4 #19.** Find $\lim_{x \to \infty} \dfrac{\sqrt{x + 3x^2}}{4x - 1}$.

**Answer:** \frac{\sqrt{3}}{4}

**Solution:**
**Step:** Divide top and bottom by $x$, the highest power of the bottom. For $x > 0$, $x = \sqrt{x^2}$, so it can move inside the root.
**Step:** The top becomes $\frac{\sqrt{x + 3x^2}}{\sqrt{x^2}} = \sqrt{\frac1x + 3}$; the bottom becomes $4 - \frac1x$.
**Step:** As $x \to \infty$: $\frac{\sqrt{0 + 3}}{4 - 0} = \frac{\sqrt3}{4}$.
**Step:** Without the root (Stewart §3.4 #20), $\frac{x + 3x^2}{4x - 1}$ has a higher top degree and tends to $\infty$: the root lowers the degree from $2$ to $1$.

---

:: id=rational-infinity-08 kp=rational-limits-at-infinity d=4 section=rational-infinity-sec2
? **From Stewart §3.4 #18.** Find $\lim_{x \to -\infty} \dfrac{\sqrt{1 + 4x^6}}{2 - x^3}$.

**Answer:** 2

**Solution:**
**Step:** Divide top and bottom by $x^3$. To move $x^3$ inside the root, use $\sqrt{x^6} = \lvert x^3 \rvert$, and for $x < 0$, $\lvert x^3 \rvert = -x^3$. So $x^3 = -\sqrt{x^6}$.
**Step:** The top becomes $\frac{\sqrt{1 + 4x^6}}{-\sqrt{x^6}} = -\sqrt{\frac{1}{x^6} + 4} \to -2$.
**Step:** The bottom becomes $\frac{2}{x^3} - 1 \to -1$.
**Step:** The limit is $\frac{-2}{-1} = 2$. At $+\infty$ it is $-2$; forgetting $\sqrt{x^6} = -x^3$ for negative $x$ gives the wrong sign.

---

:: id=rational-infinity-09 kp=rational-limits-at-infinity d=4 section=rational-infinity-sec2
? **From Stewart §3.4 #22.** Find $\lim_{x \to -\infty} \left(\sqrt{4x^2 + 3x} + 2x\right)$.

**Answer:** -\frac{3}{4}

**Solution:**
**Step:** As $x \to -\infty$, $\sqrt{4x^2 + 3x} \to \infty$ and $2x \to -\infty$: an $\infty - \infty$ form. Rationalise with the conjugate $\sqrt{4x^2 + 3x} - 2x$.
**Step:** The product is $(4x^2 + 3x) - 4x^2 = 3x$, so the expression equals $\frac{3x}{\sqrt{4x^2 + 3x} - 2x}$.
**Step:** Divide by $x$. For $x < 0$, $\frac{\sqrt{4x^2 + 3x}}{x} = -\sqrt{4 + \frac3x}$. The quotient becomes $\frac{3}{-\sqrt{4 + \frac3x} - 2}$.
**Step:** As $x \to -\infty$: $\frac{3}{-2 - 2} = -\frac34$.
**Step:** The sign of the root after dividing by a negative $x$ is the step most often missed.

---

:: id=rational-infinity-10 kp=rational-limits-at-infinity d=4 section=rational-infinity-sec2
? **From Stewart §3.4 #23.** Find $\lim_{x \to \infty} \left(\sqrt{x^2 + ax} - \sqrt{x^2 + bx}\right)$, in terms of $a$ and $b$.

**Answer:** \frac{a-b}{2}

**Solution:**
**Step:** Both roots tend to $\infty$: $\infty - \infty$. Multiply by the conjugate $\sqrt{x^2 + ax} + \sqrt{x^2 + bx}$.
**Step:** The top becomes $(x^2 + ax) - (x^2 + bx) = (a - b)x$.
**Step:** Divide top and bottom by $x$ (positive, so it moves inside the roots as $\sqrt{x^2}$): $\frac{a - b}{\sqrt{1 + \frac ax} + \sqrt{1 + \frac bx}}$.
**Step:** As $x \to \infty$: $\frac{a - b}{1 + 1} = \frac{a - b}{2}$.
**Step:** Check with $a = b$: the two roots are equal and the limit is $0$ ✓.

---

:: id=rational-infinity-11 kp=rational-limits-at-infinity d=5 section=rational-infinity-sec2
? **From Stewart §3.4 #40.** The function $y = \dfrac{x - 9}{\sqrt{4x^2 + 3x + 2}}$ has two horizontal asymptotes. Enter the values $L$ (for $y = L$).

**Input:**
**Answer:** \frac{1}{2}
**Input:**
**Answer:** -\frac{1}{2}
**Order:** any

**Solution:**
**Step:** Find the limits at $\infty$ and $-\infty$ separately, because the root behaves like $\lvert x \rvert$. Divide top and bottom by $x$.
**Step:** For $x > 0$, $\frac{\sqrt{4x^2 + 3x + 2}}{x} = \sqrt{4 + \frac3x + \frac{2}{x^2}} \to 2$, and the top $1 - \frac9x \to 1$. So $y \to \frac12$ as $x \to \infty$.
**Step:** For $x < 0$, $\frac{\sqrt{4x^2 + \dots}}{x} = -\sqrt{4 + \dots} \to -2$, while the top still tends to $1$. So $y \to -\frac12$ as $x \to -\infty$.
**Step:** So the asymptotes are $y = \frac12$ and $y = -\frac12$. The bottom is never $0$ (its discriminant $9 - 32 < 0$), so there are no vertical asymptotes.
**Step:** A rational function has at most one horizontal asymptote; it is the root that makes two possible.

:: id=pdf-infinite-domains-01 kp=pdf-infinite-domains d=1 section=pdf-infinite-domains-sec1
? Let $f(x) = \dfrac{3}{x^4}$ for $x \ge 1$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_1^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and III only
4. None of the statements
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** The pdf conditions are $f \ge 0$ and total area $1$. Over an infinite support, the area is an improper integral, which we evaluate with a limit at $\infty$.
**Step:** Statement I: for $x \ge 1$, $\frac{3}{x^4} > 0$, and $f = 0$ elsewhere. True.
**Step:** Statement II: $\displaystyle\int_1^\infty 3x^{-4}\,dx = \Big[-x^{-3}\Big]_1^\infty = 0 - (-1) = 1$, since $x^{-3} \to 0$ as $x \to \infty$. True.
**Step:** Both conditions hold, so III is true. All three: option 5.

---

:: id=pdf-infinite-domains-02 kp=pdf-infinite-domains d=2 section=pdf-infinite-domains-sec1
? Let $f(x) = 2e^{-x}$ for $x \ge 0$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. II only
2. I only
3. III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** A valid pdf is nonnegative and has total area $1$. For an infinite interval the total area is an improper integral, so we compute it as a limit.
**Step:** Statement I: $e^{-x} > 0$ for every $x$, so $2e^{-x} > 0$ on $x \ge 0$. True.
**Step:** Statement II: $\displaystyle\int_0^\infty 2e^{-x}\,dx = \Big[-2e^{-x}\Big]_0^\infty = 0 - (-2) = 2$. The area is $2$, not $1$, so II is false.
**Step:** Since II fails, $f$ is not a valid pdf and III is false. Only I is true: option 2. (Dividing $f$ by $2$ would repair it.)

---

:: id=pdf-infinite-domains-03 kp=pdf-infinite-domains d=3 section=pdf-infinite-domains-sec1
? Let $f(x) = \dfrac{1}{x + 1}$ for $x \ge 0$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I, II and III
2. II only
3. I only
4. I and II only
5. None of the statements

**Correct:** 3

**Solution:**
**Step:** The pdf conditions are $f \ge 0$ and total area $1$. Over $[0, \infty)$ the total area is an improper integral, which must settle to a finite number to equal $1$.
**Step:** Statement I: for $x \ge 0$, $x + 1 \ge 1 > 0$, so $f > 0$. True.
**Step:** Statement II: an antiderivative of $\frac{1}{x+1}$ is $\ln(x + 1)$, so $\displaystyle\int_0^b \frac{1}{x+1}\,dx = \ln(b + 1)$.
**Step:** As $b \to \infty$, $\ln(b + 1) \to \infty$. The area is infinite, not $1$, so II is false. Then III is false too, even though the curve decays toward $0$. Only I is true: option 3. A curve that decays is not enough, it has to decay fast enough.

---

:: id=pdf-infinite-domains-04 kp=pdf-infinite-domains d=3 section=pdf-infinite-domains-sec1
? Let $f(x) = \dfrac{8}{(x + 2)^3}$ for $x \ge 0$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I and II only
2. I only
3. III only
4. II and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** A function is a pdf when $f \ge 0$ and the total area equals $1$. We verify each over the support $[0, \infty)$.
**Step:** Statement I: for $x \ge 0$ the denominator $(x + 2)^3$ is positive, so $f > 0$. True.
**Step:** Statement II: write $f$ as $8(x + 2)^{-3}$. An antiderivative is $-\dfrac{4}{(x + 2)^2}$ (the power rule gives $\frac{(x+2)^{-2}}{-2}$ and we multiply by $8$).
**Step:** Evaluate between $0$ and $\infty$: at $\infty$ the value is $0$, and at $0$ it is $-\frac{4}{4} = -1$. So the area is $0 - (-1) = 1$. True.
**Step:** Both conditions hold, so III is true. Option 5.

---

:: id=pdf-infinite-domains-05 kp=pdf-infinite-domains d=1 section=pdf-infinite-domains-sec1
? Let $f(x) = e^{-x}$ for $x \ge 0$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** A pdf needs $f \ge 0$ and total area $1$. On the infinite support $[0, \infty)$ the area is an improper integral, so we evaluate it with a limit at $\infty$.
**Step:** Statement I: $e^{-x} > 0$ for every $x$, and $f = 0$ for $x < 0$. True.
**Step:** Statement II: $\displaystyle\int_0^\infty e^{-x}\,dx = \Big[-e^{-x}\Big]_0^\infty = 0 - (-1) = 1$. True. Both conditions hold, so III is true: option 5.

---

:: id=pdf-infinite-domains-06 kp=pdf-infinite-domains d=2 section=pdf-infinite-domains-sec1
? Let $f(x) = \dfrac{2}{x^2}$ for $x \ge 1$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_1^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall the two pdf conditions: $f \ge 0$ and total area $1$. The support $[1, \infty)$ is infinite, so the area is an improper integral.
**Step:** Statement I: for $x \ge 1$, $\frac{2}{x^2} > 0$. True.
**Step:** Statement II: $\displaystyle\int_1^\infty 2x^{-2}\,dx = \Big[-\frac{2}{x}\Big]_1^\infty = 0 - (-2) = 2$. The area is $2$, not $1$, so II is false and III is false. Only I is true: option 1.

---

:: id=pdf-infinite-domains-07 kp=pdf-infinite-domains d=4 section=pdf-infinite-domains-sec1
? Let $f(x) = (x - 1)e^{-x}$ for $x \ge 0$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** A pdf must be nonnegative and have total area $1$, where on $[0, \infty)$ the area is an improper integral. We check each statement, then III.
**Step:** Statement I: for $0 \le x < 1$ the factor $x - 1$ is negative while $e^{-x} > 0$, so $f < 0$ there. For example $f(0) = -1$. So I is false.
**Step:** Statement II: try $F(x) = -x e^{-x}$. The product rule gives $F'(x) = -e^{-x} + x e^{-x} = (x - 1)e^{-x}$, so $F$ is an antiderivative. Then $\displaystyle\int_0^\infty f(x)\,dx = \Big[-x e^{-x}\Big]_0^\infty = 0 - 0 = 0$, because $x e^{-x} \to 0$ as $x \to \infty$.
**Step:** The area is $0$, not $1$, so II is false, and III is false too. None of the statements is true: option 4. The negative area near $0$ exactly cancels the positive area further out.

---

:: id=pdf-infinite-domains-08 kp=pdf-infinite-domains d=1 section=pdf-infinite-domains-sec2
? The function $f(x) = \dfrac{k}{x^2}$ for $x \ge 5$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** 5
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf has total area $1$. The support $[5, \infty)$ is infinite, so the area is an improper integral: $\displaystyle\int_5^\infty \frac{k}{x^2}\,dx = 1$.
**Step:** Integrate: $\displaystyle k\Big[-\frac1x\Big]_5^\infty = k\left(0 + \frac15\right) = \frac{k}{5}$, because $\frac1x \to 0$ as $x \to \infty$.
**Step:** Solve $\frac{k}{5} = 1$ to get $k = 5$.

---

:: id=pdf-infinite-domains-09 kp=pdf-infinite-domains d=1 section=pdf-infinite-domains-sec2
? The function $f(x) = k e^{-4x}$ for $x \ge 0$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** 4
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area under a pdf is $1$, and here it is an improper integral: $\displaystyle\int_0^\infty k e^{-4x}\,dx = 1$.
**Step:** An antiderivative of $e^{-4x}$ is $-\frac14 e^{-4x}$. So the area is $k\left[-\dfrac{e^{-4x}}{4}\right]_0^\infty = k\left(0 + \dfrac14\right) = \dfrac{k}{4}$.
**Step:** Solve $\frac{k}{4} = 1$ to get $k = 4$.

---

:: id=pdf-infinite-domains-10 kp=pdf-infinite-domains d=2 section=pdf-infinite-domains-sec2
? The function $f(x) = \dfrac{k}{(2x + 1)^3}$ for $x \ge 0$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** 4
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area is $1$: $\displaystyle\int_0^\infty \frac{k}{(2x + 1)^3}\,dx = 1$. Rewrite the integrand as $k(2x + 1)^{-3}$.
**Step:** An antiderivative is $-\dfrac{k}{4(2x + 1)^2}$. The power rule gives $\frac{(2x+1)^{-2}}{-2}$, and the chain rule needs an extra factor $\frac12$ to account for the $2$ inside.
**Step:** At $x \to \infty$ the antiderivative tends to $0$, and at $x = 0$ it equals $-\frac{k}{4}$. So the area is $0 - \left(-\frac{k}{4}\right) = \frac{k}{4}$.
**Step:** Setting $\frac{k}{4} = 1$ gives $k = 4$.

---

:: id=pdf-infinite-domains-11 kp=pdf-infinite-domains d=3 section=pdf-infinite-domains-sec2
? The function $f(x) = k\,x\,e^{-x^2}$ for $x \ge 0$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** 2
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area is $1$, so $\displaystyle\int_0^\infty k\,x\,e^{-x^2}\,dx = 1$. This integral needs a substitution, because the factor $x$ is, up to a constant, the derivative of the exponent.
**Step:** Let $u = -x^2$, so $du = -2x\,dx$ and $x\,dx = -\frac12\,du$. Then $\displaystyle\int x\,e^{-x^2}\,dx = -\frac12 e^{-x^2}$, which we can check by differentiating.
**Step:** Evaluate: $k\left[-\dfrac12 e^{-x^2}\right]_0^\infty = k\left(0 + \dfrac12\right) = \dfrac{k}{2}$, since $e^{-x^2} \to 0$ at $\infty$ and equals $1$ at $0$.
**Step:** Setting $\frac{k}{2} = 1$ gives $k = 2$.

---

:: id=pdf-infinite-domains-12 kp=pdf-infinite-domains d=4 section=pdf-infinite-domains-sec2
? The function $f(x) = \dfrac{k}{1 + x^2}$ for $x \ge 0$, and $0$ otherwise, is a probability density function. Find $k$, as an exact value or a decimal to $4$ places.

**Answer:** \frac{2}{\pi}
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf has total area $1$: $\displaystyle\int_0^\infty \frac{k}{1 + x^2}\,dx = 1$. The integrand is the derivative of $\arctan x$, which is the key to this one.
**Step:** Integrate: $\displaystyle k\Big[\arctan x\Big]_0^\infty$. As $x \to \infty$, $\arctan x \to \frac{\pi}{2}$, and $\arctan 0 = 0$.
**Step:** So the area is $k\cdot\dfrac{\pi}{2}$. Setting $\dfrac{k\pi}{2} = 1$ gives $k = \dfrac{2}{\pi} \approx 0.6366$.
**Step:** Check: $k > 0$, so $f \ge 0$ and the area is $\frac{2}{\pi}\cdot\frac{\pi}{2} = 1$.

---

:: id=pdf-infinite-domains-13 kp=pdf-infinite-domains d=2 section=pdf-infinite-domains-sec2
? The function $f(x) = k e^{-2(x - 1)}$ for $x \ge 1$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** 2
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area is $1$, and on $[1, \infty)$ it is an improper integral: $\displaystyle\int_1^\infty k e^{-2(x - 1)}\,dx = 1$.
**Step:** An antiderivative of $e^{-2(x - 1)}$ is $-\frac12 e^{-2(x - 1)}$. At $\infty$ it tends to $0$, and at $x = 1$ it equals $-\frac12 e^0 = -\frac12$.
**Step:** So the area is $k\left(0 + \frac12\right) = \frac{k}{2}$. Setting $\frac{k}{2} = 1$ gives $k = 2$.

---

:: id=pdf-infinite-domains-14 kp=pdf-infinite-domains d=3 section=pdf-infinite-domains-sec2
? The function $f(x) = \dfrac{k}{x^{3/2}}$ for $x \ge 4$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** 1
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf has total area $1$, so $\displaystyle\int_4^\infty k\,x^{-3/2}\,dx = 1$. The support is infinite, so this is an improper integral.
**Step:** By the power rule, an antiderivative of $x^{-3/2}$ is $\dfrac{x^{-1/2}}{-1/2} = -\dfrac{2}{\sqrt{x}}$.
**Step:** Evaluate: as $x \to \infty$, $-\frac{2}{\sqrt x} \to 0$, and at $x = 4$ it is $-\frac{2}{2} = -1$. So the area is $k(0 + 1) = k$.
**Step:** Setting $k = 1$ makes the area $1$. The constant happens to be $1$ because the support starts at $4$, where $\frac{2}{\sqrt 4} = 1$.

---

:: id=pdf-infinite-domains-15 kp=pdf-infinite-domains d=2 section=pdf-infinite-domains-sec3
? $X$ has pdf $f(x) = 4e^{-4x}$ for $x \ge 0$, and $0$ otherwise. Find $P(X > 0.75)$, to $4$ decimal places.

**Answer:** 0.0498
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X > 0.75)$ is the area under $f$ to the right of $0.75$. Since the support is unbounded, it is an improper integral: $\displaystyle\int_{0.75}^\infty 4e^{-4x}\,dx$.
**Step:** An antiderivative of $4e^{-4x}$ is $-e^{-4x}$ (the $4$ cancels the factor from the chain rule). So the area is $\Big[-e^{-4x}\Big]_{0.75}^\infty$.
**Step:** At $\infty$ the value is $0$, and at $0.75$ it is $-e^{-3}$. So the area is $0 + e^{-3} = e^{-3}$.
**Step:** Evaluate: $e^{-3} \approx 0.0498$.

---

:: id=pdf-infinite-domains-16 kp=pdf-infinite-domains d=2 section=pdf-infinite-domains-sec3
? $X$ has pdf $f(x) = \dfrac{2}{x^3}$ for $x \ge 1$, and $0$ otherwise. Find $P(X > 4)$.

**Answer:** \frac{1}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area to the right of $4$: $P(X > 4) = \displaystyle\int_4^\infty 2x^{-3}\,dx$. The upper limit is infinite, so this is an improper integral.
**Step:** An antiderivative of $2x^{-3}$ is $-x^{-2} = -\frac{1}{x^2}$.
**Step:** At $\infty$ it tends to $0$, and at $4$ it equals $-\frac{1}{16}$. So the area is $0 - \left(-\frac{1}{16}\right) = \frac{1}{16}$.

---

:: id=pdf-infinite-domains-17 kp=pdf-infinite-domains d=3 section=pdf-infinite-domains-sec3
? $X$ has pdf $f(x) = \dfrac14 e^{-x/4}$ for $x \ge 0$, and $0$ otherwise. Find $P(X \ge 10)$, to $4$ decimal places.

**Answer:** 0.0821
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ to the right of $10$. The support is unbounded, so the area is an improper integral: $P(X \ge 10) = \displaystyle\int_{10}^\infty \frac14 e^{-x/4}\,dx$.
**Step:** An antiderivative of $\frac14 e^{-x/4}$ is $-e^{-x/4}$. Differentiating confirms it: the chain rule brings down $-\frac14$, and the leading minus sign turns it into $+\frac14 e^{-x/4}$.
**Step:** Evaluate between $10$ and $\infty$: the value at $\infty$ is $0$, and at $10$ it is $-e^{-10/4} = -e^{-2.5}$. So the area is $0 + e^{-2.5} = e^{-2.5}$.
**Step:** $e^{-2.5} \approx 0.0821$. Sanity check: the mean of this variable is $4$, so $10$ is well into the tail and a probability near $8\%$ is believable.

---

:: id=pdf-infinite-domains-18 kp=pdf-infinite-domains d=4 section=pdf-infinite-domains-sec3
? $X$ has pdf $f(x) = x\,e^{-x^2/2}$ for $x \ge 0$, and $0$ otherwise. Find $P(X > 1.5)$, to $4$ decimal places.

**Answer:** 0.3247
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is $\displaystyle\int_{1.5}^\infty x\,e^{-x^2/2}\,dx$. The factor $x$ is the derivative of the exponent's inside, $\frac{x^2}{2}$, up to sign, which suggests a substitution (or recognising an antiderivative).
**Step:** Try $F(x) = -e^{-x^2/2}$. Differentiating with the chain rule gives $-e^{-x^2/2}\cdot(-x) = x\,e^{-x^2/2}$, which is exactly the integrand. So $F$ is an antiderivative.
**Step:** Evaluate between $1.5$ and $\infty$: at $\infty$ the value is $0$, and at $1.5$ it is $-e^{-1.125}$ (since $\frac{1.5^2}{2} = 1.125$). The area is $0 + e^{-1.125} = e^{-1.125}$.
**Step:** $e^{-1.125} \approx 0.3247$. Check: with the same antiderivative the total area from $0$ is $0 + e^{0} = 1$, so $f$ is a valid pdf and $0.3247$ is a sensible tail probability.

---

:: id=pdf-infinite-domains-19 kp=pdf-infinite-domains d=5 section=pdf-infinite-domains-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac12, & 0 \le x \le 1,\\[4pt] \dfrac32\,e^{-3(x - 1)}, & x > 1,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P(0.5 < X < 2)$, to $4$ decimal places.

**Answer:** 0.7251
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between $0.5$ and $2$. The formula for $f$ changes at $x = 1$, which lies inside the interval, so split there: $\displaystyle\int_{0.5}^1 \frac12\,dx + \int_1^2 \frac32 e^{-3(x - 1)}\,dx$.
**Step:** First piece: the density is the constant $\frac12$ over a width of $0.5$, so the area is $\frac12\cdot 0.5 = 0.25$.
**Step:** Second piece: an antiderivative of $\frac32 e^{-3(x-1)}$ is $-\frac12 e^{-3(x-1)}$. At $x = 2$ it is $-\frac12 e^{-3}$, and at $x = 1$ it is $-\frac12$. The area is $-\frac12 e^{-3} + \frac12 = \frac12\left(1 - e^{-3}\right)$.
**Step:** Evaluate: $e^{-3} \approx 0.049787$, so the second piece is $\frac12(0.950213) \approx 0.475106$.
**Step:** Add the pieces: $0.25 + 0.475106 \approx 0.7251$. Sanity check: the first piece carries total area $\frac12$ and the tail $\frac12$, so $f$ is a valid pdf, and $0.7251$ is plausible for an interval that covers half of the first piece and most of the tail.

---

:: id=pdf-infinite-domains-20 kp=pdf-infinite-domains d=1 section=pdf-infinite-domains-sec3
? $X$ has pdf $f(x) = 5e^{-5x}$ for $x \ge 0$, and $0$ otherwise. Find $P(X > 0.2)$, to $4$ decimal places.

**Answer:** 0.3679
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X > 0.2)$ is the area under $f$ to the right of $0.2$, an improper integral because the support has no upper end: $\displaystyle\int_{0.2}^\infty 5e^{-5x}\,dx$.
**Step:** An antiderivative of $5e^{-5x}$ is $-e^{-5x}$. At $\infty$ it is $0$, and at $0.2$ it is $-e^{-1}$, so the area is $0 + e^{-1}$.
**Step:** Evaluate: $e^{-1} \approx 0.3679$.

---

:: id=pdf-infinite-domains-21 kp=pdf-infinite-domains d=3 section=pdf-infinite-domains-sec3
? $X$ has pdf $f(x) = \dfrac{2}{(x + 1)^3}$ for $x \ge 0$, and $0$ otherwise. Find $P(X > 3)$.

**Answer:** \frac{1}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area to the right of $3$: $P(X > 3) = \displaystyle\int_3^\infty 2(x + 1)^{-3}\,dx$, an improper integral.
**Step:** By the power rule, an antiderivative of $2(x + 1)^{-3}$ is $\dfrac{2(x + 1)^{-2}}{-2} = -\dfrac{1}{(x + 1)^2}$.
**Step:** Evaluate: at $\infty$ the antiderivative tends to $0$, and at $x = 3$ it is $-\frac{1}{16}$. So the area is $0 + \frac{1}{16} = \frac{1}{16}$.
**Step:** Check: the same antiderivative gives a total area of $0 - (-1) = 1$ from $0$, so $f$ is a valid pdf, and a tail beyond $3$ of $\frac{1}{16}$ is a small, sensible probability.

---

:: id=pdf-infinite-domains-22 kp=pdf-infinite-domains d=4 section=pdf-infinite-domains-sec3
? $X$ has pdf $f(x) = \dfrac{2}{\pi(1 + x^2)}$ for $x \ge 0$, and $0$ otherwise. Find $P(X > 1)$.

**Answer:** \frac{1}{2}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area to the right of $1$: $P(X > 1) = \displaystyle\int_1^\infty \frac{2}{\pi(1 + x^2)}\,dx$. The integrand is a constant times the derivative of $\arctan x$.
**Step:** So the area is $\displaystyle\frac{2}{\pi}\Big[\arctan x\Big]_1^\infty$. As $x \to \infty$, $\arctan x \to \frac{\pi}{2}$, and $\arctan 1 = \frac{\pi}{4}$.
**Step:** The bracket is $\frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4}$, so the probability is $\frac{2}{\pi}\cdot\frac{\pi}{4} = \frac12$.
**Step:** Check: the whole support gives $\frac{2}{\pi}\cdot\frac{\pi}{2} = 1$. So half of this variable's probability lies beyond $1$, which makes $1$ its median.

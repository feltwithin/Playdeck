:: id=exponential-probabilities-01 kp=exponential-probabilities d=1 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}(2)$, find $P(X < 1)$. Round the answer to $4$ decimal places.

**Answer:** 0.8647
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the density is $\lambda e^{-\lambda x}$ for $x \ge 0$, so for $a \ge 0$
$$P(X < a) = \int_0^a \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_0^a = 1 - e^{-\lambda a}.$$
**Step:** Here $\lambda = 2$ and $a = 1$, so $\lambda a = 2$ and $P(X < 1) = 1 - e^{-2}$.
**Step:** With $e^{-2} \approx 0.1353$ we get $1 - 0.1353 = 0.8647$. Check: the mean wait is $\tfrac12$, so $1$ is twice the mean and most of the probability is below it.

---

:: id=exponential-probabilities-02 kp=exponential-probabilities d=1 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}(0.5)$, find $P(X < 5)$. Round the answer to $4$ decimal places.

**Answer:** 0.9179
**Tolerance:** 0.0001

**Solution:**
**Step:** The area to the left of $a$ under the density $\lambda e^{-\lambda x}$ is $P(X < a) = 1 - e^{-\lambda a}$, from $\int_0^a \lambda e^{-\lambda x}\,dx$.
**Step:** With $\lambda = 0.5$ and $a = 5$: $\lambda a = 2.5$, so $P(X < 5) = 1 - e^{-2.5}$.
**Step:** $e^{-2.5} \approx 0.0821$, so the answer is $1 - 0.0821 = 0.9179$. Check: the mean wait is $2$, so $5$ is far above it and the probability is close to $1$.

---

:: id=exponential-probabilities-03 kp=exponential-probabilities d=1 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}(4)$, find $P(X \le 0.25)$. Round the answer to $4$ decimal places.

**Answer:** 0.6321
**Tolerance:** 0.0001

**Solution:**
**Step:** $X$ is continuous, so $P(X \le 0.25) = P(X < 0.25)$, and $P(X < a) = \int_0^a \lambda e^{-\lambda x}\,dx = 1 - e^{-\lambda a}$.
**Step:** The product is $\lambda a = 4 \cdot 0.25 = 1$, so the probability is $1 - e^{-1}$.
**Step:** $e^{-1} \approx 0.3679$, so the answer is $0.6321$. Check: $0.25$ is exactly the mean wait $\tfrac14$, and about $63\%$ of an exponential lies below its mean.

---

:: id=exponential-probabilities-04 kp=exponential-probabilities d=2 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}\left(\dfrac13\right)$, find $P(X < 2)$. Round the answer to $4$ decimal places.

**Answer:** 0.4866
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X < a) = \int_0^a \lambda e^{-\lambda x}\,dx = 1 - e^{-\lambda a}$, where $-e^{-\lambda x}$ is the antiderivative of the density.
**Step:** The rate is a fraction: $\lambda = \tfrac13$. So $\lambda a = \tfrac13 \cdot 2 = \tfrac23$, and $P(X < 2) = 1 - e^{-2/3}$.
**Step:** $e^{-2/3} \approx 0.5134$, so the probability is $1 - 0.5134 = 0.4866$. Check: the mean wait is $3$, so $2$ is below the mean and a bit under half is right.

---

:: id=exponential-probabilities-05 kp=exponential-probabilities d=2 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}(3)$, find $P\left(X < \dfrac16\right)$. Round the answer to $4$ decimal places.

**Answer:** 0.3935
**Tolerance:** 0.0001

**Solution:**
**Step:** The density is $3e^{-3x}$ for $x \ge 0$, so $P(X < a) = \int_0^a 3e^{-3x}\,dx = 1 - e^{-3a}$.
**Step:** The upper end is a fraction, $a = \tfrac16$, so $3a = \tfrac36 = \tfrac12$ and $P = 1 - e^{-1/2}$.
**Step:** $e^{-0.5} \approx 0.6065$, so $P \approx 1 - 0.6065 = 0.3935$. Check: the mean wait is $\tfrac13$ and $\tfrac16$ is half of it, so a probability under $0.5$ fits.

---

:: id=exponential-probabilities-06 kp=exponential-probabilities d=3 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}(0.1)$, find $P(X < 7)$. Round the answer to $4$ decimal places.

**Answer:** 0.5034
**Tolerance:** 0.0001

**Solution:**
**Step:** The area to the left of $a$ is $P(X < a) = 1 - e^{-\lambda a}$. This comes from integrating the density $\lambda e^{-\lambda x}$ from $0$ to $a$, since $X \ge 0$.
**Step:** A small rate means long waits. Here $\lambda = 0.1$ and $a = 7$, so $\lambda a = 0.7$ and $P = 1 - e^{-0.7}$.
**Step:** $e^{-0.7} \approx 0.4966$, so $P \approx 0.5034$.
**Step:** Check: the mean wait is $\tfrac{1}{0.1} = 10$, so $7$ is below the mean. The median is $10 \ln 2 \approx 6.93$, just under $7$, so a probability just over one half is exactly right.

---

:: id=exponential-probabilities-07 kp=exponential-probabilities d=1 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}(1)$, find $P(X \ge 2)$. Round the answer to $4$ decimal places.

**Answer:** 0.1353
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, an upper tail is the area to the right of $a$:
$$P(X \ge a) = \int_a^\infty \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_a^\infty = e^{-\lambda a},$$
because $e^{-\lambda x} \to 0$ as $x \to \infty$.
**Step:** With $\lambda = 1$ and $a = 2$: $P(X \ge 2) = e^{-2}$.
**Step:** $e^{-2} \approx 0.1353$. Check: the mean wait is $1$, so a wait of $2$ or more is uncommon.

---

:: id=exponential-probabilities-08 kp=exponential-probabilities d=1 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}\left(\dfrac14\right)$, find $P(X \ge 3)$. Round the answer to $4$ decimal places.

**Answer:** 0.4724
**Tolerance:** 0.0001

**Solution:**
**Step:** The upper-tail rule for an exponential is $P(X \ge a) = e^{-\lambda a}$, from $\int_a^\infty \lambda e^{-\lambda x}\,dx$.
**Step:** Here $\lambda = \tfrac14$ and $a = 3$, so $\lambda a = \tfrac34 = 0.75$ and $P = e^{-0.75}$.
**Step:** $e^{-0.75} \approx 0.4724$. Check: the mean wait is $4$, so $3$ is a little below the mean, and a bit under half of the probability lies above it. $0.4724$ fits.

---

:: id=exponential-probabilities-09 kp=exponential-probabilities d=2 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}(2)$, find $P(X > 0.75)$. Round the answer to $4$ decimal places.

**Answer:** 0.2231
**Tolerance:** 0.0001

**Solution:**
**Step:** $X$ is continuous, so $P(X > a) = P(X \ge a) = \int_a^\infty \lambda e^{-\lambda x}\,dx = e^{-\lambda a}$.
**Step:** With $\lambda = 2$ and $a = 0.75$, the exponent is $\lambda a = 1.5$, so $P = e^{-1.5}$.
**Step:** $e^{-1.5} \approx 0.2231$. Check: the mean wait is $0.5$, so $0.75$ is above the mean and under a quarter of the probability lies beyond it.

---

:: id=exponential-probabilities-10 kp=exponential-probabilities d=3 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}\left(\dfrac15\right)$, find $P(X > 2)$. Round the answer to $4$ decimal places.

**Answer:** 0.6703
**Tolerance:** 0.0001

**Solution:**
**Step:** The upper tail of $X \sim \text{Exp}(\lambda)$ is $P(X > a) = e^{-\lambda a}$, found by integrating the density from $a$ to $\infty$.
**Step:** A small rate means long waits, so we expect a large answer. With $\lambda = \tfrac15$ and $a = 2$, $\lambda a = \tfrac25 = 0.4$.
**Step:** So $P(X > 2) = e^{-0.4} \approx 0.6703$.
**Step:** Check: the mean wait is $5$, and $2$ is well below it, so most of the probability lies above $2$. $0.6703$ fits.

---

:: id=exponential-probabilities-11 kp=exponential-probabilities d=3 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}(0.8)$, find $P(X \ge 5)$. Round the answer to $4$ decimal places.

**Answer:** 0.0183
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X \ge a) = \int_a^\infty \lambda e^{-\lambda x}\,dx = e^{-\lambda a}$.
**Step:** With $\lambda = 0.8$ and $a = 5$, $\lambda a = 4$, so $P = e^{-4}$.
**Step:** Evaluate the power on a calculator: $e^{-4} \approx 0.0183$.
**Step:** Check: the mean wait is $\tfrac{1}{0.8} = 1.25$, so $5$ is four times the mean. A wait that long is rare, so a probability under $2\%$ is right.

---

:: id=exponential-probabilities-12 kp=exponential-probabilities d=1 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}(1)$, find $P(1 \le X \le 3)$. Round the answer to $4$ decimal places.

**Answer:** 0.3181
**Tolerance:** 0.0001

**Solution:**
**Step:** For $0 \le a < b$, $P(a < X < b) = \int_a^b \lambda e^{-\lambda x}\,dx = e^{-\lambda a} - e^{-\lambda b}$. Since $X$ is continuous, $\le$ gives the same value.
**Step:** With $\lambda = 1$: $P = e^{-1} - e^{-3}$.
**Step:** $e^{-1} \approx 0.3679$ and $e^{-3} \approx 0.0498$, so $P \approx 0.3181$. Check: the smaller $x$ gives the larger exponential, so the difference is positive.

---

:: id=exponential-probabilities-13 kp=exponential-probabilities d=2 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}(5)$, find $P(0.2 < X < 1)$. Round the answer to $4$ decimal places.

**Answer:** 0.3611
**Tolerance:** 0.0001

**Solution:**
**Step:** The interval rule is $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$: the antiderivative $-e^{-\lambda x}$ at $b$ minus its value at $a$.
**Step:** With $\lambda = 5$: $\lambda a = 1$ and $\lambda b = 5$, so $P = e^{-1} - e^{-5}$.
**Step:** $e^{-1} \approx 0.3679$ and $e^{-5} \approx 0.0067$, so $P \approx 0.3611$. Check: $0.2$ is the mean wait, so almost all of the probability above $0.2$ lies below $1$, and the answer is close to $e^{-1}$.

---

:: id=exponential-probabilities-14 kp=exponential-probabilities d=3 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}(0.5)$, find $P(1 < X < 5)$. Round the answer to $4$ decimal places.

**Answer:** 0.5244
**Tolerance:** 0.0001

**Solution:**
**Step:** For an interval inside the support, $P(a < X < b) = \int_a^b \lambda e^{-\lambda x}\,dx = e^{-\lambda a} - e^{-\lambda b}$.
**Step:** With $\lambda = 0.5$: $\lambda a = 0.5$ and $\lambda b = 2.5$.
**Step:** So $P = e^{-0.5} - e^{-2.5} \approx 0.6065 - 0.0821 = 0.5244$.
**Step:** Check: the interval holds the stretch from half the mean (mean $2$) to two and a half times it, so a bit over half of the probability is reasonable.

---

:: id=exponential-probabilities-15 kp=exponential-probabilities d=3 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}\left(\dfrac23\right)$, find $P(X < 1.2)$. Round the answer to $4$ decimal places.

**Answer:** 0.5507
**Tolerance:** 0.0001

**Solution:**
**Step:** The area to the left of $a$ is $P(X < a) = 1 - e^{-\lambda a}$, from integrating the density over $[0, a]$.
**Step:** The rate is a fraction, $\lambda = \tfrac23$, and $a = 1.2$. Multiply: $\lambda a = \tfrac23 \cdot 1.2 = 0.8$.
**Step:** So $P = 1 - e^{-0.8}$, and $e^{-0.8} \approx 0.4493$, which gives $0.5507$.
**Step:** Check: the mean wait is $1.5$ and $1.2$ is a little below it, so a bit over half of the probability lies below. $0.5507$ fits.

---

:: id=exponential-probabilities-16 kp=exponential-probabilities d=3 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}\left(\dfrac34\right)$, find $P\left(X > \dfrac23\right)$. Round the answer to $4$ decimal places.

**Answer:** 0.6065
**Tolerance:** 0.0001

**Solution:**
**Step:** The upper tail is $P(X > a) = e^{-\lambda a}$, from $\int_a^\infty \lambda e^{-\lambda x}\,dx$ with antiderivative $-e^{-\lambda x}$.
**Step:** Both numbers are fractions. Multiply them: $\lambda a = \tfrac34 \cdot \tfrac23 = \tfrac12$.
**Step:** So $P(X > \tfrac23) = e^{-1/2} \approx 0.6065$.
**Step:** Check: the mean wait is $\tfrac43$ and $\tfrac23$ is half of it, so most of the probability lies above. $0.6065$ fits.

---

:: id=exponential-probabilities-17 kp=exponential-probabilities d=3 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}\left(\dfrac23\right)$, find $P(3 < X < 6)$. Round the answer to $4$ decimal places.

**Answer:** 0.1170
**Tolerance:** 0.0001

**Solution:**
**Step:** For $0 \le a < b$, $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$, the antiderivative $-e^{-\lambda x}$ at $b$ minus its value at $a$.
**Step:** The rate is $\tfrac23$, so $\lambda a = \tfrac23 \cdot 3 = 2$ and $\lambda b = \tfrac23 \cdot 6 = 4$.
**Step:** Then $P = e^{-2} - e^{-4} \approx 0.1353 - 0.0183 = 0.1170$.
**Step:** Check: the mean wait is $1.5$, and the interval lies at two to four times the mean, where little probability is left. A value near $0.12$ fits.

---

:: id=exponential-probabilities-18 kp=exponential-probabilities d=4 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}\left(\dfrac14\right)$, find $P(1 < X < 10)$. Round the answer to $4$ decimal places.

**Answer:** 0.6967
**Tolerance:** 0.0001

**Solution:**
**Step:** The interval rule is $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$. It comes from $\int_a^b \lambda e^{-\lambda x}\,dx$ with antiderivative $-e^{-\lambda x}$.
**Step:** With $\lambda = \tfrac14$: $\lambda a = \tfrac14 = 0.25$ and $\lambda b = \tfrac{10}{4} = 2.5$.
**Step:** So $P = e^{-0.25} - e^{-2.5}$.
**Step:** $e^{-0.25} \approx 0.7788$ and $e^{-2.5} \approx 0.0821$, so $P \approx 0.6967$.
**Step:** Check: the mean wait is $4$, which lies inside the interval, and the interval stops at $2.5$ means, so most of the probability is captured. $0.6967$ fits.

---

:: id=exponential-probabilities-19 kp=exponential-probabilities d=3 section=exponential-probabilities-sec1
? Given $X \sim \text{Exp}(0.125)$, find $P(X \le 10)$. Round the answer to $4$ decimal places.

**Answer:** 0.7135
**Tolerance:** 0.0001

**Solution:**
**Step:** The area to the left of $a$ is $P(X \le a) = 1 - e^{-\lambda a}$, since $P(X \le a) = \int_0^a \lambda e^{-\lambda x}\,dx$ for $a \ge 0$.
**Step:** With $\lambda = 0.125 = \tfrac18$ and $a = 10$, $\lambda a = \tfrac{10}{8} = 1.25$.
**Step:** So $P = 1 - e^{-1.25}$, and $e^{-1.25} \approx 0.2865$, which gives $0.7135$.
**Step:** Check: the mean wait is $8$, so $10$ is a little above the mean, and a bit over $63\%$ of the probability is below it. $0.7135$ fits.

---

:: id=exponential-probabilities-20 kp=exponential-probabilities d=4 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}(1.2)$, find $P(0.5 < X < 2.5)$. Round the answer to $4$ decimal places.

**Answer:** 0.4990
**Tolerance:** 0.0001

**Solution:**
**Step:** For $0 \le a < b$, $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$.
**Step:** With $\lambda = 1.2$, the exponents are $\lambda a = 1.2 \cdot 0.5 = 0.6$ and $\lambda b = 1.2 \cdot 2.5 = 3$.
**Step:** So $P = e^{-0.6} - e^{-3}$.
**Step:** $e^{-0.6} \approx 0.5488$ and $e^{-3} \approx 0.0498$, so $P \approx 0.4990$.
**Step:** Check: the mean wait is about $0.83$, which lies inside the interval, and the interval stops at three means, so about half is plausible.

---

:: id=exponential-probabilities-21 kp=exponential-probabilities d=4 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}(0.05)$, find $P(10 < X < 60)$. Round the answer to $4$ decimal places.

**Answer:** 0.5567
**Tolerance:** 0.0001

**Solution:**
**Step:** The interval rule is $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$, and $<$ or $\le$ makes no difference for a continuous variable.
**Step:** With $\lambda = 0.05$: $\lambda a = 0.05 \cdot 10 = 0.5$ and $\lambda b = 0.05 \cdot 60 = 3$.
**Step:** So $P = e^{-0.5} - e^{-3}$.
**Step:** $e^{-0.5} \approx 0.6065$ and $e^{-3} \approx 0.0498$, so $P \approx 0.5567$.
**Step:** Check: the mean wait is $20$, and the interval runs from half a mean to three means, so more than half of the probability is reasonable.

---

:: id=exponential-probabilities-22 kp=exponential-probabilities d=4 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}(0.02)$, find $P(X > 80)$. Round the answer to $4$ decimal places.

**Answer:** 0.2019
**Tolerance:** 0.0001

**Solution:**
**Step:** The upper tail is $P(X > a) = e^{-\lambda a}$, from $\int_a^\infty \lambda e^{-\lambda x}\,dx$.
**Step:** A small rate and a big boundary: $\lambda a = 0.02 \cdot 80 = 1.6$.
**Step:** So $P = e^{-1.6}$, and $e^{-1.6} \approx 0.2019$.
**Step:** Check: the mean wait is $50$, so $80$ is $1.6$ means out, and about a fifth of the probability lies beyond it. $0.2019$ fits.

---

:: id=exponential-probabilities-23 kp=exponential-probabilities d=5 section=exponential-probabilities-sec3
? Given $X \sim \text{Exp}(0.35)$, find $P(3.2 < X < 7.9)$. Round the answer to $4$ decimal places.

**Answer:** 0.2633
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ and $0 \le a < b$, the interval probability is the integral of the density: $\int_a^b \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_a^b = e^{-\lambda a} - e^{-\lambda b}$.
**Step:** Compute the two exponents separately: $\lambda a = 0.35 \cdot 3.2 = 1.12$ and $\lambda b = 0.35 \cdot 7.9 = 2.765$.
**Step:** So $P = e^{-1.12} - e^{-2.765}$.
**Step:** Evaluate each term: $e^{-1.12} \approx 0.3263$ and $e^{-2.765} \approx 0.0630$.
**Step:** Subtract: $0.3263 - 0.0630 = 0.2633$.
**Step:** Check: the mean wait is about $2.86$, so the interval starts a little above the mean and ends at about $2.8$ means. Under a third of the probability lies there, and $0.2633$ fits.

---

:: id=exponential-probabilities-24 kp=exponential-probabilities d=5 section=exponential-probabilities-sec2
? Given $X \sim \text{Exp}(0.15)$, find $P(X \ge 6.4)$. Round the answer to $4$ decimal places.

**Answer:** 0.3829
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the density is $\lambda e^{-\lambda x}$ on $x \ge 0$, and the upper tail is $P(X \ge a) = \int_a^\infty \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_a^\infty = e^{-\lambda a}$.
**Step:** The exponent is $\lambda a = 0.15 \cdot 6.4 = 0.96$.
**Step:** So $P(X \ge 6.4) = e^{-0.96}$.
**Step:** $e^{-0.96} \approx 0.3829$.
**Step:** Check: the mean wait is $\tfrac{1}{0.15} \approx 6.67$, and $6.4$ is just below it. About $37\%$ of an exponential lies above its mean, and slightly more lies above a point slightly below it, so $0.3829$ fits.

:: id=exponential-memoryless-01 kp=exponential-memoryless d=1 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}\left(\dfrac12\right)$, find $P(X > 3 \mid X > 1)$. Round the answer to $4$ decimal places.

**Answer:** 0.3679
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property says that for $X \sim \text{Exp}(\lambda)$,
$$P(X > s + t \mid X > s) = e^{-\lambda t},$$
where $s$ is the time in the condition and $t = (s + t) - s$ is the extra time.
**Step:** The condition $X > 1$ gives $s = 1$, and the event $X > 3$ gives $s + t = 3$. So $t = 3 - 1 = 2$.
**Step:** With $\lambda = \tfrac12$: $\lambda t = 1$, so $P = e^{-1} \approx 0.3679$. Check: this equals $P(X > 2)$ for a fresh wait, and the time already spent drops out.

---

:: id=exponential-memoryless-02 kp=exponential-memoryless d=1 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(2)$, find $P(X > 2.5 \mid X > 1)$. Round the answer to $4$ decimal places.

**Answer:** 0.0498
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$, so only the difference between the two times matters.
**Step:** Here $s = 1$ and $s + t = 2.5$, so $t = 1.5$.
**Step:** Then $\lambda t = 2 \cdot 1.5 = 3$, and $P = e^{-3} \approx 0.0498$. Check: a further wait of $1.5$ is three times the mean wait of $0.5$, which is rare.

---

:: id=exponential-memoryless-03 kp=exponential-memoryless d=1 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}\left(\dfrac14\right)$, find $P(X > 8 \mid X > 2)$. Round the answer to $4$ decimal places.

**Answer:** 0.2231
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property gives $P(X > s + t \mid X > s) = e^{-\lambda t}$, where $t$ is the extra time beyond the condition.
**Step:** The condition gives $s = 2$ and the event gives $s + t = 8$, so $t = 6$ and $\lambda t = \tfrac14 \cdot 6 = 1.5$.
**Step:** So $P = e^{-1.5} \approx 0.2231$. Check: the answer equals $P(X > 6)$ for a fresh wait, a wait $1.5$ means long.

---

:: id=exponential-memoryless-04 kp=exponential-memoryless d=2 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(3)$, find $P(X > 1.5 \mid X > 0.7)$. Round the answer to $4$ decimal places.

**Answer:** 0.0907
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall $P(X > s + t \mid X > s) = e^{-\lambda t}$ for $X \sim \text{Exp}(\lambda)$, with $t = (s + t) - s$.
**Step:** The condition is $X > 0.7$, so $s = 0.7$. The event is $X > 1.5$, so $s + t = 1.5$ and $t = 1.5 - 0.7 = 0.8$.
**Step:** The exponent is $\lambda t = 3 \cdot 0.8 = 2.4$, so $P = e^{-2.4} \approx 0.0907$. Check: a fresh wait above $0.8$ is $2.4$ means long, which is rare.

---

:: id=exponential-memoryless-05 kp=exponential-memoryless d=2 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(0.2)$, find $P(X > 6 \mid X > 3)$. Round the answer to $4$ decimal places.

**Answer:** 0.5488
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property: $P(X > s + t \mid X > s) = e^{-\lambda t}$ for $X \sim \text{Exp}(\lambda)$.
**Step:** The condition gives $s = 3$ and the event gives $s + t = 6$, so $t = 3$.
**Step:** The exponent is $\lambda t = 0.2 \cdot 3 = 0.6$, so $P = e^{-0.6} \approx 0.5488$. Check: the mean wait is $5$, so $3$ more is below the mean and over half is right.

---

:: id=exponential-memoryless-06 kp=exponential-memoryless d=2 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(1.5)$, find $P(X > 3.2 \mid X > 2)$. Round the answer to $4$ decimal places.

**Answer:** 0.1653
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$, so find $t$ first.
**Step:** The condition gives $s = 2$ and the event gives $s + t = 3.2$, so $t = 3.2 - 2 = 1.2$.
**Step:** The exponent is $\lambda t = 1.5 \cdot 1.2 = 1.8$, so $P = e^{-1.8} \approx 0.1653$. Check: the mean wait is $\tfrac23$, so $1.2$ more is nearly two means, and about a sixth is right.

---

:: id=exponential-memoryless-07 kp=exponential-memoryless d=1 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(4)$, find $P(X \le 1.5 \mid X > 1)$. Round the answer to $4$ decimal places.

**Answer:** 0.8647
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property has a complement form: for $X \sim \text{Exp}(\lambda)$,
$$P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}.$$
**Step:** The condition gives $s = 1$ and the event gives $s + t = 1.5$, so $t = 0.5$ and $\lambda t = 4 \cdot 0.5 = 2$.
**Step:** So $P = 1 - e^{-2} \approx 1 - 0.1353 = 0.8647$. Check: the mean wait is $0.25$, so an extra $0.5$ is two means and the chance of finishing within it is high.

---

:: id=exponential-memoryless-08 kp=exponential-memoryless d=2 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(2)$, find $P\left(X \le \dfrac12 \,\Big|\, X > \dfrac15\right)$. Round the answer to $4$ decimal places.

**Answer:** 0.4512
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$ with $t = (s + t) - s$.
**Step:** The condition gives $s = \tfrac15$ and the event gives $s + t = \tfrac12$, so $t = \tfrac12 - \tfrac15 = \tfrac{3}{10} = 0.3$.
**Step:** The exponent is $\lambda t = 2 \cdot 0.3 = 0.6$, so $P = 1 - e^{-0.6} \approx 1 - 0.5488 = 0.4512$. Check: the mean wait is $0.5$, so $0.3$ extra is a bit over half a mean and under half is right.

---

:: id=exponential-memoryless-09 kp=exponential-memoryless d=2 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(0.1)$, find $P(X \le 15 \mid X > 10)$. Round the answer to $4$ decimal places.

**Answer:** 0.3935
**Tolerance:** 0.0001

**Solution:**
**Step:** The complement form of the memoryless property is $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$.
**Step:** The condition gives $s = 10$ and the event gives $s + t = 15$, so $t = 5$. The $10$ already spent drops out.
**Step:** The exponent is $\lambda t = 0.1 \cdot 5 = 0.5$, so $P = 1 - e^{-0.5} \approx 1 - 0.6065 = 0.3935$. Check: the mean wait is $10$, so $5$ extra is half a mean, and a bit under half is right.

---

:: id=exponential-memoryless-10 kp=exponential-memoryless d=2 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(5)$, find $P(X \le 0.5 \mid X > 0.2)$. Round the answer to $4$ decimal places.

**Answer:** 0.7769
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$.
**Step:** The condition gives $s = 0.2$ and the event gives $s + t = 0.5$, so $t = 0.3$.
**Step:** The exponent is $\lambda t = 5 \cdot 0.3 = 1.5$, so $P = 1 - e^{-1.5} \approx 1 - 0.2231 = 0.7769$. Check: the mean wait is $0.2$, so $0.3$ extra is one and a half means and a probability over $0.5$ is right.

---

:: id=exponential-memoryless-11 kp=exponential-memoryless d=3 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(0.3)$, find $P(X > 11 \mid X > 4)$. Round the answer to $4$ decimal places.

**Answer:** 0.1225
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$. The reason is that $\dfrac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t}$, so $s$ cancels.
**Step:** The condition gives $s = 4$ and the event gives $s + t = 11$, so $t = 7$.
**Step:** The exponent is $\lambda t = 0.3 \cdot 7 = 2.1$, so $P = e^{-2.1} \approx 0.1225$.
**Step:** Check: the mean wait is about $3.33$, so $7$ extra is about two means, and a bit over a tenth is right.

---

:: id=exponential-memoryless-12 kp=exponential-memoryless d=3 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}\left(\dfrac23\right)$, find $P(X > 6.9 \mid X > 3)$. Round the answer to $4$ decimal places.

**Answer:** 0.0743
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property gives $P(X > s + t \mid X > s) = e^{-\lambda t}$ with $t = (s + t) - s$.
**Step:** The condition gives $s = 3$ and the event gives $s + t = 6.9$, so $t = 3.9$.
**Step:** The rate is a fraction, $\lambda = \tfrac23$, so $\lambda t = \tfrac23 \cdot 3.9 = 2.6$ and $P = e^{-2.6}$.
**Step:** $e^{-2.6} \approx 0.0743$. Check: the mean wait is $1.5$, so $3.9$ extra is $2.6$ means, and a probability under $10\%$ is right.

---

:: id=exponential-memoryless-13 kp=exponential-memoryless d=3 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}\left(\dfrac18\right)$, find $P(X \le 14 \mid X > 6)$. Round the answer to $4$ decimal places.

**Answer:** 0.6321
**Tolerance:** 0.0001

**Solution:**
**Step:** The complement form is $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$, where the time already spent, $s$, does not matter.
**Step:** The condition gives $s = 6$ and the event gives $s + t = 14$, so $t = 8$.
**Step:** The exponent is $\lambda t = \tfrac18 \cdot 8 = 1$, so $P = 1 - e^{-1}$.
**Step:** $e^{-1} \approx 0.3679$, so $P \approx 0.6321$. Check: $t = 8$ is exactly the mean wait, and about $63\%$ of an exponential lies below its mean.

---

:: id=exponential-memoryless-14 kp=exponential-memoryless d=3 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(7)$, find $P\left(X \le \dfrac12 \,\Big|\, X > \dfrac17\right)$. Round the answer to $4$ decimal places.

**Answer:** 0.9179
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$ with $t = (s + t) - s$.
**Step:** The condition gives $s = \tfrac17$ and the event gives $s + t = \tfrac12$, so $t = \tfrac12 - \tfrac17 = \tfrac{7 - 2}{14} = \tfrac{5}{14}$.
**Step:** The exponent is $\lambda t = 7 \cdot \tfrac{5}{14} = 2.5$, so $P = 1 - e^{-2.5}$.
**Step:** $e^{-2.5} \approx 0.0821$, so $P \approx 0.9179$. Check: the mean wait is $\tfrac17$, so the extra $\tfrac{5}{14}$ is two and a half means and a probability near $1$ is right.

---

:: id=exponential-memoryless-15 kp=exponential-memoryless d=3 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(0.04)$, find $P(X > 50 \mid X > 20)$. Round the answer to $4$ decimal places.

**Answer:** 0.3012
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property gives $P(X > s + t \mid X > s) = e^{-\lambda t}$ for $X \sim \text{Exp}(\lambda)$.
**Step:** The condition gives $s = 20$ and the event gives $s + t = 50$, so $t = 30$.
**Step:** The exponent is $\lambda t = 0.04 \cdot 30 = 1.2$, so $P = e^{-1.2}$.
**Step:** $e^{-1.2} \approx 0.3012$. Check: the mean wait is $25$, so $30$ extra is a bit over one mean, and a bit under $37\%$ is right.

---

:: id=exponential-memoryless-16 kp=exponential-memoryless d=3 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(0.02)$, find $P(X \le 70 \mid X > 30)$. Round the answer to $4$ decimal places.

**Answer:** 0.5507
**Tolerance:** 0.0001

**Solution:**
**Step:** The complement form of the memoryless property is $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$.
**Step:** The condition gives $s = 30$ and the event gives $s + t = 70$, so $t = 40$.
**Step:** The exponent is $\lambda t = 0.02 \cdot 40 = 0.8$, so $P = 1 - e^{-0.8}$.
**Step:** $e^{-0.8} \approx 0.4493$, so $P \approx 0.5507$. Check: the mean wait is $50$, so $40$ extra is a bit under one mean, and a bit over half is right.

---

:: id=exponential-memoryless-17 kp=exponential-memoryless d=4 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(5)$, find $P(X > 100.4 \mid X > 100)$. Round the answer to $4$ decimal places.

**Answer:** 0.1353
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$. The conditional probability is
$$\frac{P(X > s + t)}{P(X > s)} = \frac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t},$$
so $s$ cancels however large it is.
**Step:** The condition gives $s = 100$ and the event gives $s + t = 100.4$, so $t = 0.4$. The size of $s$ is a distraction.
**Step:** The exponent is $\lambda t = 5 \cdot 0.4 = 2$, so $P = e^{-2} \approx 0.1353$.
**Step:** Check: computing $e^{-5 \cdot 100.4}$ and $e^{-5 \cdot 100}$ separately would give two numbers too small for a calculator, but their ratio is simply $e^{-2}$.

---

:: id=exponential-memoryless-18 kp=exponential-memoryless d=4 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(0.6)$, find $P(X \le 13.5 \mid X > 12)$. Round the answer to $4$ decimal places.

**Answer:** 0.5934
**Tolerance:** 0.0001

**Solution:**
**Step:** The complement form is $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$, because given $X > s$ the remaining wait has the same distribution as a fresh $X$.
**Step:** The condition gives $s = 12$ and the event gives $s + t = 13.5$, so $t = 1.5$.
**Step:** The exponent is $\lambda t = 0.6 \cdot 1.5 = 0.9$, so $P = 1 - e^{-0.9}$.
**Step:** $e^{-0.9} \approx 0.4066$, so $P \approx 0.5934$.
**Step:** Check: the mean wait is about $1.67$, so $1.5$ extra is just under one mean, and a bit under two thirds is right.

---

:: id=exponential-memoryless-19 kp=exponential-memoryless d=4 section=exponential-memoryless-sec1
? Given $X \sim \text{Exp}(1.25)$, find $P(X > 2.8 \mid X > 0.8)$. Round the answer to $4$ decimal places.

**Answer:** 0.0821
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$ with $t = (s + t) - s$.
**Step:** The condition gives $s = 0.8$ and the event gives $s + t = 2.8$, so $t = 2$.
**Step:** The exponent is $\lambda t = 1.25 \cdot 2 = 2.5$, so $P = e^{-2.5}$.
**Step:** $e^{-2.5} \approx 0.0821$.
**Step:** Check: the mean wait is $0.8$, so the extra $2$ is two and a half means, and a probability under a tenth is right. Using $\lambda \cdot 2.8$ by mistake would give $e^{-3.5} \approx 0.0302$.

---

:: id=exponential-memoryless-20 kp=exponential-memoryless d=4 section=exponential-memoryless-sec2
? Given $X \sim \text{Exp}(0.35)$, find $P(X \le 9.8 \mid X > 4.2)$. Round the answer to $4$ decimal places.

**Answer:** 0.8591
**Tolerance:** 0.0001

**Solution:**
**Step:** The complement form of the memoryless property is $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$.
**Step:** The condition gives $s = 4.2$ and the event gives $s + t = 9.8$, so $t = 9.8 - 4.2 = 5.6$.
**Step:** The exponent is $\lambda t = 0.35 \cdot 5.6 = 1.96$, so $P = 1 - e^{-1.96}$.
**Step:** $e^{-1.96} \approx 0.1409$, so $P \approx 0.8591$.
**Step:** Check: the mean wait is about $2.86$, so $5.6$ extra is nearly two means, and a probability near $0.86$ is right.

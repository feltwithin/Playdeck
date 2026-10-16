:: id=percentage-points-01 kp=percentage-points d=1 section=percentage-points-sec1
? Estimate $z$ such that $P(Z \le z) = 0.7720$, using interval bisection and the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.6$ | 0.7357 | 0.7389 | 0.7422 |
| $0.7$ | 0.7673 | 0.7704 | 0.7734 |
| $0.8$ | 0.7967 | 0.7995 | 0.8023 |

**Answer:** 0.745
**Tolerance:** 0.0005

**Solution:**
**Step:** $P(Z \le z) = \Phi(z)$, so we need the $z$ with $\Phi(z) = 0.7720$. When the table does not list $p$ exactly, we bracket it between two neighbouring entries and take the midpoint of their $z$-values (interval bisection).
**Step:** Scan for the entries on either side of $0.7720$. They are $0.7704$ and $0.7734$, so $0.7704 < 0.7720 < 0.7734$. Row $0.7$ with column $0.04$ is $z = 0.74$, and column $0.05$ is $z = 0.75$.
**Step:** Bisect: $z \approx \dfrac{0.74 + 0.75}{2} = 0.745$. Check: $p > 0.5$, so $z$ must be positive.

---

:: id=percentage-points-02 kp=percentage-points d=1 section=percentage-points-sec1
? Estimate $z$ such that $P(Z \le z) = 0.9350$, using interval bisection and the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 1.515
**Tolerance:** 0.0005

**Solution:**
**Step:** We need $\Phi(z) = 0.9350$. To find a $z$ for a probability the table does not list, bracket it between two entries and average their $z$-values.
**Step:** The neighbours are $0.9345 = \Phi(1.51)$ and $0.9357 = \Phi(1.52)$, because $0.9345 < 0.9350 < 0.9357$.
**Step:** Bisect: $z \approx \dfrac{1.51 + 1.52}{2} = 1.515$. Check: $0.935$ is well above one half, so a $z$ above $1$ makes sense.

---

:: id=percentage-points-03 kp=percentage-points d=2 section=percentage-points-sec1
? Estimate $z$ such that $P(Z \le z) = 0.9600$, using interval bisection and the table below.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $1.6$ | 0.9505 | 0.9515 | 0.9525 |
| $1.7$ | 0.9599 | 0.9608 | 0.9616 |
| $1.8$ | 0.9678 | 0.9686 | 0.9693 |

**Answer:** 1.755
**Tolerance:** 0.0005

**Solution:**
**Step:** The goal is $\Phi(z) = 0.9600$. $\Phi$ only increases, so the $z$ we want lies between the $z$-values of the two table entries that surround $0.9600$.
**Step:** Those entries are $0.9599$ and $0.9608$. Row $1.7$ with column $0.05$ is $z = 1.75$, and column $0.06$ is $z = 1.76$. So $\Phi(1.75) < 0.9600 < \Phi(1.76)$.
**Step:** The probability $0.9600$ is only $0.0001$ above $0.9599$ but $0.0008$ below $0.9608$, so the true $z$ is closer to $1.75$. The bisection rule still asks for the midpoint: $z \approx \dfrac{1.75 + 1.76}{2} = 1.755$.

---

:: id=percentage-points-04 kp=percentage-points d=2 section=percentage-points-sec1
? Estimate $z$ such that $P(Z \le z) = 0.0750$, using interval bisection and the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-1.4$ | 0.0764 | 0.0749 | 0.0735 |
| $-1.3$ | 0.0918 | 0.0901 | 0.0885 |
| $-1.2$ | 0.1093 | 0.1075 | 0.1056 |

**Answer:** -1.435
**Tolerance:** 0.0005

**Solution:**
**Step:** We need $\Phi(z) = 0.0750$. Since $0.0750 < 0.5$, $z$ is negative. Bisection: bracket $0.0750$ between two entries and average their $z$-values.
**Step:** The neighbours are $0.0749 = \Phi(-1.44)$ and $0.0764 = \Phi(-1.43)$. In the negative half of the table the column label counts away from zero, so column $0.04$ means $z = -1.44$ and column $0.03$ means $z = -1.43$.
**Step:** Since $0.0749 < 0.0750 < 0.0764$, we have $-1.44 < z < -1.43$, and the midpoint is $z \approx \dfrac{-1.44 + (-1.43)}{2} = -1.435$.

---

:: id=percentage-points-05 kp=percentage-points d=2 section=percentage-points-sec1
? Estimate $z$ such that $P(Z \le z) = 0.2250$, using interval bisection and the table below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.8$ | 0.2005 | 0.1977 | 0.1949 |
| $-0.7$ | 0.2296 | 0.2266 | 0.2236 |
| $-0.6$ | 0.2611 | 0.2578 | 0.2546 |

**Answer:** -0.755
**Tolerance:** 0.0005

**Solution:**
**Step:** We need $\Phi(z) = 0.2250$, and $0.2250 < 0.5$ so $z$ is negative. We bracket the probability between two table entries and average their $z$-values.
**Step:** The entries on either side are $0.2236$ and $0.2266$, so $0.2236 < 0.2250 < 0.2266$. Row $-0.7$ with column $0.06$ is $z = -0.76$, and column $0.05$ is $z = -0.75$.
**Step:** Bisect: $z \approx \dfrac{-0.76 + (-0.75)}{2} = -0.755$. Check: it lies between $-0.8$ and $-0.7$, where the table rows have values around $0.2$.

---

:: id=percentage-points-06 kp=percentage-points d=3 section=percentage-points-sec1
? On a standardised exam, scores are converted to $z$-values that follow a standard normal distribution. The lowest $12\%$ of scores fall below a cut-off $z$. Estimate $z$, using interval bisection and the table below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-1.2$ | 0.1038 | 0.1020 | 0.1003 |
| $-1.1$ | 0.1230 | 0.1210 | 0.1190 |
| $-1.0$ | 0.1446 | 0.1423 | 0.1401 |

**Answer:** -1.175
**Tolerance:** 0.0005

**Solution:**
**Step:** "The lowest $12\%$ fall below $z$" means the area to the left of $z$ is $0.12$, so $P(Z \le z) = \Phi(z) = 0.1200$. A left-hand area below $0.5$ tells us $z$ is negative.
**Step:** Scan the table for entries around $0.1200$: they are $0.1190$ and $0.1210$, so $0.1190 < 0.1200 < 0.1210$.
**Step:** Row $-1.1$ with column $0.08$ gives $z = -1.18$, and column $0.07$ gives $z = -1.17$. So $\Phi(-1.18) < 0.12 < \Phi(-1.17)$.
**Step:** Bisect: $z \approx \dfrac{-1.18 + (-1.17)}{2} = -1.175$. Check: the lowest $12\%$ should start a little more than one standard deviation below the mean, and $-1.175$ does.

---

:: id=percentage-points-07 kp=percentage-points d=1 section=percentage-points-sec2
? The table below gives $\Phi^{-1}(p)$ for several values of $p$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z \le z) = 0.975$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 1.96
**Tolerance:** 0.00005

**Solution:**
**Step:** The inverse of $\Phi$ turns a probability into a $z$: $\Phi(z) = p$ means $z = \Phi^{-1}(p)$. The percentage-points table lists $\Phi^{-1}(p)$ for common values of $p$.
**Step:** $P(Z \le z) = 0.975$ is the same as $\Phi(z) = 0.975$, so $z = \Phi^{-1}(0.975)$.
**Step:** The column headed $0.975$ shows $\Phi^{-1}(0.975) = 1.9600$. So $z = 1.96$.

---

:: id=percentage-points-08 kp=percentage-points d=1 section=percentage-points-sec2
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z \le z) = 0.900$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 1.2816
**Tolerance:** 0.00005

**Solution:**
**Step:** The value $z$ with left-hand area $p$ is $z = \Phi^{-1}(p)$, and the table lists these values.
**Step:** $P(Z \le z) = 0.900$ says $\Phi(z) = 0.900$, so $z = \Phi^{-1}(0.900)$.
**Step:** The column for $p = 0.900$ gives $1.2816$. Check: $0.9$ is above $0.5$, so $z$ is positive.

---

:: id=percentage-points-09 kp=percentage-points d=2 section=percentage-points-sec2
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z < z) = 0.995$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 2.5758
**Tolerance:** 0.00005

**Solution:**
**Step:** For a continuous variable, $P(Z < z) = P(Z \le z) = \Phi(z)$, so the strict inequality changes nothing. We need $\Phi(z) = 0.995$, that is $z = \Phi^{-1}(0.995)$.
**Step:** Find the column headed $0.995$ in the table. Its second row reads $2.5758$.
**Step:** So $z = 2.5758$. Check: only $0.5\%$ of the area lies to the right, so $z$ must be far into the right tail, well above $2$.

---

:: id=percentage-points-10 kp=percentage-points d=2 section=percentage-points-sec2
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z \le z) = 0.65$.

| $p$ | 0.55 | 0.60 | 0.65 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.1257 | 0.2533 | 0.3853 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 |

**Answer:** 0.3853
**Tolerance:** 0.00005

**Solution:**
**Step:** The ask is $\Phi(z) = 0.65$, and the answer to "which $z$ has left-hand area $p$?" is $\Phi^{-1}(p)$. So $z = \Phi^{-1}(0.65)$.
**Step:** In the table, the column headed $0.65$ has second-row entry $0.3853$.
**Step:** So $z = 0.3853$. Check: $0.65$ lies between $0.5$ and $0.7$, so $z$ should be between $0$ and $0.5244$. It is.

---

:: id=percentage-points-11 kp=percentage-points d=2 section=percentage-points-sec2
? In a standardised test, $99.9\%$ of the $z$-values lie below a certain cut-off $z$. Use the table below, which gives $\Phi^{-1}(p)$ for the standard normal distribution, to find $z$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 3.0902
**Tolerance:** 0.00005

**Solution:**
**Step:** "$99.9\%$ of the values lie below $z$" means the area to the left of $z$ is $0.999$, so $P(Z \le z) = \Phi(z) = 0.999$ and $z = \Phi^{-1}(0.999)$.
**Step:** Percent becomes a probability by dividing by $100$: $99.9\% = 0.999$. That is the column we need.
**Step:** The column headed $0.999$ gives $\Phi^{-1}(0.999) = 3.0902$. Check: leaving only $0.1\%$ in the right tail needs a cut-off past $3$ standard deviations.

---

:: id=percentage-points-12 kp=percentage-points d=2 section=percentage-points-sec2
? The $85\%$ point of the standard normal distribution is the value $z$ with $P(Z \le z) = 0.85$. Find it, using the table below.

| $p$ | 0.55 | 0.60 | 0.65 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.1257 | 0.2533 | 0.3853 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 |

**Answer:** 1.0364
**Tolerance:** 0.00005

**Solution:**
**Step:** The $85\%$ point is the $z$ with left-hand area $0.85$, so $\Phi(z) = 0.85$ and $z = \Phi^{-1}(0.85)$.
**Step:** The table lists $\Phi^{-1}(p)$ by $p$. The column headed $0.85$ shows $1.0364$.
**Step:** So $z = 1.0364$. Check: $0.85$ sits between $0.80$ ($z = 0.8416$) and $0.90$ ($z = 1.2816$), and $1.0364$ does too.

---

:: id=percentage-points-13 kp=percentage-points d=2 section=percentage-points-sec3
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z \le z) = 0.01$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** -2.3263
**Tolerance:** 0.00005

**Solution:**
**Step:** The table lists only $p \ge 0.5$, but here $p = 0.01$ is small, so $z$ is negative. We use symmetry: $\Phi(-a) = 1 - \Phi(a)$, so $z = -\Phi^{-1}(1 - p)$.
**Step:** The mirror image of $z$ has left-hand area $1 - 0.01 = 0.99$, so $-z = \Phi^{-1}(0.99) = 2.3263$.
**Step:** Flip the sign: $z = -2.3263$.

---

:: id=percentage-points-14 kp=percentage-points d=3 section=percentage-points-sec3
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z \le z) = 0.0005$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** -3.2905
**Tolerance:** 0.00005

**Solution:**
**Step:** The table starts at $p = 0.900$ and only goes up, but $p = 0.0005$ is tiny, so $z$ is a large negative number. The mirror rule is $\Phi(-a) = 1 - \Phi(a)$.
**Step:** The area to the right of $z$ is $1 - 0.0005 = 0.9995$, so the mirror point $-z$ has left-hand area $0.9995$. That gives $-z = \Phi^{-1}(0.9995)$.
**Step:** The last column of the table reads $\Phi^{-1}(0.9995) = 3.2905$, so $-z = 3.2905$.
**Step:** Flip the sign: $z = -3.2905$. Check: only $0.05\%$ of the area lies to the left, so $z$ is far out in the left tail.

---

:: id=percentage-points-15 kp=percentage-points d=3 section=percentage-points-sec3
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z > z) = 0.025$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 1.96
**Tolerance:** 0.00005

**Solution:**
**Step:** The table is built from left-hand areas: $\Phi(z) = P(Z \le z)$. An upper tail $P(Z > z) = q$ leaves $1 - q$ to the left, so $\Phi(z) = 1 - q$ and $z = \Phi^{-1}(1 - q)$.
**Step:** Here $q = 0.025$, so the left-hand area is $1 - 0.025 = 0.975$.
**Step:** The column headed $0.975$ gives $z = \Phi^{-1}(0.975) = 1.9600$.
**Step:** Check: $z$ is positive, as it should be for an upper tail smaller than half.

---

:: id=percentage-points-16 kp=percentage-points d=3 section=percentage-points-sec3
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z > z) = 0.60$.

| $p$ | 0.55 | 0.60 | 0.65 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.1257 | 0.2533 | 0.3853 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 |

**Answer:** -0.2533
**Tolerance:** 0.00005

**Solution:**
**Step:** Two facts are needed. An upper tail $P(Z > z) = q$ means $\Phi(z) = 1 - q$. And for a left-hand area below $0.5$, symmetry gives $\Phi(-a) = 1 - \Phi(a)$, so the $z$ is negative.
**Step:** Here $q = 0.60$, so $\Phi(z) = 1 - 0.60 = 0.40$. That is below $0.5$, so $z$ is negative.
**Step:** The mirror point $-z$ has left-hand area $1 - 0.40 = 0.60$, and the table gives $\Phi^{-1}(0.60) = 0.2533$.
**Step:** Flip the sign: $z = -0.2533$. Check: more than half the area lies to the right of $z$, so $z$ must be left of the mean $0$.

---

:: id=percentage-points-17 kp=percentage-points d=4 section=percentage-points-sec3
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z \ge z) = 0.995$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** -2.5758
**Tolerance:** 0.00005

**Solution:**
**Step:** For a continuous variable $P(Z \ge z) = P(Z > z)$, and the table works with left-hand areas. So the area to the left of $z$ is $1 - 0.995 = 0.005$ and $\Phi(z) = 0.005$.
**Step:** The probability $0.005$ is below $0.5$, so $z$ is negative. By symmetry the mirror point $-z$ has left-hand area $1 - 0.005 = 0.995$.
**Step:** The table gives $\Phi^{-1}(0.995) = 2.5758$, so $-z = 2.5758$.
**Step:** Flip the sign: $z = -2.5758$.
**Step:** Check: $99.5\%$ of the area lies to the right of $z$, so $z$ sits far out in the left tail, as $-2.58$ does.

---

:: id=percentage-points-18 kp=percentage-points d=3 section=percentage-points-sec3
? The table below gives $\Phi^{-1}(p)$, where $p = \Phi(z)$ is the cumulative distribution function of the standard normal distribution. Find $z$ such that $P(Z < z) = 0.25$.

| $p$ | 0.55 | 0.60 | 0.65 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.1257 | 0.2533 | 0.3853 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 |

**Answer:** -0.6745
**Tolerance:** 0.00005

**Solution:**
**Step:** We need $\Phi(z) = 0.25$. This is below $0.5$, and the table lists only $p \ge 0.55$, so we use the mirror rule $\Phi(-a) = 1 - \Phi(a)$ and expect a negative $z$.
**Step:** The mirror point $-z$ has left-hand area $1 - 0.25 = 0.75$, so $-z = \Phi^{-1}(0.75)$.
**Step:** The table gives $\Phi^{-1}(0.75) = 0.6745$.
**Step:** Flip the sign: $z = -0.6745$. Check: the lower quarter and the upper quarter are mirror images, so the two cut-offs are $\pm 0.6745$.

---

:: id=percentage-points-19 kp=percentage-points d=3 section=percentage-points-sec3
? Standardised blood-pressure readings follow a standard normal distribution. A clinic flags the lowest $10\%$ of readings. Using the table below, find the $z$-value $z$ that marks the flag.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** -1.2816
**Tolerance:** 0.00005

**Solution:**
**Step:** The lowest $10\%$ of readings are those below $z$, so $P(Z \le z) = \Phi(z) = 0.10$. Since $0.10 < 0.5$, the cut-off is negative, and the table (which starts at $0.900$) must be used through symmetry.
**Step:** The mirror point $-z$ has left-hand area $1 - 0.10 = 0.90$, so $-z = \Phi^{-1}(0.90) = 1.2816$.
**Step:** Flip the sign: $z = -1.2816$.
**Step:** Check: the flagged tail is the mirror image of the top $10\%$, whose cut-off is $+1.2816$. Our answer is exactly the negative of it.

---

:: id=percentage-points-20 kp=percentage-points d=4 section=percentage-points-sec3
? Estimate $z$ such that $P(Z > z) = 0.30$, using interval bisection and the table of $\Phi(z)$ below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.4$ | 0.6591 | 0.6628 | 0.6664 |
| $0.5$ | 0.6950 | 0.6985 | 0.7019 |
| $0.6$ | 0.7291 | 0.7324 | 0.7357 |

**Answer:** 0.525
**Tolerance:** 0.0005

**Solution:**
**Step:** The table gives left-hand areas, and $P(Z > z) = 0.30$ is a right-hand area. The left-hand area is $1 - 0.30 = 0.70$, so we need $\Phi(z) = 0.7000$.
**Step:** The table does not list $0.7000$, so we bracket it: $0.6985 < 0.7000 < 0.7019$.
**Step:** Row $0.5$ with column $0.02$ is $z = 0.52$, and column $0.03$ is $z = 0.53$. So $0.52 < z < 0.53$.
**Step:** Bisect: $z \approx \dfrac{0.52 + 0.53}{2} = 0.525$.
**Step:** Check: an upper tail of $30\%$ (less than half) needs a positive $z$, and $0.525$ is positive.

---

:: id=percentage-points-21 kp=percentage-points d=4 section=percentage-points-sec3
? Estimate $z$ such that $P(Z > z) = 0.97$, using interval bisection and the table of $\Phi(z)$ below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.9$ | 0.0244 | 0.0239 | 0.0233 |
| $-1.8$ | 0.0307 | 0.0301 | 0.0294 |
| $-1.7$ | 0.0384 | 0.0375 | 0.0367 |

**Answer:** -1.885
**Tolerance:** 0.0005

**Solution:**
**Step:** An upper tail of $0.97$ leaves $1 - 0.97 = 0.03$ to the left of $z$, so $\Phi(z) = 0.0300$. This is far below $0.5$, so $z$ is a negative number in the left tail.
**Step:** Bracket $0.0300$ between table entries: $0.0294 < 0.0300 < 0.0301$.
**Step:** In this half of the table the column label counts away from zero. Row $-1.8$ with column $0.09$ is $z = -1.89$, and column $0.08$ is $z = -1.88$. So $-1.89 < z < -1.88$.
**Step:** Bisect: $z \approx \dfrac{-1.89 + (-1.88)}{2} = -1.885$.
**Step:** Check: $97\%$ of the area lies to the right of $z$, so $z$ is far left of zero. $-1.885$ is.

---

:: id=percentage-points-22 kp=percentage-points d=5 section=percentage-points-sec3
? Find the positive number $z$ such that $P(-z < Z < z) = 0.90$. Use the table below, which gives $\Phi^{-1}(p)$ for the standard normal distribution.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 1.6449
**Tolerance:** 0.00005

**Solution:**
**Step:** The interval $(-z, z)$ is symmetric about $0$, so the area outside it is split evenly between the two tails. The outside area is $1 - 0.90 = 0.10$, so each tail has $0.05$.
**Step:** The area to the left of $z$ is the middle $0.90$ plus the left tail $0.05$, which is $0.95$. So $\Phi(z) = 0.95$.
**Step:** Equivalently, $P(Z > z) = 0.05$ and $\Phi(z) = 1 - 0.05 = 0.95$.
**Step:** The table gives $z = \Phi^{-1}(0.95) = 1.6449$.
**Step:** Check: the middle $90\%$ of a standard normal stretches a bit past $\pm 1.6$, which is slightly less than the $\pm 1.96$ that captures $95\%$.

---

:: id=percentage-points-23 kp=percentage-points d=5 section=percentage-points-sec3
? Find the positive number $z$ such that $P(-z < Z < z) = 0.98$. Use the table below, which gives $\Phi^{-1}(p)$ for the standard normal distribution.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 2.3263
**Tolerance:** 0.00005

**Solution:**
**Step:** The interval $(-z, z)$ is symmetric about $0$. The area outside it is $1 - 0.98 = 0.02$, shared equally between the two tails, so each tail holds $0.01$.
**Step:** The area to the left of $z$ is therefore $0.98 + 0.01 = 0.99$, so $\Phi(z) = 0.99$.
**Step:** This is the same as saying the upper tail $P(Z > z)$ equals $0.01$, which leaves $0.99$ to the left.
**Step:** The table gives $z = \Phi^{-1}(0.99) = 2.3263$.
**Step:** Check: we expect a value between the $95\%$ cut-off $1.96$ and the $99\%$ cut-off $2.5758$. It is.

---

:: id=percentage-points-24 kp=percentage-points d=5 section=percentage-points-sec3
? Find the positive number $z$ such that $P(Z < -z) + P(Z > z) = 0.01$. Use the table below, which gives $\Phi^{-1}(p)$ for the standard normal distribution.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 2.5758
**Tolerance:** 0.00005

**Solution:**
**Step:** The two tails $Z < -z$ and $Z > z$ are mirror images, so they have equal area. By symmetry, $P(Z < -z) = P(Z > z)$.
**Step:** Their total is $0.01$, so each tail holds $0.01 / 2 = 0.005$. In particular $P(Z > z) = 0.005$.
**Step:** An upper tail of $0.005$ leaves $1 - 0.005 = 0.995$ to the left, so $\Phi(z) = 0.995$.
**Step:** The table gives $z = \Phi^{-1}(0.995) = 2.5758$.
**Step:** Check: the middle $99\%$ of a standard normal runs from $-2.5758$ to $2.5758$, which fits the table's familiar $99\%$ value.

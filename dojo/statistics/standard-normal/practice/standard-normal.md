:: id=standard-normal-01 kp=standard-normal d=1 section=standard-normal-sec1
? For $Z \sim N(0, 1)$, find $P(Z < 0.47)$, using the table below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.3$ | 0.6406 | 0.6443 | 0.6480 |
| $0.4$ | 0.6772 | 0.6808 | 0.6844 |
| $0.5$ | 0.7123 | 0.7157 | 0.7190 |

**Answer:** 0.6808
**Tolerance:** 0.00005

**Solution:**
**Step:** The table lists $\Phi(z) = P(Z \le z)$, the area to the left of $z$. Because $Z$ is continuous, $P(Z < 0.47) = P(Z \le 0.47) = \Phi(0.47)$.
**Step:** The first decimal of $0.47$ is $0.4$, so use the row $0.4$. The second decimal is $0.07$, so use the column $0.07$.
**Step:** The entry there is $0.6808$. Check: $0.47$ is right of the middle, so more than half the area lies to its left.

---

:: id=standard-normal-02 kp=standard-normal d=1 section=standard-normal-sec1
? For $Z \sim N(0, 1)$, find $P(Z \le 1.26)$, using the table below.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $1.1$ | 0.8749 | 0.8770 | 0.8790 |
| $1.2$ | 0.8944 | 0.8962 | 0.8980 |
| $1.3$ | 0.9115 | 0.9131 | 0.9147 |

**Answer:** 0.8962
**Tolerance:** 0.00005

**Solution:**
**Step:** The CDF is $\Phi(z) = P(Z \le z)$, the area to the left of $z$, so $P(Z \le 1.26) = \Phi(1.26)$ with no further work.
**Step:** Use the row $1.2$ and the column $0.06$ to find $\Phi(1.26)$.
**Step:** The entry is $0.8962$. Check: the value lies above $0.5$ and below $1$, as a probability to the right of the middle should.

---

:: id=standard-normal-03 kp=standard-normal d=1 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z > 0.58)$, using the table below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.4$ | 0.6808 | 0.6844 | 0.6879 |
| $0.5$ | 0.7157 | 0.7190 | 0.7224 |
| $0.6$ | 0.7486 | 0.7517 | 0.7549 |

**Answer:** 0.2810
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives the area to the left of $z$. The total area under the curve is $1$, so the area to the right of $a$ is $$P(Z > a) = 1 - \Phi(a).$$
**Step:** Here $a = 0.58$. Row $0.5$ and column $0.08$ give $\Phi(0.58) = 0.7190$.
**Step:** $P(Z > 0.58) = 1 - 0.7190 = 0.2810$. Check: $0.58$ is right of the middle, so less than half the area is to its right.

---

:: id=standard-normal-04 kp=standard-normal d=1 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z \ge 1.14)$, using the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.0$ | 0.8485 | 0.8508 | 0.8531 |
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |

**Answer:** 0.1271
**Tolerance:** 0.00005

**Solution:**
**Step:** A continuous variable has $P(Z = a) = 0$, so $P(Z \ge a)$ and $P(Z > a)$ are the same. The table gives left areas, so $$P(Z \ge a) = 1 - \Phi(a).$$
**Step:** Here $a = 1.14$. Row $1.1$ and column $0.04$ give $\Phi(1.14) = 0.8729$.
**Step:** $P(Z \ge 1.14) = 1 - 0.8729 = 0.1271$. Check: a small tail, since $1.14$ is far right of the middle.

---

:: id=standard-normal-05 kp=standard-normal d=1 section=standard-normal-sec1
? Find $\Phi(0.62)$, using the table below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.5$ | 0.6950 | 0.6985 | 0.7019 |
| $0.6$ | 0.7291 | 0.7324 | 0.7357 |
| $0.7$ | 0.7611 | 0.7642 | 0.7673 |

**Answer:** 0.7324
**Tolerance:** 0.00005

**Solution:**
**Step:** The symbol $\Phi(z)$ means $P(Z \le z)$ for $Z \sim N(0, 1)$, the area to the left of $z$. The table lists exactly these values.
**Step:** Split $0.62$ into its first decimal $0.6$ (the row) and its second decimal $0.02$ (the column).
**Step:** The entry in that row and column is $\Phi(0.62) = 0.7324$.

---

:: id=standard-normal-06 kp=standard-normal d=1 section=standard-normal-sec1
? For $Z \sim N(0, 1)$, find $P(Z = 0.5)$.

**Answer:** 0

**Solution:**
**Step:** For a continuous variable, a probability is the area under the density over an interval. The single value $z = 0.5$ is an interval of width $0$.
**Step:** An interval of width $0$ has area $0$, so $P(Z = 0.5) = 0$. No table is needed.
**Step:** This also explains why $P(Z < 0.5)$ and $P(Z \le 0.5)$ are equal: they differ only by $P(Z = 0.5) = 0$.

---

:: id=standard-normal-07 kp=standard-normal d=2 section=standard-normal-sec1
? For $Z \sim N(0, 1)$, find $P(Z < -0.82)$, using the table below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.9$ | 0.1814 | 0.1788 | 0.1762 |
| $-0.8$ | 0.2090 | 0.2061 | 0.2033 |
| $-0.7$ | 0.2389 | 0.2358 | 0.2327 |

**Answer:** 0.2061
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives $\Phi(z) = P(Z \le z)$, the area to the left of $z$. Since $Z$ is continuous, $P(Z < -0.82) = \Phi(-0.82)$.
**Step:** For a negative $z$ the row is still the first decimal and the column the second: $-0.82$ is in row $-0.8$, column $0.02$.
**Step:** The entry there is $0.2061$. Check: $-0.82$ is left of the middle, so less than half the area is to its left.

---

:: id=standard-normal-08 kp=standard-normal d=2 section=standard-normal-sec1
? For $Z \sim N(0, 1)$, find $P(Z \le -1.37)$, using the table below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-1.4$ | 0.0721 | 0.0708 | 0.0694 |
| $-1.3$ | 0.0869 | 0.0853 | 0.0838 |
| $-1.2$ | 0.1038 | 0.1020 | 0.1003 |

**Answer:** 0.0853
**Tolerance:** 0.00005

**Solution:**
**Step:** By definition $\Phi(z) = P(Z \le z)$, so $P(Z \le -1.37) = \Phi(-1.37)$ directly.
**Step:** Read $-1.37$ as row $-1.3$ and column $0.07$. Be careful not to use row $-1.4$, which is the next whole row down.
**Step:** The entry is $0.0853$. Check: $-1.37$ is far into the left tail, so the area to its left is small.

---

:: id=standard-normal-09 kp=standard-normal d=2 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z > -0.45)$, using the table below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.5$ | 0.2946 | 0.2912 | 0.2877 |
| $-0.4$ | 0.3300 | 0.3264 | 0.3228 |
| $-0.3$ | 0.3669 | 0.3632 | 0.3594 |

**Answer:** 0.6736
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives areas to the left, and the total area is $1$, so $$P(Z > a) = 1 - \Phi(a).$$ This holds for a negative $a$ too.
**Step:** Row $-0.4$ and column $0.05$ give $\Phi(-0.45) = 0.3264$.
**Step:** $P(Z > -0.45) = 1 - 0.3264 = 0.6736$. Check: $-0.45$ is left of the middle, so more than half the area is to its right.

---

:: id=standard-normal-10 kp=standard-normal d=2 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z \ge -1.08)$, using the table below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.1$ | 0.1210 | 0.1190 | 0.1170 |
| $-1.0$ | 0.1423 | 0.1401 | 0.1379 |
| $-0.9$ | 0.1660 | 0.1635 | 0.1611 |

**Answer:** 0.8599
**Tolerance:** 0.00005

**Solution:**
**Step:** For an upper tail, $P(Z \ge a) = 1 - \Phi(a)$, because the table gives the area to the left and the whole curve has area $1$.
**Step:** $-1.08$ has first decimal $-1.0$ and second decimal $0.08$, so $\Phi(-1.08) = 0.1401$ (row $-1.0$, column $0.08$).
**Step:** $P(Z \ge -1.08) = 1 - 0.1401 = 0.8599$. Check: most of the area lies to the right of $-1.08$.

---

:: id=standard-normal-11 kp=standard-normal d=2 section=standard-normal-sec3
? For $Z \sim N(0, 1)$, find $P(0.32 < Z < 0.96)$, using the tables below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.2$ | 0.5832 | 0.5871 | 0.5910 |
| $0.3$ | 0.6217 | 0.6255 | 0.6293 |
| $0.4$ | 0.6591 | 0.6628 | 0.6664 |

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $0.8$ | 0.8023 | 0.8051 | 0.8078 |
| $0.9$ | 0.8289 | 0.8315 | 0.8340 |
| $1.0$ | 0.8531 | 0.8554 | 0.8577 |

**Answer:** 0.2060
**Tolerance:** 0.0001

**Solution:**
**Step:** The area between two values is the area left of the right-hand value minus the area left of the left-hand value: $$P(a < Z < b) = \Phi(b) - \Phi(a).$$ Here $a = 0.32$ and $b = 0.96$.
**Step:** From the tables, $\Phi(0.96) = 0.8315$ (row $0.9$, column $0.06$) and $\Phi(0.32) = 0.6255$ (row $0.3$, column $0.02$).
**Step:** $P(0.32 < Z < 0.96) = 0.8315 - 0.6255 = 0.2060$. Check: the answer is positive, as the larger $\Phi$ came first.

---

:: id=standard-normal-12 kp=standard-normal d=2 section=standard-normal-sec3
? For $Z \sim N(0, 1)$, find $P(1.05 < Z < 2.31)$, using the tables below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.9$ | 0.8264 | 0.8289 | 0.8315 |
| $1.0$ | 0.8508 | 0.8531 | 0.8554 |
| $1.1$ | 0.8729 | 0.8749 | 0.8770 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $2.2$ | 0.9861 | 0.9864 | 0.9868 |
| $2.3$ | 0.9893 | 0.9896 | 0.9898 |
| $2.4$ | 0.9918 | 0.9920 | 0.9922 |

**Answer:** 0.1365
**Tolerance:** 0.0001

**Solution:**
**Step:** For an interval, $P(a < Z < b) = \Phi(b) - \Phi(a)$, the area left of $b$ with the area left of $a$ removed. Here $a = 1.05$ and $b = 2.31$.
**Step:** $\Phi(2.31) = 0.9896$ (row $2.3$, column $0.01$) and $\Phi(1.05) = 0.8531$ (row $1.0$, column $0.05$).
**Step:** $P(1.05 < Z < 2.31) = 0.9896 - 0.8531 = 0.1365$. Check: a thin strip in the right tail, so a small probability.

---

:: id=standard-normal-13 kp=standard-normal d=3 section=standard-normal-sec3
? For $Z \sim N(0, 1)$, find $P(-0.64 < Z < 0.38)$, using the tables below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-0.7$ | 0.2327 | 0.2296 | 0.2266 |
| $-0.6$ | 0.2643 | 0.2611 | 0.2578 |
| $-0.5$ | 0.2981 | 0.2946 | 0.2912 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.2$ | 0.6064 | 0.6103 | 0.6141 |
| $0.3$ | 0.6443 | 0.6480 | 0.6517 |
| $0.4$ | 0.6808 | 0.6844 | 0.6879 |

**Answer:** 0.3869
**Tolerance:** 0.0001

**Solution:**
**Step:** The area between two values is $P(a < Z < b) = \Phi(b) - \Phi(a)$. Here $a = -0.64$ and $b = 0.38$, so the interval crosses the middle of the curve.
**Step:** For the right-hand end, row $0.3$ and column $0.08$ give $\Phi(0.38) = 0.6480$.
**Step:** For the left-hand end, row $-0.6$ and column $0.04$ give $\Phi(-0.64) = 0.2611$.
**Step:** $P(-0.64 < Z < 0.38) = 0.6480 - 0.2611 = 0.3869$. Check: the strip is about one unit wide around the centre, which holds well under the whole curve.

---

:: id=standard-normal-14 kp=standard-normal d=3 section=standard-normal-sec3
? For $Z \sim N(0, 1)$, find $P(-1.52 < Z < -0.37)$, using the tables below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-1.6$ | 0.0537 | 0.0526 | 0.0516 |
| $-1.5$ | 0.0655 | 0.0643 | 0.0630 |
| $-1.4$ | 0.0793 | 0.0778 | 0.0764 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-0.4$ | 0.3228 | 0.3192 | 0.3156 |
| $-0.3$ | 0.3594 | 0.3557 | 0.3520 |
| $-0.2$ | 0.3974 | 0.3936 | 0.3897 |

**Answer:** 0.2914
**Tolerance:** 0.0001

**Solution:**
**Step:** The rule $P(a < Z < b) = \Phi(b) - \Phi(a)$ works for any ends, including two negative ones. Here $a = -1.52$ and $b = -0.37$, and $b$ is the larger (closer to $0$).
**Step:** For the right-hand end, row $-0.3$ and column $0.07$ give $\Phi(-0.37) = 0.3557$.
**Step:** For the left-hand end, row $-1.5$ and column $0.02$ give $\Phi(-1.52) = 0.0643$.
**Step:** $P(-1.52 < Z < -0.37) = 0.3557 - 0.0643 = 0.2914$. Check: a positive answer confirms the larger value came first.

---

:: id=standard-normal-15 kp=standard-normal d=3 section=standard-normal-sec3
? Which expression equals $P(-0.8 < Z < 0.3)$ for $Z \sim N(0, 1)$?

1. $\Phi(0.3) + \Phi(-0.8)$
2. $\Phi(-0.8) - \Phi(0.3)$
3. $\Phi(0.3) - \Phi(-0.8)$
4. $1 - \Phi(0.3) - \Phi(-0.8)$
5. $\Phi(0.8) - \Phi(0.3)$

**Correct:** 3

**Solution:**
**Step:** The area between two values is the area left of the right-hand end minus the area left of the left-hand end: $$P(a < Z < b) = \Phi(b) - \Phi(a).$$
**Step:** With $a = -0.8$ and $b = 0.3$ this is $\Phi(0.3) - \Phi(-0.8)$, which is option 3.
**Step:** Option 1 adds the two left areas, which counts the part left of $-0.8$ twice. Option 2 has the subtraction the wrong way round, so it is negative.
**Step:** Option 4 subtracts both left areas from $1$, which is not an area between the two ends. Option 5 uses $0.8$ instead of $-0.8$, which describes a different interval.

---

:: id=standard-normal-16 kp=standard-normal d=3 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, which of the following is **not** equal to $P(Z > 1.2)$?

1. $P(Z \ge 1.2)$
2. $1 - \Phi(1.2)$
3. $1 - P(Z \le 1.2)$
4. $\Phi(1.2)$
5. $1 - P(Z < 1.2)$

**Correct:** 4

**Solution:**
**Step:** $Z$ is continuous, so $P(Z = 1.2) = 0$. That makes $P(Z > 1.2) = P(Z \ge 1.2)$, which is option 1.
**Step:** The total area is $1$ and $\Phi(1.2) = P(Z \le 1.2)$ is the area to the left. So the area to the right is $1 - \Phi(1.2)$, which is option 2.
**Step:** Options 3 and 5 are the same quantity written with $\le$ or $<$, and strict or not makes no difference.
**Step:** Option 4, $\Phi(1.2)$, is the area to the **left** of $1.2$. It is about $0.88$, while $P(Z > 1.2)$ is about $0.12$, so it is the odd one out.

---

:: id=standard-normal-17 kp=standard-normal d=3 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z > 2.13)$, using the table below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $2.0$ | 0.9783 | 0.9788 | 0.9793 |
| $2.1$ | 0.9830 | 0.9834 | 0.9838 |
| $2.2$ | 0.9868 | 0.9871 | 0.9875 |

**Answer:** 0.0166
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives the area to the left of a value. An upper tail is what remains of the total area $1$: $P(Z > a) = 1 - \Phi(a)$. Here $a = 2.13$.
**Step:** The first decimal of $2.13$ is $2.1$ and the second is $0.03$, so row $2.1$ and column $0.03$ give $\Phi(2.13) = 0.9834$.
**Step:** Subtract from $1$: $P(Z > 2.13) = 1 - 0.9834 = 0.0166$.
**Step:** Check: $2.13$ is far out in the right tail, so only a sliver of area is beyond it.

---

:: id=standard-normal-18 kp=standard-normal d=3 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z \ge -2.05)$, using the table below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-2.1$ | 0.0162 | 0.0158 | 0.0154 |
| $-2.0$ | 0.0207 | 0.0202 | 0.0197 |
| $-1.9$ | 0.0262 | 0.0256 | 0.0250 |

**Answer:** 0.9798
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives left areas, so $P(Z \ge a) = 1 - \Phi(a)$, here with $a = -2.05$. The $\ge$ makes no difference for a continuous variable.
**Step:** Row $-2.0$ and column $0.05$ give $\Phi(-2.05) = 0.0202$. Do not use row $-2.1$: $-2.05$ has first decimal $-2.0$.
**Step:** Subtract from $1$: $P(Z \ge -2.05) = 1 - 0.0202 = 0.9798$.
**Step:** Check: almost all of the area is to the right of a point this far left.

---

:: id=standard-normal-19 kp=standard-normal d=4 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z < -1.24 \text{ or } Z > 0.83)$, using the tables below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-1.3$ | 0.0918 | 0.0901 | 0.0885 |
| $-1.2$ | 0.1093 | 0.1075 | 0.1056 |
| $-1.1$ | 0.1292 | 0.1271 | 0.1251 |

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $0.7$ | 0.7642 | 0.7673 | 0.7704 |
| $0.8$ | 0.7939 | 0.7967 | 0.7995 |
| $0.9$ | 0.8212 | 0.8238 | 0.8264 |

**Answer:** 0.3108
**Tolerance:** 0.0001

**Solution:**
**Step:** The two regions $Z < -1.24$ and $Z > 0.83$ do not overlap, so their probabilities add: $$P(Z < -1.24) + P(Z > 0.83).$$
**Step:** The lower tail is $\Phi(-1.24) = 0.1075$ (row $-1.2$, column $0.04$).
**Step:** The upper tail is $1 - \Phi(0.83) = 1 - 0.7967 = 0.2033$ (row $0.8$, column $0.03$).
**Step:** Add the two tails: $0.1075 + 0.2033 = 0.3108$. Check: this equals $1 - P(-1.24 < Z < 0.83)$, and the middle strip is about $0.69$.

---

:: id=standard-normal-20 kp=standard-normal d=4 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find $P(Z \le -0.35 \text{ or } Z \ge 1.65)$, using the tables below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.4$ | 0.3300 | 0.3264 | 0.3228 |
| $-0.3$ | 0.3669 | 0.3632 | 0.3594 |
| $-0.2$ | 0.4052 | 0.4013 | 0.3974 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.5$ | 0.9382 | 0.9394 | 0.9406 |
| $1.6$ | 0.9495 | 0.9505 | 0.9515 |
| $1.7$ | 0.9591 | 0.9599 | 0.9608 |

**Answer:** 0.4127
**Tolerance:** 0.0001

**Solution:**
**Step:** The two tails $Z \le -0.35$ and $Z \ge 1.65$ do not overlap, so $$P = P(Z \le -0.35) + P(Z \ge 1.65).$$
**Step:** The lower tail is $\Phi(-0.35) = 0.3632$ (row $-0.3$, column $0.05$).
**Step:** The upper tail is $1 - \Phi(1.65) = 1 - 0.9505 = 0.0495$ (row $1.6$, column $0.05$).
**Step:** The sum is $0.3632 + 0.0495 = 0.4127$. Check: the left tail alone is already large, so the total is dominated by it.

---

:: id=standard-normal-21 kp=standard-normal d=4 section=standard-normal-sec3
? For $Z \sim N(0, 1)$ the table gives the following values.

| $z$ | 0.4 | 0.9 | 1.3 |
|---|---|---|---|
| $\Phi(z)$ | 0.6554 | 0.8159 | 0.9032 |

Which of these probabilities is the smallest?

1. $P(0.4 < Z < 0.9)$
2. $P(0.9 < Z < 1.3)$
3. $P(Z > 1.3)$
4. $P(Z > 0.9)$
5. $P(0.4 < Z < 1.3)$

**Correct:** 2

**Solution:**
**Step:** Every option is an interval or an upper tail, so use $P(a < Z < b) = \Phi(b) - \Phi(a)$ and $P(Z > a) = 1 - \Phi(a)$.
**Step:** Option 1: $0.8159 - 0.6554 = 0.1605$. Option 2: $0.9032 - 0.8159 = 0.0873$. Option 3: $1 - 0.9032 = 0.0968$.
**Step:** Option 4: $1 - 0.8159 = 0.1841$. Option 5: $0.9032 - 0.6554 = 0.2478$.
**Step:** The smallest value is $0.0873$, so the answer is option 2. It is close to option 3 ($0.0968$), which is why you have to compute each one instead of judging by eye.

---

:: id=standard-normal-22 kp=standard-normal d=5 section=standard-normal-sec3
? For $Z \sim N(0, 1)$, find the probability that $Z < -0.86$ or $-0.22 < Z < 0.61$, using the tables below.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $-0.9$ | 0.1711 | 0.1685 | 0.1660 |
| $-0.8$ | 0.1977 | 0.1949 | 0.1922 |
| $-0.7$ | 0.2266 | 0.2236 | 0.2206 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.3$ | 0.3783 | 0.3745 | 0.3707 |
| $-0.2$ | 0.4168 | 0.4129 | 0.4090 |
| $-0.1$ | 0.4562 | 0.4522 | 0.4483 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |

**Answer:** 0.5111
**Tolerance:** 0.0001

**Solution:**
**Step:** The two regions do not overlap: one is the tail left of $-0.86$ and the other is the strip from $-0.22$ to $0.61$. So the probabilities add.
**Step:** The tail is $\Phi(-0.86) = 0.1949$ (row $-0.8$, column $0.06$).
**Step:** For the strip, $\Phi(0.61) = 0.7291$ (row $0.6$, column $0.01$) and $\Phi(-0.22) = 0.4129$ (row $-0.2$, column $0.02$).
**Step:** The strip is $0.7291 - 0.4129 = 0.3162$.
**Step:** The total is $0.1949 + 0.3162 = 0.5111$. Check: it is between $0$ and $1$ and a bit more than the strip alone, as it should be.

---

:: id=standard-normal-23 kp=standard-normal d=5 section=standard-normal-sec2
? For $Z \sim N(0, 1)$, find the probability that $Z$ lies **outside** the interval from $-1.13$ to $0.74$, using the tables below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $-1.2$ | 0.1112 | 0.1093 | 0.1075 |
| $-1.1$ | 0.1314 | 0.1292 | 0.1271 |
| $-1.0$ | 0.1539 | 0.1515 | 0.1492 |

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.6$ | 0.7357 | 0.7389 | 0.7422 |
| $0.7$ | 0.7673 | 0.7704 | 0.7734 |
| $0.8$ | 0.7967 | 0.7995 | 0.8023 |

**Answer:** 0.3588
**Tolerance:** 0.0001

**Solution:**
**Step:** "Outside" means below $-1.13$ or above $0.74$. These two tails do not overlap, so add them, or subtract the inside strip from $1$.
**Step:** The lower tail is $\Phi(-1.13) = 0.1292$ (row $-1.1$, column $0.03$).
**Step:** Row $0.7$ and column $0.04$ give $\Phi(0.74) = 0.7704$.
**Step:** The upper tail is $1 - 0.7704 = 0.2296$.
**Step:** The sum is $0.1292 + 0.2296 = 0.3588$. Check with the strip: $\Phi(0.74) - \Phi(-1.13) = 0.6412$, and $1 - 0.6412 = 0.3588$.

---

:: id=standard-normal-24 kp=standard-normal d=5 section=standard-normal-sec3
? For $Z \sim N(0, 1)$, find $P(-1.31 < Z < -0.42) + P(0.57 < Z < 1.38)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |
| $-1.3$ | 0.0968 | 0.0951 | 0.0934 |
| $-1.2$ | 0.1151 | 0.1131 | 0.1112 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.5$ | 0.3050 | 0.3015 | 0.2981 |
| $-0.4$ | 0.3409 | 0.3372 | 0.3336 |
| $-0.3$ | 0.3783 | 0.3745 | 0.3707 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.4$ | 0.6772 | 0.6808 | 0.6844 |
| $0.5$ | 0.7123 | 0.7157 | 0.7190 |
| $0.6$ | 0.7454 | 0.7486 | 0.7517 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $1.2$ | 0.8980 | 0.8997 | 0.9015 |
| $1.3$ | 0.9147 | 0.9162 | 0.9177 |
| $1.4$ | 0.9292 | 0.9306 | 0.9319 |

**Answer:** 0.4426
**Tolerance:** 0.0001

**Solution:**
**Step:** Each interval is $\Phi(b) - \Phi(a)$, and the two intervals are separate pieces of area, so the probabilities add.
**Step:** For the negative strip, $\Phi(-0.42) = 0.3372$ and $\Phi(-1.31) = 0.0951$, so it is $0.3372 - 0.0951 = 0.2421$.
**Step:** For the positive strip, $\Phi(1.38) = 0.9162$ and $\Phi(0.57) = 0.7157$, so it is $0.9162 - 0.7157 = 0.2005$.
**Step:** The total is $0.2421 + 0.2005 = 0.4426$.
**Step:** Check: both strips are positive and each is well under $1$, and their sum $0.4426$ is a plausible share of the whole curve.

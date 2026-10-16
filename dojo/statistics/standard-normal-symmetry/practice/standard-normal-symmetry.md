:: id=standard-normal-symmetry-01 kp=standard-normal-symmetry d=1 section=standard-normal-symmetry-sec1
? For $Z \sim N(0, 1)$, find $P(Z > -0.41)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.3$ | 0.6179 | 0.6217 | 0.6255 |
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |

**Answer:** 0.6591
**Tolerance:** 0.00005

**Solution:**
**Step:** The table lists only positive $z$, but the question has a negative cut-off. The curve is symmetric about $z = 0$, so for $a > 0$ $$P(Z > -a) = P(Z < a) = \Phi(a).$$
**Step:** Here $a = 0.41$, so $P(Z > -0.41) = \Phi(0.41)$: the area right of a point left of the middle mirrors the area left of a point right of the middle.
**Step:** Row $0.4$ and column $0.01$ give $\Phi(0.41) = 0.6591$. Check: the answer is above $0.5$, as it should be for an area that covers the middle of the curve.

---

:: id=standard-normal-symmetry-02 kp=standard-normal-symmetry d=1 section=standard-normal-symmetry-sec1
? For $Z \sim N(0, 1)$, find $P(Z > -1.27)$, using the table below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $1.1$ | 0.8770 | 0.8790 | 0.8810 |
| $1.2$ | 0.8962 | 0.8980 | 0.8997 |
| $1.3$ | 0.9131 | 0.9147 | 0.9162 |

**Answer:** 0.8980
**Tolerance:** 0.00005

**Solution:**
**Step:** Symmetry about $z = 0$ says that for $a > 0$ $$P(Z > -a) = P(Z < a) = \Phi(a).$$ The area right of $-a$ is the mirror image of the area left of $a$.
**Step:** With $a = 1.27$ we need $\Phi(1.27)$. The row is $1.2$ and the column is $0.07$.
**Step:** The entry is $0.8980$. Check: $-1.27$ is well left of the middle, so most of the curve lies to its right.

---

:: id=standard-normal-symmetry-03 kp=standard-normal-symmetry d=1 section=standard-normal-symmetry-sec1
? For $Z \sim N(0, 1)$, find $P(Z > -2.14)$, using the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $2.0$ | 0.9788 | 0.9793 | 0.9798 |
| $2.1$ | 0.9834 | 0.9838 | 0.9842 |
| $2.2$ | 0.9871 | 0.9875 | 0.9878 |

**Answer:** 0.9838
**Tolerance:** 0.00005

**Solution:**
**Step:** For $a > 0$, symmetry gives $P(Z > -a) = P(Z < a) = \Phi(a)$, because the two regions are mirror images of each other.
**Step:** Set $a = 2.14$. Row $2.1$ and column $0.04$ give $\Phi(2.14) = 0.9838$.
**Step:** Check: $-2.14$ is far into the left tail, so almost the entire area is to its right. $0.9838$ is close to $1$, as expected.

---

:: id=standard-normal-symmetry-04 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec1
? For $Z \sim N(0, 1)$, find $P(Z \ge -0.63)$, using the table below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $0.5$ | 0.6985 | 0.7019 | 0.7054 |
| $0.6$ | 0.7324 | 0.7357 | 0.7389 |
| $0.7$ | 0.7642 | 0.7673 | 0.7704 |

**Answer:** 0.7357
**Tolerance:** 0.00005

**Solution:**
**Step:** $Z$ is continuous, so $P(Z = -0.63) = 0$ and $P(Z \ge -0.63) = P(Z > -0.63)$. The "or equal to" changes nothing.
**Step:** Symmetry gives $$P(Z > -a) = P(Z < a) = \Phi(a),$$ so with $a = 0.63$ the answer is $\Phi(0.63)$.
**Step:** Row $0.6$ and column $0.03$ give $0.7357$. Check: above $0.5$, matching an area that covers the middle.

---

:: id=standard-normal-symmetry-05 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec1
? For $Z \sim N(0, 1)$, find $P(Z > 1.09)$, using the table below. It shows only negative $z$.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.1$ | 0.1210 | 0.1190 | 0.1170 |
| $-1.0$ | 0.1423 | 0.1401 | 0.1379 |
| $-0.9$ | 0.1660 | 0.1635 | 0.1611 |

**Answer:** 0.1379
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives $\Phi(z) = P(Z < z)$ for negative $z$ only, and the question has a positive cut-off. By symmetry, for $a > 0$ $$P(Z > a) = P(Z < -a) = \Phi(-a).$$
**Step:** With $a = 1.09$ we need $\Phi(-1.09)$: row $-1.0$ and column $0.09$.
**Step:** The entry is $0.1379$. Check: $1.09$ is right of the middle, so a small upper tail is expected.

---

:: id=standard-normal-symmetry-06 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec1
? For $Z \sim N(0, 1)$, find $P(Z > 0.35)$, using the table below. It shows only negative $z$.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.4$ | 0.3300 | 0.3264 | 0.3228 |
| $-0.3$ | 0.3669 | 0.3632 | 0.3594 |
| $-0.2$ | 0.4052 | 0.4013 | 0.3974 |

**Answer:** 0.3632
**Tolerance:** 0.00005

**Solution:**
**Step:** Mirror the upper tail to the left half: for $a > 0$, $P(Z > a) = P(Z < -a) = \Phi(-a)$.
**Step:** Here $a = 0.35$, so we read $\Phi(-0.35)$. Row $-0.3$ and column $0.05$ give $0.3632$.
**Step:** Check: $0.35$ is just right of the middle, so slightly less than half of the area lies beyond it.

---

:: id=standard-normal-symmetry-07 kp=standard-normal-symmetry d=3 section=standard-normal-symmetry-sec1
? For $Z \sim N(0, 1)$, find $P(Z > -0.52)$, using the table below. It shows only negative $z$.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.6$ | 0.2709 | 0.2676 | 0.2643 |
| $-0.5$ | 0.3050 | 0.3015 | 0.2981 |
| $-0.4$ | 0.3409 | 0.3372 | 0.3336 |

**Answer:** 0.6985
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives areas to the **left** of negative values, but we want the area to the **right** of $-0.52$. Without symmetry, use the complement rule: $$P(Z > a) = 1 - \Phi(a).$$
**Step:** Here $a = -0.52$, so $P(Z > -0.52) = 1 - \Phi(-0.52)$. Row $-0.5$ and column $0.02$ give $\Phi(-0.52) = 0.3015$.
**Step:** Subtract: $1 - 0.3015 = 0.6985$.
**Step:** Check with symmetry: $P(Z > -0.52) = \Phi(0.52)$, and $\Phi(0.52) = 1 - \Phi(-0.52)$ is the same number. Also, the answer is above $0.5$ as it should be.

---

:: id=standard-normal-symmetry-08 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec1
? Let $a > 0$ and $Z \sim N(0, 1)$. Which statements are true?

I. $P(Z > -a) = P(Z < a)$.

II. $P(Z > a) = P(Z > -a)$.

III. $P(Z < -a) = 1 - \Phi(a)$.

1. I only
2. I and III only
3. II and III only
4. I and II only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The mirror line is $z = 0$, so reflecting a region flips the sign of its cut-off and reverses the inequality. This is the rule we test in each statement.
**Step:** Statement I: reflecting "$Z > -a$" gives "$Z < a$", and the two areas are equal. **True.**
**Step:** Statement II: $P(Z > a)$ is a small upper tail but $P(Z > -a)$ is most of the curve, so they cannot be equal. The mirror image of $Z > a$ is $Z < -a$, not $Z > -a$. **False.**
**Step:** Statement III: $P(Z < -a) = P(Z > a) = 1 - \Phi(a)$. **True.** Only I and III hold, which is option 2.

---

:: id=standard-normal-symmetry-09 kp=standard-normal-symmetry d=1 section=standard-normal-symmetry-sec2
? For $Z \sim N(0, 1)$, find $P(Z < -0.72)$, using the table below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.6$ | 0.7291 | 0.7324 | 0.7357 |
| $0.7$ | 0.7611 | 0.7642 | 0.7673 |
| $0.8$ | 0.7910 | 0.7939 | 0.7967 |

**Answer:** 0.2358
**Tolerance:** 0.00005

**Solution:**
**Step:** The table shows only positive $z$. By symmetry, for $a > 0$ the lower tail equals the upper tail: $$P(Z < -a) = P(Z > a) = 1 - \Phi(a).$$
**Step:** Here $a = 0.72$. Row $0.7$ and column $0.02$ give $\Phi(0.72) = 0.7642$.
**Step:** $P(Z < -0.72) = 1 - 0.7642 = 0.2358$. Check: $-0.72$ is left of the middle, so less than half of the area lies to its left.

---

:: id=standard-normal-symmetry-10 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec2
? For $Z \sim N(0, 1)$, find $P(Z < -1.88)$, using the table below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $1.7$ | 0.9616 | 0.9625 | 0.9633 |
| $1.8$ | 0.9693 | 0.9699 | 0.9706 |
| $1.9$ | 0.9756 | 0.9761 | 0.9767 |

**Answer:** 0.0301
**Tolerance:** 0.00005

**Solution:**
**Step:** Positive $z$ only is tabulated, so flip the lower tail to the upper tail: $$P(Z < -a) = P(Z > a) = 1 - \Phi(a).$$
**Step:** With $a = 1.88$, row $1.8$ and column $0.08$ give $\Phi(1.88) = 0.9699$.
**Step:** $P(Z < -1.88) = 1 - 0.9699 = 0.0301$. Check: a thin left tail, so a small number is right.

---

:: id=standard-normal-symmetry-11 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec2
? For $Z \sim N(0, 1)$, find $P(Z \le -2.31)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $2.2$ | 0.9861 | 0.9864 | 0.9868 |
| $2.3$ | 0.9893 | 0.9896 | 0.9898 |
| $2.4$ | 0.9918 | 0.9920 | 0.9922 |

**Answer:** 0.0104
**Tolerance:** 0.00005

**Solution:**
**Step:** The end point does not matter for a continuous variable, so $P(Z \le -2.31) = P(Z < -2.31)$. Symmetry turns the lower tail into an upper tail: $P(Z < -a) = P(Z > a) = 1 - \Phi(a)$.
**Step:** Row $2.3$ and column $0.01$ give $\Phi(2.31) = 0.9896$.
**Step:** $1 - 0.9896 = 0.0104$. Check: this is a very thin tail, so a probability near $0.01$ is right.

---

:: id=standard-normal-symmetry-12 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec2
? For $Z \sim N(0, 1)$, find $P(Z < 1.64)$, using the table below. It shows only negative $z$.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-1.7$ | 0.0418 | 0.0409 | 0.0401 |
| $-1.6$ | 0.0516 | 0.0505 | 0.0495 |
| $-1.5$ | 0.0630 | 0.0618 | 0.0606 |

**Answer:** 0.9495
**Tolerance:** 0.00005

**Solution:**
**Step:** The table has only negative $z$, so move the region to the left half by symmetry: $$P(Z < a) = P(Z > -a) = 1 - \Phi(-a).$$
**Step:** With $a = 1.64$ we read $\Phi(-1.64)$: row $-1.6$ and column $0.04$ give $0.0505$.
**Step:** $P(Z < 1.64) = 1 - 0.0505 = 0.9495$. Check: $1.64$ is right of the middle, so most of the area is to its left.

---

:: id=standard-normal-symmetry-13 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec2
? For $Z \sim N(0, 1)$, find $P(Z < 0.57)$, using the table below. It shows only negative $z$.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-0.6$ | 0.2546 | 0.2514 | 0.2483 |
| $-0.5$ | 0.2877 | 0.2843 | 0.2810 |
| $-0.4$ | 0.3228 | 0.3192 | 0.3156 |

**Answer:** 0.7157
**Tolerance:** 0.00005

**Solution:**
**Step:** Only negative $z$ are tabulated. Use $\Phi(a) = 1 - \Phi(-a)$, which follows from $P(Z < a) = P(Z > -a)$ and the complement rule.
**Step:** For $a = 0.57$, row $-0.5$ and column $0.07$ give $\Phi(-0.57) = 0.2843$.
**Step:** $P(Z < 0.57) = 1 - 0.2843 = 0.7157$. Check: above $0.5$, matching a point right of the middle.

---

:: id=standard-normal-symmetry-14 kp=standard-normal-symmetry d=3 section=standard-normal-symmetry-sec2
? For $Z \sim N(0, 1)$, find $P(Z < 2.33)$, using the table below. It shows only negative $z$.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $-2.4$ | 0.0078 | 0.0075 | 0.0073 |
| $-2.3$ | 0.0102 | 0.0099 | 0.0096 |
| $-2.2$ | 0.0132 | 0.0129 | 0.0125 |

**Answer:** 0.9901
**Tolerance:** 0.00005

**Solution:**
**Step:** The region $Z < 2.33$ reaches far to the right, but the table covers only negative $z$. Mirror it: $P(Z < a) = P(Z > -a) = 1 - \Phi(-a)$.
**Step:** For $a = 2.33$, row $-2.3$ and column $0.03$ give $\Phi(-2.33) = 0.0099$.
**Step:** $P(Z < 2.33) = 1 - 0.0099 = 0.9901$.
**Step:** Check: $2.33$ is far out in the right tail, so nearly all the area is to its left. A value just under $1$ is right.

---

:: id=standard-normal-symmetry-15 kp=standard-normal-symmetry d=1 section=standard-normal-symmetry-sec2
? Given that $\Phi(0.93) = 0.8238$, find $\Phi(-0.93)$.

**Answer:** 0.1762
**Tolerance:** 0.00005

**Solution:**
**Step:** $\Phi(z) = P(Z \le z)$. By symmetry, the area left of $-a$ equals the area right of $a$, and the area right of $a$ is one minus the area left of $a$: $$\Phi(-a) = 1 - \Phi(a).$$
**Step:** With $a = 0.93$, $\Phi(-0.93) = 1 - 0.8238 = 0.1762$.
**Step:** Check: $-0.93$ is left of the middle, so $\Phi(-0.93)$ should be below $0.5$.

---

:: id=standard-normal-symmetry-16 kp=standard-normal-symmetry d=3 section=standard-normal-symmetry-sec2
? Let $a > 0$ and $Z \sim N(0, 1)$. Which of the following equals $P(Z < -a)$?

1. $\Phi(a)$
2. $1 - \Phi(a)$
3. $1 - \Phi(-a)$
4. $\Phi(a) - 1$
5. $2\Phi(a) - 1$

**Correct:** 2

**Solution:**
**Step:** The mirror line $z = 0$ swaps the left tail beyond $-a$ with the right tail beyond $a$, so $P(Z < -a) = P(Z > a)$.
**Step:** The table gives areas to the left, so $P(Z > a) = 1 - \Phi(a)$. That is option 2.
**Step:** Sanity check with numbers: take $a = 1$. Then $\Phi(1) \approx 0.8413$, and the tail beyond $-1$ on the left should be $1 - 0.8413 = 0.1587$, small, as a tail should be.
**Step:** Option 1 is the area to the left of $a$, which is large, not a small tail. Option 3 equals $\Phi(a)$, since $\Phi(-a) = 1 - \Phi(a)$. Option 4 is negative, so it cannot be a probability. Option 5 is the area between $-a$ and $a$, not a tail.

---

:: id=standard-normal-symmetry-17 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(-0.37 < Z < 0.37)$, using the table below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.2$ | 0.6026 | 0.6064 | 0.6103 |
| $0.3$ | 0.6406 | 0.6443 | 0.6480 |
| $0.4$ | 0.6772 | 0.6808 | 0.6844 |

**Answer:** 0.2886
**Tolerance:** 0.0001

**Solution:**
**Step:** An interval is $P(a < Z < b) = \Phi(b) - \Phi(a)$. With a symmetric interval, $\Phi(-c) = 1 - \Phi(c)$ gives $$P(-c < Z < c) = 2\Phi(c) - 1.$$
**Step:** Here $c = 0.37$. Row $0.3$ and column $0.07$ give $\Phi(0.37) = 0.6443$.
**Step:** $P = 2(0.6443) - 1 = 1.2886 - 1 = 0.2886$. Check: a narrow strip around the middle should hold well under half the area.

---

:: id=standard-normal-symmetry-18 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(-0.84 < Z < 0.84)$, using the table below. It shows only negative $z$.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-0.9$ | 0.1762 | 0.1736 | 0.1711 |
| $-0.8$ | 0.2033 | 0.2005 | 0.1977 |
| $-0.7$ | 0.2327 | 0.2296 | 0.2266 |

**Answer:** 0.5990
**Tolerance:** 0.0001

**Solution:**
**Step:** The interval is $\Phi(0.84) - \Phi(-0.84)$. The table gives $\Phi(-0.84)$, and symmetry gives $\Phi(0.84) = 1 - \Phi(-0.84)$.
**Step:** Row $-0.8$ and column $0.04$ give $\Phi(-0.84) = 0.2005$. Then $\Phi(0.84) = 1 - 0.2005 = 0.7995$.
**Step:** $P = 0.7995 - 0.2005 = 0.5990$. Check: the shortcut $1 - 2\Phi(-0.84) = 1 - 0.4010 = 0.5990$ agrees.

---

:: id=standard-normal-symmetry-19 kp=standard-normal-symmetry d=2 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(-1.05 < Z < 1.05)$, using the table below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.9$ | 0.8264 | 0.8289 | 0.8315 |
| $1.0$ | 0.8508 | 0.8531 | 0.8554 |
| $1.1$ | 0.8729 | 0.8749 | 0.8770 |

**Answer:** 0.7062
**Tolerance:** 0.0001

**Solution:**
**Step:** The ends are $-c$ and $c$ with $c = 1.05$, so $P(-c < Z < c) = \Phi(c) - \Phi(-c) = 2\Phi(c) - 1$, using $\Phi(-c) = 1 - \Phi(c)$.
**Step:** Row $1.0$ and column $0.05$ give $\Phi(1.05) = 0.8531$.
**Step:** $P = 2(0.8531) - 1 = 0.7062$. Check: wider than the previous interval of the same kind, so a larger share, and still below $1$.

---

:: id=standard-normal-symmetry-20 kp=standard-normal-symmetry d=3 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(-1.34 < Z < 1.36)$, using the table below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.2$ | 0.8925 | 0.8944 | 0.8962 |
| $1.3$ | 0.9099 | 0.9115 | 0.9131 |
| $1.4$ | 0.9251 | 0.9265 | 0.9279 |

**Answer:** 0.8230
**Tolerance:** 0.0001

**Solution:**
**Step:** The interval is not symmetric: $P(-c < Z < d) = \Phi(d) - \Phi(-c)$ with $c = 1.34$ and $d = 1.36$. Mirror the negative end with $\Phi(-c) = 1 - \Phi(c)$.
**Step:** Row $1.3$ gives $\Phi(1.34) = 0.9099$ (column $0.04$) and $\Phi(1.36) = 0.9131$ (column $0.06$).
**Step:** $\Phi(-1.34) = 1 - 0.9099 = 0.0901$.
**Step:** $P = 0.9131 - 0.0901 = 0.8230$. Check: nearly symmetric about $0$, so the answer should be close to $2\Phi(1.35) - 1 = 0.8230$.

---

:: id=standard-normal-symmetry-21 kp=standard-normal-symmetry d=3 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(-0.64 < Z < 1.27)$, using the tables below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.5$ | 0.7019 | 0.7054 | 0.7088 |
| $0.6$ | 0.7357 | 0.7389 | 0.7422 |
| $0.7$ | 0.7673 | 0.7704 | 0.7734 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $1.1$ | 0.8770 | 0.8790 | 0.8810 |
| $1.2$ | 0.8962 | 0.8980 | 0.8997 |
| $1.3$ | 0.9131 | 0.9147 | 0.9162 |

**Answer:** 0.6369
**Tolerance:** 0.0001

**Solution:**
**Step:** For $P(a < Z < b) = \Phi(b) - \Phi(a)$ we need $\Phi(1.27)$ and $\Phi(-0.64)$. The tables list only positive $z$.
**Step:** Row $1.2$ and column $0.07$ give $\Phi(1.27) = 0.8980$. Row $0.6$ and column $0.04$ give $\Phi(0.64) = 0.7389$.
**Step:** Mirror the negative end: $\Phi(-0.64) = 1 - 0.7389 = 0.2611$.
**Step:** $P = 0.8980 - 0.2611 = 0.6369$. Check: the shortcut $\Phi(d) + \Phi(c) - 1 = 0.8980 + 0.7389 - 1 = 0.6369$ agrees.

---

:: id=standard-normal-symmetry-22 kp=standard-normal-symmetry d=4 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(-1.33 < Z < 0.45)$, using the tables below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $-1.4$ | 0.0778 | 0.0764 | 0.0749 |
| $-1.3$ | 0.0934 | 0.0918 | 0.0901 |
| $-1.2$ | 0.1112 | 0.1093 | 0.1075 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.3$ | 0.6331 | 0.6368 | 0.6406 |
| $0.4$ | 0.6700 | 0.6736 | 0.6772 |
| $0.5$ | 0.7054 | 0.7088 | 0.7123 |

**Answer:** 0.5818
**Tolerance:** 0.0001

**Solution:**
**Step:** The interval is $\Phi(0.45) - \Phi(-1.33)$. The first table covers negative $z$ and the second positive $z$, so each end can be read directly, with no flipping needed.
**Step:** Row $0.4$ and column $0.05$ give $\Phi(0.45) = 0.6736$. Row $-1.3$ and column $0.03$ give $\Phi(-1.33) = 0.0918$.
**Step:** $P = 0.6736 - 0.0918 = 0.5818$.
**Step:** Check by symmetry: $\Phi(-1.33) = 1 - \Phi(1.33)$, and the answer must lie between $0$ and $1$. The picture is a strip from far left of the middle to a little right of it, so a bit over half the area is plausible.

---

:: id=standard-normal-symmetry-23 kp=standard-normal-symmetry d=4 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(Z < -0.92 \text{ or } Z > 0.92)$, using the table below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.8$ | 0.7910 | 0.7939 | 0.7967 |
| $0.9$ | 0.8186 | 0.8212 | 0.8238 |
| $1.0$ | 0.8438 | 0.8461 | 0.8485 |

**Answer:** 0.3576
**Tolerance:** 0.0001

**Solution:**
**Step:** The two tails do not overlap, so their probabilities add. By symmetry they are equal: $P(Z < -c) = P(Z > c) = 1 - \Phi(c)$, so the total is $2\big(1 - \Phi(c)\big)$.
**Step:** With $c = 0.92$, row $0.9$ and column $0.02$ give $\Phi(0.92) = 0.8212$.
**Step:** One tail is $1 - 0.8212 = 0.1788$, so both tails give $2(0.1788) = 0.3576$.
**Step:** Check: this is the complement of the symmetric interval, $1 - (2(0.8212) - 1) = 1 - 0.6424 = 0.3576$.

---

:: id=standard-normal-symmetry-24 kp=standard-normal-symmetry d=4 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(-2.05 < Z < -0.35)$, using the tables below. They show only positive $z$.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.9$ | 0.9738 | 0.9744 | 0.9750 |
| $2.0$ | 0.9793 | 0.9798 | 0.9803 |
| $2.1$ | 0.9838 | 0.9842 | 0.9846 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.2$ | 0.5948 | 0.5987 | 0.6026 |
| $0.3$ | 0.6331 | 0.6368 | 0.6406 |
| $0.4$ | 0.6700 | 0.6736 | 0.6772 |

**Answer:** 0.3430
**Tolerance:** 0.0001

**Solution:**
**Step:** Both ends are negative and the table has only positive $z$, so mirror both: $P(-2.05 < Z < -0.35) = \Phi(-0.35) - \Phi(-2.05)$ with $\Phi(-c) = 1 - \Phi(c)$.
**Step:** Row $0.3$ and column $0.05$ give $\Phi(0.35) = 0.6368$. Row $2.0$ and column $0.05$ give $\Phi(2.05) = 0.9798$.
**Step:** Then $\Phi(-0.35) = 1 - 0.6368 = 0.3632$ and $\Phi(-2.05) = 1 - 0.9798 = 0.0202$.
**Step:** $P = 0.3632 - 0.0202 = 0.3430$. Check: it also equals $\Phi(2.05) - \Phi(0.35) = 0.9798 - 0.6368 = 0.3430$, the mirrored interval $0.35 < Z < 2.05$.

---

:: id=standard-normal-symmetry-25 kp=standard-normal-symmetry d=5 section=standard-normal-symmetry-sec3
? For $Z \sim N(0, 1)$, find $P(Z < -1.25 \text{ or } Z > 2.17)$, using the tables below. They show only positive $z$.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.1$ | 0.8729 | 0.8749 | 0.8770 |
| $1.2$ | 0.8925 | 0.8944 | 0.8962 |
| $1.3$ | 0.9099 | 0.9115 | 0.9131 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $2.0$ | 0.9803 | 0.9808 | 0.9812 |
| $2.1$ | 0.9846 | 0.9850 | 0.9854 |
| $2.2$ | 0.9881 | 0.9884 | 0.9887 |

**Answer:** 0.1206
**Tolerance:** 0.0001

**Solution:**
**Step:** The two regions are disjoint tails, so $P = P(Z < -1.25) + P(Z > 2.17)$. Each tail is turned into a quantity we can read from the positive table.
**Step:** The lower tail mirrors to an upper tail: $P(Z < -1.25) = P(Z > 1.25) = 1 - \Phi(1.25)$. Row $1.2$ and column $0.05$ give $\Phi(1.25) = 0.8944$, so this tail is $0.1056$.
**Step:** The upper tail uses the complement rule directly: $P(Z > 2.17) = 1 - \Phi(2.17)$. Row $2.1$ and column $0.07$ give $\Phi(2.17) = 0.9850$, so this tail is $0.0150$.
**Step:** Add the tails: $0.1056 + 0.0150 = 0.1206$.
**Step:** Check: the middle piece is $P(-1.25 < Z < 2.17) = 0.8944 + 0.9850 - 1 = 0.8794$, and $1 - 0.8794 = 0.1206$.

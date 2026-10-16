:: id=continuous-uniform-01 kp=continuous-uniform d=1 section=continuous-uniform-sec1
? A timing jitter $X$ (in ns) is uniformly distributed on $[0, 16]$. Find $P(X \le 5)$.

**Answer:** \frac{5}{16}

**Solution:**
**Step:** For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so the probability of a piece is its length divided by $b - a$. Here $a = 0$ and $b = 16$, so $f(x) = \dfrac{1}{16}$.
**Step:** The condition $X \le 5$ keeps the piece from $0$ up to $5$, because the density is $0$ below $0$. Integrate: $\displaystyle\int_0^5 \frac{1}{16}\,dx = \frac{5 - 0}{16}$.
**Step:** So $P(X \le 5) = \dfrac{5}{16}$, which is the piece length $5$ over the total length $16$.

---

:: id=continuous-uniform-02 kp=continuous-uniform d=1 section=continuous-uniform-sec1
? A calibration offset $X$ is uniformly distributed on $[-3, 9]$. Find $P(X < 0)$, as a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** For $X \sim U[a, b]$, $P(X \le c) = \dfrac{c - a}{b - a}$ when $c$ lies in $[a, b]$: the length from the left end to $c$, over the whole length. Here $a = -3$ and $b = 9$, so the whole length is $12$.
**Step:** The piece below $0$ runs from $-3$ to $0$, which has length $0 - (-3) = 3$. Since single points carry no probability, $<$ and $\le$ agree.
**Step:** So $P(X < 0) = \dfrac{3}{12} = \dfrac14$.

---

:: id=continuous-uniform-03 kp=continuous-uniform d=2 section=continuous-uniform-sec1
? A sensor voltage $V$ is uniformly distributed on $[1.5, 4.5]$ volts. Find $P(V < 2.1)$. Give your answer as a decimal.

**Answer:** 0.2
**Tolerance:** 0.0005

**Solution:**
**Step:** For $V \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$, so the probability of a piece is its length over $b - a$. Here $b - a = 4.5 - 1.5 = 3$, so the pdf is $\dfrac13$.
**Step:** The event $V < 2.1$ is the piece from $1.5$ to $2.1$, which has length $2.1 - 1.5 = 0.6$. Decimals work exactly like integers here.
**Step:** So $P(V < 2.1) = \dfrac{0.6}{3} = 0.2$. A fifth of the range lies below $2.1$, and $2.1$ is a fifth of the way along $[1.5, 4.5]$, which agrees.

---

:: id=continuous-uniform-04 kp=continuous-uniform d=2 section=continuous-uniform-sec1
? A wafer thickness deviation $D$ (in $\mu$m) is uniformly distributed on $[-5, 15]$. Find $P(D \le -2)$, as a fraction.

**Answer:** \frac{3}{20}

**Solution:**
**Step:** The pdf of $D \sim U[a, b]$ is $\dfrac{1}{b-a}$ on $[a, b]$, so $P(D \le c) = \dfrac{c - a}{b - a}$ for $c$ inside the interval. Here $a = -5$ and $b = 15$, so $b - a = 20$.
**Step:** The part below $-2$ runs from $-5$ to $-2$, a length of $-2 - (-5) = 3$. Be careful with the double negative: subtracting $-5$ adds $5$.
**Step:** So $P(D \le -2) = \dfrac{3}{20}$. It is small, as expected: $-2$ is close to the left end of the interval.

---

:: id=continuous-uniform-05 kp=continuous-uniform d=2 section=continuous-uniform-sec1
? $X$ is uniformly distributed on $[4, 10]$. Find $P(X < 2)$.

**Answer:** 0

**Solution:**
**Step:** The pdf of $X \sim U[4, 10]$ is $\dfrac16$ on $[4, 10]$ and $0$ everywhere else. A probability is the integral of the pdf over the event, so only the part of the event that lies inside $[4, 10]$ can contribute.
**Step:** The event $X < 2$ is the set of values below $2$, and none of them lies in $[4, 10]$. The overlap is empty.
**Step:** So $P(X < 2) = \displaystyle\int_{-\infty}^{2} 0\,dx = 0$. The formula "$\frac{c - a}{b - a}$" would give a negative number here, which is a warning that $c$ is outside the interval.

---

:: id=continuous-uniform-06 kp=continuous-uniform d=1 section=continuous-uniform-sec2
? $X$ is uniformly distributed on $[0, 9]$. Find $P(2 < X < 5)$, as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** For $X \sim U[a, b]$, $P(c < X < d) = \dfrac{d - c}{b - a}$ when $[c, d]$ lies inside $[a, b]$. Here $b - a = 9$, so the pdf is $\dfrac19$.
**Step:** The interval $(2, 5)$ lies inside $[0, 9]$, and its length is $5 - 2 = 3$.
**Step:** So $P(2 < X < 5) = \dfrac{3}{9} = \dfrac13$.

---

:: id=continuous-uniform-07 kp=continuous-uniform d=1 section=continuous-uniform-sec2
? $X$ is uniformly distributed on $[-4, 4]$. Find $P(-1 \le X \le 3)$, as a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The rule for $X \sim U[a, b]$ is $P(c \le X \le d) = \dfrac{d - c}{b - a}$. The whole interval has length $4 - (-4) = 8$.
**Step:** The piece from $-1$ to $3$ lies inside $[-4, 4]$ and has length $3 - (-1) = 4$.
**Step:** So $P(-1 \le X \le 3) = \dfrac48 = \dfrac12$. Half of the interval is covered, so half of the probability is too.

---

:: id=continuous-uniform-08 kp=continuous-uniform d=2 section=continuous-uniform-sec2
? A supply voltage $V$ (in volts) is uniformly distributed on $[-6, 10]$. Find $P(-2 \le V \le 7)$, as a fraction.

**Answer:** \frac{9}{16}

**Solution:**
**Step:** For $V \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$, so $P(c \le V \le d) = \dfrac{d - c}{b - a}$. Here $b - a = 10 - (-6) = 16$.
**Step:** The piece from $-2$ to $7$ is inside $[-6, 10]$, and its length is $7 - (-2) = 9$. The interval crosses zero, so we subtract the negative endpoint.
**Step:** So $P(-2 \le V \le 7) = \dfrac{9}{16}$.

---

:: id=continuous-uniform-09 kp=continuous-uniform d=2 section=continuous-uniform-sec2
? A cable length error $X$ (in cm) is uniformly distributed on $[2, 8]$. Find $P(3 < X < 4)$, as a fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** For $X \sim U[a, b]$ the probability of an interval inside $[a, b]$ is its length over $b - a$:
$$P(c < X < d) = \frac{d - c}{b - a}.$$
**Step:** Here $b - a = 8 - 2 = 6$, and the interval $(3, 4)$ lies inside $[2, 8]$ with length $4 - 3 = 1$.
**Step:** So $P(3 < X < 4) = \dfrac16$. A short interval gets a small share, even though it is in the middle of the range: with a flat density only the length matters.

---

:: id=continuous-uniform-10 kp=continuous-uniform d=3 section=continuous-uniform-sec2
? $X$ is uniformly distributed on $[0, 10]$. Find $P(-3 < X < 4)$, as a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The pdf of $X \sim U[0, 10]$ is $\dfrac{1}{10}$ on $[0, 10]$ and $0$ elsewhere. The probability of an event is the integral of the pdf over it, so only the part of the event inside $[0, 10]$ counts.
**Step:** The interval $(-3, 4)$ sticks out past the left end. Its overlap with the support is $[0, 4)$, since there is no density between $-3$ and $0$.
**Step:** Integrate over the overlap: $\displaystyle\int_0^4 \frac{1}{10}\,dx = \frac{4}{10} = \frac25$.
**Step:** Check: using the full length $4 - (-3) = 7$ would give $\frac{7}{10}$, too large, because it counts $3$ units where $X$ cannot be.

---

:: id=continuous-uniform-11 kp=continuous-uniform d=3 section=continuous-uniform-sec2
? A clock offset $X$ (in ms) is uniformly distributed on $[-5, 5]$. Find $P(2 < X < 8)$, as a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** For $X \sim U[a, b]$, the probability of an event is the length of its overlap with $[a, b]$, divided by $b - a$. Here $b - a = 10$, so the pdf is $\dfrac{1}{10}$ on $[-5, 5]$.
**Step:** The interval $(2, 8)$ sticks out past the right end. Its overlap with the support is $(2, 5]$, because the density is $0$ beyond $5$.
**Step:** The overlap has length $5 - 2 = 3$, so $P(2 < X < 8) = \dfrac{3}{10}$.
**Step:** Check: the answer equals $P(X > 2)$, which is right, since values above $5$ are impossible and so adding them to the event changes nothing.

---

:: id=continuous-uniform-12 kp=continuous-uniform d=3 section=continuous-uniform-sec2
? A thickness $T$ (in mm) is uniformly distributed on $[0.5, 3.5]$. Find $P(1.1 \le T \le 2.9)$. Give your answer as a decimal.

**Answer:** 0.6
**Tolerance:** 0.0005

**Solution:**
**Step:** For $T \sim U[a, b]$, $P(c \le T \le d) = \dfrac{d - c}{b - a}$ when $[c, d]$ lies inside $[a, b]$. Here $b - a = 3.5 - 0.5 = 3$.
**Step:** The interval $[1.1, 2.9]$ lies inside $[0.5, 3.5]$, and its length is $2.9 - 1.1 = 1.8$.
**Step:** So $P(1.1 \le T \le 2.9) = \dfrac{1.8}{3} = 0.6$.
**Step:** Check: the interval is centred at $2$, which is the centre of $[0.5, 3.5]$, and it covers a bit over half the length, so a probability of $0.6$ is reasonable.

---

:: id=continuous-uniform-13 kp=continuous-uniform d=4 section=continuous-uniform-sec2
? $X$ is uniformly distributed on $[-4, 8]$. Find $P(X < -2 \text{ or } X > 5)$, as a fraction.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** For $X \sim U[a, b]$ the probability of a set is the total length of its overlap with $[a, b]$ divided by $b - a$. Here $b - a = 12$, so the pdf is $\dfrac{1}{12}$.
**Step:** The event has two separate pieces, a left tail $[-4, -2)$ and a right tail $(5, 8]$. They do not overlap, so their probabilities add.
**Step:** The left tail has length $-2 - (-4) = 2$ and the right tail has length $8 - 5 = 3$. Together that is $5$ units out of $12$.
**Step:** So $P = \dfrac{5}{12}$. Check with the complement: the middle $[-2, 5]$ has length $7$, and $\dfrac{7}{12} + \dfrac{5}{12} = 1$.

---

:: id=continuous-uniform-14 kp=continuous-uniform d=4 section=continuous-uniform-sec3
? A bus arrives at a uniformly random time $X$ (in minutes) during a $20$-minute window $[0, 20]$. Find the probability that it arrives in the first $4$ minutes or after minute $15$, as a fraction.

**Answer:** \frac{9}{20}

**Solution:**
**Step:** For $X \sim U[0, 20]$ the pdf is $\dfrac{1}{20}$ on $[0, 20]$, and the probability of an event is the total length of its pieces over $20$.
**Step:** The event is "$X < 4$ or $X > 15$". Its two pieces, $[0, 4)$ and $(15, 20]$, cannot overlap, so the probabilities add.
**Step:** The first piece has length $4$ and the second has length $20 - 15 = 5$, for a total of $9$.
**Step:** So the probability is $\dfrac{9}{20}$. Check: the middle stretch $[4, 15]$ has length $11$, and $\dfrac{11}{20} + \dfrac{9}{20} = 1$.

---

:: id=continuous-uniform-15 kp=continuous-uniform d=1 section=continuous-uniform-sec3
? $X$ is uniformly distributed on $[0, 25]$. Find $P(X > 20)$, as a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** For $X \sim U[a, b]$, $P(X \ge c) = \dfrac{b - c}{b - a}$ when $c$ lies in $[a, b]$: the length from $c$ to the right end, over the whole length. Here $b - a = 25$.
**Step:** The piece above $20$ runs from $20$ to $25$, which has length $5$. A single point has no probability, so $>$ and $\ge$ agree.
**Step:** So $P(X > 20) = \dfrac{5}{25} = \dfrac15$.

---

:: id=continuous-uniform-16 kp=continuous-uniform d=1 section=continuous-uniform-sec3
? $Y$ is uniformly distributed on $[-9, -3]$. Find $P(Y > -7)$, as a fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** For $Y \sim U[a, b]$, $P(Y \ge c) = \dfrac{b - c}{b - a}$, the length above $c$ over the whole length. Here $a = -9$, $b = -3$, so $b - a = -3 - (-9) = 6$.
**Step:** The piece from $-7$ to $-3$ has length $-3 - (-7) = 4$.
**Step:** So $P(Y > -7) = \dfrac46 = \dfrac23$. Everything is negative, but only the lengths matter.

---

:: id=continuous-uniform-17 kp=continuous-uniform d=2 section=continuous-uniform-sec3
? A queue wait $X$ (in seconds) is uniformly distributed on $[1, 13]$. Find $P(X \ge 4)$, as a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$, so $P(X \ge c) = \displaystyle\int_c^b \frac{1}{b-a}\,dx = \dfrac{b - c}{b - a}$. Here $b - a = 12$.
**Step:** The piece from $4$ to $13$ has length $9$, so $P(X \ge 4) = \dfrac{9}{12} = \dfrac34$.
**Step:** Check with the complement: $P(X < 4) = \dfrac{4 - 1}{12} = \dfrac14$, and $\dfrac34 + \dfrac14 = 1$.

---

:: id=continuous-uniform-18 kp=continuous-uniform d=2 section=continuous-uniform-sec3
? A furnace temperature error $T$ (in $^\circ$C) is uniformly distributed on $[-2, 10]$. Find $P(T > 7)$, as a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** For $T \sim U[a, b]$, $P(T \ge c) = \dfrac{b - c}{b - a}$, the length from the cut-off to the right end over the total length. Here $b - a = 10 - (-2) = 12$.
**Step:** The piece from $7$ to $10$ has length $3$.
**Step:** So $P(T > 7) = \dfrac{3}{12} = \dfrac14$. Check: $7$ is three quarters of the way along $[-2, 10]$, since $-2 + \frac34 \cdot 12 = 7$, which leaves a quarter above it.

---

:: id=continuous-uniform-19 kp=continuous-uniform d=3 section=continuous-uniform-sec3
? $X$ is uniformly distributed on $[2, 12]$. Find $P(X \ge 11.5)$. Give your answer as a decimal.

**Answer:** 0.05
**Tolerance:** 0.0005

**Solution:**
**Step:** The pdf of $X \sim U[2, 12]$ is $\dfrac{1}{10}$ on $[2, 12]$. For a cut-off $c$ inside the interval, $P(X \ge c) = \dfrac{12 - c}{10}$, the length above $c$ over the total length.
**Step:** The piece from $11.5$ to $12$ has length $12 - 11.5 = 0.5$.
**Step:** So $P(X \ge 11.5) = \dfrac{0.5}{10} = 0.05$.
**Step:** Check with the complement: $P(X < 11.5) = \dfrac{9.5}{10} = 0.95$, and $0.05 + 0.95 = 1$. A thin sliver at the end carries a small probability.

---

:: id=continuous-uniform-20 kp=continuous-uniform d=3 section=continuous-uniform-sec3
? A drift $X$ is uniformly distributed on $[-2, 10]$. Find $P(X > 6.5)$, as a fraction.

**Answer:** \frac{7}{24}

**Solution:**
**Step:** For $X \sim U[a, b]$, $P(X \ge c) = \dfrac{b - c}{b - a}$. Here $a = -2$ and $b = 10$, so the whole length is $12$.
**Step:** The piece from $6.5$ to $10$ has length $10 - 6.5 = 3.5$.
**Step:** So $P(X > 6.5) = \dfrac{3.5}{12}$. Multiply the top and bottom by $2$ to clear the decimal: $\dfrac{7}{24}$.
**Step:** Check with the complement: $P(X < 6.5) = \dfrac{8.5}{12} = \dfrac{17}{24}$, and $\dfrac{7}{24} + \dfrac{17}{24} = 1$.

---

:: id=continuous-uniform-21 kp=continuous-uniform d=5 section=continuous-uniform-sec3
? $X$ is uniformly distributed on $[-7, 5]$. Find $P(X^2 > 9)$, as a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** For $X \sim U[a, b]$ the probability of a set is the total length of its overlap with $[a, b]$ over $b - a$. Here $b - a = 12$. Before using it we must turn the condition on $X^2$ into conditions on $X$ itself.
**Step:** $X^2 > 9$ means $|X| > 3$, that is $X < -3$ or $X > 3$. Squaring loses the sign, so both tails count.
**Step:** The left piece is $[-7, -3)$, of length $-3 - (-7) = 4$. The right piece is $(3, 5]$, clipped at $5$ because the density is $0$ beyond it, of length $5 - 3 = 2$.
**Step:** The two pieces do not overlap, so the lengths add to $6$ and $P(X^2 > 9) = \dfrac{6}{12} = \dfrac12$.
**Step:** Check with the complement: $X^2 \le 9$ means $-3 \le X \le 3$, which has length $6$, and $\frac{6}{12} + \frac{6}{12} = 1$.

---

:: id=continuous-uniform-22 kp=continuous-uniform d=5 section=continuous-uniform-sec2
? $X$ is uniformly distributed on $[-4, 6]$. Find $P(|X - 1| < 2)$, as a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** For $X \sim U[a, b]$ the probability of an interval inside $[a, b]$ is its length over $b - a$. Here $b - a = 10$. First we must rewrite the condition on $|X - 1|$ as an interval for $X$.
**Step:** $|X - 1| < 2$ means the distance from $X$ to $1$ is less than $2$. Equivalently $-2 < X - 1 < 2$, and adding $1$ throughout gives $-1 < X < 3$.
**Step:** Check that $(-1, 3)$ lies inside the support $[-4, 6]$: it does, so no clipping is needed.
**Step:** The interval has length $3 - (-1) = 4$, so $P(|X - 1| < 2) = \dfrac{4}{10} = \dfrac25$.
**Step:** Check: an interval of radius $2$ around $1$ always has length $4$ when it fits inside the support, and $4$ out of $10$ is $\frac25$.

---

:: id=continuous-uniform-23 kp=continuous-uniform d=4 section=continuous-uniform-sec3
? A phase error $X$ (in degrees) is uniformly distributed on $[-2.5, 7.5]$. Find $P(X < -1.5 \text{ or } X \ge 6)$. Give your answer as a decimal.

**Answer:** 0.25
**Tolerance:** 0.0005

**Solution:**
**Step:** For $X \sim U[a, b]$ the probability of an event is the total length of its pieces inside $[a, b]$ over $b - a$. Here $b - a = 7.5 - (-2.5) = 10$, so the pdf is $0.1$.
**Step:** The event has two disjoint pieces, a left tail $[-2.5, -1.5)$ and a right tail $[6, 7.5]$, so their probabilities add.
**Step:** The left tail has length $-1.5 - (-2.5) = 1$ and the right tail has length $7.5 - 6 = 1.5$, for a total of $2.5$.
**Step:** So $P = \dfrac{2.5}{10} = 0.25$. Check with the complement: the middle $[-1.5, 6)$ has length $7.5$, and $0.75 + 0.25 = 1$.

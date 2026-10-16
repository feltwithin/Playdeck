:: id=continuous-uniform-modeling-01 kp=continuous-uniform-modeling d=1 section=continuous-uniform-modeling-sec1
? A radio ad's length $X$ (in seconds) is uniformly distributed between $20$ and $50$. Find $P(X < 26)$, as a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Model the story: $X \sim U[20, 50]$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$.
**Step:** The total length is $50 - 20 = 30$, so the pdf is $\dfrac{1}{30}$ on $[20, 50]$.
**Step:** "Less than $26$" keeps the piece from $20$ up to $26$, of length $6$: $\displaystyle\int_{20}^{26}\frac{1}{30}\,dx = \frac{6}{30}$.
**Step:** So $P(X < 26) = \dfrac15$, a small share because $26$ is close to the left end.

---

:: id=continuous-uniform-modeling-02 kp=continuous-uniform-modeling d=1 section=continuous-uniform-modeling-sec1
? Lake samples are taken at depths uniformly distributed from $2$ feet to $14$ feet. Find the probability that a sample comes from a depth between $5$ and $9$ feet, as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Let $X$ be the depth in feet, so $X \sim U[2, 14]$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$.
**Step:** The whole range has length $14 - 2 = 12$, so the pdf is $\dfrac{1}{12}$.
**Step:** The interval $(5, 9)$ lies inside $[2, 14]$ and has length $4$, so $P(5 < X < 9) = \dfrac{4}{12}$.
**Step:** Simplify: $\dfrac{4}{12} = \dfrac13$. A third of the depth range gives a third of the probability.

---

:: id=continuous-uniform-modeling-03 kp=continuous-uniform-modeling d=1 section=continuous-uniform-modeling-sec1
? The lifetime $L$ of a battery (in hours) is uniformly distributed between $50$ and $250$. Find $P(L > 80)$, as a fraction.

**Answer:** \frac{17}{20}

**Solution:**
**Step:** Model: $L \sim U[50, 250]$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$. The total length is $250 - 50 = 200$.
**Step:** "More than $80$" keeps the piece from $80$ up to the right end $250$, which has length $250 - 80 = 170$.
**Step:** So $P(L > 80) = \dfrac{170}{200} = \dfrac{17}{20}$.
**Step:** Check with the complement: $P(L < 80) = \dfrac{30}{200} = \dfrac{3}{20}$, and $\dfrac{17}{20} + \dfrac{3}{20} = 1$.

---

:: id=continuous-uniform-modeling-04 kp=continuous-uniform-modeling d=2 section=continuous-uniform-modeling-sec1
? A bus waiting time $W$ (in minutes) is uniformly distributed between $0$ and $12.5$. Find $P(W < 3)$. Give your answer as a decimal.

**Answer:** 0.24
**Tolerance:** 0.0005

**Solution:**
**Step:** Model: $W \sim U[0, 12.5]$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$.
**Step:** The total length is $12.5 - 0 = 12.5$, so the pdf is $\dfrac{1}{12.5} = 0.08$ on $[0, 12.5]$.
**Step:** The piece below $3$ runs from $0$ to $3$, so $P(W < 3) = \dfrac{3}{12.5}$.
**Step:** Divide: $\dfrac{3}{12.5} = 0.24$.

---

:: id=continuous-uniform-modeling-05 kp=continuous-uniform-modeling d=2 section=continuous-uniform-modeling-sec1
? A call centre's hold time $T$ (in minutes) is uniformly distributed between $4$ and $9$. Find $P(T \le 5.5)$. Give your answer as a decimal.

**Answer:** 0.3
**Tolerance:** 0.0005

**Solution:**
**Step:** Model: $T \sim U[4, 9]$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$.
**Step:** The total length is $9 - 4 = 5$.
**Step:** The piece up to $5.5$ starts at the left end $4$, so its length is $5.5 - 4 = 1.5$ and $P(T \le 5.5) = \dfrac{1.5}{5}$.
**Step:** Divide: $\dfrac{1.5}{5} = 0.3$.

---

:: id=continuous-uniform-modeling-06 kp=continuous-uniform-modeling d=3 section=continuous-uniform-modeling-sec1
? A temperature error $E$ (in $^\circ$C) is uniformly distributed between $-10$ and $14$. Find $P(-7 < E < 8)$, as a fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Model: $E \sim U[-10, 14]$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$.
**Step:** The total length is $14 - (-10) = 24$.
**Step:** The interval $(-7, 8)$ lies inside $[-10, 14]$. Its length is $8 - (-7) = 15$; subtracting a negative end adds.
**Step:** So $P(-7 < E < 8) = \dfrac{15}{24} = \dfrac58$.

---

:: id=continuous-uniform-modeling-07 kp=continuous-uniform-modeling d=3 section=continuous-uniform-modeling-sec1
? A random time $X$ (in seconds) is uniformly distributed between $0$ and $30$. Find the probability that $X$ is within $5$ seconds of $12$, that is $P(|X - 12| < 5)$, as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Model: $X \sim U[0, 30]$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$.
**Step:** Rewrite the absolute value as an interval: $|X - 12| < 5$ means $-5 < X - 12 < 5$, so $7 < X < 17$.
**Step:** That interval lies inside $[0, 30]$ and has length $17 - 7 = 10$, so the probability is $\dfrac{10}{30}$.
**Step:** Simplify: $P(|X - 12| < 5) = \dfrac13$.

---

:: id=continuous-uniform-modeling-08 kp=continuous-uniform-modeling d=4 section=continuous-uniform-modeling-sec1
? $X$ is uniformly distributed between $-1$ and $5$. Find $P(X^2 > 9)$, as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Model: $X \sim U[-1, 5]$, so the total length is $5 - (-1) = 6$. For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part of the event inside $[a, b]$ divided by $b - a$.
**Step:** Solve the condition: $X^2 > 9$ means $X > 3$ or $X < -3$.
**Step:** Only the part inside $[-1, 5]$ has density. $X < -3$ is entirely outside, so it contributes $0$, and $X > 3$ keeps the piece from $3$ to $5$, of length $2$.
**Step:** So $P(X^2 > 9) = \dfrac{2}{6} = \dfrac13$.

---

:: id=continuous-uniform-modeling-09 kp=continuous-uniform-modeling d=1 section=continuous-uniform-modeling-sec2
? In an orchard the tree heights are uniformly distributed between $4$ m and $12$ m. Find the mean height, in metres.

**Answer:** 8

**Solution:**
**Step:** Let $H$ be the height, so $H \sim U[4, 12]$. For $X \sim U[a, b]$ the mean is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** Substitute the two ends: $E[H] = \dfrac{4 + 12}{2}$.
**Step:** The sum is $16$ and half of it is $8$.
**Step:** So the mean height is $8$ m, halfway between the shortest and tallest trees.

---

:: id=continuous-uniform-modeling-10 kp=continuous-uniform-modeling d=1 section=continuous-uniform-modeling-sec2
? A delivery takes a uniformly random time between $15$ and $40$ minutes. Find the expected delivery time, as a decimal.

**Answer:** 27.5
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $T$ be the time in minutes, so $T \sim U[15, 40]$. For $X \sim U[a, b]$ the mean is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** Substitute: $E[T] = \dfrac{15 + 40}{2} = \dfrac{55}{2}$.
**Step:** Divide: $\dfrac{55}{2} = 27.5$.
**Step:** The expected time is $27.5$ minutes, which lies between the ends as a mean must.

---

:: id=continuous-uniform-modeling-11 kp=continuous-uniform-modeling d=1 section=continuous-uniform-modeling-sec2
? A voltage reading is uniformly distributed between $-3$ V and $9$ V. Find the mean reading, in volts.

**Answer:** 3

**Solution:**
**Step:** Let $V$ be the reading, so $V \sim U[-3, 9]$. For $X \sim U[a, b]$ the mean is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** Substitute, keeping the sign: $E[V] = \dfrac{-3 + 9}{2}$.
**Step:** The sum is $6$ and half of it is $3$.
**Step:** The mean is $3$ V, right of $0$ because the interval reaches further above $0$ than below.

---

:: id=continuous-uniform-modeling-12 kp=continuous-uniform-modeling d=2 section=continuous-uniform-modeling-sec2
? A drone's east-west position $X$ (in metres) is uniformly distributed between $-8.5$ and $-2$. Find $E[X]$, as a decimal.

**Answer:** -5.25
**Tolerance:** 0.0005

**Solution:**
**Step:** Model: $X \sim U[-8.5, -2]$. For $X \sim U[a, b]$ the mean is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** Substitute: $E[X] = \dfrac{-8.5 + (-2)}{2} = \dfrac{-10.5}{2}$.
**Step:** Divide: $\dfrac{-10.5}{2} = -5.25$.
**Step:** Check: $-5.25$ lies between $-8.5$ and $-2$, and it is exactly halfway: $-8.5 + 3.25 = -5.25$ and $-2 - 3.25 = -5.25$.

---

:: id=continuous-uniform-modeling-13 kp=continuous-uniform-modeling d=3 section=continuous-uniform-modeling-sec2
? A wait is uniformly distributed on an interval whose smallest value is $4$ minutes. Its mean is $9$ minutes. Find the largest value, in minutes.

**Answer:** 14

**Solution:**
**Step:** Let the wait be $X \sim U[4, b]$ with $b$ unknown. For $X \sim U[a, b]$ the mean is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** Set up the equation using the given mean: $\dfrac{4 + b}{2} = 9$.
**Step:** Multiply by $2$: $4 + b = 18$, so $b = 14$.
**Step:** Check: the midpoint of $[4, 14]$ is $\dfrac{4 + 14}{2} = 9$, as given.

---

:: id=continuous-uniform-modeling-14 kp=continuous-uniform-modeling d=3 section=continuous-uniform-modeling-sec2
? A uniform variable lives on an interval of length $10$ and has mean $3$. Find the smallest value of the interval.

**Answer:** -2

**Solution:**
**Step:** Write the interval as $[a, a + 10]$, since its length is $10$. For $X \sim U[a, b]$ the mean is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** The mean is $\dfrac{a + (a + 10)}{2} = a + 5$, and this equals $3$.
**Step:** Subtract $5$ from both sides to isolate the left end: $a = 3 - 5 = -2$.
**Step:** Check: the interval is $[-2, 8]$, whose midpoint is $3$ and whose length is $10$.

---

:: id=continuous-uniform-modeling-15 kp=continuous-uniform-modeling d=4 section=continuous-uniform-modeling-sec2
? $X$ is uniformly distributed on $[2, b]$, and $P(X < 6) = 0.4$. Find $E[X]$.

**Answer:** 7

**Solution:**
**Step:** The interval is $[2, b]$, so $P(X < 6) = \dfrac{6 - 2}{b - 2}$. For $X \sim U[a, b]$ the mean is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** Set the probability equal to $0.4$: $\dfrac{4}{b - 2} = 0.4$, so $b - 2 = 10$ and $b = 12$.
**Step:** Now use the midpoint of $[2, 12]$: $E[X] = \dfrac{2 + 12}{2} = 7$.
**Step:** Check: $P(X < 6) = \dfrac{4}{10} = 0.4$, as given.

---

:: id=continuous-uniform-modeling-16 kp=continuous-uniform-modeling d=5 section=continuous-uniform-modeling-sec2
? $X$ is uniformly distributed on $[a, b]$ with $E[X] = 10$ and $P(X < 7) = 0.3$. Find $b$, as a decimal.

**Answer:** 17.5
**Tolerance:** 0.0005

**Solution:**
**Step:** Two facts about $[a, b]$: the mean gives $\dfrac{a + b}{2} = 10$, so $a + b = 20$, and the probability gives $\dfrac{7 - a}{b - a} = 0.3$.
**Step:** Replace $b$ by $20 - a$ in the second equation: $b - a = 20 - 2a$, so $7 - a = 0.3(20 - 2a) = 6 - 0.6a$.
**Step:** Collect the terms in $a$: $7 - 6 = 0.4a$, so $1 = 0.4a$ and $a = 2.5$.
**Step:** Go back to $a + b = 20$ to get the endpoint asked for: $b = 20 - 2.5 = 17.5$.
**Step:** Check: the interval $[2.5, 17.5]$ has midpoint $10$, and $P(X < 7) = \dfrac{4.5}{15} = 0.3$.

---

:: id=continuous-uniform-modeling-17 kp=continuous-uniform-modeling d=1 section=continuous-uniform-modeling-sec3
? The time a visitor spends in a gift shop is uniformly distributed between $2$ and $8$ minutes. Find the variance of the time, in minutes squared.

**Answer:** 3

**Solution:**
**Step:** Let $T \sim U[2, 8]$. For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units, and the standard deviation is its square root.
**Step:** The width is $8 - 2 = 6$.
**Step:** Square it and divide by $12$: $\operatorname{Var}[T] = \dfrac{6^2}{12} = \dfrac{36}{12}$.
**Step:** So the variance is $3$ minutes squared.

---

:: id=continuous-uniform-modeling-18 kp=continuous-uniform-modeling d=2 section=continuous-uniform-modeling-sec3
? A train's arrival time relative to the timetable is uniformly distributed from $4$ minutes early to $6$ minutes late. Counting late as positive, find the variance of the arrival time, as a fraction.

**Answer:** \frac{25}{3}

**Solution:**
**Step:** Counting late as positive, early is negative, so $X \sim U[-4, 6]$. For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units, and the standard deviation is its square root.
**Step:** The width is $6 - (-4) = 10$.
**Step:** $\operatorname{Var}[X] = \dfrac{10^2}{12} = \dfrac{100}{12}$.
**Step:** Simplify: $\dfrac{100}{12} = \dfrac{25}{3}$ minutes squared, about $8.33$.

---

:: id=continuous-uniform-modeling-19 kp=continuous-uniform-modeling d=2 section=continuous-uniform-modeling-sec3
? A repair takes a uniformly random time between $2.5$ and $6$ hours. Find the variance of the repair time, as a fraction.

**Answer:** \frac{49}{48}

**Solution:**
**Step:** Let $X \sim U[2.5, 6]$. For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units, and the standard deviation is its square root.
**Step:** The width is $6 - 2.5 = 3.5$, and $3.5^2 = 12.25$.
**Step:** $\operatorname{Var}[X] = \dfrac{12.25}{12} = \dfrac{49/4}{12}$.
**Step:** Simplify: $\dfrac{49}{4 \cdot 12} = \dfrac{49}{48}$ hours squared, about $1.02$.

---

:: id=continuous-uniform-modeling-20 kp=continuous-uniform-modeling d=2 section=continuous-uniform-modeling-sec3
? A random number $X$ is uniformly distributed on $[0, 5]$. Find $\operatorname{Var}[X]$, to $3$ decimal places.

**Answer:** 2.083
**Tolerance:** 0.0005

**Solution:**
**Step:** Model: $X \sim U[0, 5]$. For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units, and the standard deviation is its square root.
**Step:** The width is $5$, so $\operatorname{Var}[X] = \dfrac{5^2}{12} = \dfrac{25}{12}$.
**Step:** Divide: $\dfrac{25}{12} = 2.08333\ldots$
**Step:** Rounded to $3$ decimal places, the variance is $2.083$.

---

:: id=continuous-uniform-modeling-21 kp=continuous-uniform-modeling d=3 section=continuous-uniform-modeling-sec3
? The time to fill an order is uniformly distributed between $3$ and $15$ minutes. Find the standard deviation of the time, in minutes, to $3$ decimal places.

**Answer:** 3.464
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X \sim U[3, 15]$. For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units, and the standard deviation is its square root.
**Step:** The width is $15 - 3 = 12$, so $\operatorname{Var}[X] = \dfrac{12^2}{12} = 12$.
**Step:** The standard deviation is the square root of the variance: $\sigma = \sqrt{12}$.
**Step:** Evaluate: $\sqrt{12} \approx 3.464$ minutes.

---

:: id=continuous-uniform-modeling-22 kp=continuous-uniform-modeling d=3 section=continuous-uniform-modeling-sec3
? A sensor's offset is uniformly distributed between $-7$ and $2$. Find the variance of the offset, as a decimal.

**Answer:** 6.75
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X \sim U[-7, 2]$. For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units, and the standard deviation is its square root.
**Step:** The width is $2 - (-7) = 9$, so the square is $81$.
**Step:** $\operatorname{Var}[X] = \dfrac{81}{12} = 6.75$.
**Step:** The location does not matter, only the width: $U[0, 9]$ has the same variance.

---

:: id=continuous-uniform-modeling-23 kp=continuous-uniform-modeling d=4 section=continuous-uniform-modeling-sec3
? A uniform variable has smallest value $1$ and variance $12$. Find its largest value.

**Answer:** 13

**Solution:**
**Step:** Write $X \sim U[1, b]$ with $b > 1$. For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units, and the standard deviation is its square root.
**Step:** Set the formula equal to the given variance: $\dfrac{(b - 1)^2}{12} = 12$.
**Step:** Multiply by $12$: $(b - 1)^2 = 144$, so $b - 1 = 12$ (the width is positive, so we ignore $-12$).
**Step:** Then $b = 13$. Check: $\dfrac{12^2}{12} = 12$.

---

:: id=continuous-uniform-modeling-24 kp=continuous-uniform-modeling d=5 section=continuous-uniform-modeling-sec3
? $X$ is uniformly distributed on $[a, b]$ with mean $10$ and variance $3$. Find the larger endpoint $b$.

**Answer:** 13

**Solution:**
**Step:** The mean gives $\dfrac{a + b}{2} = 10$, so $a + b = 20$.
**Step:** The variance gives $\dfrac{(b - a)^2}{12} = 3$, so $(b - a)^2 = 36$ and $b - a = 6$, because $b > a$.
**Step:** Add the equations $a + b = 20$ and $b - a = 6$: the $a$ terms cancel and $2b = 26$, so $b = 13$.
**Step:** Subtract them instead to find the other end: $2a = 14$, so $a = 7$.
**Step:** Check: the midpoint of $[7, 13]$ is $10$, and the variance is $\dfrac{6^2}{12} = 3$.

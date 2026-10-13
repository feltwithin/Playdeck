:: id=discrete-uniform-01 kp=discrete-uniform d=1 section=discrete-uniform-sec1
? Let $X \sim U\{1, 2, \dots, 8\}$. Find $P(X = 5)$.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** A uniform variable gives every value in its set the same probability, $\dfrac{1}{|S|}$, so the first job is to count the values in $S$.
**Step:** The values are the consecutive integers from $1$ to $8$, so $|S| = 8 - 1 + 1 = 8$.
**Step:** The value $5$ is in $S$, so $P(X = 5) = \dfrac{1}{8}$. Any other value of $S$ would have given the same answer.

---

:: id=discrete-uniform-02 kp=discrete-uniform d=1 section=discrete-uniform-sec1
? Let $X \sim U\{3, 5, 8, 13\}$. Find $P(X = 8)$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The values are not consecutive, so the formula $b - a + 1$ does not apply. We simply count the values in the list.
**Step:** The list $3, 5, 8, 13$ has $4$ values, so $|S| = 4$ and each value has probability $\dfrac14$.
**Step:** $8$ is one of the listed values, so $P(X = 8) = \dfrac{1}{4}$.

---

:: id=discrete-uniform-03 kp=discrete-uniform d=2 section=discrete-uniform-sec1
? A sensor ID is drawn at random from $X \sim U\{20, 21, \dots, 59\}$. Find $P(X = 33)$.

**Answer:** \frac{1}{40}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** Every ID is equally likely, so we need the number of IDs. They are consecutive integers from $20$ to $59$.
**Step:** $|S| = 59 - 20 + 1 = 40$. The $+1$ is needed because $20$ is counted as well.
**Step:** The ID $33$ is in the set, so $P(X = 33) = \dfrac{1}{40}$.

---

:: id=discrete-uniform-04 kp=discrete-uniform d=2 section=discrete-uniform-sec1
? Let $X \sim U\{-3, -2, \dots, 6\}$. Find $P(X = 0)$.

**Answer:** \frac{1}{10}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The set runs from $-3$ up to $6$ in steps of $1$, and it contains $0$ and the negative values. We count them with $b - a + 1$.
**Step:** $|S| = 6 - (-3) + 1 = 10$. Be careful with the double negative: subtracting $-3$ adds $3$.
**Step:** $0$ is in $S$, so $P(X = 0) = \dfrac{1}{10}$.

---

:: id=discrete-uniform-05 kp=discrete-uniform d=1 section=discrete-uniform-sec1
? Let $X \sim U\{2, 4, 6, 8, 10, 12\}$. Find $P(X = 6)$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The values step by $2$, so they are not consecutive integers and we count them directly.
**Step:** The list $2, 4, 6, 8, 10, 12$ has $6$ values, so each has probability $\dfrac16$.
**Step:** $6$ is in the list, so $P(X = 6) = \dfrac{1}{6}$.

---

:: id=discrete-uniform-06 kp=discrete-uniform d=2 section=discrete-uniform-sec1
? Let $X \sim U\{10, 11, \dots, 30\}$. Find $P(X = 35)$.

**Answer:** 0

**Solution:**
**Step:** Recall the PMF of a discrete uniform variable on a set $S$:
$$f(x) = \begin{cases} \dfrac{1}{|S|} & x \in S,\\[4pt] 0 & x \notin S.\end{cases}$$
**Step:** The PMF of a uniform variable is $\dfrac{1}{|S|}$ only for values inside $S$, and $0$ for everything else. So before using $\tfrac{1}{|S|}$ we must check that the value is in $S$.
**Step:** $S$ contains the integers from $10$ to $30$. The value $35$ is larger than $30$, so it is not in $S$.
**Step:** Therefore $P(X = 35) = 0$. This is not a counting mistake: the variable simply can never take that value.

---

:: id=discrete-uniform-07 kp=discrete-uniform d=2 section=discrete-uniform-sec1
? A test rig picks one of its channels at random, with none favoured. The channels are numbered $41$ to $90$. What is the probability that it picks channel $60$?

**Answer:** \frac{1}{50}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** Let $X$ be the channel number. The choice is finite and no channel is favoured, so $X \sim U\{41, 42, \dots, 90\}$.
**Step:** The number of channels is $|S| = 90 - 41 + 1 = 50$.
**Step:** Channel $60$ is one of them, so $P(X = 60) = \dfrac{1}{50}$.

---

:: id=discrete-uniform-08 kp=discrete-uniform d=1 section=discrete-uniform-sec2
? Let $X \sim U\{1, 4, 6, 7, 10, 12\}$. Find $P(X > 6)$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|},$$
the number of values that fit the event, over the total number of values.
**Step:** For a uniform variable, a probability is the number of values that fit the event, divided by $|S|$. Here $|S| = 6$, because the list has six values.
**Step:** The event is $X > 6$, and the sign is strict, so $6$ does not count. The values that fit are $7, 10, 12$, which is $3$ values.
**Step:** $P(X > 6) = \dfrac{3}{6} = \dfrac{1}{2}$.

---

:: id=discrete-uniform-09 kp=discrete-uniform d=2 section=discrete-uniform-sec2
? Let $X \sim U\{1, 2, \dots, 30\}$. Find $P(X \le 8)$.

**Answer:** \frac{4}{15}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The set has $|S| = 30 - 1 + 1 = 30$ values, each with probability $\dfrac{1}{30}$.
**Step:** The event is $X \le 8$, and "at most" includes $8$. The values that fit are $1, 2, \dots, 8$, which is $8$ values.
**Step:** Add up the probabilities: $P(X \le 8) = \dfrac{8}{30} = \dfrac{4}{15}$.

---

:: id=discrete-uniform-10 kp=discrete-uniform d=2 section=discrete-uniform-sec2
? Let $X \sim U\{10, 11, \dots, 49\}$. Find $P(X \ge 35)$.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** First count the values: $|S| = 49 - 10 + 1 = 40$, so each has probability $\dfrac{1}{40}$.
**Step:** The event $X \ge 35$ includes $35$ itself. The values that fit are $35, 36, \dots, 49$, and there are $49 - 35 + 1 = 15$ of them.
**Step:** $P(X \ge 35) = \dfrac{15}{40} = \dfrac{3}{8}$.

---

:: id=discrete-uniform-11 kp=discrete-uniform d=2 section=discrete-uniform-sec2
? Let $X \sim U\{-5, -4, \dots, 4\}$. Find $P(X < 0)$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** Count the values: $|S| = 4 - (-5) + 1 = 10$, so each has probability $\dfrac{1}{10}$.
**Step:** The event $X < 0$ is strict, so $0$ is left out. The values that fit are $-5, -4, -3, -2, -1$, which is $5$ values.
**Step:** $P(X < 0) = \dfrac{5}{10} = \dfrac{1}{2}$. The set has as many negative values as non-negative ones, so one half makes sense.

---

:: id=discrete-uniform-12 kp=discrete-uniform d=1 section=discrete-uniform-sec2
? Let $X \sim U\{3, 6, 9, 12, 15\}$. Find $P(X \ge 9)$.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The list has $5$ values, so $|S| = 5$ and each value has probability $\dfrac15$.
**Step:** "At least $9$" includes $9$ itself. The values that fit are $9, 12, 15$, which is $3$ values.
**Step:** $P(X \ge 9) = 3 \cdot \dfrac{1}{5} = \dfrac{3}{5}$.

---

:: id=discrete-uniform-13 kp=discrete-uniform d=3 section=discrete-uniform-sec2
? Let $X \sim U\{100, 101, \dots, 199\}$. Find $P(X > 172)$. Give a decimal.

**Answer:** 0.27

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** Count the values: $|S| = 199 - 100 + 1 = 100$, so each value has probability $\dfrac{1}{100}$.
**Step:** The event is $X > 172$, which is strict, so the first value that counts is $173$. The values that fit are $173, 174, \dots, 199$.
**Step:** There are $199 - 173 + 1 = 27$ of them. A common slip is to compute $199 - 172 = 27$ and be right by luck, but only because $172$ is excluded. With "$\ge 172$" the count would be $28$.
**Step:** $P(X > 172) = \dfrac{27}{100} = 0.27$.

---

:: id=discrete-uniform-14 kp=discrete-uniform d=3 section=discrete-uniform-sec2
? Let $X \sim U\{-10, -9, \dots, 10\}$. Find $P(X \ge -3)$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The set runs from $-10$ to $10$, so $|S| = 10 - (-10) + 1 = 21$. The value $0$ is included, which is why the count is $21$ and not $20$.
**Step:** The event $X \ge -3$ includes $-3$. The values that fit run from $-3$ up to $10$.
**Step:** The count is $10 - (-3) + 1 = 14$.
**Step:** $P(X \ge -3) = \dfrac{14}{21} = \dfrac{2}{3}$. As a check, the values left out are $-10, \dots, -4$, which is $7$, and $\dfrac{21 - 7}{21} = \dfrac23$.

---

:: id=discrete-uniform-15 kp=discrete-uniform d=2 section=discrete-uniform-sec3
? Let $X \sim U\{1, 2, 4, 7, 8, 11, 13\}$. Find $P(2 < X < 11)$.

**Answer:** \frac{3}{7}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The list has $7$ values, so $|S| = 7$ and each value has probability $\dfrac17$.
**Step:** Both signs are strict, so $2$ and $11$ are both left out. The values strictly between them are $4, 7, 8$.
**Step:** That is $3$ values, so $P(2 < X < 11) = \dfrac{3}{7}$.

---

:: id=discrete-uniform-16 kp=discrete-uniform d=3 section=discrete-uniform-sec3
? Let $X \sim U\{1, 2, \dots, 40\}$. Find $P(8 \le X < 20)$.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** $|S| = 40 - 1 + 1 = 40$, so each value has probability $\dfrac{1}{40}$.
**Step:** The left end is $8 \le X$, which includes $8$. The right end is $X < 20$, which leaves out $20$, so the largest value that counts is $19$.
**Step:** The values are $8, 9, \dots, 19$, which is $19 - 8 + 1 = 12$ values.
**Step:** $P(8 \le X < 20) = \dfrac{12}{40} = \dfrac{3}{10}$. Reading the two ends separately is what keeps the count right when the signs differ.

---

:: id=discrete-uniform-17 kp=discrete-uniform d=3 section=discrete-uniform-sec3
? Let $X \sim U\{0, 1, \dots, 99\}$. Find $P(25 < X \le 60)$. Give a decimal.

**Answer:** 0.35

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** The set starts at $0$, so $|S| = 99 - 0 + 1 = 100$, and each value has probability $\dfrac{1}{100}$.
**Step:** The left end $25 < X$ leaves out $25$, so the first value that counts is $26$. The right end $X \le 60$ includes $60$.
**Step:** The values are $26, 27, \dots, 60$, which is $60 - 26 + 1 = 35$ values.
**Step:** $P(25 < X \le 60) = \dfrac{35}{100} = 0.35$. A quick check: $60 - 25 = 35$ also works when exactly one end is excluded.

---

:: id=discrete-uniform-18 kp=discrete-uniform d=3 section=discrete-uniform-sec3
? Let $X \sim U\{5, 6, \dots, 44\}$. Find $P(10 \le X \le 29)$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** $|S| = 44 - 5 + 1 = 40$, so each value has probability $\dfrac{1}{40}$.
**Step:** Both ends use "$\le$", so both $10$ and $29$ count. The values are $10, 11, \dots, 29$.
**Step:** That is $29 - 10 + 1 = 20$ values. Both ends are kept, so we add $1$.
**Step:** $P(10 \le X \le 29) = \dfrac{20}{40} = \dfrac{1}{2}$.

---

:: id=discrete-uniform-19 kp=discrete-uniform d=2 section=discrete-uniform-sec3
? Let $X \sim U\{2, 3, 5, 8, 9, 12, 14, 15\}$. Find $P(3 \le X \le 12)$.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** There are $8$ values in the list, so $|S| = 8$ and each has probability $\dfrac18$.
**Step:** Both ends include their value, so we keep $3$ and $12$. The values of the list from $3$ to $12$ are $3, 5, 8, 9, 12$.
**Step:** That is $5$ values. Note that $4, 6, 7, 10, 11$ are not in the list, so they are not counted.
**Step:** $P(3 \le X \le 12) = \dfrac{5}{8}$.

---

:: id=discrete-uniform-20 kp=discrete-uniform d=3 section=discrete-uniform-sec3
? Let $X \sim U\{-8, -7, \dots, 11\}$. Find $P(-3 < X \le 4)$.

**Answer:** \frac{7}{20}

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, a+1, \dots, b.$$
**Step:** $|S| = 11 - (-8) + 1 = 20$, so each value has probability $\dfrac{1}{20}$.
**Step:** The left end is strict, so $-3$ is left out and the first value is $-2$. The right end includes $4$.
**Step:** The values are $-2, -1, 0, 1, 2, 3, 4$, which is $4 - (-2) + 1 = 7$ values. The $0$ in the middle counts as a value.
**Step:** $P(-3 < X \le 4) = \dfrac{7}{20}$.

---

:: id=discrete-uniform-32 kp=discrete-uniform d=5 section=discrete-uniform-sec3
? Let $X \sim U\{-250, -249, \dots, 249\}$. Find $P(-100 \le X < 75)$. Give a decimal.

**Answer:** 0.35

**Solution:**
**Step:** Recall the discrete uniform distribution on the consecutive integers $a, a+1, \dots, b$:
$$|S| = b - a + 1, \qquad P(X = x) = \frac{1}{|S|}.$$
**Step:** The set runs from $-250$ to $249$. Count it with $b - a + 1$.
**Step:** $|S| = 249 - (-250) + 1 = 500$, so each value has probability $\dfrac{1}{500}$.
**Step:** The left end $-100 \le X$ includes $-100$. The right end $X < 75$ leaves out $75$, so the largest value is $74$.
**Step:** The values run from $-100$ to $74$, so there are $74 - (-100) + 1 = 175$ of them.
**Step:** $P(-100 \le X < 75) = \dfrac{175}{500} = 0.35$. As a check, the interval is about $175$ wide out of a total width of $500$, which is $0.35$.

---

:: id=discrete-uniform-33 kp=discrete-uniform d=4 section=discrete-uniform-sec2
? Let $X \sim U\{-40, -39, \dots, 215\}$. Find $P(X > 100)$.

**Answer:** \frac{115}{256}

**Solution:**
**Step:** Recall the discrete uniform distribution on the consecutive integers $a, a+1, \dots, b$:
$$|S| = b - a + 1, \qquad P(X = x) = \frac{1}{|S|}.$$
**Step:** Count the values: $|S| = 215 - (-40) + 1 = 256$.
**Step:** The event is strict, so $100$ is left out and the values are $101, 102, \dots, 215$.
**Step:** The count is $215 - 101 + 1 = 115$.
**Step:** $P(X > 100) = \dfrac{115}{256}$. This fraction cannot be reduced because $256$ is a power of $2$ and $115$ is odd.

---

:: id=discrete-uniform-34 kp=discrete-uniform d=2 section=discrete-uniform-sec3
? Fill in the count. For $X \sim U\{1, 2, \dots, 20\}$, write $P(6 \le X \le 15)$ as a fraction.

**Template:** $P(6 \le X \le 15) = \dfrac{\blank{10}}{\blank{20}}$

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** The denominator is the number of values in the support: $|S| = 20 - 1 + 1 = 20$.
**Step:** The numerator is the number of values that fit $6 \le X \le 15$. Both ends are included, so it is $15 - 6 + 1 = 10$.
**Step:** The probability is $\dfrac{10}{20} = \dfrac12$.

---

:: id=discrete-uniform-35 kp=discrete-uniform d=2 section=discrete-uniform-sec2
? Fill in the count. For $X \sim U\{4, 5, \dots, 23\}$, write $P(X \ge 15)$ as a fraction.

**Template:** $P(X \ge 15) = \dfrac{\blank{9}}{\blank{20}}$

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** The denominator is $|S| = 23 - 4 + 1 = 20$, because the set runs over the consecutive integers $4$ to $23$.
**Step:** The numerator counts the values $15, 16, \dots, 23$, which is $23 - 15 + 1 = 9$.
**Step:** So $P(X \ge 15) = \dfrac{9}{20}$.

---

:: id=discrete-uniform-36 kp=discrete-uniform d=2 section=discrete-uniform-sec1
? Let $X \sim U\{1, 2, 3, 4, 5\}$. Draw the PMF as points. The points for $x = 1$ and $x = 2$ are drawn. Add the points for $x = 3, 4, 5$.

**Plot:** x 0 to 6 step 1 "x"; y 0 to 0.5 step 0.1 "f(x)"; given (1,0.2) (2,0.2)
**Answer:** (3,0.2) (4,0.2) (5,0.2)

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}.$$
**Step:** The set has $5$ values, so every value has probability $\dfrac{1}{5} = 0.2$. The drawn points at $x = 1$ and $x = 2$ confirm this.
**Step:** A uniform PMF is flat, so the point above each of $x = 3, 4, 5$ is at the same height $0.2$.
**Step:** Place the three points at height $0.2$. The check is that the five heights add to $5 \times 0.2 = 1$.

---

:: id=discrete-uniform-37 kp=discrete-uniform d=3 section=discrete-uniform-sec1
? Let $X \sim U\{1, 2, \dots, 8\}$. Draw the PMF as points. The points for $x = 1$ and $x = 2$ are drawn. Add the points for $x = 3, 4, 5, 6$.

**Plot:** x 0 to 9 step 1 "x"; y 0 to 0.25 step 0.025 "f(x)"; given (1,0.125) (2,0.125)
**Answer:** (3,0.125) (4,0.125) (5,0.125) (6,0.125)

**Solution:**
**Step:** Recall the discrete uniform distribution. If $X$ takes each of the $|S|$ values in a set $S$ with equal probability, then
$$P(X = x) = \frac{1}{|S|}.$$
**Step:** There are $8$ values, so each has probability $\dfrac18 = 0.125$. The points that are already drawn are at that height.
**Step:** The uniform PMF is flat, so every other point sits at the same height $0.125$.
**Step:** Place points at $(3, 0.125)$, $(4, 0.125)$, $(5, 0.125)$ and $(6, 0.125)$.
**Step:** Check: eight points of height $0.125$ add to $1$, as a PMF must.

---

:: id=discrete-uniform-38 kp=discrete-uniform d=4 section=discrete-uniform-sec3
? Given $X \sim U\{-25, -24, \dots, 40\}$, compute $P(-7 \le X < 18)$.

**Answer:** \frac{25}{66}

**Solution:**
**Step:** For a discrete uniform variable, $P(X \in A) = \dfrac{|A|}{|S|}$, so we count the whole set and then the values in the event.
**Step:** The set runs from $-25$ to $40$, so $|S| = 40 - (-25) + 1 = 66$. The $+1$ counts both ends, and $0$ is included automatically.
**Step:** Read each end on its own. The left end has $\le$, so $-7$ is kept. The right end has $<$, so $18$ is left out and the last value is $17$.
**Step:** The values $-7, -6, \dots, 17$ number $17 - (-7) + 1 = 25$. So $P(-7 \le X < 18) = \dfrac{25}{66}$, which does not simplify.

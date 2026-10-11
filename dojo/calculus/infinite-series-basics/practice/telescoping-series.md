:: id=telescoping-series-03 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+2)}$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The denominator is a product of two factors $2$ apart, so use partial fractions: $\frac{1}{n(n+2)} = \frac12\left(\frac1n - \frac1{n+2}\right)$.
**Step:** Write the first several terms with the $\frac12$ factored out: $(1 - \frac13) + (\frac12 - \frac14) + (\frac13 - \frac15) + (\frac14 - \frac16) + \cdots$.
**Step:** Here $\frac13$ cancels against $\frac13$, $\frac14$ against $\frac14$, and so on, but the two chains are offset by one, so they never fully meet.
**Step:** The survivors are the two front pieces and the two tail pieces: $S_N = \frac12\left(1 + \frac12 - \frac{1}{N+1} - \frac{1}{N+2}\right)$.
**Step:** Let $N \to \infty$: both tail fractions have growing denominators, so they tend to $0$. The sum is $\frac12\left(1 + \frac12\right) = \frac12 \cdot \frac32 = \frac34$.

---

:: id=telescoping-series-11 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=3}^{\infty} \frac{1}{n(n-1)}$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The denominator factors as $(n-1)n$, so split: $\dfrac{1}{n(n-1)} = \dfrac{1}{n-1} - \dfrac1n$.
**Step:** This is the telescoping shape $c_{n-1} - c_n$ with $c_n = \frac1n$; adding the first terms cancels the interior pieces.
**Step:** Starting at $n = 3$, the first piece is $\frac{1}{2}$ and the last is $\frac{1}{N}$, so $S_N = \dfrac12 - \dfrac1N$.
**Step:** Let $N \to \infty$: the denominator $N$ grows without bound, so $\dfrac1N \to 0$.
**Step:** Hence $S_N \to \dfrac12$, and the series converges to $\dfrac12$.

---

:: id=telescoping-series-16 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=4}^{\infty} \frac{7}{n(n+1)}$. Give an exact fraction.

**Answer:** \frac74

**Solution:**
**Step:** Pull the constant out and split each term: $\displaystyle\sum_{n=4}^{\infty} \frac{7}{n(n+1)} = 7\sum_{n=4}^{\infty}\left(\frac1n - \frac1{n+1}\right)$.
**Step:** Adding the split terms from $n = 4$, every interior fraction cancels, leaving $S_N = 7\left(\dfrac14 - \dfrac{1}{N+1}\right)$.
**Step:** Let $N \to \infty$: the denominator $N+1$ grows without bound, so $\dfrac{1}{N+1} \to 0$.
**Step:** Therefore the sum is $7 \cdot \dfrac14 = \dfrac74$.

---

:: id=telescoping-series-18 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=3}^{\infty} \frac{2}{n(n+1)}$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Pull the $2$ out and split the fraction into the difference $\dfrac1n - \dfrac1{n+1}$.
**Step:** Adding from $n = 3$, the interior fractions cancel, leaving $2\left(\dfrac13 - \dfrac{1}{N+1}\right)$.
**Step:** As $N \to \infty$, $\dfrac{1}{N+1} \to 0$ because the denominator grows without bound.
**Step:** So the sum is $2 \cdot \dfrac13 = \dfrac23$.

---

:: id=telescoping-series-19 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{5}{(n+1)(n+2)}$. Give an exact fraction.

**Answer:** \frac{5}{2}

**Solution:**
**Step:** The denominator factors are consecutive, so split: $\dfrac{1}{(n+1)(n+2)} = \dfrac{1}{n+1} - \dfrac{1}{n+2}$.
**Step:** Pull out the $5$ and add the first $N$ split terms; the interior fractions cancel, leaving $5\left(\dfrac12 - \dfrac{1}{N+2}\right)$.
**Step:** Let $N \to \infty$: the denominator $N+2$ grows without bound, so $\dfrac{1}{N+2} \to 0$.
**Step:** So the sum is $5 \cdot \dfrac12 = \dfrac52$.

---

:: id=telescoping-series-20 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{6}{(n+2)(n+4)}$. Give an exact fraction.

**Answer:** \frac{7}{4}

**Solution:**
**Step:** The factors $n+2$ and $n+4$ differ by $2$, so partial fractions give $\dfrac{1}{(n+2)(n+4)} = \dfrac12\left(\dfrac{1}{n+2} - \dfrac{1}{n+4}\right)$.
**Step:** Each term is therefore $6 \cdot \dfrac12\left(\dfrac{1}{n+2} - \dfrac{1}{n+4}\right) = 3\left(\dfrac{1}{n+2} - \dfrac{1}{n+4}\right)$.
**Step:** With a gap of $2$ two front pieces survive, $\dfrac13$ and $\dfrac14$, and two tail pieces vanish: $S_N = 3\left(\dfrac13 + \dfrac14 - \dfrac{1}{N+3} - \dfrac{1}{N+4}\right)$.
**Step:** As $N \to \infty$ both tail fractions tend to $0$, since their denominators grow without bound.
**Step:** Add the front pieces: $\dfrac13 + \dfrac14 = \dfrac{7}{12}$, and $S_N \to 3 \cdot \dfrac{7}{12} = \dfrac{21}{12} = \dfrac74$.

---

:: id=telescoping-series-21 kp=telescoping-series d=1
? Find $\displaystyle\sum_{n=3}^{\infty} \frac{1}{n(n+1)}$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The denominator is a product of two consecutive integers, so split it with partial fractions: $\dfrac{1}{n(n+1)} = \dfrac1n - \dfrac1{n+1}$.
**Step:** Write the first few terms from $n = 3$: $\left(\frac13 - \frac14\right) + \left(\frac14 - \frac15\right) + \left(\frac15 - \frac16\right) + \cdots$. Each fraction after the first appears once with a minus sign and once with a plus sign, so it cancels.
**Step:** Only the very first piece and the last piece survive: $S_N = \dfrac13 - \dfrac{1}{N+1}$.
**Step:** Let $N \to \infty$. The fraction $\frac{1}{N+1}$ has a fixed numerator over a denominator that grows without bound, so it shrinks to $0$, and $S_N \to \dfrac13$.

---

:: id=telescoping-series-22 kp=telescoping-series d=1
? Find $\displaystyle\sum_{n=7}^{\infty} \frac{8}{n(n+1)}$. Give an exact fraction.

**Answer:** \frac{8}{7}

**Solution:**
**Step:** The factors $n$ and $n+1$ are consecutive, so split: $\dfrac{1}{n(n+1)} = \dfrac1n - \dfrac1{n+1}$. The $8$ is a constant, so pull it out of the sum.
**Step:** Adding the split terms from $n = 7$, every interior fraction cancels and only the first piece $\frac17$ and the last piece $\frac{1}{N+1}$ remain: $S_N = 8\left(\dfrac17 - \dfrac{1}{N+1}\right)$.
**Step:** As $N \to \infty$, $\dfrac{1}{N+1} \to 0$ because the denominator grows without bound.
**Step:** So the sum is $8 \cdot \dfrac17 = \dfrac87$.

---

:: id=telescoping-series-23 kp=telescoping-series d=1
? Find $\displaystyle\sum_{n=0}^{\infty} \frac{3}{(n+1)(n+2)}$.

**Answer:** 3

**Solution:**
**Step:** The two factors $n+1$ and $n+2$ are consecutive, so split: $\dfrac{1}{(n+1)(n+2)} = \dfrac{1}{n+1} - \dfrac{1}{n+2}$. Pull the $3$ out front.
**Step:** The index starts at $n = 0$, so the first term is $\frac11 - \frac12$, then $\frac12 - \frac13$, then $\frac13 - \frac14$. Everything in the middle cancels, leaving the first piece $1$ and the last piece: $S_N = 3\left(1 - \dfrac{1}{N+2}\right)$.
**Step:** Let $N \to \infty$: $\dfrac{1}{N+2} \to 0$ because its denominator grows without bound, so $S_N \to 3(1 - 0) = 3$.

---

:: id=telescoping-series-24 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=0}^{\infty} \frac{6}{(n+2)(n+3)}$.

**Answer:** 3

**Solution:**
**Step:** The factors $n+2$ and $n+3$ are consecutive, so split: $\dfrac{1}{(n+2)(n+3)} = \dfrac{1}{n+2} - \dfrac{1}{n+3}$, with the $6$ pulled out front.
**Step:** The index starts at $n = 0$, so the first term is $\frac12 - \frac13$, the next is $\frac13 - \frac14$, and so on. The middle fractions cancel and the first piece is $\frac12$, so $S_N = 6\left(\dfrac12 - \dfrac{1}{N+3}\right)$.
**Step:** As $N \to \infty$, $\dfrac{1}{N+3} \to 0$ because a fixed numerator over a growing denominator shrinks.
**Step:** Therefore the sum is $6 \cdot \dfrac12 = 3$.

---

:: id=telescoping-series-25 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=3}^{\infty} \frac{4}{n(n-1)}$.

**Answer:** 2

**Solution:**
**Step:** The factors $n-1$ and $n$ are consecutive, so split: $\dfrac{1}{n(n-1)} = \dfrac{1}{n-1} - \dfrac1n$. Pull the $4$ out front.
**Step:** Starting at $n = 3$, the first term is $\frac12 - \frac13$, then $\frac13 - \frac14$, then $\frac14 - \frac15$. The middle fractions cancel, leaving the first piece $\frac12$ and the last piece $\frac1N$: $S_N = 4\left(\dfrac12 - \dfrac1N\right)$.
**Step:** As $N \to \infty$, $\dfrac1N \to 0$ because the denominator grows without bound.
**Step:** So the sum is $4 \cdot \dfrac12 = 2$.

---

:: id=telescoping-series-26 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{2}{(n+1)(n+3)}$. Give an exact fraction.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** The factors $n+1$ and $n+3$ differ by $2$, so the split needs a factor $\frac12$: $\dfrac{1}{(n+1)(n+3)} = \dfrac12\left(\dfrac{1}{n+1} - \dfrac{1}{n+3}\right)$. Each term of the series is then $2\cdot\frac12 = 1$ times the bracket.
**Step:** List the terms: $\left(\frac12 - \frac14\right) + \left(\frac13 - \frac15\right) + \left(\frac14 - \frac16\right) + \cdots$. Each fraction cancels against the one two places later, so two pieces survive at the front, $\frac12$ and $\frac13$, and two at the back: $S_N = \dfrac12 + \dfrac13 - \dfrac{1}{N+2} - \dfrac{1}{N+3}$.
**Step:** As $N \to \infty$ both back pieces shrink to $0$, since their denominators grow without bound.
**Step:** So the sum is $\dfrac12 + \dfrac13 = \dfrac56$.

---

:: id=telescoping-series-27 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=2}^{\infty} \frac{10}{(n-1)(n+1)}$. Give an exact fraction.

**Answer:** \frac{15}{2}

**Solution:**
**Step:** The factors $n-1$ and $n+1$ differ by $2$, so use $\dfrac{1}{(n-1)(n+1)} = \dfrac12\left(\dfrac{1}{n-1} - \dfrac{1}{n+1}\right)$. With the $10$, each term equals $5\left(\dfrac{1}{n-1} - \dfrac{1}{n+1}\right)$.
**Step:** Starting at $n = 2$, the terms are $\left(1 - \frac13\right) + \left(\frac12 - \frac14\right) + \left(\frac13 - \frac15\right) + \cdots$. With a gap of $2$, two pieces survive at the front, $1$ and $\frac12$, and two at the back: $S_N = 5\left(1 + \dfrac12 - \dfrac1N - \dfrac1{N+1}\right)$.
**Step:** As $N \to \infty$, both back pieces tend to $0$ because their denominators grow without bound.
**Step:** The sum is $5\left(1 + \dfrac12\right) = 5 \cdot \dfrac32 = \dfrac{15}{2}$.

---

:: id=telescoping-series-28 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=4}^{\infty} \frac{3}{(n+1)(n+3)}$. Give an exact fraction.

**Answer:** \frac{11}{20}

**Solution:**
**Step:** The factors differ by $2$, so split with a factor $\frac12$: $\dfrac{1}{(n+1)(n+3)} = \dfrac12\left(\dfrac{1}{n+1} - \dfrac{1}{n+3}\right)$, and the series is $\dfrac32\sum\left(\dfrac{1}{n+1} - \dfrac{1}{n+3}\right)$.
**Step:** Starting at $n = 4$, the terms are $\left(\frac15 - \frac17\right) + \left(\frac16 - \frac18\right) + \left(\frac17 - \frac19\right) + \cdots$. The $\frac17$ cancels, the $\frac18$ cancels, and so on, so the surviving front pieces are $\frac15$ and $\frac16$, with two back pieces $\frac{1}{N+2}$ and $\frac{1}{N+3}$.
**Step:** As $N \to \infty$ both back pieces shrink to $0$, since their denominators grow without bound.
**Step:** Add the front pieces: $\frac15 + \frac16 = \frac{11}{30}$. The sum is $\dfrac32 \cdot \dfrac{11}{30} = \dfrac{11}{20}$.

---

:: id=telescoping-series-29 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=0}^{\infty} \frac{12}{(n+1)(n+3)}$.

**Answer:** 9

**Solution:**
**Step:** The factors $n+1$ and $n+3$ differ by $2$, so $\dfrac{1}{(n+1)(n+3)} = \dfrac12\left(\dfrac{1}{n+1} - \dfrac{1}{n+3}\right)$. With the $12$, the series is $6\sum\left(\dfrac{1}{n+1} - \dfrac{1}{n+3}\right)$.
**Step:** The index starts at $n = 0$, so the terms are $\left(1 - \frac13\right) + \left(\frac12 - \frac14\right) + \left(\frac13 - \frac15\right) + \cdots$. The $\frac13$ cancels, the $\frac14$ cancels, and so on. The front pieces are $1$ and $\frac12$, and there are two back pieces: $S_N = 6\left(1 + \dfrac12 - \dfrac{1}{N+1} - \dfrac{1}{N+2}\right)$.
**Step:** As $N \to \infty$ both back pieces tend to $0$ because their denominators grow without bound.
**Step:** The sum is $6\left(1 + \dfrac12\right) = 6 \cdot \dfrac32 = 9$.

---

:: id=telescoping-series-30 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=5}^{\infty} \frac{15}{n(n-2)}$. Give an exact fraction.

**Answer:** \frac{35}{8}

**Solution:**
**Step:** The factors $n-2$ and $n$ differ by $2$, so split with a factor $\frac12$: $\dfrac{1}{n(n-2)} = \dfrac12\left(\dfrac{1}{n-2} - \dfrac1n\right)$. With the $15$, the series is $\dfrac{15}{2}\sum\left(\dfrac{1}{n-2} - \dfrac1n\right)$.
**Step:** Starting at $n = 5$, the terms are $\left(\frac13 - \frac15\right) + \left(\frac14 - \frac16\right) + \left(\frac15 - \frac17\right) + \cdots$. The $\frac15$ cancels, the $\frac16$ cancels, and so on, leaving the front pieces $\frac13$ and $\frac14$ and two back pieces $\frac{1}{N-1}$ and $\frac1N$.
**Step:** As $N \to \infty$ both back pieces tend to $0$, since their denominators grow without bound.
**Step:** Add the front pieces: $\frac13 + \frac14 = \frac{7}{12}$. The sum is $\dfrac{15}{2}\cdot\dfrac{7}{12} = \dfrac{105}{24} = \dfrac{35}{8}$.

---

:: id=telescoping-series-31 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=6}^{\infty} \frac{7}{(n-3)(n-2)}$. Give an exact fraction.

**Answer:** \frac{7}{3}

**Solution:**
**Step:** The factors $n-3$ and $n-2$ are consecutive, so split: $\dfrac{1}{(n-3)(n-2)} = \dfrac{1}{n-3} - \dfrac{1}{n-2}$. Pull the $7$ out front.
**Step:** The shifts in the factors mean the first term is not at $n - 3 = 1$. At $n = 6$ the term is $\frac13 - \frac14$, then $\frac14 - \frac15$, then $\frac15 - \frac16$. The middle fractions cancel, leaving the first piece $\frac13$ and the last piece $\frac{1}{N-2}$: $S_N = 7\left(\dfrac13 - \dfrac{1}{N-2}\right)$.
**Step:** As $N \to \infty$, $\dfrac{1}{N-2} \to 0$ because the denominator grows without bound.
**Step:** So the sum is $7 \cdot \dfrac13 = \dfrac73$.

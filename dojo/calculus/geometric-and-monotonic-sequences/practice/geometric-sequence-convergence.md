:: id=geometric-sequence-convergence-01 kp=geometric-sequence-convergence d=1
? Find the limit of the geometric sequence

$$48,\quad 24,\quad 12,\quad 6,\quad \dots$$

**Answer:** 0

**Solution:**
**Step:** The terms are given as a list, so we first need the common ratio. A geometric sequence multiplies by the same number at every step, so divide the second term by the first: $r = \dfrac{24}{48} = \dfrac12$.
**Step:** Test the ratio on the next pair: $\dfrac{12}{24} = \dfrac12$ as well, so the list really is geometric with $r = \tfrac12$.
**Step:** Compare $|r|$ with $1$: $|r| = \tfrac12 < 1$. Each step halves the term ($48,\ 24,\ 12,\ 6,\ 3,\ 1.5,\ \dots$), and halving again and again gives numbers as small as we like. So the limit is $0$.

---

:: id=geometric-sequence-convergence-02 kp=geometric-sequence-convergence d=1
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = 9\left(\dfrac14\right)^{n-1}$.

**Answer:** 0

**Solution:**
**Step:** The formula already has the shape $a_1\, r^{\,n-1}$: a first term times a power of one fixed number. Reading it off, the first term is $a_1 = 9$ and the common ratio is $r = \tfrac14$.
**Step:** Compare $|r|$ with $1$: $|r| = \tfrac14 < 1$. The terms are $9,\ \tfrac94,\ \tfrac9{16},\ \dots$, and each one is a quarter of the one before it, so they shrink as far as we like.
**Step:** The sequence converges and its limit is $0$.

---

:: id=geometric-sequence-convergence-03 kp=geometric-sequence-convergence d=1
? Which statement about the sequence $a_n = 3^{\,n}$, for $n \ge 1$, is correct?

1. The sequence converges to $0$
2. The sequence converges to $3$
3. The sequence converges to $1$
4. The sequence diverges
5. The sequence converges to $\tfrac13$

**Correct:** 4

**Solution:**
**Step:** The formula $3^{\,n}$ is a geometric sequence with first factor $1$ and common ratio $r = 3$, because each term is $3$ times the previous one.
**Step:** Compare $|r|$ with $1$: $|r| = 3 > 1$. The terms are $3,\ 9,\ 27,\ 81,\ \dots$, and each step multiplies the size by $3$, so they grow past every bound.
**Step:** A sequence that grows without bound does not settle on any number, so it diverges. The correct statement is option 4.

---

:: id=geometric-sequence-convergence-04 kp=geometric-sequence-convergence d=1
? A sequence satisfies $a_{n+1} = \tfrac45\, a_n$ with $a_1 = 10$. Find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** 0

**Solution:**
**Step:** The rule says each term is the previous term times $\tfrac45$. That is how a geometric sequence is built, and dividing both sides by $a_n$ gives $\dfrac{a_{n+1}}{a_n} = \dfrac45$, so the common ratio is $r = \tfrac45$.
**Step:** The terms are $10,\ 8,\ 6.4,\ 5.12,\ \dots$, and each is $0.8$ times the last. Since $|r| = \tfrac45 < 1$, the sizes keep shrinking and become as small as we like.
**Step:** The sequence converges and the limit is $0$.

---

:: id=geometric-sequence-convergence-05 kp=geometric-sequence-convergence d=2
? Find the limit of the geometric sequence

$$\tfrac94,\quad \tfrac34,\quad \tfrac14,\quad \tfrac1{12},\quad \dots$$

**Answer:** 0

**Solution:**
**Step:** Find the common ratio by dividing the second term by the first: $r = \dfrac{3/4}{9/4} = \dfrac34\cdot\dfrac49 = \dfrac13$. Dividing a fraction by a fraction means multiplying by the flipped one.
**Step:** Check the ratio on the next pair: $\dfrac{1/4}{3/4} = \dfrac13$, and $\dfrac{1/12}{1/4} = \dfrac13$. All three agree, so the sequence is geometric with $r = \tfrac13$.
**Step:** Since $|r| = \tfrac13 < 1$, each term is a third of the one before, so the terms shrink as far as we like. The limit is $0$.

---

:: id=geometric-sequence-convergence-06 kp=geometric-sequence-convergence d=2
? Find the limit of the geometric sequence

$$100,\quad -50,\quad 25,\quad -\tfrac{25}{2},\quad \dots$$

**Answer:** 0

**Solution:**
**Step:** Divide the second term by the first to get the common ratio: $r = \dfrac{-50}{100} = -\dfrac12$. The next pair agrees, since $\dfrac{25}{-50} = -\dfrac12$.
**Step:** The ratio is negative, so the signs alternate, but what matters for the limit is its size: $|r| = \tfrac12 < 1$. The sizes $100,\ 50,\ 25,\ 12.5,\ \dots$ halve at every step.
**Step:** The terms jump from one side of $0$ to the other while getting closer to $0$ each time, so the limit is $0$.

---

:: id=geometric-sequence-convergence-07 kp=geometric-sequence-convergence d=2
? Which statement about the geometric sequence

$$8,\quad -8,\quad 8,\quad -8,\quad \dots$$

is correct?

1. The sequence converges to $0$
2. The sequence diverges
3. The sequence converges to $8$
4. The sequence converges to $-8$
5. The sequence converges to $1$

**Correct:** 2

**Solution:**
**Step:** Find the ratio: $r = \dfrac{-8}{8} = -1$, and the pattern repeats, so the sequence is geometric with $r = -1$.
**Step:** The ratio $-1$ is one of the two borderline cases. The size never changes, since $|r| = 1$, but the sign flips at every step, so the terms jump back and forth between $8$ and $-8$.
**Step:** A sequence has a limit only if, past some point, all its values stay close to one fixed number. Neighbouring terms here are always $16$ apart, so there is no such number. The sequence diverges.

---

:: id=geometric-sequence-convergence-08 kp=geometric-sequence-convergence d=2
? Which statement about the sequence $a_n = 6(-1)^{\,n}$, for $n \ge 1$, is correct?

1. The sequence converges to $0$
2. The sequence converges to $6$
3. The sequence converges to $-6$
4. The sequence converges to $1$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with first factor $6$ and ratio $r = -1$.
**Step:** List the terms: $a_1 = -6,\ a_2 = 6,\ a_3 = -6,\ a_4 = 6,\ \dots$. They alternate between two values $12$ apart.
**Step:** Because $r = -1$ the size of the term never shrinks, and the sign flips every time, so the terms never settle near one number. The sequence diverges, which is option 5.

---

:: id=geometric-sequence-convergence-09 kp=geometric-sequence-convergence d=2
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = -4\left(-\dfrac12\right)^{n}$.

**Answer:** 0

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$, with first factor $-4$ and common ratio $r = -\tfrac12$.
**Step:** The terms are $2,\ -1,\ \tfrac12,\ -\tfrac14,\ \dots$. The ratio is negative, so the signs alternate, and $|r| = \tfrac12 < 1$, so the sizes halve each step.
**Step:** The constant factor $-4$ only scales the whole sequence, so the powers $\left(-\tfrac12\right)^{n}$ decide the limit. They get as close to $0$ as we like, and the limit is $0$.

---

:: id=geometric-sequence-convergence-10 kp=geometric-sequence-convergence d=2
? A sequence satisfies $a_{n+1} = -\tfrac13\, a_n$ with $a_1 = 9$. Find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** 0

**Solution:**
**Step:** Dividing the rule by $a_n$ gives $\dfrac{a_{n+1}}{a_n} = -\dfrac13$, so the sequence is geometric with common ratio $r = -\tfrac13$.
**Step:** The terms are $9,\ -3,\ 1,\ -\tfrac13,\ \dots$. The signs alternate, and since $|r| = \tfrac13 < 1$ the sizes shrink to a third of themselves each time.
**Step:** So the terms are squeezed in toward $0$, and the limit is $0$. The starting value $a_1 = 9$ only sets the scale.

---

:: id=geometric-sequence-convergence-11 kp=geometric-sequence-convergence d=2
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = \dfrac{3\cdot 4^{\,n}}{(-5)^{\,n}}$.

**Answer:** 0

**Solution:**
**Step:** The formula is not in the shape $a\cdot r^{\,n}$ yet, but both powers have the exponent $n$, so merge them: $\dfrac{4^{\,n}}{(-5)^{\,n}} = \left(\dfrac{4}{-5}\right)^{n} = \left(-\dfrac45\right)^{n}$.
**Step:** So $a_n = 3\left(-\dfrac45\right)^{n}$, a geometric sequence with ratio $r = -\tfrac45$.
**Step:** The size of the ratio is $|r| = \tfrac45 < 1$, so the powers shrink while alternating in sign. The factor $3$ does not change that, and the limit is $0$.

---

:: id=geometric-sequence-convergence-12 kp=geometric-sequence-convergence d=2
? Which statement about the sequence $a_n = \dfrac{2\cdot 7^{\,n}}{(-4)^{\,n}}$, for $n \ge 1$, is correct?

1. The sequence converges to $0$
2. The sequence converges to $2$
3. The sequence converges to $-\tfrac72$
4. The sequence converges to $\tfrac74$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** Both powers have the exponent $n$, so merge them: $\dfrac{7^{\,n}}{(-4)^{\,n}} = \left(-\dfrac74\right)^{n}$. So $a_n = 2\left(-\dfrac74\right)^{n}$ and the common ratio is $r = -\tfrac74$.
**Step:** The size of the ratio is $|r| = \tfrac74 > 1$, so the terms grow in size at every step ($-3.5,\ 6.1,\ -10.7,\ \dots$), alternating in sign as they do.
**Step:** Terms that grow without bound cannot settle near a number, so the sequence diverges. A negative ratio does not make it converge: only $|r| < 1$ would do that.

---

:: id=geometric-sequence-convergence-13 kp=geometric-sequence-convergence d=3
? Which statement about the geometric sequence

$$3,\quad \tfrac92,\quad \tfrac{27}{4},\quad \tfrac{81}{8},\quad \dots$$

is correct?

1. The sequence converges to $0$
2. The sequence converges to $3$
3. The sequence converges to $\tfrac{81}{8}$
4. The sequence diverges
5. The sequence converges to $\tfrac32$

**Correct:** 4

**Solution:**
**Step:** Divide the second term by the first: $r = \dfrac{9/2}{3} = \dfrac32$. The next pair gives $\dfrac{27/4}{9/2} = \dfrac{27}{4}\cdot\dfrac29 = \dfrac32$, so the sequence is geometric with $r = \tfrac32$.
**Step:** Compare $|r|$ with $1$: $|r| = \tfrac32 > 1$. Every step multiplies the term by $1.5$, giving $3,\ 4.5,\ 6.75,\ 10.125,\ \dots$, and the terms grow past every bound.
**Step:** A sequence whose terms grow without bound does not settle near any number, so the sequence diverges.
**Step:** Options 1 and 5 are tempting only if we misread the ratio as the limit or as a number below $1$. The ratio $\tfrac32$ is above $1$, and a ratio above $1$ in size always diverges.

---

:: id=geometric-sequence-convergence-14 kp=geometric-sequence-convergence d=3
? Which statement about the geometric sequence

$$\tfrac23,\quad -\tfrac23,\quad \tfrac23,\quad -\tfrac23,\quad \dots$$

is correct?

1. The sequence converges to $\tfrac23$
2. The sequence converges to $-\tfrac23$
3. The sequence converges to $0$
4. The sequence diverges
5. The sequence converges to $\tfrac49$

**Correct:** 4

**Solution:**
**Step:** Find the ratio by dividing the second term by the first: $r = \dfrac{-2/3}{2/3} = -1$. The same ratio repeats for every pair, so the sequence is geometric with $r = -1$.
**Step:** Recall what the borderline ratio $-1$ does: it keeps the size of the term and only flips the sign.
**Step:** At $r = -1$ the terms keep their size $\tfrac23$ and only flip sign, so the sequence alternates between $\tfrac23$ and $-\tfrac23$ forever. Neighbouring terms are always $\tfrac43$ apart.
**Step:** The terms are small numbers, which makes "converges to $0$" look attractive, but small is not enough: they would have to get closer and closer to $0$, and these never do. The sequence diverges.

---

:: id=geometric-sequence-convergence-15 kp=geometric-sequence-convergence d=3
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = 5\cdot 1^{\,n-1}$.

**Answer:** 5

**Solution:**
**Step:** The formula has the shape $a_1\, r^{\,n-1}$ with first term $a_1 = 5$ and common ratio $r = 1$.
**Step:** The ratio $r = 1$ is a borderline case. Every power of $1$ is $1$, so $a_n = 5\cdot 1 = 5$ for every $n$, and the sequence is the constant $5, 5, 5, \dots$.
**Step:** A constant sequence converges to its value, so the limit is $5$.
**Step:** This is the one ratio of size $1$ that converges. The ratio $-1$ also has size $1$, but it diverges because of the sign flips.

---

:: id=geometric-sequence-convergence-16 kp=geometric-sequence-convergence d=3
? A sequence satisfies $a_{n+1} = a_n$ with $a_1 = 11$. Find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** 11

**Solution:**
**Step:** Dividing the rule by $a_n$ gives $\dfrac{a_{n+1}}{a_n} = 1$, so the sequence is geometric with common ratio $r = 1$.
**Step:** The rule says each term equals the one before it, so $a_2 = a_1 = 11$, $a_3 = a_2 = 11$, and so on: the sequence is the constant $11, 11, 11, \dots$.
**Step:** A constant sequence converges to its value, so the limit is $11$, the first term.
**Step:** The limit is not $0$. The ratio $1$ is the boundary case just above the "shrinking" ratios $|r| < 1$, and at the boundary the terms never shrink.

---

:: id=geometric-sequence-convergence-17 kp=geometric-sequence-convergence d=3
? A sequence satisfies $a_{n+1} - a_n = 0$ with $a_1 = -6$. Find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** -6

**Solution:**
**Step:** Move $a_n$ to the other side: $a_{n+1} = a_n$. So each term equals the previous one, and the sequence is geometric with common ratio $r = 1$.
**Step:** Starting from $a_1 = -6$, every term repeats it: $-6,\ -6,\ -6,\ \dots$. The sequence is constant.
**Step:** A constant sequence converges to its value, so the limit is $-6$.
**Step:** Check by a different route: a geometric sequence with $r = 1$ converges to its first term, and the first term here is $a_1 = -6$.

---

:: id=geometric-sequence-convergence-18 kp=geometric-sequence-convergence d=3
? Which statement about the sequence defined by $a_{n+1} = -\tfrac53\, a_n$ with $a_1 = 2$ is correct?

1. The sequence converges to $0$
2. The sequence converges to $2$
3. The sequence converges to $-\tfrac53$
4. The sequence converges to $\tfrac53$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** Dividing the rule by $a_n$ gives $\dfrac{a_{n+1}}{a_n} = -\dfrac53$, so the sequence is geometric with common ratio $r = -\tfrac53$.
**Step:** List a few terms: $a_1 = 2$, $a_2 = -\tfrac{10}{3}$, $a_3 = \tfrac{50}{9}$, $a_4 = -\tfrac{250}{27}$. The signs alternate and the sizes grow: $2,\ 3.3,\ 5.6,\ 9.3,\ \dots$.
**Step:** Since $|r| = \tfrac53 > 1$, the sizes grow past every bound and the terms swing between large positive and large negative values.
**Step:** Terms that swing ever wider cannot settle near one number, so the sequence diverges. The negative sign of $r$ does not rescue it.

---

:: id=geometric-sequence-convergence-19 kp=geometric-sequence-convergence d=3
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = \dfrac{9\cdot 2^{\,n}}{2^{\,n+1}}$. Give an exact fraction.

**Answer:** \frac{9}{2}

**Solution:**
**Step:** The formula is not in the shape $a\cdot r^{\,n}$ because of the exponent $n+1$. Pull the extra factor out of the denominator with $2^{\,n+1} = 2\cdot 2^{\,n}$.
**Step:** Then $a_n = \dfrac{9\cdot 2^{\,n}}{2\cdot 2^{\,n}}$. The powers $2^{\,n}$ cancel completely, leaving $a_n = \dfrac92$ for every $n$.
**Step:** Equivalently, the ratio of the two bases is $\tfrac22 = 1$, so this is a geometric sequence with $r = 1$, a constant sequence. Its limit is its value, $\tfrac92$.
**Step:** Check: $a_1 = \dfrac{9\cdot 2}{4} = \tfrac92$ and $a_2 = \dfrac{9\cdot 4}{8} = \tfrac92$, as expected.

---

:: id=geometric-sequence-convergence-20 kp=geometric-sequence-convergence d=4
? Which statement about the geometric sequence

$$16,\quad -20,\quad 25,\quad -\tfrac{125}{4},\quad \dots$$

is correct?

1. The sequence converges to $0$
2. The sequence converges to $16$
3. The sequence converges to $-\tfrac54$
4. The sequence converges to $\tfrac{125}{4}$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** Divide the second term by the first: $r = \dfrac{-20}{16} = -\dfrac54$. The next pair gives $\dfrac{25}{-20} = -\dfrac54$ and the one after $\dfrac{-125/4}{25} = -\dfrac54$, so the sequence is geometric with $r = -\tfrac54$.
**Step:** The signs alternate, but the question is about the size of the ratio, because that decides whether the terms shrink. Here $|r| = \tfrac54 > 1$, so each term is bigger in size than the last: $16,\ 20,\ 25,\ 31.25,\ \dots$.
**Step:** The sizes grow without bound, so the sequence diverges. A negative ratio does not cause convergence by itself; only $|r| < 1$ does.
**Step:** Check with the sizes: they increase from $16$ to $20$ to $25$, so the terms cannot be approaching $0$.

---

:: id=geometric-sequence-convergence-21 kp=geometric-sequence-convergence d=4
? Which statement about the sequence defined by $a_{n+1} = -a_n$ with $a_1 = 4$ is correct?

1. The sequence converges to $0$
2. The sequence converges to $4$
3. The sequence converges to $-4$
4. The sequence diverges
5. The sequence converges to $1$

**Correct:** 4

**Solution:**
**Step:** Divide the rule by $a_n$: $\dfrac{a_{n+1}}{a_n} = -1$, so the sequence is geometric with common ratio $r = -1$.
**Step:** Starting from $a_1 = 4$: $a_2 = -4$, $a_3 = 4$, $a_4 = -4$, and so on. The terms alternate between $4$ and $-4$.
**Step:** The ratio $-1$ has size $1$, so the terms never shrink, and the sign flips at every step, so they never settle. Neighbouring terms stay $8$ apart, which means there is no number they get close to. The sequence diverges.
**Step:** Compare with the rule $a_{n+1} = a_n$, which has ratio $1$ and converges: changing one sign changes the answer completely.

---

:: id=geometric-sequence-convergence-22 kp=geometric-sequence-convergence d=4
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = \dfrac{3\cdot 5^{\,n+1}}{2\cdot 5^{\,n}}$. Give an exact fraction.

**Answer:** \frac{15}{2}

**Solution:**
**Step:** The exponent $n+1$ is in the way, so pull a factor out of the numerator: $5^{\,n+1} = 5\cdot 5^{\,n}$. Then $a_n = \dfrac{3\cdot 5\cdot 5^{\,n}}{2\cdot 5^{\,n}}$.
**Step:** The powers $5^{\,n}$ cancel, so $a_n = \dfrac{15}{2}$ for every $n$. In ratio language, the two powers share the base $5$, so $r = \tfrac55 = 1$ and the sequence is constant.
**Step:** A constant sequence converges to its value. The limit is $\tfrac{15}{2}$.
**Step:** Check with $n = 1$: $a_1 = \dfrac{3\cdot 25}{2\cdot 5} = \dfrac{75}{10} = \dfrac{15}{2}$. It matches. Reading the ratio as $5$ would be a mistake, because the power $5^{\,n}$ on the bottom cancels the one on top.

---

:: id=geometric-sequence-convergence-23 kp=geometric-sequence-convergence d=4
? Which statement about the sequence $a_n = \dfrac{(-2)^{\,2n+1}}{3^{\,n}}$, for $n \ge 1$, is correct?

1. The sequence converges to $0$
2. The sequence converges to $-2$
3. The sequence converges to $-\tfrac23$
4. The sequence diverges
5. The sequence converges to $\tfrac43$

**Correct:** 4

**Solution:**
**Step:** Rewrite the numerator: $(-2)^{\,2n+1} = (-2)\cdot(-2)^{2n} = -2\cdot\left((-2)^{2}\right)^{n} = -2\cdot 4^{\,n}$.
**Step:** Then $a_n = \dfrac{-2\cdot 4^{\,n}}{3^{\,n}} = -2\left(\dfrac43\right)^{n}$, a geometric sequence with common ratio $r = \tfrac43$.
**Step:** Compare $|r|$ with $1$: $\tfrac43 > 1$, so the powers grow without bound and the terms $-2\cdot\left(\tfrac43\right)^{n}$ become hugely negative. The sequence diverges.
**Step:** Check: $a_1 = \dfrac{(-2)^3}{3} = -\tfrac83 \approx -2.67$ and $a_2 = \dfrac{(-2)^5}{9} \approx -3.56$, growing in size as predicted.

---

:: id=geometric-sequence-convergence-24 kp=geometric-sequence-convergence d=5
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = \dfrac{4^{\,n+1}\cdot 3^{\,n-1}}{12^{\,n}}$. Give an exact fraction.

**Answer:** \frac{4}{3}

**Solution:**
**Step:** Neither the numerator nor the denominator is a single clean power yet, so pull the constants out of the exponents: $4^{\,n+1} = 4\cdot 4^{\,n}$ and $3^{\,n-1} = \dfrac{3^{\,n}}{3}$.
**Step:** The numerator becomes $4\cdot 4^{\,n}\cdot\dfrac{3^{\,n}}{3} = \dfrac43\cdot 4^{\,n}\cdot 3^{\,n}$. Two powers with the same exponent multiply into one: $4^{\,n}\cdot 3^{\,n} = 12^{\,n}$.
**Step:** So $a_n = \dfrac{\tfrac43\cdot 12^{\,n}}{12^{\,n}} = \dfrac43$ for every $n$. The ratio is $\tfrac{12}{12} = 1$, so the sequence is constant.
**Step:** A constant sequence converges to its value, so the limit is $\tfrac43$.
**Step:** Check with $n = 1$: $a_1 = \dfrac{4^2\cdot 3^0}{12} = \dfrac{16}{12} = \dfrac43$. It matches.

---

:: id=geometric-sequence-convergence-25 kp=geometric-sequence-convergence d=3
? Find the limit of the geometric sequence

$$20,\quad 4,\quad \tfrac45,\quad \tfrac{4}{25},\quad \dots$$

**Answer:** 0

**Solution:**
**Step:** Divide the second term by the first: $r = \dfrac{4}{20} = \dfrac15$.
**Step:** Test the ratio on the next pair: $\dfrac{4/5}{4} = \dfrac15$. It agrees, so the sequence is geometric with common ratio $r = \tfrac15$.
**Step:** The ratio is positive with $|r| = \tfrac15 < 1$, so every step multiplies the term by $0.2$: $20,\ 4,\ 0.8,\ 0.16,\ \dots$. The terms shrink as far as we like, so the limit is $0$.
**Step:** Sanity check: the sequence starts at $20$, a long way from $0$, but only a few steps are needed to get near it. The starting size does not matter; only the ratio does.

---

:: id=geometric-sequence-convergence-26 kp=geometric-sequence-convergence d=4
? Find $\displaystyle\lim_{n\to\infty} a_n$ for $a_n = \dfrac{(-3)^{\,n}\cdot 2^{\,n+1}}{7^{\,n}}$.

**Answer:** 0

**Solution:**
**Step:** Pull the extra factor out of the power of $2$: $2^{\,n+1} = 2\cdot 2^{\,n}$. Then $a_n = 2\cdot\dfrac{(-3)^{\,n}\cdot 2^{\,n}}{7^{\,n}}$.
**Step:** Powers with the same exponent merge: $(-3)^{\,n}\cdot 2^{\,n} = (-6)^{\,n}$. So $a_n = 2\cdot\dfrac{(-6)^{\,n}}{7^{\,n}} = 2\left(-\dfrac67\right)^{n}$.
**Step:** The common ratio is $r = -\tfrac67$, and $|r| = \tfrac67 < 1$. The powers shrink, with alternating signs, so the sequence converges and the limit is $0$.
**Step:** Check: the ratio $\tfrac67 \approx 0.857$ is close to $1$, so the shrinking is slow ($a_1 \approx -1.71$, $a_2 \approx 1.47$), but it still goes to $0$. A ratio close to $1$ in size is not the same as a ratio equal to $1$.

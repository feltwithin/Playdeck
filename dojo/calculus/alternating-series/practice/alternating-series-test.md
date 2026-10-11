:: id=alternating-series-q01 kp=alternating-series-test d=1
? Let $a_n = \dfrac{1}{n + 4}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. I and II only
3. II only
4. I only
5. None of them

**Correct:** 1

**Solution:**
**Step:** We are asked about three statements, so we check them one at a time. Here $a_n = \dfrac{1}{n+4}$ is the size of each term, and the factor $(-1)^n$ only supplies the signs.
**Step:** Statement I. For $n \ge 1$ the denominator $n + 4$ is positive, so $a_n > 0$. Going from $n$ to $n + 1$ makes the denominator bigger, and a bigger denominator gives a smaller fraction: $\dfrac{1}{n+5} < \dfrac{1}{n+4}$. So $a_n$ is decreasing, and I is **true**.
**Step:** Statement II. As $n \to \infty$ the denominator $n + 4$ grows without bound, so $\dfrac{1}{n+4}$ shrinks towards $0$. II is **true**.
**Step:** Statement III. The alternating series test needs $a_n$ positive and decreasing, and $a_n \to 0$. Statements I and II say exactly that, so the test applies and $\sum (-1)^n a_n$ converges. III is **true**, so the answer is I, II and III.

---

:: id=alternating-series-q02 kp=alternating-series-test d=1
? Let $a_n = \dfrac{3}{n^2}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1} a_n$ converges.

1. I and II only
2. I, II and III
3. II and III only
4. I only
5. III only

**Correct:** 2

**Solution:**
**Step:** Name the size of each term: $a_n = \dfrac{3}{n^2}$. The factor $(-1)^{n+1}$ only makes the signs alternate (starting with $+$), so it plays no part in statements I and II.
**Step:** Statement I. For $n \ge 1$, $n^2 > 0$, so $a_n > 0$. Since $(n+1)^2 > n^2$, the next term has a bigger denominator: $\dfrac{3}{(n+1)^2} < \dfrac{3}{n^2}$. So $a_n$ decreases, and I is **true**.
**Step:** Statement II. The denominator $n^2$ grows without bound while the numerator stays $3$, so $a_n \to 0$. II is **true**.
**Step:** Statement III. The alternating series test covers $\sum (-1)^{n+1} a_n$ as well as $\sum (-1)^n a_n$, and its two conditions are I and II. So the series converges, III is **true**, and the answer is I, II and III.

---

:: id=alternating-series-q03 kp=alternating-series-test d=2
? Let $a_n = \dfrac{4n}{n + 2}$. Which statements below are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$.
II. $a_n$ is positive, and it decreases for every $n \ge 1$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I and II only
2. II only
3. None of them
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{4n}{n+2}$. We test each statement in turn. The first two are the two conditions of the alternating series test, and the third is what the test would conclude.
**Step:** Statement I. The top and the bottom are both degree 1, so divide each by $n$: $\dfrac{4}{1 + \frac2n} \to \dfrac{4}{1} = 4$. The limit is $4$, not $0$, so I is **false**.
**Step:** Statement II. Rewrite the fraction so its behaviour is visible: $\dfrac{4n}{n+2} = \dfrac{4(n+2) - 8}{n+2} = 4 - \dfrac{8}{n+2}$. As $n$ grows, $\dfrac{8}{n+2}$ shrinks, so we subtract less and less and $a_n$ **increases**: $a_1 = \frac43$, $a_2 = 2$, $a_3 = \frac{12}{5}$. II is **false**.
**Step:** Statement III. The test can only be used when both conditions hold, and here both fail. So the test gives no conclusion and III is **false**. (In fact the series diverges, because its terms don't tend to $0$.) None of them.

---

:: id=alternating-series-q04 kp=alternating-series-test d=2
? Let $a_n = 1 + \dfrac{2}{n}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. I and III only
3. I only
4. II only
5. None of them

**Correct:** 3

**Solution:**
**Step:** Here the size of each term is $a_n = 1 + \dfrac{2}{n}$. It is a constant $1$ plus a shrinking piece, and that already hints at the answer: it decreases, but not to $0$.
**Step:** Statement I. Both pieces are positive, so $a_n > 0$. From $n$ to $n + 1$, the piece $\dfrac{2}{n}$ gets smaller ($\dfrac{2}{n+1} < \dfrac{2}{n}$) and the $1$ stays the same, so $a_n$ decreases. I is **true**.
**Step:** Statement II. As $n \to \infty$, $\dfrac{2}{n} \to 0$, so $a_n \to 1 + 0 = 1$. The limit is $1$, not $0$, so II is **false**.
**Step:** Statement III. The alternating series test needs **both** conditions, and the limit condition fails, so the test can't be used and III is **false**. (The terms $(-1)^n a_n$ keep sizes near $1$, so the series diverges by the nth-term test.) Answer: I only.

---

:: id=alternating-series-q05 kp=alternating-series-test d=2
? Let $a_n = \dfrac{1}{\ln(n + 1)}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I and II only
2. I only
3. II only
4. I, II and III
5. None of them

**Correct:** 4

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{\ln(n+1)}$. The logarithm grows slowly, so it is tempting to think these terms don't go to $0$. We check each statement carefully.
**Step:** Statement I. For $n \ge 1$ we have $n + 1 \ge 2$, so $\ln(n+1) \ge \ln 2 \approx 0.69 > 0$ and $a_n > 0$. Since $\ln$ is increasing, $\ln(n+2) > \ln(n+1)$, so the next denominator is bigger and $a_{n+1} < a_n$. I is **true**.
**Step:** Statement II. $\ln(n+1) \to \infty$ as $n \to \infty$. It grows slowly, but it does pass every bound eventually, so $\dfrac{1}{\ln(n+1)} \to 0$. II is **true**.
**Step:** Statement III. With $a_n$ positive, decreasing and tending to $0$, the alternating series test applies, so $\sum (-1)^n a_n$ converges. III is **true**: the answer is I, II and III. The speed of the decrease doesn't matter for this test, only that it decreases to $0$.

---

:: id=alternating-series-q06 kp=alternating-series-test d=3
? Let $a_n = \cos\!\left(\dfrac{1}{n}\right)$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. None of them
2. I only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** The size of each term is $a_n = \cos\!\left(\dfrac1n\right)$. The input $\dfrac1n$ lies in $(0, 1]$ and shrinks towards $0$ as $n$ grows, so we need to know how $\cos$ behaves on that interval.
**Step:** Statement I. On $[0, 1]$, $\cos$ is positive (since $1 < \frac{\pi}{2}$) and **decreasing**. Our inputs $\dfrac1n$ move *left*, towards $0$, so the outputs move *up*: $\cos 1 \approx 0.54$, $\cos\frac12 \approx 0.88$, $\cos\frac13 \approx 0.94$. So $a_n$ is positive but **increasing**, and I is **false**.
**Step:** Statement II. Since $\cos$ is continuous, $\lim \cos\!\left(\dfrac1n\right) = \cos\!\left(\lim \dfrac1n\right) = \cos 0 = 1$. The limit is $1$, so II is **false**.
**Step:** Statement III. Both conditions of the alternating series test fail, so the test says nothing and III is **false**. Because the terms have size close to $1$, the series actually diverges by the nth-term test. None of them.

---

:: id=alternating-series-q07 kp=alternating-series-test d=3
? Let $a_n = \dfrac{n}{e^{n}}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. II and III only
2. II only
3. I and II only
4. I, II and III
5. I only

**Correct:** 4

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{n}{e^n}$. The top and the bottom both grow, so the comparison trick (bigger denominator, smaller fraction) doesn't settle whether it decreases. We use a derivative instead.
**Step:** Statement I. The terms are positive since $n > 0$ and $e^n > 0$. Let $f(x) = xe^{-x}$. By the product rule, $f'(x) = e^{-x} - xe^{-x} = (1 - x)e^{-x}$. Since $e^{-x} > 0$, the sign is the sign of $1 - x$, which is at most $0$ for $x \ge 1$. So $f$ is decreasing on $[1, \infty)$ and I is **true**. (Check: $a_1 \approx 0.368$, $a_2 \approx 0.271$, $a_3 \approx 0.149$.)
**Step:** Statement II. An exponential grows faster than any power of $n$, so $\dfrac{n}{e^n} \to 0$. (L'Hôpital's rule agrees: $\lim \dfrac{x}{e^x} = \lim \dfrac{1}{e^x} = 0$.) II is **true**.
**Step:** Statement III. Both conditions hold, so by the alternating series test $\sum (-1)^n \dfrac{n}{e^n}$ converges. III is **true**, and the answer is I, II and III.

---

:: id=alternating-series-q08 kp=alternating-series-test d=4
? Let $a_n = \dfrac{n}{n^2 + 9}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. II only
3. II and III only
4. I and II only
5. None of them

**Correct:** 3

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{n}{n^2+9}$. Statement I claims a decrease for **all** $n \ge 1$, which is stronger than what the alternating series test needs (a decrease from some point on). Keep the two apart.
**Step:** Statement I. Compute the first few terms: $a_1 = \dfrac{1}{10} = 0.1$, $a_2 = \dfrac{2}{13} \approx 0.154$, $a_3 = \dfrac{3}{18} \approx 0.167$, $a_4 = \dfrac{4}{25} = 0.16$. The terms rise before they fall, so I is **false**.
**Step:** Find where the decrease starts. With $f(x) = \dfrac{x}{x^2+9}$, the quotient rule gives $f'(x) = \dfrac{(x^2+9) - x\cdot 2x}{(x^2+9)^2} = \dfrac{9 - x^2}{(x^2+9)^2}$. This is negative once $x^2 > 9$, that is $x > 3$, so $a_n$ decreases for $n \ge 3$.
**Step:** Statement II. Divide the top and the bottom by $n^2$: $\dfrac{\frac1n}{1 + \frac{9}{n^2}} \to \dfrac{0}{1} = 0$. II is **true**.
**Step:** Statement III. The test needs $a_n \to 0$ and a decrease **from some point on**, and both hold (from $n = 3$). The first two terms change the sum but not whether it converges. So the test gives convergence and III is **true**. Answer: II and III only.

---

:: id=alternating-series-q09 kp=alternating-series-test d=4
? Let $a_n = \dfrac{4^{n}}{n!}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. II and III only
2. I, II and III
3. None of them
4. I only
5. II only

**Correct:** 1

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{4^n}{n!}$. With exponentials and factorials, the cleanest way to study the decrease is the **ratio** of consecutive terms, because almost everything cancels.
**Step:** Form the ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{4^{n+1}}{(n+1)!}\cdot\dfrac{n!}{4^n} = \dfrac{4}{n+1}$. The sequence goes down exactly when this ratio is below $1$ (and stays level when it equals $1$).
**Step:** Statement I. For $n = 1, 2$ the ratio is $2$ and $\frac43$, both bigger than $1$, so the terms rise: $a_1 = 4$, $a_2 = 8$, $a_3 = \frac{32}{3}$. So $a_n$ is **not** decreasing for all $n \ge 1$, and I is **false**. From $n = 3$ on the ratio $\frac{4}{n+1}$ is at most $1$, so from there the terms never go up.
**Step:** Statement II. A factorial grows faster than any exponential: once $n > 4$, each new factor $n+1$ in the factorial is bigger than the factor $4$ in the exponential, and the ratio $\frac{4}{n+1}$ shrinks towards $0$. So $a_n \to 0$, and II is **true**.
**Step:** Statement III. The test needs $a_n \to 0$ and a decrease from some point on (here from $n = 3$), and both hold. So the series converges by the alternating series test, and III is **true**. Answer: II and III only.

---

:: id=alternating-series-q10 kp=alternating-series-test d=5
? Let $a_n = \dfrac{\ln n}{\sqrt{n}}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. II only
3. I and II only
4. II and III only
5. I only

**Correct:** 4

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{\ln n}{\sqrt n}$. Both the top and the bottom grow, and $\ln n$ is $0$ at $n = 1$, so check statement I very carefully. Then study the decrease with a derivative.
**Step:** Statement I. At $n = 1$, $a_1 = \dfrac{\ln 1}{1} = 0$, which is not positive. The early terms also rise: $a_2 = \dfrac{\ln 2}{\sqrt 2} \approx 0.49$, $a_4 = \dfrac{\ln 4}{2} \approx 0.69$. So I is **false**.
**Step:** Find where the decrease starts. Write $f(x) = x^{-1/2}\ln x$. The product rule gives $f'(x) = x^{-1/2}\cdot\dfrac1x - \dfrac12 x^{-3/2}\ln x = \dfrac{2 - \ln x}{2x^{3/2}}$. The bottom is positive, so $f'(x) < 0$ exactly when $\ln x > 2$, that is $x > e^2 \approx 7.39$. So $a_n$ decreases for $n \ge 8$.
**Step:** Statement II. Any positive power of $n$ outgrows $\ln n$, so $\dfrac{\ln n}{\sqrt n} \to 0$. (L'Hôpital's rule: $\lim \dfrac{\ln x}{x^{1/2}} = \lim \dfrac{1/x}{\frac12 x^{-1/2}} = \lim \dfrac{2}{\sqrt x} = 0$.) II is **true**.
**Step:** Statement III. From $n = 8$ on, the terms are positive, decreasing and tend to $0$, so the alternating series test shows that $\sum_{n=8}^{\infty} (-1)^n a_n$ converges. Adding back the seven finite terms before it changes the sum but not convergence. So $\sum_{n=1}^{\infty} (-1)^n a_n$ converges, and III is **true**.
**Step:** So statements **II and III only** are true. Statement I is a stricter claim than the test needs, and this series shows the gap: the test can apply even when I is false.

---

:: id=alternating-series-q11 kp=alternating-series-test d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{3p-1}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The factor $(-1)^n$ makes the series alternate, and the size of each term is $a_n = \dfrac{1}{n^{3p-1}}$. This is an alternating p-series, so whether it converges depends only on the sign of the exponent $3p - 1$.
**Step:** The alternating series test needs $a_n \to 0$. A power $\dfrac{1}{n^{k}}$ tends to $0$ exactly when $k > 0$: if $k = 0$ every term has size $1$, and if $k < 0$ the sizes grow. When $k > 0$, the terms also decrease, since $n^k$ increases. So we need $3p - 1 > 0$.
**Step:** Solve the inequality: $3p - 1 > 0$ gives $3p > 1$, so $p > \dfrac13$. For these $p$ the test gives convergence. For $p \le \dfrac13$ the terms don't tend to $0$, so the series diverges by the nth-term test. The cut-off is $c = \dfrac13$.

---

:: id=alternating-series-q12 kp=alternating-series-test d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{4k+2}}$ converges for exactly the values of $k$ on one side of a cut-off number $c$. Find $c$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** The factor $(-1)^{n+1}$ makes the series alternate, starting with a positive term, and the size of each term is $a_n = \dfrac{1}{n^{4k+2}}$. As for every alternating p-series, everything depends on the sign of the exponent, here $4k + 2$.
**Step:** The alternating series test asks for $a_n$ to decrease to $0$, and that happens exactly when the exponent is positive. A zero exponent gives terms of size $1$, and a negative one gives terms that grow. So the condition is $4k + 2 > 0$.
**Step:** Solve it: $4k > -2$, so $k > -\dfrac12$. Dividing by the positive number $4$ keeps the direction of the inequality. The series converges for $k > -\dfrac12$ and diverges for $k \le -\dfrac12$, so the cut-off is $c = -\dfrac12$.

---

:: id=alternating-series-q13 kp=alternating-series-test d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{(p-5)/2}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 5

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{n^{(p-5)/2}}$. The exponent is a fraction, but the rule is the same as for any alternating p-series: the terms decrease to $0$ exactly when the exponent is positive.
**Step:** So we need $\dfrac{p - 5}{2} > 0$. Multiplying both sides by $2$, a positive number, keeps the inequality the same way round: $p - 5 > 0$, so $p > 5$.
**Step:** For $p > 5$ both conditions of the alternating series test hold, so the series converges. For $p \le 5$ the exponent is at most $0$, the sizes don't tend to $0$, and the series diverges by the nth-term test. The cut-off is $c = 5$.

---

:: id=alternating-series-q14 kp=alternating-series-test d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{6-2r}}$ converges for exactly the values of $r$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{n^{6-2r}}$. Here $r$ appears with a minus sign in the exponent, so expect the inequality to flip when we solve it.
**Step:** The alternating series test needs the sizes to decrease to $0$, which happens exactly when the exponent is positive: $6 - 2r > 0$.
**Step:** Solve: $6 > 2r$, so $r < 3$. (Equivalently, $-2r > -6$, and dividing by $-2$ flips the sign to give $r < 3$.) So the series converges for $r < 3$, while for $r \ge 3$ the sizes are at least $1$ and it diverges. The cut-off is $c = 3$, with convergence on the side **below** it.

---

:: id=alternating-series-q15 kp=alternating-series-test d=3
? The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\, n^{p-4}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 4

**Solution:**
**Step:** Here the power of $n$ is in the numerator, so it isn't yet in the form $\dfrac{1}{n^{k}}$ that we know how to read. Rewrite it with a negative exponent: $n^{p-4} = \dfrac{1}{n^{-(p-4)}} = \dfrac{1}{n^{4-p}}$.
**Step:** So the size of each term is $a_n = \dfrac{1}{n^{4-p}}$. By the rule for alternating p-series, the sizes decrease to $0$ exactly when the exponent $4 - p$ is positive.
**Step:** Solve $4 - p > 0$: this gives $p < 4$. For these $p$ the alternating series test gives convergence.
**Step:** Check the other side. If $p \ge 4$, then $n^{p-4} \ge 1$ for every $n$ (for example, $p = 4$ gives terms $\pm 1$), so the terms don't tend to $0$ and the series diverges. The cut-off is $c = 4$.

---

:: id=alternating-series-q16 kp=alternating-series-test d=3
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{a}\cdot n^{2a+3}}$ converges for exactly the values of $a$ on one side of a cut-off number $c$. Find $c$.

**Answer:** -1

**Solution:**
**Step:** The denominator is a product of two powers of $n$. Before we can use the rule for alternating p-series, we need a single power, so combine them with $n^{x}\cdot n^{y} = n^{x+y}$.
**Step:** Adding the exponents gives $a + (2a + 3) = 3a + 3$, so the size of each term is $a_n = \dfrac{1}{n^{3a+3}}$.
**Step:** The alternating series test gives convergence exactly when this exponent is positive (the sizes then decrease to $0$): $3a + 3 > 0$, so $3a > -3$ and $a > -1$.
**Step:** For $a \le -1$ the exponent is at most $0$, so every term has size at least $1$ and the series diverges by the nth-term test. The cut-off is $c = -1$. (Check with $a = 0$: the series is $\sum \frac{(-1)^n}{n^3}$, which converges, and $0 > -1$ ✓.)

---

:: id=alternating-series-q17 kp=alternating-series-test d=4
? Find all values of $p$ for which the series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{5-3p}}$ converges.

1. $p > \dfrac53$
2. $p \le \dfrac53$
3. $p < \dfrac53$
4. $p < \dfrac35$
5. The series converges for all values of $p$

**Correct:** 3

**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{n^{5-3p}}$, an alternating p-series. It converges exactly when the exponent $5 - 3p$ is positive, because only then do the sizes decrease to $0$.
**Step:** Solve $5 - 3p > 0$. Adding $3p$ to both sides gives $5 > 3p$, so $p < \dfrac53$. (If you subtract $5$ instead, you get $-3p > -5$, and dividing by $-3$ **flips** the inequality, giving the same $p < \frac53$.)
**Step:** Check the boundary. At $p = \dfrac53$ the exponent is $5 - 5 = 0$, so the series is $\sum (-1)^n$, whose terms have size $1$. It diverges, so the inequality must be strict.
**Step:** Check the far side. For $p > \frac53$ the exponent is negative and the sizes grow, so the series diverges. Answer: $p < \dfrac53$.

---

:: id=alternating-series-q18 kp=alternating-series-test d=4
? Find all values of $q$ for which the series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\,\frac{n^{2}}{n^{4q}}$ converges.

1. $q > \dfrac12$
2. $q \ge \dfrac12$
3. $q > 0$
4. $q < \dfrac12$
5. The series converges for all values of $q$

**Correct:** 1

**Solution:**
**Step:** The term has a power of $n$ on the top and on the bottom. Combine them into one power before applying the alternating p-series rule: $\dfrac{n^2}{n^{4q}} = n^{2 - 4q} = \dfrac{1}{n^{4q-2}}$.
**Step:** So the size of each term is $a_n = \dfrac{1}{n^{4q-2}}$. The alternating series test gives convergence exactly when this exponent is positive, because then the sizes decrease to $0$.
**Step:** Solve $4q - 2 > 0$: $4q > 2$, so $q > \dfrac12$. A common slip is to forget the $n^2$ on top and solve $4q > 0$ instead, which gives the wrong cut-off $q > 0$.
**Step:** Check the boundary. At $q = \dfrac12$ the exponent is $0$, so the terms are $(-1)^n$, of size $1$, and the series diverges. For $q < \dfrac12$ the sizes grow. The series converges exactly for $q > \dfrac12$.

---

:: id=alternating-series-q19 kp=alternating-series-test d=5
? The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\,\frac{\sqrt{n}}{n^{p}\cdot n^{p}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The term mixes a square root with two powers of $n$. To use the alternating p-series rule, we first need the size as a single power $\dfrac{1}{n^{k}}$. Start by writing the square root as a power: $\sqrt n = n^{1/2}$.
**Step:** Combine the bottom: $n^{p}\cdot n^{p} = n^{2p}$. Then the whole size is $\dfrac{n^{1/2}}{n^{2p}} = n^{\frac12 - 2p} = \dfrac{1}{n^{2p - \frac12}}$.
**Step:** The alternating series test needs the sizes to decrease to $0$, which for $\dfrac{1}{n^{k}}$ happens exactly when $k > 0$. So we need $2p - \dfrac12 > 0$.
**Step:** Solve: $2p > \dfrac12$, so $p > \dfrac14$. For these $p$ the series converges by the alternating series test.
**Step:** For $p \le \dfrac14$ the exponent $2p - \frac12$ is at most $0$, so every term has size at least $1$ and the series diverges by the nth-term test. The cut-off is $c = \dfrac14$. (Check with $p = 1$: the term is $\dfrac{\sqrt n}{n^2} = \dfrac{1}{n^{3/2}}$, which decreases to $0$ ✓.)

---

:: id=alternating-series-q20 kp=alternating-series-test d=4
? The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\,\frac{n^{p}}{n^{2p-3}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** The term is a power of $n$ divided by another power of $n$. Combine them with $\dfrac{n^x}{n^y} = n^{x-y}$, keeping the brackets around $2p - 3$ so the minus sign reaches both parts.
**Step:** The exponent is $p - (2p - 3) = p - 2p + 3 = 3 - p$. So the size of each term is $n^{3-p} = \dfrac{1}{n^{p-3}}$.
**Step:** The alternating series test gives convergence exactly when the sizes decrease to $0$, that is when the exponent on the bottom is positive: $p - 3 > 0$, so $p > 3$.
**Step:** For $p \le 3$ the sizes are $n^{3-p} \ge 1$, so the terms don't tend to $0$ and the series diverges by the nth-term test. The cut-off is $c = 3$. Dropping the brackets would give $p - 2p - 3 = -p - 3$ and the wrong cut-off $-3$, so the brackets matter.

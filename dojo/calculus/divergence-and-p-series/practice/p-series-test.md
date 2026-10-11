:: id=p-series-test-01 kp=p-series-test d=1
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2}}$. What does it say?

1. It converges, because it is a p-series with $p = 2$
2. It diverges, because it is a p-series with $p = 2$
3. It converges, because $\dfrac{1}{n^2} \to 0$
4. It diverges, because it is a p-series with $p = 1$
5. The p-series test cannot be used

**Correct:** 1

**Solution:**
**Step:** A p-series has the form $\sum \dfrac{1}{n^p}$, and the series here already has exactly that shape, with the exponent on $n$ equal to $2$. So $p = 2$.
**Step:** The p-series test says the series converges when $p > 1$ and diverges when $p \le 1$. Since $2 > 1$, this series converges.
**Step:** Option 3 gives a wrong reason. The terms $\frac{1}{n^2}$ do tend to $0$, but that alone never proves convergence ($\sum \frac1n$ has terms tending to $0$ and diverges). The p-series test is the argument that works here.

---

:: id=p-series-test-02 kp=p-series-test d=1
? Use the p-series test on the harmonic series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$. What does it say?

1. It converges, because it is a p-series with $p = 1$
2. It diverges, because it is a p-series with $p = 1$
3. It converges, because $\dfrac{1}{n} \to 0$
4. It diverges, because the terms do not tend to $0$
5. The p-series test cannot be used

**Correct:** 2

**Solution:**
**Step:** Write $\dfrac1n = \dfrac{1}{n^{1}}$. The exponent on $n$ is $1$, so this is a p-series with $p = 1$.
**Step:** The p-series test says a p-series diverges when $p \le 1$, and $p = 1$ qualifies. So the harmonic series diverges. It sits exactly on the boundary between convergence ($p > 1$) and divergence.
**Step:** Option 4 is false: the terms $\frac1n$ do tend to $0$, so the nth-term test is silent. This is the standard example of a series that diverges even though its terms shrink to $0$, which is why a different test (the p-series test) was needed.

---

:: id=p-series-test-03 kp=p-series-test d=1
? Write $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3/2}}$ as a p-series $\displaystyle\sum \frac{1}{n^{p}}$. Find $p$. Give an exact fraction.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** A p-series is $\sum \dfrac{1}{n^p}$, and $p$ is the exponent on $n$ in the denominator. Here the denominator is already $n^{3/2}$, so no rewriting is needed.
**Step:** Reading off the exponent gives $p = \dfrac32$.
**Step:** Since $\frac32 > 1$, the p-series test says the series converges. A quick way to see the exponent is bigger than $1$: $\frac32 = 1.5$.

---

:: id=p-series-test-04 kp=p-series-test d=2
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}}$. What does it say?

1. It converges, because it is a p-series with $p = \tfrac12$
2. It diverges, because it is a p-series with $p = \tfrac12$
3. It converges, because it is a p-series with $p = 2$
4. It diverges, because it is a p-series with $p = 2$
5. The p-series test cannot be used

**Correct:** 2

**Solution:**
**Step:** The denominator is a root, so rewrite it as a power first: $\sqrt{n} = n^{1/2}$. The term becomes $\dfrac{1}{n^{1/2}}$, so $p = \dfrac12$.
**Step:** Since $p = \frac12 \le 1$, the p-series test says the series diverges.
**Step:** Be careful not to flip the exponent: $\sqrt n$ is $n^{1/2}$, not $n^2$. A smaller exponent means larger terms ($\frac{1}{\sqrt n}$ is bigger than $\frac1n$), and the harmonic series already diverges, so this larger series must diverge too.

---

:: id=p-series-test-06 kp=p-series-test d=2
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} n^{-1.01}$. What does it say?

1. It converges, because it is a p-series with $p = 1.01$
2. It diverges, because it is a p-series with $p = 1.01$
3. It diverges, because $p$ is so close to $1$
4. It converges, because it is a p-series with $p = -1.01$
5. The p-series test cannot be used

**Correct:** 1

**Solution:**
**Step:** A negative exponent in the numerator is a positive exponent in the denominator: $n^{-1.01} = \dfrac{1}{n^{1.01}}$. So this is a p-series with $p = 1.01$, not $-1.01$.
**Step:** The test only asks whether $p > 1$. Since $1.01 > 1$, the series converges. Being close to the boundary does not matter: the test is a strict dividing line.
**Step:** Sanity check: the terms $\frac{1}{n^{1.01}}$ are slightly smaller than the harmonic terms $\frac1n$, and that tiny shrinkage is enough for the total to stay finite, although it converges extremely slowly.

---

:: id=p-series-test-07 kp=p-series-test d=2
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{3}{n^{2}}$. What does it say?

1. It converges, because it is a p-series with $p = 3$
2. It diverges, because it is a p-series with $p = 2$
3. It converges, because it is $3$ times a p-series with $p = 2$
4. It diverges, because the constant $3$ is greater than $1$
5. The p-series test cannot be used

**Correct:** 3

**Solution:**
**Step:** The numerator is the constant $3$, not $1$, so this is not literally $\sum \frac{1}{n^p}$. But a constant can be pulled out of a series: $\displaystyle\sum \frac{3}{n^2} = 3\sum \frac{1}{n^2}$.
**Step:** The remaining series is a p-series with $p = 2$, which converges because $2 > 1$.
**Step:** A constant multiple of a convergent series converges (the total is just $3$ times as large). So the series converges (option 3). The exponent is $2$, never $3$, and the constant does not decide convergence.

---

:: id=p-series-test-08 kp=p-series-test d=3
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[3]{n^{2}}}$. What does it say?

1. It converges, because it is a p-series with $p = \tfrac32$
2. It diverges, because it is a p-series with $p = \tfrac23$
3. It converges, because it is a p-series with $p = \tfrac23$
4. It diverges, because it is a p-series with $p = \tfrac32$
5. The p-series test cannot be used

**Correct:** 2

**Solution:**
**Step:** Rewrite the root as a power of $n$ using $\sqrt[k]{n^m} = n^{m/k}$. Here $k = 3$ and $m = 2$, so $\sqrt[3]{n^2} = n^{2/3}$.
**Step:** The term is $\dfrac{1}{n^{2/3}}$, so the series is a p-series with $p = \dfrac23$. The power goes on top of the fraction and the root index on the bottom.
**Step:** Since $p = \frac23 \le 1$, the p-series test says the series diverges (option 2). Option 4 shows the typical slip of flipping the fraction to $\frac32$.
**Step:** Check with a value: at $n = 8$, $\sqrt[3]{8^2} = \sqrt[3]{64} = 4$, and $8^{2/3} = 4$ too. The terms $\frac{1}{n^{2/3}}$ fall more slowly than $\frac1n$, so the total is even larger than the divergent harmonic total.

---

:: id=p-series-test-10 kp=p-series-test d=3
? Write $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n}}{n^{3}}$ as a p-series $\displaystyle\sum \frac{1}{n^{p}}$. Find $p$. Give an exact fraction.

**Answer:** \frac{5}{2}

**Solution:**
**Step:** The root is in the numerator, so combine the powers of $n$. Write $\sqrt n = n^{1/2}$, giving $\dfrac{n^{1/2}}{n^{3}}$.
**Step:** When you divide powers of the same base you subtract the exponents: $\dfrac{n^{1/2}}{n^{3}} = n^{1/2 - 3} = n^{-5/2}$.
**Step:** A negative exponent in the numerator means a positive exponent in the denominator, so the term is $\dfrac{1}{n^{5/2}}$ and $p = \dfrac52$.
**Step:** Since $\frac52 > 1$, the series converges. Check with numbers: $n = 4$ gives $\frac{2}{64} = \frac{1}{32}$, and $\frac{1}{4^{5/2}} = \frac{1}{32}$. ✓.

---

:: id=p-series-test-11 kp=p-series-test d=3
? Write $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt[3]{n}}{n^{2}}$ as a p-series $\displaystyle\sum \frac{1}{n^{p}}$. Find $p$. Give an exact fraction.

**Answer:** \frac{5}{3}

**Solution:**
**Step:** The root is in the numerator, so combine the powers of $n$. Write $\sqrt[3]{n} = n^{1/3}$, giving $\dfrac{n^{1/3}}{n^{2}}$.
**Step:** Subtract the exponents when dividing: $\dfrac{n^{1/3}}{n^{2}} = n^{1/3 - 2}$. Since $2 = \frac63$, the exponent is $\frac13 - \frac63 = -\frac53$.
**Step:** So the term is $n^{-5/3} = \dfrac{1}{n^{5/3}}$ and $p = \dfrac53$.
**Step:** Since $\frac53 \approx 1.67 > 1$, the series converges. Check: $n = 8$ gives $\frac{2}{64} = \frac1{32}$ and $\frac{1}{8^{5/3}} = \frac{1}{2^5} = \frac1{32}$ ✓.

---

:: id=p-series-test-17 kp=p-series-test d=1
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{9}{n^{4}}$. What does it say?

1. It diverges, because it is a p-series with $p = 4$
2. It diverges, because it is a p-series with $p = 9$
3. It converges, because it is a p-series with $p = 9$
4. The p-series test cannot be used
5. It converges, because it is $9$ times a p-series with $p = 4$

**Correct:** 5

**Solution:**
**Step:** Pull the constant out: $\displaystyle\sum \frac{9}{n^4} = 9\sum \frac{1}{n^4}$. The remaining series has the p-series shape, with exponent $4$ on $n$, so $p = 4$.
**Step:** Since $p = 4 > 1$, the p-series test says it converges.
**Step:** A constant multiple of a convergent series is convergent, so $\sum \frac{9}{n^4}$ converges (option 5). The $9$ is a multiplier and not the exponent, so it plays no role in the test.

---

:: id=p-series-test-18 kp=p-series-test d=2
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{5}{8n}$. What does it say?

1. It converges, because it is a p-series with $p = 1$
2. It converges, because it is a p-series with $p = 8$
3. It diverges, because it is a p-series with $p = 8$
4. It diverges, because it is $\tfrac58$ times a p-series with $p = 1$
5. The p-series test cannot be used

**Correct:** 4

**Solution:**
**Step:** Pull the constant out: $\displaystyle\sum \frac{5}{8n} = \frac58\sum \frac{1}{n}$. The remaining series has the form $\sum \frac{1}{n^1}$, so $p = 1$ (the $8$ is a constant, not an exponent).
**Step:** Since $p = 1 \le 1$, the p-series test says the series diverges: it is the harmonic series.
**Step:** A nonzero constant multiple of a divergent series still diverges, so $\sum \frac{5}{8n}$ diverges (option 4). Multiplying by a small constant such as $\frac58$ cannot make an infinite total finite.

---

:: id=p-series-test-19 kp=p-series-test d=1
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[4]{n}}$. What does it say?

1. It converges, because it is a p-series with $p = 4$
2. It diverges, because it is a p-series with $p = 4$
3. It diverges, because it is a p-series with $p = \tfrac14$
4. It converges, because it is a p-series with $p = \tfrac14$
5. The p-series test cannot be used

**Correct:** 3

**Solution:**
**Step:** Rewrite the fourth root as a power: $\sqrt[4]{n} = n^{1/4}$. So the term is $\dfrac{1}{n^{1/4}}$ and $p = \dfrac14$.
**Step:** Since $p = \frac14 \le 1$, the p-series test says the series diverges.
**Step:** The root index $4$ goes into the denominator of the exponent, so $p$ is $\frac14$ and not $4$. A larger root makes the terms bigger, not smaller, so divergence is plausible: the terms $\frac{1}{\sqrt[4]{n}}$ are bigger than $\frac{1}{n}$.

---

:: id=p-series-test-20 kp=p-series-test d=2
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \frac{3}{\sqrt[5]{n^{7}}}$. What does it say?

1. It diverges, because it is a p-series with $p = \tfrac57$
2. It converges, because it is a p-series with $p = \tfrac57$
3. It converges, because it is $3$ times a p-series with $p = \tfrac75$
4. It diverges, because it is $3$ times a p-series with $p = \tfrac75$
5. The p-series test cannot be used

**Correct:** 3

**Solution:**
**Step:** Pull out the constant $3$ and rewrite the root as a power: $\sqrt[5]{n^7} = n^{7/5}$. The series is $3\displaystyle\sum \frac{1}{n^{7/5}}$, so $p = \dfrac75$.
**Step:** Since $p = \frac75 = 1.4 > 1$, the p-series test says $\sum \frac{1}{n^{7/5}}$ converges.
**Step:** A constant multiple of a convergent series converges, so the original series converges (option 3). The power goes over the root index: $\frac75$, not $\frac57$.

---

:: id=p-series-test-21 kp=p-series-test d=2
? Write $\displaystyle\sum_{n=1}^{\infty} \frac{2}{\sqrt[4]{n^{3}}}$ as a constant times a p-series. Find $p$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Pull the constant out: $\displaystyle\sum \frac{2}{\sqrt[4]{n^3}} = 2\sum \frac{1}{\sqrt[4]{n^3}}$. Now only the root remains to be turned into a power.
**Step:** Use $\sqrt[k]{n^m} = n^{m/k}$ with $k = 4$ and $m = 3$: $\sqrt[4]{n^3} = n^{3/4}$. So the series is $2\sum \dfrac{1}{n^{3/4}}$ and $p = \dfrac34$.
**Step:** Since $p = \frac34 \le 1$, the p-series test says the series diverges.
**Step:** Check with a value: $n = 16$ gives $\sqrt[4]{16^3} = \sqrt[4]{4096} = 8$ and $16^{3/4} = 8$ ✓.

---

:: id=p-series-test-22 kp=p-series-test d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{2}{n^{3/2}}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{9}{n^{2}\sqrt[3]{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[4]{n^{2}}}$

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** For each series, rewrite the term as a constant over one power of $n$, read off $p$, and apply the p-series test ($p > 1$ converges).
**Step:** Series I is already $2$ times $\frac{1}{n^{3/2}}$, so $p = \frac32 > 1$ and I converges.
**Step:** Series II: add the exponents in the denominator, $n^2\cdot n^{1/3} = n^{2 + 1/3} = n^{7/3}$. So the series is $9\sum \frac{1}{n^{7/3}}$ with $p = \frac73 > 1$, and II converges.
**Step:** Series III: $\sqrt[4]{n^2} = n^{2/4} = n^{1/2}$, so $p = \frac12 \le 1$ and III diverges. The answer is I and II only.

---

:: id=p-series-test-23 kp=p-series-test d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n}}{n}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{4}{n^{1.1}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{3}{n}$

1. I only
2. II only
3. I and III only
4. III only
5. I and II only

**Correct:** 2

**Solution:**
**Step:** For each series, rewrite the term as a constant over one power of $n$, read off $p$, and apply the p-series test.
**Step:** Series I: divide the powers by subtracting exponents, $\dfrac{\sqrt n}{n} = \dfrac{n^{1/2}}{n^{1}} = n^{1/2 - 1} = n^{-1/2} = \dfrac{1}{n^{1/2}}$. So $p = \frac12 \le 1$ and I diverges.
**Step:** Series II is $4$ times a p-series with $p = 1.1 > 1$, so II converges.
**Step:** Series III is $3$ times the harmonic series ($p = 1$), so III diverges. Only II converges, so the answer is II only.

---

:: id=p-series-test-24 kp=p-series-test d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{n^{2}}{n^{4}}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n}}{n^{3/2}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{5}{n\sqrt{n}}$

1. II only
2. I only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** For each series, combine the powers of $n$ into one exponent, read off $p$, and apply the test ($p > 1$ converges).
**Step:** Series I: $\dfrac{n^2}{n^4} = n^{2-4} = n^{-2} = \dfrac{1}{n^2}$, so $p = 2 > 1$ and I converges.
**Step:** Series II: $\dfrac{n^{1/2}}{n^{3/2}} = n^{1/2 - 3/2} = n^{-1} = \dfrac1n$. This is the harmonic series, with $p = 1$, so II diverges. It looks like a messy convergent series, but the exponents collapse to exactly $1$.
**Step:** Series III: $n\sqrt n = n^{1}\cdot n^{1/2} = n^{3/2}$, so the series is $5\sum \frac{1}{n^{3/2}}$ with $p = \frac32 > 1$, and III converges. The answer is I and III only.

---

:: id=p-series-test-26 kp=p-series-test d=3
? Write $\displaystyle\sum_{n=1}^{\infty} \frac{n^{2/3}}{n^{4}}$ as a p-series $\displaystyle\sum \frac{1}{n^{p}}$. Find $p$. Give an exact fraction.

**Answer:** \frac{10}{3}

**Solution:**
**Step:** Both the numerator and the denominator are powers of $n$, so combine them. Dividing powers of the same base subtracts the exponents: $\dfrac{n^{2/3}}{n^{4}} = n^{2/3 - 4}$.
**Step:** Use a common denominator, $4 = \frac{12}{3}$, so the exponent is $\frac23 - \frac{12}{3} = -\frac{10}{3}$.
**Step:** A negative exponent in the numerator is a positive exponent in the denominator: $n^{-10/3} = \dfrac{1}{n^{10/3}}$, so $p = \dfrac{10}{3}$.
**Step:** Since $\frac{10}{3} \approx 3.33 > 1$, the series converges.

---

:: id=p-series-test-27 kp=p-series-test d=3
? Write $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n}}{n^{2}\,\sqrt[3]{n}}$ as a p-series $\displaystyle\sum \frac{1}{n^{p}}$. Find $p$. Give an exact fraction.

**Answer:** \frac{11}{6}

**Solution:**
**Step:** Turn every root into a power of $n$: $\sqrt n = n^{1/2}$ and $\sqrt[3]{n} = n^{1/3}$. The term is $\dfrac{n^{1/2}}{n^{2}\cdot n^{1/3}}$.
**Step:** First combine the denominator by adding exponents: $n^{2}\cdot n^{1/3} = n^{2 + 1/3} = n^{7/3}$.
**Step:** Now divide, subtracting exponents: $\dfrac{n^{1/2}}{n^{7/3}} = n^{1/2 - 7/3}$. With the common denominator $6$, $\frac12 - \frac73 = \frac36 - \frac{14}{6} = -\frac{11}{6}$.
**Step:** The term is $n^{-11/6} = \dfrac{1}{n^{11/6}}$, so $p = \dfrac{11}{6}$. Since $\frac{11}{6} \approx 1.83 > 1$, the series converges.

---

:: id=p-series-test-28 kp=p-series-test d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt[3]{n}}{\sqrt{n^{5}}}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n}\,\sqrt[3]{n}}{n^{3/2}}$

III. $\displaystyle\sum_{n=1}^{\infty} \left(\frac{2}{n}\right)^{3/2}$

1. I and II only
2. II and III only
3. I and III only
4. I only
5. III only

**Correct:** 3

**Solution:**
**Step:** For each series, combine everything into one power of $n$ (and a constant), then read off $p$.
**Step:** Series I: $\sqrt{n^5} = n^{5/2}$, so the term is $\dfrac{n^{1/3}}{n^{5/2}} = n^{1/3 - 5/2} = n^{2/6 - 15/6} = n^{-13/6}$. So $p = \frac{13}{6} > 1$ and I converges.
**Step:** Series II: the numerator is $n^{1/2}\cdot n^{1/3} = n^{5/6}$, so the term is $\dfrac{n^{5/6}}{n^{3/2}} = n^{5/6 - 9/6} = n^{-4/6} = n^{-2/3}$. So $p = \frac23 \le 1$ and II diverges.
**Step:** Series III: distribute the power over the fraction, $\left(\dfrac2n\right)^{3/2} = \dfrac{2^{3/2}}{n^{3/2}}$. This is the constant $2^{3/2} = 2\sqrt2$ times a p-series with $p = \frac32 > 1$, so III converges.
**Step:** Only I and III converge, so the answer is I and III only. A series whose exponents involve several roots is still just a p-series once you add and subtract the exponents carefully.

---

:: id=p-series-test-29 kp=p-series-test d=4
? Write $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{0.4}\cdot n^{0.7}}$ as a p-series $\displaystyle\sum \frac{1}{n^{p}}$. Find $p$.

**Answer:** 1.1

**Solution:**
**Step:** Two different powers of $n$ are multiplied in the denominator. When you multiply powers of the same base you add the exponents.
**Step:** So $n^{0.4}\cdot n^{0.7} = n^{0.4 + 0.7} = n^{1.1}$, and the term is $\dfrac{1}{n^{1.1}}$.
**Step:** Hence $p = 1.1$. Each factor alone ($p = 0.4$ or $p = 0.7$) would give a divergent series, but the product has exponent $1.1 > 1$, so the series converges.
**Step:** Check with $n = 100$: $100^{0.4} \approx 6.31$ and $100^{0.7} \approx 25.12$, whose product is about $158.5$, and $100^{1.1} \approx 158.5$ ✓.

---

:: id=p-series-test-30 kp=p-series-test d=5
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{n^{2/3}}{n^{5/3}}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}\,\sqrt[3]{n}\,\sqrt[6]{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{0.5}\cdot n^{0.6}}$

1. I only
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Each series hides its exponent in a product or a quotient of powers. Combine them into a single power of $n$ and compare $p$ with $1$.
**Step:** Series I: divide powers by subtracting exponents, $\dfrac{n^{2/3}}{n^{5/3}} = n^{2/3 - 5/3} = n^{-1} = \dfrac1n$. This is the harmonic series, $p = 1$, so I diverges.
**Step:** Series II: write each root as a power and add the exponents in the denominator, $\sqrt n\,\sqrt[3]{n}\,\sqrt[6]{n} = n^{1/2}\cdot n^{1/3}\cdot n^{1/6} = n^{1/2 + 1/3 + 1/6}$. With the common denominator $6$, $\frac36 + \frac26 + \frac16 = \frac66 = 1$. So the term is $\frac{1}{n}$ again, and II diverges.
**Step:** Series III: $n^{0.5}\cdot n^{0.6} = n^{1.1}$, so $p = 1.1 > 1$ and III converges.
**Step:** Only III converges, so the answer is III only. Notice that I and II look quite different from the harmonic series but collapse to exactly $p = 1$, the boundary case that diverges.

---

:: id=p-series-test-31 kp=p-series-test d=2
? Use the p-series test on $\displaystyle\sum_{n=4}^{\infty} \frac{1}{n^{3/2}}$. What does it say?

1. It diverges, because the sum does not start at $n = 1$
2. It converges, because it is a p-series with $p = 4$
3. It converges, because it is a p-series with $p = \tfrac32$, and the starting index does not matter
4. It diverges, because it is a p-series with $p = \tfrac32$
5. The p-series test cannot be used, because the sum starts at $n = 4$

**Correct:** 3

**Solution:**
**Step:** The term is $\dfrac{1}{n^{3/2}}$, so the exponent on $n$ is $\frac32$ and $p = \frac32$. The number $4$ below the sigma is only where the sum starts; it is not the exponent.
**Step:** Where a series starts never affects whether it converges, because leaving out the first three terms $\frac{1}{1}, \frac{1}{2^{3/2}}, \frac{1}{3^{3/2}}$ only removes a finite amount. So the series behaves exactly like $\sum_{n=1}^{\infty} \frac{1}{n^{3/2}}$.
**Step:** Since $p = \frac32 > 1$, the series converges (option 3). Its total is smaller than the version starting at $n = 1$, but both are finite.

---

:: id=p-series-test-32 kp=p-series-test d=3
? Use the p-series test on $\displaystyle\sum_{n=1}^{\infty} \left(\frac{3}{n}\right)^{3/2}$. What does it say?

1. It converges, because it is a p-series with $p = 3$
2. It converges, because it is a constant times a p-series with $p = \tfrac32$
3. It diverges, because it is a constant times a p-series with $p = \tfrac32$
4. It diverges, because the terms involve the constant $3$
5. The p-series test cannot be used

**Correct:** 2

**Solution:**
**Step:** The power applies to the whole fraction $\frac3n$, so distribute it over the top and the bottom: $\left(\dfrac3n\right)^{3/2} = \dfrac{3^{3/2}}{n^{3/2}}$.
**Step:** The top $3^{3/2} = 3\sqrt3$ is just a constant. So the series is $3\sqrt3 \displaystyle\sum \frac{1}{n^{3/2}}$, a constant times a p-series with $p = \frac32$.
**Step:** Since $p = \frac32 > 1$, the p-series converges, and so does the constant multiple (option 2). The exponent that matters is the one on $n$, which is $\frac32$, not $3$.
**Step:** Check with a value: at $n = 3$ the term is $\left(\frac33\right)^{3/2} = 1$, and the rewritten form gives $\frac{3^{3/2}}{3^{3/2}} = 1$ as well, so the two forms agree.

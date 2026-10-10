---
topic: ratio-and-root-tests
title: The Ratio Test and the Root Test
order: 28
kps:
  - key: ratio-test
    title: Deciding convergence with the ratio of successive terms
    prerequisites: [geometric-series/geometric-series-convergence, limits-of-sequences/limit-by-growth-rates]
  - key: root-test
    title: Deciding convergence with the nth root of the terms
    prerequisites: [geometric-series/geometric-series-convergence, limits-of-sequences/limit-by-growth-rates]
mistakes:
  ratio-inverted: "The ratio is the later term over the earlier one: $\\left|a_{n+1}/a_n\\right|$."
  factorial-shift-slip: "Remember $(n+1)! = (n+1)\\,n!$, so the factorials cancel and leave a factor $n+1$."
  l-equals-one-misread: "When $L = 1$ the test gives no information. The series can converge or diverge."
  threshold-reversed: "$L < 1$ means convergence and $L > 1$ means divergence. It is the geometric series rule applied to the limit."
  absolute-value-dropped: "The tests use $|a_n|$ or $|a_{n+1}/a_n|$, so a sign factor like $(-1)^n$ disappears from $L$."
  root-computation-slip: "Take the $n$th root of every factor. $(c^n)^{1/n} = c$ and $(n^k)^{1/n} \\to 1$."
  wrong-tool: "This form is easier with the other test. The ratio test suits factorials; the root test suits terms raised to the $n$th power."
---

# Lesson: full
:: id=ratio-and-root-tests-lesson minutes=22 title="The ratio test and the root test"

## The ratio test
:: role=tutorial

A geometric series converges when its ratio has size below $1$. The **ratio test** extends that idea to any series by looking at how the terms change from one to the next in the long run. Let

$$L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|.$$

- $L < 1$: $\sum a_n$ **converges absolutely**.
- $L > 1$ (including $L = \infty$): $\sum a_n$ **diverges**.
- $L = 1$: **no conclusion**. $\sum \frac1n$ diverges and $\sum \frac{1}{n^2}$ converges, and both have $L = 1$.

The ratio test shines on terms with factorials and exponentials, because they cancel in $a_{n+1}/a_n$.

---

## Example: a factorial and an exponential
:: role=example kp=ratio-test

Decide $\displaystyle\sum_{n=1}^{\infty} \frac{4^{\,n}}{n!}$.

**Choose the tool.** The term has an exponential $4^n$ and a factorial $n!$. Both of these simplify when we divide one term by the one before it, so the ratio test is the natural choice.

**Write the next term.** Replace every $n$ by $n+1$: $a_{n+1} = \dfrac{4^{n+1}}{(n+1)!}$.

**Form the ratio.** Dividing by $a_n$ is the same as multiplying by its reciprocal:

$$\frac{a_{n+1}}{a_n} = \frac{4^{n+1}}{(n+1)!}\cdot\frac{n!}{4^{n}}.$$

**Cancel.** The exponentials give $\dfrac{4^{n+1}}{4^{n}} = 4$. For the factorials, $(n+1)! = (n+1)\cdot n!$, so $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1}$. The ratio is

$$\frac{a_{n+1}}{a_n} = \frac{4}{n+1} \to 0.$$

**Conclude.** $L = 0 < 1$, so the ratio test says the series converges. In words: eventually each term is a tiny fraction of the one before, much faster than any geometric series.

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-1
? For $a_n = \dfrac{n}{3^{\,n}}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{3}
**Explain:** Form the ratio of the next term to the current one: $\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{3^{n+1}}\cdot\dfrac{3^{n}}{n}$. The powers of $3$ collapse to a single factor $\dfrac13$, and what is left is $\dfrac{n+1}{n} = 1 + \dfrac1n \to 1$. So $L = \dfrac13\cdot 1 = \dfrac13$. Because $L < 1$, the ratio test tells us the series converges (absolutely).

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-1b
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{5^{\,n}}$?

1. It converges, since $L = 0$ {mistake=ratio-inverted}
2. It diverges, since $L = \infty$
3. It converges, since $L = \tfrac15$ {mistake=factorial-shift-slip}
4. It is inconclusive, since $L = 1$ {mistake=l-equals-one-misread}
5. It converges, since the terms are positive {mistake=threshold-reversed}

**Correct:** 2
**Explain:** Write the ratio $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!}{5^{n+1}}\cdot\dfrac{5^{n}}{n!}$. The factorials cancel down to the single factor $n+1$ (because $(n+1)! = (n+1)\,n!$), and the powers of $5$ cancel down to $\dfrac15$. The ratio is $\dfrac{n+1}{5}$, which grows without bound, so $L = \infty > 1$ and the series diverges. Factorials in the numerator beat exponentials, so the terms themselves blow up.

---

## The root test
:: role=tutorial

When each term is built from an $n$th power, take the $n$th root instead. Let

$$L = \lim_{n\to\infty} \sqrt[n]{|a_n|}.$$

The conclusions are the same: $L < 1$ converges (absolutely), $L > 1$ diverges, $L = 1$ is inconclusive. Useful limits: $(c^n)^{1/n} = c$, $n^{1/n} \to 1$, $\left(1 + \frac{k}{n}\right)^{n} \to e^{k}$.

---

## Example: a term raised to the nth power
:: role=example kp=root-test

Decide $\displaystyle\sum_{n=1}^{\infty} \left(\frac{2n + 1}{3n + 4}\right)^{n}$.

**Choose the tool.** The whole term is raised to the $n$th power. Taking the $n$th root will undo that power, so the root test is the natural choice.

**Take the $n$th root.** Since the base is positive, $|a_n| = a_n$ and

$$\sqrt[n]{a_n} = \frac{2n+1}{3n+4}.$$

**Find the limit.** Divide the top and bottom by $n$: $\dfrac{2 + 1/n}{3 + 4/n} \to \dfrac{2}{3}$.

**Conclude.** $L = \dfrac23 < 1$, so the root test says the series converges. In words: the terms behave like $\left(\tfrac23\right)^n$, a convergent geometric series.

---

:: role=check kp=root-test id=root-test-lesson-check-1
? For $a_n = \left(\dfrac{4n}{5n + 1}\right)^{n}$, find $L = \lim \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{4}{5}
**Explain:** The whole term is an $n$th power, so the $n$th root removes the exponent: $\sqrt[n]{a_n} = \dfrac{4n}{5n+1}$. Divide the top and bottom by $n$ to see the limit, $\dfrac{4}{5 + 1/n} \to \dfrac45$. Since $L = \tfrac45 < 1$, the root test says the series converges.

---

:: role=check kp=root-test id=root-test-lesson-check-1b
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \frac{2^{\,n}}{n^{\,n}}$?

1. It converges, since $L = 0$
2. It diverges, since $L = 2$ {mistake=root-computation-slip}
3. It is inconclusive, since $L = 1$ {mistake=l-equals-one-misread}
4. It diverges, since $n^n$ is large {mistake=threshold-reversed}
5. It converges, since $L = 2 > 1$ {mistake=threshold-reversed}

**Correct:** 1
**Explain:** Both the numerator and denominator are $n$th powers, so write the term as $\left(\dfrac{2}{n}\right)^{n}$. Taking the $n$th root gives $\dfrac{2}{n}$, which tends to $0$. Since $L = 0 < 1$ the root test says the series converges. Note that the base $\dfrac2n$ eventually becomes tiny, which is why this converges far faster than a geometric series.

---

# Lesson: recap
:: id=ratio-and-root-tests-recap minutes=5

## Recap
:: role=tutorial

Ratio test: $L = \lim |a_{n+1}/a_n|$. Root test: $L = \lim |a_n|^{1/n}$. Either way: $L < 1$ converges, $L > 1$ diverges, $L = 1$ tells nothing. Prefer the ratio test for factorials and the root test for $n$th powers.

---

## Ratio test
:: role=example kp=ratio-test

Decide $\sum \dfrac{2^n}{n^2}$. It has an exponential and a polynomial, so use the ratio test. Form the ratio of consecutive terms and separate the exponential part from the polynomial part:

$$\frac{a_{n+1}}{a_n} = \frac{2^{n+1}}{(n+1)^2}\cdot\frac{n^2}{2^n} = 2\left(\frac{n}{n+1}\right)^2.$$

As $n \to \infty$, $\dfrac{n}{n+1} \to 1$, so $L = 2 > 1$ and the series diverges. The exponential wins over the polynomial.

---

## Root test
:: role=example kp=root-test

Decide $\sum \left(\dfrac{1}{\ln n}\right)^{n}$. The term is an $n$th power, so use the root test. The $n$th root removes the exponent:

$$\sqrt[n]{a_n} = \frac{1}{\ln n}.$$

Since $\ln n \to \infty$, this tends to $0$, so $L = 0 < 1$ and the series converges.

---

# Practice

:: id=ratio-test-01 kp=ratio-test d=1
? For $a_n = \dfrac{n}{2^{\,n}}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** The terms have a power of $n$ times $2^{-n}$, so the ratio of consecutive terms will keep the $\tfrac12$ from the exponential and leave a factor $\dfrac{n+1}{n}$ that tends to $1$. The limit is therefore $L = \tfrac12$.
**Solution:**
**Step:** We want $L = \lim\left|\dfrac{a_{n+1}}{a_n}\right|$ for $a_n = \dfrac{n}{2^n}$. The ratio test always starts by building the ratio of the next term to the current one, so write down $a_{n+1}$ by replacing every $n$ with $n+1$: $a_{n+1} = \dfrac{n+1}{2^{n+1}}$.
**Step:** Divide $a_{n+1}$ by $a_n$, which means multiplying by the reciprocal of $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{n+1}{2^{n+1}}\cdot\frac{2^{n}}{n}.$$
**Step:** Separate the two kinds of pieces. The powers of $2$ combine as $\dfrac{2^n}{2^{n+1}} = \dfrac12$, and the powers of $n$ give $\dfrac{n+1}{n}$. So the ratio equals $\dfrac12\cdot\dfrac{n+1}{n}$.
**Step:** Take the limit. As $n \to \infty$, $\dfrac{n+1}{n} = 1 + \dfrac1n \to 1$, so $L = \dfrac12\cdot 1 = \dfrac12$. Since $L < 1$, this series would converge by the ratio test.

---

:: id=ratio-test-02 kp=ratio-test d=1
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{3^{\,n}}{n!}$?

1. It converges, since $L = 0$
2. It diverges, since $L = 3$ {mistake=ratio-inverted}
3. It is inconclusive {mistake=l-equals-one-misread}
4. It diverges, since $n!$ grows {mistake=threshold-reversed}
5. It converges, since $L = 3 < 1$ {mistake=threshold-reversed}

**Correct:** 1
**Explain:** A factorial in the denominator grows much faster than any exponential, and in the ratio the factorials cancel to leave $\dfrac{1}{n+1}$. The ratio is $\dfrac{3}{n+1} \to 0$, and $0 < 1$, so the series converges.
**Solution:**
**Step:** Because the term contains $n!$ and $3^n$, the ratio test is the natural choice: both pieces simplify when divided by the previous term. We need $L = \lim\left|\dfrac{a_{n+1}}{a_n}\right|$ with $a_n = \dfrac{3^n}{n!}$.
**Step:** Build the ratio, replacing $n$ by $n+1$ in the numerator term and flipping $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{3^{n+1}}{(n+1)!}\cdot\frac{n!}{3^{n}}.$$
**Step:** Cancel. $\dfrac{3^{n+1}}{3^n} = 3$, and since $(n+1)! = (n+1)\cdot n!$, the quotient $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1}$. So the ratio is $\dfrac{3}{n+1}$.
**Step:** As $n \to \infty$ the denominator grows without bound, so $\dfrac{3}{n+1} \to 0$. Hence $L = 0$.
**Step:** Interpret: $L = 0 < 1$, so by the ratio test the series converges. Be careful not to say $L = 3$, which comes from not cancelling the factorials properly.

---

:: id=ratio-test-03 kp=ratio-test d=1
? For $a_n = \dfrac{5^{\,n}}{n!}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 0
**Explain:** With $a_n = \dfrac{5^n}{n!}$ the ratio collapses to $\dfrac{5}{n+1}$, because the exponential contributes a constant factor $5$ and the factorial contributes $\dfrac{1}{n+1}$. That tends to $0$.
**Solution:**
**Step:** Replace $n$ by $n+1$ to get $a_{n+1} = \dfrac{5^{n+1}}{(n+1)!}$, then form the ratio $\dfrac{a_{n+1}}{a_n} = \dfrac{5^{n+1}}{(n+1)!}\cdot\dfrac{n!}{5^{n}}$.
**Step:** Cancel in two places. The exponentials give $\dfrac{5^{n+1}}{5^{n}} = 5$. The factorials give $\dfrac{n!}{(n+1)!} = \dfrac{n!}{(n+1)\,n!} = \dfrac{1}{n+1}$.
**Step:** The ratio simplifies to $\dfrac{5}{n+1}$. As $n$ grows the denominator grows and the fraction shrinks toward $0$, so $L = 0$.
**Step:** Since $0 < 1$, the ratio test concludes the series $\sum \dfrac{5^n}{n!}$ converges. (This is the series for $e^5$, which is a good sign.)

---

:: id=ratio-test-04 kp=ratio-test d=2
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{7^{\,n}}$?

1. It diverges, since $L = \infty$
2. It converges, since $L = \tfrac17$ {mistake=factorial-shift-slip}
3. It converges, since $L = 0$ {mistake=ratio-inverted}
4. It is inconclusive {mistake=l-equals-one-misread}
5. It diverges, since $L = 7$ {mistake=factorial-shift-slip}

**Correct:** 1
**Explain:** Now the factorial is in the numerator, so the terms grow. The ratio is $\dfrac{n+1}{7}$, which tends to $\infty$, and $L > 1$ means the series diverges. A factorial on top always beats a fixed exponential on the bottom.
**Solution:**
**Step:** The term $\dfrac{n!}{7^n}$ has a factorial and an exponential, so we use the ratio test. Write $a_{n+1} = \dfrac{(n+1)!}{7^{n+1}}$ and divide by $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{7^{n+1}}\cdot\frac{7^{n}}{n!}.$$
**Step:** The factorial part is $\dfrac{(n+1)!}{n!} = n+1$, now in the numerator. The exponential part is $\dfrac{7^n}{7^{n+1}} = \dfrac17$. The ratio is therefore $\dfrac{n+1}{7}$.
**Step:** As $n \to \infty$, $\dfrac{n+1}{7}$ grows without bound, so $L = \infty$.
**Step:** Because $L > 1$ (here $L = \infty$), the ratio test says the series diverges. This matches intuition: the terms $\dfrac{n!}{7^n}$ do not even tend to $0$.

---

:: id=ratio-test-05 kp=ratio-test d=2
? For $a_n = \dfrac{7^{\,n+1}}{4^{\,n+2}}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{7}{4}
**Explain:** When $a_n$ is a pure exponential, every term is the previous one multiplied by the same number, so the ratio is a constant. Here the constant is $\dfrac{7}{4}$ and $L = \dfrac74 > 1$, which means the series diverges.
**Solution:**
**Step:** Replace $n$ by $n+1$: $a_{n+1} = \dfrac{7^{n+2}}{4^{n+3}}$. The ratio of consecutive terms is $$\frac{a_{n+1}}{a_n} = \frac{7^{n+2}}{4^{n+3}}\cdot\frac{4^{n+2}}{7^{n+1}}.$$
**Step:** Combine like bases using $\dfrac{c^{m}}{c^{k}} = c^{m-k}$. For $7$: $\dfrac{7^{n+2}}{7^{n+1}} = 7$. For $4$: $\dfrac{4^{n+2}}{4^{n+3}} = \dfrac14$.
**Step:** So the ratio equals $7\cdot\dfrac14 = \dfrac74$ for every $n$. A constant has the same limit, so $L = \dfrac74$.
**Step:** Since $L = \tfrac74 > 1$, the ratio test says the series diverges. (It is a geometric series with ratio $\tfrac74$, and its terms grow.)

---

:: id=ratio-test-06 kp=ratio-test d=2
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n + 1}{3^{\,n}}$?

1. It converges, since $L = \tfrac13$
2. It diverges, since $L = 3$ {mistake=ratio-inverted}
3. It is inconclusive {mistake=l-equals-one-misread}
4. It converges, since $L = 0$ {mistake=factorial-shift-slip}
5. It diverges, since $L = 1$ {mistake=l-equals-one-misread}

**Correct:** 1
**Explain:** The term is a polynomial over $3^n$. The polynomial part has a ratio that tends to $1$, so the limit is decided by the exponential: $L = \dfrac13 < 1$ and the series converges.
**Solution:**
**Step:** Set $a_n = \dfrac{n+1}{3^n}$. Then $a_{n+1} = \dfrac{n+2}{3^{n+1}}$, so $$\frac{a_{n+1}}{a_n} = \frac{n+2}{3^{n+1}}\cdot\frac{3^{n}}{n+1}.$$
**Step:** The powers of $3$ give $\dfrac{3^n}{3^{n+1}} = \dfrac13$, and what is left is $\dfrac{n+2}{n+1}$. The ratio is $\dfrac13\cdot\dfrac{n+2}{n+1}$.
**Step:** As $n \to \infty$, $\dfrac{n+2}{n+1} = \dfrac{1 + 2/n}{1 + 1/n} \to 1$, so $L = \dfrac13$.
**Step:** The ratio test then gives convergence because $L = \tfrac13 < 1$. Note that polynomial factors never change $L$ when there is an exponential present: they always contribute a factor tending to $1$.

---

:: id=ratio-test-07 kp=ratio-test d=3
? For $a_n = \dfrac{n^{2}}{3^{\,n}}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{3}
**Explain:** For $a_n = \dfrac{n^2}{3^n}$ the exponential supplies a factor $\tfrac13$ and the polynomial supplies $\left(\dfrac{n+1}{n}\right)^2 \to 1$. Hence $L = \tfrac13$, below $1$, so the series converges.
**Solution:**
**Step:** We need $\lim\left|\dfrac{a_{n+1}}{a_n}\right|$ for $a_n = \dfrac{n^2}{3^n}$. Start by writing the next term, $a_{n+1} = \dfrac{(n+1)^2}{3^{n+1}}$, and divide by $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{3^{n+1}}\cdot\frac{3^n}{n^2}.$$
**Step:** Regroup into a polynomial part and an exponential part: $$\frac{a_{n+1}}{a_n} = \left(\frac{n+1}{n}\right)^{2}\cdot\frac{3^n}{3^{n+1}} = \frac13\left(\frac{n+1}{n}\right)^{2}.$$
**Step:** Now simplify the inside: $\dfrac{n+1}{n} = 1 + \dfrac1n$, which tends to $1$ as $n \to \infty$. Then squaring a quantity that tends to $1$ still gives $1$.
**Step:** Therefore $L = \dfrac13\cdot 1 = \dfrac13$.
**Step:** Interpretation: since $L = \tfrac13 < 1$ the ratio test says $\sum \dfrac{n^2}{3^n}$ converges. This shows a general rule: a polynomial cannot overpower an exponential.

---

:: id=ratio-test-08 kp=ratio-test d=3
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{(2n)!}$?

1. It converges, since $L = 0$
2. It diverges, since $L = \infty$ {mistake=factorial-shift-slip}
3. It converges, since $L = \tfrac12$ {mistake=factorial-shift-slip}
4. It is inconclusive {mistake=l-equals-one-misread}
5. It diverges, since $L = 2$ {mistake=ratio-inverted}

**Correct:** 1
**Explain:** The ratio contains $\dfrac{(n+1)!}{n!} = n+1$ on top but $\dfrac{(2n)!}{(2n+2)!} = \dfrac{1}{(2n+2)(2n+1)}$ below. Net effect, $\dfrac{n+1}{(2n+2)(2n+1)} = \dfrac{1}{2(2n+1)} \to 0$, so the series converges. The denominator factorial $(2n)!$ grows faster than $n!$.
**Solution:**
**Step:** The terms are quotients of factorials, which suggests the ratio test. With $a_n = \dfrac{n!}{(2n)!}$ the next term has $n$ replaced by $n+1$ everywhere, so $a_{n+1} = \dfrac{(n+1)!}{(2n+2)!}$. Be careful here: $2n$ becomes $2(n+1) = 2n+2$.
**Step:** Form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(2n+2)!}\cdot\frac{(2n)!}{n!}.$$
**Step:** Cancel each pair of factorials. $\dfrac{(n+1)!}{n!} = n+1$. And $(2n+2)! = (2n+2)(2n+1)(2n)!$, so $\dfrac{(2n)!}{(2n+2)!} = \dfrac{1}{(2n+2)(2n+1)}$.
**Step:** Put them together: $$\frac{a_{n+1}}{a_n} = \frac{n+1}{(2n+2)(2n+1)}.$$ Since $2n+2 = 2(n+1)$, the factor $n+1$ cancels, leaving $\dfrac{1}{2(2n+1)}$.
**Step:** As $n \to \infty$ the denominator $2(2n+1)$ goes to infinity, so $L = 0$.
**Step:** Because $L = 0 < 1$ the ratio test says the series converges. The wrong answers come from forgetting that $(2n+2)!$ contains two new factors, not one.

---

:: id=ratio-test-09 kp=ratio-test d=3
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{3n}{3n^{2} + 7}$?

1. It is inconclusive, since $L = 1$
2. It converges, since $L = \tfrac13$ {mistake=ratio-inverted}
3. It diverges, since $L = \tfrac73$ {mistake=ratio-inverted}
4. It converges, since the terms tend to $0$ {mistake=l-equals-one-misread}
5. It diverges, since $L = 3$ {mistake=ratio-inverted}

**Correct:** 1
**Explain:** This is a rational function of $n$, and for such terms the ratio $\dfrac{a_{n+1}}{a_n}$ always tends to $1$, so $L = 1$ and the ratio test is silent. The ratio test is the wrong tool; a comparison with $\sum\dfrac1n$ is the right one.
**Solution:**
**Step:** The ratio test is built for terms with factorials or exponentials. Here $a_n = \dfrac{3n}{3n^2+7}$ is a rational function, but let us confirm what the test gives. The next term is $a_{n+1} = \dfrac{3(n+1)}{3(n+1)^2+7}$.
**Step:** Form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{3(n+1)}{3(n+1)^2+7}\cdot\frac{3n^2+7}{3n}.$$
**Step:** Find the limit by comparing leading terms. The numerator has leading behavior $3n \cdot 3n^2 = 9n^3$ and the denominator has leading behavior $3n^2\cdot 3n = 9n^3$ (both of degree 3), so the ratio tends to $\dfrac{9}{9} = 1$.
**Step:** So $L = 1$, which is the **inconclusive** case: the ratio test cannot decide. Remember that $L = 1$ is not the same as divergence.
**Step:** A different test settles it: $a_n \approx \dfrac{1}{n}$ for large $n$, so limit comparison with the harmonic series shows the series diverges. Rational terms are best handled by comparison, not by ratio.

---

:: id=ratio-test-10 kp=ratio-test d=4
? For $a_n = \dfrac{(2n)!}{(n!)^{2}}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 4
**Explain:** Each factorial changes by a few factors when $n$ increases by $1$: $(2n+2)! = (2n+2)(2n+1)(2n)!$ and $(n+1)! = (n+1)\,n!$. The ratio is $\dfrac{(2n+2)(2n+1)}{(n+1)^2}$, whose leading terms give $\dfrac{4n^2}{n^2} = 4$. So $L = 4$.
**Solution:**
**Step:** Replace $n$ by $n+1$ in $a_n = \dfrac{(2n)!}{(n!)^2}$. In the numerator $2n$ becomes $2n+2$, and in the denominator $n!$ becomes $(n+1)!$, so $a_{n+1} = \dfrac{(2n+2)!}{((n+1)!)^2}$.
**Step:** Form the ratio and group the numerators and denominators: $$\frac{a_{n+1}}{a_n} = \frac{(2n+2)!}{(2n)!}\cdot\frac{(n!)^2}{((n+1)!)^2}.$$
**Step:** Simplify the first quotient. $(2n+2)! = (2n+2)(2n+1)(2n)!$, so $\dfrac{(2n+2)!}{(2n)!} = (2n+2)(2n+1)$.
**Step:** Simplify the second quotient. $(n+1)! = (n+1)\,n!$, so $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1}$, and squaring gives $\dfrac{1}{(n+1)^2}$.
**Step:** Combine: $$\frac{a_{n+1}}{a_n} = \frac{(2n+2)(2n+1)}{(n+1)^2} = \frac{2(2n+1)}{n+1}.$$ Here we used $2n+2 = 2(n+1)$ to cancel one factor of $n+1$.
**Step:** Divide top and bottom by $n$: $\dfrac{2(2 + 1/n)}{1 + 1/n} \to \dfrac{2\cdot 2}{1} = 4$. So $L = 4 > 1$ and the series diverges.

---

:: id=ratio-test-11 kp=ratio-test d=4
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{2^{\,n}\, n!}{n^{\,n}}$?

1. It diverges, since $L = 2e > 1$ {mistake=ratio-inverted}
2. It converges, since $L = \dfrac{2}{e} \approx 0.74 < 1$
3. It diverges, since $L = 2$ {mistake=factorial-shift-slip}
4. It converges, since $L = 0$ {mistake=factorial-shift-slip}
5. It is inconclusive {mistake=l-equals-one-misread}

**Correct:** 2
**Explain:** The ratio contains $\dfrac{(n+1)!}{n!} = n+1$ in the numerator and $\dfrac{n^n}{(n+1)^{n+1}}$ from the powers, which together give $\dfrac{2}{(1+1/n)^n}$. This tends to $\dfrac{2}{e} \approx 0.74 < 1$, so the series converges.
**Solution:**
**Step:** With $a_n = \dfrac{2^n\,n!}{n^n}$, the factorial and the powers suggest the ratio test. The next term is $a_{n+1} = \dfrac{2^{n+1}(n+1)!}{(n+1)^{n+1}}$, so $$\frac{a_{n+1}}{a_n} = \frac{2^{n+1}(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^{n}}{2^{n}\,n!}.$$
**Step:** Cancel the easy parts. $\dfrac{2^{n+1}}{2^n} = 2$ and $\dfrac{(n+1)!}{n!} = n+1$. That leaves $$2\cdot(n+1)\cdot\frac{n^n}{(n+1)^{n+1}}.$$
**Step:** Write $(n+1)^{n+1} = (n+1)\cdot(n+1)^{n}$, so the extra $(n+1)$ cancels with the one in the numerator, leaving $$2\cdot\frac{n^n}{(n+1)^n} = 2\left(\frac{n}{n+1}\right)^{n} = \frac{2}{\left(1+\frac1n\right)^{n}}.$$
**Step:** Recall the standard limit $\left(1 + \dfrac1n\right)^{n} \to e$. Therefore the ratio tends to $\dfrac{2}{e} \approx 0.736$.
**Step:** Since $L = \dfrac2e < 1$, the ratio test says the series converges. Notice that the verdict depends on knowing $e > 2$; the estimate $e \approx 2.718$ is enough to settle it.

---

:: id=ratio-test-12 kp=ratio-test d=3
? What is the largest integer $x$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{n\,x^{\,n}}{3^{\,n}}$ is guaranteed to converge by the ratio test?

**Answer:** 2
**Explain:** Treat $x$ as a fixed number and compute $L$ as a function of $x$. The ratio simplifies to $\dfrac{n+1}{n}\cdot\dfrac{|x|}{3} \to \dfrac{|x|}{3}$, and convergence needs this to be less than $1$, i.e. $|x| < 3$. The largest integer satisfying that is $2$.
**Solution:**
**Step:** The series depends on $x$, so we find the values of $x$ for which the ratio test gives $L < 1$. With $a_n = \dfrac{n\,x^n}{3^n}$, we have $a_{n+1} = \dfrac{(n+1)\,x^{n+1}}{3^{n+1}}$.
**Step:** Form the absolute ratio: $$\left|\frac{a_{n+1}}{a_n}\right| = \frac{(n+1)|x|^{n+1}}{3^{n+1}}\cdot\frac{3^{n}}{n|x|^{n}} = \frac{n+1}{n}\cdot\frac{|x|}{3}.$$
**Step:** Take the limit. $\dfrac{n+1}{n} \to 1$, and $|x|/3$ does not depend on $n$, so $L = \dfrac{|x|}{3}$.
**Step:** The test guarantees convergence when $L < 1$, that is $\dfrac{|x|}{3} < 1$, which gives $|x| < 3$, so $-3 < x < 3$.
**Step:** The integers in this interval are $-2, -1, 0, 1, 2$. The largest is $2$. At $x = 3$ we would have $L = 1$, which is inconclusive, so $x = 3$ is not guaranteed.

---

:: id=ratio-test-13 kp=ratio-test d=4
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2}}$?

1. It is inconclusive, since $L = 1$
2. It converges, since $L < 1$ {mistake=threshold-reversed}
3. It diverges, since $L = 1$ {mistake=l-equals-one-misread}
4. It converges, since $L = 1$ {mistake=l-equals-one-misread}
5. It diverges, since $L > 1$ {mistake=threshold-reversed}

**Correct:** 1
**Explain:** The ratio of consecutive terms of $\dfrac{1}{n^2}$ is $\left(\dfrac{n}{n+1}\right)^2 \to 1$, so $L = 1$ and the test says nothing. The series does converge, but only a different test (the $p$-series test with $p = 2$) can show it.
**Solution:**
**Step:** A rational term like $\dfrac{1}{n^2}$ has no factorial or exponential, but let us compute the ratio anyway: $a_{n+1} = \dfrac{1}{(n+1)^2}$, so $\dfrac{a_{n+1}}{a_n} = \dfrac{n^2}{(n+1)^2}$.
**Step:** Take the limit: $\dfrac{n^2}{(n+1)^2} = \left(\dfrac{n}{n+1}\right)^2 = \left(\dfrac{1}{1+1/n}\right)^{2} \to 1$. So $L = 1$.
**Step:** When $L = 1$ the ratio test is **inconclusive**. It does not mean diverges and it does not mean converges. We have to look elsewhere.
**Step:** A good illustration is that $\sum\dfrac1n$ also gives $L = 1$ but diverges, while $\sum\dfrac{1}{n^2}$ gives $L = 1$ and converges. Same $L$, different outcomes, so the ratio test cannot tell them apart. The $p$-series test would show this one converges.

---

:: id=ratio-test-14 kp=ratio-test d=4
? For $a_n = \dfrac{n^{\,n}}{n!}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$ to $3$ decimal places.

**Answer:** 2.718
**Tolerance:** 0.001
**Explain:** The ratio for $\dfrac{n^n}{n!}$ simplifies exactly to $\left(1 + \dfrac1n\right)^{n}$, a famous expression that tends to $e \approx 2.718$. Since $e > 1$, the series diverges.
**Solution:**
**Step:** With $a_n = \dfrac{n^n}{n!}$, the next term is $a_{n+1} = \dfrac{(n+1)^{n+1}}{(n+1)!}$ and the ratio is $$\frac{a_{n+1}}{a_n} = \frac{(n+1)^{n+1}}{(n+1)!}\cdot\frac{n!}{n^{n}}.$$
**Step:** Use $(n+1)! = (n+1)\,n!$ to cancel the factorials: $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1}$. Use $(n+1)^{n+1} = (n+1)(n+1)^n$ to pull out one factor. The factor $n+1$ in the numerator and the factor $n+1$ in the denominator cancel.
**Step:** What remains is $\dfrac{(n+1)^n}{n^n} = \left(\dfrac{n+1}{n}\right)^{n} = \left(1 + \dfrac1n\right)^{n}$.
**Step:** This is the standard definition of $e$: $\left(1+\dfrac1n\right)^n \to e \approx 2.71828$. So $L \approx 2.718$.
**Step:** Since $L = e > 1$, the ratio test says the series diverges. (Indeed $\dfrac{n^n}{n!}$ grows, so the terms do not go to $0$.)

---

:: id=ratio-test-15 kp=ratio-test d=4
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{n+1}$?

1. It is inconclusive, since $L = 1$
2. It converges, since the signs alternate {mistake=absolute-value-dropped}
3. It diverges, since $L = -1$ {mistake=absolute-value-dropped}
4. It converges, since $L = -1 < 1$ {mistake=absolute-value-dropped}
5. It diverges, since $L > 1$ {mistake=threshold-reversed}

**Correct:** 1
**Explain:** The ratio test works with absolute values, so the sign $(-1)^n$ disappears and we get $L = \lim\dfrac{n+1}{n}\cdot\dfrac{n+1}{n+2} = 1$. That is inconclusive; the series in fact diverges because its terms do not tend to $0$.
**Solution:**
**Step:** The factor $(-1)^n$ looks like it might help or hurt, but the ratio test uses $\left|\dfrac{a_{n+1}}{a_n}\right|$, which strips the sign. Start with $a_n = (-1)^n\dfrac{n}{n+1}$ and $a_{n+1} = (-1)^{n+1}\dfrac{n+1}{n+2}$.
**Step:** Compute the absolute ratio: $$\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{n+2}\cdot\frac{n+1}{n} = \frac{(n+1)^2}{n(n+2)}.$$ The signs gave $|-1| = 1$.
**Step:** Expand the denominator, $n(n+2) = n^2 + 2n$, and the numerator $(n+1)^2 = n^2 + 2n + 1$. Dividing by $n^2$ shows the ratio tends to $\dfrac{1}{1} = 1$. So $L = 1$.
**Step:** With $L = 1$ the ratio test is inconclusive. A negative or alternating sign does not turn $L$ negative; $L$ is always at least $0$ because of the absolute value.
**Step:** We still can decide the series: $\dfrac{n}{n+1} \to 1$, so the terms $a_n$ do not tend to $0$, and the $n$th-term test shows divergence.

---

:: id=ratio-test-16 kp=ratio-test d=5
? For $\displaystyle\sum_{n=1}^{\infty} \frac{(n!)^{2}}{(2n)!}\,x^{\,n}$ what is the largest integer $x$ for which the ratio test guarantees convergence?

**Answer:** 3
**Explain:** Treat $x$ as fixed. The factorials give $\dfrac{(n+1)^2}{(2n+2)(2n+1)} \to \dfrac14$, so $L = \dfrac{|x|}{4}$. Convergence is guaranteed for $|x| < 4$, and the largest integer is $3$.
**Solution:**
**Step:** Write $a_n = \dfrac{(n!)^2}{(2n)!}x^n$. Then $a_{n+1} = \dfrac{((n+1)!)^2}{(2n+2)!}x^{n+1}$, and the ratio is $$\frac{a_{n+1}}{a_n} = \frac{((n+1)!)^2}{(n!)^2}\cdot\frac{(2n)!}{(2n+2)!}\cdot x.$$
**Step:** Simplify the first fraction: $(n+1)! = (n+1)\,n!$, so $\dfrac{((n+1)!)^2}{(n!)^2} = (n+1)^2$.
**Step:** Simplify the second: $(2n+2)! = (2n+2)(2n+1)(2n)!$, so $\dfrac{(2n)!}{(2n+2)!} = \dfrac{1}{(2n+2)(2n+1)}$.
**Step:** Combine, using $2n+2 = 2(n+1)$ to cancel one factor of $n+1$: $$\frac{(n+1)^2}{(2n+2)(2n+1)}\,x = \frac{n+1}{2(2n+1)}\,x.$$
**Step:** Take the limit: $\dfrac{n+1}{2(2n+1)} \to \dfrac{1}{4}$, so $L = \dfrac{|x|}{4}$.
**Step:** Convergence is guaranteed when $L < 1$, i.e. $|x| < 4$. The largest integer with $|x| < 4$ is $x = 3$. At $x = 4$ the test is inconclusive.

---

:: id=root-test-01 kp=root-test d=1
? For $a_n = \left(\dfrac23\right)^{n}$, find $L = \lim \sqrt[n]{|a_n|}$. Give an exact fraction.

**Answer:** \frac{2}{3}
**Explain:** When $a_n$ is exactly an $n$th power, the $n$th root simply returns the base: $\sqrt[n]{(2/3)^n} = \dfrac23$. So $L = \dfrac23 < 1$.
**Solution:**
**Step:** The root test asks for $L = \lim\sqrt[n]{|a_n|}$. The term $a_n = \left(\dfrac23\right)^n$ is already an $n$th power, so the root is easy.
**Step:** Use $\sqrt[n]{c^n} = c$ for $c > 0$. Here $c = \dfrac23$, so $\sqrt[n]{|a_n|} = \dfrac23$ for every $n$.
**Step:** A constant has the same limit, so $L = \dfrac23$. Since $L < 1$ the root test says the series converges. (This is just a geometric series with ratio $\tfrac23$.)

---

:: id=root-test-02 kp=root-test d=1
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \left(\frac{3}{n}\right)^{n}$?

1. It converges, since $L = 0$
2. It diverges, since $L = 3$ {mistake=root-computation-slip}
3. It is inconclusive {mistake=l-equals-one-misread}
4. It diverges, since $3 > 1$ {mistake=threshold-reversed}
5. It converges, since $L = 1$ {mistake=l-equals-one-misread}

**Correct:** 1
**Explain:** The term is an $n$th power, $\left(\dfrac3n\right)^n$, so the $n$th root is $\dfrac3n \to 0$. Since $0 < 1$, the series converges very quickly.
**Solution:**
**Step:** The term $\left(\dfrac{3}{n}\right)^n$ is built from an $n$th power, so the root test is the natural tool.
**Step:** Take the $n$th root: $\sqrt[n]{a_n} = \left[\left(\dfrac3n\right)^n\right]^{1/n} = \dfrac3n$.
**Step:** As $n \to \infty$, $\dfrac3n \to 0$, so $L = 0$.
**Step:** Since $L = 0 < 1$, the series converges. Do not stop at "$3 > 1$": the base is $\dfrac3n$, which depends on $n$ and shrinks.

---

:: id=root-test-03 kp=root-test d=2
? For $a_n = \left(\dfrac{2n}{3n+1}\right)^{n}$, find $L = \lim \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{2}{3}
**Explain:** Taking the $n$th root removes the outer exponent and leaves the base, $\dfrac{2n}{3n+1}$. Dividing top and bottom by $n$ gives $\dfrac{2}{3 + 1/n} \to \dfrac23$.
**Solution:**
**Step:** The term is $\left(\dfrac{2n}{3n+1}\right)^n$, an $n$th power of a fraction, so we use the root test: $L = \lim\sqrt[n]{a_n}$.
**Step:** The $n$th root undoes the $n$th power, so $\sqrt[n]{a_n} = \dfrac{2n}{3n+1}$.
**Step:** Divide numerator and denominator by $n$ to see the limit: $\dfrac{2n}{3n+1} = \dfrac{2}{3 + \frac1n} \to \dfrac{2}{3}$.
**Step:** So $L = \dfrac23$, which is less than $1$, and the series converges.

---

:: id=root-test-04 kp=root-test d=2
? For $a_n = \left(\dfrac{4}{n}\right)^{n}$, find $L = \lim \sqrt[n]{a_n}$.

**Answer:** 0
**Explain:** The $n$th root of $\left(\dfrac4n\right)^n$ is just $\dfrac4n$, and this tends to $0$. So $L = 0$ and the series converges.
**Solution:**
**Step:** The term $a_n = \left(\dfrac4n\right)^n$ is an $n$th power of a simple expression, so the root test is the natural tool: we want $L = \lim\sqrt[n]{a_n}$.
**Step:** Taking the $n$th root cancels the exponent: $\sqrt[n]{a_n} = \dfrac{4}{n}$.
**Step:** The limit of $\dfrac4n$ as $n \to \infty$ is $0$, so $L = 0$.
**Step:** Since $0 < 1$, the root test says the series converges.

---

:: id=root-test-05 kp=root-test d=2
? What does the root test say about $\displaystyle\sum_{n=2}^{\infty} \left(\frac{1}{\ln n}\right)^{n}$?

1. It converges, since $L = 0$
2. It diverges, since $\ln n \to \infty$ {mistake=threshold-reversed}
3. It is inconclusive {mistake=l-equals-one-misread}
4. It diverges, since $L = 1$ {mistake=l-equals-one-misread}
5. It converges, since $L = \infty$ {mistake=threshold-reversed}

**Correct:** 1
**Explain:** The term $\left(\dfrac{1}{\ln n}\right)^n$ is an $n$th power, so the root is $\dfrac{1}{\ln n}$. Since $\ln n \to \infty$, $L = 0 < 1$ and the series converges.
**Solution:**
**Step:** Because the whole term is raised to the $n$th power, we apply the root test, $L = \lim\sqrt[n]{|a_n|}$.
**Step:** The $n$th root of $\left(\dfrac{1}{\ln n}\right)^n$ is $\dfrac{1}{\ln n}$ (the terms are positive for $n \ge 2$, so absolute values do nothing).
**Step:** The logarithm grows without bound, so $\ln n \to \infty$ and $\dfrac{1}{\ln n} \to 0$. Thus $L = 0$.
**Step:** Since $L = 0 < 1$ the series converges. A tempting wrong reading is "diverges since $\ln n \to \infty$", which confuses the denominator growing (the terms shrinking) with the series growing.

---

:: id=root-test-06 kp=root-test d=2
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \left(\frac{5n}{2n + 1}\right)^{n}$?

1. It diverges, since $L = \tfrac52 > 1$
2. It converges, since $L = \tfrac25 < 1$ {mistake=threshold-reversed}
3. It converges, since $L = 5$ {mistake=threshold-reversed}
4. It is inconclusive {mistake=l-equals-one-misread}
5. It converges, since the terms are positive {mistake=threshold-reversed}

**Correct:** 1
**Explain:** The $n$th root of $\left(\dfrac{5n}{2n+1}\right)^n$ is the base $\dfrac{5n}{2n+1}$, which tends to $\dfrac52$. Since $\dfrac52 > 1$ the series diverges.
**Solution:**
**Step:** Use the root test for $a_n = \left(\dfrac{5n}{2n+1}\right)^n$. The $n$th root removes the exponent: $\sqrt[n]{a_n} = \dfrac{5n}{2n+1}$.
**Step:** Divide top and bottom by $n$: $\dfrac{5}{2 + 1/n} \to \dfrac52$. So $L = \dfrac52$.
**Step:** Compare with $1$: $\dfrac52 = 2.5 > 1$, so the root test says the series diverges.
**Step:** Be careful with direction. A number above $1$ means the terms eventually grow (like $2.5^n$), so it diverges; it would be $L < 1$ for convergence.

---

:: id=root-test-07 kp=root-test d=3
? For $a_n = \left(1 + \dfrac{2}{n}\right)^{n^{2}}$, find $L = \lim \sqrt[n]{a_n}$ to $3$ decimal places.

**Answer:** 7.389
**Tolerance:** 0.001
**Explain:** The $n$th root of $\left(1 + \dfrac2n\right)^{n^2}$ is $\left(1 + \dfrac2n\right)^{n}$, which tends to $e^2 \approx 7.389$. As $L > 1$ the series diverges.
**Solution:**
**Step:** Because $a_n$ is raised to the power $n^2$, we use the root test. Taking the $n$th root divides the exponent by $n$: $$\sqrt[n]{a_n} = \left[\left(1 + \frac2n\right)^{n^2}\right]^{1/n} = \left(1 + \frac2n\right)^{n}.$$
**Step:** Recall the standard limit $\left(1 + \dfrac{k}{n}\right)^{n} \to e^{k}$. With $k = 2$ we get $e^{2}$.
**Step:** Compute the number: $e^2 \approx 2.71828^2 \approx 7.389$. So $L \approx 7.389$.
**Step:** Since $L > 1$ the root test says the series diverges.

---

:: id=root-test-08 kp=root-test d=3
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \left(1 - \frac{1}{n}\right)^{n^{2}}$?

1. It converges, since $L = \dfrac1e < 1$
2. It diverges, since $L = 1$ {mistake=l-equals-one-misread}
3. It is inconclusive, since $1 - \tfrac1n \to 1$ {mistake=l-equals-one-misread}
4. It diverges, since $L = e$ {mistake=threshold-reversed}
5. It converges, since $L = 0$ {mistake=root-computation-slip}

**Correct:** 1
**Explain:** Taking the $n$th root of $\left(1 - \dfrac1n\right)^{n^2}$ leaves $\left(1 - \dfrac1n\right)^{n}$, which tends to $e^{-1} \approx 0.368$. Since this is below $1$, the series converges. The key is that the base tends to $1$ but the exponent is large, so the limit is $e^{-1}$, not $1$.
**Solution:**
**Step:** Apply the root test. The $n$th root divides the exponent $n^2$ by $n$: $$\sqrt[n]{a_n} = \left(1 - \frac1n\right)^{n}.$$
**Step:** This has the form $\left(1 + \dfrac{k}{n}\right)^n$ with $k = -1$, so it tends to $e^{-1} = \dfrac1e$.
**Step:** Do not stop at "the base tends to $1$": a base slightly below $1$ raised to a large power is not $1$ in the limit. Here it is $\dfrac1e \approx 0.368$.
**Step:** Since $L = \dfrac1e < 1$, the root test says the series converges.

---

:: id=root-test-09 kp=root-test d=3
? For $a_n = \dfrac{n^{2}}{2^{\,n}}$, find $L = \lim \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** Split the $n$th root across the quotient: $\sqrt[n]{n^2} = (n^{1/n})^2 \to 1$ and $\sqrt[n]{2^n} = 2$. So $L = \dfrac12$, and the series converges.
**Solution:**
**Step:** Write the $n$th root of the whole term: $$\sqrt[n]{a_n} = \frac{\sqrt[n]{n^2}}{\sqrt[n]{2^n}} = \frac{n^{2/n}}{2}.$$
**Step:** The denominator is easy because $\sqrt[n]{2^n} = 2$.
**Step:** For the numerator, use the standard limit $n^{1/n} \to 1$. Then $n^{2/n} = \left(n^{1/n}\right)^2 \to 1^2 = 1$.
**Step:** So $L = \dfrac{1}{2}$. Since $L < 1$ the root test says $\sum\dfrac{n^2}{2^n}$ converges. (The polynomial factor contributes nothing to $L$.)

---

:: id=root-test-10 kp=root-test d=4
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \left(\frac{n}{n+1}\right)^{n}$?

1. It is inconclusive, since $L = 1$ (and the terms tend to $e^{-1} \ne 0$, so the series diverges by another test)
2. It converges, since $\dfrac{n}{n+1} < 1$ {mistake=threshold-reversed}
3. It diverges, since $L = e$ {mistake=root-computation-slip}
4. It converges, since $L = \tfrac1e$ {mistake=root-computation-slip}
5. It diverges, since $L > 1$ {mistake=threshold-reversed}

**Correct:** 1
**Explain:** The root test gives $\sqrt[n]{a_n} = \dfrac{n}{n+1} \to 1$, which is inconclusive. In fact $a_n = \left(\dfrac{n}{n+1}\right)^n \to e^{-1} \ne 0$, so the series diverges by the $n$th-term test.
**Solution:**
**Step:** The term $\left(\dfrac{n}{n+1}\right)^n$ is an $n$th power, so the root is $\dfrac{n}{n+1}$ and the root test is easy to run.
**Step:** $\dfrac{n}{n+1} = \dfrac{1}{1 + 1/n} \to 1$, so $L = 1$.
**Step:** With $L = 1$ the root test is **inconclusive**. A base below $1$ is not enough: the base tends to $1$.
**Step:** Look at the terms themselves. $\left(\dfrac{n}{n+1}\right)^n = \dfrac{1}{(1 + 1/n)^n} \to \dfrac1e \ne 0$, so the terms do not tend to $0$ and the $n$th-term test shows the series diverges.
**Step:** This is why "converges since $\dfrac{n}{n+1} < 1$" is wrong: each base is below $1$, but the limit of the bases is exactly $1$.

---

:: id=root-test-11 kp=root-test d=3
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$?

1. It is inconclusive, since $L = 1$
2. It converges, since $L < 1$ {mistake=threshold-reversed}
3. It diverges, since $L = 1$ {mistake=l-equals-one-misread}
4. It converges, since $L = 1$ {mistake=l-equals-one-misread}
5. It diverges, since $L > 1$ {mistake=threshold-reversed}

**Correct:** 1
**Explain:** $\sqrt[n]{1/n} = n^{-1/n}$ and $n^{1/n} \to 1$, so $L = 1$ and the root test is inconclusive. The harmonic series diverges, but we need the $p$-series test to see it.
**Solution:**
**Step:** Take the $n$th root of $a_n = \dfrac1n$: $\sqrt[n]{a_n} = \left(n^{-1}\right)^{1/n} = n^{-1/n} = \dfrac{1}{n^{1/n}}$.
**Step:** Recall the limit $n^{1/n} \to 1$ as $n \to \infty$. (Take logs: $\dfrac{\ln n}{n} \to 0$.)
**Step:** So $\sqrt[n]{a_n} \to \dfrac{1}{1} = 1$, i.e. $L = 1$.
**Step:** With $L = 1$ the root test gives no conclusion. The series $\sum\dfrac1n$ is the harmonic series, which diverges, but a different test (the $p$-series test with $p = 1$) is needed to show it.

---

:: id=root-test-12 kp=root-test d=4
? For $a_n = \left(\dfrac{5n}{2n+1}\right)^{n}\left(\dfrac{1}{2}\right)^{n}$, find $L = \lim \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{5}{4}
**Explain:** Take the $n$th root of each factor separately: $\dfrac{5n}{2n+1} \to \dfrac52$ and $\dfrac12$. Their product is $\dfrac54 > 1$, so the series diverges.
**Solution:**
**Step:** The term is a product of two $n$th powers, so $a_n = \left(\dfrac{5n}{2n+1}\cdot\dfrac12\right)^n$, and the root test applies.
**Step:** Taking the $n$th root removes the exponent: $\sqrt[n]{a_n} = \dfrac{5n}{2n+1}\cdot\dfrac12$.
**Step:** As $n \to \infty$, $\dfrac{5n}{2n+1} = \dfrac{5}{2 + 1/n} \to \dfrac52$.
**Step:** Multiply by the constant factor: $L = \dfrac52\cdot\dfrac12 = \dfrac54$.
**Step:** Since $L = \dfrac54 > 1$, the root test says the series diverges.

---

:: id=root-test-13 kp=root-test d=4
? For how many integers $x$ does the root test guarantee convergence of $\displaystyle\sum_{n=1}^{\infty} \left(\frac{x^{2}}{4}\right)^{n}$?

**Answer:** 3
**Explain:** Here $\sqrt[n]{a_n} = \dfrac{x^2}{4}$ for every $n$, so $L = \dfrac{x^2}{4}$. Convergence is guaranteed when $x^2 < 4$, that is $-2 < x < 2$. The integers there are $-1, 0, 1$, three of them.
**Solution:**
**Step:** The term $a_n = \left(\dfrac{x^2}{4}\right)^n$ is an $n$th power, so we use the root test. Taking the $n$th root gives $\sqrt[n]{|a_n|} = \dfrac{x^2}{4}$, which does not depend on $n$.
**Step:** The limit is the same number, so $L = \dfrac{x^2}{4}$.
**Step:** The test guarantees convergence when $L < 1$: $\dfrac{x^2}{4} < 1$, so $x^2 < 4$, meaning $|x| < 2$.
**Step:** List the integers with $|x| < 2$ (strictly): $-1, 0, 1$. The values $x = \pm 2$ give $L = 1$, which is inconclusive and so not guaranteed.
**Step:** There are exactly $3$ integers.

---

:: id=root-test-14 kp=root-test d=4
? Which test is most direct for $\displaystyle\sum_{n=1}^{\infty} \left(\frac{n}{n+1}\right)^{n^{2}}$?

1. The root test, since $\sqrt[n]{a_n} = \left(\frac{n}{n+1}\right)^{n}$
2. The ratio test, since $a_n$ has a quotient {mistake=wrong-tool}
3. The alternating series test {mistake=wrong-tool}
4. The p-series test {mistake=wrong-tool}
5. The nth-term test only {mistake=wrong-tool}

**Correct:** 1
**Explain:** The exponent $n^2$ is exactly what the $n$th root cancels well: it leaves $\left(\dfrac{n}{n+1}\right)^n$, a standard limit. The ratio test would have to compare $(n+1)^2$-powers, which is much messier, so the root test is most direct.
**Solution:**
**Step:** Look at the shape of $a_n = \left(\dfrac{n}{n+1}\right)^{n^2}$. The whole expression is raised to a power of $n$ (namely $n^2$), which is the signal for the root test.
**Step:** Take the $n$th root: $\sqrt[n]{a_n} = \left(\dfrac{n}{n+1}\right)^{n^2/n} = \left(\dfrac{n}{n+1}\right)^{n}$.
**Step:** Rewrite it as $\left(\dfrac{1}{1 + 1/n}\right)^{n} = \dfrac{1}{(1+1/n)^n} \to \dfrac1e$, so $L = \dfrac1e < 1$ and the series converges.
**Step:** The ratio test would require $\dfrac{(n+1)^{(n+1)^2}}{(n+2)^{(n+1)^2}}\cdot\dfrac{(n+1)^{n^2}}{n^{n^2}}$, which is far messier. The alternatives (alternating series test, $p$-series test, $n$th-term test) do not apply because the term is not alternating, is not a power of $n$, and the $n$th-term test cannot prove convergence.

---

:: id=root-test-15 kp=root-test d=4
? For $a_n = \left(\dfrac{n + 2}{2n + 1}\right)^{n}$, find $L = \lim \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** The $n$th root of $\left(\dfrac{n+2}{2n+1}\right)^n$ is the base $\dfrac{n+2}{2n+1}$. Dividing top and bottom by $n$ gives $\dfrac{1 + 2/n}{2 + 1/n} \to \dfrac12$. So $L = \dfrac12 < 1$ and the series converges.
**Solution:**
**Step:** The term is an $n$th power of a fraction, so the root test is the right tool and $\sqrt[n]{a_n}$ is simply the base: $\dfrac{n+2}{2n+1}$.
**Step:** To find the limit, divide the numerator and denominator by $n$: $$\frac{n+2}{2n+1} = \frac{1 + \frac2n}{2 + \frac1n}.$$
**Step:** As $n \to \infty$ the fractions $\frac2n$ and $\frac1n$ tend to $0$, leaving $\dfrac{1}{2}$.
**Step:** So $L = \dfrac12$, which is less than $1$, and the root test says the series converges.

---

:: id=root-test-16 kp=root-test d=5
? For $a_n = \dfrac{\left(1 + \frac{1}{n}\right)^{n^{2}}}{3^{\,n}}$, find $L = \lim \sqrt[n]{a_n}$ to $3$ decimal places.

**Answer:** 0.906
**Tolerance:** 0.001
**Explain:** Taking the $n$th root of each factor gives $\left(1+\frac1n\right)^{n}\to e$ in the numerator and $3$ in the denominator, so $L = \dfrac e3 \approx 0.906$. Since this is below $1$, the series converges, although only just.
**Solution:**
**Step:** The numerator is raised to the power $n^2$ and the denominator is $3^n$: both are powers of $n$, so use the root test. The $n$th root of a quotient is the quotient of the $n$th roots: $$\sqrt[n]{a_n} = \frac{\sqrt[n]{(1+\frac1n)^{n^2}}}{\sqrt[n]{3^{n}}}.$$
**Step:** Numerator first. Dividing the exponent $n^2$ by $n$ gives $\left(1 + \dfrac1n\right)^{n}$, which tends to $e$ by the definition of $e$.
**Step:** Denominator: $\sqrt[n]{3^n} = 3$.
**Step:** Combine: $L = \dfrac{e}{3}$.
**Step:** Numerically $e \approx 2.71828$, so $L \approx \dfrac{2.71828}{3} \approx 0.906$.
**Step:** Since $L \approx 0.906 < 1$, the root test says the series converges. Because $L$ is so close to $1$, it is worth double-checking the arithmetic: $e < 3$ is what guarantees this.

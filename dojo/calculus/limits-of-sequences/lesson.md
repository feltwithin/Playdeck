---
topic: limits-of-sequences
title: Limits of Sequences
order: 21
kps:
  - key: limit-of-rational-sequence
    title: Limits of rational and algebraic sequences
    prerequisites: []
  - key: limit-by-growth-rates
    title: Limits by comparing growth rates (powers, exponentials, logarithms)
    prerequisites: [limit-of-rational-sequence]
  - key: limit-with-factorials
    title: Limits of sequences with factorials, by cancelling the common factorial
    prerequisites: [limit-of-rational-sequence]
  - key: limit-by-squeeze
    title: Limits by squeezing a bounded or oscillating factor
    prerequisites: [limit-of-rational-sequence]
---

# Lesson: full
:: id=limits-of-sequences-lesson minutes=45 title="Limits of sequences"

## What the limit of a sequence tells us
:: role=tutorial

A sequence $a_n$ **converges** when its terms settle down: for large $n$ they stay as close as we like to one fixed number $L$. We write

$$\lim_{n \to \infty} a_n = L.$$

If no such number exists, the sequence **diverges**. That covers a sequence that grows without bound, such as $n^2$, and one that never settles, such as $(-1)^n$. To decide, we compute the limit of the formula for $a_n$ as $n$ grows. This matters for series: a series is defined through the limit of its running totals, so almost every test in this course is a limit like the ones below.

The first kind of sequence is a **rational** one, a fraction of two polynomials in $n$. Putting "$n = \infty$" into such a fraction gives $\frac{\infty}{\infty}$, which is meaningless, so we cannot just substitute. The fix is to divide the top and the bottom by the highest power of $n$ in the denominator. After that, every leftover piece has the shape $\frac{\text{number}}{n^k}$, and such a piece tends to $0$, because a fixed number divided by an ever-growing denominator shrinks.

This one move also sorts every case by comparing degrees:

- numerator degree **below** the denominator degree: the limit is $0$;
- the two degrees **equal**: the limit is the ratio of the leading coefficients;
- numerator degree **above** the denominator degree: the quotient grows without bound, so the sequence diverges.

---

## Example: a rational sequence with the smaller degree on top
:: role=example kp=limit-of-rational-sequence

Does $a_n = \dfrac{2n^3 + 5n}{7n^4 - 3}$ converge or diverge? If it converges, find its limit.

We want $\displaystyle\lim_{n\to\infty} \frac{2n^3 + 5n}{7n^4 - 3}$. Putting $n = \infty$ in gives $\frac{\infty}{\infty}$, which tells us nothing, so we divide the top and the bottom by $n^4$, the highest power in the denominator. Divide every term separately:

$$\frac{2n^3 + 5n}{7n^4 - 3} = \frac{\dfrac{2n^3}{n^4} + \dfrac{5n}{n^4}}{\dfrac{7n^4}{n^4} - \dfrac{3}{n^4}} = \frac{\dfrac{2}{n} + \dfrac{5}{n^3}}{7 - \dfrac{3}{n^4}}.$$

Now every leftover piece is a fixed number over a growing power of $n$, so $\frac2n \to 0$, $\frac{5}{n^3} \to 0$ and $\frac{3}{n^4} \to 0$. Taking the limit,

$$\lim_{n\to\infty} a_n = \frac{0 + 0}{7 - 0} = 0.$$

The limit exists and is finite, so the sequence converges to $0$. This matches the degree rule: the top has degree $3$, below the bottom's $4$.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{5n^2 - 1}{4n^3 + n}$.

**Answer:** 0

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and bottom by $n^3$, the highest power in the denominator: $\dfrac{\frac{5}{n} - \frac{1}{n^3}}{4 + \frac{1}{n^2}}$. Each of $\frac5n$, $\frac{1}{n^3}$ and $\frac{1}{n^2}$ shrinks to $0$, so the limit is $\dfrac{0 - 0}{4 + 0} = 0$.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{9n^2 + 4}{3n^2 + n}$.

**Answer:** 3

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and bottom by $n^2$: $\dfrac{9 + \frac{4}{n^2}}{3 + \frac{1}{n}}$. Since $\frac{4}{n^2} \to 0$ and $\frac1n \to 0$, the limit is $\dfrac{9 + 0}{3 + 0} = 3$, the ratio of the leading coefficients.

---

## Example: deciding which sequences diverge
:: role=example kp=limit-of-rational-sequence

Which of the following sequences diverge?

I. $a_n = \dfrac{5n^3 - 2n}{n^2 + 7}$

II. $a_n = \dfrac{7}{n^2 + 1}$

III. $a_n = \dfrac{3n^3 + 1}{2n^3 - n}$

We take the limit of each, one at a time.

For **I**, divide the top and bottom by $n^2$:

$$\frac{5n^3 - 2n}{n^2 + 7} = \frac{5n - \dfrac{2}{n}}{1 + \dfrac{7}{n^2}}.$$

The bottom tends to $1 + 0 = 1$. The top, $5n - \frac2n$, grows without bound because $5n$ does and $\frac2n$ is nearly $0$. A growing number divided by something near $1$ also grows, so the limit is $\infty$ and **I diverges**.

For **II**, the top is the fixed number $7$ and the bottom $n^2 + 1$ grows without bound, so $\frac{7}{n^2+1} \to 0$. The limit exists, so **II converges**.

For **III**, the degrees match, so divide by $n^3$:

$$\frac{3n^3 + 1}{2n^3 - n} = \frac{3 + \dfrac{1}{n^3}}{2 - \dfrac{1}{n^2}} \longrightarrow \frac{3 + 0}{2 - 0} = \frac32.$$

The limit is finite, so **III converges**.

Only sequence I diverges.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-2
? Which of the following sequences diverge?

I. $a_n = \dfrac{n^4 + 1}{2n^2 - n}$

II. $a_n = \dfrac{n^2 + n}{n + 3}$

III. $a_n = \dfrac{3n}{n^2 + 1}$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** For I, dividing by $n^2$ gives $\frac{n^2 + \frac{1}{n^2}}{2 - \frac1n}$, whose top grows without bound over a bottom near $2$, so it diverges.
**Step:** For II, dividing by $n$ gives $\frac{n + 1}{1 + \frac3n}$, whose top grows over a bottom near $1$, so it diverges. For III, dividing by $n^2$ gives $\frac{\frac3n}{1 + \frac{1}{n^2}} \to 0$, so it converges. Sequences I and II diverge.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-2b
? Which of the following sequences diverge?

I. $a_n = \dfrac{7n^2 - 1}{3n^2 + n}$

II. $a_n = \dfrac{n + 1}{n^3 + n}$

III. $a_n = \dfrac{5n^2}{n + 2}$

1. I only
2. III only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** For I, dividing by $n^2$ gives $\frac{7 - \frac{1}{n^2}}{3 + \frac1n} \to \frac73$, so it converges. For II, dividing by $n^3$ gives $\frac{\frac{1}{n^2} + \frac{1}{n^3}}{1 + \frac{1}{n^2}} \to 0$, so it converges.
**Step:** For III, dividing by $n$ gives $\frac{5n}{1 + \frac2n}$, whose top grows without bound over a bottom near $1$, so it diverges. Only III diverges.

---

## Example: a rational sequence given in factored form
:: role=example kp=limit-of-rational-sequence

Find $\displaystyle\lim_{n\to\infty} \frac{(2n + 1)(n - 3)}{n\,(4n + 5)}$.

Factored form hides the degrees, so multiply out the top and the bottom first:

$$(2n + 1)(n - 3) = 2n^2 - 6n + n - 3 = 2n^2 - 5n - 3, \qquad n(4n + 5) = 4n^2 + 5n.$$

The highest power of $n$ in the denominator is $n^2$, so divide every term by $n^2$:

$$\frac{2n^2 - 5n - 3}{4n^2 + 5n} = \frac{2 - \dfrac{5}{n} - \dfrac{3}{n^2}}{4 + \dfrac{5}{n}}.$$

Each leftover piece $\frac5n$ and $\frac{3}{n^2}$ shrinks to $0$, so

$$\lim_{n\to\infty} \frac{(2n + 1)(n - 3)}{n\,(4n + 5)} = \frac{2 - 0 - 0}{4 + 0} = \frac12.$$

Shortcut for later: the leading terms of the two products are $2n \cdot n$ and $n \cdot 4n$, giving $\frac{2n^2}{4n^2} = \frac12$. Expanding fully confirms it.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n\,(5n + 2)}{(n + 3)(2n - 1)}$. Give an exact fraction.

**Answer:** \frac52

**Solution:**
**Step:** Multiply out: the top is $5n^2 + 2n$ and the bottom is $(n+3)(2n-1) = 2n^2 + 5n - 3$. Divide every term by $n^2$ to get $\dfrac{5 + \frac2n}{2 + \frac5n - \frac{3}{n^2}}$, and since $\frac2n$, $\frac5n$ and $\frac{3}{n^2}$ all tend to $0$, the limit is $\frac52$.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-3b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n + 4)(n - 4)}{n\,(n^2 + 1)}$.

**Answer:** 0

**Solution:**
**Step:** Multiply out: the top is $n^2 - 16$ and the bottom is $n^3 + n$. Divide every term by $n^3$ to get $\dfrac{\frac1n - \frac{16}{n^3}}{1 + \frac{1}{n^2}}$, and since each small piece tends to $0$ the limit is $\dfrac{0 - 0}{1 + 0} = 0$.

---

## Comparing how fast things grow
:: role=tutorial

Many sequences are fractions whose top and bottom both grow without bound, but not polynomially. To decide a limit we ask a simple question: which part grows faster? For large $n$, the standard functions fall into this order, from fastest to slowest:

$$n! \;\gg\; e^{n} \;\gg\; n^{m} \;\gg\; \ln n \qquad (m > 0),$$

where $\gg$ means "much greater than". An exponential with any base above $1$, such as $2^n$ or $e^{2n}$, belongs on the same rung as $e^n$, and a logarithm to any base is on the same rung as $\ln n$.

The reason exponentials beat powers can be seen in one step of the sequence. Going from $n$ to $n + 1$ multiplies $n^{m}$ by $\left(1 + \frac1n\right)^{m}$, which is very close to $1$ for large $n$, but it multiplies $e^{n}$ by $e \approx 2.72$. So in the fraction $\dfrac{n^m}{e^n}$, each step multiplies the value by $\dfrac{(1 + 1/n)^m}{e}$, a number that drops below $1$ and stays there. The terms then shrink step after step.

The bigger part decides the outcome:

- a fraction with the **faster** part on the **bottom** tends to $0$;
- a fraction with the **faster** part on the **top** grows without bound, so it diverges;
- a constant added or a constant multiplied does not change who wins.

A product with a decaying exponential, such as $n^3 e^{-n}$, is first rewritten as the fraction $\dfrac{n^3}{e^{n}}$, and then the same comparison is made.

---

## Example: a power against an exponential
:: role=example kp=limit-by-growth-rates

Find $\displaystyle\lim_{n\to\infty} \frac{n^{30}}{e^{n}}$.

Both the top and the bottom grow without bound, so we ask which grows faster. On the hierarchy, $e^n$ sits above any power $n^m$, so the bottom should win. Let us see it happen in the sequence itself by comparing consecutive terms:

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^{30}/e^{n+1}}{n^{30}/e^{n}} = \frac{1}{e}\left(1 + \frac1n\right)^{30}.$$

At $n = 100$ this is $\frac{1}{e}(1.01)^{30} \approx \frac{1.35}{2.72} \approx 0.50$. For larger $n$ the factor $\left(1 + \frac1n\right)^{30}$ gets closer to $1$, so the ratio drops towards $\frac1e \approx 0.37$. So from $n = 100$ on, each term is at most half the previous one, and a sequence of positive terms that halves (or better) forever tends to $0$. Therefore

$$\lim_{n\to\infty} \frac{n^{30}}{e^{n}} = 0.$$

The sequence converges to $0$. Note that a huge power like $n^{30}$ only delays the decay, it cannot stop it.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-1
? Find $\displaystyle\lim_{n\to\infty} \left(\dfrac{n^{8}}{e^{n}} + 5\right)$.

**Answer:** 5

**Solution:**
**Step:** The exponential $e^n$ grows faster than the power $n^8$, so $\frac{n^8}{e^n} \to 0$: each step multiplies the fraction by $\frac{1}{e}\left(1 + \frac1n\right)^8$, which soon falls below $\frac12$. Adding the constant $5$ then gives $0 + 5 = 5$.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{3n^{12}}{e^{n}}$.

**Answer:** 0

**Solution:**
**Step:** The exponential $e^n$ grows faster than $n^{12}$, so $\frac{n^{12}}{e^n} \to 0$: each step multiplies it by $\frac{1}{e}\left(1 + \frac1n\right)^{12}$, which falls below $\frac12$ for large $n$. The constant $3$ does not change a limit of $0$, so the limit is $3 \cdot 0 = 0$.

---

## Example: a power against a logarithm
:: role=example kp=limit-by-growth-rates

Does $a_n = \dfrac{n^2}{\ln n}$ for $n > 1$ converge or diverge? If it converges, find its limit.

The top $n^2$ is a power and the bottom $\ln n$ is a logarithm. On the hierarchy, a power beats a logarithm, so now the faster part is on the **top**, and the fraction should grow without bound. To see it, compute some values:

$$n = 10:\ \frac{100}{2.30} \approx 43, \qquad n = 100:\ \frac{10^{4}}{4.61} \approx 2171, \qquad n = 10^{6}:\ \frac{10^{12}}{13.8} \approx 7 \times 10^{10}.$$

The bottom barely creeps up (from about $2$ to about $14$) while the top explodes, and the quotient keeps rising. Turning it around confirms it: $\dfrac{\ln n}{n^2}$ has values $0.023$, $0.00046$ and $1.4 \times 10^{-11}$ at the same three inputs, shrinking to $0$, so its reciprocal $\dfrac{n^2}{\ln n}$ grows without bound. Hence

$$\lim_{n\to\infty} \frac{n^2}{\ln n} = \infty.$$

The limit does not exist as a finite number, so the sequence diverges.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-2
? Does the sequence $a_n = \dfrac{n^4}{\ln n}$ for $n > 1$ converge or diverge? If it converges, what is its limit?

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $1$
3. The sequence converges, and its limit is $4$
4. The sequence converges, and its limit is $e$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The faster part, the power $n^4$, is on top, and the logarithm on the bottom grows very slowly: at $n = 10^6$ the top is $10^{24}$ while $\ln n \approx 13.8$. So the quotient grows without bound and the sequence diverges.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-2b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{\ln n}{n^{3}}$.

**Answer:** 0

**Solution:**
**Step:** Here the slower part, the logarithm, is on top and the faster part, the power $n^3$, is on the bottom. At $n = 10^6$ the quotient is about $\frac{13.8}{10^{18}}$, and it keeps falling, so the limit is $0$.

---

## Example: an exponential against a logarithm
:: role=example kp=limit-by-growth-rates

Does $a_n = \dfrac{e^{3n}}{\ln n}$ for $n > 1$ converge or diverge? If it converges, find its limit.

The top is an exponential and the bottom a logarithm, which are at opposite ends of the hierarchy: $e^{3n} = (e^3)^n$ is exponential, even faster than $e^n$, and $\ln n$ is the slowest rung. The fast part is on top, so we expect the quotient to grow without bound. Check with values:

$$n = 5:\ \frac{e^{15}}{1.61} \approx 2.0 \times 10^{6}, \qquad n = 10:\ \frac{e^{30}}{2.30} \approx 4.6 \times 10^{12}.$$

Doubling $n$ raised the quotient by a factor of millions while the bottom only changed from $1.6$ to $2.3$. Therefore

$$\lim_{n\to\infty} \frac{e^{3n}}{\ln n} = \infty,$$

and the sequence diverges.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-3
? Does the sequence $a_n = \dfrac{e^{n}}{\ln(5n)}$ converge or diverge? If it converges, what is its limit?

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $5$
3. The sequence converges, and its limit is $e$
4. The sequence converges, and its limit is $1$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The exponential $e^n$ is on top and the slow logarithm $\ln(5n)$ is on the bottom. At $n = 10$ the quotient is about $\frac{22026}{3.9} \approx 5600$, and at $n = 20$ it is about $\frac{4.85 \times 10^8}{4.6} \approx 10^8$, still rising fast, so the sequence diverges.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-3b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{\ln(2n)}{e^{n}}$.

**Answer:** 0

**Solution:**
**Step:** The slow logarithm is on top and the fast exponential is on the bottom. At $n = 10$ the quotient is $\frac{3.0}{22026} \approx 0.00014$, and at $n = 20$ it is about $\frac{3.7}{4.85 \times 10^8}$, a number below $10^{-8}$. It keeps collapsing, so the limit is $0$.

---

## Example: a product with a decaying exponential
:: role=example kp=limit-by-growth-rates

Find $\displaystyle\lim_{n\to\infty} \left(n^{4}e^{-2n} + 3\right)$.

A negative exponent hides a fraction. Since $e^{-2n} = \dfrac{1}{e^{2n}}$, rewrite the sequence as

$$n^{4}e^{-2n} + 3 = \frac{n^{4}}{e^{2n}} + 3.$$

Now compare the fraction's parts. The bottom $e^{2n} = (e^{2})^{n}$ is an exponential with base $e^2 \approx 7.4$, so it beats the power $n^4$ even more easily than $e^n$ would. Each step multiplies the fraction by $\frac{1}{e^{2}}\left(1 + \frac1n\right)^{4}$, which is about $0.14$ for large $n$, so the fraction shrinks to $0$. The constant is untouched, so

$$\lim_{n\to\infty} \left(\frac{n^{4}}{e^{2n}} + 3\right) = 0 + 3 = 3.$$

The sequence converges to $3$.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-4
? Find $\displaystyle\lim_{n\to\infty} 2n^{5}e^{-n}$.

**Answer:** 0

**Solution:**
**Step:** Rewrite the negative exponent as a fraction: $2n^5e^{-n} = \frac{2n^5}{e^n}$. The exponential on the bottom beats the power on top, since each step multiplies the fraction by $\frac1e\left(1 + \frac1n\right)^5$, which soon falls below $\frac12$. So the limit is $0$.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-4b
? Find $\displaystyle\lim_{n\to\infty} \left(\ln(n)\,e^{-2n} + 9\right)$.

**Answer:** 9

**Solution:**
**Step:** Rewrite as $\frac{\ln n}{e^{2n}} + 9$. The slow logarithm sits over the fast exponential, so the fraction tends to $0$, and adding the constant gives $0 + 9 = 9$.

---

## Simplifying factorials
:: role=tutorial

Recall $n! = 1 \cdot 2 \cdot 3 \cdots (n-1) \cdot n$. The same product with one more factor is $(n+1)! = n! \cdot (n+1)$, and in general each bigger factorial contains the smaller one as its first part:

$$(n+2)! = n! \cdot (n+1)(n+2), \qquad n! = (n-2)! \cdot (n-1)\,n.$$

A fraction of two factorials of nearby numbers therefore simplifies by one trick: **write the larger factorial in terms of the smaller one, then cancel the smaller one.** What is left is an ordinary expression in $n$ with no factorials, usually a polynomial or a rational expression, and the limit follows from the methods we already have.

If the cancellation leaves a polynomial in the top with nothing below, it grows without bound. If it leaves a number or a lower-degree polynomial on top, over a higher-degree polynomial, the limit is $0$. If it leaves equal degrees, divide by the highest power as usual.

---

## Example: the smallest factorial is n!
:: role=example kp=limit-with-factorials

Does $a_n = \dfrac{5\,(n+3)!}{2\,n!}$ converge or diverge? If it converges, find its limit.

The two factorials are $(n+3)!$ and $n!$. The larger is $(n+3)!$, so we write it using the smaller one, $n!$:

$$(n+3)! = n! \cdot (n+1)(n+2)(n+3).$$

Substitute this and cancel the common $n!$:

$$a_n = \frac{5 \cdot n! \,(n+1)(n+2)(n+3)}{2 \cdot n!} = \frac{5}{2}\,(n+1)(n+2)(n+3).$$

Now take the limit. Each of the three factors $n+1$, $n+2$, $n+3$ grows without bound, and a product of three growing positive factors grows even faster (multiplying out, it behaves like $\frac52 n^3$). So

$$\lim_{n\to\infty} a_n = \infty.$$

The limit does not exist, so the sequence diverges.

---

:: role=check kp=limit-with-factorials id=limit-with-factorials-lesson-check-1
? Does the sequence $a_n = \dfrac{(n+1)!}{3\,(n-1)!}$ for $n \ge 2$ converge or diverge? If it converges, what is its limit?

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $\frac13$
3. The sequence converges, and its limit is $3$
4. The sequence converges, and its limit is $1$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The smaller factorial is $(n-1)!$, so write $(n+1)! = (n-1)!\cdot n\,(n+1)$ and cancel to get $a_n = \frac{n(n+1)}{3}$. This is a quadratic that grows without bound, so the sequence diverges.

---

:: role=check kp=limit-with-factorials id=limit-with-factorials-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{2\,n!}{(n+2)!}$.

**Answer:** 0

**Solution:**
**Step:** The smaller factorial is $n!$, so write $(n+2)! = n!\,(n+1)(n+2)$ and cancel to get $a_n = \frac{2}{(n+1)(n+2)}$. The top is the fixed number $2$ and the bottom grows without bound, so the limit is $0$.

---

## Example: the largest factorial is n!
:: role=example kp=limit-with-factorials

Find $\displaystyle\lim_{n\to\infty} \frac{6\,(n-3)!}{n!}$.

Here $n!$ is the larger factorial and $(n-3)!$ the smaller. Write the larger in terms of the smaller: $n! = (n-3)! \cdot (n-2)(n-1)\,n$. Substitute and cancel $(n-3)!$:

$$\frac{6\,(n-3)!}{(n-3)!\,(n-2)(n-1)\,n} = \frac{6}{(n-2)(n-1)\,n}.$$

The top is the fixed number $6$ and the bottom is a cubic that grows without bound, so

$$\lim_{n\to\infty} \frac{6}{(n-2)(n-1)\,n} = 0.$$

The sequence converges to $0$. Here the number of factors that appear is the gap between the two factorials: $n$ and $n-3$ differ by $3$, so three factors $(n-2)$, $(n-1)$, $n$ appear.

---

:: role=check kp=limit-with-factorials id=limit-with-factorials-lesson-check-2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^{2}\,(n-2)!}{n!}$.

**Answer:** 1

**Solution:**
**Step:** Write $n! = (n-2)!\,(n-1)\,n$ and cancel $(n-2)!$ to get $\frac{n^2}{(n-1)\,n} = \frac{n}{n-1}$. Divide the top and bottom by $n$: $\frac{1}{1 - \frac1n}$. Since $\frac1n \to 0$, the limit is $\frac{1}{1 - 0} = 1$.

---

:: role=check kp=limit-with-factorials id=limit-with-factorials-lesson-check-2b
? Does the sequence $a_n = \dfrac{n!}{5\,(n-2)!}$ for $n \ge 2$ converge or diverge? If it converges, what is its limit?

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $\frac15$
3. The sequence converges, and its limit is $5$
4. The sequence converges, and its limit is $1$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** Write $n! = (n-2)!\,(n-1)\,n$ and cancel $(n-2)!$ to get $a_n = \frac{(n-1)\,n}{5}$. This quadratic grows without bound, so the sequence diverges.

---

## Example: factorials shifted on both sides
:: role=example kp=limit-with-factorials

Find $\displaystyle\lim_{n\to\infty} \frac{3\,(n-1)!}{(n+2)!}$.

The smaller factorial is $(n-1)!$ and the larger is $(n+2)!$. Going from $n-1$ up to $n+2$ adds the factors $n$, $n+1$, $n+2$, so

$$(n+2)! = (n-1)! \cdot n\,(n+1)(n+2).$$

Substitute and cancel $(n-1)!$:

$$\frac{3\,(n-1)!}{(n-1)!\;n\,(n+1)(n+2)} = \frac{3}{n\,(n+1)(n+2)}.$$

The top is the fixed number $3$ and the bottom is a cubic growing without bound, so the limit is $0$. The sequence converges to $0$.

---

:: role=check kp=limit-with-factorials id=limit-with-factorials-lesson-check-3
? Does the sequence $a_n = \dfrac{(n+5)!}{(n+2)!}$ converge or diverge? If it converges, what is its limit?

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $1$
3. The sequence converges, and its limit is $3$
4. The sequence converges, and its limit is $5$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The smaller factorial is $(n+2)!$, so $(n+5)! = (n+2)!\,(n+3)(n+4)(n+5)$. Cancelling leaves $a_n = (n+3)(n+4)(n+5)$, a cubic that grows without bound, so the sequence diverges.

---

:: role=check kp=limit-with-factorials id=limit-with-factorials-lesson-check-3b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n+3)!}{(n+1)!\;n^{2}}$.

**Answer:** 1

**Solution:**
**Step:** Write $(n+3)! = (n+1)!\,(n+2)(n+3)$ and cancel to get $\frac{(n+2)(n+3)}{n^2} = \frac{n^2 + 5n + 6}{n^2}$. Divide each term by $n^2$: $1 + \frac5n + \frac{6}{n^2}$, which tends to $1 + 0 + 0 = 1$.

---

## Bounded factors: the squeeze
:: role=tutorial

Some sequences contain $\sin n$ or $\cos n$. These wander but never leave the interval from $-1$ to $1$, so they are **bounded**. They have no limit on their own, yet they cannot stop a fraction from collapsing when the bottom grows without bound.

The tool is the **squeeze**: if $b_n \le a_n \le c_n$ for all large $n$, and both $b_n$ and $c_n$ tend to the same number $L$, then $a_n$ is trapped between them and also tends to $L$. For a fraction with a bounded top, use $|\sin n| \le 1$ to build the two walls. For example,

$$-1 \le \sin n \le 1 \quad\Longrightarrow\quad -\frac{1}{n^2 + 4} \le \frac{\sin n}{n^2 + 4} \le \frac{1}{n^2 + 4}.$$

If the two walls tend to $0$, so does the sequence in between. A bounded top over a growing bottom therefore tends to $0$.

Two cautions. First, the bounded piece has to be a **shrinking** influence: if it is added to something that grows, as in $\dfrac{e^n + \cos n}{e^n} = 1 + \dfrac{\cos n}{e^n}$, split the fraction first and squeeze only the small part. Second, a bounded factor on the **bottom** can be dangerous, because $\sin n$ can come very close to $0$, and then dividing by it makes the quotient huge. In $\dfrac{4n}{\sin n}$ the bottom satisfies $|\sin n| \le 1$, so $\left|\dfrac{4n}{\sin n}\right| \ge 4n$, which grows without bound, and the sequence diverges.

---

## Example: a bounded numerator over a growing power
:: role=example kp=limit-by-squeeze

Find $\displaystyle\lim_{n\to\infty} \frac{\sin(3n)}{n^2 + 4}$.

The top is bounded, with $-1 \le \sin(3n) \le 1$ for every $n$, and the bottom $n^2 + 4$ is positive and grows without bound. Divide the three parts of the inequality by $n^2 + 4$, which is positive and so does not flip the inequality:

$$-\frac{1}{n^2 + 4} \le \frac{\sin(3n)}{n^2 + 4} \le \frac{1}{n^2 + 4}.$$

Now take the limit of each wall. For $\dfrac{1}{n^2 + 4}$, divide the top and bottom by $n^2$:

$$\frac{1}{n^2 + 4} = \frac{\dfrac{1}{n^2}}{1 + \dfrac{4}{n^2}} \longrightarrow \frac{0}{1 + 0} = 0,$$

and the left wall is the negative of this, so it also tends to $0$. Both walls tend to $0$, so the squeeze gives

$$\lim_{n\to\infty} \frac{\sin(3n)}{n^2 + 4} = 0.$$

---

:: role=check kp=limit-by-squeeze id=limit-by-squeeze-lesson-check-1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{\cos n}{n + 7}$.

**Answer:** 0

**Solution:**
**Step:** Since $-1 \le \cos n \le 1$ and $n + 7 > 0$, we have $-\frac{1}{n+7} \le \frac{\cos n}{n+7} \le \frac{1}{n+7}$. Dividing the top and bottom of the wall by $n$ gives $\frac{1/n}{1 + 7/n} \to \frac{0}{1} = 0$, so both walls tend to $0$ and the squeeze gives $0$.

---

:: role=check kp=limit-by-squeeze id=limit-by-squeeze-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \dfrac{5 + \sin n}{n^{2}}$.

**Answer:** 0

**Solution:**
**Step:** Here $-1 \le \sin n \le 1$ gives $4 \le 5 + \sin n \le 6$, so $\frac{4}{n^2} \le \frac{5 + \sin n}{n^2} \le \frac{6}{n^2}$. Both walls tend to $0$ because a fixed number over $n^2$ shrinks, so the squeeze gives $0$.

---

## Example: a bounded numerator over a factorial
:: role=example kp=limit-by-squeeze

Does $a_n = \dfrac{3 + \sin n}{n!}$ converge or diverge? If it converges, find its limit.

The top is bounded: $-1 \le \sin n \le 1$ gives $2 \le 3 + \sin n \le 4$. The bottom is $n!$, which is positive and grows very fast. Divide the inequality by $n!$:

$$\frac{2}{n!} \le \frac{3 + \sin n}{n!} \le \frac{4}{n!}.$$

To find the limit of the walls, notice that $n! \ge n$ for every $n \ge 1$ (the product $1\cdot 2 \cdots n$ contains the factor $n$ and the other factors are at least $1$). Hence

$$0 \le \frac{4}{n!} \le \frac{4}{n} \longrightarrow 0,$$

so the right wall tends to $0$, and the left wall $\frac{2}{n!}$ also tends to $0$ in the same way. Squeezing,

$$\lim_{n\to\infty} \frac{3 + \sin n}{n!} = 0.$$

The sequence converges to $0$.

---

:: role=check kp=limit-by-squeeze id=limit-by-squeeze-lesson-check-2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{4 + \cos n}{e^{n}}$.

**Answer:** 0

**Solution:**
**Step:** From $-1 \le \cos n \le 1$ we get $3 \le 4 + \cos n \le 5$, so $\frac{3}{e^n} \le \frac{4 + \cos n}{e^n} \le \frac{5}{e^n}$. Since $e^n \ge n$, the right wall satisfies $0 \le \frac{5}{e^n} \le \frac5n \to 0$, and the left wall tends to $0$ the same way, so the squeeze gives $0$.

---

:: role=check kp=limit-by-squeeze id=limit-by-squeeze-lesson-check-2b
? Which of the following sequences converge to $0$?

I. $a_n = \dfrac{\ln n}{n!}$

II. $b_n = \dfrac{n!}{n^{10}}$

III. $c_n = \dfrac{e^{n}}{2 + \sin n}$

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** For I, the slow logarithm is over the very fast factorial, so the quotient collapses to $0$: at $n = 20$ it is about $\frac{3.0}{2.4 \times 10^{18}}$. So I converges to $0$.
**Step:** For II, the factorial is on top and beats the power $n^{10}$, so the quotient grows without bound. For III, $2 + \sin n \le 3$, so $\frac{e^n}{2 + \sin n} \ge \frac{e^n}{3}$, which grows without bound. Only I converges to $0$.

---

# Lesson: recap
:: id=limits-of-sequences-recap minutes=10

## Rational sequences
:: role=example kp=limit-of-rational-sequence

**Method:** multiply out any factors, divide every term of the top and the bottom by the highest power of $n$ in the denominator, and let each $\frac{\text{number}}{n^k}$ piece go to $0$. Lower degree on top gives $0$, equal degrees give the ratio of leading coefficients, higher degree on top diverges.

**Example:** $\displaystyle\lim_{n\to\infty} \frac{8n^3 - n}{2n^3 + 5} = \lim_{n\to\infty} \frac{8 - \frac{1}{n^2}}{2 + \frac{5}{n^3}} = \frac{8}{2} = 4$.

---

## Growth rates
:: role=example kp=limit-by-growth-rates

**Method:** order the parts as $n! \gg e^n \gg n^m \gg \ln n$. The faster part on the bottom gives $0$; on the top it diverges. Rewrite $e^{-n}$ as $\frac{1}{e^n}$ first.

**Example:** $\displaystyle\lim_{n\to\infty} \left(\frac{\ln n}{n} + 6\right) = 0 + 6 = 6$, since the power on the bottom beats the logarithm on top.

---

## Factorials
:: role=example kp=limit-with-factorials

**Method:** write the larger factorial in terms of the smaller, cancel it, and take the limit of what is left.

**Example:** $\displaystyle\frac{(n+2)!}{(n-1)!\,n^3} = \frac{n(n+1)(n+2)}{n^3} = \frac{n^3 + 3n^2 + 2n}{n^3} = 1 + \frac3n + \frac{2}{n^2} \longrightarrow 1$.

---

## Bounded factors
:: role=example kp=limit-by-squeeze

**Method:** bound the oscillating part ($-1 \le \sin n \le 1$), divide the inequality by the growing positive bottom, and show both walls tend to the same limit. Split a fraction like $\frac{e^n + \cos n}{e^n}$ first, and beware a bounded factor on the bottom.

**Example:** $\displaystyle\frac{2 + \cos n}{n}$ lies between $\frac1n$ and $\frac3n$, which both tend to $0$, so the limit is $0$.

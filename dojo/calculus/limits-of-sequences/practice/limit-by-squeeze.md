:: id=limit-by-squeeze-01 kp=limit-by-squeeze d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{\sin n}{n}$.

**Answer:** 0

**Solution:**
**Step:** The top $\sin n$ keeps wandering but never leaves the interval from $-1$ to $1$, so it is bounded, while the bottom $n$ grows without bound. This is the situation for a squeeze.
**Step:** Divide the inequality $-1 \le \sin n \le 1$ by the positive number $n$: $-\dfrac1n \le \dfrac{\sin n}{n} \le \dfrac1n$.
**Step:** Both walls tend to $0$, because a fixed number over a growing denominator shrinks: $\frac1n \to 0$ and $-\frac1n \to 0$.
**Step:** The sequence is trapped between two walls that tend to $0$, so by the squeeze its limit is $0$.

---

:: id=limit-by-squeeze-02 kp=limit-by-squeeze d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{2\cos n}{n^{3}}$.

**Answer:** 0

**Solution:**
**Step:** The top $2\cos n$ is bounded, since $-1 \le \cos n \le 1$ gives $-2 \le 2\cos n \le 2$, while the bottom $n^3$ grows without bound.
**Step:** Divide by the positive number $n^3$: $-\dfrac{2}{n^3} \le \dfrac{2\cos n}{n^3} \le \dfrac{2}{n^3}$.
**Step:** Both walls tend to $0$ because a fixed number over a growing denominator shrinks.
**Step:** The sequence is trapped between them, so by the squeeze its limit is $0$.

---

:: id=limit-by-squeeze-03 kp=limit-by-squeeze d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{e^{n} + \sin n}{e^{n}}$.

**Answer:** 1

**Solution:**
**Step:** The top has a growing part $e^n$ and a bounded part $\sin n$. Do not squeeze the whole fraction: split it into two fractions first, dividing each term of the top by $e^n$: $\dfrac{e^n + \sin n}{e^n} = 1 + \dfrac{\sin n}{e^n}$.
**Step:** Now squeeze the small part. Since $-1 \le \sin n \le 1$ and $e^n > 0$, we have $-\dfrac{1}{e^n} \le \dfrac{\sin n}{e^n} \le \dfrac{1}{e^n}$. Both walls tend to $0$ because the bottom grows without bound.
**Step:** So $\frac{\sin n}{e^n} \to 0$, and the whole sequence tends to $1 + 0 = 1$.

---

:: id=limit-by-squeeze-04 kp=limit-by-squeeze d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^{2} + \cos n}{n^{2}}$.

**Answer:** 1

**Solution:**
**Step:** The top has a growing part $n^2$ and a bounded part $\cos n$. Split the fraction by dividing each term of the top by $n^2$: $\dfrac{n^2 + \cos n}{n^2} = 1 + \dfrac{\cos n}{n^2}$.
**Step:** Squeeze the small part: since $-1 \le \cos n \le 1$, we have $-\dfrac{1}{n^2} \le \dfrac{\cos n}{n^2} \le \dfrac{1}{n^2}$, and both walls tend to $0$ because the bottom grows without bound.
**Step:** So $\frac{\cos n}{n^2} \to 0$, and the sequence tends to $1 + 0 = 1$.

---

:: id=limit-by-squeeze-05 kp=limit-by-squeeze d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{3n + \sin n}{n}$.

**Answer:** 3

**Solution:**
**Step:** The top has a growing part $3n$ and a bounded part $\sin n$. Divide each term of the top by the bottom $n$: $\dfrac{3n + \sin n}{n} = 3 + \dfrac{\sin n}{n}$.
**Step:** Squeeze the small part: $-1 \le \sin n \le 1$ gives $-\dfrac1n \le \dfrac{\sin n}{n} \le \dfrac1n$, and both walls tend to $0$.
**Step:** So $\frac{\sin n}{n} \to 0$, and the sequence tends to $3 + 0 = 3$.

---

:: id=limit-by-squeeze-06 kp=limit-by-squeeze d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{6 - \cos n}{n^{3}}$.

**Answer:** 0

**Solution:**
**Step:** The top $6 - \cos n$ is bounded. From $-1 \le \cos n \le 1$ we get $5 \le 6 - \cos n \le 7$, so the top stays between $5$ and $7$ while the bottom $n^3$ grows without bound.
**Step:** Divide the inequality by the positive number $n^3$: $\dfrac{5}{n^3} \le \dfrac{6 - \cos n}{n^3} \le \dfrac{7}{n^3}$.
**Step:** Both walls tend to $0$, because a fixed number over a growing denominator shrinks. By the squeeze the limit is $0$.

---

:: id=limit-by-squeeze-07 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n + \cos n}{2n + 1}$. Give an exact fraction.

**Answer:** \frac12

**Solution:**
**Step:** This is a rational-style fraction with a bounded wiggle on top. Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide every term of the top and the bottom by $n$, the highest power in the denominator: $\dfrac{1 + \frac{\cos n}{n}}{2 + \frac1n}$.
**Step:** Squeeze the wiggle: $-1 \le \cos n \le 1$ gives $-\dfrac1n \le \dfrac{\cos n}{n} \le \dfrac1n$, and both walls tend to $0$. So $\frac{\cos n}{n} \to 0$.
**Step:** The piece $\frac1n$ also tends to $0$, so the limit is $\dfrac{1 + 0}{2 + 0} = \dfrac12$.
**Step:** The sequence converges to $\frac12$, which is what it would be without the cosine.

---

:: id=limit-by-squeeze-08 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{e^{2n} - \sin n}{3e^{2n}}$. Give an exact fraction.

**Answer:** \frac13

**Solution:**
**Step:** The top has a growing part $e^{2n}$ and a bounded part $\sin n$. Divide each term of the top and the bottom by $e^{2n}$: $\dfrac{1 - \frac{\sin n}{e^{2n}}}{3}$.
**Step:** Squeeze the small part: $-\dfrac{1}{e^{2n}} \le \dfrac{\sin n}{e^{2n}} \le \dfrac{1}{e^{2n}}$, and both walls tend to $0$ because $e^{2n}$ grows without bound. So $\frac{\sin n}{e^{2n}} \to 0$.
**Step:** Substitute the limit of the small part: the limit is $\dfrac{1 - 0}{3} = \dfrac13$.
**Step:** The sequence converges to $\frac13$, the value it would have without the sine.

---

:: id=limit-by-squeeze-09 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{2 - \sin n}{n!}$.

**Answer:** 0

**Solution:**
**Step:** The top is bounded: $-1 \le \sin n \le 1$ gives $1 \le 2 - \sin n \le 3$. The bottom $n!$ is positive and grows very fast.
**Step:** Divide the inequality by $n!$: $\dfrac{1}{n!} \le \dfrac{2 - \sin n}{n!} \le \dfrac{3}{n!}$.
**Step:** To find the limit of the walls, use $n! \ge n$ for $n \ge 1$ (the product $1\cdot 2 \cdots n$ contains the factor $n$ and the others are at least $1$). Then $0 \le \dfrac{3}{n!} \le \dfrac3n \to 0$, and the left wall $\frac{1}{n!}$ tends to $0$ in the same way.
**Step:** By the squeeze, the limit is $0$.

---

:: id=limit-by-squeeze-10 kp=limit-by-squeeze d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^{3}\sin n}{e^{n}}$.

**Answer:** 0

**Solution:**
**Step:** The sequence is a bounded factor $\sin n$ times the fraction $\frac{n^3}{e^n}$. First work out what the fraction does: the exponential on the bottom beats the power on top, and each step multiplies $\frac{n^3}{e^n}$ by $\frac1e\left(1 + \frac1n\right)^3$, which is about $0.4$ for large $n$. So $\frac{n^3}{e^n} \to 0$.
**Step:** Now bound the whole thing. Since $-1 \le \sin n \le 1$ and $\frac{n^3}{e^n} > 0$, we get $-\dfrac{n^3}{e^n} \le \dfrac{n^3\sin n}{e^n} \le \dfrac{n^3}{e^n}$.
**Step:** Both walls tend to $0$, by the first step.
**Step:** By the squeeze, the limit is $0$. Check the size: at $n = 20$ the wall is $\frac{8000}{4.85 \times 10^8} \approx 1.6 \times 10^{-5}$.

---

:: id=limit-by-squeeze-11 kp=limit-by-squeeze d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^{2}\,(3 + \sin n)}{e^{n}}$.

**Answer:** 0

**Solution:**
**Step:** The factor $3 + \sin n$ is bounded: $-1 \le \sin n \le 1$ gives $2 \le 3 + \sin n \le 4$. The rest is the fraction $\frac{n^2}{e^n}$, which is positive.
**Step:** First find what the fraction does: the exponential on the bottom beats the power on top, since each step multiplies $\frac{n^2}{e^n}$ by $\frac1e\left(1 + \frac1n\right)^2$, which is below $0.5$ for large $n$. So $\frac{n^2}{e^n} \to 0$.
**Step:** Now bound the whole thing: $\dfrac{2n^2}{e^n} \le \dfrac{n^2(3 + \sin n)}{e^n} \le \dfrac{4n^2}{e^n}$.
**Step:** Both walls are constant multiples of $\frac{n^2}{e^n}$, so both tend to $0$. By the squeeze, the limit is $0$.

---

:: id=limit-by-squeeze-12 kp=limit-by-squeeze d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{2n + 3\cos n}{5n - \sin n}$. Give an exact fraction.

**Answer:** \frac25

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, and there are bounded wiggles in both the top and the bottom. Divide every term by $n$, the highest power in the denominator: $\dfrac{2 + \frac{3\cos n}{n}}{5 - \frac{\sin n}{n}}$.
**Step:** Squeeze the top wiggle: $-\dfrac3n \le \dfrac{3\cos n}{n} \le \dfrac3n$, and both walls tend to $0$. So $\frac{3\cos n}{n} \to 0$.
**Step:** Squeeze the bottom wiggle: $-\dfrac1n \le \dfrac{\sin n}{n} \le \dfrac1n$, and both walls tend to $0$. So $\frac{\sin n}{n} \to 0$.
**Step:** The limit is $\dfrac{2 + 0}{5 - 0} = \dfrac25$.

---

:: id=limit-by-squeeze-13 kp=limit-by-squeeze d=5
? Find $\displaystyle\lim_{n\to\infty} \dfrac{e^{n} + n^{2}\sin n}{2e^{n} - n\cos n}$. Give an exact fraction.

**Answer:** \frac12

**Solution:**
**Step:** Both terms of the top and the bottom contain a growing part and a wiggly part. As in a rational sequence, divide every term by the dominant part, $e^n$: $\dfrac{1 + \frac{n^2\sin n}{e^n}}{2 - \frac{n\cos n}{e^n}}$.
**Step:** Squeeze the top wiggle. Since $-1 \le \sin n \le 1$, we have $-\dfrac{n^2}{e^n} \le \dfrac{n^2\sin n}{e^n} \le \dfrac{n^2}{e^n}$. The exponential beats the power, since each step multiplies $\frac{n^2}{e^n}$ by $\frac1e\left(1 + \frac1n\right)^2 < 0.5$ for large $n$, so both walls tend to $0$ and $\frac{n^2\sin n}{e^n} \to 0$.
**Step:** Squeeze the bottom wiggle the same way: $-\dfrac{n}{e^n} \le \dfrac{n\cos n}{e^n} \le \dfrac{n}{e^n}$, and both walls tend to $0$, so $\frac{n\cos n}{e^n} \to 0$.
**Step:** Substitute the limits: $\dfrac{1 + 0}{2 - 0} = \dfrac12$.
**Step:** The sequence converges to $\frac12$, the same answer as for $\frac{e^n}{2e^n}$, because the wiggly terms are of lower order.

---

:: id=limit-by-squeeze-14 kp=limit-by-squeeze d=3
? What is the limit of the sequence $a_n = \dfrac{7n}{\sin n}$ for $n \ge 1$?

1. $1$
2. $7$
3. $0$
4. $-7$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The bounded function $\sin n$ is on the **bottom** this time, and that changes everything. A bounded top over a growing bottom collapses, but a bounded bottom can be tiny, and dividing by a tiny number makes the quotient large.
**Step:** Since $|\sin n| \le 1$, the absolute value satisfies $\left|\dfrac{7n}{\sin n}\right| = \dfrac{7n}{|\sin n|} \ge 7n$, and $7n$ grows without bound.
**Step:** The absolute values grow without bound, so the sequence does not settle near $0$, $7$, $-7$ or any other number.
**Step:** A sequence with no limit diverges. Warning: the answer $0$ is the trap here, because it is what a bounded top would have given.

---

:: id=limit-by-squeeze-15 kp=limit-by-squeeze d=3
? What is the limit of the sequence $a_n = \dfrac{2n^{2}}{\cos n}$ for $n \ge 1$?

1. $0$
2. $2$
3. $1$
4. $-2$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The bounded function $\cos n$ is on the **bottom**. That is the dangerous placement, because $\cos n$ can be very close to $0$, and then the quotient is huge.
**Step:** Since $|\cos n| \le 1$, the absolute value satisfies $\left|\dfrac{2n^2}{\cos n}\right| = \dfrac{2n^2}{|\cos n|} \ge 2n^2$, and $2n^2$ grows without bound.
**Step:** The absolute values grow without bound, so the sequence does not settle near any number.
**Step:** A sequence with no limit diverges. Warning: the answer $0$ is the trap here, because it is what a bounded top would have given.

---

:: id=limit-by-squeeze-16 kp=limit-by-squeeze d=3
? Which of the following sequences converge to $0$?

I. $a_n = \dfrac{n^{30}}{n!}$

II. $b_n = \dfrac{e^{n}}{n!}$

III. $c_n = \dfrac{n!}{5 + \sin n}$

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** For I, the factorial on the bottom is above every power on the growth ladder $n! \gg e^n \gg n^m \gg \ln n$. At $n = 100$ the top is $10^{60}$ and the bottom is about $9 \times 10^{157}$, so the quotient has collapsed. I converges to $0$.
**Step:** For II, the factorial on the bottom is above the exponential. At $n = 30$ the top is about $1.1 \times 10^{13}$ and the bottom is about $2.7 \times 10^{32}$, so the quotient has collapsed. II converges to $0$.
**Step:** For III, the bottom stays between $5 - 1 = 4$ and $5 + 1 = 6$, so $c_n \ge \dfrac{n!}{6}$, which grows without bound. III diverges.
**Step:** I and II converge to $0$, so the answer is "I and II only".

---

:: id=limit-by-squeeze-17 kp=limit-by-squeeze d=4
? Which of the following sequences converge to $0$?

I. $a_n = \dfrac{\cos n}{\ln n}$ for $n > 1$

II. $b_n = \dfrac{n^{2}}{3 + \cos n}$

III. $c_n = \dfrac{2 + \sin n}{e^{n}}$

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** For I, the top is bounded and the bottom $\ln n$ grows without bound, although slowly. Since $-1 \le \cos n \le 1$, we have $-\dfrac{1}{\ln n} \le \dfrac{\cos n}{\ln n} \le \dfrac{1}{\ln n}$, and $\frac{1}{\ln n} \to 0$. So I converges to $0$.
**Step:** For II, the bottom stays between $2$ and $4$, so $b_n \ge \dfrac{n^2}{4}$, which grows without bound. II diverges.
**Step:** For III, the top stays between $1$ and $3$, so $\dfrac{1}{e^n} \le c_n \le \dfrac{3}{e^n}$, and both walls tend to $0$. III converges to $0$.
**Step:** I and III converge to $0$, so the answer is "I and III only".

---

:: id=limit-by-squeeze-18 kp=limit-by-squeeze d=2
? Which of the following sequences converge to $0$?

I. $a_n = \dfrac{n!}{e^{n}}$

II. $b_n = \dfrac{e^{n}}{n!}$

III. $c_n = \dfrac{\sin n}{n}$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** For I, the factorial is on top and beats the exponential on the bottom. At $n = 20$ the quotient is about $\frac{2.4 \times 10^{18}}{4.85 \times 10^8} \approx 5 \times 10^9$, and it keeps growing, so I diverges.
**Step:** For II, the quotient is the reciprocal of I, so it collapses to $0$. At $n = 20$ it is about $2 \times 10^{-10}$. II converges to $0$.
**Step:** For III, the top is bounded and the bottom grows without bound, so $-\frac1n \le \frac{\sin n}{n} \le \frac1n$ squeezes it to $0$. III converges to $0$.
**Step:** II and III converge to $0$, so the answer is "II and III only".

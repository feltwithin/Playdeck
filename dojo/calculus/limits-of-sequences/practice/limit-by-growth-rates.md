:: id=limit-by-growth-rates-01 kp=limit-by-growth-rates d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{\ln n}{n^{3}}$.

**Answer:** 0

**Solution:**
**Step:** Both the top and the bottom grow without bound, so we cannot just substitute. The question is which grows faster. On the growth ladder $n! \gg e^n \gg n^m \gg \ln n$, the power $n^3$ is above the logarithm $\ln n$.
**Step:** The faster part is on the bottom, so the fraction collapses. Check with values: at $n = 100$ it is $\frac{4.6}{10^6} \approx 4.6 \times 10^{-6}$, and at $n = 10^4$ it is $\frac{9.2}{10^{12}} \approx 9.2 \times 10^{-12}$.
**Step:** The values keep shrinking by factors of millions, so the limit is $0$.

---

:: id=limit-by-growth-rates-02 kp=limit-by-growth-rates d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{\log_{10} n}{n^{2}}$.

**Answer:** 0

**Solution:**
**Step:** The top is a logarithm and the bottom is a power. A logarithm to any base sits on the slowest rung of the growth ladder $n! \gg e^n \gg n^m \gg \ln n$, below every power.
**Step:** The slow part is on top and the fast part on the bottom, so the quotient collapses. Check with values: at $n = 100$ it is $\frac{2}{10^4} = 2 \times 10^{-4}$, and at $n = 10^4$ it is $\frac{4}{10^8} = 4 \times 10^{-8}$.
**Step:** The values keep shrinking, so the limit is $0$.

---

:: id=limit-by-growth-rates-03 kp=limit-by-growth-rates d=1
? Find $\displaystyle\lim_{n\to\infty} \left(\dfrac{n^{5}}{e^{n}} + 6\right)$.

**Answer:** 6

**Solution:**
**Step:** The sum has a fraction and a constant, so find the limit of the fraction and then add the constant. In $\frac{n^5}{e^n}$ both parts grow without bound, so we must decide which grows faster.
**Step:** Compare consecutive terms: going from $n$ to $n+1$ multiplies the fraction by $\frac{1}{e}\left(1 + \frac1n\right)^5$. At $n = 20$ this is $\frac{1.05^5}{2.72} \approx 0.47$, and it only drops from there, so each term is under half the previous one and the fraction tends to $0$.
**Step:** Add the constant: $0 + 6 = 6$. The sequence converges to $6$.

---

:: id=limit-by-growth-rates-04 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} \left(\dfrac{n^{12}}{e^{n}} - 2\right)$.

**Answer:** -2

**Solution:**
**Step:** Handle the fraction first and then the constant. In $\frac{n^{12}}{e^n}$ the exponential on the bottom should win over any power, even one as large as $12$, but a large power delays the decay.
**Step:** Compare consecutive terms: the fraction is multiplied by $\frac{1}{e}\left(1 + \frac1n\right)^{12}$ at each step. At $n = 50$ this is $\frac{1.02^{12}}{2.72} \approx \frac{1.27}{2.72} \approx 0.47$, and for larger $n$ it is smaller, so the terms are cut by more than half every step from there on.
**Step:** Terms that are cut by more than half every step tend to $0$, so $\frac{n^{12}}{e^n} \to 0$. At $n = 100$ the value is about $3.7 \times 10^{-20}$.
**Step:** Subtract the constant: $0 - 2 = -2$. The sequence converges to $-2$.

---

:: id=limit-by-growth-rates-05 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} \left(7 + \dfrac{n^{3}}{e^{3n}}\right)$.

**Answer:** 7

**Solution:**
**Step:** The constant $7$ is untouched, so the question is the limit of $\frac{n^3}{e^{3n}}$. The bottom $e^{3n} = (e^3)^n$ is an exponential, even faster than $e^n$, and the top is a plain power.
**Step:** Compare consecutive terms: each step multiplies the fraction by $\frac{1}{e^3}\left(1 + \frac1n\right)^3$. For $n = 10$ this is $\frac{1.33}{20.1} \approx 0.07$, so every step cuts the fraction by more than $90\%$.
**Step:** At $n = 10$ the fraction itself is $\frac{1000}{e^{30}} \approx 9 \times 10^{-11}$, so it tends to $0$.
**Step:** Add the constant: $7 + 0 = 7$.

---

:: id=limit-by-growth-rates-06 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{5\ln n}{n}$.

**Answer:** 0

**Solution:**
**Step:** The top is a logarithm times $5$ and the bottom is the power $n$. A constant multiple does not change who wins, so compare $\ln n$ with $n$.
**Step:** The power $n$ is above the logarithm on the ladder $n! \gg e^n \gg n^m \gg \ln n$, so the faster part is on the bottom.
**Step:** Check with values: at $n = 100$ the quotient is $\frac{23.0}{100} = 0.23$, at $n = 10^4$ it is $\frac{46.1}{10^4} \approx 0.0046$ and at $n = 10^6$ it is $\frac{69.1}{10^6} \approx 0.00007$. It keeps falling, so the limit is $0$.

---

:: id=limit-by-growth-rates-07 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} \left(5n^{2}e^{-n} + 1\right)$.

**Answer:** 1

**Solution:**
**Step:** A negative exponent hides a fraction: $e^{-n} = \frac{1}{e^n}$, so $5n^2e^{-n} = \dfrac{5n^2}{e^n}$.
**Step:** Now compare the parts. The exponential $e^n$ on the bottom beats the power $n^2$ on top. Each step multiplies the fraction by $\frac{1}{e}\left(1 + \frac1n\right)^2$, which is about $0.4$ for large $n$, so it shrinks.
**Step:** At $n = 20$ the fraction is $\frac{2000}{4.85 \times 10^8} \approx 4 \times 10^{-6}$, so it tends to $0$. Adding the constant, the limit is $0 + 1 = 1$.

---

:: id=limit-by-growth-rates-08 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} n^{6}e^{-4n}$.

**Answer:** 0

**Solution:**
**Step:** A negative exponent hides a fraction: $n^6e^{-4n} = \dfrac{n^6}{e^{4n}}$.
**Step:** The bottom $e^{4n} = (e^4)^n$ is an exponential, which beats the power $n^6$ on top. Each step multiplies the fraction by $\frac{1}{e^4}\left(1 + \frac1n\right)^6$, which is under $0.1$ for every $n \ge 5$.
**Step:** At $n = 5$ the fraction is $\frac{15625}{4.85 \times 10^8} \approx 3 \times 10^{-5}$, and each further step cuts it by more than $90\%$. The limit is $0$.

---

:: id=limit-by-growth-rates-09 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \left(n^{10}e^{-2n} - 1\right)$.

**Answer:** -1

**Solution:**
**Step:** Rewrite the product as a fraction: $n^{10}e^{-2n} = \dfrac{n^{10}}{e^{2n}}$. The constant $-1$ is left as it is for now.
**Step:** The bottom $e^{2n} = (e^2)^n$ is an exponential, which beats the power $n^{10}$ on top. Each step multiplies the fraction by $\frac{1}{e^2}\left(1 + \frac1n\right)^{10}$. At $n = 20$ this is $\frac{1.05^{10}}{7.39} \approx 0.22$, so the terms drop by about four fifths per step.
**Step:** Check the size: at $n = 30$ the fraction is $\frac{5.9 \times 10^{14}}{1.14 \times 10^{26}} \approx 5 \times 10^{-12}$. So the fraction tends to $0$.
**Step:** Combine with the constant: $0 - 1 = -1$. The sequence converges to $-1$.

---

:: id=limit-by-growth-rates-10 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \left(\ln(n)\,e^{-n} + 2\right)$.

**Answer:** 2

**Solution:**
**Step:** Rewrite the product as a fraction: $\ln(n)\,e^{-n} = \dfrac{\ln n}{e^n}$. The top is the slowest function on the ladder $n! \gg e^n \gg n^m \gg \ln n$ and the bottom is the second fastest.
**Step:** The slow part is on top, so the fraction collapses. Check with values: at $n = 10$ it is $\frac{2.30}{22026} \approx 1 \times 10^{-4}$, and at $n = 20$ it is $\frac{3.0}{4.85 \times 10^8} \approx 6 \times 10^{-9}$.
**Step:** So the fraction tends to $0$, because each step makes it a small fraction of what it was.
**Step:** Add the constant: the limit is $0 + 2 = 2$. The sequence converges to $2$.

---

:: id=limit-by-growth-rates-11 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^{4} + 3}{e^{n}}$.

**Answer:** 0

**Solution:**
**Step:** Split the fraction into two: $\dfrac{n^4 + 3}{e^n} = \dfrac{n^4}{e^n} + \dfrac{3}{e^n}$. We find the limit of each part.
**Step:** For $\frac{n^4}{e^n}$, the exponential on the bottom beats the power: each step multiplies it by $\frac1e\left(1 + \frac1n\right)^4$, which is below $0.5$ once $n \ge 20$. So it tends to $0$.
**Step:** For $\frac{3}{e^n}$, the top is a fixed number and the bottom grows without bound, so it tends to $0$.
**Step:** The sum of two parts that tend to $0$ tends to $0$. Check: at $n = 30$ the whole fraction is about $\frac{810003}{1.07 \times 10^{13}} \approx 8 \times 10^{-8}$.

---

:: id=limit-by-growth-rates-12 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{\ln(3n)}{n^{2} + 1}$.

**Answer:** 0

**Solution:**
**Step:** The top is a logarithm, the slowest rung of the ladder $n! \gg e^n \gg n^m \gg \ln n$, and the bottom is a polynomial that grows like $n^2$, a power. The faster part is on the bottom.
**Step:** The $+1$ in the bottom and the factor $3$ inside the logarithm change the numbers a little but not the outcome: $\ln(3n) = \ln 3 + \ln n$ is still a logarithm, and $n^2 + 1$ is still of the order of $n^2$.
**Step:** Check with values: at $n = 100$ the quotient is $\frac{5.70}{10001} \approx 5.7 \times 10^{-4}$, and at $n = 10^4$ it is $\frac{10.3}{10^8} \approx 1 \times 10^{-7}$. The values keep collapsing.
**Step:** A collapsing sequence of positive terms tends to $0$, so the limit is $0$.

---

:: id=limit-by-growth-rates-13 kp=limit-by-growth-rates d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{e^{n} + n^{9}}{e^{n}}$.

**Answer:** 1

**Solution:**
**Step:** Both terms on top grow without bound, and the bottom is one of them, so divide each term of the top by $e^n$: $\dfrac{e^n + n^9}{e^n} = \dfrac{e^n}{e^n} + \dfrac{n^9}{e^n} = 1 + \dfrac{n^9}{e^n}$.
**Step:** Now find the limit of $\frac{n^9}{e^n}$. The exponential on the bottom beats the power: each step multiplies the fraction by $\frac1e\left(1 + \frac1n\right)^9$. At $n = 50$ this is $\frac{1.02^9}{2.72} \approx 0.44$, and it gets smaller, so the fraction tends to $0$.
**Step:** At $n = 100$ the fraction is about $\frac{10^{18}}{2.7 \times 10^{43}} \approx 4 \times 10^{-26}$, which confirms how fast it collapses.
**Step:** Therefore the limit is $1 + 0 = 1$. The $n^9$ term matters at first, but the exponential swamps it.

---

:: id=limit-by-growth-rates-14 kp=limit-by-growth-rates d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{3n^{2} + \ln n}{n^{2}}$.

**Answer:** 3

**Solution:**
**Step:** Both parts of the top grow without bound, so divide each term of the top by the bottom $n^2$: $\dfrac{3n^2 + \ln n}{n^2} = 3 + \dfrac{\ln n}{n^2}$.
**Step:** In $\frac{\ln n}{n^2}$ the logarithm is on top and the faster power is on the bottom. Check with values: at $n = 100$ it is $\frac{4.6}{10^4} \approx 4.6 \times 10^{-4}$, and at $n = 10^4$ it is $\frac{9.2}{10^8} \approx 9 \times 10^{-8}$. So it tends to $0$.
**Step:** Therefore the limit is $3 + 0 = 3$.
**Step:** This agrees with the rational rule: the dominant terms $3n^2$ over $n^2$ give $3$, and the logarithm is a lower-order term.

---

:: id=limit-by-growth-rates-15 kp=limit-by-growth-rates d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^{20}}{2^{n}}$.

**Answer:** 0

**Solution:**
**Step:** The bottom $2^n$ is an exponential with base $2 > 1$, so it sits on the same rung as $e^n$ (because $2^n = e^{n\ln 2}$), above every power. The base is smaller than $e$, so the decay takes longer to start.
**Step:** Compare consecutive terms: each step multiplies the fraction by $\frac12\left(1 + \frac1n\right)^{20}$. At $n = 100$ this is $\frac{1.22}{2} \approx 0.61$, and at $n = 1000$ it is $\frac{1.02}{2} \approx 0.51$. As $n$ grows the factor gets closer to $\frac12$.
**Step:** So from $n = 100$ on every term is at most $0.61$ times the previous one. A positive sequence that is multiplied by a number at most $0.61$ at every step tends to $0$.
**Step:** So the limit is $0$. Check the size: at $n = 200$ the term $\frac{200^{20}}{2^{200}} \approx \frac{10^{46}}{1.6 \times 10^{60}} \approx 6 \times 10^{-15}$, already tiny.

---

:: id=limit-by-growth-rates-16 kp=limit-by-growth-rates d=5
? Find $\displaystyle\lim_{n\to\infty} \dfrac{2e^{n} + n^{30}}{3e^{n} - \ln n}$. Give an exact fraction.

**Answer:** \frac23

**Solution:**
**Step:** The top and the bottom both contain $e^n$, the fastest rung that appears in both. The method is the same as for a rational sequence: divide every term of the top and the bottom by $e^n$.
**Step:** That gives $\dfrac{2 + \frac{n^{30}}{e^n}}{3 - \frac{\ln n}{e^n}}$. Now we need the limit of each leftover fraction.
**Step:** For $\frac{n^{30}}{e^n}$, each step multiplies it by $\frac1e\left(1 + \frac1n\right)^{30}$. At $n = 100$ this is $\frac{1.35}{2.72} \approx 0.50$, and it gets smaller for larger $n$, so the fraction tends to $0$ (a large power only delays the decay).
**Step:** For $\frac{\ln n}{e^n}$, the slow logarithm is on top of the fast exponential, so it tends to $0$.
**Step:** Substitute the limits: $\dfrac{2 + 0}{3 - 0} = \dfrac23$. The sequence converges to $\frac23$.

---

:: id=limit-by-growth-rates-17 kp=limit-by-growth-rates d=1
? Does the sequence $a_n = \dfrac{e^{n}}{n^{2}}$ for $n \ge 1$ converge or diverge? If it converges, what is its limit?

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $1$
3. The sequence converges, and its limit is $e$
4. The sequence converges, and its limit is $2$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The top $e^n$ is an exponential and the bottom $n^2$ is a power. On the growth ladder $n! \gg e^n \gg n^m \gg \ln n$, the exponential is above the power.
**Step:** The faster part is on the top, so the quotient should grow without bound. Check with values: at $n = 10$ it is $\frac{22026}{100} \approx 220$, at $n = 20$ it is $\frac{4.85 \times 10^8}{400} \approx 1.2 \times 10^6$, and at $n = 50$ it is about $2 \times 10^{18}$.
**Step:** The terms grow without bound, so the limit does not exist and the sequence diverges.

---

:: id=limit-by-growth-rates-18 kp=limit-by-growth-rates d=1
? What is the limit of the sequence $a_n = \dfrac{n^{5}}{\log_{10} n}$ for $n > 1$?

1. The sequence diverges
2. $0$
3. $5$
4. $\dfrac{1}{5}$
5. $1$

**Correct:** 1

**Solution:**
**Step:** The top is a power and the bottom is a logarithm, which sits on the slowest rung of the ladder $n! \gg e^n \gg n^m \gg \ln n$. The faster part is on the top.
**Step:** Check with values: at $n = 10$ the quotient is $\frac{10^5}{1} = 10^5$, at $n = 100$ it is $\frac{10^{10}}{2} = 5 \times 10^9$, and at $n = 10^6$ it is $\frac{10^{30}}{6} \approx 1.7 \times 10^{29}$.
**Step:** The values grow without bound, so the sequence diverges.

---

:: id=limit-by-growth-rates-19 kp=limit-by-growth-rates d=1
? Does the sequence $a_n = \dfrac{e^{n}}{\log_3 n}$ for $n > 1$ converge or diverge? If it converges, what is its limit?

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $3$
3. The sequence converges, and its limit is $e$
4. The sequence converges, and its limit is $\frac13$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The top is an exponential and the bottom is a logarithm to base $3$. A logarithm to any base is on the slowest rung of the growth ladder, so the fast part is on top.
**Step:** Check with values: at $n = 9$ the quotient is $\frac{e^9}{2} \approx \frac{8103}{2} \approx 4000$, and at $n = 27$ it is $\frac{e^{27}}{3} \approx 1.8 \times 10^{11}$.
**Step:** The values grow without bound, so the sequence diverges.

---

:: id=limit-by-growth-rates-20 kp=limit-by-growth-rates d=2
? What is the limit of the sequence $a_n = \dfrac{e^{4n}}{\ln(2n)}$ for $n \ge 1$?

1. $0$
2. $\dfrac{1}{2}$
3. The sequence diverges.
4. $2$
5. $e^4$

**Correct:** 3

**Solution:**
**Step:** The top $e^{4n} = (e^4)^n$ is an exponential, faster than $e^n$, and the bottom $\ln(2n)$ is a logarithm, the slowest function on the ladder. The fast part is on the top.
**Step:** The factor $2$ inside the logarithm only shifts it, since $\ln(2n) = \ln 2 + \ln n$, and the constant $4$ in the exponent makes the top grow even faster.
**Step:** Check with values: at $n = 5$ the quotient is $\frac{e^{20}}{2.3} \approx 2 \times 10^8$, and at $n = 10$ it is $\frac{e^{40}}{3.0} \approx 8 \times 10^{16}$. The sequence grows without bound, so it diverges.

---

:: id=limit-by-growth-rates-21 kp=limit-by-growth-rates d=1
? What is the limit of the sequence $a_n = \dfrac{n!}{\ln n}$ for $n > 1$?

1. $0$
2. $1$
3. The sequence diverges
4. $e$
5. $\ln 2$

**Correct:** 3

**Solution:**
**Step:** The top is a factorial, the fastest function on the ladder $n! \gg e^n \gg n^m \gg \ln n$, and the bottom is a logarithm, the slowest. The fast part is on the top.
**Step:** Check with values: at $n = 10$ the quotient is $\frac{3628800}{2.30} \approx 1.6 \times 10^6$, and at $n = 20$ it is $\frac{2.4 \times 10^{18}}{3.0} \approx 8 \times 10^{17}$.
**Step:** The terms grow without bound, so the sequence diverges.

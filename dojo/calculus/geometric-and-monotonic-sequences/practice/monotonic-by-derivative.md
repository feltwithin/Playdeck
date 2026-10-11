:: id=monotonic-by-derivative-01 kp=monotonic-by-derivative d=1
? Let $a_n = 6 + 2n - n^2$ for $n \ge 1$ and let $f(x) = 6 + 2x - x^2$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and II only
4. III only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** The function $f$ is a polynomial, so it is continuous and differentiable everywhere, and $f(n) = a_n$ for every $n \ge 1$. That means the derivative test applies. Differentiate: $f'(x) = 2 - 2x$.
**Step:** Find where $f'$ is negative: $2 - 2x < 0$ exactly when $x > 1$. So for every $x > 1$ the derivative is negative.
**Step:** Statement I asks for $f'(x) \ge 0$ on $x > 1$, which is false. A derivative that is never positive on $x > 1$ means the sequence is decreasing, so statement III is correct and statement II is false.
**Step:** The terms agree: $a_1 = 7,\ a_2 = 6,\ a_3 = 3,\ a_4 = -2$. The answer is option 4.

---

:: id=monotonic-by-derivative-02 kp=monotonic-by-derivative d=1
? Let $a_n = n^2 + 4n$ for $n \ge 1$ and let $f(x) = x^2 + 4x$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. II only
2. I only
3. I and II only
4. III only
5. None of the statements is correct

**Correct:** 3

**Solution:**
**Step:** The function $f$ is a polynomial, so it is continuous and differentiable everywhere, and $f(n) = a_n$. Differentiate: $f'(x) = 2x + 4$.
**Step:** For $x > 1$ we have $2x > 2$, so $f'(x) > 6$, which is positive. Statement I is correct.
**Step:** A derivative that is never negative on $x > 1$ means the sequence is increasing, so statement II is correct and statement III is false. The answer is "I and II only", option 3.

---

:: id=monotonic-by-derivative-03 kp=monotonic-by-derivative d=2
? Let $a_n = (3n - 7)^2$ for $n \ge 1$ and let $f(x) = (3x - 7)^2$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and II only
4. None of the statements is correct
5. III only

**Correct:** 4

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Use the chain rule: $f'(x) = 2(3x - 7)\cdot 3 = 6(3x - 7)$.
**Step:** The sign of $f'$ is the sign of $3x - 7$. It is negative for $x < \tfrac73$ and positive for $x > \tfrac73$. For example $f'(2) = -6$ and $f'(3) = 12$.
**Step:** The interval $x > 1$ contains values on both sides of $\tfrac73$, so $f'$ takes both signs on it. The sequence is neither increasing nor decreasing.
**Step:** Statement I fails at $x = 3$, statement II fails at $x = 2$, and statement III fails at $x = 3$. None is correct: option 4. The terms $16,\ 1,\ 4,\ 25$ fall and then rise.

---

:: id=monotonic-by-derivative-04 kp=monotonic-by-derivative d=3
? Let $a_n = 4n - n^2 + 3$ for $n \ge 1$ and let $f(x) = 4x - x^2 + 3$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and III only
2. None of the statements is correct
3. III only
4. I only
5. II only

**Correct:** 2

**Solution:**
**Step:** The function $f$ is a polynomial, so it is continuous and differentiable everywhere and $f(n) = a_n$. Differentiate: $f'(x) = 4 - 2x$.
**Step:** Solve for the sign. $f'(x) > 0$ when $x < 2$, and $f'(x) < 0$ when $x > 2$. So $f'(x) \ge 0$ for $x \le 2$ and $f'(x) \le 0$ for $x \ge 2$.
**Step:** The interval $x > 1$ starts to the left of $2$, so it contains points where $f'$ is positive (for instance $f'(1.5) = 1$) and points where it is negative (for instance $f'(3) = -2$).
**Step:** Statement I fails at $x = 1.5$, statement II fails at $x = 3$, and statement III fails at $x = 1.5$. None is correct: option 2.
**Step:** Check with terms: $a_1 = 6,\ a_2 = 7,\ a_3 = 6$. It rises first and falls later, so it is neither.

---

:: id=monotonic-by-derivative-05 kp=monotonic-by-derivative d=2
? Let $a_n = (n + 2)^2$ for $n \ge 1$ and let $f(x) = (x + 2)^2$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. II only
2. I and II only
3. III only
4. I only
5. None of the statements is correct

**Correct:** 1

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Use the chain rule: $f'(x) = 2(x + 2)$.
**Step:** For $x > 1$ the factor $x + 2$ is larger than $3$, so $f'(x) > 6$ is positive on the whole interval.
**Step:** Statement I asks for $f'(x) \le 0$, so it is false. A derivative that is never negative on $x > 1$ means the sequence is increasing, so statement II is correct and statement III is false. The answer is option 1.

---

:: id=monotonic-by-derivative-06 kp=monotonic-by-derivative d=4
? Let $a_n = 3n^2 - 6n$ for $n \ge 1$ and let $f(x) = 3x^2 - 6x$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. I and II only
3. II only
4. None of the statements is correct
5. I and III only

**Correct:** 2

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Differentiate and factor: $f'(x) = 6x - 6 = 6(x - 1)$.
**Step:** The derivative is zero at $x = 1$, negative for $x < 1$, and positive for $x > 1$. The lowest point of this parabola sits exactly at $x = 1$, the left end of our interval.
**Step:** Our interval is $x > 1$, which lies entirely in the region where $f'(x) > 0$. So statement I is correct, and the sequence is increasing, so statement II is correct. Statement III is false.
**Step:** Check with terms: $a_1 = -3,\ a_2 = 0,\ a_3 = 9,\ a_4 = 24$. The negative region of $f'$ lies to the left of $x = 1$, where the sequence has no terms. The answer is option 2.

---

:: id=monotonic-by-derivative-07 kp=monotonic-by-derivative d=2
? Let $a_n = 3n^3 + 2n$ for $n \ge 1$ and let $f(x) = 3x^3 + 2x$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and II only
2. III only
3. I only
4. II only
5. None of the statements is correct

**Correct:** 4

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Differentiate: $f'(x) = 9x^2 + 2$.
**Step:** A square is never negative, so $9x^2 + 2 \ge 2 > 0$ for every $x$, and in particular for all $x > 1$.
**Step:** Statement I asks for $f'(x) \le 0$, so it is false. A derivative that is never negative means the sequence is increasing, so statement II is correct and statement III is false. The answer is option 4.

---

:: id=monotonic-by-derivative-08 kp=monotonic-by-derivative d=3
? Let $a_n = n^3 - 3n$ for $n \ge 1$ and let $f(x) = x^3 - 3x$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. None of the statements is correct
2. II only
3. I and II only
4. I only
5. III only

**Correct:** 3

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Differentiate and factor so the sign is easy to read: $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$.
**Step:** The derivative is zero at $x = 1$ and $x = -1$. For $x > 1$ both factors $(x - 1)$ and $(x + 1)$ are positive, so $f'(x) > 0$ on the whole interval.
**Step:** Statement I is correct. The derivative is never negative on $x > 1$, so the sequence is increasing: statement II is correct and statement III is false.
**Step:** Check with terms: $a_1 = -2,\ a_2 = 2,\ a_3 = 18,\ a_4 = 52$. The answer is option 3.

---

:: id=monotonic-by-derivative-09 kp=monotonic-by-derivative d=3
? Let $a_n = n^3 - 15n$ for $n \ge 1$ and let $f(x) = x^3 - 15x$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. None of the statements is correct

**Correct:** 5

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Differentiate: $f'(x) = 3x^2 - 15 = 3\left(x^2 - 5\right)$.
**Step:** The derivative is zero where $x^2 = 5$, that is at $x = \sqrt5 \approx 2.24$ (and at $-\sqrt5$, outside our interval). For $1 < x < \sqrt5$ we have $x^2 < 5$, so $f' < 0$. For $x > \sqrt5$ we have $f' > 0$.
**Step:** The sign changes inside $x > 1$, so the sequence is neither increasing nor decreasing. Statements I, II and III all fail.
**Step:** Check with terms: $a_1 = -14,\ a_2 = -22,\ a_3 = -18$. It falls from $a_1$ to $a_2$ and then rises. The answer is option 5.

---

:: id=monotonic-by-derivative-10 kp=monotonic-by-derivative d=4
? Let $a_n = n^3 - 6n^2 + 12n$ for $n \ge 1$ and let $f(x) = x^3 - 6x^2 + 12x$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and II only
2. II only
3. I only
4. III only
5. None of the statements is correct

**Correct:** 1

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Differentiate: $f'(x) = 3x^2 - 12x + 12$. Take out the common factor $3$ and recognise a perfect square: $f'(x) = 3\left(x^2 - 4x + 4\right) = 3(x - 2)^2$.
**Step:** A square is never negative, so $f'(x) \ge 0$ for every $x$, and it equals $0$ only at $x = 2$. In particular $f'(x) \ge 0$ for all $x > 1$, so statement I is correct.
**Step:** A derivative that is never negative means the sequence is increasing, even though it touches zero once, so statement II is correct and statement III is false.
**Step:** Check with terms: $a_1 = 7,\ a_2 = 8,\ a_3 = 9,\ a_4 = 16$. The slope is flat near $n = 2$, but the terms still do not go down. The answer is option 1.

---

:: id=monotonic-by-derivative-11 kp=monotonic-by-derivative d=2
? Let $a_n = 40 - n^3$ for $n \ge 1$ and let $f(x) = 40 - x^3$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I only
3. II only
4. I and III only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** The function $f$ is a polynomial, so the derivative test applies with $f(n) = a_n$. Differentiate: $f'(x) = -3x^2$.
**Step:** A square is never negative, so $-3x^2 \le 0$ for every $x$, and in particular for all $x > 1$. Statement I is correct.
**Step:** A derivative that is never positive means the sequence is decreasing, so statement III is correct and statement II is false. The answer is "I and III only", option 4.

---

:: id=monotonic-by-derivative-12 kp=monotonic-by-derivative d=2
? Let $a_n = \dfrac{8}{2n + 3}$ for $n \ge 1$ and let $f(x) = \dfrac{8}{2x + 3}$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. I and III only
3. III only
4. II only
5. None of the statements is correct

**Correct:** 2

**Solution:**
**Step:** The function $f$ is continuous and differentiable wherever $2x + 3 \ne 0$, which includes all $x \ge 1$, and $f(n) = a_n$. Write $f(x) = 8(2x + 3)^{-1}$ and use the chain rule: $f'(x) = -8(2x + 3)^{-2}\cdot 2 = -\dfrac{16}{(2x + 3)^2}$.
**Step:** The numerator $-16$ is negative and the denominator is a square, so it is positive. Hence $f'(x) < 0$ for every $x > 1$, and statement I is correct.
**Step:** A derivative that is never positive means the sequence is decreasing, so statement III is correct and statement II is false. The answer is option 2.

---

:: id=monotonic-by-derivative-13 kp=monotonic-by-derivative d=3
? Let $a_n = \dfrac{2n}{n + 5}$ for $n \ge 1$ and let $f(x) = \dfrac{2x}{x + 5}$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. I and II only
3. III only
4. None of the statements is correct
5. II only

**Correct:** 5

**Solution:**
**Step:** The function $f$ is continuous and differentiable wherever $x + 5 \ne 0$, which includes all $x \ge 1$, and $f(n) = a_n$. A fraction of two expressions in $x$ calls for the quotient rule: $f'(x) = \dfrac{2(x + 5) - 2x\cdot 1}{(x + 5)^2}$.
**Step:** Simplify the numerator: $2x + 10 - 2x = 10$. So $f'(x) = \dfrac{10}{(x + 5)^2}$.
**Step:** The numerator is positive and the denominator is a square, so $f'(x) > 0$ for every $x > 1$. Statement I is false.
**Step:** A derivative that is never negative means the sequence is increasing, so statement II is correct and statement III is false. Check with terms: $\tfrac13,\ \tfrac47,\ \tfrac34,\ \dots$ rise. The answer is option 5.

---

:: id=monotonic-by-derivative-14 kp=monotonic-by-derivative d=4
? Let $a_n = \dfrac{n}{n^2 + 4}$ for $n \ge 1$ and let $f(x) = \dfrac{x}{x^2 + 4}$. Which of the statements I, II and III are correct?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I and III only
3. None of the statements is correct
4. II only
5. I only

**Correct:** 3

**Solution:**
**Step:** The function $f$ is continuous and differentiable for all $x$, since $x^2 + 4$ is never zero, and $f(n) = a_n$. Use the quotient rule: $f'(x) = \dfrac{1\cdot(x^2 + 4) - x\cdot 2x}{(x^2 + 4)^2}$.
**Step:** Simplify the numerator: $x^2 + 4 - 2x^2 = 4 - x^2$. So $f'(x) = \dfrac{4 - x^2}{(x^2 + 4)^2} = \dfrac{(2 - x)(2 + x)}{(x^2 + 4)^2}$.
**Step:** The denominator is positive, so the sign of $f'$ is the sign of $(2 - x)(2 + x)$. For $x > 1$ the factor $2 + x$ is positive, so the sign is that of $2 - x$: positive for $1 < x < 2$, negative for $x > 2$.
**Step:** The sign changes inside $x > 1$, so the sequence is neither increasing nor decreasing. Statements I, II and III all fail.
**Step:** Check with terms: $a_1 = 0.2,\ a_2 = 0.25,\ a_3 \approx 0.231$. It rises to $a_2$ and then falls. The answer is option 3.

---

:: id=monotonic-by-derivative-15 kp=monotonic-by-derivative d=3
? Let $a_n = \dfrac{12}{n + 2} + 3\ln(n + 2)$ for $n \ge 1$ and let $f(x) = \dfrac{12}{x + 2} + 3\ln(x + 2)$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and II only
2. II only
3. III only
4. I and III only
5. None of the statements is correct

**Correct:** 5

**Solution:**
**Step:** The function $f$ is continuous and differentiable for $x > -2$, which includes all $x \ge 1$, and $f(n) = a_n$. Differentiate term by term, using $\left(\dfrac{12}{x + 2}\right)' = -\dfrac{12}{(x + 2)^2}$ and $\left(3\ln(x + 2)\right)' = \dfrac{3}{x + 2}$.
**Step:** Put the two pieces over the common denominator $(x + 2)^2$: $f'(x) = -\dfrac{12}{(x + 2)^2} + \dfrac{3(x + 2)}{(x + 2)^2} = \dfrac{3x - 6}{(x + 2)^2} = \dfrac{3(x - 2)}{(x + 2)^2}$.
**Step:** The denominator is positive, so the sign of $f'$ is the sign of $x - 2$: negative for $1 < x < 2$ and positive for $x > 2$. The sign changes inside $x > 1$.
**Step:** So the sequence is neither increasing nor decreasing, and statements I, II and III all fail. The answer is option 5.
**Step:** Check with terms: $a_1 \approx 7.30,\ a_2 \approx 7.16,\ a_3 \approx 7.23$. It dips from $a_1$ to $a_2$ and then climbs.

---

:: id=monotonic-by-derivative-16 kp=monotonic-by-derivative d=3
? Let $a_n = \ln(n + 1) - \dfrac{3}{n + 1}$ for $n \ge 1$ and let $f(x) = \ln(x + 1) - \dfrac{3}{x + 1}$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. II only
2. I only
3. I and II only
4. None of the statements is correct
5. III only

**Correct:** 3

**Solution:**
**Step:** The function $f$ is continuous and differentiable for $x > -1$, which includes all $x \ge 1$, and $f(n) = a_n$. Differentiate term by term: $\left(\ln(x + 1)\right)' = \dfrac{1}{x + 1}$ and $\left(-\dfrac{3}{x + 1}\right)' = +\dfrac{3}{(x + 1)^2}$. The minus sign in front of the fraction turns into a plus.
**Step:** So $f'(x) = \dfrac{1}{x + 1} + \dfrac{3}{(x + 1)^2}$.
**Step:** For $x > 1$ both fractions are positive, so their sum is positive. Statement I is correct.
**Step:** A derivative that is never negative means the sequence is increasing, so statement II is correct and statement III is false. The answer is option 3.
**Step:** Check with terms: $a_1 = \ln 2 - 1.5 \approx -0.81$ and $a_2 = \ln 3 - 1 \approx 0.10$, climbing.

---

:: id=monotonic-by-derivative-17 kp=monotonic-by-derivative d=4
? Let $a_n = \dfrac{n}{e^{n}}$ for $n \ge 1$ and let $f(x) = \dfrac{x}{e^{x}}$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and III only
2. III only
3. II only
4. None of the statements is correct
5. I only

**Correct:** 2

**Solution:**
**Step:** The function $f$ is continuous and differentiable everywhere, and $f(n) = a_n$. Write $f(x) = x\,e^{-x}$ and use the product rule: $f'(x) = 1\cdot e^{-x} + x\cdot\left(-e^{-x}\right) = (1 - x)\,e^{-x}$.
**Step:** The factor $e^{-x}$ is always positive, so the sign of $f'$ is the sign of $1 - x$. For $x > 1$ we have $1 - x < 0$, so $f'(x) < 0$ on the whole interval.
**Step:** Statement I is false. A derivative that is never positive on $x > 1$ means the sequence is decreasing, so statement III is correct and statement II is false.
**Step:** Check with terms: $a_1 \approx 0.368,\ a_2 \approx 0.271,\ a_3 \approx 0.149$. The answer is option 2.

---

:: id=monotonic-by-derivative-18 kp=monotonic-by-derivative d=5
? Let $a_n = \dfrac{\ln n}{n}$ for $n \ge 1$ and let $f(x) = \dfrac{\ln x}{x}$. Which of the statements I, II and III are correct?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. None of the statements is correct
2. I only
3. II only
4. III only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** The function $f$ is continuous for $x \ge 1$ and differentiable for $x > 1$, and $f(n) = a_n$. Use the quotient rule: $f'(x) = \dfrac{\frac1x\cdot x - \ln x\cdot 1}{x^2} = \dfrac{1 - \ln x}{x^2}$.
**Step:** The denominator is positive, so the sign of $f'$ is the sign of $1 - \ln x$. It is positive when $\ln x < 1$, that is $1 < x < e$, and negative when $x > e \approx 2.72$.
**Step:** The sign changes inside $x > 1$, so the sequence is neither increasing nor decreasing.
**Step:** Go through the statements. Statement I fails for $x > e$, where $f'$ is negative. Statement II fails for the same reason. Statement III fails for $1 < x < e$, where $f'$ is positive.
**Step:** Check with terms: $a_1 = 0,\ a_2 \approx 0.347,\ a_3 \approx 0.366,\ a_4 \approx 0.347$. The sequence rises up to $a_3$ and falls after it. The answer is option 1.

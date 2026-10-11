:: id=monotonic-by-difference-or-ratio-01 kp=monotonic-by-difference-or-ratio d=1
? Let $a_n = n^2 + 3$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \le 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and III only
5. None of the statements is correct

**Correct:** 2

**Solution:**
**Step:** All three statements depend on the sign of the difference $a_{n+1} - a_n$, so compute it once. Replace $n$ by $n+1$ in the formula: $a_{n+1} = (n+1)^2 + 3 = n^2 + 2n + 4$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (n^2 + 2n + 4) - (n^2 + 3) = 2n + 1$. The $n^2$ terms cancel.
**Step:** For $n \ge 1$ we have $2n + 1 \ge 3$, so the difference is positive for every $n$. Statement I asks for $\le 0$, so it is false.
**Step:** A difference that is never negative means the sequence is increasing, so statement II is correct. It rises at every step, so statement III is false. The answer is option 2.

---

:: id=monotonic-by-difference-or-ratio-02 kp=monotonic-by-difference-or-ratio d=1
? Let $a_n = 9 - n^2$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \le 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. III only
3. I and III only
4. II only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** Replace $n$ by $n+1$: $a_{n+1} = 9 - (n+1)^2 = 8 - 2n - n^2$. Be careful with the minus sign in front of the bracket: it applies to every term of $(n+1)^2$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (8 - 2n - n^2) - (9 - n^2) = -2n - 1$.
**Step:** For $n \ge 1$ the difference $-2n - 1$ is at most $-3$, so it is negative for every $n$. Statement I says exactly that the difference is $\le 0$, so it is correct.
**Step:** A difference that is never positive means the sequence is decreasing, so statement III is correct and statement II is false. The answer is "I and III only", option 3.

---

:: id=monotonic-by-difference-or-ratio-03 kp=monotonic-by-difference-or-ratio d=2
? Let $a_n = n^2 - 4n$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \ge 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and II only
4. III only
5. None of the statements is correct

**Correct:** 5

**Solution:**
**Step:** Replace $n$ by $n+1$ and expand: $a_{n+1} = (n+1)^2 - 4(n+1) = n^2 - 2n - 3$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (n^2 - 2n - 3) - (n^2 - 4n) = 2n - 3$.
**Step:** Test the sign. At $n = 1$ the difference is $-1 < 0$, and at $n = 2$ it is $1 > 0$. So the sequence goes down at the first step ($a_1 = -3,\ a_2 = -4$) and up at the second ($a_3 = -3$).
**Step:** A difference that takes both signs means the sequence is neither increasing nor decreasing. Statement I fails at $n = 1$, statement II fails at $n = 1$, and statement III fails at $n = 2$, so none is correct: option 5.

---

:: id=monotonic-by-difference-or-ratio-04 kp=monotonic-by-difference-or-ratio d=2
? Let $a_n = 3n - n^2$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \le 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. I and II only
3. II only
4. III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Replace $n$ by $n+1$ and expand: $a_{n+1} = 3(n+1) - (n+1)^2 = -n^2 + n + 2$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (-n^2 + n + 2) - (3n - n^2) = 2 - 2n$.
**Step:** At $n = 1$ the difference is exactly $0$ (indeed $a_1 = 2$ and $a_2 = 2$). For $n \ge 2$ it is negative. So the difference is $\le 0$ for every $n \ge 1$, and statement I is correct.
**Step:** A difference that is never positive means the sequence is decreasing, so statement III is correct. A zero difference is allowed in "decreasing", but statement II is false because the sequence does go down later. The answer is option 5.

---

:: id=monotonic-by-difference-or-ratio-05 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = 2n^2 - 8n + 1$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \le 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I and III only
3. None of the statements is correct
4. II only
5. I only

**Correct:** 3

**Solution:**
**Step:** Replace $n$ by $n+1$ and expand carefully, keeping the factor $2$ on the whole square: $a_{n+1} = 2(n+1)^2 - 8(n+1) + 1 = 2n^2 + 4n + 2 - 8n - 8 + 1 = 2n^2 - 4n - 5$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (2n^2 - 4n - 5) - (2n^2 - 8n + 1) = 4n - 6$.
**Step:** At $n = 1$ the difference is $-2$, which is negative, and at $n = 2$ it is $2$, which is positive. The sign changes, so the sequence falls and then rises ($a_1 = -5,\ a_2 = -7,\ a_3 = -5$).
**Step:** Statement I fails at $n = 2$, statement II fails at $n = 1$, and statement III fails at $n = 2$. None of the statements is correct: option 3.
**Step:** A quick check on the shape: the parabola $2n^2 - 8n + 1$ has its lowest point at $n = 2$, so it must go down before it goes up.

---

:: id=monotonic-by-difference-or-ratio-06 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = 3n^2 - 2n$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \ge 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and II only
2. II only
3. III only
4. I only
5. None of the statements is correct

**Correct:** 1

**Solution:**
**Step:** Replace $n$ by $n+1$ and expand: $a_{n+1} = 3(n+1)^2 - 2(n+1) = 3n^2 + 6n + 3 - 2n - 2 = 3n^2 + 4n + 1$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (3n^2 + 4n + 1) - (3n^2 - 2n) = 6n + 1$.
**Step:** For $n \ge 1$ we have $6n + 1 \ge 7$, so the difference is positive for every $n$. Statement I is correct.
**Step:** A difference that is never negative means the sequence is increasing, so statement II is correct and statement III is false. The answer is "I and II only", option 1.
**Step:** The terms confirm it: $a_1 = 1,\ a_2 = 8,\ a_3 = 21,\ a_4 = 40$.

---

:: id=monotonic-by-difference-or-ratio-07 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = n^2 - 2n$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \le 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and III only
2. II only
3. I only
4. III only
5. I and II only

**Correct:** 2

**Solution:**
**Step:** Replace $n$ by $n+1$ and expand: $a_{n+1} = (n+1)^2 - 2(n+1) = n^2 + 2n + 1 - 2n - 2 = n^2 - 1$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (n^2 - 1) - (n^2 - 2n) = 2n - 1$.
**Step:** For $n \ge 1$ we have $2n - 1 \ge 1$, so the difference is positive at every step. The sequence $-1,\ 0,\ 3,\ 8,\ \dots$ rises throughout.
**Step:** Statement I asks for $\le 0$, so it is false. Statement II is correct, and statement III is false. The answer is option 2.
**Step:** This parabola has its lowest point at $n = 1$, which is the first term, so there is no earlier part of the sequence for it to fall through.

---

:: id=monotonic-by-difference-or-ratio-08 kp=monotonic-by-difference-or-ratio d=4
? Let $a_n = (2n - 1)^2 - 3n$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $a_{n+1} - a_n \ge 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. II only
2. I only
3. I and III only
4. I and II only
5. III only

**Correct:** 4

**Solution:**
**Step:** Expand first so there is a single polynomial to work with: $(2n-1)^2 - 3n = 4n^2 - 4n + 1 - 3n = 4n^2 - 7n + 1$.
**Step:** Replace $n$ by $n+1$: $a_{n+1} = 4(n+1)^2 - 7(n+1) + 1 = 4n^2 + 8n + 4 - 7n - 7 + 1 = 4n^2 + n - 2$.
**Step:** Subtract $a_n$: $a_{n+1} - a_n = (4n^2 + n - 2) - (4n^2 - 7n + 1) = 8n - 3$.
**Step:** For $n \ge 1$ we have $8n - 3 \ge 5$, so the difference is positive for every $n$. Statement I is correct, the sequence is increasing (statement II is correct), and statement III is false.
**Step:** Check: $a_1 = -2,\ a_2 = 3,\ a_3 = 16$. It climbs from the first step.

---

:: id=monotonic-by-difference-or-ratio-09 kp=monotonic-by-difference-or-ratio d=1
? Let $a_n = n^2$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. II only
2. I and II only
3. III only
4. I and III only
5. I only

**Correct:** 2

**Solution:**
**Step:** The terms $n^2$ are positive, so the ratio test applies: for a positive sequence, increasing means every ratio $\dfrac{a_{n+1}}{a_n}$ is at least $1$.
**Step:** Compute the ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2}{n^2} = \left(\dfrac{n+1}{n}\right)^2 = \left(1 + \dfrac1n\right)^2$.
**Step:** Since $1 + \tfrac1n > 1$, its square is larger than $1$ for every $n \ge 1$. Statement I is correct.
**Step:** All ratios are at least $1$, so the sequence is increasing: statement II is correct and statement III is false. The answer is option 2.

---

:: id=monotonic-by-difference-or-ratio-10 kp=monotonic-by-difference-or-ratio d=2
? Let $a_n = \dfrac{3}{n+1}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. III only
3. II only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** The terms $\dfrac{3}{n+1}$ are positive, so the ratio test applies. Write $a_{n+1}$ by replacing $n$ with $n+1$ and flip the bottom fraction to divide: $\dfrac{a_{n+1}}{a_n} = \dfrac{3}{n+2}\cdot\dfrac{n+1}{3}$.
**Step:** The $3$ cancels, leaving $\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{n+2}$.
**Step:** The numerator is smaller than the denominator, so this fraction is between $0$ and $1$ for every $n \ge 1$. Statement I is correct.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct and statement II is false. The answer is option 5.

---

:: id=monotonic-by-difference-or-ratio-11 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = \dfrac{n}{n+1}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and III only
5. None of the statements is correct

**Correct:** 2

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$ and divide by flipping: $\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{n+2}\cdot\dfrac{n+1}{n} = \dfrac{(n+1)^2}{n(n+2)}$.
**Step:** Expand the top and the bottom: $\dfrac{n^2 + 2n + 1}{n^2 + 2n}$. The top is exactly $1$ more than the bottom, and both are positive.
**Step:** So the fraction is a little above $1$ for every $n \ge 1$. Statement I says the ratio is at most $1$, so it is false.
**Step:** All ratios are at least $1$, so the sequence is increasing: statement II is correct and statement III is false. The answer is option 2.
**Step:** Check with terms: $\tfrac12,\ \tfrac23,\ \tfrac34,\ \tfrac45,\ \dots$ climb toward $1$.

---

:: id=monotonic-by-difference-or-ratio-12 kp=monotonic-by-difference-or-ratio d=4
? Let $a_n = \dfrac{n^2}{n+1}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and III only
4. I and II only
5. None of the statements is correct

**Correct:** 4

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{(n+1)^2}{n+2}$. Divide by flipping the bottom fraction: $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2}{n+2}\cdot\dfrac{n+1}{n^2} = \dfrac{(n+1)^3}{n^2(n+2)}$.
**Step:** To compare with $1$, compare the top and the bottom. The top expands to $(n+1)^3 = n^3 + 3n^2 + 3n + 1$, and the bottom to $n^2(n+2) = n^3 + 2n^2$.
**Step:** The top minus the bottom is $n^2 + 3n + 1$, which is positive for every $n \ge 1$. So the top is bigger, and the ratio is above $1$. Statement I is correct.
**Step:** All ratios are at least $1$, so the sequence is increasing: statement II is correct and statement III is false.
**Step:** Check with terms: $\tfrac12,\ \tfrac43,\ \tfrac94,\ \tfrac{16}{5},\ \dots$ rise.

---

:: id=monotonic-by-difference-or-ratio-13 kp=monotonic-by-difference-or-ratio d=4
? Let $a_n = \dfrac{n+3}{n^2}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I and II only
3. I and III only
4. II only
5. None of the statements is correct

**Correct:** 3

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{n+4}{(n+1)^2}$. Dividing by $a_n$ means multiplying by the flipped fraction: $\dfrac{a_{n+1}}{a_n} = \dfrac{n+4}{(n+1)^2}\cdot\dfrac{n^2}{n+3} = \dfrac{n^2(n+4)}{(n+1)^2(n+3)}$.
**Step:** To compare with $1$, expand the top and the bottom. The top is $n^2(n+4) = n^3 + 4n^2$. The bottom is $(n^2 + 2n + 1)(n+3) = n^3 + 5n^2 + 7n + 3$.
**Step:** The bottom minus the top is $n^2 + 7n + 3$, which is positive for every $n \ge 1$. So the bottom is larger, and the ratio is below $1$. Statement I is correct.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct and statement II is false.
**Step:** Check with terms: $4,\ \tfrac54,\ \tfrac23,\ \tfrac{7}{16},\ \dots$ fall.

---

:: id=monotonic-by-difference-or-ratio-14 kp=monotonic-by-difference-or-ratio d=1
? Let $a_n = n^5$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. III only
3. I and III only
4. II only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$ and divide: $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^5}{n^5} = \left(1 + \dfrac1n\right)^5$.
**Step:** Since $1 + \tfrac1n > 1$, its fifth power is above $1$ for every $n \ge 1$. Statement I asks for a ratio of at most $1$, so it is false.
**Step:** All ratios are at least $1$, so the sequence is increasing: statement II is correct and statement III is false. The answer is option 4.

---

:: id=monotonic-by-difference-or-ratio-15 kp=monotonic-by-difference-or-ratio d=1
? Let $a_n = 6\cdot 5^{\,n}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. III only
3. II only
4. I and III only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** The terms are positive, so use the ratio. Divide consecutive terms: $\dfrac{a_{n+1}}{a_n} = \dfrac{6\cdot 5^{\,n+1}}{6\cdot 5^{\,n}}$.
**Step:** The factor $6$ cancels, and $5^{\,n+1} = 5\cdot 5^{\,n}$, so the ratio is $5$ for every $n$. This is the common ratio of the geometric sequence.
**Step:** Since $5 > 1$, statement I (ratio at most $1$) is false. Every ratio is at least $1$, so the sequence is increasing: statement II is correct and statement III is false.

---

:: id=monotonic-by-difference-or-ratio-16 kp=monotonic-by-difference-or-ratio d=2
? Let $a_n = \left(\dfrac34\right)^{n}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and II only
4. III only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** The terms are positive, so use the ratio. For a geometric sequence the ratio of consecutive terms is the common ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{(3/4)^{n+1}}{(3/4)^{n}} = \dfrac34$.
**Step:** The ratio is $\tfrac34$ for every $n$, which is below $1$. Statement I asks for at least $1$, so it is false.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct. Statement II is false. The answer is option 4.

---

:: id=monotonic-by-difference-or-ratio-17 kp=monotonic-by-difference-or-ratio d=2
? Let $a_n = e^{-3n}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I and III only
3. I only
4. II only
5. I and II only

**Correct:** 2

**Solution:**
**Step:** The terms are positive, so use the ratio. Divide consecutive terms and combine the exponents: $\dfrac{a_{n+1}}{a_n} = \dfrac{e^{-3(n+1)}}{e^{-3n}} = e^{-3n-3+3n} = e^{-3}$.
**Step:** The ratio is $e^{-3} = \dfrac{1}{e^3} \approx 0.05$ for every $n$, which is below $1$. Statement I is correct.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct and statement II is false. The answer is option 2.

---

:: id=monotonic-by-difference-or-ratio-18 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = \dfrac{7^{\,n+1}}{9^{\,n}}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. I and II only
3. III only
4. II only
5. None of the statements is correct

**Correct:** 3

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{7^{\,n+2}}{9^{\,n+1}}$. Divide by flipping the bottom fraction: $\dfrac{a_{n+1}}{a_n} = \dfrac{7^{\,n+2}}{9^{\,n+1}}\cdot\dfrac{9^{\,n}}{7^{\,n+1}}$.
**Step:** Group the powers of the same base: $\dfrac{7^{\,n+2}}{7^{\,n+1}} = 7$ and $\dfrac{9^{\,n}}{9^{\,n+1}} = \dfrac19$. So the ratio is $\dfrac79$ for every $n$.
**Step:** Since $\tfrac79 < 1$, statement I (ratio at least $1$) is false.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct and statement II is false. The answer is option 3.
**Step:** Check with terms: $a_1 = \tfrac{49}{9} \approx 5.44$ and $a_2 = \tfrac{343}{81} \approx 4.23$ is smaller.

---

:: id=monotonic-by-difference-or-ratio-19 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = \dfrac{4^{\,n}}{2^{\,n-1}}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I and II only
2. II only
3. III only
4. I only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{4^{\,n+1}}{2^{\,n}}$. Dividing by $a_n$ means multiplying by the flipped fraction: $\dfrac{a_{n+1}}{a_n} = \dfrac{4^{\,n+1}}{2^{\,n}}\cdot\dfrac{2^{\,n-1}}{4^{\,n}}$.
**Step:** Group the powers of the same base: $\dfrac{4^{\,n+1}}{4^{\,n}} = 4$ and $\dfrac{2^{\,n-1}}{2^{\,n}} = \dfrac12$. So the ratio is $4\cdot\tfrac12 = 2$ for every $n$.
**Step:** Since $2 \ge 1$, statement I is correct. All ratios are at least $1$, so the sequence is increasing: statement II is correct and statement III is false.
**Step:** Check with terms: $a_1 = 4,\ a_2 = 8,\ a_3 = 16$, doubling each time, as the ratio $2$ says.

---

:: id=monotonic-by-difference-or-ratio-20 kp=monotonic-by-difference-or-ratio d=4
? Let $a_n = \dfrac{2^{\,2n+1}}{3^{\,n+2}}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and III only
4. III only
5. I and II only

**Correct:** 2

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{2^{\,2n+3}}{3^{\,n+3}}$. Then $\dfrac{a_{n+1}}{a_n} = \dfrac{2^{\,2n+3}}{3^{\,n+3}}\cdot\dfrac{3^{\,n+2}}{2^{\,2n+1}}$.
**Step:** Group the powers of the same base. For base $2$: $\dfrac{2^{\,2n+3}}{2^{\,2n+1}} = 2^{2} = 4$. For base $3$: $\dfrac{3^{\,n+2}}{3^{\,n+3}} = \dfrac13$. So the ratio is $\dfrac43$ for every $n$.
**Step:** Since $\tfrac43 > 1$, statement I (ratio at most $1$) is false.
**Step:** All ratios are at least $1$, so the sequence is increasing: statement II is correct and statement III is false. The answer is option 2.
**Step:** Check by rewriting: $a_n = \dfrac{2\cdot 4^{\,n}}{9\cdot 3^{\,n}} = \dfrac29\left(\dfrac43\right)^{n}$, a geometric sequence with ratio $\tfrac43 > 1$.

---

:: id=monotonic-by-difference-or-ratio-21 kp=monotonic-by-difference-or-ratio d=1
? Let $a_n = \dfrac{1}{(n+1)!}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I only
3. I and III only
4. II only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{1}{(n+2)!}$. Dividing by $a_n$ gives $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!}{(n+2)!}$.
**Step:** Write $(n+2)! = (n+2)\cdot(n+1)!$. Then the factorials cancel and the ratio is $\dfrac{1}{n+2}$.
**Step:** For $n \ge 1$ this is at most $\tfrac13$, which is below $1$. Statement I is correct.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct and statement II is false. The answer is option 3.

---

:: id=monotonic-by-difference-or-ratio-22 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = \dfrac{(n+2)!}{5^{\,n}}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and III only
5. None of the statements is correct

**Correct:** 5

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{(n+3)!}{5^{\,n+1}}$. Then $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+3)!}{5^{\,n+1}}\cdot\dfrac{5^{\,n}}{(n+2)!}$.
**Step:** Write $(n+3)! = (n+3)\cdot(n+2)!$ and $5^{\,n+1} = 5\cdot 5^{\,n}$. Both the factorial and the power cancel, leaving $\dfrac{a_{n+1}}{a_n} = \dfrac{n+3}{5}$.
**Step:** This ratio depends on $n$. At $n = 1$ it is $\tfrac45 < 1$, and at $n = 3$ it is $\tfrac65 > 1$. So the sequence goes down at the first step and up later.
**Step:** Statement I fails at $n = 3$, statement II fails at $n = 1$, and statement III fails at $n = 3$. None of the statements is correct: option 5.
**Step:** Check with terms: $a_1 = \tfrac65,\ a_2 = \tfrac{24}{25},\ a_3 = \tfrac{120}{125} = \tfrac{24}{25},\ a_4 = \tfrac{720}{625}$, which falls and then rises.

---

:: id=monotonic-by-difference-or-ratio-23 kp=monotonic-by-difference-or-ratio d=2
? Let $a_n = \dfrac{(n+1)!}{2^{\,n}}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. I and II only
3. II only
4. III only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{(n+2)!}{2^{\,n+1}}$. Then $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+2)!}{2^{\,n+1}}\cdot\dfrac{2^{\,n}}{(n+1)!}$.
**Step:** Write $(n+2)! = (n+2)\cdot(n+1)!$ and $2^{\,n+1} = 2\cdot 2^{\,n}$. The factorial and the power cancel, leaving $\dfrac{a_{n+1}}{a_n} = \dfrac{n+2}{2}$.
**Step:** For $n \ge 1$ this is at least $\tfrac32$, which is above $1$. Statement I is correct.
**Step:** All ratios are at least $1$, so the sequence is increasing: statement II is correct and statement III is false. The answer is option 2.

---

:: id=monotonic-by-difference-or-ratio-24 kp=monotonic-by-difference-or-ratio d=3
? Let $a_n = \dfrac{3^{\,n}}{(n+2)!}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I only
3. II only
4. I and III only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{3^{\,n+1}}{(n+3)!}$. Then $\dfrac{a_{n+1}}{a_n} = \dfrac{3^{\,n+1}}{(n+3)!}\cdot\dfrac{(n+2)!}{3^{\,n}}$.
**Step:** Write $3^{\,n+1} = 3\cdot 3^{\,n}$ and $(n+3)! = (n+3)\cdot(n+2)!$. The power and the factorial cancel, leaving $\dfrac{a_{n+1}}{a_n} = \dfrac{3}{n+3}$.
**Step:** For $n \ge 1$ the denominator is at least $4$, so the ratio is at most $\tfrac34$, which is below $1$. Statement I is correct.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct and statement II is false. The answer is option 4.

---

:: id=monotonic-by-difference-or-ratio-25 kp=monotonic-by-difference-or-ratio d=4
? Let $a_n = \dfrac{(n+1)!}{(2n+1)!}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$ everywhere, remembering that $2n+1$ becomes $2(n+1)+1 = 2n+3$: $a_{n+1} = \dfrac{(n+2)!}{(2n+3)!}$. Then $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+2)!}{(2n+3)!}\cdot\dfrac{(2n+1)!}{(n+1)!}$.
**Step:** Unpack the factorials so the common ones cancel: $(n+2)! = (n+2)\cdot(n+1)!$ and $(2n+3)! = (2n+3)(2n+2)\cdot(2n+1)!$.
**Step:** After cancelling $(n+1)!$ and $(2n+1)!$, the ratio is $\dfrac{n+2}{(2n+3)(2n+2)}$.
**Step:** For $n \ge 1$ the numerator $n + 2$ is smaller than the factor $2n + 3$ in the denominator, and the other factor $2n + 2$ is at least $4$. So the ratio is far below $1$ (at $n = 1$ it is $\tfrac{3}{20}$). Statement I is correct.
**Step:** All ratios are at most $1$, so the sequence is decreasing: statement III is correct and statement II is false. The answer is option 5.

---

:: id=monotonic-by-difference-or-ratio-26 kp=monotonic-by-difference-or-ratio d=5
? Let $a_n = \dfrac{6^{\,n}}{(n+3)!}$ for $n \ge 1$. Which of the statements I, II and III are correct?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. III only
3. I and III only
4. None of the statements is correct
5. II only

**Correct:** 4

**Solution:**
**Step:** The terms are positive, so use the ratio. Replace $n$ with $n+1$: $a_{n+1} = \dfrac{6^{\,n+1}}{(n+4)!}$. Then $\dfrac{a_{n+1}}{a_n} = \dfrac{6^{\,n+1}}{(n+4)!}\cdot\dfrac{(n+3)!}{6^{\,n}}$.
**Step:** Write $6^{\,n+1} = 6\cdot 6^{\,n}$ and $(n+4)! = (n+4)\cdot(n+3)!$. The power and the factorial cancel, leaving $\dfrac{a_{n+1}}{a_n} = \dfrac{6}{n+4}$.
**Step:** Test the ratio for several $n$. At $n = 1$ it is $\tfrac65 > 1$. At $n = 2$ it is exactly $1$. At $n = 3$ it is $\tfrac67 < 1$. It is above $1$ at the start and below $1$ later.
**Step:** So the sequence rises at first, stays level, and then falls: $a_1 = \tfrac{6}{24} = 0.25,\ a_2 = 0.3,\ a_3 = 0.3,\ a_4 \approx 0.257$. Statement I fails at $n = 1$. Statement II fails at $n = 3$, and statement III fails at $n = 1$.
**Step:** None of the statements is correct: option 4. The ratio test only gives a conclusion when the ratio stays on one side of $1$ for every $n \ge 1$, which is not the case here.

:: id=continuity-correction-01 kp=continuity-correction d=1 section=continuity-correction-sec1
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X = 8) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 7.5
**Input:** $b$:
**Answer:** 8.5

**Solution:**
**Step:** A whole number $k$ is replaced by the interval of radius $0.5$ around it: $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$. A continuous $Y$ has probability $0$ at a single point, so we need a stretch of values.
**Step:** With $k = 8$: $a = 8 - 0.5 = 7.5$ and $b = 8 + 0.5 = 8.5$.
**Step:** Check: $8$ is the midpoint of $7.5$ and $8.5$, and the width is $1$.

---

:: id=continuity-correction-02 kp=continuity-correction d=1 section=continuity-correction-sec1
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X = -4) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -4.5
**Input:** $b$:
**Answer:** -3.5

**Solution:**
**Step:** The rule is $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$.
**Step:** With $k = -4$: $a = -4 - 0.5 = -4.5$ and $b = -4 + 0.5 = -3.5$.
**Step:** Check: $-4.5 < -4 < -3.5$, so the interval surrounds $-4$. (Careful: $-3.5$ is the *larger* number, so it is the right end.)

---

:: id=continuity-correction-03 kp=continuity-correction d=1 section=continuity-correction-sec1
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X = 0) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -0.5
**Input:** $b$:
**Answer:** 0.5

**Solution:**
**Step:** The rule is $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$, and it works for any whole number, including $0$.
**Step:** With $k = 0$: $a = 0 - 0.5 = -0.5$ and $b = 0 + 0.5 = 0.5$.
**Step:** Check: the interval is centred at $0$ and has width $1$.

---

:: id=continuity-correction-04 kp=continuity-correction d=2 section=continuity-correction-sec1
? The number of absent students in a lecture is $X$, a whole number, and it is approximated by a continuous variable $Y$. Apply a continuity correction so that the probability that exactly $15$ students are absent satisfies $P(X = 15) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 14.5
**Input:** $b$:
**Answer:** 15.5

**Solution:**
**Step:** "Exactly $15$" is the single value $X = 15$. For a single whole number, $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$.
**Step:** With $k = 15$: $a = 15 - 0.5 = 14.5$ and $b = 15 + 0.5 = 15.5$.
**Step:** Check: the interval from $14.5$ to $15.5$ contains $15$ and no other whole number in its inside.

---

:: id=continuity-correction-05 kp=continuity-correction d=1 section=continuity-correction-sec2
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(2 \le X \le 6) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 1.5
**Input:** $b$:
**Answer:** 6.5

**Solution:**
**Step:** Both ends of $2 \le X \le 6$ are included. Each end value keeps its whole bar, so each boundary moves outward by $0.5$: $P(m \le X \le n) \approx P(m - 0.5 \le Y \le n + 0.5)$.
**Step:** With $m = 2$ and $n = 6$: $a = 2 - 0.5 = 1.5$ and $b = 6 + 0.5 = 6.5$.
**Step:** Check: five whole numbers ($2$ to $6$) and the interval has width $6.5 - 1.5 = 5$.

---

:: id=continuity-correction-06 kp=continuity-correction d=1 section=continuity-correction-sec2
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(10 \le X \le 13) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 9.5
**Input:** $b$:
**Answer:** 13.5

**Solution:**
**Step:** The ends are included, so extend each end outward by $0.5$: $P(m \le X \le n) \approx P(m - 0.5 \le Y \le n + 0.5)$.
**Step:** $a = 10 - 0.5 = 9.5$ and $b = 13 + 0.5 = 13.5$.
**Step:** Check: four whole numbers ($10, 11, 12, 13$) and width $13.5 - 9.5 = 4$.

---

:: id=continuity-correction-07 kp=continuity-correction d=2 section=continuity-correction-sec2
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(0 < X < 5) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 0.5
**Input:** $b$:
**Answer:** 4.5

**Solution:**
**Step:** Remove the strict signs first. The whole numbers strictly between $0$ and $5$ are $1, 2, 3, 4$, so $P(0 < X < 5) = P(1 \le X \le 4)$.
**Step:** Extend each end by $0.5$: $a = 1 - 0.5 = 0.5$ and $b = 4 + 0.5 = 4.5$.
**Step:** Check: four whole numbers and width $4.5 - 0.5 = 4$. (Moving $0$ and $5$ by $0.5$ instead would give $-0.5$ and $5.5$, which wrongly includes the bars of $0$ and $5$.)

---

:: id=continuity-correction-08 kp=continuity-correction d=2 section=continuity-correction-sec2
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(-2 \le X \le 3) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -2.5
**Input:** $b$:
**Answer:** 3.5

**Solution:**
**Step:** The ends are included, so each boundary moves outward by $0.5$: $P(m \le X \le n) \approx P(m - 0.5 \le Y \le n + 0.5)$.
**Step:** $a = -2 - 0.5 = -2.5$ (further left, since we move *outward*) and $b = 3 + 0.5 = 3.5$.
**Step:** Check: six whole numbers ($-2, -1, 0, 1, 2, 3$) and width $3.5 - (-2.5) = 6$.

---

:: id=continuity-correction-09 kp=continuity-correction d=2 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X \ge 9) \approx P(Y \ge a)$. Find $a$.

**Input:** $a$:
**Answer:** 8.5

**Solution:**
**Step:** For $X \ge k$ the lowest value kept is $k$. Its bar starts $0.5$ to its left, so $P(X \ge k) \approx P(Y \ge k - 0.5)$.
**Step:** With $k = 9$: $a = 9 - 0.5 = 8.5$, so $P(X \ge 9) \approx P(Y \ge 8.5)$.
**Step:** Check: $8.5$ lies halfway between $8$ (not kept) and $9$ (kept), which is where the bar of $9$ begins.

---

:: id=continuity-correction-10 kp=continuity-correction d=2 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X \le 4) \approx P(Y \le a)$. Find $a$.

**Input:** $a$:
**Answer:** 4.5

**Solution:**
**Step:** For $X \le k$ the highest value kept is $k$. Its bar ends $0.5$ to its right, so $P(X \le k) \approx P(Y \le k + 0.5)$.
**Step:** With $k = 4$: $a = 4 + 0.5 = 4.5$, so $P(X \le 4) \approx P(Y \le 4.5)$.
**Step:** Check: $4.5$ lies halfway between $4$ (kept) and $5$ (not kept), which is where the bar of $4$ ends.

---

:: id=continuity-correction-11 kp=continuity-correction d=3 section=continuity-correction-sec2
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(6 < X < 11) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 6.5
**Input:** $b$:
**Answer:** 10.5

**Solution:**
**Step:** Strict signs first: the whole numbers strictly between $6$ and $11$ are $7, 8, 9, 10$, so $P(6 < X < 11) = P(7 \le X \le 10)$.
**Step:** Extend each end by $0.5$: $a = 7 - 0.5 = 6.5$ and $b = 10 + 0.5 = 10.5$.
**Step:** Check: four values and width $10.5 - 6.5 = 4$.
**Step:** Final answer: $P(6 < X < 11) \approx P(6.5 \le Y \le 10.5)$, so $a = 6.5$ and $b = 10.5$.

---

:: id=continuity-correction-12 kp=continuity-correction d=3 section=continuity-correction-sec2
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(4 < X \le 9) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 4.5
**Input:** $b$:
**Answer:** 9.5

**Solution:**
**Step:** Only the left sign is strict. $X > 4$ means $X \ge 5$, while $X \le 9$ is already fine, so $P(4 < X \le 9) = P(5 \le X \le 9)$.
**Step:** Extend each end by $0.5$: $a = 5 - 0.5 = 4.5$ and $b = 9 + 0.5 = 9.5$.
**Step:** Check: five whole numbers ($5$ to $9$) and width $9.5 - 4.5 = 5$.
**Step:** Final answer: $P(4 < X \le 9) \approx P(4.5 \le Y \le 9.5)$, so $a = 4.5$ and $b = 9.5$.

---

:: id=continuity-correction-13 kp=continuity-correction d=3 section=continuity-correction-sec2
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(-5 \le X < 0) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -5.5
**Input:** $b$:
**Answer:** -0.5

**Solution:**
**Step:** Only the right sign is strict. $X < 0$ means $X \le -1$, so $P(-5 \le X < 0) = P(-5 \le X \le -1)$.
**Step:** Extend each end by $0.5$: $a = -5 - 0.5 = -5.5$ and $b = -1 + 0.5 = -0.5$.
**Step:** Check: five whole numbers ($-5, -4, -3, -2, -1$) and width $-0.5 - (-5.5) = 5$.
**Step:** Final answer: $P(-5 \le X < 0) \approx P(-5.5 \le Y \le -0.5)$, so $a = -5.5$ and $b = -0.5$.

---

:: id=continuity-correction-14 kp=continuity-correction d=3 section=continuity-correction-sec2
? Of $50$ plants, $X$ is the number that flower, a whole number approximated by a continuous variable $Y$. Apply a continuity correction so that the probability that at least $20$ but fewer than $30$ plants flower satisfies $P(20 \le X < 30) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 19.5
**Input:** $b$:
**Answer:** 29.5

**Solution:**
**Step:** Remove the strict sign: $X < 30$ means $X \le 29$, so $P(20 \le X < 30) = P(20 \le X \le 29)$.
**Step:** Extend each end by $0.5$: $a = 20 - 0.5 = 19.5$ and $b = 29 + 0.5 = 29.5$.
**Step:** Check: ten whole numbers ($20$ to $29$) and width $29.5 - 19.5 = 10$.
**Step:** Final answer: $P(20 \le X < 30) \approx P(19.5 \le Y \le 29.5)$, so $a = 19.5$ and $b = 29.5$.

---

:: id=continuity-correction-15 kp=continuity-correction d=3 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X > 10) \approx P(Y \ge a)$. Find $a$.

**Input:** $a$:
**Answer:** 10.5

**Solution:**
**Step:** Remove the strict sign: the whole numbers above $10$ are $11, 12, \dots$, so $P(X > 10) = P(X \ge 11)$.
**Step:** The lowest value kept is $11$, and its bar starts at $11 - 0.5 = 10.5$. So $P(X \ge 11) \approx P(Y \ge 10.5)$ and $a = 10.5$.
**Step:** Check: $10.5$ lies between $10$ (not kept) and $11$ (kept). (A common slip is $10 - 0.5 = 9.5$: that skips the rewrite and would keep the bar of $10$.)
**Step:** Final answer: $P(X > 10) \approx P(Y \ge 10.5)$, so $a = 10.5$.

---

:: id=continuity-correction-16 kp=continuity-correction d=3 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X < 6) \approx P(Y \le a)$. Find $a$.

**Input:** $a$:
**Answer:** 5.5

**Solution:**
**Step:** Remove the strict sign: the whole numbers below $6$ are $\dots, 4, 5$, so $P(X < 6) = P(X \le 5)$.
**Step:** The highest value kept is $5$, and its bar ends at $5 + 0.5 = 5.5$. So $P(X \le 5) \approx P(Y \le 5.5)$ and $a = 5.5$.
**Step:** Check: $5.5$ lies between $5$ (kept) and $6$ (not kept).
**Step:** Final answer: $P(X < 6) \approx P(Y \le 5.5)$, so $a = 5.5$.

---

:: id=continuity-correction-17 kp=continuity-correction d=3 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X \ge -3) \approx P(Y \ge a)$. Find $a$.

**Input:** $a$:
**Answer:** -3.5

**Solution:**
**Step:** For $X \ge k$ the boundary is $k - 0.5$, because the lowest value kept, $k$, has its bar starting half a unit to the left.
**Step:** With $k = -3$: $a = -3 - 0.5 = -3.5$.
**Step:** Check: $-3.5$ is below $-3$, so the bar of $-3$ is kept. The value $-4$ is not kept and lies below $-3.5$.
**Step:** Final answer: $P(X \ge -3) \approx P(Y \ge -3.5)$, so $a = -3.5$.

---

:: id=continuity-correction-18 kp=continuity-correction d=3 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X < -2) \approx P(Y \le a)$. Find $a$.

**Input:** $a$:
**Answer:** -2.5

**Solution:**
**Step:** Remove the strict sign: the whole numbers below $-2$ are $\dots, -4, -3$, so $P(X < -2) = P(X \le -3)$.
**Step:** The highest value kept is $-3$, and its bar ends at $-3 + 0.5 = -2.5$. So $P(X \le -3) \approx P(Y \le -2.5)$ and $a = -2.5$.
**Step:** Check: $-2.5$ lies between $-3$ (kept) and $-2$ (not kept).
**Step:** Final answer: $P(X < -2) \approx P(Y \le -2.5)$, so $a = -2.5$.

---

:: id=continuity-correction-19 kp=continuity-correction d=3 section=continuity-correction-sec3
? The number of visitors who buy a ticket is $X$, a whole number approximated by a continuous variable $Y$. Apply a continuity correction so that the probability that more than $40$ visitors buy a ticket satisfies $P(X > 40) \approx P(Y \ge a)$. Find $a$.

**Input:** $a$:
**Answer:** 40.5

**Solution:**
**Step:** "More than $40$" is a strict sign: $X > 40$ means $X \ge 41$.
**Step:** The lowest value kept is $41$, and its bar starts at $41 - 0.5 = 40.5$. So $P(X > 40) \approx P(Y \ge 40.5)$ and $a = 40.5$.
**Step:** Check: $40.5$ lies between $40$ (not kept) and $41$ (kept).
**Step:** Final answer: $P(X > 40) \approx P(Y \ge 40.5)$, so $a = 40.5$.

---

:: id=continuity-correction-20 kp=continuity-correction d=4 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X \ge 7) = 1 - P(X \le 6) \approx 1 - P(Y \le a)$. Find $a$.

**Input:** $a$:
**Answer:** 6.5

**Solution:**
**Step:** The complement of $X \ge 7$ is $X \le 6$, and the approximation is applied to this piece: for $X \le k$ the boundary is $k + 0.5$.
**Step:** With $k = 6$: $a = 6 + 0.5 = 6.5$, so $P(X \ge 7) \approx 1 - P(Y \le 6.5)$.
**Step:** Check against the direct route: $P(X \ge 7) \approx P(Y \ge 6.5)$, which is the same as $1 - P(Y \le 6.5)$ for a continuous $Y$.
**Step:** Final answer: $P(X \ge 7) \approx 1 - P(Y \le 6.5)$, so $a = 6.5$.

---

:: id=continuity-correction-21 kp=continuity-correction d=4 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X > 12) = 1 - P(X \le 12) \approx 1 - P(Y \le a)$. Find $a$.

**Input:** $a$:
**Answer:** 12.5

**Solution:**
**Step:** The complement of $X > 12$ is $X \le 12$. For $X \le k$ the boundary is $k + 0.5$, because the bar of $k$ ends half a unit to its right.
**Step:** With $k = 12$: $a = 12 + 0.5 = 12.5$.
**Step:** Check directly: $X > 12$ means $X \ge 13$, so $P(X > 12) \approx P(Y \ge 12.5)$, and $P(Y \ge 12.5) = 1 - P(Y \le 12.5)$. Both routes agree.
**Step:** Final answer: $P(X > 12) \approx 1 - P(Y \le 12.5)$, so $a = 12.5$.

---

:: id=continuity-correction-22 kp=continuity-correction d=4 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X \le 3 \text{ or } X \ge 11) \approx P(Y \le a) + P(Y \ge b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 3.5
**Input:** $b$:
**Answer:** 10.5

**Solution:**
**Step:** The two events cannot happen together, so the probabilities add, and each piece gets its own correction.
**Step:** Lower tail: $X \le 3$ keeps the bar of $3$, so the boundary is $3 + 0.5 = 3.5$ and $a = 3.5$.
**Step:** Upper tail: $X \ge 11$ keeps the bar of $11$, so the boundary is $11 - 0.5 = 10.5$ and $b = 10.5$.
**Step:** Check: the values left out in the middle, $4$ to $10$, are exactly those between $3.5$ and $10.5$ (seven values and width $7$).

---

:: id=continuity-correction-23 kp=continuity-correction d=5 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X < 5 \text{ or } X > 14) \approx P(Y \le a) + P(Y \ge b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 4.5
**Input:** $b$:
**Answer:** 14.5

**Solution:**
**Step:** Both signs are strict, so rewrite each piece on whole numbers first. $X < 5$ means $X \le 4$, and $X > 14$ means $X \ge 15$.
**Step:** Lower tail: the bar of $4$ ends at $4 + 0.5 = 4.5$, so $a = 4.5$.
**Step:** Upper tail: the bar of $15$ starts at $15 - 0.5 = 14.5$, so $b = 14.5$.
**Step:** Check: the values left out are $5, \dots, 14$ (ten values), and $14.5 - 4.5 = 10$.
**Step:** Final answer: $P(X < 5 \text{ or } X > 14) \approx P(Y \le 4.5) + P(Y \ge 14.5)$, so $a = 4.5$ and $b = 14.5$.

---

:: id=continuity-correction-24 kp=continuity-correction d=5 section=continuity-correction-sec1
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X \ne 9) = 1 - P(X = 9) \approx 1 - P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 8.5
**Input:** $b$:
**Answer:** 9.5

**Solution:**
**Step:** "Not equal to $9$" is everything except the single value $9$, so it is the complement of $X = 9$.
**Step:** Only the single value $9$ needs a correction: $P(X = 9) \approx P(9 - 0.5 \le Y \le 9 + 0.5) = P(8.5 \le Y \le 9.5)$.
**Step:** So $a = 8.5$ and $b = 9.5$. Check: the removed interval has width $1$, the width of one bar.
**Step:** The remaining probability is spread over everything outside $[8.5, 9.5]$: the lower values $\dots, 7, 8$ and the upper values $10, 11, \dots$ Subtracting the middle bar from $1$ leaves exactly those.
**Step:** Final answer: $P(X \ne 9) \approx 1 - P(8.5 \le Y \le 9.5)$.

---

:: id=continuity-correction-25 kp=continuity-correction d=4 section=continuity-correction-sec3
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Which of these continuity corrections are correct?

I. $P(X \le 5) \approx P(Y \le 5.5)$
II. $P(X < 5) \approx P(Y \le 4.5)$
III. $P(X \ge 5) \approx P(Y \ge 5.5)$

1. I only
2. III only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The rule is that each end value keeps its whole bar, so the boundary sits $0.5$ beyond the last value kept. Strict signs are rewritten on whole numbers first.
**Step:** I: $X \le 5$ keeps the bar of $5$, which ends at $5.5$. Correct.
**Step:** II: $X < 5$ means $X \le 4$, and the bar of $4$ ends at $4.5$. Correct.
**Step:** III: $X \ge 5$ keeps the bar of $5$, which *starts* at $4.5$, not $5.5$. The statement would drop the bar of $5$, so it is wrong. The right form is $P(Y \ge 4.5)$.
**Step:** So only I and II are correct: answer 3.

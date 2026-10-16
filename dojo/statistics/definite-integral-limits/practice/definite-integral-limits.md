:: id=definite-integral-limits-01 kp=definite-integral-limits d=1 section=definite-integral-limits-sec1
? Evaluate $\displaystyle\int_4^4 e^{x^2}\,dx$.

**Answer:** 0

**Solution:**
**Step:** The rule for an interval of width zero is $\int_a^a f(x)\,dx = 0$ for any function $f$. The area under a curve between a point and itself is a sliver of width zero, and it has no area.
**Step:** Read the limits first. The lower limit is $4$ and the upper limit is $4$, so the two limits are the same and the rule applies.
**Step:** The integral is $0$. We never need an antiderivative of $e^{x^2}$ (it does not even have an elementary one), because with an antiderivative $F$ the answer would be $F(4) - F(4) = 0$ regardless.

---

:: id=definite-integral-limits-02 kp=definite-integral-limits d=1 section=definite-integral-limits-sec1
? Evaluate $\displaystyle\int_9^9 \sqrt{x^3 + \ln x}\,dx$.

**Answer:** 0

**Solution:**
**Step:** Recall the rule: $\int_a^a f(x)\,dx = 0$. If the lower and upper limits are equal, the interval has width zero, and the integral is $0$ for every integrand.
**Step:** Here both limits are $9$, so the rule applies. The integrand $\sqrt{x^3 + \ln x}$ looks complicated, but it is not used.
**Step:** The answer is $0$. A complicated integrand paired with equal limits is a cue to check the limits first, before trying any technique.

---

:: id=definite-integral-limits-03 kp=definite-integral-limits d=2 section=definite-integral-limits-sec1
? Given that $\displaystyle\int_1^5 g(x)\,dx = 12$, evaluate $\displaystyle\int_5^5 g(x)\,dx$.

**Answer:** 0

**Solution:**
**Step:** The rule for equal limits says $\int_a^a g(x)\,dx = 0$. It depends only on the limits, not on the integrand or on any other integral of $g$ that we happen to know.
**Step:** The question asks about $\int_5^5$, whose limits are both $5$. So the integral is $0$.
**Step:** The given value $12$ belongs to the interval from $1$ to $5$, a different interval with real width, so it plays no part. A given fact that is not needed is a common feature of these questions, and part of the skill is seeing that.

---

:: id=definite-integral-limits-04 kp=definite-integral-limits d=3 section=definite-integral-limits-sec1
? Evaluate $\displaystyle\int_{\sqrt{81}}^{3^2} \ln\!\left(x^3 + e^x\right)dx$.

**Answer:** 0

**Solution:**
**Step:** The rule is $\int_a^a f(x)\,dx = 0$, and it applies when the two limits are the same **number**, even if they are written differently.
**Step:** Simplify each limit. The lower limit is $\sqrt{81} = 9$ and the upper limit is $3^2 = 9$. Both are $9$, so the integral is over an interval of width zero.
**Step:** Therefore the integral equals $0$, whatever the integrand is.
**Step:** Check: if you had only compared the limits as written, $\sqrt{81}$ and $3^2$ look different, and you might think the integral needs real work. Always simplify the limits before deciding.

---

:: id=definite-integral-limits-05 kp=definite-integral-limits d=3 section=definite-integral-limits-sec1
? Evaluate $\displaystyle\int_5^5 (x^2 + 3)^{10}\,dx + \int_0^3 4x\,dx$.

**Answer:** 18

**Solution:**
**Step:** There are two integrals added together, and each is handled by its own rule. For the first, equal limits give $\int_a^a f(x)\,dx = 0$. For the second, we use the power rule and top minus bottom.
**Step:** The first integral has limits $5$ and $5$, so it is $0$. Expanding $(x^2+3)^{10}$ would be a huge amount of work for nothing.
**Step:** The second integral is a constant times a power: $\int_0^3 4x\,dx = 4\cdot\dfrac{x^2}{2}\Big|_0^3 = 2x^2\Big|_0^3 = 18 - 0 = 18$.
**Step:** Add the two values: $0 + 18 = 18$. A check: the second integral is the area of a triangle with base $3$ and height $12$, which is $\dfrac12\cdot 3\cdot 12 = 18$.

---

:: id=definite-integral-limits-06 kp=definite-integral-limits d=1 section=definite-integral-limits-sec2
? Given that $\displaystyle\int_8^3 f(x)\,dx = 5$, find $\displaystyle\int_3^8 f(x)\,dx$.

**Answer:** -5

**Solution:**
**Step:** Swapping the limits of integration changes the sign of the integral: $\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$. With an antiderivative $F$, one side is $F(b) - F(a)$ and the other is $F(a) - F(b)$.
**Step:** The given integral goes from $8$ down to $3$, and the question asks for the one from $3$ up to $8$. These are the same integral with the limits swapped.
**Step:** So $\int_3^8 f(x)\,dx = -\int_8^3 f(x)\,dx = -5$.

---

:: id=definite-integral-limits-07 kp=definite-integral-limits d=1 section=definite-integral-limits-sec2
? Given that $\displaystyle\int_2^7 f(x)\,dx = -4$, find $\displaystyle\int_7^2 3f(x)\,dx$.

**Answer:** 12

**Solution:**
**Step:** Two rules are needed: swapping the limits changes the sign, $\int_b^a f\,dx = -\int_a^b f\,dx$, and constants come out of the integral, $\int k f\,dx = k\int f\,dx$.
**Step:** First flip the given fact to match the question's direction: $\int_7^2 f(x)\,dx = -(-4) = 4$.
**Step:** Pull out the $3$: $\int_7^2 3f(x)\,dx = 3\cdot 4 = 12$.

---

:: id=definite-integral-limits-08 kp=definite-integral-limits d=2 section=definite-integral-limits-sec2
? Given that $\displaystyle\int_6^1 f(x)\,dx = 10$, find $\displaystyle\int_1^6 \big(f(x) + 3\big)\,dx$.

**Answer:** 5

**Solution:**
**Step:** Swapping the limits changes the sign: $\int_1^6 f(x)\,dx = -\int_6^1 f(x)\,dx = -10$. The sum rule then splits the target into $\int_1^6 f(x)\,dx + \int_1^6 3\,dx$, with the same limits on both pieces.
**Step:** The first piece is $-10$. For the second, a constant integrates to constant times $x$: $\int_1^6 3\,dx = 3x\Big|_1^6 = 18 - 3 = 15$.
**Step:** Add the two pieces: $-10 + 15 = 5$. The constant $3$ over a width of $5$ adds $15$, and the reversed $f$ part takes away $10$.

---

:: id=definite-integral-limits-09 kp=definite-integral-limits d=2 section=definite-integral-limits-sec2
? Given that $\displaystyle\int_{10}^4 f(x)\,dx = -9$, find $\displaystyle\int_4^{10} \big(2f(x) - 1\big)\,dx$.

**Answer:** 12

**Solution:**
**Step:** The rules we need: swapping limits changes the sign, and the sum or difference of integrands splits into separate integrals with constants pulled out.
**Step:** Flip the given fact. The question's limits run from $4$ up to $10$, so $\int_4^{10} f(x)\,dx = -(-9) = 9$.
**Step:** Split the target: $\int_4^{10} \big(2f(x) - 1\big)\,dx = 2\int_4^{10} f(x)\,dx - \int_4^{10} 1\,dx = 2\cdot 9 - x\Big|_4^{10}$.
**Step:** The last integral is $10 - 4 = 6$, so the answer is $18 - 6 = 12$.

---

:: id=definite-integral-limits-10 kp=definite-integral-limits d=3 section=definite-integral-limits-sec2
? Given that $\displaystyle\int_{-1}^5 f(x)\,dx = 7$, find $\displaystyle\int_5^{-1} \big(3f(x) + x\big)\,dx$.

**Answer:** -33

**Solution:**
**Step:** Recall: swapping the limits changes the sign, and an integral of a sum splits into the sum of the integrals over the same limits. The question's limits run from $5$ down to $-1$, so every piece must be taken in that direction.
**Step:** Flip the given fact: $\int_5^{-1} f(x)\,dx = -7$. Then the term $3f(x)$ contributes $3\cdot(-7) = -21$.
**Step:** For the term $x$, an antiderivative is $\dfrac{x^2}{2}$, and top minus bottom with the top limit $-1$ is
$$\frac{x^2}{2}\Bigg|_5^{-1} = \frac{(-1)^2}{2} - \frac{5^2}{2} = \frac12 - \frac{25}{2} = -12.$$
**Step:** Add the two pieces: $-21 + (-12) = -33$.
**Step:** Sanity check: the given integral from $-1$ to $5$ is positive, so running the same interval backwards must give a negative number, and $-21$ is the negative of $3\cdot 7$. The same reversal makes the $x$ term negative as well.

---

:: id=definite-integral-limits-11 kp=definite-integral-limits d=4 section=definite-integral-limits-sec2
? Given that $\displaystyle\int_1^5 f(x)\,dx = 8$, find $\displaystyle\int_5^1 \big(2f(x) - 3x^2\big)\,dx$.

**Answer:** 108

**Solution:**
**Step:** Recall the rules: swapping limits changes the sign, a difference splits into two integrals over the same limits, and constants come out. The target runs from $5$ down to $1$, so we work in that direction.
**Step:** The given fact is the reverse of what we need: $\int_5^1 f(x)\,dx = -8$. So the first term gives $2\cdot(-8) = -16$.
**Step:** For the second term, $\int 3x^2\,dx = x^3$, so
$$\int_5^1 3x^2\,dx = x^3\Big|_5^1 = 1 - 125 = -124.$$
**Step:** The target is the first piece minus the second: $-16 - (-124) = -16 + 124 = 108$. Take care with the double negative: we subtract a negative number.
**Step:** Check by flipping everything: the integral from $1$ to $5$ of $2f - 3x^2$ is $16 - 124 = -108$, and swapping the limits gives $+108$, which agrees.

---

:: id=definite-integral-limits-12 kp=definite-integral-limits d=1 section=definite-integral-limits-sec3
? Given that $\displaystyle\int_0^3 f(x)\,dx = 5$ and $\displaystyle\int_3^8 f(x)\,dx = 2$, find $\displaystyle\int_0^8 f(x)\,dx$.

**Answer:** 7

**Solution:**
**Step:** The adjacent intervals rule says $\int_a^c f\,dx + \int_c^b f\,dx = \int_a^b f\,dx$: the area from $a$ to $b$ is the area from $a$ to $c$ plus the area from $c$ to $b$.
**Step:** The first integral ends at $3$ and the second starts at $3$, so $c = 3$. They are adjacent, and together they cover $0$ to $8$.
**Step:** Add: $\int_0^8 f(x)\,dx = 5 + 2 = 7$.

---

:: id=definite-integral-limits-13 kp=definite-integral-limits d=2 section=definite-integral-limits-sec3
? Given that $\displaystyle\int_1^4 f(x)\,dx = -3$ and $\displaystyle\int_4^9 f(x)\,dx = 8$, find $\displaystyle\int_1^9 \big(2f(x) + 1\big)\,dx$.

**Answer:** 18

**Solution:**
**Step:** The adjacent intervals rule: $\int_a^c f\,dx + \int_c^b f\,dx = \int_a^b f\,dx$. Here the intervals $1\to 4$ and $4 \to 9$ meet at $4$, so $\int_1^9 f(x)\,dx = -3 + 8 = 5$.
**Step:** Now split the target using the sum and constant rules: $\int_1^9 \big(2f(x) + 1\big)\,dx = 2\int_1^9 f(x)\,dx + \int_1^9 1\,dx$.
**Step:** The first part is $2\cdot 5 = 10$. The second is $x\Big|_1^9 = 9 - 1 = 8$.
**Step:** Add the two parts: $10 + 8 = 18$, which is the value of the integral over the whole interval $1 \to 9$.

---

:: id=definite-integral-limits-14 kp=definite-integral-limits d=2 section=definite-integral-limits-sec3
? Given that $\displaystyle\int_{-2}^3 f(x)\,dx = 6$ and $\displaystyle\int_3^5 f(x)\,dx = -1$, find $\displaystyle\int_{-2}^5 \big(4 - 3f(x)\big)\,dx$.

**Answer:** 13

**Solution:**
**Step:** First combine the two given integrals with the adjacent intervals rule. They meet at $3$ and cover $-2$ to $5$: $\int_{-2}^5 f(x)\,dx = 6 + (-1) = 5$.
**Step:** Split the target: $\int_{-2}^5 \big(4 - 3f(x)\big)\,dx = \int_{-2}^5 4\,dx - 3\int_{-2}^5 f(x)\,dx$.
**Step:** The constant piece is $4x\Big|_{-2}^5 = 20 - (-8) = 28$, since the interval is $7$ units wide. The other piece is $3\cdot 5 = 15$.
**Step:** Subtract: $28 - 15 = 13$.

---

:: id=definite-integral-limits-15 kp=definite-integral-limits d=3 section=definite-integral-limits-sec3
? Given that $\displaystyle\int_0^2 f(x)\,dx = 3$ and $\displaystyle\int_2^6 f(x)\,dx = -7$, find $\displaystyle\int_0^6 \big(f(x) - x\big)\,dx$.

**Answer:** -22

**Solution:**
**Step:** The two given intervals, $0 \to 2$ and $2 \to 6$, are adjacent, so the adjacent intervals rule gives $\int_0^6 f(x)\,dx = 3 + (-7) = -4$.
**Step:** The difference rule splits the target into $\int_0^6 f(x)\,dx - \int_0^6 x\,dx$, with the same limits on both.
**Step:** For the second integral, an antiderivative of $x$ is $\dfrac{x^2}{2}$, so $\int_0^6 x\,dx = \dfrac{36}{2} - 0 = 18$.
**Step:** Subtract: $-4 - 18 = -22$.
**Step:** The sign makes sense: $f$ contributes a small negative amount and we also subtract the positive area $18$ under $y = x$.

---

:: id=definite-integral-limits-16 kp=definite-integral-limits d=3 section=definite-integral-limits-sec3
? Given that $\displaystyle\int_1^9 f(x)\,dx = 10$ and $\displaystyle\int_1^4 f(x)\,dx = 3$, find $\displaystyle\int_4^9 \big(3f(x) - 2\big)\,dx$.

**Answer:** 11

**Solution:**
**Step:** The adjacent intervals rule says $\int_1^4 f\,dx + \int_4^9 f\,dx = \int_1^9 f\,dx$. Here the whole and one part are known, and the other part is missing, so we solve for it.
**Step:** Substitute the known values: $3 + \int_4^9 f(x)\,dx = 10$, so $\int_4^9 f(x)\,dx = 7$.
**Step:** Split the target: $\int_4^9 \big(3f(x) - 2\big)\,dx = 3\int_4^9 f(x)\,dx - \int_4^9 2\,dx = 3\cdot 7 - 2x\Big|_4^9$.
**Step:** The last piece is $18 - 8 = 10$. The answer is $21 - 10 = 11$.

---

:: id=definite-integral-limits-17 kp=definite-integral-limits d=4 section=definite-integral-limits-sec3
? Given that $\displaystyle\int_2^7 f(x)\,dx = 9$ and $\displaystyle\int_2^5 f(x)\,dx = -4$, find $\displaystyle\int_7^5 \big(2f(x) + 1\big)\,dx$.

**Answer:** -28

**Solution:**
**Step:** The rules in play: adjacent intervals $\int_a^c f + \int_c^b f = \int_a^b f$, swapping limits changes the sign, and the sum and constant rules. The target runs backwards, from $7$ down to $5$.
**Step:** Find the standard-direction piece first. The intervals $2 \to 5$ and $5 \to 7$ are adjacent and together make $2 \to 7$, so $-4 + \int_5^7 f(x)\,dx = 9$, which gives $\int_5^7 f(x)\,dx = 13$.
**Step:** Swap the limits to match the target: $\int_7^5 f(x)\,dx = -13$.
**Step:** Split the target: $\int_7^5 \big(2f(x) + 1\big)\,dx = 2(-13) + \int_7^5 1\,dx = -26 + x\Big|_7^5 = -26 + (5 - 7) = -28$.
**Step:** Check the direction of every piece: the integral of the constant $1$ from $7$ down to $5$ is $-2$, the negative of the width, so both terms are negative and $-28$ is consistent.

---

:: id=definite-integral-limits-18 kp=definite-integral-limits d=3 section=definite-integral-limits-sec4
? Given that $\displaystyle\int_1^6 f(x)\,dx = 5$ and $\displaystyle\int_6^9 f(x)\,dx = -2$, which of the following statements are true?

I. $\displaystyle\int_6^1 f(x)\,dx = 5$.

II. $\displaystyle\int_1^1 f(x)\,dx = 0$.

III. $\displaystyle\int_1^6 f(x)\,dx + \int_6^9 f(x)\,dx = \int_1^9 f(x)\,dx$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Statement I. Swapping the limits changes the sign, so $\int_6^1 f(x)\,dx = -\int_1^6 f(x)\,dx = -5$, not $5$. Statement I is **false**.
**Step:** Statement II. The limits are both $1$, so the interval has width zero and the integral is $0$ for every $f$. Statement II is **true**.
**Step:** Statement III. The intervals $1\to 6$ and $6 \to 9$ share the point $6$, so the adjacent intervals rule says they add up to the integral over $1 \to 9$. Statement III is **true**.
**Step:** Statements II and III are true and I is false, so the answer is "II and III only". The tempting mistake is statement I, which forgets that reversing the limits flips the sign.

---

:: id=definite-integral-limits-19 kp=definite-integral-limits d=2 section=definite-integral-limits-sec4
? Suppose $\displaystyle\int_5^2 3f(x)\,dx = -9$ and $\displaystyle\int_0^2 f(x)\,dx = 4$. Find $\displaystyle\int_0^5 f(x)\,dx$.

**Answer:** 7

**Solution:**
**Step:** The rules: constants come out of an integral, swapping the limits changes the sign, and adjacent intervals add. The first fact is written backwards, so we put it in standard form first.
**Step:** Pull out the $3$: $\int_5^2 f(x)\,dx = -3$. Swap the limits: $\int_2^5 f(x)\,dx = 3$.
**Step:** The intervals $0 \to 2$ and $2 \to 5$ meet at $2$, so $\int_0^5 f(x)\,dx = 4 + 3 = 7$.

---

:: id=definite-integral-limits-20 kp=definite-integral-limits d=2 section=definite-integral-limits-sec4
? Suppose $\displaystyle\int_2^9 f(x)\,dx = 14$ and $\displaystyle\int_{12}^9 4f(x)\,dx = 8$. Find $\displaystyle\int_2^{12} f(x)\,dx$.

**Answer:** 12

**Solution:**
**Step:** The second fact runs backwards and has a constant in it. Pull out the $4$: $\int_{12}^9 f(x)\,dx = 2$. Swapping the limits changes the sign, so $\int_9^{12} f(x)\,dx = -2$.
**Step:** The intervals $2 \to 9$ and $9 \to 12$ meet at $9$, so the adjacent intervals rule gives $\int_2^{12} f(x)\,dx = 14 + (-2)$.
**Step:** The answer is $12$. Check: the second piece is negative, so the long interval has a smaller total than the first part alone, and $12 < 14$.

---

:: id=definite-integral-limits-21 kp=definite-integral-limits d=3 section=definite-integral-limits-sec4
? Suppose $\displaystyle\int_3^1 5f(x)\,dx = 20$ and $\displaystyle\int_{-2}^1 f(x)\,dx = -6$. Find $\displaystyle\int_{-2}^3 f(x)\,dx$.

**Answer:** -10

**Solution:**
**Step:** The rules to use are the constant multiple rule, swapping the limits, and adjacent intervals. We want the integral from $-2$ to $3$, so we need the pieces $-2 \to 1$ and $1 \to 3$.
**Step:** The first fact is written backwards and with a constant. Pull out the $5$: $\int_3^1 f(x)\,dx = 4$. Swap the limits: $\int_1^3 f(x)\,dx = -4$.
**Step:** The second fact is already in standard form: $\int_{-2}^1 f(x)\,dx = -6$. The intervals $-2 \to 1$ and $1 \to 3$ meet at $1$.
**Step:** Add: $\int_{-2}^3 f(x)\,dx = -6 + (-4) = -10$.
**Step:** Check: both pieces are negative, so the total must be more negative than either, and $-10$ is.

---

:: id=definite-integral-limits-22 kp=definite-integral-limits d=3 section=definite-integral-limits-sec4
? Suppose $\displaystyle\int_8^2 2f(x)\,dx = 9$ and $\displaystyle\int_8^{11} f(x)\,dx = 1$. Find $\displaystyle\int_2^{11} f(x)\,dx$.

**Answer:** -\frac{7}{2}

**Solution:**
**Step:** The rules: constants come out, swapping the limits flips the sign, and adjacent intervals add. The target interval $2 \to 11$ should be cut at $8$, into $2 \to 8$ and $8 \to 11$.
**Step:** The piece $8 \to 11$ is given: $\int_8^{11} f(x)\,dx = 1$.
**Step:** For the piece $2 \to 8$, pull out the $2$ from the first fact: $\int_8^2 f(x)\,dx = \dfrac92$. Swapping the limits gives $\int_2^8 f(x)\,dx = -\dfrac92$.
**Step:** Add the two pieces: $-\dfrac92 + 1 = -\dfrac92 + \dfrac22 = -\dfrac72$.
**Step:** Check: the answer is a fraction because $9$ is not divisible by $2$, and that is expected here, since dividing out the constant $2$ gives a half.

---

:: id=definite-integral-limits-23 kp=definite-integral-limits d=4 section=definite-integral-limits-sec4
? Suppose $\displaystyle\int_6^2 f(x)\,dx = 10$ and $\displaystyle\int_6^9 2f(x)\,dx = 14$. Find $\displaystyle\int_2^9 \big(f(x) + 1\big)\,dx$.

**Answer:** 4

**Solution:**
**Step:** The plan: put each fact in standard form (smaller limit at the bottom, constants outside), join the pieces with the adjacent intervals rule, and finally handle the $+1$ with the sum rule. The target covers $2 \to 9$, which is cut at $6$.
**Step:** The first fact runs backwards. Swapping the limits gives $\int_2^6 f(x)\,dx = -10$.
**Step:** In the second fact pull out the $2$: $\int_6^9 f(x)\,dx = 7$.
**Step:** Join the pieces at $6$: $\int_2^9 f(x)\,dx = -10 + 7 = -3$.
**Step:** Split the target: $\int_2^9 \big(f(x) + 1\big)\,dx = -3 + \int_2^9 1\,dx = -3 + x\Big|_2^9 = -3 + 7 = 4$.
**Step:** Check: the width of $2 \to 9$ is $7$, so the constant $1$ adds $7$, and the total is $7 - 3 = 4$.

---

:: id=definite-integral-limits-24 kp=definite-integral-limits d=4 section=definite-integral-limits-sec4
? Suppose $\displaystyle\int_0^4 f(x)\,dx = 5$ and $\displaystyle\int_2^4 f(x)\,dx = -3$. Find $\displaystyle\int_0^2 \big(f(x) + 6x\big)\,dx$.

**Answer:** 20

**Solution:**
**Step:** The target interval is $0 \to 2$, which is a part of the whole $0 \to 4$. By the adjacent intervals rule, $\int_0^2 f\,dx + \int_2^4 f\,dx = \int_0^4 f\,dx$, so the missing part is the whole minus the known part.
**Step:** Substitute: $\int_0^2 f(x)\,dx + (-3) = 5$, so $\int_0^2 f(x)\,dx = 8$.
**Step:** Split the target by the sum rule: $\int_0^2 \big(f(x) + 6x\big)\,dx = \int_0^2 f(x)\,dx + \int_0^2 6x\,dx$.
**Step:** For the second piece, $\int 6x\,dx = 3x^2$, so $3x^2\Big|_0^2 = 12 - 0 = 12$.
**Step:** Add the two pieces: $8 + 12 = 20$, the value over $0 \to 2$.

---

:: id=definite-integral-limits-25 kp=definite-integral-limits d=5 section=definite-integral-limits-sec4
? Suppose $\displaystyle\int_7^3 4f(x)\,dx = 20$ and $\displaystyle\int_{-2}^3 f(x)\,dx = 6$. Find $\displaystyle\int_7^{-2} \big(3f(x) - 2x\big)\,dx$.

**Answer:** 42

**Solution:**
**Step:** The rules: constants come out, swapping limits flips the sign, adjacent intervals add, and the integral of a difference splits into two integrals over the same limits. The target runs backwards, from $7$ down to $-2$. We will find $\int_{-2}^7 f$ in standard form first and flip it at the end.
**Step:** Fix the first fact. Pull out the $4$: $\int_7^3 f(x)\,dx = 5$. Swap the limits: $\int_3^7 f(x)\,dx = -5$.
**Step:** Join the pieces. The intervals $-2 \to 3$ and $3 \to 7$ meet at $3$, so $\int_{-2}^7 f(x)\,dx = 6 + (-5) = 1$.
**Step:** Flip to the target's direction: $\int_7^{-2} f(x)\,dx = -1$, so the term $3f(x)$ contributes $3\cdot(-1) = -3$.
**Step:** For the term $2x$, an antiderivative is $x^2$, so with the top limit $-2$ and the bottom limit $7$:
$$\int_7^{-2} 2x\,dx = x^2\Big|_7^{-2} = (-2)^2 - 7^2 = 4 - 49 = -45.$$
**Step:** The target is the first contribution minus this piece: $-3 - (-45) = 42$.
**Step:** Check the signs: we subtract a negative number, so the total is positive. A direct check from the standard direction gives $\int_{-2}^7 (3f - 2x)\,dx = 3 - 45 = -42$, and swapping the limits gives $+42$.

---
topic: definite-integral-limits
title: Definite integrals and their limits of integration
order: 227
kps:
  - key: definite-integral-limits
    title: "Rules for the limits of a definite integral: equal limits give zero, swapping the limits flips the sign, adjacent intervals add"
    prerequisites: [definite-integral-rules/definite-integral-rules]
---

# Lesson: full
:: id=definite-integral-limits-lesson minutes=16 title="Definite integrals and their limits of integration"

## When both limits are the same
:: role=tutorial kp=definite-integral-limits

You already know that a definite integral is computed as "top minus bottom": if $F$ is an antiderivative of $f$, then

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

Three facts about the **limits** $a$ and $b$ let you handle many integrals without finding any antiderivative at all. The first one is about an interval that has no width. If the lower and upper limits are the same number,

$$\int_a^a f(x)\,dx = 0.$$

The reason is that $F(a) - F(a) = 0$, whatever $F$ is. In terms of area, the region under the curve from $x = a$ to $x = a$ is a sliver of width zero, and a sliver of width zero has no area.

The useful part is what this lets you skip. The integrand can be as awful as you like, even one with no elementary antiderivative, and the answer is still $0$. For example,

$$\int_3^3 e^{x^2}\,dx = 0.$$

---

## Example: an interval of width zero
:: role=example kp=definite-integral-limits id=definite-integral-limits-sec1

Evaluate $\displaystyle\int_5^5 \dfrac{\ln x}{x^2 + 1}\,dx$.

**Step 1: recall the rule.** For any function $f$ and any number $a$, $\int_a^a f(x)\,dx = 0$, because the interval from $a$ to $a$ has width zero.

**Step 2: look at the limits first.** Before trying any method on the integrand, read the limits. Here the lower limit is $5$ and the upper limit is $5$. They are equal, so the rule applies.

**Step 3: write the answer.** The integrand $\dfrac{\ln x}{x^2+1}$ plays no part, so

$$\int_5^5 \frac{\ln x}{x^2 + 1}\,dx = 0.$$

**Step 4: why we did not need an antiderivative.** If we had found one, $F$, the answer would be $F(5) - F(5)$, which is $0$ for every $F$. Skipping the work is safe here, and it also saves us from a hard integral.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-1a
? Evaluate $\displaystyle\int_7^7 \sqrt{x^3 + 1}\,dx$.

**Answer:** 0

**Solution:**
**Step:** The rule is $\int_a^a f(x)\,dx = 0$ for any $f$: an interval of width zero has no area. The limits are $7$ and $7$, so they match, and the integrand $\sqrt{x^3+1}$ does not matter.
**Step:** So the integral equals $0$. No antiderivative is needed, and trying to find one would be a waste, because the answer is $F(7) - F(7) = 0$ anyway.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-1b
? Evaluate $\displaystyle\int_{\ln 5}^{\ln 5} x\,e^{x}\,dx$.

**Answer:** 0

**Solution:**
**Step:** The rule $\int_a^a f(x)\,dx = 0$ needs only that the two limits are the same number. Here both limits are $\ln 5$, even though $\ln 5$ is not a pretty value.
**Step:** The two limits are equal, so the integral is $0$. An odd-looking limit is still one number, and the integral over a single point has width zero and no area.

---

## Swapping the limits
:: role=tutorial kp=definite-integral-limits

The second fact says what happens when the limits are written in the "wrong" order, with the larger one at the bottom. Swapping the two limits changes the sign of the integral:

$$\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx.$$

The reason is again top minus bottom. With an antiderivative $F$, the left side is $F(b) - F(a)$, and the right side's integral is $F(a) - F(b)$, which is exactly the negative.

So if you know one direction, you know the other for free. For example, if $\displaystyle\int_1^4 f(x)\,dx = 7$, then $\displaystyle\int_4^1 f(x)\,dx = -7$.

Everything else you know still holds when the limits are swapped. You can split a sum or pull out a constant on $\int_b^a$ exactly as before. Just remember that a constant integrand also flips: $\displaystyle\int_8^2 1\,dx = 2 - 8 = -6$.

---

## Example: a given integral with swapped limits
:: role=example kp=definite-integral-limits id=definite-integral-limits-sec2

Given that $\displaystyle\int_2^8 f(x)\,dx = -12$, find $\displaystyle\int_8^2 \left(\dfrac14 f(x) + 3\right)dx$.

**Step 1: recall the rules.** Swapping the limits changes the sign: $\int_b^a f\,dx = -\int_a^b f\,dx$. Together with the rules from the last topic (split a sum, take constants out), these will break the integral into pieces we know.

**Step 2: flip the known integral.** We are told the integral from $2$ to $8$. The question's limits go from $8$ down to $2$, so we reverse the given fact:

$$\int_8^2 f(x)\,dx = -\int_2^8 f(x)\,dx = -(-12) = 12.$$

**Step 3: split the sum and pull out the constant.** Keep the limits $8$ and $2$ in this order on both pieces:

$$\int_8^2 \left(\tfrac14 f(x) + 3\right)dx = \tfrac14\int_8^2 f(x)\,dx + \int_8^2 3\,dx.$$

**Step 4: evaluate the first piece.** From Step 2, $\tfrac14\cdot 12 = 3$.

**Step 5: evaluate the second piece.** A constant integrates to constant times $x$, and the limits are top minus bottom with the top being $2$ here:

$$\int_8^2 3\,dx = 3x\Big|_8^2 = 3\cdot 2 - 3\cdot 8 = 6 - 24 = -18.$$

**Step 6: add.** $3 + (-18) = -15$.

**Step 7: sanity check.** On the way from $8$ down to $2$ the "width" is negative ($2 - 8 = -6$), so the constant $3$ contributes a negative area. That is why that piece is $-18$ and not $+18$.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-2a
? Given that $\displaystyle\int_3^1 f(x)\,dx = 8$, find $\displaystyle\int_1^3 5f(x)\,dx$.

**Answer:** -40

**Solution:**
**Step:** Swapping the limits changes the sign, so $\int_1^3 f(x)\,dx = -\int_3^1 f(x)\,dx = -8$. The question asks for the integral from $1$ to $3$, and the given fact is from $3$ to $1$, so we flip first.
**Step:** The constant rule pulls the $5$ out: $\int_1^3 5f(x)\,dx = 5\int_1^3 f(x)\,dx = 5\cdot(-8) = -40$.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-2b
? Given that $\displaystyle\int_0^4 f(x)\,dx = 6$, find $\displaystyle\int_4^0 \big(f(x) + 2x\big)\,dx$.

**Answer:** -22

**Solution:**
**Step:** Swapping limits changes the sign, so $\int_4^0 f(x)\,dx = -\int_0^4 f(x)\,dx = -6$. Then the sum rule splits the integral into $\int_4^0 f(x)\,dx + \int_4^0 2x\,dx$, with the limits kept in the same order on both pieces.
**Step:** The second piece is $x^2\Big|_4^0 = 0^2 - 4^2 = -16$, since an antiderivative of $2x$ is $x^2$ and the top limit is $0$.
**Step:** Add the pieces: $-6 + (-16) = -22$.

---

## Adjacent intervals
:: role=tutorial kp=definite-integral-limits

The third fact joins two integrals of the same function. If the first one stops where the second one starts, the two intervals sit side by side and together make one longer interval:

$$\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx.$$

In terms of area, the region from $a$ to $b$ is the region from $a$ to $c$ plus the region from $c$ to $b$. The shared number $c$ is the point where you cut. In $F$ terms, $\big(F(c) - F(a)\big) + \big(F(b) - F(c)\big) = F(b) - F(a)$, because the two $F(c)$ terms cancel.

This is how you learn an integral from the pieces you know. If you know $\int_a^c f$ and $\int_a^b f$, subtract to get the missing piece $\int_c^b f$. Combine this with swapping the limits and the sum and constant rules from before, and you can answer questions about $f$ without ever seeing a formula for it.

---

## Example: two adjacent intervals
:: role=example kp=definite-integral-limits id=definite-integral-limits-sec3

Given that $\displaystyle\int_{-2}^{4} f(x)\,dx = 7$ and $\displaystyle\int_{4}^{10} f(x)\,dx = -3$, find $\displaystyle\int_{-2}^{10} \big(3f(x) - 2\big)\,dx$.

**Step 1: recall the rule.** For adjacent intervals, $\int_a^c f\,dx + \int_c^b f\,dx = \int_a^b f\,dx$. The two given integrals share the number $4$ in the middle, so they are neighbours: one runs from $-2$ to $4$, the next from $4$ to $10$.

**Step 2: combine them.** Together they cover the whole interval from $-2$ to $10$, which is the interval in the question:

$$\int_{-2}^{10} f(x)\,dx = 7 + (-3) = 4.$$

**Step 3: split the target integral.** Use the difference rule and the constant rule, with the limits $-2$ and $10$ on both pieces:

$$\int_{-2}^{10} \big(3f(x) - 2\big)\,dx = 3\int_{-2}^{10} f(x)\,dx - \int_{-2}^{10} 2\,dx.$$

**Step 4: evaluate each piece.** The first is $3\cdot 4 = 12$. The second is $2x\Big|_{-2}^{10} = 20 - (-4) = 24$.

**Step 5: subtract.** $12 - 24 = -12$.

**Step 6: sanity check.** The interval is $12$ units wide, and the constant $-2$ alone contributes $-24$ to the area. The part from $f$ adds $12$ back, so a total of $-12$ is believable.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-3a
? Given that $\displaystyle\int_1^5 f(x)\,dx = 9$ and $\displaystyle\int_5^8 f(x)\,dx = -2$, find $\displaystyle\int_1^8 f(x)\,dx$.

**Answer:** 7

**Solution:**
**Step:** The adjacent intervals rule says $\int_a^c f\,dx + \int_c^b f\,dx = \int_a^b f\,dx$. The first integral ends at $5$ and the second starts at $5$, so they are adjacent, and together they cover $1$ to $8$.
**Step:** Add the two given values: $9 + (-2) = 7$.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-3b
? Given that $\displaystyle\int_0^6 f(x)\,dx = -4$ and $\displaystyle\int_6^9 f(x)\,dx = 10$, find $\displaystyle\int_0^9 \big(f(x) + 2\big)\,dx$.

**Answer:** 24

**Solution:**
**Step:** The adjacent intervals rule (cut at $6$) gives $\int_0^9 f(x)\,dx = -4 + 10 = 6$. Then the sum rule splits the target: $\int_0^9 \big(f(x) + 2\big)\,dx = \int_0^9 f(x)\,dx + \int_0^9 2\,dx$.
**Step:** The constant piece is $2x\Big|_0^9 = 18 - 0 = 18$. Adding gives $6 + 18 = 24$.

---

## Using several rules together
:: role=tutorial kp=definite-integral-limits

Real questions rarely hand you the integral you need in the right direction. You are given a few facts about $f$, some written with the limits the wrong way round, and one integral to find. The plan is the same every time:

1. **Turn each given fact into standard form**, with the smaller limit at the bottom, by swapping the limits and changing the sign. If a constant sits inside, pull it out first so the integral is a plain $\int f$.
2. **Cut the target interval** into pieces whose integrals you now know, using the adjacent intervals rule. If the pieces do not fit together, subtract a known whole to get the missing part.
3. **Add them up**, and apply the constant and sum rules last if the integrand has extra terms.

---

## Example: swapped limits and adjacent intervals together
:: role=example kp=definite-integral-limits id=definite-integral-limits-sec4

Suppose $\displaystyle\int_8^3 2f(x)\,dx = -10$ and $\displaystyle\int_3^{-1} f(x)\,dx = 4$. Find $\displaystyle\int_{-1}^{8} f(x)\,dx$.

**Step 1: recall the rules.** Constant multiple: $\int k f = k\int f$. Swapping limits: $\int_b^a f = -\int_a^b f$. Adjacent intervals: $\int_a^c f + \int_c^b f = \int_a^b f$. We want the integral from $-1$ to $8$, and both given integrals are written backwards, so we first put them in standard form.

**Step 2: fix the first fact.** Pull out the $2$: $2\int_8^3 f(x)\,dx = -10$, so $\int_8^3 f(x)\,dx = -5$. Now swap the limits, which changes the sign:

$$\int_3^8 f(x)\,dx = 5.$$

**Step 3: fix the second fact.** The given integral runs from $3$ down to $-1$. Swapping gives

$$\int_{-1}^{3} f(x)\,dx = -4.$$

**Step 4: join the two pieces.** The interval from $-1$ to $3$ and the interval from $3$ to $8$ meet at $3$, so by the adjacent intervals rule

$$\int_{-1}^{8} f(x)\,dx = \int_{-1}^{3} f(x)\,dx + \int_{3}^{8} f(x)\,dx = -4 + 5 = 1.$$

**Step 5: check.** The two intervals line up end to end with no gap and no overlap: $-1 \to 3$, then $3 \to 8$. So the answer to the question is $1$.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-4a
? Suppose $\displaystyle\int_9^4 3f(x)\,dx = -15$ and $\displaystyle\int_0^4 f(x)\,dx = 7$. Find $\displaystyle\int_0^9 f(x)\,dx$.

**Answer:** 12

**Solution:**
**Step:** Put the first fact in standard form. Pull out the $3$: $\int_9^4 f(x)\,dx = -5$. Swapping the limits gives $\int_4^9 f(x)\,dx = 5$.
**Step:** The intervals $0 \to 4$ and $4 \to 9$ meet at $4$, so the adjacent intervals rule gives $\int_0^9 f(x)\,dx = 7 + 5 = 12$.

---

:: role=check kp=definite-integral-limits id=definite-integral-limits-lesson-check-4b
? Suppose $\displaystyle\int_1^6 f(x)\,dx = 9$ and $\displaystyle\int_{10}^6 2f(x)\,dx = -8$. Find $\displaystyle\int_1^{10} f(x)\,dx$.

**Answer:** 13

**Solution:**
**Step:** Fix the second fact. Pull out the $2$: $\int_{10}^6 f(x)\,dx = -4$. Swap the limits: $\int_6^{10} f(x)\,dx = 4$.
**Step:** The intervals $1 \to 6$ and $6 \to 10$ meet at $6$, so $\int_1^{10} f(x)\,dx = 9 + 4 = 13$.

---

# Lesson: recap
:: id=definite-integral-limits-recap minutes=3 title="Recap: limits of integration"

## The three limit rules
:: role=tutorial kp=definite-integral-limits

- Equal limits: $\displaystyle\int_a^a f(x)\,dx = 0$, whatever $f$ is.
- Swapped limits: $\displaystyle\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$.
- Adjacent intervals: $\displaystyle\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx$.
- Method: write every given integral with the smaller limit at the bottom (pull out constants, swap limits), cut the target interval into known pieces, then apply the sum and constant rules to the integrand.

Example: given $\displaystyle\int_7^3 f(x)\,dx = 6$ and $\displaystyle\int_7^{12} f(x)\,dx = -1$, the first becomes $\displaystyle\int_3^7 f(x)\,dx = -6$, and the two pieces meet at $7$, so $\displaystyle\int_3^{12} f(x)\,dx = -6 + (-1) = -7$.

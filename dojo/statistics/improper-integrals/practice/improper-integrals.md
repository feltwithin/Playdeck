:: id=improper-integrals-01 kp=improper-integrals d=1 section=improper-integrals-sec1
? $\displaystyle\int_1^\infty \dfrac{4}{x^5}\,dx = A$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** An improper integral with an unbounded upper limit is a limit: $\displaystyle\int_1^\infty f\,dx = \lim_{a\to\infty}\int_1^a f\,dx$. We integrate with a letter $a$ in place of $\infty$ and then see what the limit does.
**Step:** Write the integrand as $4x^{-5}$. The power rule raises the exponent to $-4$ and divides by it, so the antiderivative is $4\cdot\dfrac{x^{-4}}{-4} = -\dfrac1{x^{4}}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac1{a^4} + \dfrac1{1^4}\right)$. As $a\to\infty$, $\dfrac1{a^4}\to0$, so the limit is $1$ and $A = 1$.

---

:: id=improper-integrals-02 kp=improper-integrals d=1 section=improper-integrals-sec1
? $\displaystyle\int_2^\infty \dfrac{6}{x^4}\,dx = A$. Find $A$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall that $\displaystyle\int_2^\infty f\,dx = \lim_{a\to\infty}\int_2^a f\,dx$. We integrate up to a finite $a$ first.
**Step:** The integrand is $6x^{-4}$. Raise the exponent to $-3$ and divide by it: the antiderivative is $6\cdot\dfrac{x^{-3}}{-3} = -\dfrac{2}{x^3}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{2}{a^3} + \dfrac{2}{2^3}\right) = 0 + \dfrac14$, so $A = \dfrac14$. The answer is positive, as it must be for a positive integrand.

---

:: id=improper-integrals-03 kp=improper-integrals d=1 section=improper-integrals-sec1
? $\displaystyle\int_1^\infty \dfrac{10}{t^3}\,dt = A$. Find $A$.

**Answer:** 5

**Solution:**
**Step:** An unbounded upper limit means $\displaystyle\lim_{a\to\infty}\int_1^a \dfrac{10}{t^3}\,dt$. First we need an antiderivative of $10t^{-3}$.
**Step:** Raising the exponent gives $t^{-2}$, divided by $-2$, so the antiderivative is $10\cdot\dfrac{t^{-2}}{-2} = -\dfrac{5}{t^2}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{5}{a^2} + \dfrac{5}{1^2}\right) = 0 + 5 = 5$, so $A = 5$.

---

:: id=improper-integrals-04 kp=improper-integrals d=2 section=improper-integrals-sec1
? $\displaystyle\int_1^\infty \dfrac{6}{\sqrt{x^7}}\,dx = A$. Find $A$.

**Answer:** \frac{12}{5}

**Solution:**
**Step:** Recall $\displaystyle\int_1^\infty f\,dx = \lim_{a\to\infty}\int_1^a f\,dx$. To use the power rule we first write the root as a power: $\sqrt{x^7} = x^{7/2}$, so the integrand is $6x^{-7/2}$.
**Step:** Raise the exponent: $-\tfrac72 + 1 = -\tfrac52$. Divide by it: the antiderivative is $6\cdot\dfrac{x^{-5/2}}{-5/2} = -\dfrac{12}{5}\,x^{-5/2}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{12}{5a^{5/2}} + \dfrac{12}{5}\right)$. The first term goes to $0$, so the value is $\dfrac{12}{5}$ and $A = \dfrac{12}{5}$.

---

:: id=improper-integrals-05 kp=improper-integrals d=2 section=improper-integrals-sec1
? $\displaystyle\int_4^\infty \dfrac{3}{\sqrt{x^3}}\,dx = A$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** The integral is $\displaystyle\lim_{a\to\infty}\int_4^a 3x^{-3/2}\,dx$, since $\sqrt{x^3} = x^{3/2}$.
**Step:** Raise the exponent: $-\tfrac32 + 1 = -\tfrac12$. Divide by it: the antiderivative is $3\cdot\dfrac{x^{-1/2}}{-1/2} = -\dfrac{6}{\sqrt x}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{6}{\sqrt a} + \dfrac{6}{\sqrt4}\right) = 0 + 3$, so $A = 3$.

---

:: id=improper-integrals-06 kp=improper-integrals d=2 section=improper-integrals-sec1
? $\displaystyle\int_1^\infty \dfrac{9}{\sqrt{x^5}}\,dx = A$. Find $A$.

**Answer:** 6

**Solution:**
**Step:** Rewrite the root as a power: $\dfrac{9}{\sqrt{x^5}} = 9x^{-5/2}$, and recall $\displaystyle\int_1^\infty f\,dx = \lim_{a\to\infty}\int_1^a f\,dx$.
**Step:** Raise the exponent: $-\tfrac52 + 1 = -\tfrac32$. The antiderivative is $9\cdot\dfrac{x^{-3/2}}{-3/2} = -6x^{-3/2}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{6}{a^{3/2}} + 6\right) = 6$, so $A = 6$.

---

:: id=improper-integrals-07 kp=improper-integrals d=3 section=improper-integrals-sec1
? $\displaystyle\int_1^\infty \dfrac{5}{\sqrt[3]{x^4}}\,dx = A$. Find $A$.

**Answer:** 15

**Solution:**
**Step:** The integral is $\displaystyle\lim_{a\to\infty}\int_1^a \dfrac{5}{\sqrt[3]{x^4}}\,dx$. A cube root is a power of $\tfrac13$, so $\sqrt[3]{x^4} = x^{4/3}$ and the integrand is $5x^{-4/3}$.
**Step:** Raise the exponent: $-\tfrac43 + 1 = -\tfrac13$. Dividing by $-\tfrac13$ means multiplying by $-3$, so the antiderivative is $5\cdot(-3)x^{-1/3} = -15x^{-1/3}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{15}{\sqrt[3]{a}} + 15\right)$. The first term shrinks to $0$ because a negative power of a huge number is tiny.
**Step:** The value is $15$, so $A = 15$. Note that the exponent $\tfrac43$ is bigger than $1$, which is why this one converges.

---

:: id=improper-integrals-08 kp=improper-integrals d=4 section=improper-integrals-sec1
? The constant $k$ is such that $\displaystyle\int_1^\infty \dfrac{k}{x^3}\,dx = 6$. Find $k$.

**Answer:** 12

**Solution:**
**Step:** First work out the integral in terms of $k$, treating $k$ as a constant. Recall $\displaystyle\int_1^\infty f\,dx = \lim_{a\to\infty}\int_1^a f\,dx$.
**Step:** The antiderivative of $kx^{-3}$ is $k\cdot\dfrac{x^{-2}}{-2} = -\dfrac{k}{2x^2}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{k}{2a^2} + \dfrac{k}{2}\right) = \dfrac k2$.
**Step:** Set the value equal to the given $6$: $\dfrac k2 = 6$, so $k = 12$.
**Step:** Check: $\displaystyle\int_1^\infty\dfrac{12}{x^3}\,dx = \dfrac{12}{2} = 6$. ✓

---

:: id=improper-integrals-09 kp=improper-integrals d=2 section=improper-integrals-sec2
? $\displaystyle\int_0^\infty \dfrac{1}{(x+3)^2}\,dx = A$. Find $A$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The inside expression is $x + 3$, so substitute $u = x + 3$. Then $du = dx$. In a definite integral the limits convert too: $x = 0$ gives $u = 3$, and $x\to\infty$ gives $u\to\infty$.
**Step:** The integral becomes $\displaystyle\int_3^\infty u^{-2}\,du = \lim_{a\to\infty}\left[-\dfrac1u\right]_3^a$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac1a + \dfrac13\right) = \dfrac13$, so $A = \dfrac13$.

---

:: id=improper-integrals-10 kp=improper-integrals d=2 section=improper-integrals-sec2
? $\displaystyle\int_0^\infty \dfrac{1}{\sqrt{(x+9)^3}}\,dx = A$. Find $A$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Let $u = x + 9$, so $du = dx$. The limits convert: $x = 0 \to u = 9$, and $x\to\infty \to u\to\infty$. Also $\sqrt{u^3} = u^{3/2}$, so the integrand is $u^{-3/2}$.
**Step:** The integral is $\displaystyle\lim_{a\to\infty}\int_9^a u^{-3/2}\,du$. Raise the exponent to $-\tfrac12$ and divide by it: the antiderivative is $-2u^{-1/2}$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac{2}{\sqrt a} + \dfrac{2}{\sqrt9}\right) = \dfrac23$, so $A = \dfrac23$.

---

:: id=improper-integrals-11 kp=improper-integrals d=3 section=improper-integrals-sec2
? $\displaystyle\int_1^\infty \dfrac{6}{(2x+1)^2}\,dx = A$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** The inside expression is $2x + 1$, so let $u = 2x + 1$. Then $\dfrac{du}{dx} = 2$, so $dx = \dfrac12\,du$.
**Step:** Convert the limits: $x = 1$ gives $u = 3$, and $x\to\infty$ gives $u\to\infty$.

| $x$ | $1$ | $\infty$ |
|---|---|---|
| $u$ | $3$ | $\infty$ |

**Step:** The integral becomes $\displaystyle\int_3^\infty \dfrac{6}{u^2}\cdot\dfrac12\,du = 3\int_3^\infty u^{-2}\,du = 3\lim_{a\to\infty}\left[-\dfrac1u\right]_3^a$.
**Step:** Upper minus lower: $3\lim_{a\to\infty}\left(-\dfrac1a + \dfrac13\right) = 3\cdot\dfrac13 = 1$, so $A = 1$. The factor $\tfrac12$ from $dx$ is easy to forget, so it is worth checking that it appears.

---

:: id=improper-integrals-12 kp=improper-integrals d=3 section=improper-integrals-sec2
? $\displaystyle\int_0^\infty \dfrac{x}{\left(1+x^2\right)^3}\,dx = A$. Find $A$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Here the inside expression is $1 + x^2$, and its derivative $2x$ is nearly the numerator, which is the cue for a substitution. Let $u = 1 + x^2$. Then $du = 2x\,dx$, so $x\,dx = \dfrac12\,du$.
**Step:** Convert the limits: $x = 0$ gives $u = 1$, and $x\to\infty$ gives $u\to\infty$.
**Step:** The integral becomes $\displaystyle\dfrac12\int_1^\infty u^{-3}\,du = \dfrac12\lim_{a\to\infty}\left[-\dfrac{1}{2u^2}\right]_1^a$.
**Step:** Upper minus lower: $\dfrac12\lim_{a\to\infty}\left(-\dfrac{1}{2a^2} + \dfrac12\right) = \dfrac12\cdot\dfrac12 = \dfrac14$, so $A = \dfrac14$.

---

:: id=improper-integrals-13 kp=improper-integrals d=4 section=improper-integrals-sec2
? $\displaystyle\int_0^\infty \dfrac{6x}{\left(3x^2+1\right)^2}\,dx = A$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** The inside expression is $3x^2 + 1$, with derivative $6x$, which is exactly the numerator. That is the cue for $u = 3x^2 + 1$, giving $du = 6x\,dx$.
**Step:** Convert the limits: $x = 0$ gives $u = 1$, and $x\to\infty$ gives $u\to\infty$ (because $3x^2 + 1$ grows without bound).
**Step:** The whole numerator $6x\,dx$ becomes $du$, so the integral is $\displaystyle\int_1^\infty u^{-2}\,du = \lim_{a\to\infty}\left[-\dfrac1u\right]_1^a$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-\dfrac1a + 1\right) = 1$, so $A = 1$.
**Step:** Sanity check: the integrand is positive, so the answer must be positive. It is.

---

:: id=improper-integrals-14 kp=improper-integrals d=4 section=improper-integrals-sec2
? $\displaystyle\int_0^\infty \dfrac{x}{\left(x^2+9\right)^{3/2}}\,dx = A$. Find $A$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The derivative of the inside expression $x^2 + 9$ is $2x$, which matches the $x$ in the numerator up to a constant. So let $u = x^2 + 9$, and $x\,dx = \dfrac12\,du$.
**Step:** Convert the limits: $x = 0$ gives $u = 9$, and $x\to\infty$ gives $u\to\infty$.
**Step:** The integral becomes $\displaystyle\dfrac12\int_9^\infty u^{-3/2}\,du$. The antiderivative of $u^{-3/2}$ is $-2u^{-1/2}$.
**Step:** So the value is $\dfrac12\lim_{a\to\infty}\left(-\dfrac{2}{\sqrt a} + \dfrac{2}{\sqrt9}\right) = \dfrac12\cdot\dfrac23 = \dfrac13$, and $A = \dfrac13$.
**Step:** Sanity check: the integrand is positive and starts at $0$, rises a little, then falls like $\dfrac1{x^2}$, so an area of $\tfrac13$ is believable.

---

:: id=improper-integrals-15 kp=improper-integrals d=1 section=improper-integrals-sec3
? $\displaystyle\int_{-\infty}^{-1} \dfrac{1}{x^4}\,dx = A$. Find $A$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The **lower** limit is unbounded, so we put the letter there: $\displaystyle\lim_{a\to-\infty}\int_a^{-1} x^{-4}\,dx$.
**Step:** The antiderivative of $x^{-4}$ is $\dfrac{x^{-3}}{-3} = -\dfrac{1}{3x^3}$.
**Step:** Upper minus lower: $\lim_{a\to-\infty}\left(-\dfrac{1}{3(-1)^3} + \dfrac{1}{3a^3}\right) = \dfrac13 + 0$. As $a\to-\infty$, $\dfrac1{3a^3}\to0$, so $A = \dfrac13$.

---

:: id=improper-integrals-16 kp=improper-integrals d=1 section=improper-integrals-sec3
? $\displaystyle\int_{-\infty}^{-2} \dfrac{1}{x^2}\,dx = A$. Find $A$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The unbounded end is the lower one, so $\displaystyle\int_{-\infty}^{-2} x^{-2}\,dx = \lim_{a\to-\infty}\int_a^{-2} x^{-2}\,dx$.
**Step:** The antiderivative of $x^{-2}$ is $-\dfrac1x$.
**Step:** Upper minus lower: $\lim_{a\to-\infty}\left(-\dfrac{1}{-2} + \dfrac1a\right) = \dfrac12 + 0$, so $A = \dfrac12$.

---

:: id=improper-integrals-17 kp=improper-integrals d=3 section=improper-integrals-sec3
? $\displaystyle\int_{-\infty}^{-1} \dfrac{1}{(2x+1)^3}\,dx = A$. Find $A$.

**Answer:** -\frac{1}{4}

**Solution:**
**Step:** The lower limit is unbounded, and the inside expression is $2x + 1$. Let $u = 2x + 1$, so $dx = \dfrac12\,du$. The limits convert: $x = -1$ gives $u = -1$, and $x\to-\infty$ gives $u\to-\infty$.
**Step:** The integral becomes $\displaystyle\dfrac12\int_{-\infty}^{-1} u^{-3}\,du = \dfrac12\lim_{a\to-\infty}\left[-\dfrac{1}{2u^2}\right]_a^{-1}$.
**Step:** Upper minus lower: $\dfrac12\lim_{a\to-\infty}\left(-\dfrac{1}{2(-1)^2} + \dfrac{1}{2a^2}\right) = \dfrac12\left(-\dfrac12 + 0\right) = -\dfrac14$.
**Step:** So $A = -\dfrac14$. The sign makes sense: on $x < -\tfrac12$ the inside $2x + 1$ is negative, so its cube is negative and the integrand is negative, so the area is negative.

---

:: id=improper-integrals-18 kp=improper-integrals d=2 section=improper-integrals-sec3
? $\displaystyle\int_{-\infty}^{0} \dfrac{1}{(x-2)^2}\,dx = A$. Find $A$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Let $u = x - 2$, so $du = dx$. The limits convert: $x = 0$ gives $u = -2$, and $x\to-\infty$ gives $u\to-\infty$.
**Step:** The integral becomes $\displaystyle\int_{-\infty}^{-2} u^{-2}\,du = \lim_{a\to-\infty}\left[-\dfrac1u\right]_a^{-2}$, with the letter on the unbounded lower end.
**Step:** Upper minus lower: $\lim_{a\to-\infty}\left(\dfrac12 + \dfrac1a\right) = \dfrac12$, so $A = \dfrac12$.

---

:: id=improper-integrals-19 kp=improper-integrals d=3 section=improper-integrals-sec3
? $\displaystyle\int_{-\infty}^{-3} \dfrac{4}{(x+1)^3}\,dx = A$. Find $A$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** The unbounded end is the lower one. Let $u = x + 1$, so $du = dx$. The limits convert: $x = -3$ gives $u = -2$, and $x\to-\infty$ gives $u\to-\infty$.
**Step:** The integral becomes $\displaystyle 4\int_{-\infty}^{-2} u^{-3}\,du = 4\lim_{a\to-\infty}\left[-\dfrac{1}{2u^2}\right]_a^{-2}$.
**Step:** Upper minus lower: $4\lim_{a\to-\infty}\left(-\dfrac{1}{2\cdot4} + \dfrac{1}{2a^2}\right) = 4\left(-\dfrac18\right) = -\dfrac12$.
**Step:** So $A = -\dfrac12$. It is negative because for $x < -1$ the cube $(x+1)^3$ is negative, so the integrand is negative on the whole region.

---

:: id=improper-integrals-20 kp=improper-integrals d=3 section=improper-integrals-sec3
? $\displaystyle\int_{-\infty}^{0} \dfrac{1}{(3x-1)^2}\,dx = A$. Find $A$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Let $u = 3x - 1$. Then $\dfrac{du}{dx} = 3$, so $dx = \dfrac13\,du$. The limits convert: $x = 0$ gives $u = -1$, and $x\to-\infty$ gives $u\to-\infty$.
**Step:** The integral becomes $\displaystyle\dfrac13\int_{-\infty}^{-1} u^{-2}\,du = \dfrac13\lim_{a\to-\infty}\left[-\dfrac1u\right]_a^{-1}$.
**Step:** Upper minus lower: $\dfrac13\lim_{a\to-\infty}\left(1 + \dfrac1a\right) = \dfrac13\cdot1 = \dfrac13$.
**Step:** So $A = \dfrac13$. Here the factor $\tfrac13$ from $dx$ is the whole answer, which is a good reminder to include it.

---

:: id=improper-integrals-21 kp=improper-integrals d=1 section=improper-integrals-sec4
? What is $\displaystyle\int_0^\infty \dfrac{1}{3x+2}\,dx$?

1. $\dfrac16$
2. $\dfrac12$
3. The integral diverges
4. $\dfrac{1}{\ln 3}$
5. $3\ln 2$

**Correct:** 3

**Solution:**
**Step:** Recall that an improper integral converges if its limit is a finite number and diverges if the limit is infinite or does not exist. We integrate up to a letter $a$ and look at the limit.
**Step:** The antiderivative of $\dfrac{1}{3x+2}$ is $\dfrac13\ln|3x+2|$, since $\dfrac1{3x+2}$ is $\dfrac1u$ with $u = 3x + 2$ and $dx = \dfrac13\,du$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\dfrac13\Big(\ln(3a+2) - \ln 2\Big)$. As $a$ grows, $\ln(3a+2)$ grows without bound, so the limit is $\infty$.
**Step:** The integral **diverges**: option 3. The tempting numbers come from forgetting that $\ln$ never stops growing.

---

:: id=improper-integrals-22 kp=improper-integrals d=1 section=improper-integrals-sec4
? What is $\displaystyle\int_4^\infty \dfrac{5}{\sqrt x}\,dx$?

1. $10$
2. $20$
3. The integral diverges
4. $\dfrac54$
5. $\dfrac52$

**Correct:** 3

**Solution:**
**Step:** An improper integral is a limit: $\displaystyle\lim_{a\to\infty}\int_4^a 5x^{-1/2}\,dx$. If that limit is infinite, the integral diverges.
**Step:** Raise the exponent: $-\tfrac12 + 1 = \tfrac12$, and divide by it. The antiderivative is $5\cdot\dfrac{x^{1/2}}{1/2} = 10\sqrt x$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(10\sqrt a - 10\sqrt4\right) = \lim_{a\to\infty}\left(10\sqrt a - 20\right) = \infty$.
**Step:** The integral **diverges**: option 3. A positive power of $a$ keeps growing, so the area is unbounded.

---

:: id=improper-integrals-23 kp=improper-integrals d=2 section=improper-integrals-sec4
? Which of these improper integrals diverge?

I. $\displaystyle\int_1^\infty \dfrac{2}{x^3}\,dx$

II. $\displaystyle\int_{-\infty}^{-1} \dfrac{3}{x}\,dx$

III. $\displaystyle\int_2^\infty \dfrac{1}{x-1}\,dx$

1. I only
2. II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that an integral diverges when the limit that defines it is infinite or does not exist. We work out each integral with a letter and look at its limit.
**Step:** Statement I: the antiderivative of $2x^{-3}$ is $-x^{-2}$, so $\lim_{a\to\infty}\left(-\dfrac1{a^2} + 1\right) = 1$. The limit is finite, so I **converges**.
**Step:** Statement II: the antiderivative of $\dfrac3x$ is $3\ln|x|$, and the lower end is unbounded: $\lim_{a\to-\infty}\left(3\ln1 - 3\ln|a|\right) = \lim_{a\to-\infty}\left(-3\ln|a|\right) = -\infty$. So II **diverges**.
**Step:** Statement III: let $u = x - 1$ (so $du = dx$). The antiderivative is $\ln|x-1|$, and $\lim_{a\to\infty}\left(\ln(a-1) - \ln1\right) = \infty$. So III **diverges**.
**Step:** Only II and III diverge, so the answer is option 3.

---

:: id=improper-integrals-24 kp=improper-integrals d=3 section=improper-integrals-sec4
? Which of these improper integrals diverge?

I. $\displaystyle\int_1^\infty \dfrac{1}{\sqrt{x+3}}\,dx$

II. $\displaystyle\int_0^\infty \dfrac{1}{(x+1)^{3/2}}\,dx$

III. $\displaystyle\int_{-\infty}^{-2} \dfrac{1}{(x-1)^2}\,dx$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** An integral diverges when the limit that defines it is infinite or does not exist. For each statement we substitute for the inside expression, integrate with a letter and look at the limit.
**Step:** Statement I: with $u = x + 3$ the integrand is $u^{-1/2}$, whose antiderivative is $2\sqrt u$. The limit $\lim_{a\to\infty}\left(2\sqrt{a+3} - 2\sqrt4\right) = \infty$, so I **diverges**. The exponent $\tfrac12$ is below $1$.
**Step:** Statement II: with $u = x + 1$ the integrand is $u^{-3/2}$, whose antiderivative is $-2u^{-1/2}$. The limit is $\lim_{a\to\infty}\left(-\dfrac{2}{\sqrt{a+1}} + 2\right) = 2$, so II **converges**. The exponent $\tfrac32$ is above $1$.
**Step:** Statement III: with $u = x - 1$ the limits become $-\infty$ and $-3$, and the integrand is $u^{-2}$ with antiderivative $-\dfrac1u$. Then $\lim_{a\to-\infty}\left(\dfrac13 + \dfrac1a\right) = \dfrac13$, so III **converges**.
**Step:** Only I diverges: option 1. The exponent on the inside expression is what decides it, and the shift does not change that.

---

:: id=improper-integrals-25 kp=improper-integrals d=4 section=improper-integrals-sec4
? What is $\displaystyle\int_{-\infty}^{-3} \dfrac{1}{x+1}\,dx$?

1. $\ln 2$
2. $-\ln 2$
3. The integral diverges
4. $\dfrac12$
5. $-\dfrac12$

**Correct:** 3

**Solution:**
**Step:** Recall that an improper integral diverges when its limit is infinite. The lower end is unbounded, so we use $\displaystyle\lim_{a\to-\infty}\int_a^{-3}\dfrac{1}{x+1}\,dx$.
**Step:** Let $u = x + 1$, so $du = dx$. The limits convert: $x = -3$ gives $u = -2$, and $x\to-\infty$ gives $u\to-\infty$. The antiderivative of $\dfrac1u$ is $\ln|u|$.
**Step:** Upper minus lower: $\lim_{a\to-\infty}\Big(\ln|-2| - \ln|a|\Big) = \ln2 - \lim_{a\to-\infty}\ln|a|$.
**Step:** As $a\to-\infty$, $|a|$ grows without bound, so $\ln|a|\to\infty$ and the whole expression goes to $-\infty$. The integral **diverges**: option 3.
**Step:** The trap: $\ln 2$ and $-\ln 2$ are what we would get by forgetting the $a$ term, which is exactly what makes this integral diverge.

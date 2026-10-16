:: id=integral-sum-rule-01 kp=integral-sum-rule d=1 section=integral-sum-rule-sec1
? $\displaystyle\int (x^3 + x^5)\,dx = a\,x^{4} + b\,x^{6} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{1}{4}
**Input:** $b$:
**Answer:** \frac{1}{6}

**Solution:**
**Step:** The sum rule says $\int (f + g)\,dx = \int f\,dx + \int g\,dx$, so we integrate each term on its own with the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ (for $n \ne -1$).
**Step:** For $x^3$, add $1$ to the exponent and divide by it: $\dfrac{x^4}{4}$. So $a = \dfrac14$.
**Step:** For $x^5$ the same move gives $\dfrac{x^6}{6}$, so $b = \dfrac16$. The two constants merge into the single $C$.

---

:: id=integral-sum-rule-02 kp=integral-sum-rule d=1 section=integral-sum-rule-sec1
? $\displaystyle\int (x^4 + 1)\,dx = a\,x^{5} + b\,x + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{1}{5}
**Input:** $b$:
**Answer:** 1

**Solution:**
**Step:** By the sum rule, $\int (x^4 + 1)\,dx = \int x^4\,dx + \int 1\,dx$. We then use the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ on each piece.
**Step:** The first term gives $\dfrac{x^5}{5}$, so $a = \dfrac15$.
**Step:** The constant $1$ equals $x^0$, so $\int 1\,dx = \dfrac{x^1}{1} = x$ and $b = 1$. The answer is $\dfrac{x^5}{5} + x + C$.

---

:: id=integral-sum-rule-03 kp=integral-sum-rule d=2 section=integral-sum-rule-sec1
? $\displaystyle\int (x^6 - x^2)\,dx = a\,x^{7} + b\,x^{3} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{1}{7}
**Input:** $b$:
**Answer:** -\frac{1}{3}

**Solution:**
**Step:** The sum rule also covers differences: $\int (f - g)\,dx = \int f\,dx - \int g\,dx$. Each piece is then integrated by $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $\int x^6\,dx = \dfrac{x^7}{7}$, so $a = \dfrac17$.
**Step:** $\int x^2\,dx = \dfrac{x^3}{3}$. The minus sign in front of the second term stays, so $b = -\dfrac13$.

---

:: id=integral-sum-rule-04 kp=integral-sum-rule d=2 section=integral-sum-rule-sec1
? Let $F(x)$ be the antiderivative of $x^3 + x$ with no added constant, that is, $F(x) = \displaystyle\int (x^3 + x)\,dx$ with $C = 0$. Find $F(2)$.

**Answer:** 6

**Solution:**
**Step:** An antiderivative of a sum is the sum of the antiderivatives: $\int (f + g)\,dx = \int f\,dx + \int g\,dx$. Each is found with the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** Integrate term by term: $\int x^3\,dx = \dfrac{x^4}{4}$ and $\int x\,dx = \dfrac{x^2}{2}$. With $C = 0$ this gives $F(x) = \dfrac{x^4}{4} + \dfrac{x^2}{2}$.
**Step:** Substitute $x = 2$: $F(2) = \dfrac{16}{4} + \dfrac{4}{2} = 4 + 2 = 6$.

---

:: id=integral-sum-rule-05 kp=integral-sum-rule d=2 section=integral-sum-rule-sec1
? Which of the following statements are true?

I. $\displaystyle\int (x^2 + x^3)\,dx = \dfrac{x^3}{3} + \dfrac{x^4}{4} + C$.

II. $\displaystyle\int (x^2 + x^3)\,dx = \left(\int x^2\,dx\right)\left(\int x^3\,dx\right)$.

III. When we integrate a sum term by term, the separate constants of integration combine into one arbitrary constant $C$.

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall the sum rule: $\int (f + g)\,dx = \int f\,dx + \int g\,dx$. The integral of a sum is a **sum** of integrals, not a product.
**Step:** Statement I: integrate each term with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$, giving $\dfrac{x^3}{3} + \dfrac{x^4}{4}$, plus one constant. True.
**Step:** Statement II: this multiplies the two integrals, but the rule adds them. A product would even have degree $7$, while the integrand has degree $3$. False.
**Step:** Statement III: each integral brings its own constant $c_1$, $c_2$, and $c_1 + c_2$ is just another arbitrary constant. True.
**Step:** Only I and III are true, so the answer is option 2.

---

:: id=integral-sum-rule-06 kp=integral-sum-rule d=3 section=integral-sum-rule-sec1
? Which of the following are antiderivatives of $4x^3 + 2x$?

I. $x^4 + x^2$.

II. $x^4 + x^2 + 9$.

III. $12x^2 + 2$.

1. I only
2. I and II only
3. II only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** $F$ is an antiderivative of $f$ exactly when $F'(x) = f(x)$. By the sum rule we can differentiate each statement term by term, and every antiderivative of $f$ differs from another only by a constant.
**Step:** Statement I: $(x^4 + x^2)' = 4x^3 + 2x$. This matches, so it is an antiderivative. True.
**Step:** Statement II: the extra $+9$ differentiates to $0$, so $(x^4 + x^2 + 9)' = 4x^3 + 2x$ again. True: any constant may be added.
**Step:** Statement III: $12x^2 + 2$ is the **derivative** of $4x^3 + 2x$, not an antiderivative: differentiating it gives $24x$. False.
**Step:** I and II are true, so the answer is option 2. Check: a statement can be verified in seconds by differentiating, which is a good habit after every integral.

---

:: id=integral-sum-rule-07 kp=integral-sum-rule d=1 section=integral-sum-rule-sec2
? $\displaystyle\int (8x^3 + 6x)\,dx = a\,x^{4} + b\,x^{2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 2
**Input:** $b$:
**Answer:** 3

**Solution:**
**Step:** With the sum and constant-factor rules, $\int (k_1 f + k_2 g)\,dx = k_1\int f\,dx + k_2\int g\,dx$. Each power is integrated with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $8\int x^3\,dx = 8\cdot\dfrac{x^4}{4} = 2x^4$, so $a = 2$.
**Step:** $6\int x\,dx = 6\cdot\dfrac{x^2}{2} = 3x^2$, so $b = 3$.

---

:: id=integral-sum-rule-08 kp=integral-sum-rule d=1 section=integral-sum-rule-sec2
? $\displaystyle\int (9x^2 + 4x)\,dx = a\,x^{3} + b\,x^{2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 3
**Input:** $b$:
**Answer:** 2

**Solution:**
**Step:** The sum and constant-factor rules give $\int (9x^2 + 4x)\,dx = 9\int x^2\,dx + 4\int x\,dx$. Each remaining integral is a power, so we use $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $9\cdot\dfrac{x^3}{3} = 3x^3$, so $a = 3$.
**Step:** $4\cdot\dfrac{x^2}{2} = 2x^2$, so $b = 2$.

---

:: id=integral-sum-rule-09 kp=integral-sum-rule d=2 section=integral-sum-rule-sec2
? $\displaystyle\int \left(\dfrac{1}{x^3} - 4x\right)dx = a\,x^{-2} + b\,x^{2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -\frac{1}{2}
**Input:** $b$:
**Answer:** -2

**Solution:**
**Step:** The power rule needs powers of $x$, so rewrite the reciprocal: $\dfrac{1}{x^3} = x^{-3}$. Then the sum and constant-factor rules give $\int x^{-3}\,dx - 4\int x\,dx$.
**Step:** For $x^{-3}$ the new exponent is $-3 + 1 = -2$, so $\int x^{-3}\,dx = \dfrac{x^{-2}}{-2} = -\dfrac12 x^{-2}$. Thus $a = -\dfrac12$.
**Step:** $-4\int x\,dx = -4\cdot\dfrac{x^2}{2} = -2x^2$, so $b = -2$.

---

:: id=integral-sum-rule-10 kp=integral-sum-rule d=2 section=integral-sum-rule-sec2
? $\displaystyle\int \left(\dfrac{2}{x^2} + 6x^2\right)dx = a\,x^{-1} + b\,x^{3} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -2
**Input:** $b$:
**Answer:** 2

**Solution:**
**Step:** Rewrite the reciprocal as a power, $\dfrac{2}{x^2} = 2x^{-2}$, then split with the sum and constant-factor rules: $2\int x^{-2}\,dx + 6\int x^2\,dx$.
**Step:** The new exponent for $x^{-2}$ is $-2 + 1 = -1$, so $\int x^{-2}\,dx = \dfrac{x^{-1}}{-1} = -x^{-1}$. Multiplying by $2$ gives $-2x^{-1}$, so $a = -2$.
**Step:** $6\cdot\dfrac{x^3}{3} = 2x^3$, so $b = 2$.

---

:: id=integral-sum-rule-11 kp=integral-sum-rule d=2 section=integral-sum-rule-sec2
? $\displaystyle\int (6x^5 - 4x^3 + 2x)\,dx = a\,x^{6} + b\,x^{4} + c\,x^{2} + C$. Find $a$, $b$ and $c$.

**Input:** $a$:
**Answer:** 1
**Input:** $b$:
**Answer:** -1
**Input:** $c$:
**Answer:** 1

**Solution:**
**Step:** The sum rule extends to any number of terms: integrate each term separately, keeping its sign and coefficient, using $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $6\cdot\dfrac{x^6}{6} = x^6$, so $a = 1$.
**Step:** $-4\cdot\dfrac{x^4}{4} = -x^4$, so $b = -1$.
**Step:** $2\cdot\dfrac{x^2}{2} = x^2$, so $c = 1$. The three coefficients of $1, -1, 1$ are no surprise: each coefficient was divisible by its new exponent.

---

:: id=integral-sum-rule-12 kp=integral-sum-rule d=3 section=integral-sum-rule-sec2
? $\displaystyle\int \left(\dfrac{6}{x^4} + 5x\right)dx = a\,x^{-3} + b\,x^{2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -2
**Input:** $b$:
**Answer:** \frac{5}{2}

**Solution:**
**Step:** The sum and constant-factor rules give $6\int x^{-4}\,dx + 5\int x\,dx$, after rewriting $\dfrac{6}{x^4} = 6x^{-4}$. Both integrals use $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** For $x^{-4}$ the new exponent is $-4 + 1 = -3$, so $\int x^{-4}\,dx = \dfrac{x^{-3}}{-3}$.
**Step:** Multiply by the coefficient: $6\cdot\dfrac{x^{-3}}{-3} = -2x^{-3}$, so $a = -2$.
**Step:** $5\int x\,dx = 5\cdot\dfrac{x^2}{2} = \dfrac52 x^2$, so $b = \dfrac52$. Check: differentiating $-2x^{-3}$ gives $6x^{-4}$ and differentiating $\dfrac52x^2$ gives $5x$, as required.

---

:: id=integral-sum-rule-13 kp=integral-sum-rule d=3 section=integral-sum-rule-sec2
? Which of the following statements are true?

I. $\displaystyle\int (3x^2 - 5x)\,dx = x^3 - \dfrac{5}{2}x^2 + C$.

II. $\displaystyle\int (3x^2 - 5x)\,dx = x^3 - 5x^2 + C$.

III. $\displaystyle\int (2x^3 + 4x)\,dx = \dfrac{x^4}{2} + 4x^2 + C$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** The sum and constant-factor rules give $\int (k_1 f \pm k_2 g)\,dx = k_1\int f\,dx \pm k_2\int g\,dx$, with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$. Each statement is checked by integrating term by term.
**Step:** Statement I: $3\cdot\dfrac{x^3}{3} = x^3$ and $5\cdot\dfrac{x^2}{2} = \dfrac52x^2$. The result $x^3 - \dfrac52x^2 + C$ matches. True.
**Step:** Statement II: it has $5x^2$ in place of $\dfrac52x^2$. The student forgot to divide by the new exponent $2$. Differentiating $-5x^2$ gives $-10x$, not $-5x$. False.
**Step:** Statement III: $2\cdot\dfrac{x^4}{4} = \dfrac{x^4}{2}$ is correct, but $4\cdot\dfrac{x^2}{2} = 2x^2$, not $4x^2$. False.
**Step:** Only I is true, so the answer is option 1.

---

:: id=integral-sum-rule-14 kp=integral-sum-rule d=2 section=integral-sum-rule-sec3
? $\displaystyle\int (\sqrt{x} - 1)\,dx = a\,x^{3/2} + b\,x + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{2}{3}
**Input:** $b$:
**Answer:** -1

**Solution:**
**Step:** The power rule needs powers, so write the root as $\sqrt{x} = x^{1/2}$. Then the sum rule gives $\int x^{1/2}\,dx - \int 1\,dx$, with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** The new exponent is $\dfrac12 + 1 = \dfrac32$, so $\int x^{1/2}\,dx = \dfrac{x^{3/2}}{3/2} = \dfrac23x^{3/2}$ (dividing by $\dfrac32$ multiplies by $\dfrac23$). So $a = \dfrac23$.
**Step:** $\int 1\,dx = x$, and the minus sign stays, so $b = -1$.

---

:: id=integral-sum-rule-15 kp=integral-sum-rule d=2 section=integral-sum-rule-sec3
? $\displaystyle\int (\sqrt[3]{x} + x^2)\,dx = a\,x^{4/3} + b\,x^{3} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{3}{4}
**Input:** $b$:
**Answer:** \frac{1}{3}

**Solution:**
**Step:** Rewrite the cube root as a power, $\sqrt[3]{x} = x^{1/3}$, then use the sum rule and $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ on each term.
**Step:** The new exponent for $x^{1/3}$ is $\dfrac13 + 1 = \dfrac43$, so $\int x^{1/3}\,dx = \dfrac{x^{4/3}}{4/3} = \dfrac34x^{4/3}$. Hence $a = \dfrac34$.
**Step:** $\int x^2\,dx = \dfrac{x^3}{3}$, so $b = \dfrac13$.

---

:: id=integral-sum-rule-16 kp=integral-sum-rule d=2 section=integral-sum-rule-sec3
? $\displaystyle\int (x^3 + \sqrt{x} - 4)\,dx = a\,x^{4} + b\,x^{3/2} + c\,x + C$. Find $a$, $b$ and $c$.

**Input:** $a$:
**Answer:** \frac{1}{4}
**Input:** $b$:
**Answer:** \frac{2}{3}
**Input:** $c$:
**Answer:** -4

**Solution:**
**Step:** Write $\sqrt{x} = x^{1/2}$ and use the sum and constant-factor rules with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ and $\int k\,dx = kx$.
**Step:** $\int x^3\,dx = \dfrac{x^4}{4}$, so $a = \dfrac14$.
**Step:** $\int x^{1/2}\,dx = \dfrac{x^{3/2}}{3/2} = \dfrac23x^{3/2}$, so $b = \dfrac23$.
**Step:** $\int (-4)\,dx = -4x$, so $c = -4$.

---

:: id=integral-sum-rule-17 kp=integral-sum-rule d=2 section=integral-sum-rule-sec3
? $\displaystyle\int (2x^2 + 3\sqrt{x} + 1)\,dx = a\,x^{3} + b\,x^{3/2} + c\,x + C$. Find $a$, $b$ and $c$.

**Input:** $a$:
**Answer:** \frac{2}{3}
**Input:** $b$:
**Answer:** 2
**Input:** $c$:
**Answer:** 1

**Solution:**
**Step:** Rewrite $3\sqrt{x} = 3x^{1/2}$ so every term is a power of $x$, then integrate term by term with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $2\int x^2\,dx = 2\cdot\dfrac{x^3}{3} = \dfrac23x^3$, so $a = \dfrac23$.
**Step:** $3\int x^{1/2}\,dx = 3\cdot\dfrac23x^{3/2} = 2x^{3/2}$, so $b = 2$.
**Step:** $\int 1\,dx = x$, so $c = 1$.

---

:: id=integral-sum-rule-18 kp=integral-sum-rule d=3 section=integral-sum-rule-sec3
? Find the antiderivative of $\sqrt{x^3} + \dfrac{1}{\sqrt{x^3}}$, written as $a\,x^{5/2} + b\,x^{-1/2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{2}{5}
**Input:** $b$:
**Answer:** -2

**Solution:**
**Step:** Rewrite both terms as powers: $\sqrt{x^3} = x^{3/2}$ and $\dfrac{1}{\sqrt{x^3}} = x^{-3/2}$. By the sum rule we integrate each with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** For $x^{3/2}$ the new exponent is $\dfrac32 + 1 = \dfrac52$, so the integral is $\dfrac{x^{5/2}}{5/2} = \dfrac25x^{5/2}$ and $a = \dfrac25$.
**Step:** For $x^{-3/2}$ the new exponent is $-\dfrac32 + 1 = -\dfrac12$, so the integral is $\dfrac{x^{-1/2}}{-1/2} = -2x^{-1/2}$ and $b = -2$.
**Step:** Check: differentiating $-2x^{-1/2}$ gives $-2\cdot\left(-\dfrac12\right)x^{-3/2} = x^{-3/2}$, matching the second term.

---

:: id=integral-sum-rule-19 kp=integral-sum-rule d=3 section=integral-sum-rule-sec3
? Find the antiderivative of $\sqrt{x^7} + \dfrac{1}{\sqrt{x^7}}$, written as $a\,x^{9/2} + b\,x^{-5/2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{2}{9}
**Input:** $b$:
**Answer:** -\frac{2}{5}

**Solution:**
**Step:** Rewrite as powers: $\sqrt{x^7} = x^{7/2}$ and $\dfrac{1}{\sqrt{x^7}} = x^{-7/2}$. The sum rule lets us integrate each term with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** For $x^{7/2}$ the new exponent is $\dfrac72 + 1 = \dfrac92$, so the integral is $\dfrac{x^{9/2}}{9/2} = \dfrac29x^{9/2}$ and $a = \dfrac29$.
**Step:** For $x^{-7/2}$ the new exponent is $-\dfrac72 + 1 = -\dfrac52$, so the integral is $\dfrac{x^{-5/2}}{-5/2} = -\dfrac25x^{-5/2}$ and $b = -\dfrac25$.
**Step:** Check: differentiating $\dfrac29x^{9/2}$ gives $\dfrac29\cdot\dfrac92x^{7/2} = x^{7/2}$, matching the first term.

---

:: id=integral-sum-rule-20 kp=integral-sum-rule d=3 section=integral-sum-rule-sec3
? $\displaystyle\int \left(6x^5 + \sqrt[3]{x} - \dfrac{1}{\sqrt[3]{x^5}}\right)dx = a\,x^{6} + b\,x^{4/3} + c\,x^{-2/3} + C$. Find $a$, $b$ and $c$.

**Input:** $a$:
**Answer:** 1
**Input:** $b$:
**Answer:** \frac{3}{4}
**Input:** $c$:
**Answer:** \frac{3}{2}

**Solution:**
**Step:** Write each term as a power of $x$: $6x^5 + x^{1/3} - x^{-5/3}$. The sum and constant-factor rules then let us integrate each term with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $6\int x^5\,dx = 6\cdot\dfrac{x^6}{6} = x^6$, so $a = 1$.
**Step:** $\int x^{1/3}\,dx = \dfrac{x^{4/3}}{4/3} = \dfrac34x^{4/3}$, so $b = \dfrac34$.
**Step:** The new exponent for $x^{-5/3}$ is $-\dfrac53 + 1 = -\dfrac23$, so $\int x^{-5/3}\,dx = \dfrac{x^{-2/3}}{-2/3} = -\dfrac32x^{-2/3}$.
**Step:** The term has a minus sign in front, which flips it: $-\left(-\dfrac32x^{-2/3}\right) = +\dfrac32x^{-2/3}$, so $c = \dfrac32$.

---

:: id=integral-sum-rule-21 kp=integral-sum-rule d=4 section=integral-sum-rule-sec3
? $\displaystyle\int \left(8x^3 - \sqrt[4]{x} + \dfrac{1}{\sqrt[4]{x^5}}\right)dx = a\,x^{4} + b\,x^{5/4} + c\,x^{-1/4} + C$. Find $a$, $b$ and $c$.

**Input:** $a$:
**Answer:** 2
**Input:** $b$:
**Answer:** -\frac{4}{5}
**Input:** $c$:
**Answer:** -4

**Solution:**
**Step:** Rewrite every term as a power of $x$: $8x^3 - x^{1/4} + x^{-5/4}$. The sum rule integrates each term separately, using $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $8\int x^3\,dx = 8\cdot\dfrac{x^4}{4} = 2x^4$, so $a = 2$.
**Step:** For $x^{1/4}$ the new exponent is $\dfrac14 + 1 = \dfrac54$, so $\int x^{1/4}\,dx = \dfrac45x^{5/4}$. The term is subtracted, so the coefficient is $b = -\dfrac45$.
**Step:** For $x^{-5/4}$ the new exponent is $-\dfrac54 + 1 = -\dfrac14$, so $\int x^{-5/4}\,dx = \dfrac{x^{-1/4}}{-1/4} = -4x^{-1/4}$ and $c = -4$.
**Step:** Check the last two by differentiating: $-\dfrac45\cdot\dfrac54x^{1/4} = -x^{1/4}$ and $-4\cdot\left(-\dfrac14\right)x^{-5/4} = x^{-5/4}$.

---

:: id=integral-sum-rule-22 kp=integral-sum-rule d=4 section=integral-sum-rule-sec3
? $\displaystyle\int \left(3(\sqrt{x})^5 - 6x^2 + 2\right)dx = a\,x^{7/2} + b\,x^{3} + c\,x + C$. Find $a$, $b$ and $c$.

**Input:** $a$:
**Answer:** \frac{6}{7}
**Input:** $b$:
**Answer:** -2
**Input:** $c$:
**Answer:** 2

**Solution:**
**Step:** First rewrite the first term as a power: $(\sqrt{x})^5 = (x^{1/2})^5 = x^{5/2}$, so the integrand is $3x^{5/2} - 6x^2 + 2$. The sum and constant-factor rules then split the integral, and $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** The new exponent for $x^{5/2}$ is $\dfrac52 + 1 = \dfrac72$, so $\int x^{5/2}\,dx = \dfrac27x^{7/2}$.
**Step:** Multiply by the coefficient: $3\cdot\dfrac27 = \dfrac67$, so $a = \dfrac67$.
**Step:** $-6\int x^2\,dx = -6\cdot\dfrac{x^3}{3} = -2x^3$, so $b = -2$.
**Step:** $\int 2\,dx = 2x$, so $c = 2$. Check: $\dfrac67\cdot\dfrac72x^{5/2} = 3x^{5/2}$, matching the first term.

---

:: id=integral-sum-rule-23 kp=integral-sum-rule d=4 section=integral-sum-rule-sec3
? $\displaystyle\int \left(\dfrac{4}{\sqrt{x^3}} + 6\sqrt{x}\right)dx = a\,x^{-1/2} + b\,x^{3/2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -8
**Input:** $b$:
**Answer:** 4

**Solution:**
**Step:** Rewrite both terms as powers: $\dfrac{4}{\sqrt{x^3}} = 4x^{-3/2}$ and $6\sqrt{x} = 6x^{1/2}$. The sum and constant-factor rules let us integrate each with $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** For $x^{-3/2}$ the new exponent is $-\dfrac32 + 1 = -\dfrac12$, so $\int x^{-3/2}\,dx = \dfrac{x^{-1/2}}{-1/2} = -2x^{-1/2}$.
**Step:** Multiply by the coefficient: $4\cdot(-2)x^{-1/2} = -8x^{-1/2}$, so $a = -8$.
**Step:** For $x^{1/2}$ the integral is $\dfrac23x^{3/2}$, and $6\cdot\dfrac23 = 4$, so $b = 4$.
**Step:** Check: differentiating $-8x^{-1/2}$ gives $-8\cdot\left(-\dfrac12\right)x^{-3/2} = 4x^{-3/2}$, and differentiating $4x^{3/2}$ gives $6x^{1/2}$. Both terms match.

---

:: id=integral-sum-rule-24 kp=integral-sum-rule d=4 section=integral-sum-rule-sec3
? Which of the following statements are true?

I. $\displaystyle\int \left(\sqrt{x} + \dfrac{1}{\sqrt{x}}\right)dx = \dfrac23x^{3/2} + 2x^{1/2} + C$.

II. $\displaystyle\int \dfrac{1}{x^2}\,dx = -\dfrac{1}{x} + C$.

III. $\displaystyle\int \sqrt{x}\,dx = \dfrac{x^{3/2}}{2} + C$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The power rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ for $n \ne -1$: add $1$ to the exponent, then divide by the **new** exponent. Roots and reciprocals are rewritten as powers first. The sum rule lets us treat each term separately.
**Step:** Statement I: $\sqrt{x} = x^{1/2}$ gives $\dfrac{x^{3/2}}{3/2} = \dfrac23x^{3/2}$, and $\dfrac{1}{\sqrt{x}} = x^{-1/2}$ gives $\dfrac{x^{1/2}}{1/2} = 2x^{1/2}$. Both match. True.
**Step:** Statement II: $\dfrac{1}{x^2} = x^{-2}$, so the integral is $\dfrac{x^{-1}}{-1} = -\dfrac1x$. True.
**Step:** Statement III: the new exponent is $\dfrac32$, so we divide by $\dfrac32$, not by $2$. The correct answer is $\dfrac23x^{3/2}$. False.
**Step:** I and II are true and III is false, so the answer is option 3.

---

:: id=integral-sum-rule-25 kp=integral-sum-rule d=5 section=integral-sum-rule-sec3
? $\displaystyle\int \left(10\sqrt[5]{x^3} - \dfrac{3}{\sqrt[5]{x^3}} + 4x^4\right)dx = a\,x^{8/5} + b\,x^{2/5} + c\,x^{5} + C$. Find $a$, $b$ and $c$.

**Input:** $a$:
**Answer:** \frac{25}{4}
**Input:** $b$:
**Answer:** -\frac{15}{2}
**Input:** $c$:
**Answer:** \frac{4}{5}

**Solution:**
**Step:** Rewrite every term as a power of $x$: $\sqrt[5]{x^3} = x^{3/5}$ and $\dfrac{1}{\sqrt[5]{x^3}} = x^{-3/5}$. The integrand becomes $10x^{3/5} - 3x^{-3/5} + 4x^4$. The sum and constant-factor rules split it, and each power uses $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** For $x^{3/5}$ the new exponent is $\dfrac35 + 1 = \dfrac85$, so $\int x^{3/5}\,dx = \dfrac{x^{8/5}}{8/5} = \dfrac58x^{8/5}$.
**Step:** Multiply by the coefficient: $10\cdot\dfrac58 = \dfrac{50}{8} = \dfrac{25}{4}$, so $a = \dfrac{25}{4}$.
**Step:** For $x^{-3/5}$ the new exponent is $-\dfrac35 + 1 = \dfrac25$, so $\int x^{-3/5}\,dx = \dfrac{x^{2/5}}{2/5} = \dfrac52x^{2/5}$. With the coefficient $-3$ this is $-\dfrac{15}{2}x^{2/5}$, so $b = -\dfrac{15}{2}$.
**Step:** $4\int x^4\,dx = 4\cdot\dfrac{x^5}{5} = \dfrac45x^5$, so $c = \dfrac45$.
**Step:** Check by differentiating each part: $\dfrac{25}{4}\cdot\dfrac85 = 10$ for the exponent $\dfrac35$, $-\dfrac{15}{2}\cdot\dfrac25 = -3$ for the exponent $-\dfrac35$, and $\dfrac45\cdot5 = 4$ for $x^4$. All three match the integrand.

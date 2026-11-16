:: id=product-rule-01 kp=product-rule d=1 section=product-rule-sec1
? **From Stewart §2.4 #1.** Differentiate $f(x) = x^2\sin x$.

**Answer:** 2x\sin x+x^2\cos x

**Solution:**
**Step:** This is a product of $x^2$ and $\sin x$, which cannot be multiplied out, so use the Product Rule $(fg)' = f'g + fg'$.
**Step:** With $f = x^2$ and $g = \sin x$: $f' = 2x$ and $g' = \cos x$.
**Step:** So $f'(x) = 2x\sin x + x^2\cos x$. Multiplying the derivatives, $2x\cos x$, would lose a whole term.

---

:: id=product-rule-02 kp=product-rule d=2 section=product-rule-sec1
? **From Stewart §6.2 #33.** Differentiate $y = (3x^2 - 5x)e^x$.

**Answer:** e^x(3x^2+x-5)

**Solution:**
**Step:** Use the Product Rule with $f = 3x^2 - 5x$ and $g = e^x$, whose derivatives are $f' = 6x - 5$ and $g' = e^x$.
**Step:** $y' = (6x - 5)e^x + (3x^2 - 5x)e^x$.
**Step:** Factor out $e^x$ and collect: $y' = e^x(3x^2 - 5x + 6x - 5) = e^x(3x^2 + x - 5)$.

---

:: id=product-rule-03 kp=product-rule d=2 section=product-rule-sec1
? **From Stewart §2.3 #25.** Differentiate $F(x) = (5x^2 - 2)(x^3 + 3x)$, and give the answer expanded.

**Answer:** 25x^4+39x^2-6

**Solution:**
**Step:** Product Rule with $f = 5x^2 - 2$ (so $f' = 10x$) and $g = x^3 + 3x$ (so $g' = 3x^2 + 3$).
**Step:** $F' = 10x(x^3 + 3x) + (5x^2 - 2)(3x^2 + 3) = 10x^4 + 30x^2 + 15x^4 + 15x^2 - 6x^2 - 6$.
**Step:** Collect like terms: $25x^4 + 39x^2 - 6$. Expanding $F$ first ($5x^5 + 13x^3 - 6x$) and using the power rule gives the same answer, a good check.

---

:: id=product-rule-04 kp=product-rule d=3 section=product-rule-sec1
? **From Stewart §2.4 #10.** Differentiate $y = \sin\theta\cos\theta$.

**Answer:** \cos^2\theta-\sin^2\theta

**Solution:**
**Step:** A product of two functions of $\theta$: use the Product Rule with $f = \sin\theta$ and $g = \cos\theta$.
**Step:** Their derivatives are $f' = \cos\theta$ and $g' = -\sin\theta$.
**Step:** So $y' = \cos\theta \cdot \cos\theta + \sin\theta \cdot (-\sin\theta) = \cos^2\theta - \sin^2\theta$.
**Step:** This equals $\cos 2\theta$, which matches $\sin\theta\cos\theta = \frac12\sin 2\theta$ differentiated with the chain rule later.

---

:: id=product-rule-05 kp=product-rule d=3 section=product-rule-sec1
? **From Stewart §2.4 #7.** Differentiate $y = c\cos t + t^2\sin t$, where $c$ is a constant.

**Answer:** -c\sin t+2t\sin t+t^2\cos t

**Solution:**
**Step:** Treat the two terms separately (sum rule). The first is a constant times $\cos t$, so its derivative is $-c\sin t$.
**Step:** The second is a product, $t^2 \cdot \sin t$: by the Product Rule its derivative is $2t\sin t + t^2\cos t$.
**Step:** Add: $y' = -c\sin t + 2t\sin t + t^2\cos t$.
**Step:** The constant $c$ is just a coefficient; it does not need the Product Rule.

---

:: id=product-rule-06 kp=product-rule d=4 section=product-rule-sec1
? **From Stewart §2.4 #15.** Differentiate $f(\theta) = \theta\cos\theta\sin\theta$.

**Answer:** \cos\theta\sin\theta-\theta\sin^2\theta+\theta\cos^2\theta

**Solution:**
**Step:** Three factors: use $(fgh)' = f'gh + fg'h + fgh'$, differentiating one factor at a time while keeping the others.
**Step:** Differentiate $\theta$: $1 \cdot \cos\theta\sin\theta$.
**Step:** Differentiate $\cos\theta$: $\theta \cdot (-\sin\theta) \cdot \sin\theta = -\theta\sin^2\theta$.
**Step:** Differentiate $\sin\theta$: $\theta\cos\theta \cdot \cos\theta = \theta\cos^2\theta$.
**Step:** So $f'(\theta) = \cos\theta\sin\theta - \theta\sin^2\theta + \theta\cos^2\theta$.

---

:: id=product-rule-07 kp=product-rule d=2 section=product-rule-sec2
? **From Stewart §2.3 #69.** Suppose $f(5) = 1$, $f'(5) = 6$, $g(5) = -3$ and $g'(5) = 2$. Find $(fg)'(5)$.

**Answer:** -16

**Solution:**
**Step:** The Product Rule works at a single point: $(fg)'(5) = f'(5)g(5) + f(5)g'(5)$, using only the values and slopes at $5$.
**Step:** Substitute the given values: the first product is $f'(5)g(5) = 6 \cdot (-3) = -18$, the second is $f(5)g'(5) = 1 \cdot 2 = 2$.
**Step:** Add them: $-18 + 2 = -16$. Multiplying the two slopes, $6 \cdot 2 = 12$, is the classic wrong shortcut.

---

:: id=product-rule-08 kp=product-rule d=3 section=product-rule-sec2
? **From Stewart §2.3 #70.** Suppose $f(4) = 2$, $g(4) = 5$, $f'(4) = 6$ and $g'(4) = -3$. Find $h'(4)$ for $h(x) = 3f(x) + 8g(x)$.

**Answer:** -6

**Solution:**
**Step:** This is a sum of constant multiples, so no Product Rule is needed: $h' = 3f' + 8g'$ by the linear rules.
**Step:** At $x = 4$: $h'(4) = 3f'(4) + 8g'(4)$.
**Step:** Substitute: $3 \cdot 6 + 8 \cdot (-3) = 18 - 24 = -6$.
**Step:** The values $f(4)$ and $g(4)$ are not needed here; they would be for a product such as $fg$.

---

:: id=product-rule-09 kp=product-rule d=4 section=product-rule-sec2
? **From Stewart §2.3 #94.** A store's revenue is $R(p) = pf(p)$, where $f(p)$ is the number of units sold at price $p$. If $f(20) = 10\,000$ and $f'(20) = -350$, find $R'(20)$.

**Answer:** 3000

**Solution:**
**Step:** Revenue is a product of the price $p$ and the quantity $f(p)$, so by the Product Rule $R'(p) = 1 \cdot f(p) + p f'(p)$.
**Step:** At $p = 20$: $R'(20) = f(20) + 20f'(20)$.
**Step:** Substitute: $10\,000 + 20 \cdot (-350) = 10\,000 - 7000 = 3000$.
**Step:** Interpretation: at a price of $\$20$, raising the price by $\$1$ increases revenue by about $\$3000$, even though fewer units sell.

---

:: id=product-rule-10 kp=product-rule d=3 section=product-rule-sec2
? **From Stewart §2.3 #75.** Let $g$ be a differentiable function and $y = xg(x)$. Which formula is $y'$?

1. $g'(x)$
2. $g(x) + xg'(x)$
3. $xg'(x)$
4. $g(x)g'(x)$
5. $1 + g'(x)$

**Correct:** 2

**Solution:**
**Step:** $y$ is the product of $x$ and $g(x)$, so use the Product Rule with $f = x$ (derivative $1$) and $g$.
**Step:** $y' = 1 \cdot g(x) + x \cdot g'(x)$.
**Step:** So $y' = g(x) + xg'(x)$: the first term comes from differentiating $x$, the second from differentiating $g$.
**Step:** Option 3 forgets the term where $x$ is differentiated; option 5 adds the derivatives instead of using the rule.

---

:: id=product-rule-11 kp=product-rule d=5 section=product-rule-sec1
? **From Stewart §2.3 #87(c).** Use the Product Rule for three factors to find $\dfrac{d}{dx}\big[f(x)\big]^3$ for a differentiable $f$.

1. $3[f(x)]^2$
2. $3[f(x)]^2 f'(x)$
3. $[f'(x)]^3$
4. $3f(x)f'(x)$
5. $3[f'(x)]^2$

**Correct:** 2

**Solution:**
**Step:** Write the cube as a product of three equal factors: $[f(x)]^3 = f \cdot f \cdot f$.
**Step:** The three-factor rule $(fgh)' = f'gh + fg'h + fgh'$ gives $f'ff + ff'f + fff'$.
**Step:** All three terms equal $f^2f'$, so the sum is $3[f(x)]^2 f'(x)$.
**Step:** This is the first glimpse of the chain rule: the power rule for $u^3$ gives $3u^2$, and then we multiply by $u' = f'(x)$.
**Step:** Check with $f(x) = x$: $(x^3)' = 3x^2 \cdot 1$ ✓.

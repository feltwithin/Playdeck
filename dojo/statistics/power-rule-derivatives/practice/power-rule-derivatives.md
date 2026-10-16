:: id=power-rule-derivatives-01 kp=power-rule-derivatives d=1 section=power-rule-derivatives-sec1
? Find $f'(x)$ when $f(x) = x^7$.

**Answer:** 7x^6

**Solution:**
**Step:** The power rule says that if $f(x) = x^n$ then $f'(x) = n\,x^{n-1}$: the exponent comes down as a factor, and the exponent drops by $1$. The function is a single power of $x$, so this is the rule to use.
**Step:** The exponent is $n = 7$, so the new exponent is $n - 1 = 6$.
**Step:** Put the $7$ in front: $f'(x) = 7x^6$. Check: the factor is the old exponent and the new exponent is one less.

---

:: id=power-rule-derivatives-02 kp=power-rule-derivatives d=1 section=power-rule-derivatives-sec1
? Find $f'(x)$ when $f(x) = x^{12}$.

**Answer:** 12x^{11}

**Solution:**
**Step:** Recall the power rule: $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$. It applies because $f$ is one power of $x$, however large the exponent.
**Step:** Here $n = 12$, so the new exponent is $12 - 1 = 11$.
**Step:** The derivative is $f'(x) = 12x^{11}$. The $12$ in front is the old exponent, and $11$ is the new one.

---

:: id=power-rule-derivatives-03 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec1
? Let $f(x) = x^3$. Find the slope of the graph of $f$ at $x = 2$, that is $f'(2)$.

**Answer:** 12

**Solution:**
**Step:** The slope of the graph at a point is the derivative there. So first find the derivative function with the power rule, $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$, and only then substitute $x = 2$.
**Step:** With $n = 3$, we get $f'(x) = 3x^2$.
**Step:** Substitute $x = 2$: $f'(2) = 3\cdot 2^2 = 3\cdot 4 = 12$.
**Step:** Check: substituting $2$ before differentiating, $f(2) = 8$, would give $8' = 0$, which is wrong. Differentiate first, then substitute.

---

:: id=power-rule-derivatives-04 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec1
? Which statements are true?

I. $\dfrac{d}{dx}\left(x^6\right) = 6x^5$.

II. $\dfrac{d}{dx}\left(x^6\right) = \dfrac{x^7}{7}$.

III. $\dfrac{d}{dx}\left(x^4\right) = 4x^3$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The power rule is $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$: the exponent comes down as a factor and then drops by $1$. Test each statement against it.
**Step:** Statement I: with $n = 6$ the rule gives $6x^5$. I is true.
**Step:** Statement II: $\dfrac{x^7}{7}$ raises the exponent and divides, which is what we do when we integrate, not when we differentiate. The derivative of $x^6$ is $6x^5$, so II is false.
**Step:** Statement III: with $n = 4$ the rule gives $4x^3$. III is true. So I and III are true and II is false: option 4.

---

:: id=power-rule-derivatives-05 kp=power-rule-derivatives d=1 section=power-rule-derivatives-sec2
? Find the derivative of $f(x) = \dfrac{1}{x^5}$.

**Answer:** -\frac{5}{x^6}

**Solution:**
**Step:** The power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ needs a power of $x$. The function is a reciprocal, and a reciprocal is a negative power: $\dfrac{1}{x^k} = x^{-k}$.
**Step:** So $f(x) = x^{-5}$ and $n = -5$. The new exponent is $-5 - 1 = -6$.
**Step:** $f'(x) = -5x^{-6} = -\dfrac{5}{x^6}$. Check: the function is decreasing for $x > 0$, and the derivative is negative there.

---

:: id=power-rule-derivatives-06 kp=power-rule-derivatives d=1 section=power-rule-derivatives-sec2
? Find the derivative of $f(x) = \dfrac{1}{x^8}$.

**Answer:** -\frac{8}{x^9}

**Solution:**
**Step:** Rewrite the reciprocal as a negative power so that the power rule applies: $\dfrac{1}{x^8} = x^{-8}$, so $n = -8$.
**Step:** The rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ brings the $-8$ down and lowers the exponent to $-8 - 1 = -9$.
**Step:** $f'(x) = -8x^{-9} = -\dfrac{8}{x^9}$. The exponent gets more negative, not less.

---

:: id=power-rule-derivatives-07 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec2
? Find $f'(x)$ when $f(x) = x^{-3}$.

**Answer:** -3x^{-4}

**Solution:**
**Step:** The power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ holds for negative exponents too. Here the function is already a power, with $n = -3$.
**Step:** The factor in front is $n = -3$. The new exponent is $n - 1 = -3 - 1 = -4$.
**Step:** So $f'(x) = -3x^{-4}$, which can also be written $-\dfrac{3}{x^4}$. A common slip is $-3 + 1 = -2$; the exponent drops by $1$, it does not rise.

---

:: id=power-rule-derivatives-08 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec2
? Find $\dfrac{dy}{dt}$ when $y = \dfrac{1}{t^6}$.

**Answer:** -\frac{6}{t^7}

**Solution:**
**Step:** The letter does not matter: $\dfrac{dy}{dt}$ means differentiate with respect to $t$, and the power rule reads $\dfrac{d}{dt}\left(t^n\right) = n\,t^{n-1}$.
**Step:** Rewrite the reciprocal as a power, $y = t^{-6}$, so $n = -6$.
**Step:** Bring the $-6$ down and subtract $1$ from the exponent: $\dfrac{dy}{dt} = -6t^{-7} = -\dfrac{6}{t^7}$.

---

:: id=power-rule-derivatives-09 kp=power-rule-derivatives d=3 section=power-rule-derivatives-sec2
? Find $f'(x)$ when $f(x) = \dfrac{1}{x}$. Write your answer as a power of $x$.

**Answer:** -x^{-2}

**Solution:**
**Step:** Recall $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$, valid for every exponent $n$. First rewrite the reciprocal as a power: $\dfrac{1}{x} = x^{-1}$, so $n = -1$.
**Step:** The factor in front is $-1$, and the new exponent is $-1 - 1 = -2$.
**Step:** So $f'(x) = -1\cdot x^{-2} = -x^{-2}$, or $-\dfrac{1}{x^2}$.
**Step:** Check: $\dfrac1x$ is decreasing for $x > 0$, and $-\dfrac{1}{x^2}$ is negative. Notice the factor $-1$ is easy to lose, since multiplying by $-1$ only changes the sign.

---

:: id=power-rule-derivatives-10 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = \sqrt{x^3}$.

**Answer:** \frac{3}{2}x^{1/2}

**Solution:**
**Step:** The power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ works for fractional $n$, but a root must be written as a power first: $\sqrt[m]{x^k} = x^{k/m}$.
**Step:** $\sqrt{x^3} = x^{3/2}$, so $n = \dfrac32$.
**Step:** The new exponent is $\dfrac32 - 1 = \dfrac12$, so $\dfrac{dy}{dx} = \dfrac32\,x^{1/2}$, which is $\dfrac32\sqrt{x}$.

---

:: id=power-rule-derivatives-11 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = \sqrt[3]{x}$.

**Answer:** \frac{1}{3}x^{-2/3}

**Solution:**
**Step:** A root is a fractional power, $\sqrt[m]{x} = x^{1/m}$, so write $y = x^{1/3}$ and use $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ with $n = \dfrac13$.
**Step:** The new exponent is $\dfrac13 - 1 = \dfrac13 - \dfrac33 = -\dfrac23$.
**Step:** So $\dfrac{dy}{dx} = \dfrac13\,x^{-2/3} = \dfrac{1}{3\sqrt[3]{x^2}}$.

---

:: id=power-rule-derivatives-12 kp=power-rule-derivatives d=4 section=power-rule-derivatives-sec3
? Let $f(x) = \sqrt[3]{x^2}$. Find the slope of its graph at $x = 8$, that is $f'(8)$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The slope at a point is the derivative there, so differentiate first with the power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$, then substitute. The function is a root, so write it as a power.
**Step:** $f(x) = x^{2/3}$, so $n = \dfrac23$ and the new exponent is $\dfrac23 - 1 = -\dfrac13$. Hence $f'(x) = \dfrac23\,x^{-1/3}$.
**Step:** Substitute $x = 8$. Since $8^{1/3} = 2$, we get $8^{-1/3} = \dfrac12$.
**Step:** So $f'(8) = \dfrac23\cdot\dfrac12 = \dfrac13$.
**Step:** Check: the function rises, so a positive slope is expected, and it is small because the graph flattens as $x$ grows.

---

:: id=power-rule-derivatives-13 kp=power-rule-derivatives d=3 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = \sqrt[4]{x^5}$.

**Answer:** \frac{5}{4}x^{1/4}

**Solution:**
**Step:** Recall $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$. To use it, write the root as a power with $\sqrt[m]{x^k} = x^{k/m}$.
**Step:** $y = x^{5/4}$, so $n = \dfrac54$.
**Step:** The new exponent is $\dfrac54 - 1 = \dfrac14$.
**Step:** So $\dfrac{dy}{dx} = \dfrac54\,x^{1/4}$. The exponent stays positive because the original exponent was bigger than $1$.

---

:: id=power-rule-derivatives-14 kp=power-rule-derivatives d=3 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = \dfrac{1}{\sqrt{x}}$.

**Answer:** -\frac{1}{2}x^{-3/2}

**Solution:**
**Step:** The function is a reciprocal of a root. Two rewrites are needed before the power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ can be used: $\sqrt{x} = x^{1/2}$ and $\dfrac{1}{x^k} = x^{-k}$.
**Step:** Together, $y = x^{-1/2}$, so $n = -\dfrac12$.
**Step:** The new exponent is $-\dfrac12 - 1 = -\dfrac32$.
**Step:** So $\dfrac{dy}{dx} = -\dfrac12\,x^{-3/2} = -\dfrac{1}{2x^{3/2}}$. Check: $y$ decreases for $x > 0$, and the derivative is negative.

---

:: id=power-rule-derivatives-15 kp=power-rule-derivatives d=3 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = \sqrt[5]{x^3}$.

**Answer:** \frac{3}{5}x^{-2/5}

**Solution:**
**Step:** Rewrite the root as a power, $\sqrt[m]{x^k} = x^{k/m}$, so that $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ applies.
**Step:** $y = x^{3/5}$, so $n = \dfrac35$.
**Step:** The new exponent is $\dfrac35 - 1 = \dfrac35 - \dfrac55 = -\dfrac25$.
**Step:** So $\dfrac{dy}{dx} = \dfrac35\,x^{-2/5}$. The exponent turns negative because the original exponent was less than $1$.

---

:: id=power-rule-derivatives-16 kp=power-rule-derivatives d=4 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = \dfrac{1}{\sqrt[3]{x^4}}$.

**Answer:** -\frac{4}{3}x^{-7/3}

**Solution:**
**Step:** The power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ needs one power of $x$. The function has a root and a reciprocal, and both rewrites are needed: $\sqrt[m]{x^k} = x^{k/m}$ and $\dfrac{1}{x^k} = x^{-k}$.
**Step:** $\sqrt[3]{x^4} = x^{4/3}$, so $y = \dfrac{1}{x^{4/3}} = x^{-4/3}$ and $n = -\dfrac43$.
**Step:** The new exponent is $-\dfrac43 - 1 = -\dfrac43 - \dfrac33 = -\dfrac73$.
**Step:** So $\dfrac{dy}{dx} = -\dfrac43\,x^{-7/3}$.
**Step:** Check: $y$ decreases for $x > 0$, and the derivative is negative. The exponent moved away from $0$, as it always does for a negative exponent.

---

:: id=power-rule-derivatives-17 kp=power-rule-derivatives d=4 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = \dfrac{x}{\sqrt[3]{x}}$.

**Answer:** \frac{2}{3}x^{-1/3}

**Solution:**
**Step:** The function is a quotient of powers of $x$. Rewrite it as a single power before differentiating, because the power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ needs one power. The tool is $\dfrac{x^a}{x^b} = x^{a-b}$.
**Step:** Since $\sqrt[3]{x} = x^{1/3}$, we get $y = \dfrac{x^1}{x^{1/3}} = x^{1 - 1/3} = x^{2/3}$, so $n = \dfrac23$.
**Step:** The new exponent is $\dfrac23 - 1 = -\dfrac13$.
**Step:** So $\dfrac{dy}{dx} = \dfrac23\,x^{-1/3}$.
**Step:** Check by a second route: $\dfrac{x}{\sqrt[3]{x}} = \sqrt[3]{x^2}$, which is the function we differentiated in the lesson, and this is its known derivative.

---

:: id=power-rule-derivatives-18 kp=power-rule-derivatives d=4 section=power-rule-derivatives-sec3
? Find $\dfrac{dy}{dx}$ when $y = x^2\sqrt{x}$.

**Answer:** \frac{5}{2}x^{3/2}

**Solution:**
**Step:** The function is a product of powers of $x$, so combine them into a single power before using $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$. When we multiply powers of the same base, the exponents add: $x^a\cdot x^b = x^{a+b}$.
**Step:** With $\sqrt{x} = x^{1/2}$, we get $y = x^2\cdot x^{1/2} = x^{5/2}$, so $n = \dfrac52$.
**Step:** The new exponent is $\dfrac52 - 1 = \dfrac32$.
**Step:** So $\dfrac{dy}{dx} = \dfrac52\,x^{3/2}$. Note that the exponents must be added, not multiplied: $2 + \dfrac12$, not $2\cdot\dfrac12$.

---

:: id=power-rule-derivatives-19 kp=power-rule-derivatives d=1 section=power-rule-derivatives-sec4
? Find $f'(x)$ when $f(x) = \pi$.

**Answer:** 0

**Solution:**
**Step:** The derivative of a constant function is $0$: $\dfrac{d}{dx}(k) = 0$ for any number $k$. The graph of a constant function is a horizontal line, and a horizontal line has slope $0$.
**Step:** $\pi$ is a fixed number with no $x$ in it, so $f(x) = \pi$ is constant.
**Step:** Therefore $f'(x) = 0$, with no power rule needed.

---

:: id=power-rule-derivatives-20 kp=power-rule-derivatives d=1 section=power-rule-derivatives-sec4
? Find $f'(x)$ when $f(x) = -4$.

**Answer:** 0

**Solution:**
**Step:** For any constant $k$, $\dfrac{d}{dx}(k) = 0$, because the graph $y = k$ is a horizontal line with slope $0$ everywhere.
**Step:** The function $f(x) = -4$ has no $x$ in it, so it is constant, with $k = -4$. The sign does not matter.
**Step:** Hence $f'(x) = 0$, as for every constant.

---

:: id=power-rule-derivatives-21 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec4
? Find $f'(x)$ when $f(x) = 5^3$.

**Answer:** 0

**Solution:**
**Step:** Be careful: the power rule is for $x^n$, a variable raised to a number. Here the base is the number $5$ and the exponent is the number $3$, so there is no variable at all.
**Step:** Evaluate it: $5^3 = 125$, so $f(x) = 125$ is a constant function.
**Step:** The derivative of a constant is $0$, so $f'(x) = 0$. Using the power rule here, as if the answer were $3\cdot 5^2 = 75$, would be wrong.

---

:: id=power-rule-derivatives-22 kp=power-rule-derivatives d=2 section=power-rule-derivatives-sec5
? Find $f'(x)$ when $f(x) = 7x^2$.

**Answer:** 14x

**Solution:**
**Step:** A constant factor stays in front when we differentiate: $\dfrac{d}{dx}\bigl(c\,f(x)\bigr) = c\,f'(x)$. Here $c = 7$ and the other factor is $x^2$.
**Step:** The power rule gives $\dfrac{d}{dx}\left(x^2\right) = 2x$.
**Step:** Multiply by the constant: $f'(x) = 7\cdot 2x = 14x$.

---

:: id=power-rule-derivatives-23 kp=power-rule-derivatives d=3 section=power-rule-derivatives-sec5
? Find $f'(x)$ when $f(x) = x^3 + x^2$.

**Answer:** 3x^2+2x

**Solution:**
**Step:** The derivative of a sum is the sum of the derivatives: $\dfrac{d}{dx}\bigl(f(x) + g(x)\bigr) = f'(x) + g'(x)$. So differentiate each term with the power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ and add.
**Step:** The first term: $\dfrac{d}{dx}\left(x^3\right) = 3x^2$.
**Step:** The second term: $\dfrac{d}{dx}\left(x^2\right) = 2x$.
**Step:** Add the two derivatives: $f'(x) = 3x^2 + 2x$. A common slip is to differentiate only one term, or to multiply the derivatives instead of adding them.

---

:: id=power-rule-derivatives-24 kp=power-rule-derivatives d=3 section=power-rule-derivatives-sec5
? Find $f'(x)$ when $f(x) = 4x^5 - 3x + 9$.

**Answer:** 20x^4-3

**Solution:**
**Step:** Differentiate term by term. The rules are $\dfrac{d}{dx}\bigl(c\,x^n\bigr) = c\,n\,x^{n-1}$ and $\dfrac{d}{dx}(k) = 0$ for a constant $k$.
**Step:** $\dfrac{d}{dx}\left(4x^5\right) = 4\cdot 5x^4 = 20x^4$.
**Step:** $\dfrac{d}{dx}(-3x) = -3$, since $x = x^1$ has derivative $1\cdot x^0 = 1$. The constant $9$ has derivative $0$.
**Step:** Add the pieces: $f'(x) = 20x^4 - 3$. The constant term disappears, and the $x$ term leaves just its coefficient.

---

:: id=power-rule-derivatives-25 kp=power-rule-derivatives d=4 section=power-rule-derivatives-sec5
? Find $\dfrac{dy}{dx}$ when $y = 2\sqrt{x} + \dfrac{6}{x}$.

**Answer:** x^{-1/2}-6x^{-2}

**Solution:**
**Step:** The function is a sum, so differentiate each term, keeping the constant factors in front. Before using $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$, rewrite both terms as powers: $\sqrt{x} = x^{1/2}$ and $\dfrac{1}{x} = x^{-1}$.
**Step:** So $y = 2x^{1/2} + 6x^{-1}$.
**Step:** The first term: $2\cdot\dfrac12\,x^{-1/2} = x^{-1/2}$. The $2$ and the $\dfrac12$ cancel.
**Step:** The second term: $6\cdot(-1)\,x^{-2} = -6x^{-2}$.
**Step:** Add them: $\dfrac{dy}{dx} = x^{-1/2} - 6x^{-2}$, which is $\dfrac{1}{\sqrt{x}} - \dfrac{6}{x^2}$.

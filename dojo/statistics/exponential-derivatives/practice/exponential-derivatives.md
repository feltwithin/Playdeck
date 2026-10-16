:: id=exponential-derivatives-01 kp=exponential-derivatives d=1 section=exponential-derivatives-sec1
? Given $f(x) = 8e^x + \ln 6$, find $f'(x)$.

**Answer:** 8e^x

**Solution:**
**Step:** Use $\dfrac{d}{dx}\left(e^x\right) = e^x$, keep constant factors in front, and differentiate a sum term by term.
**Step:** $\ln 6$ is a number with no $x$, so it is a constant and its derivative is $0$.
**Step:** The first term gives $8e^x$, so $f'(x) = 8e^x + 0 = 8e^x$.

---

:: id=exponential-derivatives-02 kp=exponential-derivatives d=1 section=exponential-derivatives-sec1
? Given $f(x) = \ln 3 - 5e^x$, find $f'(x)$.

**Answer:** -5e^x

**Solution:**
**Step:** The rules are $\dfrac{d}{dx}\left(e^x\right) = e^x$ and $\dfrac{d}{dx}(k) = 0$ for a constant $k$. A constant factor stays in front.
**Step:** $\ln 3$ is a constant, so it contributes $0$.
**Step:** The term $-5e^x$ keeps its factor, so $f'(x) = -5e^x$.

---

:: id=exponential-derivatives-03 kp=exponential-derivatives d=2 section=exponential-derivatives-sec1
? Given $f(x) = e^x + \pi$, find $f'(x)$.

**Answer:** e^x

**Solution:**
**Step:** Differentiate each term. $\dfrac{d}{dx}\left(e^x\right) = e^x$, because slope equals height for this function.
**Step:** $\pi$ is a number, not a function of $x$, so its derivative is $0$ (the graph of a constant is a horizontal line).
**Step:** Adding, $f'(x) = e^x$. The function and its derivative are the same.

---

:: id=exponential-derivatives-04 kp=exponential-derivatives d=2 section=exponential-derivatives-sec1
? Given $f(x) = \sqrt{2} + 6e^x$, find $f'(x)$.

**Answer:** 6e^x

**Solution:**
**Step:** The derivative of a sum is the sum of the derivatives. $\sqrt{2}$ has no $x$, so it is a constant and contributes $0$.
**Step:** For $6e^x$ the factor $6$ stays and $\dfrac{d}{dx}\left(e^x\right) = e^x$, so the derivative is $6e^x$.
**Step:** Adding the two pieces, $f'(x) = 6e^x + 0 = 6e^x$.

---

:: id=exponential-derivatives-05 kp=exponential-derivatives d=2 section=exponential-derivatives-sec1
? Which statements are true?

I. $\dfrac{d}{dx}\left(e^x\right) = e^x$.

II. $\dfrac{d}{dx}\left(\ln 5\right) = \dfrac{1}{5}$.

III. $\dfrac{d}{dx}\left(4e^x + \ln 5\right) = 4e^x$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The rules are $\dfrac{d}{dx}\left(e^x\right) = e^x$, and $\dfrac{d}{dx}(k) = 0$ for any constant $k$. Check each statement against them.
**Step:** Statement I is the basic rule, so it is true.
**Step:** Statement II applies $\dfrac{d}{dx}\ln x = \dfrac1x$ to a number. But $\ln 5$ is a constant, so its derivative is $0$, not $\dfrac15$. II is false.
**Step:** Statement III: the constant $\ln 5$ drops out and $4e^x$ stays, so III is true. I and III are true: option 4.

---

:: id=exponential-derivatives-06 kp=exponential-derivatives d=2 section=exponential-derivatives-sec1
? Given $f(x) = -3e^x - 8$, find $f'(x)$.

**Answer:** -3e^x

**Solution:**
**Step:** Differentiate term by term. A constant factor stays in front, so $\dfrac{d}{dx}\left(-3e^x\right) = -3e^x$.
**Step:** The term $-8$ is a constant with derivative $0$.
**Step:** So $f'(x) = -3e^x$. The negative sign stays with the factor.

---

:: id=exponential-derivatives-07 kp=exponential-derivatives d=3 section=exponential-derivatives-sec1
? Given $f(x) = \dfrac{e^x}{4} + \ln 10$, find $f'(x)$.

**Answer:** \frac{e^x}{4}

**Solution:**
**Step:** Rewrite the first term as a constant multiple of $e^x$: $\dfrac{e^x}{4} = \dfrac14\,e^x$. The constant factor $\dfrac14$ stays in front.
**Step:** $\dfrac{d}{dx}\left(\dfrac14 e^x\right) = \dfrac14 e^x$, and $\ln 10$ is a constant, so its derivative is $0$.
**Step:** Therefore $f'(x) = \dfrac{e^x}{4}$.
**Step:** Check: the answer is the original exponential term, since the constant drops out and the factor $\dfrac14$ is unchanged.

---

:: id=exponential-derivatives-08 kp=exponential-derivatives d=1 section=exponential-derivatives-sec2
? Given $f(x) = 4e^x + 3x^2 - 7$, find $f'(x)$.

**Answer:** 4e^x+6x

**Solution:**
**Step:** Sort the terms. $4e^x$ has $x$ in the exponent, so it uses $\dfrac{d}{dx}\left(e^x\right) = e^x$. $3x^2$ is a power of $x$, so it uses $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$.
**Step:** The terms give $4e^x$ and $3\cdot 2x = 6x$. The constant $-7$ gives $0$.
**Step:** Adding the pieces, $f'(x) = 4e^x + 6x$. The exponential term kept its $e^x$.

---

:: id=exponential-derivatives-09 kp=exponential-derivatives d=2 section=exponential-derivatives-sec2
? Given $f(x) = 6e^x - x^3$, find $f'(x)$.

**Answer:** 6e^x-3x^2

**Solution:**
**Step:** One term has $x$ in the exponent and the other has $x$ in the base. Use $\dfrac{d}{dx}\left(e^x\right) = e^x$ for the first and the power rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ for the second.
**Step:** $\dfrac{d}{dx}\left(6e^x\right) = 6e^x$ and $\dfrac{d}{dx}\left(x^3\right) = 3x^2$.
**Step:** Keeping the minus sign, $f'(x) = 6e^x - 3x^2$.

---

:: id=exponential-derivatives-10 kp=exponential-derivatives d=2 section=exponential-derivatives-sec2
? Given $f(x) = 2e^x + 5x^3 - 4x + 7$, find $f'(x)$.

**Answer:** 2e^x+15x^2-4

**Solution:**
**Step:** Differentiate each of the four terms with the rule for its type: exponential, power, power, constant.
**Step:** $\dfrac{d}{dx}\left(2e^x\right) = 2e^x$. $\dfrac{d}{dx}\left(5x^3\right) = 5\cdot 3x^2 = 15x^2$. $\dfrac{d}{dx}(-4x) = -4$. $\dfrac{d}{dx}(7) = 0$.
**Step:** Adding the pieces, $f'(x) = 2e^x + 15x^2 - 4$.

---

:: id=exponential-derivatives-11 kp=exponential-derivatives d=2 section=exponential-derivatives-sec2
? Given $f(x) = 7e^x - 3x^2 + 8x - 15$, find $f'(x)$.

**Answer:** 7e^x-6x+8

**Solution:**
**Step:** Treat each term separately: the exponential term uses $\dfrac{d}{dx}\left(e^x\right) = e^x$, the others use the power rule or the constant rule.
**Step:** $\dfrac{d}{dx}\left(7e^x\right) = 7e^x$, $\dfrac{d}{dx}\left(-3x^2\right) = -6x$, $\dfrac{d}{dx}(8x) = 8$ and $\dfrac{d}{dx}(-15) = 0$.
**Step:** So $f'(x) = 7e^x - 6x + 8$. Check: the exponential term is unchanged except for its coefficient, and every power term lost one degree.

---

:: id=exponential-derivatives-12 kp=exponential-derivatives d=3 section=exponential-derivatives-sec2
? Given $f(x) = 4e^x + 6\sqrt{x} - 2$, find $f'(x)$.

**Answer:** 4e^x+3x^{-1/2}

**Solution:**
**Step:** A root is a power, so rewrite it before using the power rule: $6\sqrt{x} = 6x^{1/2}$.
**Step:** $\dfrac{d}{dx}\left(6x^{1/2}\right) = 6\cdot\dfrac12\,x^{-1/2} = 3x^{-1/2}$. The exponential term gives $4e^x$, and the constant $-2$ gives $0$.
**Step:** The constant $-2$ has derivative $0$.
**Step:** So $f'(x) = 4e^x + 3x^{-1/2}$, which can also be written $4e^x + \dfrac{3}{\sqrt{x}}$.

---

:: id=exponential-derivatives-13 kp=exponential-derivatives d=3 section=exponential-derivatives-sec2
? Given $f(x) = 3e^x + \dfrac{2}{x^3}$, find $f'(x)$.

**Answer:** 3e^x-6x^{-4}

**Solution:**
**Step:** A reciprocal is a negative power, so rewrite it first: $\dfrac{2}{x^3} = 2x^{-3}$.
**Step:** The power rule gives $\dfrac{d}{dx}\left(2x^{-3}\right) = 2\cdot(-3)x^{-4} = -6x^{-4}$. The exponential term gives $3e^x$.
**Step:** Both terms are now ready to add.
**Step:** So $f'(x) = 3e^x - 6x^{-4}$, or $3e^x - \dfrac{6}{x^4}$.

---

:: id=exponential-derivatives-14 kp=exponential-derivatives d=3 section=exponential-derivatives-sec2
? Given $f(x) = 8e^x - 2x^3 + 5x$, find $f'(x)$.

**Answer:** 8e^x-6x^2+5

**Solution:**
**Step:** Sort the terms by type. $8e^x$ has $x$ in the exponent, so it uses $\dfrac{d}{dx}\left(e^x\right) = e^x$. The other two are powers of $x$, so they use the power rule.
**Step:** $\dfrac{d}{dx}\left(8e^x\right) = 8e^x$. Do not apply the power rule here, because $x$ is in the exponent.
**Step:** $\dfrac{d}{dx}\left(-2x^3\right) = -6x^2$ and $\dfrac{d}{dx}(5x) = 5$.
**Step:** Adding, $f'(x) = 8e^x - 6x^2 + 5$.

---

:: id=exponential-derivatives-15 kp=exponential-derivatives d=4 section=exponential-derivatives-sec2
? Given $f(x) = 2e^x + x^{3/2} - \dfrac{4}{x} + e$, find $f'(x)$.

**Answer:** 2e^x+\frac{3}{2}x^{1/2}+4x^{-2}

**Solution:**
**Step:** Sort the four terms: an exponential, a fractional power, a reciprocal, and the number $e$. The last one is a constant ($e\approx 2.718$ is a number, not a function of $x$), so its derivative is $0$.
**Step:** $\dfrac{d}{dx}\left(2e^x\right) = 2e^x$ and $\dfrac{d}{dx}\left(x^{3/2}\right) = \dfrac32\,x^{1/2}$.
**Step:** Rewrite $-\dfrac4x = -4x^{-1}$. Then $\dfrac{d}{dx}\left(-4x^{-1}\right) = -4\cdot(-1)x^{-2} = 4x^{-2}$.
**Step:** Adding, $f'(x) = 2e^x + \dfrac32\,x^{1/2} + 4x^{-2}$.

---

:: id=exponential-derivatives-16 kp=exponential-derivatives d=4 section=exponential-derivatives-sec2
? Let $f(x) = 5e^x - x^4 + 2x$. Find the slope of the graph of $f$ at $x = 0$, that is $f'(0)$.

**Answer:** 7

**Solution:**
**Step:** The slope at a point is the derivative there, so differentiate first and then substitute.
**Step:** $\dfrac{d}{dx}\left(5e^x\right) = 5e^x$, $\dfrac{d}{dx}\left(-x^4\right) = -4x^3$ and $\dfrac{d}{dx}(2x) = 2$, so $f'(x) = 5e^x - 4x^3 + 2$.
**Step:** Now substitute $x = 0$. Since $e^0 = 1$ and $0^3 = 0$, the exponential term is $5\cdot 1 = 5$ and the cubic term vanishes.
**Step:** So $f'(0) = 5 - 0 + 2 = 7$.

---

:: id=exponential-derivatives-17 kp=exponential-derivatives d=1 section=exponential-derivatives-sec3
? Given $f(x) = 3\cdot 5^x$, find $f'(x)$.

**Answer:** 3\ln 5\cdot 5^x

**Solution:**
**Step:** The base $5$ is constant and $x$ is in the exponent, so use $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ with $a = 5$.
**Step:** The factor $3$ stays in front, so $f'(x) = 3\cdot 5^x\ln 5$.
**Step:** Writing the constants first, $f'(x) = 3\ln 5\cdot 5^x$.

---

:: id=exponential-derivatives-18 kp=exponential-derivatives d=1 section=exponential-derivatives-sec3
? Given $f(x) = 6^x + 2e^x$, find $f'(x)$.

**Answer:** 6^x\ln 6+2e^x

**Solution:**
**Step:** The two terms have different bases, so they use two cases of the rule $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$.
**Step:** For $6^x$, we get $6^x\ln 6$. For $2e^x$, we use $\ln e = 1$, which gives $2e^x$.
**Step:** So $f'(x) = 6^x\ln 6 + 2e^x$.

---

:: id=exponential-derivatives-19 kp=exponential-derivatives d=1 section=exponential-derivatives-sec3
? Given $f(x) = 2\cdot 7^x$, find $f'(x)$.

**Answer:** 2\ln 7\cdot 7^x

**Solution:**
**Step:** $x$ is in the exponent and the base $7$ is a constant, so apply $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ with $a = 7$.
**Step:** The constant factor $2$ stays in front, which gives $f'(x) = 2\cdot 7^x\ln 7$.
**Step:** Writing the constants first, $f'(x) = 2\ln 7\cdot 7^x$.

---

:: id=exponential-derivatives-20 kp=exponential-derivatives d=2 section=exponential-derivatives-sec3
? Which statements are true?

I. $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ for $a > 0$.

II. $\dfrac{d}{dx}\left(3^x\right) = x\cdot 3^{x-1}$.

III. $\dfrac{d}{dx}\left(e^x\right) = e^x\ln e = e^x$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The rule for an exponential function is $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$. Test each statement against it.
**Step:** Statement I is exactly this rule, so it is true.
**Step:** Statement II applies the power rule to $3^x$. The power rule is for $x^n$, where $x$ is in the base. Here $x$ is in the exponent, so II is false. The correct derivative is $3^x\ln 3$.
**Step:** Statement III is I with $a = e$, and $\ln e = 1$, so it is true. I and III are true: option 4.

---

:: id=exponential-derivatives-21 kp=exponential-derivatives d=2 section=exponential-derivatives-sec3
? Given $f(x) = 10^x - 4x$, find $f'(x)$.

**Answer:** 10^x\ln 10-4

**Solution:**
**Step:** Differentiate term by term. The first term is an exponential with base $10$, so $\dfrac{d}{dx}\left(10^x\right) = 10^x\ln 10$.
**Step:** The second term is a power of $x$, so $\dfrac{d}{dx}(-4x) = -4$.
**Step:** So $f'(x) = 10^x\ln 10 - 4$.

---

:: id=exponential-derivatives-22 kp=exponential-derivatives d=3 section=exponential-derivatives-sec3
? Given $f(x) = 5\cdot 2^x - 3e^x + x^2$, find $f'(x)$.

**Answer:** 5\ln 2\cdot 2^x-3e^x+2x

**Solution:**
**Step:** Three terms, three types. $5\cdot 2^x$ uses $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$, $3e^x$ uses $\dfrac{d}{dx}\left(e^x\right) = e^x$, and $x^2$ uses the power rule.
**Step:** $\dfrac{d}{dx}\left(5\cdot 2^x\right) = 5\ln 2\cdot 2^x$, $\dfrac{d}{dx}\left(-3e^x\right) = -3e^x$ and $\dfrac{d}{dx}\left(x^2\right) = 2x$.
**Step:** Nothing else is left over, so we add the three pieces.
**Step:** Adding, $f'(x) = 5\ln 2\cdot 2^x - 3e^x + 2x$.

---

:: id=exponential-derivatives-23 kp=exponential-derivatives d=4 section=exponential-derivatives-sec3
? Given $f(x) = 4\cdot 3^x - 2^x + \ln 2$, find $f'(x)$.

**Answer:** 4\ln 3\cdot 3^x-\ln 2\cdot 2^x

**Solution:**
**Step:** Both exponential terms have a constant base, so each uses $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$. The term $\ln 2$ has no $x$ in it, so it is a constant.
**Step:** $\dfrac{d}{dx}\left(4\cdot 3^x\right) = 4\ln 3\cdot 3^x$ and $\dfrac{d}{dx}\left(-2^x\right) = -\ln 2\cdot 2^x$. The constant $\ln 2$ gives $0$.
**Step:** Adding the pieces, $f'(x) = 4\ln 3\cdot 3^x - \ln 2\cdot 2^x$.
**Step:** Do not confuse the constant $\ln 2$ with the factor $\ln 2$ that comes from differentiating $2^x$.

---

:: id=exponential-derivatives-24 kp=exponential-derivatives d=4 section=exponential-derivatives-sec3
? Given $f(x) = 3\left(\dfrac12\right)^x$, find $f'(x)$.

**Answer:** -3\ln 2\cdot\left(\frac{1}{2}\right)^x

**Solution:**
**Step:** The base is the constant $a = \dfrac12$ and $x$ is in the exponent, so $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ applies with $a = \dfrac12$.
**Step:** $\ln\dfrac12 = -\ln 2$, so $\dfrac{d}{dx}\left(\left(\dfrac12\right)^x\right) = -\ln 2\cdot\left(\dfrac12\right)^x$.
**Step:** With the factor $3$ in front, $f'(x) = 3\cdot\left(-\ln 2\right)\left(\dfrac12\right)^x$.
**Step:** Simplifying, $f'(x) = -3\ln 2\cdot\left(\dfrac12\right)^x$. It is negative, as it should be: $\left(\dfrac12\right)^x$ is a decreasing function.

---

:: id=exponential-derivatives-25 kp=exponential-derivatives d=5 section=exponential-derivatives-sec3
? Given $f(x) = \dfrac{5^x}{2} + \dfrac{4}{x^2} - e^x$, find $f'(x)$.

**Answer:** \frac{\ln 5}{2}\cdot 5^x-8x^{-3}-e^x

**Solution:**
**Step:** Three terms of three kinds. Rewrite them so each rule can be read off: $\dfrac{5^x}{2} = \dfrac12\cdot 5^x$ and $\dfrac{4}{x^2} = 4x^{-2}$.
**Step:** $\dfrac{d}{dx}\left(\dfrac12\cdot 5^x\right) = \dfrac{\ln 5}{2}\cdot 5^x$ by the rule $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$.
**Step:** $\dfrac{d}{dx}\left(4x^{-2}\right) = 4\cdot(-2)x^{-3} = -8x^{-3}$ by the power rule, and $\dfrac{d}{dx}\left(-e^x\right) = -e^x$.
**Step:** Each term now has its own derivative, and none of them needs a further rule.
**Step:** Adding, $f'(x) = \dfrac{\ln 5}{2}\cdot 5^x - 8x^{-3} - e^x$.

---

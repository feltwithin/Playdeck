:: id=basic-rules-01 kp=basic-derivative-rules d=1 section=basic-rules-sec2
? **From Stewart §2.3 #1.** Differentiate $f(x) = 2^{40}$.

**Answer:** 0

**Solution:**
**Step:** Before applying a rule, check what varies. $2^{40}$ contains no $x$: it is a (very large) constant number.
**Step:** The derivative of any constant is $0$, because its graph is a horizontal line.
**Step:** So $f'(x) = 0$. Using the power rule ($40 \cdot 2^{39}$) would treat $2$ as if it were the variable.

---

:: id=basic-rules-02 kp=basic-derivative-rules d=1 section=basic-rules-sec2
? **From Stewart §2.3 #4.** Differentiate $F(x) = \frac74 x^2 - 3x + 12$.

**Answer:** \frac{7}{2}x-3

**Solution:**
**Step:** Differentiate term by term (sum rule), keeping each coefficient (constant-multiple rule).
**Step:** $\frac74 x^2$ gives $\frac74 \cdot 2x = \frac72 x$; $-3x$ gives $-3$; the constant $12$ gives $0$.
**Step:** So $F'(x) = \frac72 x - 3$.

---

:: id=basic-rules-03 kp=basic-derivative-rules d=2 section=basic-rules-sec2
? **From Stewart §2.3 #7.** Differentiate $f(x) = x^2(1 - 2x)$.

**Answer:** 2x-6x^2

**Solution:**
**Step:** The linear rules handle sums, not products, so expand first: $x^2(1 - 2x) = x^2 - 2x^3$.
**Step:** Differentiate term by term: $(x^2)' = 2x$ and $(-2x^3)' = -6x^2$.
**Step:** So $f'(x) = 2x - 6x^2$. Multiplying the derivatives of the factors, $2x \cdot (-2)$, would be wrong: the derivative of a product is not the product of the derivatives.

---

:: id=basic-rules-04 kp=basic-derivative-rules d=2 section=basic-rules-sec1
? **From Stewart §2.3 #9.** Differentiate $g(t) = 2t^{-3/4}$.

**Answer:** -\frac{3}{2}t^{-\frac{7}{4}}

**Solution:**
**Step:** The power rule $\frac{d}{dt}t^n = nt^{n - 1}$ works for any real exponent, including negative fractions.
**Step:** Bring down $-\frac34$ and lower the exponent by $1$: $-\frac34 - 1 = -\frac74$.
**Step:** With the constant $2$: $g'(t) = 2 \cdot \left(-\frac34\right)t^{-7/4} = -\frac32 t^{-7/4}$.

---

:: id=basic-rules-05 kp=basic-derivative-rules d=2 section=basic-rules-sec1
? **From Stewart §2.3 #11.** Differentiate $F(r) = \dfrac{5}{r^3}$.

**Answer:** -\frac{15}{r^4}

**Solution:**
**Step:** Rewrite the reciprocal as a power so the power rule applies: $F(r) = 5r^{-3}$.
**Step:** Power rule: bring the exponent $-3$ down as a factor and lower it by one, $5 \cdot (-3)r^{-4} = -15r^{-4}$.
**Step:** So $F'(r) = -\frac{15}{r^4}$. The exponent goes from $-3$ to $-4$, not to $-2$: subtracting $1$ from a negative number moves it further from zero.

---

:: id=basic-rules-06 kp=basic-derivative-rules d=3 section=basic-rules-sec1
? **From Stewart §2.3 #14.** Differentiate $y = \sqrt[3]{x}\,(2 + x)$.

**Answer:** \frac{2}{3}x^{-\frac{2}{3}}+\frac{4}{3}x^{\frac{1}{3}}

**Solution:**
**Step:** Write the root as a power and expand the product into a sum of powers: $x^{1/3}(2 + x) = 2x^{1/3} + x^{4/3}$.
**Step:** Differentiate the first term: $2 \cdot \frac13 x^{-2/3} = \frac23 x^{-2/3}$.
**Step:** Differentiate the second term: $\frac43 x^{1/3}$.
**Step:** So $y' = \frac23 x^{-2/3} + \frac43 x^{1/3}$. Check at $x = 1$: the product rule would give $\frac13 \cdot 3 + 1 \cdot 1 = 2$, and the formula gives $\frac23 + \frac43 = 2$ ✓.

---

:: id=basic-rules-07 kp=basic-derivative-rules d=3 section=basic-rules-sec1
? **From Stewart §2.3 #17.** Differentiate $y = \dfrac{x^2 + 4x + 3}{\sqrt{x}}$.

**Answer:** \frac{3}{2}x^{\frac{1}{2}}+2x^{-\frac{1}{2}}-\frac{3}{2}x^{-\frac{3}{2}}

**Solution:**
**Step:** Dividing by a single power can be done term by term, which avoids the quotient rule: $\frac{x^2}{x^{1/2}} + \frac{4x}{x^{1/2}} + \frac{3}{x^{1/2}} = x^{3/2} + 4x^{1/2} + 3x^{-1/2}$.
**Step:** Differentiate each power: $\frac32 x^{1/2}$, then $4 \cdot \frac12 x^{-1/2} = 2x^{-1/2}$, then $3 \cdot \left(-\frac12\right)x^{-3/2} = -\frac32 x^{-3/2}$.
**Step:** So $y' = \frac32 x^{1/2} + 2x^{-1/2} - \frac32 x^{-3/2}$.
**Step:** Splitting the fraction first is the key move; differentiating top and bottom separately is never allowed.

---

:: id=basic-rules-08 kp=basic-derivative-rules d=3 section=basic-rules-sec1
? **From Stewart §2.3 #15.** Differentiate $R(a) = (3a + 1)^2$.

**Answer:** 18a+6

**Solution:**
**Step:** Without the chain rule (coming later), expand the square first: $(3a + 1)^2 = 9a^2 + 6a + 1$.
**Step:** Differentiate term by term with the power rule: $(9a^2)' = 18a$, $(6a)' = 6$, and the constant $1$ gives $0$.
**Step:** So $R'(a) = 18a + 6$, which can also be written $6(3a + 1)$.
**Step:** The tempting $2(3a + 1) = 6a + 2$ forgets the inner factor $3$; the chain rule will explain why it must appear: $2(3a + 1) \cdot 3 = 18a + 6$ ✓.

---

:: id=basic-rules-09 kp=basic-derivative-rules d=2 section=basic-rules-sec2
? **From Stewart §6.2 #32.** Differentiate $y = e^r + r^e$.

**Answer:** e^r+er^{e-1}

**Solution:**
**Step:** Two terms that look alike need different rules. In $e^r$ the variable is in the exponent: an exponential, whose derivative is itself, $e^r$.
**Step:** In $r^e$ the variable is in the base and the exponent $e \approx 2.718$ is a constant: a power, so the power rule gives $er^{e - 1}$.
**Step:** So $y' = e^r + er^{e - 1}$.

---

:: id=basic-rules-10 kp=basic-derivative-rules d=3 section=basic-rules-sec2
? **From Stewart §6.4 #5.** Differentiate $f(x) = \ln\dfrac1x$.

**Answer:** -\frac{1}{x}

**Solution:**
**Step:** Simplify with a log law before differentiating: $\ln\frac1x = \ln x^{-1} = -\ln x$.
**Step:** The derivative of $\ln x$ is $\frac1x$, so the derivative of $-\ln x$ is $-\frac1x$.
**Step:** So $f'(x) = -\frac1x$, for $x > 0$ (the domain of $\ln\frac1x$).
**Step:** Check another way: $\frac1x$ decreases, so its logarithm decreases too, and indeed $-\frac1x < 0$. Log laws often turn a hard derivative into an easy one.

---

:: id=basic-rules-11 kp=basic-derivative-rules d=4 section=basic-rules-sec2
? **From Stewart §6.4 #8.** Differentiate $f(x) = \log_{10}\sqrt{x}$.

**Answer:** \frac{1}{2x\ln 10}

**Solution:**
**Step:** Simplify first with the power law of logarithms: $\log_{10}\sqrt{x} = \log_{10} x^{1/2} = \frac12\log_{10} x$.
**Step:** Use the rule $(\log_a x)' = \frac{1}{x\ln a}$ with $a = 10$: $(\log_{10} x)' = \frac{1}{x\ln 10}$.
**Step:** With the factor $\frac12$: $f'(x) = \frac{1}{2x\ln 10}$.
**Step:** Forgetting the $\ln 10$ treats $\log_{10}$ as if it were $\ln$; the change of base $\log_{10} x = \frac{\ln x}{\ln 10}$ shows where it comes from.

---

:: id=basic-rules-12 kp=basic-derivative-rules d=4 section=basic-rules-sec1
? **From Stewart §2.3 #21.** Differentiate $y = \left(\dfrac1t - \dfrac{1}{\sqrt t}\right)^2$.

**Answer:** -2t^{-3}+3t^{-\frac{5}{2}}-t^{-2}

**Solution:**
**Step:** Expand the square into powers of $t$ so the power rule can be used term by term: $\left(t^{-1} - t^{-1/2}\right)^2 = t^{-2} - 2t^{-3/2} + t^{-1}$.
**Step:** Differentiate $t^{-2}$: $-2t^{-3}$.
**Step:** Differentiate $-2t^{-3/2}$: $-2 \cdot \left(-\frac32\right)t^{-5/2} = 3t^{-5/2}$.
**Step:** Differentiate $t^{-1}$ with the power rule: $(-1)t^{-2} = -t^{-2}$.
**Step:** Add the three results: $y' = -2t^{-3} + 3t^{-5/2} - t^{-2}$. Expanding first was what made the power rule usable here.

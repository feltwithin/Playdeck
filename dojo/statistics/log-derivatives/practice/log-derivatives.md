:: id=log-derivatives-01 kp=log-derivatives d=1 section=log-derivatives-sec1
? Given $y = 4\ln x$, find $\dfrac{dy}{dx}$.

**Answer:** \frac{4}{x}

**Solution:**
**Step:** The derivative of the natural logarithm is the reciprocal function: $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$. A constant factor stays in front when we differentiate.
**Step:** The constant factor here is $4$, so $\dfrac{dy}{dx} = 4 \cdot \dfrac{d}{dx}\left(\ln x\right)$.
**Step:** Replace the derivative of the logarithm by $\dfrac1x$ to get $\dfrac{dy}{dx} = 4 \cdot \dfrac1x = \dfrac4x$.

---

:: id=log-derivatives-02 kp=log-derivatives d=1 section=log-derivatives-sec1
? Given $y = \dfrac{3}{4}\ln x$, find $\dfrac{dy}{dx}$.

**Answer:** \frac{3}{4x}

**Solution:**
**Step:** Recall that $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$, and that a constant factor, even a fraction, stays in front of the derivative.
**Step:** The constant factor is $\dfrac34$, so $\dfrac{dy}{dx} = \dfrac34 \cdot \dfrac1x$.
**Step:** Multiplying the fractions puts the $4$ and the $x$ together in the denominator: $\dfrac{dy}{dx} = \dfrac{3}{4x}$.

---

:: id=log-derivatives-03 kp=log-derivatives d=1 section=log-derivatives-sec1
? Given $f(x) = -6\ln x$, find $f'(x)$.

**Answer:** -\frac{6}{x}

**Solution:**
**Step:** Use $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$ and keep the constant factor in front. The factor here is $-6$, including its sign.
**Step:** $f'(x) = -6 \cdot \dfrac1x = -\dfrac{6}{x}$.
**Step:** The answer is negative for every $x > 0$. This makes sense, because $-6\ln x$ is the logarithm flipped upside down, so its graph falls.

---

:: id=log-derivatives-04 kp=log-derivatives d=2 section=log-derivatives-sec1
? Given $y = \dfrac{\ln x}{8}$, find $\dfrac{dy}{dx}$.

**Answer:** \frac{1}{8x}

**Solution:**
**Step:** Division by a number is multiplication by its reciprocal. So we first rewrite the function as $y = \dfrac18 \ln x$, which has the form constant times $\ln x$.
**Step:** The constant factor $\dfrac18$ stays in front, and $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$.
**Step:** So $\dfrac{dy}{dx} = \dfrac18 \cdot \dfrac1x = \dfrac{1}{8x}$.

---

:: id=log-derivatives-05 kp=log-derivatives d=2 section=log-derivatives-sec1
? Which statements are true?

I. $\dfrac{d}{dx}\left(\ln x\right) = \dfrac{1}{x}$.

II. $\dfrac{d}{dx}\left(\ln 3\right) = \dfrac{1}{3}$.

III. $\dfrac{d}{dx}\left(2\ln x\right) = \dfrac{2}{x}$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The rules are $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$, a constant factor stays in front, and the derivative of a constant is $0$. Check each statement against them.
**Step:** Statement I is the basic rule, so it is true.
**Step:** Statement II applies the rule $\dfrac{d}{dx}\ln x = \dfrac1x$ to $\ln 3$. But $\ln 3$ is the logarithm of a fixed number, a constant, so its derivative is $0$, not $\dfrac13$. II is false.
**Step:** Statement III keeps the factor $2$ in front and replaces $\ln x$ by $\dfrac1x$, giving $\dfrac2x$. III is true.
**Step:** I and III are true, so the answer is option 4.

---

:: id=log-derivatives-06 kp=log-derivatives d=1 section=log-derivatives-sec2
? Given $y = -4e^x + 3\ln x$, find $\dfrac{dy}{dx}$.

**Answer:** -4e^x+\frac{3}{x}

**Solution:**
**Step:** Differentiate the sum term by term. The rules we need are $\dfrac{d}{dx}\left(e^x\right) = e^x$ and $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$, with constant factors staying in front.
**Step:** The first term gives $-4e^x$, because the factor $-4$ stays and $e^x$ is its own derivative.
**Step:** The second term gives $3 \cdot \dfrac1x = \dfrac3x$.
**Step:** Adding the results, $\dfrac{dy}{dx} = -4e^x + \dfrac3x$.

---

:: id=log-derivatives-07 kp=log-derivatives d=2 section=log-derivatives-sec2
? Given $f(x) = 3\ln x + x^2 - 7$, find $f'(x)$.

**Answer:** \frac{3}{x}+2x

**Solution:**
**Step:** Differentiate each term separately and add. The three terms are a constant times a logarithm, a power of $x$, and a constant.
**Step:** For the logarithm term, $\dfrac{d}{dx}\left(3\ln x\right) = \dfrac3x$. For the power term, the power rule $\dfrac{d}{dx}\left(x^n\right) = nx^{n-1}$ gives $2x$.
**Step:** The constant $-7$ has derivative $0$, so it drops out.
**Step:** Adding, $f'(x) = \dfrac3x + 2x$.

---

:: id=log-derivatives-08 kp=log-derivatives d=2 section=log-derivatives-sec2
? Given $f(x) = 5^x - 2\ln x$, find $f'(x)$.

**Answer:** 5^x\ln 5-\frac{2}{x}

**Solution:**
**Step:** The two terms need two different rules. The first term has the variable in the exponent, so we use $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ with $a = 5$. The second term is a constant times $\ln x$.
**Step:** The first term gives $5^x\ln 5$. The $\ln 5$ is a number that comes from the exponential rule, it is not a function of $x$.
**Step:** The second term gives $-2 \cdot \dfrac1x = -\dfrac2x$.
**Step:** Adding, $f'(x) = 5^x\ln 5 - \dfrac{2}{x}$.

---

:: id=log-derivatives-09 kp=log-derivatives d=2 section=log-derivatives-sec2
? Given $f(x) = \ln x + x^3 + e^x$, find $f'(x)$.

**Answer:** \frac{1}{x}+3x^2+e^x

**Solution:**
**Step:** Sort the terms by type: $\ln x$ is a logarithm, $x^3$ is a power and $e^x$ is an exponential. Each type has its own derivative, and we add the three results.
**Step:** The logarithm gives $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$ and the exponential gives $\dfrac{d}{dx}\left(e^x\right) = e^x$.
**Step:** The power term gives $3x^2$ by the power rule.
**Step:** So $f'(x) = \dfrac1x + 3x^2 + e^x$. Note that $e^x$ stays $e^x$, while $x^3$ loses a degree: we must not mix the two rules up.

---

:: id=log-derivatives-10 kp=log-derivatives d=2 section=log-derivatives-sec2
? Given $f(x) = 6\ln x - 4\sqrt{x}$, find $f'(x)$.

**Answer:** \frac{6}{x}-\frac{2}{\sqrt{x}}

**Solution:**
**Step:** Differentiate term by term. The first term is a constant times $\ln x$, which gives $\dfrac6x$.
**Step:** For the second term, first write the root as a power, $\sqrt{x} = x^{1/2}$. The power rule gives $\dfrac{d}{dx}\left(x^{1/2}\right) = \dfrac12 x^{-1/2} = \dfrac{1}{2\sqrt{x}}$.
**Step:** With the factor $-4$, the second term becomes $-4 \cdot \dfrac{1}{2\sqrt x} = -\dfrac{2}{\sqrt x}$.
**Step:** Adding, $f'(x) = \dfrac6x - \dfrac{2}{\sqrt x}$.

---

:: id=log-derivatives-11 kp=log-derivatives d=3 section=log-derivatives-sec2
? Given $f(x) = 2\ln x + \dfrac{3}{x}$, find $f'(x)$.

**Answer:** \frac{2}{x}-\frac{3}{x^2}

**Solution:**
**Step:** The two terms are of different types: the first is a logarithm, the second is a reciprocal. To use the power rule on the second, write it as a power: $\dfrac3x = 3x^{-1}$.
**Step:** The logarithm term gives $\dfrac{d}{dx}\left(2\ln x\right) = \dfrac2x$.
**Step:** The power term gives $3 \cdot (-1)x^{-2} = -3x^{-2} = -\dfrac{3}{x^2}$. The exponent goes down by one, from $-1$ to $-2$.
**Step:** Adding, $f'(x) = \dfrac2x - \dfrac{3}{x^2}$.
**Step:** A warning: although $\dfrac3x$ looks similar to the derivative $\dfrac1x$ of $\ln x$, it is not the same thing. $\dfrac3x$ is the function we differentiate here, and its derivative is $-\dfrac{3}{x^2}$.

---

:: id=log-derivatives-12 kp=log-derivatives d=3 section=log-derivatives-sec2
? Given $f(x) = \ln 7 + 5\ln x$, find $f'(x)$.

**Answer:** \frac{5}{x}

**Solution:**
**Step:** The function is a sum of two terms. The first, $\ln 7$, is the logarithm of a fixed number. It has no $x$ in it, so it is a constant.
**Step:** The derivative of a constant is $0$. So the term $\ln 7$ does not contribute, and we must not write $\dfrac17$ for it.
**Step:** The second term is a constant times a logarithm, and $\dfrac{d}{dx}\left(5\ln x\right) = \dfrac5x$.
**Step:** Adding, $f'(x) = 0 + \dfrac5x = \dfrac5x$. Check: shifting a graph up by the constant $\ln 7$ does not change its slope.

---

:: id=log-derivatives-13 kp=log-derivatives d=4 section=log-derivatives-sec3
? Which statements are true?

I. $\dfrac{d}{dx}\left(\log_3 x\right) = \dfrac{1}{x\ln 3}$.

II. $\dfrac{d}{dx}\left(\log x\right) = \dfrac{1}{x\ln 10}$, where $\log x$ means the base $10$ logarithm.

III. $\dfrac{d}{dx}\left(\log_5 x\right) = \dfrac{\ln 5}{x}$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** For a base $a > 0$ the rule is
$$\frac{d}{dx}\left(\log_a x\right) = \frac{1}{x\ln a}.$$
It comes from the change of base $\log_a x = \dfrac{\ln x}{\ln a}$, where $\dfrac{1}{\ln a}$ is a constant factor. A logarithm written without a base has base $10$.
**Step:** Statement I is the rule with $a = 3$. It is true.
**Step:** Statement II is the rule with $a = 10$, since $\log x$ means $\log_{10} x$. It is true.
**Step:** Statement III puts $\ln 5$ in the numerator. The factor is $\dfrac{1}{\ln 5}$, so $\ln 5$ belongs in the denominator, next to the $x$. III is false.
**Step:** I and II are true and III is false, so the answer is option 3.

---

:: id=log-derivatives-14 kp=log-derivatives d=1 section=log-derivatives-sec3
? Given $y = x^3 - 4\log_7 x$, find $\dfrac{dy}{dx}$.

**Answer:** 3x^2-\frac{4}{x\ln 7}

**Solution:**
**Step:** Differentiate term by term. For the logarithm with base $a$ we use $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$, and for the power the rule $\dfrac{d}{dx}\left(x^n\right) = nx^{n-1}$.
**Step:** The first term gives $3x^2$. In the second term, the base is $a = 7$ and the factor $-4$ stays in front, so it gives $-\dfrac{4}{x\ln 7}$.
**Step:** Adding, $\dfrac{dy}{dx} = 3x^2 - \dfrac{4}{x\ln 7}$.

---

:: id=log-derivatives-15 kp=log-derivatives d=1 section=log-derivatives-sec3
? Given $y = 5\log_2 x$, find $\dfrac{dy}{dx}$.

**Answer:** \frac{5}{x\ln 2}

**Solution:**
**Step:** The base is $2$, not $e$, so we need the general rule $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$.
**Step:** The factor $5$ stays in front, and with $a = 2$ we get $\dfrac{dy}{dx} = 5 \cdot \dfrac{1}{x\ln 2}$.
**Step:** So $\dfrac{dy}{dx} = \dfrac{5}{x\ln 2}$.

---

:: id=log-derivatives-16 kp=log-derivatives d=2 section=log-derivatives-sec3
? Given $y = 2\log_3 x + x$, find $\dfrac{dy}{dx}$.

**Answer:** \frac{2}{x\ln 3}+1

**Solution:**
**Step:** Differentiate each term. For the logarithm, use $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$ with $a = 3$, and keep the factor $2$ in front.
**Step:** The first term gives $\dfrac{2}{x\ln 3}$.
**Step:** The second term is $x = x^1$, and the power rule gives $1 \cdot x^0 = 1$.
**Step:** Adding, $\dfrac{dy}{dx} = \dfrac{2}{x\ln 3} + 1$.

---

:: id=log-derivatives-17 kp=log-derivatives d=2 section=log-derivatives-sec3
? Let $y = \log x$, where $\log$ without a written base means base $10$. Find $\dfrac{dy}{dx}$.

**Answer:** \frac{1}{x\ln 10}

**Solution:**
**Step:** A logarithm written without a base is a base-$10$ logarithm, so $y = \log_{10} x$. This is not the natural logarithm, so the answer is not simply $\dfrac1x$.
**Step:** Use the general rule $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$ with $a = 10$.
**Step:** So $\dfrac{dy}{dx} = \dfrac{1}{x\ln 10}$. Since $\ln 10 \approx 2.30$, the slope is smaller than the slope of $\ln x$ at the same point.

---

:: id=log-derivatives-18 kp=log-derivatives d=2 section=log-derivatives-sec3
? Let $y = 3\log x - 4\ln x$, where $\log$ has base $10$. Find $\dfrac{dy}{dx}$.

**Answer:** \frac{3}{x\ln 10}-\frac{4}{x}

**Solution:**
**Step:** The two terms use different bases, so they use different rules: base $10$ for $\log x$ and base $e$ for $\ln x$.
**Step:** For the first term, $\dfrac{d}{dx}\left(3\log_{10} x\right) = \dfrac{3}{x\ln 10}$.
**Step:** For the second term, $\dfrac{d}{dx}\left(-4\ln x\right) = -\dfrac4x$.
**Step:** Adding, $\dfrac{dy}{dx} = \dfrac{3}{x\ln 10} - \dfrac4x$. The two fractions cannot be combined into one number times $\dfrac1x$ unless we write $\ln 10$ as a decimal, so we leave it like this.

---

:: id=log-derivatives-19 kp=log-derivatives d=4 section=log-derivatives-sec3
? Given $f(x) = \log_4 x + 4^x$, find $f'(x)$.

**Answer:** \frac{1}{x\ln 4}+4^x\ln 4

**Solution:**
**Step:** The two terms look alike, but they are different kinds of function. In $\log_4 x$ the variable is the input of a logarithm. In $4^x$ the variable is in the exponent. Each needs its own rule.
**Step:** For the logarithm, $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$ with $a = 4$ gives $\dfrac{1}{x\ln 4}$.
**Step:** For the exponential, $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ with $a = 4$ gives $4^x\ln 4$.
**Step:** Adding, $f'(x) = \dfrac{1}{x\ln 4} + 4^x\ln 4$. The number $\ln 4$ appears in both answers, once in a denominator and once as a factor.
**Step:** Check: the logarithm part of the slope shrinks as $x$ grows, while the exponential part grows. Both are positive for $x > 0$.

---

:: id=log-derivatives-20 kp=log-derivatives d=2 section=log-derivatives-sec4
? Given $y = \log_5 x + 3\ln x$, find the slope of the tangent line at $x = 1$.

**Answer:** \frac{1}{\ln 5}+3

**Solution:**
**Step:** The slope of the tangent line at a point is the value of the derivative there. So we first find $\dfrac{dy}{dx}$ and then substitute $x = 1$.
**Step:** Differentiate term by term, using $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$ and $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$:
$$\frac{dy}{dx} = \frac{1}{x\ln 5} + \frac{3}{x}.$$
**Step:** Substitute $x = 1$: the slope is $\dfrac{1}{\ln 5} + 3$.

---

:: id=log-derivatives-21 kp=log-derivatives d=1 section=log-derivatives-sec4
? Given $y = -\dfrac{2}{7}\ln x$, find the slope of the tangent line at $x = 1$.

**Answer:** -\frac{2}{7}

**Solution:**
**Step:** The slope of the tangent line at $x = 1$ is the derivative evaluated at $x = 1$.
**Step:** Differentiate: the constant factor stays and $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$, so $\dfrac{dy}{dx} = -\dfrac{2}{7x}$.
**Step:** At $x = 1$ the slope is $-\dfrac{2}{7 \cdot 1} = -\dfrac27$.

---

:: id=log-derivatives-22 kp=log-derivatives d=3 section=log-derivatives-sec4
? Given $y = \ln x + x^2$, find the slope of the tangent line at $x = 2$.

**Answer:** \frac{9}{2}

**Solution:**
**Step:** The tangent slope at a point is the derivative's value there, so first differentiate. The logarithm gives $\dfrac1x$ and the power gives $2x$:
$$\frac{dy}{dx} = \frac{1}{x} + 2x.$$
**Step:** Substitute $x = 2$ into the derivative, not into the original function: $\dfrac12 + 2 \cdot 2 = \dfrac12 + 4$.
**Step:** Adding the two parts, the slope of the tangent line at $x = 2$ is $\dfrac92$.
**Step:** Sanity check: at $x = 2$, $\ln x$ climbs slowly, with slope $0.5$, while $x^2$ climbs with slope $4$. The total $4.5$ is the sum.

---

:: id=log-derivatives-23 kp=log-derivatives d=3 section=log-derivatives-sec4
? Given $y = 6\ln x - 2\log_3 x$, find the slope of the tangent line at $x = 3$.

**Answer:** 2-\frac{2}{3\ln 3}

**Solution:**
**Step:** The slope at $x = 3$ is $\dfrac{dy}{dx}$ evaluated at $x = 3$, so we differentiate first.
**Step:** The first term gives $\dfrac6x$ and the second, with base $3$, gives $-\dfrac{2}{x\ln 3}$:
$$\frac{dy}{dx} = \frac{6}{x} - \frac{2}{x\ln 3}.$$
**Step:** Substitute $x = 3$. The first term is $\dfrac63 = 2$ and the second is $\dfrac{2}{3\ln 3}$.
**Step:** The slope is $2 - \dfrac{2}{3\ln 3}$. Since $\ln 3 \approx 1.10$, this is about $2 - 0.61 = 1.39$, which is positive.

---

:: id=log-derivatives-24 kp=log-derivatives d=4 section=log-derivatives-sec4
? Given $y = 5\ln x - x^2$, find the slope of the tangent line at $x = \dfrac12$.

**Answer:** 9

**Solution:**
**Step:** The slope is the derivative at $x = \dfrac12$. Differentiate term by term, with the logarithm rule and the power rule:
$$\frac{dy}{dx} = \frac{5}{x} - 2x.$$
**Step:** Substitute $x = \dfrac12$. For the first term, dividing by $\dfrac12$ is the same as multiplying by $2$, so $\dfrac{5}{1/2} = 10$.
**Step:** For the second term, $2x = 2 \cdot \dfrac12 = 1$.
**Step:** The slope is $10 - 1 = 9$.
**Step:** Sanity check: near $x = 0$ a logarithm is very steep, so a slope as large as $9$ at $x = \dfrac12$ is reasonable.

---

:: id=log-derivatives-25 kp=log-derivatives d=4 section=log-derivatives-sec4
? Given $y = 7\ln x + 3\log_2 x$, find the slope of the tangent line at $x = 3$.

**Answer:** \frac{7}{3}+\frac{1}{\ln 2}

**Solution:**
**Step:** The tangent slope at $x = 3$ is the derivative at $x = 3$. The two terms use two logarithm rules: base $e$ for $7\ln x$ and base $2$ for $3\log_2 x$.
**Step:** Differentiating gives
$$\frac{dy}{dx} = \frac{7}{x} + \frac{3}{x\ln 2}.$$
**Step:** Substitute $x = 3$. The first term is $\dfrac73$. The second term is $\dfrac{3}{3\ln 2}$, and the $3$ in the numerator cancels the $3$ in the denominator, leaving $\dfrac{1}{\ln 2}$.
**Step:** The slope is $\dfrac73 + \dfrac{1}{\ln 2}$, about $2.33 + 1.44 = 3.77$.

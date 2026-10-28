:: id=log-chain-rule-01 kp=log-chain-rule d=1 section=log-chain-rule-sec1
? For $g(x) = \ln(3x)$, find $g'(x)$.

**Answer:** \frac{1}{x}

**Solution:**
**Step:** The input of the logarithm is not just $x$, so we use the chain rule: for $y = \ln u$, $\dfrac{dy}{dx} = \dfrac{u'}{u}$, where $u$ is the inside function.
**Step:** Here $u = 3x$ and $u' = 3$, so $g'(x) = \dfrac{3}{3x}$.
**Step:** The $3$ cancels, leaving $g'(x) = \dfrac1x$. This agrees with the log laws: $\ln(3x) = \ln 3 + \ln x$, and $\ln 3$ is a constant, so only $\ln x$ contributes, with derivative $\dfrac1x$.

---

:: id=log-chain-rule-02 kp=log-chain-rule d=1 section=log-chain-rule-sec1
? For $f(x) = \ln(5x + 1)$, find $f'(x)$.

**Answer:** \frac{5}{5x+1}

**Solution:**
**Step:** The inside of the logarithm is the function $u = 5x + 1$. The chain rule for the natural logarithm is $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$.
**Step:** The derivative of the inside is $u' = 5$.
**Step:** So $f'(x) = \dfrac{5}{5x + 1}$. The numerator is the derivative of the inside and the denominator is the inside itself.

---

:: id=log-chain-rule-03 kp=log-chain-rule d=1 section=log-chain-rule-sec1
? Find $\dfrac{d}{dp}\ln(1 - p)$.

**Answer:** -\frac{1}{1-p}

**Solution:**
**Step:** The variable is $p$ instead of $x$, but the rule is the same: $\dfrac{d}{dp}\left(\ln u\right) = \dfrac{u'}{u}$, where $u'$ means the derivative of $u$ with respect to $p$.
**Step:** The inside is $u = 1 - p$. Its derivative is $u' = -1$, because the $1$ is a constant and $-p$ has derivative $-1$.
**Step:** So $\dfrac{d}{dp}\ln(1 - p) = \dfrac{-1}{1 - p}$. The minus sign matters: the more $p$ grows, the smaller $1 - p$ becomes, so the function decreases.

---

:: id=log-chain-rule-04 kp=log-chain-rule d=2 section=log-chain-rule-sec1
? Find the derivative of $f(x) = \ln\left(x^2 + 1\right)$.

**Answer:** \frac{2x}{x^2+1}

**Solution:**
**Step:** The inside of the logarithm is $u = x^2 + 1$, so we use $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$.
**Step:** By the power rule, $u' = 2x$, and the constant $1$ contributes nothing.
**Step:** Put $u'$ on top and $u$ below: $f'(x) = \dfrac{2x}{x^2 + 1}$.
**Step:** The denominator stays $x^2 + 1$. A common slip is to write $\dfrac{1}{x^2+1}$ and forget to multiply by the derivative of the inside.

---

:: id=log-chain-rule-05 kp=log-chain-rule d=2 section=log-chain-rule-sec1
? Given $f(x) = \ln\left(x^4 + 3\right)$, find $\dfrac{df}{dx}$.

**Answer:** \frac{4x^3}{x^4+3}

**Solution:**
**Step:** Write the function as the composite $f = \ln u$ with $u = x^4 + 3$. Then the chain rule gives $\dfrac{df}{dx} = \dfrac{1}{u} \cdot \dfrac{du}{dx}$.
**Step:** Differentiate the inside with the power rule: $\dfrac{du}{dx} = 4x^3$.
**Step:** Substitute $u$ back: $\dfrac{df}{dx} = \dfrac{1}{x^4 + 3}\cdot 4x^3 = \dfrac{4x^3}{x^4 + 3}$.
**Step:** The power of $x$ in the numerator is one less than the power inside, as in the power rule.

---

:: id=log-chain-rule-06 kp=log-chain-rule d=2 section=log-chain-rule-sec1
? For $f(x) = \ln(2 - 3x)$, find $f'(x)$.

**Answer:** -\frac{3}{2-3x}

**Solution:**
**Step:** The inside is $u = 2 - 3x$, and the rule is $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$.
**Step:** The derivative of the inside is $u' = -3$. The constant $2$ drops out and $-3x$ has derivative $-3$.
**Step:** So $f'(x) = \dfrac{-3}{2 - 3x}$. The sign of the derivative of the inside carries into the numerator.
**Step:** Check the sign: where the function is defined, $2 - 3x > 0$, the denominator is positive and the slope is negative. This makes sense, because the inside $2 - 3x$ decreases as $x$ grows.

---

:: id=log-chain-rule-07 kp=log-chain-rule d=3 section=log-chain-rule-sec1
? Given $f(x) = \ln\left(e^x + 1\right)$, find $f'(x)$.

**Answer:** \frac{e^x}{e^x+1}

**Solution:**
**Step:** The logarithm has an inside function $u = e^x + 1$, so we use the chain rule in the form $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$.
**Step:** The inside is a sum of an exponential and a constant. Its derivative is $u' = e^x + 0 = e^x$, since $\dfrac{d}{dx}\left(e^x\right) = e^x$.
**Step:** Put $u'$ on top and $u$ below: $f'(x) = \dfrac{e^x}{e^x + 1}$.
**Step:** The numerator and the denominator look alike, but we cannot cancel them, because the denominator has an extra $+1$. A check: the fraction is always between $0$ and $1$, so the slope of this function is below $1$.

---

:: id=log-chain-rule-08 kp=log-chain-rule d=2 section=log-chain-rule-sec1
? Find the derivative of $f(x) = \ln\left(x^2 - 4x\right)$.

**Answer:** \frac{2x-4}{x^2-4x}

**Solution:**
**Step:** The inside of the logarithm is $u = x^2 - 4x$. The chain rule gives $f'(x) = \dfrac{u'}{u}$.
**Step:** Differentiate the inside term by term with the power rule: $u' = 2x - 4$.
**Step:** Substitute: $f'(x) = \dfrac{2x - 4}{x^2 - 4x}$.
**Step:** The numerator is not a multiple of $x$, so we cannot cancel an $x$ from the top and the bottom. We leave the answer in this form.

---

:: id=log-chain-rule-09 kp=log-chain-rule d=2 section=log-chain-rule-sec1
? Which statements are true?

I. $\dfrac{d}{dx}\ln(4x) = \dfrac{1}{x}$.

II. $\dfrac{d}{dx}\ln(x + 3) = \dfrac{1}{x}$.

III. $\dfrac{d}{dx}\ln(2x + 1) = \dfrac{2}{2x+1}$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The chain rule says $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$. For each statement we find the inside $u$ and its derivative $u'$.
**Step:** Statement I: $u = 4x$ and $u' = 4$, so the derivative is $\dfrac{4}{4x} = \dfrac1x$. True.
**Step:** Statement II: $u = x + 3$ and $u' = 1$, so the derivative is $\dfrac{1}{x+3}$, not $\dfrac1x$. The inside is not just $x$, so the basic rule does not apply directly. False.
**Step:** Statement III: $u = 2x + 1$ and $u' = 2$, so the derivative is $\dfrac{2}{2x+1}$. True.
**Step:** I and III are true, so the answer is option 4.

---

:: id=log-chain-rule-10 kp=log-chain-rule d=3 section=log-chain-rule-sec3
? For $g(x) = \ln\left(\sqrt{x}\right)$, find $g'(x)$.

**Answer:** \frac{1}{2x}

**Solution:**
**Step:** The inside of the logarithm is $u = \sqrt{x} = x^{1/2}$, so the chain rule gives $g'(x) = \dfrac{u'}{u}$.
**Step:** By the power rule, $u' = \dfrac12 x^{-1/2} = \dfrac{1}{2\sqrt{x}}$.
**Step:** Substituting, $g'(x) = \dfrac{1/(2\sqrt x)}{\sqrt x}$. The two roots multiply to $x$ in the denominator: $g'(x) = \dfrac{1}{2\sqrt{x}\,\sqrt{x}} = \dfrac{1}{2x}$.
**Step:** Check by another route: $\ln\sqrt{x} = \dfrac12\ln x$, and differentiating the right-hand side gives $\dfrac12\cdot\dfrac1x = \dfrac{1}{2x}$.

---

:: id=log-chain-rule-11 kp=log-chain-rule d=3 section=log-chain-rule-sec1
? Given $f(x) = 3\ln(2x - 1) + x^2$, find $f'(x)$.

**Answer:** \frac{6}{2x-1}+2x

**Solution:**
**Step:** Differentiate term by term. The first term is a constant times a logarithm of a function, so the factor $3$ stays in front and we use the chain rule on $\ln(2x - 1)$.
**Step:** The inside is $u = 2x - 1$ with $u' = 2$, so $\dfrac{d}{dx}\ln(2x-1) = \dfrac{2}{2x-1}$ and the first term gives $3\cdot\dfrac{2}{2x-1} = \dfrac{6}{2x-1}$.
**Step:** The second term is a power, and the power rule gives $2x$.
**Step:** Adding, $f'(x) = \dfrac{6}{2x-1} + 2x$.

---

:: id=log-chain-rule-12 kp=log-chain-rule d=3 section=log-chain-rule-sec1
? Given $y = \ln\left(x^2 + 3\right)$, find the slope of the tangent line at $x = 1$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The slope of the tangent line at a point is the derivative's value there, so first we differentiate. The inside is $u = x^2 + 3$ with $u' = 2x$.
**Step:** The chain rule gives $\dfrac{dy}{dx} = \dfrac{2x}{x^2 + 3}$.
**Step:** Substitute $x = 1$ into the derivative: $\dfrac{2\cdot 1}{1 + 3} = \dfrac{2}{4}$.
**Step:** The slope is $\dfrac12$. Check: at $x = 1$ the graph is rising, since the inside $x^2 + 3$ increases for $x > 0$, and a slope of $\dfrac12$ is positive.

---

:: id=log-chain-rule-13 kp=log-chain-rule d=3 section=log-chain-rule-sec1
? Find $\dfrac{d}{dp}\left[\,5\ln p + 2\ln(1 - p)\,\right]$.

**Answer:** \frac{5}{p}-\frac{2}{1-p}

**Solution:**
**Step:** The function is a sum, so we differentiate each term and add. The first term is a constant times $\ln p$, whose derivative is $\dfrac1p$. The second is a constant times the logarithm of a function.
**Step:** For the first term, $\dfrac{d}{dp}\left(5\ln p\right) = \dfrac5p$.
**Step:** For the second term, the inside is $u = 1 - p$ with $u' = -1$, so $\dfrac{d}{dp}\ln(1-p) = \dfrac{-1}{1-p}$, and the factor $2$ gives $-\dfrac{2}{1-p}$.
**Step:** Adding, $\dfrac{d}{dp}\left[5\ln p + 2\ln(1-p)\right] = \dfrac5p - \dfrac{2}{1-p}$. Functions of this shape come up when we write the log-likelihood of $5$ successes and $2$ failures.

---

:: id=log-chain-rule-14 kp=log-chain-rule d=4 section=log-chain-rule-sec1
? Let $h(p) = 4\ln p + 6\ln(1 - p)$. Find $h'\!\left(\dfrac{2}{5}\right)$.

**Answer:** 0

**Solution:**
**Step:** First differentiate. The first term gives $\dfrac4p$. For the second, the inside is $1 - p$ with derivative $-1$, so the chain rule gives $6\cdot\dfrac{-1}{1-p}$:
$$h'(p) = \frac{4}{p} - \frac{6}{1-p}.$$
**Step:** Substitute $p = \dfrac25$. Then $1 - p = \dfrac35$.
**Step:** The first term is $\dfrac{4}{2/5} = 4\cdot\dfrac52 = 10$. The second is $\dfrac{6}{3/5} = 6\cdot\dfrac53 = 10$.
**Step:** So $h'\!\left(\tfrac25\right) = 10 - 10 = 0$. The slope is zero, which means the graph of $h$ is flat at $p = \dfrac25$: that is where $h$ reaches its maximum.

---

:: id=log-chain-rule-15 kp=log-chain-rule d=1 section=log-chain-rule-sec2
? Calculate $\dfrac{dy}{dx}$ for $y = \log_4(3x + 1)$.

**Answer:** \frac{3}{(3x+1)\ln 4}

**Solution:**
**Step:** For a logarithm with base $a$ of a function $u$, the chain rule gives $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$. Here the base is $a = 4$ and the inside is $u = 3x + 1$.
**Step:** The derivative of the inside is $u' = 3$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{3}{(3x+1)\ln 4}$. The $\ln 4$ is a number that comes from the base, not from the inside.

---

:: id=log-chain-rule-16 kp=log-chain-rule d=1 section=log-chain-rule-sec2
? Calculate $\dfrac{dy}{dx}$ for $y = \log_2(7x)$.

**Answer:** \frac{1}{x\ln 2}

**Solution:**
**Step:** We use $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$ with the base $a = 2$ and the inside $u = 7x$.
**Step:** The derivative of the inside is $u' = 7$, so $\dfrac{dy}{dx} = \dfrac{7}{7x\ln 2}$.
**Step:** The $7$ cancels, and $\dfrac{dy}{dx} = \dfrac{1}{x\ln 2}$. The constant factor inside only shifts the graph, so it does not change the slope formula for $\log_2 x$.

---

:: id=log-chain-rule-17 kp=log-chain-rule d=2 section=log-chain-rule-sec2
? Find $\dfrac{dy}{dx}$ for $y = \log\left(x^2 + 5\right)$, where $\log$ has base $10$.

**Answer:** \frac{2x}{(x^2+5)\ln 10}

**Solution:**
**Step:** A logarithm written without a base has base $10$, so $a = 10$. The inside is $u = x^2 + 5$, and the rule is $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$.
**Step:** By the power rule, $u' = 2x$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{2x}{(x^2+5)\ln 10}$.
**Step:** The constant $\ln 10 \approx 2.30$ sits in the denominator and shrinks the slope compared with the natural-log case $\dfrac{2x}{x^2+5}$.

---

:: id=log-chain-rule-18 kp=log-chain-rule d=2 section=log-chain-rule-sec2
? Find $\dfrac{dy}{dx}$ for $y = \log_5(1 - 2x)$.

**Answer:** -\frac{2}{(1-2x)\ln 5}

**Solution:**
**Step:** The base is $a = 5$ and the inside is $u = 1 - 2x$, so we use $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$.
**Step:** The derivative of the inside is $u' = -2$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{-2}{(1-2x)\ln 5}$.
**Step:** The minus sign comes from the inside function, which decreases as $x$ increases. The slope is therefore negative wherever $1 - 2x > 0$, which is where the logarithm is defined.

---

:: id=log-chain-rule-19 kp=log-chain-rule d=3 section=log-chain-rule-sec2
? Find $\dfrac{dy}{dx}$ for $y = \log_3\left(x^3 + 2x\right)$.

**Answer:** \frac{3x^2+2}{(x^3+2x)\ln 3}

**Solution:**
**Step:** The base is $a = 3$ and the inside is $u = x^3 + 2x$. The rule is $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$.
**Step:** Differentiate the inside term by term with the power rule: $u' = 3x^2 + 2$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{3x^2+2}{(x^3+2x)\ln 3}$.
**Step:** As before, the inside function appears unchanged in the denominator and its derivative in the numerator. There is nothing to cancel, because $3x^2 + 2$ is not a multiple of $x$.

---

:: id=log-chain-rule-20 kp=log-chain-rule d=4 section=log-chain-rule-sec3
? Calculate $\dfrac{dy}{dx}$ for $y = \log_4(\ln x)$.

**Answer:** \frac{1}{x\ln x\ln 4}

**Solution:**
**Step:** There are two layers: the outer function is $\log_4$ and the inside is $u = \ln x$. The rule for a base $a$ is $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$.
**Step:** The inside is a logarithm too, and its derivative is $u' = \dfrac1x$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{1/x}{(\ln x)\ln 4}$.
**Step:** Clear the fraction in the numerator by moving the $x$ to the denominator: $\dfrac{dy}{dx} = \dfrac{1}{x\,\ln x\,\ln 4}$.
**Step:** Both $\ln x$ and $\ln 4$ appear, and they are different things: the first is the inside function and the second is a number from the base.

---

:: id=log-chain-rule-21 kp=log-chain-rule d=3 section=log-chain-rule-sec2
? Given $y = \log_3(2x + 1)$, find the slope of the tangent line at $x = 1$.

**Answer:** \frac{2}{3\ln 3}

**Solution:**
**Step:** The slope at $x = 1$ is the derivative evaluated at $x = 1$, so first differentiate. The base is $3$ and the inside is $u = 2x + 1$ with $u' = 2$.
**Step:** The chain rule gives $\dfrac{dy}{dx} = \dfrac{u'}{u\ln 3} = \dfrac{2}{(2x+1)\ln 3}$.
**Step:** Substitute $x = 1$. The inside becomes $2\cdot 1 + 1 = 3$.
**Step:** The slope is $\dfrac{2}{3\ln 3}$, which is about $\dfrac{2}{3.30} \approx 0.61$.

---

:: id=log-chain-rule-22 kp=log-chain-rule d=3 section=log-chain-rule-sec1
? Given $y = \ln(4x - 1)$, find the slope of the tangent line at $x = 1$.

**Answer:** \frac{4}{3}

**Solution:**
**Step:** The slope of the tangent line is the derivative at the point. The inside is $u = 4x - 1$ with $u' = 4$, so by the chain rule $\dfrac{dy}{dx} = \dfrac{4}{4x - 1}$.
**Step:** At $x = 1$ the inside is $4\cdot 1 - 1 = 3$.
**Step:** So the slope is $\dfrac{4}{3}$.
**Step:** Sanity check: at $x = 1$ the logarithm is defined, since $4x - 1 = 3 > 0$, and the function is increasing there, so a positive slope is expected.

---

:: id=log-chain-rule-23 kp=log-chain-rule d=4 section=log-chain-rule-sec3
? Find $\dfrac{dy}{dx}$ for $y = \ln(\ln x)$.

**Answer:** \frac{1}{x\ln x}

**Solution:**
**Step:** The function is a logarithm of a logarithm. The outer function is $\ln$ and the inside is $u = \ln x$, so we use $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$.
**Step:** The derivative of the inside is $u' = \dfrac1x$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{1/x}{\ln x} = \dfrac{1}{x\ln x}$.
**Step:** Check where it is defined: the inside $\ln x$ must be positive, so $x > 1$. For such $x$ the derivative is positive, so the function increases.

---

:: id=log-chain-rule-24 kp=log-chain-rule d=3 section=log-chain-rule-sec1
? Given $y = \ln\left(x^2 - 4\right)$, find the slope of the tangent line at $x = 3$.

**Answer:** \frac{6}{5}

**Solution:**
**Step:** First find the derivative. The inside is $u = x^2 - 4$ with $u' = 2x$, so $\dfrac{dy}{dx} = \dfrac{2x}{x^2 - 4}$.
**Step:** Substitute $x = 3$ into the derivative: the numerator is $2\cdot 3 = 6$ and the denominator is $3^2 - 4 = 5$.
**Step:** Dividing, the slope of the tangent line at $x = 3$ is $\dfrac65$.
**Step:** The point $x = 3$ is allowed, because $x^2 - 4 = 5 > 0$ there. The function is defined only where $x^2 > 4$.

---

:: id=log-chain-rule-25 kp=log-chain-rule d=5 section=log-chain-rule-sec3
? Find $\dfrac{dy}{dx}$ for $y = \log_2\left(\ln\left(x^2\right)\right)$.

**Answer:** \frac{2}{x\ln(x^2)\ln 2}

**Solution:**
**Step:** There are three layers: $\log_2$ of $\ln$ of $x^2$. Work from the outside in. The outer function is $\log_2$, whose rule is $\dfrac{d}{dx}\left(\log_2 u\right) = \dfrac{u'}{u\ln 2}$ with $u = \ln(x^2)$.
**Step:** To find $u'$ we need the chain rule again, now for $u = \ln(w)$ with $w = x^2$ and $w' = 2x$. This gives $u' = \dfrac{w'}{w} = \dfrac{2x}{x^2} = \dfrac{2}{x}$.
**Step:** Substitute $u$ and $u'$ into the outer rule:
$$\frac{dy}{dx} = \frac{2/x}{\ln(x^2)\,\ln 2}.$$
**Step:** Move the $x$ of the numerator into the denominator: $\dfrac{dy}{dx} = \dfrac{2}{x\,\ln(x^2)\,\ln 2}$.
**Step:** Check: the inside layers need $x^2 > 1$ for $\ln(x^2) > 0$, so the formula is meant for $x > 1$, where it is positive.

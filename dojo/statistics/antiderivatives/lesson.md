---
topic: antiderivatives
title: Antiderivatives and the power rule
order: 221
kps:
  - key: antiderivatives
    title: "Antiderivatives of powers: the power rule ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, with fractional and negative exponents"
    prerequisites: []
---

# Lesson: full
:: id=antiderivatives-lesson minutes=18 title="Antiderivatives and the power rule"

## Undoing a derivative
:: role=tutorial kp=antiderivatives

Differentiation takes a function and returns its rate of change. An **antiderivative** goes the other way: given the rate of change, it returns a function that has it.

For example, the derivative of $x^3$ is $3x^2$. So an antiderivative of $3x^2$ is $x^3$.

There is more than one answer. Each of $x^3 + 1$, $x^3 - 4$ and $x^3 + 100$ also has derivative $3x^2$, because the derivative of a constant is $0$. Every antiderivative of $3x^2$ has the form

$$x^3 + C,$$

where $C$ is any constant, called the **constant of integration**.

We write this with the **integral sign**:

$$\int 3x^2 \, dx = x^3 + C.$$

Read it as "the integral of $3x^2$ with respect to $x$". The function inside, $3x^2$, is the **integrand**, and $dx$ names the variable. An integral with no limits is an **indefinite integral**.

---

:: role=check kp=antiderivatives id=antiderivatives-lesson-check-0
? Find all antiderivatives of $4x^3$. Write your answer with the constant $C$.

**Answer:** x^4+C

**Solution:**
**Step:** An antiderivative of $f(x)$ is a function whose derivative is $f(x)$, and every one of them has the form (one antiderivative) $+ C$. Ask yourself: what has derivative $4x^3$?
**Step:** The derivative of $x^4$ is $4x^3$, so $x^4$ works. Adding the constant $C$ gives all of them: $\int 4x^3\,dx = x^4 + C$. Differentiating $x^4 + C$ returns $4x^3 + 0$, which confirms it.

---

## The power rule for integration
:: role=tutorial kp=antiderivatives

Guessing antiderivatives one by one is slow. For powers there is a rule, and it is the power rule for derivatives run backwards.

The derivative rule says $\dfrac{d}{dx}\left(x^{n+1}\right) = (n+1)x^n$. The power was lowered by $1$ and the old power became a factor. To undo that, **raise the power by $1$ and divide by the new power**:

$$\int x^n \, dx = \frac{x^{n+1}}{n+1} + C, \qquad n \ne -1.$$

Here $n$ is the exponent of the integrand, and $C$ is the constant of integration. Always write $+C$: it is part of the answer, because the derivative of the constant is $0$ and so it cannot be seen after differentiating.

The rule needs $n \ne -1$. For $n = -1$ the formula divides by $n + 1 = 0$. The integral $\int \dfrac{1}{x}\,dx$ is handled by a different rule.

You can always check an antiderivative by differentiating it. If you get the integrand back, it is right.

---

## Example: a whole-number power
:: role=example kp=antiderivatives id=antiderivatives-sec1

Calculate $\displaystyle \int x^5 \, dx$.

**Step 1: recall the rule.** For $n \ne -1$,
$$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C.$$
The cue here is that the integrand is a single power of $x$.

**Step 2: read off $n$.** The integrand is $x^5$, so $n = 5$ and $n + 1 = 6$.

**Step 3: substitute.** Raise the power to $6$ and divide by $6$:
$$\int x^5\,dx = \frac{x^6}{6} + C.$$

**Step 4: check.** Differentiate: $\dfrac{d}{dx}\left(\dfrac{x^6}{6} + C\right) = \dfrac{1}{6}\cdot 6x^5 + 0 = x^5$. That is the integrand, so the answer is right.

---

:: role=check kp=antiderivatives id=antiderivatives-lesson-check-1
? Calculate $\displaystyle \int x^8 \, dx$. Include the constant $C$.

**Answer:** \frac{x^9}{9}+C

**Solution:**
**Step:** The power rule says $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$. Here $n = 8$, so $n + 1 = 9$.
**Step:** Raise the power to $9$ and divide by $9$: $\int x^8\,dx = \dfrac{x^9}{9} + C$. Check: the derivative of $\dfrac{x^9}{9}$ is $\dfrac{9x^8}{9} = x^8$.

---

:: role=check kp=antiderivatives id=antiderivatives-lesson-check-1b
? Calculate $\displaystyle \int x^{12} \, dx$. Include the constant $C$.

**Answer:** \frac{x^{13}}{13}+C

**Solution:**
**Step:** Recall $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ for $n \ne -1$. The exponent is $n = 12$, so the new exponent and the divisor are both $13$.
**Step:** $\int x^{12}\,dx = \dfrac{x^{13}}{13} + C$. Differentiating gives $\dfrac{13x^{12}}{13} = x^{12}$, which confirms it.

---

## Roots are fractional powers
:: role=tutorial kp=antiderivatives

The power rule works for any exponent $n \ne -1$, including fractions. A root is not in the form $x^n$ yet, so first rewrite it as a fractional power:

$$\sqrt{x} = x^{1/2}, \qquad \sqrt[3]{x} = x^{1/3}, \qquad \sqrt[m]{x^k} = x^{k/m}.$$

Then apply the rule. The new exponent is $n + 1$, which is a fraction plus $1$, and dividing by a fraction is multiplying by its reciprocal. Take your time over that step: it is where most slips happen.

---

## Example: a root
:: role=example kp=antiderivatives id=antiderivatives-sec2

Find the antiderivative of $\sqrt[5]{x}$.

**Step 1: rewrite as a power.** The integrand is a root, so write it as $x^n$. Since $\sqrt[5]{x} = x^{1/5}$, we have $n = \dfrac15$.

**Step 2: recall the rule.** $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ for $n \ne -1$. Here
$$n + 1 = \frac15 + 1 = \frac65.$$

**Step 3: substitute.** The new power is $\frac65$, and we divide by $\frac65$:
$$\int x^{1/5}\,dx = \frac{x^{6/5}}{\frac65} + C.$$

**Step 4: simplify.** Dividing by $\frac65$ means multiplying by $\frac56$:
$$\int \sqrt[5]{x}\,dx = \frac{5x^{6/5}}{6} + C.$$

**Step 5: check.** $\dfrac{d}{dx}\left(\dfrac56 x^{6/5}\right) = \dfrac56\cdot\dfrac65\,x^{1/5} = x^{1/5}$. The integrand is back.

---

:: role=check kp=antiderivatives id=antiderivatives-lesson-check-2
? Find the antiderivative of $\sqrt[3]{x^5}$. Include the constant $C$.

**Answer:** \frac{3x^{8/3}}{8}+C

**Solution:**
**Step:** First write the root as a power: $\sqrt[3]{x^5} = x^{5/3}$, so $n = \dfrac53$ in the rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** The new exponent is $n + 1 = \dfrac53 + 1 = \dfrac83$. Dividing by $\dfrac83$ is multiplying by $\dfrac38$, so $\int x^{5/3}\,dx = \dfrac{3x^{8/3}}{8} + C$. Check: $\dfrac38\cdot\dfrac83 x^{5/3} = x^{5/3}$.

---

:: role=check kp=antiderivatives id=antiderivatives-lesson-check-2b
? Find the antiderivative of $x^{3/5}$. Include the constant $C$.

**Answer:** \frac{5x^{8/5}}{8}+C

**Solution:**
**Step:** The integrand is already a power, with $n = \dfrac35$. The rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$, and here $n + 1 = \dfrac35 + \dfrac55 = \dfrac85$.
**Step:** Raise the exponent to $\dfrac85$ and divide by $\dfrac85$, which means multiplying by $\dfrac58$: $\int x^{3/5}\,dx = \dfrac{5x^{8/5}}{8} + C$. Differentiating gives $\dfrac58\cdot\dfrac85\,x^{3/5} = x^{3/5}$.

---

## Reciprocals are negative powers
:: role=tutorial kp=antiderivatives

A function that sits in the denominator is a **negative power**:

$$\frac{1}{x^k} = x^{-k}.$$

Write it that way, and the power rule applies with a negative $n$. The only forbidden value is $n = -1$, which is $\dfrac1x$ itself.

With a negative exponent, $n + 1$ is closer to $0$ than $n$ was, and it may be negative too. So the divisor is often negative, and the result carries a minus sign. For instance, $n = -4$ gives $n + 1 = -3$.

Problems may also be written as: "$F'(x) = f(x)$, find $F(x)$". This means the same thing: $F$ is an antiderivative of $f$, so $F(x) = \int f(x)\,dx$.

---

## Example: a reciprocal
:: role=example kp=antiderivatives id=antiderivatives-sec3

Given $f(x) = \dfrac{1}{x^6}$ and $F'(x) = f(x)$, find $F(x)$.

**Step 1: turn the question into an integral.** $F'(x) = f(x)$ means $F$ is an antiderivative of $f$, so
$$F(x) = \int f(x)\,dx = \int \frac{1}{x^6}\,dx.$$

**Step 2: rewrite as a power.** $\dfrac{1}{x^6} = x^{-6}$, so $n = -6$ (not $-1$, so the rule applies).

**Step 3: apply the rule.** $n + 1 = -5$, and we divide by $-5$:
$$F(x) = \frac{x^{-5}}{-5} + C = -\frac{x^{-5}}{5} + C.$$

**Step 4: write it without the negative exponent.**
$$F(x) = -\frac{1}{5x^5} + C.$$

**Step 5: check.** $\dfrac{d}{dx}\left(-\dfrac15 x^{-5}\right) = -\dfrac15\cdot(-5)x^{-6} = x^{-6}$. Back to $f$.

---

:: role=check kp=antiderivatives id=antiderivatives-lesson-check-3
? Given $f(x) = \dfrac{1}{x^7}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** -\frac{1}{6x^6}+C

**Solution:**
**Step:** $F'(x) = f(x)$ means $F(x) = \int f(x)\,dx$. Write the reciprocal as a power, $\dfrac{1}{x^7} = x^{-7}$, so $n = -7$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** Then $n + 1 = -6$, so $F(x) = \dfrac{x^{-6}}{-6} + C = -\dfrac{1}{6x^6} + C$. Check: $-\dfrac16\cdot(-6)x^{-7} = x^{-7}$.

---

:: role=check kp=antiderivatives id=antiderivatives-lesson-check-3b
? Given $f(x) = x^{-3/2}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** -\frac{2}{x^{1/2}}+C

**Solution:**
**Step:** Since $F$ is an antiderivative of $f$, $F(x) = \int x^{-3/2}\,dx$ with $n = -\dfrac32$. The power rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -\dfrac32 + 1 = -\dfrac12$. Dividing by $-\dfrac12$ is multiplying by $-2$, so $F(x) = -2x^{-1/2} + C = -\dfrac{2}{x^{1/2}} + C$. Check: $-2\cdot\left(-\dfrac12\right)x^{-3/2} = x^{-3/2}$.

---

# Lesson: recap
:: id=antiderivatives-recap minutes=4 title="Antiderivatives and the power rule: recap"

## Antiderivatives of powers
:: role=tutorial kp=antiderivatives

An antiderivative of $f$ is a function whose derivative is $f$. All of them differ by a constant, so we write $\int f(x)\,dx = F(x) + C$.

For $n \ne -1$:
$$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C.$$

Raise the power by $1$ and divide by the new power. Rewrite roots as $x^{k/m}$ and reciprocals as $x^{-k}$ first. Check by differentiating.

**Example.** $\displaystyle\int \frac{1}{\sqrt[4]{x}}\,dx$. Rewrite as $x^{-1/4}$, so $n + 1 = \dfrac34$:
$$\int x^{-1/4}\,dx = \frac{x^{3/4}}{\frac34} + C = \frac{4x^{3/4}}{3} + C.$$

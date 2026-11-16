---
topic: chain-rule-exp-log
title: The Chain Rule with Exponentials and Logarithms
order: 610
kps:
  - key: chain-rule-exp-log
    title: "Differentiating e^g, a^g, ln g and log_b g with the Chain Rule, simplifying logs first"
    prerequisites: [chain-rule/chain-rule, logarithm-laws/logarithm-laws]
---

# Lesson: full
:: id=chain-rule-exp-log-lesson minutes=14 title="The Chain Rule with Exponentials and Logarithms"

## Exponentials of an inner function
:: role=tutorial kp=chain-rule-exp-log

Since $(e^u)' = e^u$, the Chain Rule gives

$$\big(e^{g(x)}\big)' = e^{g(x)}\cdot g'(x).$$

The exponential copies itself, and then we multiply by the derivative of the exponent.

For another base $a > 0$, write $a^u = e^{u\ln a}$. Then $(a^u)' = a^u\ln a$, and with an inner function:

$$\big(a^{g(x)}\big)' = a^{g(x)}\,\ln a\cdot g'(x).$$

The $\ln a$ is a constant, so it simply rides along.

---

## Example: exponentials with a chain
:: role=example kp=chain-rule-exp-log id=chain-rule-exp-log-sec1

Differentiate $y = e^{3x^2}$ and $z = 2^{\sin x}$.

**Step 1: $y$.** The exponent is the inner function: $u = 3x^2$, $u' = 6x$.

**Step 2: so** $y' = e^{3x^2}\cdot 6x = 6xe^{3x^2}$.

**Step 3: $z$.** Base $2$, inner $u = \sin x$, $u' = \cos x$.

**Step 4: so** $z' = 2^{\sin x}\ln 2\cdot\cos x$. A common error is the power-rule answer $\sin x\cdot 2^{\sin x - 1}$: the variable is in the exponent, so the power rule does not apply.

---

:: role=check kp=chain-rule-exp-log id=chain-rule-exp-log-check-1a
? Differentiate $y = e^{-4x}$.

**Answer:** -4e^{-4x}

**Solution:**
**Step:** The exponent $u = -4x$ is the inner function, with $u' = -4$.
**Step:** The exponential copies itself, then multiply by $u'$: $y' = e^{-4x}\cdot(-4) = -4e^{-4x}$.

---

:: role=check kp=chain-rule-exp-log id=chain-rule-exp-log-check-1b
? Differentiate $y = 5^{x^2}$.

**Answer:** 2x\cdot5^{x^2}\ln5

**Solution:**
**Step:** The base is $5$, so use $(a^u)' = a^u\ln a\cdot u'$ with inner $u = x^2$ and $u' = 2x$.
**Step:** $y' = 5^{x^2}\ln 5\cdot 2x = 2x\cdot 5^{x^2}\ln 5$. The power rule does not apply: $x$ is in the exponent.

---

## Logarithms of an inner function
:: role=tutorial kp=chain-rule-exp-log

Since $(\ln u)' = \frac1u$, the Chain Rule gives

$$\big(\ln g(x)\big)' = \frac{g'(x)}{g(x)}.$$

The inner derivative goes on top, the inner function goes underneath. For another base, $\log_b u = \frac{\ln u}{\ln b}$, so

$$\big(\log_b g(x)\big)' = \frac{g'(x)}{g(x)\ln b}.$$

**Simplify first.** Before differentiating a log of a product, quotient, power or root, use the log laws to break it apart:

$$\ln(AB) = \ln A + \ln B, \qquad \ln\frac AB = \ln A - \ln B, \qquad \ln A^n = n\ln A.$$

Each piece is then a short derivative.

---

## Example: break the log apart first
:: role=example kp=chain-rule-exp-log id=chain-rule-exp-log-sec2

Differentiate $y = \ln\big(x^3\sqrt{x + 1}\big)$.

**Step 1: log laws.** $y = \ln x^3 + \ln(x + 1)^{1/2} = 3\ln x + \frac12\ln(x + 1)$.

**Step 2: differentiate each piece.** $(3\ln x)' = \frac3x$ and $\big(\frac12\ln(x + 1)\big)' = \frac12\cdot\frac{1}{x + 1}$.

**Step 3: add.** $y' = \frac3x + \frac{1}{2(x + 1)}$.

**Step 4: compare.** Without the log laws we would need $\frac{g'}{g}$ with a product rule and a chain inside $g'$, which is longer and easier to get wrong.

---

:: role=check kp=chain-rule-exp-log id=chain-rule-exp-log-check-2a
? Differentiate $y = \ln(x^2 + 1)$.

**Answer:** \frac{2x}{x^2+1}

**Solution:**
**Step:** The log is applied last, so the inner function is $g = x^2 + 1$, with $g' = 2x$.
**Step:** Inner derivative over inner function: $y' = \frac{g'}{g} = \frac{2x}{x^2 + 1}$.

---

:: role=check kp=chain-rule-exp-log id=chain-rule-exp-log-check-2b
? Differentiate $y = \ln\dfrac{x}{x + 2}$ for $x > 0$.

**Answer:** \frac{1}{x}-\frac{1}{x+2}

**Solution:**
**Step:** Use the quotient log law before differentiating: $y = \ln x - \ln(x + 2)$.
**Step:** Differentiate each term with $\frac{g'}{g}$: $y' = \frac1x - \frac{1}{x + 2}$, which also equals $\frac{2}{x(x + 2)}$.

---

# Lesson: recap
:: id=chain-rule-exp-log-recap minutes=2

## Method
:: role=tutorial kp=chain-rule-exp-log

$(e^g)' = e^gg'$, $(a^g)' = a^g\ln a\cdot g'$, $(\ln g)' = \frac{g'}{g}$, $(\log_b g)' = \frac{g'}{g\ln b}$. Break logs of products, quotients and powers apart before differentiating.

Example: $\big(\ln(\cos x)\big)' = \frac{-\sin x}{\cos x} = -\tan x$.

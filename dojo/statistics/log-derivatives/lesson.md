---
topic: log-derivatives
title: Derivatives of logarithmic functions
order: 415
kps:
  - key: log-derivatives
    title: "Derivatives of logarithms: d/dx ln x = 1/x and d/dx log_a x = 1/(x ln a), with constant multiples, sums and slopes at a point"
    prerequisites: [power-rule-derivatives, exponential-derivatives]
---

# Lesson: full
:: id=log-derivatives-lesson minutes=18 title="Derivatives of logarithmic functions"

## The derivative of the natural logarithm
:: role=tutorial kp=log-derivatives

The natural logarithm $\ln x$ is defined for $x > 0$, and its derivative is the reciprocal function:

$$\frac{d}{dx}\left(\ln x\right) = \frac{1}{x}.$$

This fits the graph. Near $x = 0$ the curve $y = \ln x$ climbs very steeply, and $\dfrac1x$ is large there. Far to the right the curve flattens out, and $\dfrac1x$ is close to $0$. The slope is positive everywhere, because $\dfrac1x > 0$ for $x > 0$.

The rules from the earlier lessons still apply. A constant factor stays in front of the derivative, a sum is differentiated term by term, and the derivative of a constant is $0$. So

$$\frac{d}{dx}\left(c \ln x\right) = c \cdot \frac{1}{x} = \frac{c}{x}.$$

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-0
? Find $f'(x)$ when $f(x) = 6 \ln x$.

**Answer:** \frac{6}{x}

**Solution:**
**Step:** The constant factor $6$ stays in front, and $\dfrac{d}{dx}\left(\ln x\right) = \dfrac{1}{x}$.
**Step:** So $f'(x) = 6 \cdot \dfrac1x = \dfrac{6}{x}$. The $6$ does not change and the logarithm is replaced by its reciprocal.

---

## Example: a constant times the natural logarithm
:: role=example kp=log-derivatives id=log-derivatives-sec1

Given $y = \dfrac{3}{5}\ln x$, find $\dfrac{dy}{dx}$.

**Step 1: recall the rules.** $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$, and a constant factor stays in front of the derivative.

**Step 2: pull out the constant.** The factor is $\dfrac35$, a number with no $x$ in it. So
$$\frac{dy}{dx} = \frac{3}{5} \cdot \frac{d}{dx}\left(\ln x\right).$$

**Step 3: differentiate the logarithm.**
$$\frac{dy}{dx} = \frac{3}{5} \cdot \frac{1}{x} = \frac{3}{5x}.$$

**Step 4: sanity check.** The answer is positive for $x > 0$, as the slope of a logarithm with a positive factor must be. The $x$ ended up in the denominator, together with the $5$ of the constant.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-1
? Given $y = \dfrac{5}{3}\ln x$, find $\dfrac{dy}{dx}$.

**Answer:** \frac{5}{3x}

**Solution:**
**Step:** The constant $\dfrac53$ stays in front, and $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$.
**Step:** So $\dfrac{dy}{dx} = \dfrac53 \cdot \dfrac1x = \dfrac{5}{3x}$. The $x$ goes into the denominator together with the $3$.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-1b
? Given $f(x) = -2\ln x$, find $f'(x)$.

**Answer:** -\frac{2}{x}

**Solution:**
**Step:** The factor is $-2$, and it stays in front of the derivative of $\ln x$.
**Step:** $f'(x) = -2 \cdot \dfrac1x = -\dfrac{2}{x}$. The slope is negative because the factor is negative.

---

## Example: a sum containing a logarithm
:: role=example kp=log-derivatives id=log-derivatives-sec2

Given $f(x) = 4\ln x + x^3 - 5$, find $f'(x)$.

**Step 1: recall the rules.** Differentiate a sum term by term. For a logarithm use $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$, for a power use $\dfrac{d}{dx}\left(x^n\right) = n x^{n-1}$, and for a constant the derivative is $0$.

**Step 2: split into terms and sort them by type.** $4\ln x$ is a constant times a logarithm, $x^3$ is a power of $x$, and $-5$ is a constant.

**Step 3: differentiate each term.**
$$\frac{d}{dx}\left(4\ln x\right) = \frac{4}{x}, \qquad \frac{d}{dx}\left(x^3\right) = 3x^2, \qquad \frac{d}{dx}(-5) = 0.$$

**Step 4: add the results.**
$$f'(x) = \frac{4}{x} + 3x^2.$$

**Step 5: sanity check.** The logarithm term gave a fraction, the power term lost one degree, and the constant disappeared. Each type followed its own rule.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-2
? Given $y = 7e^x - 3\ln x$, find $\dfrac{dy}{dx}$.

**Answer:** 7e^x-\frac{3}{x}

**Solution:**
**Step:** Differentiate term by term, using a different rule for each type. The exponential term gives $\dfrac{d}{dx}\left(7e^x\right) = 7e^x$.
**Step:** The logarithm term gives $\dfrac{d}{dx}\left(-3\ln x\right) = -\dfrac{3}{x}$, so $\dfrac{dy}{dx} = 7e^x - \dfrac3x$.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-2b
? Given $f(x) = 2^x + 6\ln x$, find $f'(x)$.

**Answer:** 2^x\ln 2+\frac{6}{x}

**Solution:**
**Step:** The term $2^x$ has the variable in the exponent, so $\dfrac{d}{dx}\left(a^x\right) = a^x \ln a$ gives $2^x \ln 2$.
**Step:** The term $6\ln x$ gives $\dfrac6x$. Adding, $f'(x) = 2^x\ln 2 + \dfrac{6}{x}$. The $\ln 2$ is a constant that belongs to the exponential rule, it is not related to $\ln x$.

---

## Logarithms with other bases
:: role=tutorial kp=log-derivatives

What if the base of the logarithm is not $e$? The change-of-base formula writes any logarithm with natural logarithms:

$$\log_a x = \frac{\ln x}{\ln a}.$$

Here $\ln a$ is just a number, because $a$ is a fixed base. So $\dfrac{1}{\ln a}$ is a constant factor, and it stays in front when we differentiate:

$$\frac{d}{dx}\left(\log_a x\right) = \frac{1}{\ln a} \cdot \frac{1}{x} = \frac{1}{x \ln a}.$$

When the base is not written, as in $\log x$, it means base $10$. So $\dfrac{d}{dx}\left(\log x\right) = \dfrac{1}{x\ln 10}$. For $a = e$ we have $\ln e = 1$, and the formula becomes $\dfrac1x$, the first rule.

---

## Example: a logarithm with another base
:: role=example kp=log-derivatives id=log-derivatives-sec3

Given $y = 3\log_5 x$, find $\dfrac{dy}{dx}$.

**Step 1: recall the rule.** For a base $a > 0$, $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$. The cue is that the logarithm has a base other than $e$.

**Step 2: keep the constant factor.** The factor $3$ stays in front: $\dfrac{dy}{dx} = 3 \cdot \dfrac{d}{dx}\left(\log_5 x\right)$.

**Step 3: apply the rule with $a = 5$.**
$$\frac{d}{dx}\left(\log_5 x\right) = \frac{1}{x \ln 5}.$$

**Step 4: combine.**
$$\frac{dy}{dx} = 3 \cdot \frac{1}{x\ln 5} = \frac{3}{x\ln 5}.$$

**Step 5: sanity check.** The factor $\ln 5$ in the denominator is a number, about $1.61$. The answer is a constant times $\dfrac1x$, as for every logarithm.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-3
? Given $y = x^4 - 2\log_3 x$, find $\dfrac{dy}{dx}$.

**Answer:** 4x^3-\frac{2}{x\ln 3}

**Solution:**
**Step:** The term $x^4$ is a power, so its derivative is $4x^3$. The term $-2\log_3 x$ has base $3$, so use $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$ with $a = 3$.
**Step:** The factor $-2$ stays in front, so $\dfrac{dy}{dx} = 4x^3 - \dfrac{2}{x\ln 3}$.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-3b
? Given $y = \log x + \ln x$, where $\log x$ has base $10$, find $\dfrac{dy}{dx}$.

**Answer:** \frac{1}{x\ln 10}+\frac{1}{x}

**Solution:**
**Step:** The two terms need different rules. With base $10$, $\dfrac{d}{dx}\left(\log x\right) = \dfrac{1}{x\ln 10}$. With base $e$, $\dfrac{d}{dx}\left(\ln x\right) = \dfrac1x$.
**Step:** Adding, $\dfrac{dy}{dx} = \dfrac{1}{x\ln 10} + \dfrac{1}{x}$. The answer is not $\dfrac{2}{x}$, because $\ln 10 \ne 1$.

---

## Example: the slope of a tangent at a point
:: role=example kp=log-derivatives id=log-derivatives-sec4

Given $y = \log_2 x + 4\ln x$, find the slope of the tangent line at $x = 1$.

**Step 1: recall the idea.** The slope of the tangent line at a point is the value of the derivative there. So we first find $\dfrac{dy}{dx}$ and then substitute $x = 1$.

**Step 2: differentiate term by term.**
$$\frac{dy}{dx} = \frac{1}{x\ln 2} + \frac{4}{x}.$$

**Step 3: substitute $x = 1$.**
$$\left.\frac{dy}{dx}\right|_{x=1} = \frac{1}{1\cdot\ln 2} + \frac{4}{1} = \frac{1}{\ln 2} + 4.$$

**Step 4: sanity check.** Since $\ln 2 \approx 0.69$, the slope is about $1.44 + 4 = 5.44$. It is positive, as it must be for logarithms with positive factors at $x > 0$.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-4
? Given $y = -\dfrac{5}{2}\ln x$, find the slope of the tangent line at $x = 1$.

**Answer:** -\frac{5}{2}

**Solution:**
**Step:** The slope is the derivative at $x = 1$. We have $\dfrac{dy}{dx} = -\dfrac52 \cdot \dfrac1x = -\dfrac{5}{2x}$.
**Step:** At $x = 1$ the slope is $-\dfrac{5}{2 \cdot 1} = -\dfrac52$.

---

:: role=check kp=log-derivatives id=log-derivatives-lesson-check-4b
? Given $y = \ln x + x^3$, find the slope of the tangent line at $x = 2$.

**Answer:** \frac{25}{2}

**Solution:**
**Step:** Differentiate term by term: $\dfrac{dy}{dx} = \dfrac1x + 3x^2$.
**Step:** Substitute $x = 2$: $\dfrac12 + 3\cdot 4 = \dfrac12 + 12 = \dfrac{25}{2}$.

---

# Lesson: recap
:: id=log-derivatives-recap minutes=3 title="Derivatives of logarithmic functions: recap"

## Differentiating logarithms
:: role=tutorial kp=log-derivatives

$$\frac{d}{dx}\left(\ln x\right) = \frac{1}{x}, \qquad \frac{d}{dx}\left(\log_a x\right) = \frac{1}{x\ln a}.$$

A logarithm without a written base has base $10$. A constant factor stays in front, a sum is differentiated term by term, and a constant such as $\ln 7$ has derivative $0$. The slope of the tangent line at a point is the derivative evaluated there.

**Example.** For $y = 5\ln x + \log_3 x - x^2$ the derivative is
$$\frac{dy}{dx} = \frac{5}{x} + \frac{1}{x\ln 3} - 2x,$$
and at $x = 1$ the slope is $5 + \dfrac{1}{\ln 3} - 2 = 3 + \dfrac{1}{\ln 3}$.

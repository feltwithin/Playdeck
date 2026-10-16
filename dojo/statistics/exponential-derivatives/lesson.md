---
topic: exponential-derivatives
title: Derivatives of exponential functions
order: 235
kps:
  - key: exponential-derivatives
    title: "Derivatives of eˣ and aˣ: d/dx eˣ = eˣ, d/dx aˣ = aˣ ln a, combined with constants, constant multiples and powers"
    prerequisites: [power-rule-derivatives]
---

# Lesson: full
:: id=exponential-derivatives-lesson minutes=15 title="Derivatives of exponential functions"

## The function that is its own derivative
:: role=tutorial kp=exponential-derivatives

The power rule handles $x^n$, where the variable is in the base. In an exponential function the variable sits in the **exponent**, and the power rule does not apply.

The natural exponential $f(x) = e^x$ has a remarkable property: differentiating it gives the same function back,

$$\frac{d}{dx}\left(e^x\right) = e^x.$$

At every point, the slope of the graph of $e^x$ equals the height of the graph. Among all functions, $e^x$ is the only one (up to a constant factor) that behaves like this.

The rules from the power rule lesson still hold. A constant factor waits outside, a sum is differentiated term by term, and a constant has derivative $0$.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-0
? Find $f'(x)$ when $f(x) = 7e^x$.

**Answer:** 7e^x

**Solution:**
**Step:** The derivative of $e^x$ is $e^x$ itself, and a constant factor stays in front: $\dfrac{d}{dx}\left(c\,e^x\right) = c\,e^x$.
**Step:** With $c = 7$, we get $f'(x) = 7e^x$. Notice that the $7$ does not change and the exponential is not touched.

---

## Example: a multiple of eˣ plus a constant
:: role=example kp=exponential-derivatives id=exponential-derivatives-sec1

Given $f(x) = 5e^x + \ln 4$, find $f'(x)$.

**Step 1: recall the rules.** $\dfrac{d}{dx}\left(e^x\right) = e^x$, a constant factor stays in front, a sum is differentiated term by term, and the derivative of a constant is $0$.

**Step 2: split into terms.** There are two terms, $5e^x$ and $\ln 4$.

**Step 3: spot the constant.** $\ln 4$ is the logarithm of a fixed number. It has no $x$ in it, so it is a constant, not a function of $x$. Its derivative is $0$.

**Step 4: differentiate and add.**
$$f'(x) = 5\cdot e^x + 0 = 5e^x.$$

**Step 5: sanity check.** The constant disappeared, and the exponential part kept its factor $5$. A constant added at the end only shifts the graph up, and shifting does not change slopes.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-1
? Given $f(x) = \ln 9 - 2e^x$, find $f'(x)$.

**Answer:** -2e^x

**Solution:**
**Step:** Differentiate term by term. $\ln 9$ is a number with no $x$, so it is a constant and its derivative is $0$.
**Step:** For the second term, the factor $-2$ stays and $\dfrac{d}{dx}\left(e^x\right) = e^x$, so $f'(x) = 0 - 2e^x = -2e^x$.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-1b
? Given $f(x) = \sqrt{3} + 4e^x$, find $f'(x)$.

**Answer:** 4e^x

**Solution:**
**Step:** The derivative of a sum is the sum of the derivatives. $\sqrt{3}$ has no $x$, so it is a constant with derivative $0$.
**Step:** The other term gives $4\cdot e^x$, because a constant factor stays in front. So $f'(x) = 4e^x$.

---

## Example: a multiple of eˣ plus a polynomial
:: role=example kp=exponential-derivatives id=exponential-derivatives-sec2

Given $f(x) = 3e^x + 4x^3 - 5x^2$, find $f'(x)$.

**Step 1: recall the rules.** For the exponential term, $\dfrac{d}{dx}\left(e^x\right) = e^x$. For the powers of $x$, $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$. Constant factors stay in front, and a sum is differentiated term by term.

**Step 2: sort the terms by type.** $3e^x$ is an exponential term, because $x$ is in the exponent. $4x^3$ and $5x^2$ are power terms, because $x$ is in the base. Each type has its own rule, so we must not mix them up.

**Step 3: differentiate each term.**
$$\frac{d}{dx}\left(3e^x\right) = 3e^x, \qquad \frac{d}{dx}\left(4x^3\right) = 4\cdot 3x^2 = 12x^2, \qquad \frac{d}{dx}\left(5x^2\right) = 5\cdot 2x = 10x.$$

**Step 4: put the signs back and add.**
$$f'(x) = 3e^x + 12x^2 - 10x.$$

**Step 5: sanity check.** The exponential term kept its $e^x$. The power terms lost one degree. If $e^x$ had turned into $x\,e^{x-1}$, we would have applied the power rule to the wrong kind of term.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-2
? Given $f(x) = 6e^x + x^4 - 2x$, find $f'(x)$.

**Answer:** 6e^x+4x^3-2

**Solution:**
**Step:** Sort the terms. $6e^x$ has $x$ in the exponent, so $\dfrac{d}{dx}\left(6e^x\right) = 6e^x$. The other two are powers of $x$, so use $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$.
**Step:** $\dfrac{d}{dx}\left(x^4\right) = 4x^3$ and $\dfrac{d}{dx}(-2x) = -2$. Adding gives $f'(x) = 6e^x + 4x^3 - 2$.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-2b
? Given $f(x) = e^x + 3x^5 - 8$, find $f'(x)$.

**Answer:** e^x+15x^4

**Solution:**
**Step:** The term $e^x$ differentiates to $e^x$. The term $3x^5$ is a power, so the power rule gives $3\cdot 5x^4 = 15x^4$.
**Step:** The constant $-8$ has derivative $0$, so $f'(x) = e^x + 15x^4$.

---

## Bases other than e
:: role=tutorial kp=exponential-derivatives

What if the base is another positive number $a$, such as $2^x$ or $10^x$? The rule is almost the same, with one extra factor, the natural logarithm of the base:

$$\frac{d}{dx}\left(a^x\right) = a^x\ln a.$$

So we keep the function and multiply by $\ln a$. This contains the first rule as a special case. For $a = e$ we have $\ln e = 1$, so $\dfrac{d}{dx}\left(e^x\right) = e^x\cdot 1 = e^x$.

Notice that $\ln a$ is just a number, such as $\ln 2 \approx 0.693$. It is not a function of $x$.

---

## Example: an exponential with another base
:: role=example kp=exponential-derivatives id=exponential-derivatives-sec3

Given $f(x) = 4\cdot 3^x$, find $f'(x)$.

**Step 1: recall the rule.** $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ for any base $a > 0$. The cue is a constant base with $x$ in the exponent.

**Step 2: keep the constant factor.** The factor $4$ stays in front, so $f'(x) = 4\cdot\dfrac{d}{dx}\left(3^x\right)$.

**Step 3: apply the rule with $a = 3$.**
$$\frac{d}{dx}\left(3^x\right) = 3^x\ln 3.$$

**Step 4: combine.**
$$f'(x) = 4\cdot 3^x\ln 3 = 4\ln 3\cdot 3^x.$$

**Step 5: sanity check.** The answer is still a multiple of $3^x$, as the rule predicts. And $\ln 3$ is a number, so the factor $4\ln 3$ is a constant.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-3
? Given $f(x) = 6\cdot 5^x$, find $f'(x)$.

**Answer:** 6\ln 5\cdot 5^x

**Solution:**
**Step:** The base is the constant $5$ and $x$ is in the exponent, so use $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$ with $a = 5$.
**Step:** The factor $6$ stays in front, so $f'(x) = 6\cdot 5^x\ln 5 = 6\ln 5\cdot 5^x$.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-3b
? Given $f(x) = 2^x + 3e^x$, find $f'(x)$.

**Answer:** 2^x\ln 2+3e^x

**Solution:**
**Step:** Differentiate term by term, using a different rule for each base. For base $2$ we use $\dfrac{d}{dx}\left(a^x\right) = a^x\ln a$, which gives $2^x\ln 2$.
**Step:** For base $e$, $\ln e = 1$, so $\dfrac{d}{dx}\left(3e^x\right) = 3e^x$. Adding, $f'(x) = 2^x\ln 2 + 3e^x$.

---

## Why the rules hold
:: role=tutorial kp=exponential-derivatives

Start from the limit definition of the derivative, with $f(x) = e^x$:

$$f'(x) = \lim_{h\to 0}\frac{e^{x+h} - e^x}{h}.$$

Since $e^{x+h} = e^x e^h$, the factor $e^x$ comes out of the numerator and does not depend on $h$:

$$f'(x) = e^x\cdot\lim_{h\to 0}\frac{e^h - 1}{h}.$$

The remaining limit equals $1$. That is exactly what makes $e$ special among bases. So $f'(x) = e^x\cdot 1 = e^x$.

For another base, write $a^x = e^{x\ln a}$. The same slope-equals-height behaviour, with the extra factor $\ln a$ from the exponent, gives $a^x\ln a$.

---

:: role=check kp=exponential-derivatives id=exponential-derivatives-lesson-check-4
? Use $\displaystyle\lim_{h\to 0}\frac{e^h - 1}{h} = 1$ to find $\displaystyle\lim_{h\to 0}\frac{e^{3+h} - e^3}{h}$.

**Answer:** e^3

**Solution:**
**Step:** The limit is the definition of the derivative of $f(x) = e^x$ at $x = 3$. We can also evaluate it directly: $e^{3+h} = e^3e^h$, so the numerator is $e^3\left(e^h - 1\right)$.
**Step:** Pull $e^3$ out of the limit: $e^3\cdot\lim_{h\to 0}\dfrac{e^h - 1}{h} = e^3\cdot 1 = e^3$. This matches $f'(3) = e^3$ from $\dfrac{d}{dx}\left(e^x\right) = e^x$.

---

# Lesson: recap
:: id=exponential-derivatives-recap minutes=3 title="Derivatives of exponential functions: recap"

## Differentiating exponentials
:: role=tutorial kp=exponential-derivatives

$$\frac{d}{dx}\left(e^x\right) = e^x, \qquad \frac{d}{dx}\left(a^x\right) = a^x\ln a.$$

Use these when $x$ is in the exponent. Use the power rule when $x$ is in the base. A constant factor stays in front, a sum is differentiated term by term, and a constant such as $\ln 5$ or $\pi$ has derivative $0$.

**Example.** Differentiate $f(x) = 2\cdot 7^x + 5e^x - x^3 + \ln 2$. The terms give $2\ln 7\cdot 7^x$, $5e^x$, $-3x^2$ and $0$, so
$$f'(x) = 2\ln 7\cdot 7^x + 5e^x - 3x^2.$$

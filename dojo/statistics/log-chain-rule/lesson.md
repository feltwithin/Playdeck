---
topic: log-chain-rule
title: The chain rule with logarithms
order: 416
kps:
  - key: log-chain-rule
    title: "Derivatives of logarithms of a function: d/dx ln u = u'/u and d/dx log_a u = u'/(u ln a), including ln(ax + b), ln(1 − p) and nested logarithms"
    prerequisites: [log-derivatives, power-rule-derivatives]
---

# Lesson: full
:: id=log-chain-rule-lesson minutes=18 title="The chain rule with logarithms"

## A logarithm of something other than x
:: role=tutorial kp=log-chain-rule

So far we have differentiated $\ln x$, where the input of the logarithm is the variable itself. Many functions, such as $\ln(2x + 1)$ or $\ln(1 - p)$, have a **more complicated expression** inside the logarithm. This is a *composite* function: an inner function $u$ is fed into the outer function $\ln$.

The **chain rule** differentiates a composite function in two pieces. For $y = \ln u$ with $u = u(x)$,

$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = \frac{1}{u} \cdot u'.$$

In words: differentiate the outer function, keeping the inside as it is, and then multiply by the derivative of the inside. The result is a fraction,

$$\frac{d}{dx}\left(\ln u\right) = \frac{u'}{u}.$$

**Example.** For $y = \ln(2x + 1)$ the inside is $u = 2x + 1$, with $u' = 2$. So
$$\frac{dy}{dx} = \frac{2}{2x + 1}.$$
Notice that the answer is *not* $\dfrac{1}{2x+1}$. The factor $2$ from the inside must be there.

---

:: role=check kp=log-chain-rule id=log-chain-rule-lesson-check-0
? Find $\dfrac{dy}{dx}$ for $y = \ln(5x + 3)$.

**Answer:** \frac{5}{5x+3}

**Solution:**
**Step:** The inside is $u = 5x + 3$, so $u' = 5$. By the chain rule, $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{5}{5x + 3}$. The $5$ in the numerator is the derivative of the inside.

---

## Example: the natural logarithm of a function
:: role=example kp=log-chain-rule id=log-chain-rule-sec1

Find the derivative of $f(x) = \ln\left(x^3 - 2x\right)$.

**Step 1: recall the rule.** For $y = \ln u$, $\dfrac{dy}{dx} = \dfrac{u'}{u}$. The cue is that the input of the logarithm is not just $x$.

**Step 2: name the inside function and differentiate it.** Let $u = x^3 - 2x$. By the power rule,
$$u' = 3x^2 - 2.$$

**Step 3: apply the rule.** The numerator is $u'$ and the denominator is $u$ itself:
$$f'(x) = \frac{3x^2 - 2}{x^3 - 2x}.$$

**Step 4: sanity check.** The expression inside the logarithm appears unchanged in the denominator, and its derivative is in the numerator. Do not simplify by cancelling $x$, because $3x^2 - 2$ is not a multiple of $x$.

---

:: role=check kp=log-chain-rule id=log-chain-rule-lesson-check-1
? Find $f'(x)$ for $f(x) = \ln(4x - 3)$.

**Answer:** \frac{4}{4x-3}

**Solution:**
**Step:** The inside is $u = 4x - 3$, so $u' = 4$.
**Step:** Using $\dfrac{d}{dx}\left(\ln u\right) = \dfrac{u'}{u}$, we get $f'(x) = \dfrac{4}{4x - 3}$.

---

:: role=check kp=log-chain-rule id=log-chain-rule-lesson-check-1b
? Find $f'(x)$ for $f(x) = \ln\left(x^2 + 6x\right)$.

**Answer:** \frac{2x+6}{x^2+6x}

**Solution:**
**Step:** The inside is $u = x^2 + 6x$. By the power rule $u' = 2x + 6$.
**Step:** The derivative of the logarithm is $\dfrac{u'}{u}$, so $f'(x) = \dfrac{2x + 6}{x^2 + 6x}$.

---

## Logarithms with other bases
:: role=tutorial kp=log-chain-rule

For a base $a$ we know $\dfrac{d}{dx}\left(\log_a x\right) = \dfrac{1}{x\ln a}$. The chain rule works in the same way: the derivative of the outer function is evaluated at $u$, and we multiply by $u'$:

$$\frac{d}{dx}\left(\log_a u\right) = \frac{u'}{u\ln a}.$$

Remember that $\ln a$ is a number, so it only waits in the denominator. For $a = e$, $\ln e = 1$ and we get the first rule back.

---

## Example: a logarithm with another base
:: role=example kp=log-chain-rule id=log-chain-rule-sec2

Find $\dfrac{dy}{dx}$ for $y = \log_2\left(3x^2 + 1\right)$.

**Step 1: recall the rule.** For a base $a$, $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$.

**Step 2: identify the base and the inside.** The base is $a = 2$ and the inside is $u = 3x^2 + 1$, so $u' = 6x$.

**Step 3: substitute.**
$$\frac{dy}{dx} = \frac{6x}{\left(3x^2 + 1\right)\ln 2}.$$

**Step 4: sanity check.** The same three pieces appear as in the natural-log case: $u'$ on top, $u$ in the denominator, plus the constant $\ln 2$ from the base.

---

:: role=check kp=log-chain-rule id=log-chain-rule-lesson-check-2
? Find $\dfrac{dy}{dx}$ for $y = \log_5(2x - 7)$.

**Answer:** \frac{2}{(2x-7)\ln 5}

**Solution:**
**Step:** The base is $a = 5$ and the inside is $u = 2x - 7$, so $u' = 2$.
**Step:** Using $\dfrac{d}{dx}\left(\log_a u\right) = \dfrac{u'}{u\ln a}$, we get $\dfrac{dy}{dx} = \dfrac{2}{(2x-7)\ln 5}$.

---

:: role=check kp=log-chain-rule id=log-chain-rule-lesson-check-2b
? Find $\dfrac{dy}{dx}$ for $y = \log\left(x^2 + 5\right)$, where $\log$ has base $10$.

**Answer:** \frac{2x}{(x^2+5)\ln 10}

**Solution:**
**Step:** With no written base, $\log$ means base $10$. So $a = 10$, and the inside is $u = x^2 + 5$ with $u' = 2x$.
**Step:** Then $\dfrac{dy}{dx} = \dfrac{u'}{u\ln a} = \dfrac{2x}{(x^2+5)\ln 10}$.

---

## Example: a logarithm inside a logarithm
:: role=example kp=log-chain-rule id=log-chain-rule-sec3

Find $\dfrac{dy}{dx}$ for $y = \log_3(\ln x)$.

**Step 1: identify the layers.** The outer function is $\log_3$ and the inside is $u = \ln x$. The inside is itself a logarithm, and we know its derivative from the last lesson: $u' = \dfrac1x$.

**Step 2: apply the rule for base $3$.**
$$\frac{dy}{dx} = \frac{u'}{u\ln 3} = \frac{1/x}{(\ln x)\ln 3}.$$

**Step 3: simplify the complex fraction.** Dividing $\dfrac1x$ by $(\ln x)\ln 3$ moves everything into the denominator:
$$\frac{dy}{dx} = \frac{1}{x\,(\ln x)\,\ln 3}.$$

**Step 4: sanity check.** Both $\ln x$ and $\ln 3$ appear in the denominator. The first comes from the inside function $u$, and the second from the base.

---

:: role=check kp=log-chain-rule id=log-chain-rule-lesson-check-3
? Find $\dfrac{dy}{dx}$ for $y = \ln\left(\ln x\right)$.

**Answer:** \frac{1}{x\ln x}

**Solution:**
**Step:** The inside is $u = \ln x$, with $u' = \dfrac1x$. For the natural logarithm of $u$, $\dfrac{dy}{dx} = \dfrac{u'}{u}$.
**Step:** So $\dfrac{dy}{dx} = \dfrac{1/x}{\ln x} = \dfrac{1}{x\ln x}$.

---

:: role=check kp=log-chain-rule id=log-chain-rule-lesson-check-3b
? Find $\dfrac{dy}{dx}$ for $y = \log_2\left(\sqrt{x}\right)$.

**Answer:** \frac{1}{2x\ln 2}

**Solution:**
**Step:** The inside is $u = \sqrt{x} = x^{1/2}$, with $u' = \dfrac{1}{2\sqrt{x}}$. The base is $2$, so $\dfrac{dy}{dx} = \dfrac{u'}{u\ln 2}$.
**Step:** Substituting, $\dfrac{dy}{dx} = \dfrac{1/(2\sqrt x)}{\sqrt{x}\,\ln 2} = \dfrac{1}{2\sqrt x\sqrt x\ln 2} = \dfrac{1}{2x\ln 2}$, because $\sqrt{x}\cdot\sqrt{x} = x$.

---

# Lesson: recap
:: id=log-chain-rule-recap minutes=3 title="The chain rule with logarithms: recap"

## Logarithms of a function
:: role=tutorial kp=log-chain-rule

$$\frac{d}{dx}\left(\ln u\right) = \frac{u'}{u}, \qquad \frac{d}{dx}\left(\log_a u\right) = \frac{u'}{u\ln a}.$$

Name the inside function $u$, differentiate it, put $u'$ on top, and keep $u$ in the denominator (with $\ln a$ next to it for another base). The variable can be $p$ or $\theta$ instead of $x$.

**Example.** For $y = \ln(1 - p)$ the inside is $u = 1 - p$ with $u' = -1$, so
$$\frac{dy}{dp} = \frac{-1}{1 - p} = -\frac{1}{1-p}.$$

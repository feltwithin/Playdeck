---
topic: logarithm-laws
title: Logarithms and their laws
order: 170
kps:
  - key: logarithm-laws
    title: "Evaluating logarithms, expanding and combining them with the log laws, and changing the base"
    prerequisites: [exponential-functions/exponential-functions]
---

# Lesson: full
:: id=logarithm-laws-lesson minutes=15 title="Logarithms and their laws"

## A logarithm is an exponent
:: role=tutorial kp=logarithm-laws

For $a > 0$, $a \ne 1$ and $x > 0$, $\log_a x$ answers: **to what power must I raise $a$ to get $x$?**

$$y = \log_a x \iff a^y = x.$$

So $\log_2 8 = 3$ because $2^3 = 8$, $\log_{10} 0.01 = -2$, and $\log_5 1 = 0$. Exponential and logarithm undo each other:

$$a^{\log_a x} = x \ (x > 0), \qquad \log_a(a^x) = x.$$

The graph of $\log_a x$ ($a > 1$) has domain $(0, \infty)$, range $\mathbb{R}$, passes through $(1, 0)$ and $(a, 1)$, and plunges to $-\infty$ as $x \to 0^+$. Special names: $\ln x = \log_e x$ and $\log x = \log_{10} x$.

To evaluate $\log_a x$ by hand, write $x$ as a power of the base (or of a common base).

---

## Example: evaluating a logarithm
:: role=example kp=logarithm-laws id=logarithm-laws-sec1

Find $\log_8 2$ and $\log_4 \frac18$.

**Step 1: the definition.** $\log_8 2 = y$ means $8^y = 2$. Both are powers of $2$: $(2^3)^y = 2^1$, so $3y = 1$ and $y = \frac13$.

**Step 2: the second log.** $\log_4\frac18 = y$ means $4^y = \frac18$, that is $2^{2y} = 2^{-3}$.

**Step 3: solve.** $2y = -3$, so $y = -\frac32$.

**Step 4: check.** $4^{-3/2} = \frac{1}{(\sqrt4)^3} = \frac18$ ✓. A fraction below $1$ always has a negative logarithm when the base is above $1$.

---

:: role=check kp=logarithm-laws id=logarithm-laws-check-1a
? Find $\log_9 27$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** $9^y = 27$ means $3^{2y} = 3^3$, so $y = \frac32$. Answering $3$ divides $27$ by $9$ instead of finding an exponent.

---

:: role=check kp=logarithm-laws id=logarithm-laws-check-1b
? Find $e^{2\ln 5}$.

**Answer:** 25

**Solution:**
**Step:** $2\ln 5 = \ln 5^2 = \ln 25$, and $e^{\ln 25} = 25$ because $e^x$ and $\ln x$ undo each other. Answering $10$ treats it as $2 \cdot 5$.

---

## The laws of logarithms
:: role=tutorial kp=logarithm-laws

Logarithms are exponents, so the laws of exponents become, for $x, y > 0$ and any real $r$:

$$\log_a(xy) = \log_a x + \log_a y, \qquad \log_a\frac{x}{y} = \log_a x - \log_a y, \qquad \log_a(x^r) = r\log_a x.$$

**Change of base** lets a calculator's $\ln$ key compute any log:

$$\log_a x = \frac{\ln x}{\ln a}.$$

There is **no** law for $\log_a(x + y)$: $\ln(x + y) \ne \ln x + \ln y$, and $\frac{\ln x}{\ln y} \ne \ln\frac xy$.

To **expand**, apply quotient, then product, then power laws, writing roots as powers. To **combine**, run them backwards: coefficients become powers, plus signs multiply, minus signs divide.

---

## Example: expanding and combining
:: role=example kp=logarithm-laws id=logarithm-laws-sec2

(a) Expand $\ln\dfrac{x^3\sqrt y}{z^2}$. (b) Write $2\ln x - \ln(x + 1) + 3\ln y$ as one logarithm.

**Step 1: (a) quotient law.** $\ln(x^3\sqrt y) - \ln z^2$.

**Step 2: (a) product and power laws.** $\ln x^3 + \ln y^{1/2} - \ln z^2 = 3\ln x + \frac12\ln y - 2\ln z$.

**Step 3: (b) power law backwards.** $2\ln x = \ln x^2$ and $3\ln y = \ln y^3$.

**Step 4: (b) combine.** Plus signs multiply and the minus sign divides:

$$\ln x^2 + \ln y^3 - \ln(x + 1) = \ln\frac{x^2y^3}{x + 1}.$$

---

:: role=check kp=logarithm-laws id=logarithm-laws-check-2a
? Find $\log_6 9 + \log_6 4$.

**Answer:** 2

**Solution:**
**Step:** Product law: $\log_6(9 \cdot 4) = \log_6 36 = 2$, since $6^2 = 36$. The trap is $\log_6 13$: logs of a product add, not logs of a sum.

---

:: role=check kp=logarithm-laws id=logarithm-laws-check-2b
? Use the change-of-base formula to find $\log_5 20$, to three decimal places.

**Answer:** 1.861
**Tolerance:** 0.0005

**Solution:**
**Step:** $\log_5 20 = \frac{\ln 20}{\ln 5} \approx \frac{2.9957}{1.6094} \approx 1.861$. It must lie between $1$ and $2$, since $5 < 20 < 25$. Computing $\ln\frac{20}{5}$ instead is the trap.

---

# Lesson: recap
:: id=logarithm-laws-recap minutes=3

## Method
:: role=tutorial kp=logarithm-laws

$\log_a x = y \iff a^y = x$. Evaluate by writing $x$ as a power of the base. $a^{\log_a x} = x$, $\log_a a^x = x$.

Laws: product → sum, quotient → difference, power → coefficient. Change of base: $\log_a x = \frac{\ln x}{\ln a}$. No law for $\log(x + y)$.

Example: $\log_8 60 - \log_8 3 - \log_8 5 = \log_8 4 = \frac23$.

---
topic: exponential-and-log-equations
title: Solving exponential and logarithmic equations
order: 180
kps:
  - key: exp-log-equations
    title: "Solving equations with the unknown in an exponent or inside a logarithm, and checking the domain"
    prerequisites: [logarithm-laws/logarithm-laws]
---

# Lesson: full
:: id=exp-log-equations-lesson minutes=16 title="Solving exponential and logarithmic equations"

## Unknown in an exponent
:: role=tutorial kp=exp-log-equations

When the unknown sits **in an exponent**:

1. **Isolate** the power, so it stands alone: $a^{(\dots)} = \text{number}$.
2. **Take a logarithm** of both sides: $\ln$ undoes $e^{(\dots)}$, and $\log_a$ undoes $a^{(\dots)}$. For any base, $a^x = b \Rightarrow x \ln a = \ln b \Rightarrow x = \frac{\ln b}{\ln a}$.
3. Solve what is left.

For example, $3 \cdot 2^x + 1 = 49$: isolate $2^x = 16$, so $x = \log_2 16 = 4$.

An equation **quadratic in $e^x$**, such as $e^{2x} - 5e^x + 6 = 0$, needs the substitution $u = e^x$, so $e^{2x} = u^2$. Solve for $u$, then for $x$, and reject any $u \le 0$, since $e^x > 0$.

---

## Example: credit-card debt
:: role=example kp=exp-log-equations id=exp-log-equations-sec1

A debt of $\$5000$ grows as $D = 5000(1.0121)^t$ after $t$ months. When does it reach $\$6250$?

**Step 1: set up.** $5000(1.0121)^t = 6250$.

**Step 2: isolate the power.** Divide by $5000$: $(1.0121)^t = 1.25$. The starting amount must go first; taking the log of a product would add an unwanted $\ln 5000$.

**Step 3: take logarithms.** $t\ln 1.0121 = \ln 1.25$, so

$$t = \frac{\ln 1.25}{\ln 1.0121} \approx \frac{0.22314}{0.012027} \approx 18.55.$$

**Step 4: interpret.** After $18$ months the debt is about $\$6209$, after $19$ about $\$6284$, so it passes $\$6250$ during the $19$th month.

---

:: role=check kp=exp-log-equations id=exp-log-equations-check-1a
? Solve $e^{3x + 2} = 10$. Enter the exact value.

**Answer:** \frac{\ln 10-2}{3}

**Solution:**
**Step:** Take $\ln$: $3x + 2 = \ln 10$, so $x = \frac{\ln 10 - 2}{3} \approx 0.101$. Forgetting the $+2$ gives $\frac{\ln 10}{3}$.

---

:: role=check kp=exp-log-equations id=exp-log-equations-check-1b
? A drug leaves the bloodstream as $A = A_0 e^{-0.2t}$, with $t$ in hours. After how many hours is half of it gone? Enter the exact value.

**Answer:** 5\ln 2

**Solution:**
**Step:** $e^{-0.2t} = \frac12$ gives $-0.2t = -\ln 2$, so $t = \frac{\ln 2}{0.2} = 5\ln 2 \approx 3.47$ h. For any $Ce^{-kt}$ the half-life is $\frac{\ln 2}{k}$.

---

## Unknown inside a logarithm
:: role=tutorial kp=exp-log-equations

When the unknown is **inside a logarithm**:

1. **Combine** the logs into one, with the log laws.
2. **Exponentiate**: $\log_a(\text{stuff}) = c \iff \text{stuff} = a^c$.
3. Solve, then **check every answer in the original equation**. A logarithm needs a positive input, so some algebraic solutions must be rejected.

Combining logs can enlarge the domain: $\log x + \log(x - 2)$ needs $x > 2$, but $\log(x(x - 2))$ also accepts $x < 0$. The check catches the fake solutions this lets in.

---

## Example: two logarithms
:: role=example kp=exp-log-equations id=exp-log-equations-sec2

Solve $\log_2 x + \log_2(x - 2) = 3$.

**Step 1: combine.** Product law: $\log_2\big(x(x - 2)\big) = 3$.

**Step 2: exponentiate.** $x(x - 2) = 2^3 = 8$.

**Step 3: solve.** $x^2 - 2x - 8 = 0$, so $(x - 4)(x + 2) = 0$: $x = 4$ or $x = -2$.

**Step 4: check the domain.** The original needs $x > 0$ and $x - 2 > 0$. $x = -2$ fails, since $\log_2(-2)$ is undefined. $x = 4$: $\log_2 4 + \log_2 2 = 2 + 1 = 3$ ✓. So $x = 4$ only.

---

:: role=check kp=exp-log-equations id=exp-log-equations-check-2a
? Solve $\ln(2x + 1) = 3$. Enter the exact value.

**Answer:** \frac{e^3-1}{2}

**Solution:**
**Step:** Exponentiate: $2x + 1 = e^3$, so $x = \frac{e^3 - 1}{2} \approx 9.54$. Here $2x + 1 = e^3 > 0$, so the log is defined ✓.

---

:: role=check kp=exp-log-equations id=exp-log-equations-check-2b
? Solve $\log_3(x + 1) + \log_3(x - 1) = 1$.

**Answer:** 2

**Solution:**
**Step:** Combine: $x^2 - 1 = 3$, so $x = \pm 2$. The logs need $x - 1 > 0$, so reject $x = -2$; $x = 2$ gives $\log_3 3 + \log_3 1 = 1$ ✓.

---

# Lesson: recap
:: id=exp-log-equations-recap minutes=3

## Method
:: role=tutorial kp=exp-log-equations

Unknown in an exponent: isolate the power, take $\ln$ (or $\log_a$), solve. Quadratic in $e^x$: put $u = e^x$, reject $u \le 0$.

Unknown in a log: combine into one log, exponentiate, solve, and check each root makes every original log's input positive.

Example: $2^{x - 5} = 3$ gives $x - 5 = \log_2 3$, so $x = 5 + \log_2 3$.

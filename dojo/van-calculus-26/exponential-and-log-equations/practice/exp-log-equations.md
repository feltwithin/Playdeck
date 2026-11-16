:: id=exp-log-equations-01 kp=exp-log-equations d=1 section=exp-log-equations-sec1
? **From Stewart §6.3 #27(a).** Solve $e^{7 - 4x} = 6$. Enter the exact value.

**Answer:** \frac{7-\ln 6}{4}

**Solution:**
**Step:** The unknown is in the exponent and the power is already alone, so take the natural log of both sides; $\ln$ undoes $e^{(\dots)}$.
**Step:** $\ln e^{7 - 4x} = 7 - 4x$, so the equation becomes $7 - 4x = \ln 6$.
**Step:** Solve the linear equation: $4x = 7 - \ln 6$, so $x = \frac{7 - \ln 6}{4} \approx 1.302$.

---

:: id=exp-log-equations-02 kp=exp-log-equations d=2 section=exp-log-equations-sec2
? **From Stewart §6.3 #27(b).** Solve $\ln(3x - 10) = 2$. Enter the exact value.

**Answer:** \frac{e^2+10}{3}

**Solution:**
**Step:** The unknown is inside a single logarithm, so exponentiate: $\ln(\text{stuff}) = 2 \iff \text{stuff} = e^2$.
**Step:** $3x - 10 = e^2$, so $x = \frac{e^2 + 10}{3} \approx 5.80$.
**Step:** Check the domain: at this $x$, $3x - 10 = e^2 > 0$, so the logarithm is defined ✓.

---

:: id=exp-log-equations-03 kp=exp-log-equations d=2 section=exp-log-equations-sec1
? **From Stewart §6.3 #29(a).** Solve $2^{x - 5} = 3$. Enter the exact value.

**Answer:** 5+\frac{\ln 3}{\ln 2}

**Solution:**
**Step:** The power $2^{x - 5}$ stands alone, so take a logarithm. With $\ln$: $(x - 5)\ln 2 = \ln 3$, using the power law to bring the exponent down.
**Step:** Divide by $\ln 2$: $x - 5 = \frac{\ln 3}{\ln 2} = \log_2 3$.
**Step:** So $x = 5 + \log_2 3 \approx 6.585$. Check: $2^{1.585} \approx 3$ ✓.

---

:: id=exp-log-equations-04 kp=exp-log-equations d=3 section=exp-log-equations-sec2
? **From Stewart §6.3 #29(b).** Solve $\ln x + \ln(x - 1) = 1$. Enter the exact value.

**Answer:** \frac{1+\sqrt{1+4e}}{2}

**Solution:**
**Step:** Two logarithms with the unknown inside: combine them first with the product law, $\ln\big(x(x - 1)\big) = 1$.
**Step:** Exponentiate: $x(x - 1) = e$, that is $x^2 - x - e = 0$.
**Step:** The quadratic formula gives $x = \frac{1 \pm \sqrt{1 + 4e}}{2}$.
**Step:** Check the domain: the original needs $x > 1$. The minus root is negative (since $\sqrt{1 + 4e} > 1$), so reject it. The plus root is about $2.22 > 1$ ✓.
**Step:** So $x = \frac{1 + \sqrt{1 + 4e}}{2}$. Keeping both roots is the classic slip: combining the logs widened the domain.

---

:: id=exp-log-equations-05 kp=exp-log-equations d=3 section=exp-log-equations-sec1
? **From Stewart §6.3 #35.** Solve $e^{2x} - e^x - 6 = 0$. Enter the exact value.

**Answer:** \ln 3

**Solution:**
**Step:** $e^{2x} = (e^x)^2$, so this is a quadratic in $e^x$. Substitute $u = e^x$: $u^2 - u - 6 = 0$.
**Step:** Factor: $(u - 3)(u + 2) = 0$, so $u = 3$ or $u = -2$.
**Step:** Go back to $x$. $e^x = 3$ gives $x = \ln 3$. $e^x = -2$ has no solution, because $e^x$ is always positive, so reject it.
**Step:** The only solution is $x = \ln 3 \approx 1.099$. Check: $9 - 3 - 6 = 0$ ✓.

---

:: id=exp-log-equations-06 kp=exp-log-equations d=3 section=exp-log-equations-sec1
? **From Stewart §6.3 #28(b).** Solve $e^{2x} - 3e^x + 2 = 0$. Enter both solutions.

**Input:**
**Answer:** 0
**Input:**
**Answer:** \ln 2
**Order:** any

**Solution:**
**Step:** Substitute $u = e^x$, so $e^{2x} = u^2$: the equation becomes $u^2 - 3u + 2 = 0$.
**Step:** Factor: $(u - 1)(u - 2) = 0$, so $u = 1$ or $u = 2$. Both are positive, so both give solutions.
**Step:** $e^x = 1$ gives $x = 0$, and $e^x = 2$ gives $x = \ln 2$.
**Step:** Stopping at $u = 1, 2$ is the trap: those are values of $e^x$, not of $x$.

---

:: id=exp-log-equations-07 kp=exp-log-equations d=4 section=exp-log-equations-sec1
? **From Stewart §6.3 #31.** Solve $e - e^{-2x} = 1$. Enter the exact value.

**Answer:** -\frac{1}{2}\ln(e-1)

**Solution:**
**Step:** Isolate the power with the unknown: $e^{-2x} = e - 1$. The lone $e$ is just a number, about $2.718$.
**Step:** $e - 1 \approx 1.718 > 0$, so the equation has a solution. Take $\ln$: $-2x = \ln(e - 1)$.
**Step:** Divide by $-2$: $x = -\frac12\ln(e - 1) \approx -0.271$.
**Step:** Check: $e^{0.541} \approx 1.718 = e - 1$ ✓. Writing $\ln(e - 1) = \ln e - \ln 1 = 1$ is a law that does not exist.

---

:: id=exp-log-equations-08 kp=exp-log-equations d=4 section=exp-log-equations-sec1
? **From Stewart §6.3 #32.** Solve $10\left(1 + e^{-x}\right)^{-1} = 3$. Enter the exact value.

**Answer:** \ln\frac{3}{7}

**Solution:**
**Step:** The power with the unknown is buried in a fraction, so isolate it step by step. Rewrite: $\frac{10}{1 + e^{-x}} = 3$, so $1 + e^{-x} = \frac{10}{3}$.
**Step:** Then $e^{-x} = \frac{10}{3} - 1 = \frac73$.
**Step:** Take $\ln$: $-x = \ln\frac73$, so $x = -\ln\frac73 = \ln\frac37$.
**Step:** Check: $e^{-x} = \frac73$, so $10 \cdot \frac{1}{1 + 7/3} = 10 \cdot \frac{3}{10} = 3$ ✓. The answer is negative, about $-0.847$.

---

:: id=exp-log-equations-09 kp=exp-log-equations d=4 section=exp-log-equations-sec2
? **From Stewart §6.3 #33.** Solve $\ln(\ln x) = 1$. Enter the exact value.

**Answer:** e^e

**Solution:**
**Step:** The unknown is inside two logarithms. Undo them one at a time, from the outside in, by exponentiating.
**Step:** $\ln(\ln x) = 1$ means $\ln x = e^1 = e$.
**Step:** $\ln x = e$ means $x = e^e \approx 15.15$.
**Step:** Check: $\ln(e^e) = e$ and $\ln e = 1$ ✓. Both logs have positive inputs, so the solution is valid.

---

:: id=exp-log-equations-10 kp=exp-log-equations d=3 section=exp-log-equations-sec1
? **From Stewart §6.3 #34.** Solve $e^{e^x} = 10$. Enter the exact value.

**Answer:** \ln(\ln 10)

**Solution:**
**Step:** The unknown is two exponentials deep. Undo the outer $e^{(\dots)}$ first by taking $\ln$: $e^x = \ln 10$.
**Step:** $\ln 10 \approx 2.303 > 0$, so another $\ln$ is allowed: $x = \ln(\ln 10)$.
**Step:** Numerically, $x \approx \ln 2.303 \approx 0.834$.
**Step:** Check from the inside out: $e^{0.834} \approx 2.303$, and then $e^{2.303} \approx 10$ ✓. Taking $\ln$ only once, $x = \ln 10$, would solve $e^x = 10$ instead.

---

:: id=exp-log-equations-11 kp=exp-log-equations d=5 section=exp-log-equations-sec2
? **From Stewart §6.3 #36.** Solve $\ln(2x + 1) = 2 - \ln x$. Enter the exact value.

**Answer:** \frac{-1+\sqrt{1+8e^2}}{4}

**Solution:**
**Step:** Collect the logarithms on one side so they can be combined: $\ln(2x + 1) + \ln x = 2$, then the product law gives $\ln\big(x(2x + 1)\big) = 2$.
**Step:** Exponentiate: $2x^2 + x = e^2$, that is $2x^2 + x - e^2 = 0$.
**Step:** Quadratic formula with $a = 2$, $b = 1$, $c = -e^2$: $x = \frac{-1 \pm \sqrt{1 + 8e^2}}{4}$.
**Step:** The original needs $x > 0$ (for $\ln x$). The minus root is negative, so reject it; the plus root is about $1.7$ ✓.
**Step:** So $x = \frac{-1 + \sqrt{1 + 8e^2}}{4}$.

---

:: id=exp-log-equations-12 kp=exp-log-equations d=2 section=exp-log-equations-sec1
? A sum of $\$2000$ grows to $2000(1.05)^t$ dollars after $t$ years. After how many years does it double? Give $t$ to two decimal places.

**Answer:** 14.21
**Tolerance:** 0.005

**Solution:**
**Step:** Set the model equal to twice the start, $2000(1.05)^t = 4000$, and isolate the power: $1.05^t = 2$.
**Step:** Take $\ln$ and bring the exponent down: $t\ln 1.05 = \ln 2$.
**Step:** $t = \frac{\ln 2}{\ln 1.05} \approx \frac{0.69315}{0.04879} \approx 14.21$ years. The starting amount cancels: doubling time does not depend on it.

---

:: id=exp-log-equations-13 kp=exp-log-equations d=4 section=exp-log-equations-sec1
? **From Stewart §6.3 #44.** Sound level in decibels is $L = 10\log_{10}\frac{I}{I_0}$. A rock concert measures $120$ dB and a subway train $106$ dB. How many times more intense is the concert? Round to the nearest whole number.

**Answer:** 25
**Tolerance:** 0.6

**Solution:**
**Step:** Write each level with the formula: $120 = 10\log_{10}\frac{I_c}{I_0}$ and $106 = 10\log_{10}\frac{I_s}{I_0}$. We want the ratio $\frac{I_c}{I_s}$.
**Step:** Subtract the two equations; the quotient law merges the logs: $14 = 10\left(\log_{10}\frac{I_c}{I_0} - \log_{10}\frac{I_s}{I_0}\right) = 10\log_{10}\frac{I_c}{I_s}$.
**Step:** So $\log_{10}\frac{I_c}{I_s} = 1.4$, and exponentiating gives $\frac{I_c}{I_s} = 10^{1.4} \approx 25.1$.
**Step:** The concert is about $25$ times as intense. A difference of $14$ dB does **not** mean $14$ times: logarithms turn ratios into differences.

:: id=inverses-of-exp-and-log-01 kp=inverses-of-exp-and-log d=1 section=inverses-of-exp-and-log-sec2
? **From Stewart §6.3 #59.** Find the inverse of $f(x) = 2\ln(x - 1)$.

**Answer:** 1+e^{\frac{x}{2}}

**Solution:**
**Step:** Write $y = 2\ln(x - 1)$. The unknown is inside a logarithm, so isolate the log and then exponentiate: $\ln(x - 1) = \frac y2$.
**Step:** Exponentiate with base $e$: $x - 1 = e^{y/2}$, so $x = 1 + e^{y/2}$.
**Step:** Swap: $f^{-1}(x) = 1 + e^{x/2}$, defined for all real $x$. Check: $f(2) = 2\ln 1 = 0$ and $f^{-1}(0) = 1 + 1 = 2$ ✓.

---

:: id=inverses-of-exp-and-log-02 kp=inverses-of-exp-and-log d=2 section=inverses-of-exp-and-log-sec2
? **From Stewart §6.3 #60.** Find the inverse of $f(x) = \log_4(x^3 + 2)$.

**Answer:** \sqrt[3]{4^x-2}

**Solution:**
**Step:** Write $y = \log_4(x^3 + 2)$. Undo the base-$4$ logarithm by raising $4$ to both sides: $x^3 + 2 = 4^y$.
**Step:** Solve for $x$: $x^3 = 4^y - 2$, so $x = \sqrt[3]{4^y - 2}$. A cube root needs no sign restriction.
**Step:** Swap: $f^{-1}(x) = \sqrt[3]{4^x - 2}$. Check: $f(0) = \log_4 2 = \frac12$, and $f^{-1}\left(\frac12\right) = \sqrt[3]{2 - 2} = 0$ ✓.

---

:: id=inverses-of-exp-and-log-03 kp=inverses-of-exp-and-log d=2 section=inverses-of-exp-and-log-sec1
? **From Stewart §6.3 #61.** Find the inverse of $f(x) = e^{x^3}$.

**Answer:** \sqrt[3]{\ln x}

**Solution:**
**Step:** Write $y = e^{x^3}$. The unknown is in the exponent, so take $\ln$ of both sides: $\ln y = x^3$.
**Step:** Take the cube root: $x = \sqrt[3]{\ln y}$.
**Step:** Swap: $f^{-1}(x) = \sqrt[3]{\ln x}$, for $x > 0$, the range of $e^{x^3}$. Check: $f(1) = e$, and $f^{-1}(e) = \sqrt[3]{1} = 1$ ✓.

---

:: id=inverses-of-exp-and-log-04 kp=inverses-of-exp-and-log d=3 section=inverses-of-exp-and-log-sec1
? **From Stewart §6.3 #63.** Find the inverse of $f(x) = 3^{2x - 4}$.

**Answer:** \frac{1}{2}\log_3 x+2

**Solution:**
**Step:** Write $y = 3^{2x - 4}$. To free the exponent, take the logarithm with the same base, $\log_3$, so that $\log_3 3^{(\dots)}$ cancels.
**Step:** Since $\log_3 3^{2x - 4} = 2x - 4$, this gives $\log_3 y = 2x - 4$, a linear equation in $x$.
**Step:** Solve the linear equation: $2x = \log_3 y + 4$, so $x = \frac12\log_3 y + 2$.
**Step:** Swap: $f^{-1}(x) = \frac12\log_3 x + 2$, for $x > 0$. Check: $f(3) = 3^2 = 9$, and $f^{-1}(9) = \frac12 \cdot 2 + 2 = 3$ ✓.

---

:: id=inverses-of-exp-and-log-05 kp=inverses-of-exp-and-log d=5 section=inverses-of-exp-and-log-sec1
? **From Stewart §6.3 #64.** Find the inverse of $f(x) = \dfrac{1 - e^{-x}}{1 + e^{-x}}$.

**Answer:** \ln\frac{1+x}{1-x}

**Solution:**
**Step:** Write $y = \frac{1 - e^{-x}}{1 + e^{-x}}$ and treat $u = e^{-x}$ as the unknown first, as for a rational function: $y(1 + u) = 1 - u$.
**Step:** Collect the $u$ terms: $yu + u = 1 - y$, so $u(1 + y) = 1 - y$ and $e^{-x} = \frac{1 - y}{1 + y}$.
**Step:** Take $\ln$: $-x = \ln\frac{1 - y}{1 + y}$, so $x = -\ln\frac{1 - y}{1 + y} = \ln\frac{1 + y}{1 - y}$, flipping the fraction to absorb the minus sign.
**Step:** Swap: $f^{-1}(x) = \ln\frac{1 + x}{1 - x}$, for $-1 < x < 1$, the range of $f$.
**Step:** Check: $f(0) = 0$ and $f^{-1}(0) = \ln 1 = 0$ ✓.

---

:: id=inverses-of-exp-and-log-06 kp=inverses-of-exp-and-log d=3 section=inverses-of-exp-and-log-sec1
? **From Stewart §6.3 #45.** A bacteria population starts with $100$ and doubles every three hours, so $n = f(t) = 100 \cdot 2^{t/3}$. Find the inverse, $t$ in terms of $n$.

**Answer:** 3\log_2\frac{n}{100}

**Solution:**
**Step:** The inverse tells us **when** the population reaches $n$. Solve $n = 100 \cdot 2^{t/3}$ for $t$; quantities have names here, so no letters are swapped.
**Step:** Isolate the power: $2^{t/3} = \frac{n}{100}$.
**Step:** Take $\log_2$: $\frac t3 = \log_2\frac{n}{100}$.
**Step:** So $t = 3\log_2\frac{n}{100}$. Check: $n = 200$ gives $t = 3\log_2 2 = 3$ hours, one doubling ✓.

---

:: id=inverses-of-exp-and-log-07 kp=inverses-of-exp-and-log d=3 section=inverses-of-exp-and-log-sec1
? **From Stewart §6.3 #45.** With $t = 3\log_2\frac{n}{100}$, when will the population reach $50\,000$? Give $t$ in hours, to one decimal place.

**Answer:** 26.9
**Tolerance:** 0.05

**Solution:**
**Step:** The inverse function answers "when" directly: substitute $n = 50\,000$.
**Step:** $\frac{n}{100} = 500$, so $t = 3\log_2 500$.
**Step:** Change of base: $\log_2 500 = \frac{\ln 500}{\ln 2} \approx \frac{6.2146}{0.6931} \approx 8.966$.
**Step:** So $t \approx 3 \cdot 8.966 \approx 26.9$ hours. Sanity check: $2^9 = 512$, so about $9$ doublings of $3$ hours each, about $27$ hours ✓.

---

:: id=inverses-of-exp-and-log-08 kp=inverses-of-exp-and-log d=4 section=inverses-of-exp-and-log-sec1
? **From Stewart §6.3 #46.** A capacitor charges as $Q(t) = Q_0\left(1 - e^{-t/a}\right)$. Find the inverse, $t$ in terms of $Q$.

**Answer:** -a\ln\left(1-\frac{Q}{Q_0}\right)

**Solution:**
**Step:** Solve $Q = Q_0(1 - e^{-t/a})$ for $t$. First isolate the exponential: divide by $Q_0$, giving $\frac{Q}{Q_0} = 1 - e^{-t/a}$, so $e^{-t/a} = 1 - \frac{Q}{Q_0}$.
**Step:** Take $\ln$: $-\frac ta = \ln\left(1 - \frac{Q}{Q_0}\right)$.
**Step:** Multiply by $-a$: $t = -a\ln\left(1 - \frac{Q}{Q_0}\right)$.
**Step:** It makes sense for $0 \le Q < Q_0$: then the log's input is in $(0, 1]$, the log is $\le 0$, and $t \ge 0$ ✓.

---

:: id=inverses-of-exp-and-log-09 kp=inverses-of-exp-and-log d=4 section=inverses-of-exp-and-log-sec1
? **From Stewart §6.3 #55.** Find the inverse of $f(x) = \sqrt{3 - e^{2x}}$.

**Answer:** \frac{1}{2}\ln(3-x^2)

**Solution:**
**Step:** Write $y = \sqrt{3 - e^{2x}}$ and peel the layers from the outside: square to remove the root, $y^2 = 3 - e^{2x}$.
**Step:** Isolate the exponential: $e^{2x} = 3 - y^2$.
**Step:** Take $\ln$ and divide by $2$: $x = \frac12\ln(3 - y^2)$. Swap: $f^{-1}(x) = \frac12\ln(3 - x^2)$.
**Step:** The domain of $f^{-1}$ is the range of $f$, which is $[0, \sqrt3)$: the root is non-negative, and $3 - e^{2x} < 3$ because $e^{2x} > 0$.
**Step:** Check: $f(0) = \sqrt2$, and $f^{-1}(\sqrt2) = \frac12\ln 1 = 0$ ✓.

---

:: id=inverses-of-exp-and-log-10 kp=inverses-of-exp-and-log d=4 section=inverses-of-exp-and-log-sec2
? **From Stewart §6.3 #56.** Find the inverse of $f(x) = \ln(2 + \ln x)$.

**Answer:** e^{e^x-2}

**Solution:**
**Step:** Write $y = \ln(2 + \ln x)$. There are two logarithms; undo the outer one first by exponentiating: $2 + \ln x = e^y$.
**Step:** Isolate the inner log: $\ln x = e^y - 2$.
**Step:** Exponentiate again: $x = e^{e^y - 2}$. Swap: $f^{-1}(x) = e^{e^x - 2}$, defined for all real $x$.
**Step:** Check: $f(1) = \ln 2$, and $f^{-1}(\ln 2) = e^{2 - 2} = 1$ ✓.

---

:: id=inverses-of-exp-and-log-11 kp=inverses-of-exp-and-log d=3 section=inverses-of-exp-and-log-sec2
? **From Stewart §6.3 #57.** Find the inverse of $f(x) = \ln(e^x - 3)$.

**Answer:** \ln(e^x+3)

**Solution:**
**Step:** Write $y = \ln(e^x - 3)$ and exponentiate to free the inside: $e^x - 3 = e^y$.
**Step:** Isolate $e^x$: $e^x = e^y + 3$.
**Step:** Take $\ln$: $x = \ln(e^y + 3)$. Swap: $f^{-1}(x) = \ln(e^x + 3)$, for all real $x$.
**Step:** The domain of $f$ was $x > \ln 3$ (so that $e^x - 3 > 0$), and that is the range of $f^{-1}$, since $e^x + 3 > 3$ ✓.

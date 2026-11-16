:: id=logarithm-laws-01 kp=logarithm-laws d=1 section=logarithm-laws-sec1
? **From Stewart §6.3 #3.** Find the exact value of $\log_2 32$.

**Answer:** 5

**Solution:**
**Step:** A logarithm is an exponent. $\log_2 32$ is the power that turns the base $2$ into $32$: $\log_2 32 = y$ means $2^y = 32$.
**Step:** Count the factors of $2$ in $32$ by halving: $32 \to 16 \to 8 \to 4 \to 2 \to 1$, five halvings, so $32 = 2^5$.
**Step:** So $y = 5$, that is $\log_2 32 = 5$. Check by raising the base to the answer: $2^5 = 32$ ✓.

---

:: id=logarithm-laws-02 kp=logarithm-laws d=2 section=logarithm-laws-sec1
? **From Stewart §6.3 #3.** Find the exact value of $\log_8 2$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** $\log_8 2 = y$ means $8^y = 2$. Here the answer is smaller than the base, so expect a fraction between $0$ and $1$.
**Step:** Write both in base $2$: $(2^3)^y = 2^1$, so $2^{3y} = 2^1$.
**Step:** Equal powers of $2$ have equal exponents: $3y = 1$, so $y = \frac13$. Indeed $8^{1/3} = \sqrt[3]{8} = 2$ ✓.

---

:: id=logarithm-laws-03 kp=logarithm-laws d=2 section=logarithm-laws-sec1
? **From Stewart §6.3 #4.** Find the exact value of $\log_5 \dfrac{1}{125}$.

**Answer:** -3

**Solution:**
**Step:** $\log_5 \frac{1}{125} = y$ means $5^y = \frac{1}{125}$.
**Step:** $125 = 5^3$, and a reciprocal is a negative power: $\frac{1}{125} = 5^{-3}$.
**Step:** So $y = -3$. A number between $0$ and $1$ has a negative logarithm when the base is above $1$.

---

:: id=logarithm-laws-04 kp=logarithm-laws d=2 section=logarithm-laws-sec1
? **From Stewart §6.3 #8.** Find the exact value of $e^{\ln(\ln e^3)}$.

**Answer:** 3

**Solution:**
**Step:** Work from the inside out, using that $\ln$ and $e^x$ undo each other: $\ln(e^x) = x$ and $e^{\ln x} = x$.
**Step:** Innermost first: $\ln e^3 = 3$, because $\ln$ asks for the power of $e$, and here that power is written out as $3$.
**Step:** Then the expression is $e^{\ln 3}$, and raising $e$ to the logarithm of $3$ gives back $3$. The answer is $3$.

---

:: id=logarithm-laws-05 kp=logarithm-laws d=2 section=logarithm-laws-sec2
? **From Stewart §6.3 #6(b).** Find the exact value of $\log_5 4 - \log_5 500$.

**Answer:** -3

**Solution:**
**Step:** Neither $\log_5 4$ nor $\log_5 500$ is a nice number, but the quotient law combines them: $\log_a x - \log_a y = \log_a \frac{x}{y}$.
**Step:** $\log_5 4 - \log_5 500 = \log_5 \frac{4}{500} = \log_5 \frac{1}{125}$.
**Step:** $\frac{1}{125} = 5^{-3}$, so the value is $-3$.

---

:: id=logarithm-laws-06 kp=logarithm-laws d=3 section=logarithm-laws-sec2
? **From Stewart §6.3 #7(b).** Find the exact value of $\log_8 60 - \log_8 3 - \log_8 5$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Each minus sign is a division inside one logarithm (quotient law): $\log_8 60 - \log_8 3 - \log_8 5 = \log_8 \frac{60}{3 \cdot 5}$.
**Step:** $\frac{60}{15} = 4$, so the value is $\log_8 4$.
**Step:** $\log_8 4 = y$ means $8^y = 4$, that is $2^{3y} = 2^2$, so $y = \frac23$.
**Step:** Check: $8^{2/3} = (\sqrt[3]{8})^2 = 4$ ✓.

---

:: id=logarithm-laws-07 kp=logarithm-laws d=2 section=logarithm-laws-sec2
? **From Stewart §6.3 #11.** Which is the expansion of $\ln\dfrac{x^2}{y^3z^4}$?

1. $2\ln x - 3\ln y + 4\ln z$
2. $2\ln x - 3\ln y - 4\ln z$
3. $\dfrac{2\ln x}{3\ln y + 4\ln z}$
4. $2\ln x - 12\ln(yz)$
5. $\ln 2x - \ln 3y - \ln 4z$

**Correct:** 2

**Solution:**
**Step:** Quotient law first: the logarithm of the whole denominator is subtracted, $\ln x^2 - \ln(y^3z^4)$.
**Step:** Product law on the denominator: $\ln(y^3z^4) = \ln y^3 + \ln z^4$, and the minus sign applies to **both** terms.
**Step:** Power law on each: $2\ln x - 3\ln y - 4\ln z$.
**Step:** Option 1 forgets to distribute the minus sign; option 3 turns the quotient law into a quotient of logs, which is not a law.

---

:: id=logarithm-laws-08 kp=logarithm-laws d=3 section=logarithm-laws-sec2
? **From Stewart §6.3 #12.** Expand $\ln\left(s^4\sqrt{t\sqrt{u}}\right)$. Which is correct?

1. $4\ln s + \frac12\ln t + \frac12\ln u$
2. $4\ln s + \frac12\ln t + \frac14\ln u$
3. $\ln 4s + \ln\frac t2 + \ln\frac u4$
4. $4\ln s \cdot \frac12\ln t \cdot \frac14\ln u$
5. $4\ln s + \frac14\ln t + \frac14\ln u$

**Correct:** 2

**Solution:**
**Step:** Write the roots as powers: $\sqrt{t\sqrt u} = (t u^{1/2})^{1/2} = t^{1/2}u^{1/4}$. The outer square root halves the $\frac12$ on $u$.
**Step:** So the argument is $s^4 t^{1/2} u^{1/4}$, a product of three powers.
**Step:** Product law, then power law: $4\ln s + \frac12\ln t + \frac14\ln u$.
**Step:** Option 1 forgets that $\sqrt u$ sits inside another root. Option 4 multiplies logs, but the log of a product is a **sum**.

---

:: id=logarithm-laws-09 kp=logarithm-laws d=3 section=logarithm-laws-sec2
? **From Stewart §6.3 #15.** Write $\ln 10 + 2\ln 5$ as a single logarithm $\ln N$. Find $N$.

**Answer:** 250

**Solution:**
**Step:** Combine by running the laws backwards. First the power law turns the coefficient into an exponent: $2\ln 5 = \ln 5^2 = \ln 25$.
**Step:** Then the product law turns the sum into one log of a product: $\ln 10 + \ln 25 = \ln(10 \cdot 25)$.
**Step:** $10 \cdot 25 = 250$, so the expression equals $\ln 250$ and $N = 250$.
**Step:** The trap is $\ln(10 + 25) = \ln 35$, or doubling before raising to the power: the coefficient applies to $5$ only.

---

:: id=logarithm-laws-10 kp=logarithm-laws d=3 section=logarithm-laws-sec2
? **From Stewart §6.3 #16.** Write $\ln 3 + \frac13\ln 8$ as a single logarithm $\ln N$. Find $N$.

**Answer:** 6

**Solution:**
**Step:** Power law backwards: $\frac13\ln 8 = \ln 8^{1/3} = \ln\sqrt[3]{8} = \ln 2$.
**Step:** Product law backwards: $\ln 3 + \ln 2 = \ln(3 \cdot 2) = \ln 6$.
**Step:** So the single logarithm is $\ln 6$, and $N = 6$. Check with a calculator: $\ln 3 + \frac13\ln 8 \approx 1.0986 + 0.6931 = 1.7918 \approx \ln 6$ ✓.
**Step:** Dividing $8$ by $3$ instead of taking a cube root would give $\ln 8$, a sign that the power law was read as multiplication of the argument.

---

:: id=logarithm-laws-11 kp=logarithm-laws d=4 section=logarithm-laws-sec2
? **From Stewart §6.3 #17.** Write $\frac13\ln(x + 2)^3 + \frac12\left[\ln x - \ln(x^2 + 3x + 2)^2\right]$ as a single logarithm.

1. $\ln\dfrac{\sqrt x}{x + 1}$
2. $\ln\dfrac{(x + 2)\sqrt x}{x^2 + 3x + 2}$, which cannot be simplified further
3. $\ln\dfrac{x + 2}{\sqrt x\,(x + 1)}$
4. $\ln\big((x + 2) + \sqrt x - (x^2 + 3x + 2)\big)$
5. $\ln\dfrac{\sqrt x}{(x + 1)^2}$

**Correct:** 1

**Solution:**
**Step:** Handle each coefficient with the power law. $\frac13\ln(x + 2)^3 = \ln(x + 2)$, since $\frac13 \cdot 3 = 1$.
**Step:** Inside the bracket, $\ln(x^2 + 3x + 2)^2 = 2\ln(x^2 + 3x + 2)$, so $\frac12[\ln x - 2\ln(x^2 + 3x + 2)] = \frac12\ln x - \ln(x^2 + 3x + 2) = \ln\sqrt x - \ln(x^2 + 3x + 2)$.
**Step:** Combine everything: $\ln\dfrac{(x + 2)\sqrt x}{x^2 + 3x + 2}$.
**Step:** Factor the denominator, $x^2 + 3x + 2 = (x + 1)(x + 2)$, and cancel $x + 2$: $\ln\dfrac{\sqrt x}{x + 1}$.
**Step:** Option 2 stops before factoring; option 4 treats the logs of products as logs of sums.

---

:: id=logarithm-laws-12 kp=logarithm-laws d=2 section=logarithm-laws-sec2
? **From Stewart §6.3 #19.** Use the change-of-base formula to evaluate $\log_5 10$, correct to four decimal places.

**Answer:** 1.4307
**Tolerance:** 0.00005

**Solution:**
**Step:** A calculator has only $\ln$ and $\log_{10}$ keys, so use change of base: $\log_a x = \frac{\ln x}{\ln a}$.
**Step:** $\log_5 10 = \frac{\ln 10}{\ln 5} \approx \frac{2.302585}{1.609438} \approx 1.4307$.
**Step:** Sanity check: $5^1 = 5 < 10 < 25 = 5^2$, so the answer must lie between $1$ and $2$ ✓.

---

:: id=logarithm-laws-13 kp=logarithm-laws d=4 section=logarithm-laws-sec2
? **From Stewart §6.3 #19.** Use the change-of-base formula to evaluate $\log_3 57$, correct to four decimal places.

**Answer:** 3.6801
**Tolerance:** 0.00005

**Solution:**
**Step:** Change of base turns the log into a ratio of natural logs: $\log_3 57 = \frac{\ln 57}{\ln 3}$.
**Step:** $\ln 57 \approx 4.043051$ and $\ln 3 \approx 1.098612$.
**Step:** Their ratio is $\approx 3.680144$, so $\log_3 57 \approx 3.6801$.
**Step:** Check: $3^3 = 27$ and $3^4 = 81$, and $57$ lies between them, closer to $81$, so an answer a bit below $4$ makes sense. Computing $\ln\frac{57}{3}$ instead is the trap.

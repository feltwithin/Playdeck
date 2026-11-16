:: id=exponential-functions-01 kp=exponential-functions d=1 section=exponential-functions-sec1
? Simplify $\dfrac{4^{3} \cdot 2^{-2}}{8}$ to a single number.

**Answer:** 2

**Solution:**
**Step:** Write every factor as a power of the same base, $2$, so the laws of exponents apply: $4^3 = (2^2)^3 = 2^6$ and $8 = 2^3$.
**Step:** The expression becomes $\frac{2^6 \cdot 2^{-2}}{2^3}$. Multiplying adds exponents and dividing subtracts them: $6 + (-2) - 3 = 1$.
**Step:** So the value is $2^1 = 2$. Check: $\frac{64 \cdot \frac14}{8} = \frac{16}{8} = 2$ ✓.

---

:: id=exponential-functions-02 kp=exponential-functions d=2 section=exponential-functions-sec1
? Simplify $\dfrac{9^{x+1}}{3^{2x-1}}$ to a single number (it does not depend on $x$).

**Answer:** 27

**Solution:**
**Step:** The bases $9$ and $3$ are related: $9 = 3^2$. Rewrite the numerator in base $3$ with $(a^m)^n = a^{mn}$: $9^{x+1} = 3^{2x + 2}$.
**Step:** Divide by subtracting exponents: $\frac{3^{2x+2}}{3^{2x-1}} = 3^{(2x + 2) - (2x - 1)} = 3^3$.
**Step:** The $x$'s cancel, and $3^3 = 27$. Check with $x = 0$: $\frac{9}{3^{-1}} = 27$ ✓.

---

:: id=exponential-functions-03 kp=exponential-functions d=2 section=exponential-functions-sec1
? **From Stewart §6.2 #1.** Let $f(x) = b^x$ with $b > 0$ and $b \ne 1$. Which statement is true?

1. Its domain is $(0, \infty)$ and its range is $\mathbb{R}$.
2. Its domain is $\mathbb{R}$ and its range is $(0, \infty)$; it increases if $b > 1$.
3. Its domain is $\mathbb{R}$ and its range is $[0, \infty)$.
4. It decreases whenever $b > 1$.
5. Its graph passes through $(1, 0)$.

**Correct:** 2

**Solution:**
**Step:** An exponential accepts every real exponent, so its domain is $\mathbb{R}$. Its outputs are always positive: $b^x$ is never $0$ and never negative, so the range is $(0, \infty)$.
**Step:** For $b > 1$, a larger exponent gives a larger value, so $f$ increases; for $0 < b < 1$ it decreases.
**Step:** Option 1 describes $\log_b x$, the inverse function, and option 5 a point on the log's graph: $b^x$ passes through $(0, 1)$. Option 3 wrongly includes $0$ in the range.

---

:: id=exponential-functions-04 kp=exponential-functions d=2 section=exponential-functions-sec2
? A population is $P(t) = 2000e^{0.05t}$, with $t$ in years. What is the population after $10$ years? Round to the nearest whole number.

**Answer:** 3297
**Tolerance:** 0.6

**Solution:**
**Step:** In a model $Ce^{kt}$, $C = 2000$ is the starting population and $k = 0.05 > 0$ means growth. To evaluate, substitute $t = 10$.
**Step:** The exponent is $0.05 \cdot 10 = 0.5$, and $e^{0.5} \approx 1.64872$.
**Step:** $P(10) \approx 2000 \cdot 1.64872 \approx 3297$. A linear reading, $2000 \cdot (1 + 0.5) = 3000$, underestimates exponential growth.

---

:: id=exponential-functions-05 kp=exponential-functions d=3 section=exponential-functions-sec2
? A cup of tea cools so that its temperature after $t$ minutes is $T = 20 + 70e^{-0.08t}$ °C. Find the temperature after $15$ minutes, to one decimal place.

**Answer:** 41.1
**Tolerance:** 0.05

**Solution:**
**Step:** The model $T = 20 + 70e^{-0.08t}$ is a decay towards a floor: $e^{-0.08t} \to 0$, so $T$ falls towards $20$ °C, the room temperature. At $t = 0$ it is $20 + 70 = 90$ °C.
**Step:** Substitute $t = 15$: the exponent is $-0.08 \cdot 15 = -1.2$.
**Step:** $e^{-1.2} \approx 0.30119$, so $70e^{-1.2} \approx 21.08$.
**Step:** $T \approx 20 + 21.08 = 41.1$ °C. Sanity check: it lies between the start, $90$, and the floor, $20$ ✓.

---

:: id=exponential-functions-06 kp=exponential-functions d=3 section=exponential-functions-sec2
? A sales model is $S(t) = 400 - 300e^{-0.5t}$ (in thousands of units, $t$ in months). Which statement is true?

1. Sales start at $400$ and fall towards $100$.
2. Sales start at $100$ and grow without bound.
3. Sales start at $100$ and level off towards $400$.
4. Sales start at $300$ and level off towards $400$.
5. Sales start at $400$ and level off towards $300$.

**Correct:** 3

**Solution:**
**Step:** The form $M - Ae^{-kt}$ with $k > 0$ is limited growth: it starts at $M - A$ and approaches the ceiling $M$.
**Step:** At $t = 0$: $S(0) = 400 - 300 \cdot 1 = 100$.
**Step:** As $t \to \infty$, $e^{-0.5t} \to 0$, so $S(t) \to 400$, a horizontal asymptote that is approached but never reached.
**Step:** So sales start at $100$ and level off towards $400$. Option 4 forgets to subtract at $t = 0$; option 2 ignores the negative exponent.

---

:: id=exponential-functions-07 kp=exponential-functions d=2 section=exponential-functions-sec3
? **From Stewart §6.2 #18.** Find the exponential function $f(x) = Cb^x$ whose graph passes through $(0, 2)$ and $\left(2, \tfrac29\right)$.

**Answer:** 2\left(\frac{1}{3}\right)^x

**Solution:**
**Step:** A point with $x = 0$ gives $C$ directly, since $b^0 = 1$: $f(0) = C = 2$.
**Step:** The second point gives $2b^2 = \frac29$, so $b^2 = \frac19$.
**Step:** An exponential base must be positive, so $b = \frac13$, and $f(x) = 2\left(\frac13\right)^x$.
**Step:** Check: $f(2) = 2 \cdot \frac19 = \frac29$ ✓. The function decreases, since its base is below $1$.

---

:: id=exponential-functions-08 kp=exponential-functions d=3 section=exponential-functions-sec3
? The function $f(x) = Cb^x$ passes through $(2, 12)$ and $(4, 48)$. Find $f(0)$.

**Answer:** 3

**Solution:**
**Step:** Neither point has $x = 0$, so write both equations and divide to remove $C$: $Cb^2 = 12$ and $Cb^4 = 48$.
**Step:** $\frac{Cb^4}{Cb^2} = b^2 = \frac{48}{12} = 4$, so $b = 2$ (positive base).
**Step:** Back-substitute: $C \cdot 4 = 12$, so $C = 3$.
**Step:** $f(0) = C = 3$. Check: $f(2) = 3 \cdot 4 = 12$ ✓ and $f(4) = 3 \cdot 16 = 48$ ✓.

---

:: id=exponential-functions-09 kp=exponential-functions d=4 section=exponential-functions-sec3
? The function $f(x) = Cb^x$ passes through $(-1, 8)$ and $(2, 1)$. Find $b$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Write both points as equations: $Cb^{-1} = 8$ and $Cb^2 = 1$. Dividing removes $C$ and leaves a power of $b$.
**Step:** $\frac{Cb^2}{Cb^{-1}} = b^{2 - (-1)} = b^3 = \frac18$.
**Step:** The real cube root gives $b = \frac12$, positive as an exponential base must be.
**Step:** Then $C = 8b = 4$, so $f(x) = 4\left(\frac12\right)^x$. Check: $f(-1) = 4 \cdot 2 = 8$ ✓.

---

:: id=exponential-functions-10 kp=exponential-functions d=4 section=exponential-functions-sec1
? **From Stewart §6.2 #19.** On a graph with units of $1$ inch, the curve $y = 2^x$ is drawn. How high above the $x$-axis is it at $x = 24$ inches? Give the height in miles, to the nearest mile ($1$ mile $= 63\,360$ inches).

**Answer:** 265
**Tolerance:** 0.6

**Solution:**
**Step:** The height at $x = 24$ is $2^{24}$ inches. Exponentials grow so fast that the units need converting to make sense of it.
**Step:** $2^{24} = 16\,777\,216$ inches (since $2^{10} = 1024$, $2^{20} = 1\,048\,576$ and $2^4 = 16$).
**Step:** Convert: $\frac{16\,777\,216}{63\,360} \approx 264.8$ miles.
**Step:** So the curve is about $265$ miles high, while $y = x^2$ at the same point is only $576$ inches $= 48$ feet. That contrast is Stewart's point: exponentials outgrow powers.

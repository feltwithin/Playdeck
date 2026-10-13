:: id=pdf-01 kp=pdf d=1 section=pdf-sec1
? Which of these are continuous random variables?

I. The voltage drop, in volts, across a diode.

II. The number of surface cracks found on a turbine blade.

III. The time, in minutes, until a server first fails.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the test. A random variable is **continuous** when its possible values fill an interval of real numbers, and **discrete** when they can be written as a list ($0, 1, 2, \dots$). We apply it to each statement.
**Step:** Statement I, a voltage drop, can be any real number in a range such as $0$ to $1$ V, with no gaps. It is continuous.
**Step:** Statement II counts cracks, so its values are $0, 1, 2, \dots$, a list. It is discrete.
**Step:** Statement III, a time until failure, can be any positive real number, so it is continuous. The continuous ones are I and III, which is option 3.

---

:: id=pdf-02 kp=pdf d=1 section=pdf-sec1
? Which of these are continuous random variables?

I. The number of defective bolts in a box of $100$.

II. The diameter, in millimetres, of a randomly chosen bolt.

III. The number of times a switch is flipped before it breaks.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** A continuous random variable has values that fill an interval of real numbers. A variable whose values can be listed is discrete. We test each statement.
**Step:** Statement I counts defective bolts, with values $0, 1, \dots, 100$. That is a list, so it is discrete.
**Step:** Statement II, a diameter, can be any real number in some range such as $9.9$ to $10.1$ mm. Its values fill an interval, so it is continuous.
**Step:** Statement III counts flips, with values $1, 2, 3, \dots$, so it is discrete. Only II is continuous: option 2.

---

:: id=pdf-03 kp=pdf d=2 section=pdf-sec1
? Which of these are continuous random variables?

I. The number of chips on a wafer that pass the final test.

II. The thickness, in micrometres, of a deposited coating.

III. The temperature, in degrees Celsius, inside a furnace at noon.

1. I and II only
2. I only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** A continuous random variable takes values that fill an interval of the real line. A discrete one takes values from a list. Look at each statement and ask which description its possible values fit.
**Step:** Statement I is a count of chips, so its values are $0, 1, 2, \dots$ up to the number on the wafer. That is a list, so it is discrete.
**Step:** Statement II is a thickness, which can be any positive real number, and statement III is a temperature, which can be any real number in a range. Both fill intervals, so both are continuous.
**Step:** The continuous ones are II and III, which is option 4.

---

:: id=pdf-04 kp=pdf d=1 section=pdf-sec1
? Which of these are continuous random variables?

I. The weight, in kilograms, of a bag of cement off the line.

II. The number of emails a help desk receives in one hour.

III. The time, in minutes, by which a delivery truck is late.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the test: a random variable is continuous when its possible values fill an interval of real numbers, and discrete when its values can be listed.
**Step:** Statement I, a weight, can be any real number in a range such as $24.8$ to $25.2$ kg, with no gaps. It is continuous.
**Step:** Statement II counts emails, so its values are $0, 1, 2, \dots$, a list. It is discrete.
**Step:** Statement III, a lateness in minutes, can be any non-negative real number, so it is continuous. The continuous ones are I and III: option 3.

---

:: id=pdf-05 kp=pdf d=2 section=pdf-sec1
? Which of these are continuous random variables?

I. The number of heads in $10$ tosses of a coin.

II. The distance, in kilometres, a car travels on one litre of fuel.

III. The number of rainy days in June at an airport.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** A variable is continuous when its values fill an interval of real numbers and discrete when they can be written as a list. We test each statement in turn.
**Step:** Statement I counts heads, with values $0, 1, \dots, 10$. Statement III counts days, with values $0, 1, \dots, 30$. Both are lists, so both are discrete.
**Step:** Statement II, a distance, can be any positive real number in a range such as $12$ to $20$ km, so it is continuous. Only II is continuous: option 2.

---

:: id=pdf-06 kp=pdf d=1 section=pdf-sec2
? Let $f(x) = 2x$ for $0 \le x \le 1$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^1 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. None of the statements
2. II only
3. I only
4. III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** A function is a valid pdf when it satisfies two conditions: $f(x) \ge 0$ for all $x$, and the total area under it, $\int f(x)\,dx$ over its support, equals $1$. Statement III is true exactly when I and II both are.
**Step:** Statement I: on $[0, 1]$, $2x \ge 0$, and outside that interval $f = 0$. So $f \ge 0$ everywhere and I is true.
**Step:** Statement II: $\displaystyle\int_0^1 2x\,dx = \Big[x^2\Big]_0^1 = 1 - 0 = 1$. True.
**Step:** Both conditions hold, so III is true. All three statements are true: option 5.

---

:: id=pdf-07 kp=pdf d=2 section=pdf-sec2
? Let $f(x) = \dfrac{x - 2}{6}$ for $0 \le x \le 6$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^6 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. III only
4. I and II only
5. None of the statements

**Correct:** 2

**Solution:**
**Step:** Recall the pdf conditions: $f \ge 0$ everywhere, and total area $1$. A function is a pdf only if both hold, so III needs I and II.
**Step:** Statement I: for $0 \le x < 2$ the numerator $x - 2$ is negative, so $f < 0$ there (for example $f(1) = -\frac16$). So I is false.
**Step:** Statement II: $\displaystyle\int_0^6 \frac{x - 2}{6}\,dx = \frac16\left[\frac{x^2}{2} - 2x\right]_0^6 = \frac16(18 - 12) = 1$. So II is true.
**Step:** The area is $1$, but a pdf cannot dip below the axis, so III is false. Only II is true: option 2. Notice that the total area can be exactly $1$ and the function can still fail.

---

:: id=pdf-08 kp=pdf d=3 section=pdf-sec2
? Let $f(x) = 1 - x$ for $0 \le x \le 3$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^3 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. None of the statements
5. III only

**Correct:** 4

**Solution:**
**Step:** A valid pdf needs both $f \ge 0$ on its support and a total area of exactly $1$. We check these separately and then combine.
**Step:** Statement I: $1 - x$ is negative once $x > 1$, for example $f(2) = -1$. So $f$ is not nonnegative, and I is false.
**Step:** Statement II: $\displaystyle\int_0^3 (1 - x)\,dx = \left[x - \frac{x^2}{2}\right]_0^3 = 3 - \frac92 = -\frac32$. That is not $1$, so II is false. (A negative area is already a sign that the function dips below the axis.)
**Step:** Both conditions fail, so III is false too. None of the statements is true: option 4.

---

:: id=pdf-09 kp=pdf d=2 section=pdf-sec2
? Let $f(x) = 6x - 6x^2$ for $0 \le x \le 1$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^1 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** A valid pdf has $f \ge 0$ everywhere and total area $1$. Statement III holds exactly when I and II both do, so we check those two.
**Step:** Statement I: factor $6x - 6x^2 = 6x(1 - x)$. On $[0, 1]$ both $x$ and $1 - x$ are at least $0$, so $f \ge 0$, and $f = 0$ outside. True.
**Step:** Statement II: $\displaystyle\int_0^1 (6x - 6x^2)\,dx = \Big[3x^2 - 2x^3\Big]_0^1 = 3 - 2 = 1$. True.
**Step:** Both conditions hold, so III is true as well. All three statements are true: option 5.

---

:: id=pdf-10 kp=pdf d=3 section=pdf-sec2
? Let $f(x) = x - \dfrac12$ for $0 \le x \le 2$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^2 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** A pdf must be nonnegative everywhere and have total area $1$. We test each condition on the support $[0, 2]$, then decide statement III.
**Step:** Statement I: for $0 \le x < \frac12$ the value $x - \frac12$ is negative, for example $f(0) = -\frac12$. So I is false.
**Step:** Statement II: $\displaystyle\int_0^2 \left(x - \frac12\right)dx = \left[\frac{x^2}{2} - \frac{x}{2}\right]_0^2 = 2 - 1 = 1$. So II is true.
**Step:** The area is $1$, but the curve dips below the axis near $0$, so $f$ is not a pdf and III is false. Only II is true: option 2.

---

:: id=pdf-11 kp=pdf d=4 section=pdf-sec2
? Let

$$f(x) = \begin{cases} x, & 0 \le x \le 1,\\[4pt] \dfrac{3 - x}{2}, & 1 < x \le 3,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^3 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** A valid pdf is nonnegative and has total area $1$. With a piecewise $f$ we check each piece for the sign, and add the areas of the pieces for the total.
**Step:** Statement I: on $[0, 1]$, $x \ge 0$. On $(1, 3]$, $3 - x \ge 0$, so $\frac{3 - x}{2} \ge 0$. Elsewhere $f = 0$. So I is true.
**Step:** Statement II: the first piece gives $\displaystyle\int_0^1 x\,dx = \frac12$. The second gives $\displaystyle\frac12\left[3x - \frac{x^2}{2}\right]_1^3 = \frac12\left(\frac92 - \frac52\right) = 1$.
**Step:** The total area is $\frac12 + 1 = \frac32$, not $1$, so II is false and therefore III is false. Only I is true: option 1.

---

:: id=pdf-12 kp=pdf d=1 section=pdf-sec3
? The function $f(x) = \dfrac{k}{x^2}$ for $2 \le x \le 6$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** 3
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf must have total area $1$ over its support. So the unknown constant is fixed by $\displaystyle\int_2^6 \frac{k}{x^2}\,dx = 1$. (The other condition, $f \ge 0$, holds for positive $k$.)
**Step:** Integrate: $\displaystyle k\Big[-\frac1x\Big]_2^6 = k\left(-\frac16 + \frac12\right) = \frac{k}{3}$.
**Step:** Set $\frac{k}{3} = 1$, so $k = 3$. It is positive, so $f \ge 0$ as required.

---

:: id=pdf-13 kp=pdf d=1 section=pdf-sec3
? The function $f(x) = \dfrac{x}{10} + k$ for $0 \le x \le 2$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** \frac{2}{5}
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area under a pdf is $1$, so $\displaystyle\int_0^2 \left(\frac{x}{10} + k\right)dx = 1$. This is the only equation we need to solve for $k$.
**Step:** Integrate term by term: $\displaystyle\left[\frac{x^2}{20} + kx\right]_0^2 = \frac{4}{20} + 2k = \frac15 + 2k$.
**Step:** Solve $\frac15 + 2k = 1$: $2k = \frac45$, so $k = \frac25$. This makes $f$ positive on $[0, 2]$, as required.

---

:: id=pdf-14 kp=pdf d=2 section=pdf-sec3
? The function $f(x) = kx(5 - x)$ for $0 \le x \le 5$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** \frac{6}{125}
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf has total area $1$, so $\displaystyle\int_0^5 kx(5 - x)\,dx = 1$. Expand the integrand first: $kx(5 - x) = k(5x - x^2)$.
**Step:** Integrate: $\displaystyle k\left[\frac{5x^2}{2} - \frac{x^3}{3}\right]_0^5 = k\left(\frac{125}{2} - \frac{125}{3}\right)$.
**Step:** Combine the fractions: $\frac{125}{2} - \frac{125}{3} = 125\cdot\frac{3 - 2}{6} = \frac{125}{6}$. So the area is $\frac{125k}{6}$.
**Step:** Set $\frac{125k}{6} = 1$ to get $k = \frac{6}{125}$. Positive $k$ keeps $f \ge 0$ on $[0, 5]$, where $x(5 - x) \ge 0$.

---

:: id=pdf-15 kp=pdf d=2 section=pdf-sec3
? The function $f(x) = kx^2 + \dfrac14$ for $0 \le x \le 2$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** \frac{3}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** The area under a pdf is $1$, so $\displaystyle\int_0^2 \left(kx^2 + \frac14\right)dx = 1$.
**Step:** Integrate term by term: $\displaystyle\left[\frac{kx^3}{3} + \frac{x}{4}\right]_0^2 = \frac{8k}{3} + \frac12$.
**Step:** Solve $\frac{8k}{3} + \frac12 = 1$: $\frac{8k}{3} = \frac12$, so $k = \frac12\cdot\frac38 = \frac{3}{16}$.
**Step:** Since $k > 0$, the function is positive on $[0, 2]$, so both pdf conditions hold.

---

:: id=pdf-16 kp=pdf d=3 section=pdf-sec3
? The function

$$f(x) = \begin{cases} kx, & 0 \le x \le 2,\\ k(4 - x), & 2 < x \le 4,\\ 0, & \text{otherwise}\end{cases}$$

is a probability density function. Find $k$.

**Answer:** \frac{1}{4}
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf must have total area $1$. When $f$ is piecewise, the total area is the sum of the areas of the pieces, so $\displaystyle\int_0^2 kx\,dx + \int_2^4 k(4 - x)\,dx = 1$.
**Step:** First piece: $\displaystyle k\Big[\frac{x^2}{2}\Big]_0^2 = 2k$.
**Step:** Second piece: $\displaystyle k\left[4x - \frac{x^2}{2}\right]_2^4 = k\big[(16 - 8) - (8 - 2)\big] = 2k$.
**Step:** The total is $4k = 1$, so $k = \frac14$. (The graph is a triangle with base $4$ and height $2k$, and its area is $\frac12\cdot 4\cdot 2k = 4k$, which agrees.)

---

:: id=pdf-17 kp=pdf d=3 section=pdf-sec3
? The function $f(x) = k\sqrt{x}$ for $0 \le x \le 9$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** \frac{1}{18}
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area must be $1$: $\displaystyle\int_0^9 k\sqrt{x}\,dx = 1$. Rewrite the integrand as $k x^{1/2}$ so the power rule applies.
**Step:** An antiderivative of $x^{1/2}$ is $\dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$, so the area is $k\cdot\dfrac23\Big[x^{3/2}\Big]_0^9$.
**Step:** $9^{3/2} = (\sqrt9)^3 = 27$, so the area is $k\cdot\frac23\cdot 27 = 18k$.
**Step:** Setting $18k = 1$ gives $k = \frac{1}{18}$. This is positive, so $f \ge 0$.

---

:: id=pdf-18 kp=pdf d=4 section=pdf-sec3
? The function $f(x) = k e^{2x}$ for $0 \le x \le \ln 3$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** \frac{1}{4}
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area must be $1$, so $\displaystyle\int_0^{\ln 3} k e^{2x}\,dx = 1$. The upper limit $\ln 3$ is chosen so that $e^{2\ln 3}$ simplifies.
**Step:** An antiderivative of $e^{2x}$ is $\frac12 e^{2x}$ (differentiating brings down the $2$, which the $\frac12$ cancels). So the area is $\dfrac{k}{2}\Big[e^{2x}\Big]_0^{\ln 3}$.
**Step:** Evaluate the exponentials: $e^{2\ln 3} = e^{\ln 9} = 9$ and $e^0 = 1$. So the area is $\dfrac{k}{2}(9 - 1) = 4k$.
**Step:** Set $4k = 1$ to get $k = \frac14$. Check: $k > 0$, so $f > 0$, and the area is $4\cdot\frac14 = 1$.

---

:: id=pdf-19 kp=pdf d=1 section=pdf-sec3
? The function $f(x) = kx$ for $0 \le x \le 4$, and $0$ otherwise, is a probability density function. Fill in the equation that fixes $k$.

**Template:** $\displaystyle\int_{\blank{0}}^{\blank{4}} kx\,dx = \blank{8}\,k = \blank{1}$

**Solution:**
**Step:** A pdf must have total area $1$ over its support. The support is $0 \le x \le 4$, so the limits of integration are $0$ and $4$.
**Step:** Integrating, $\displaystyle\int_0^4 kx\,dx = k\cdot\frac{x^2}{2}\Big|_0^4 = k\cdot\frac{16}{2} = 8k$.
**Step:** The area must equal $1$, so $8k = 1$, which gives $k = \frac18$.

---

:: id=pdf-20 kp=pdf d=3 section=pdf-sec3
? The function $f(x) = \dfrac{k}{x}$ for $1 \le x \le e^2$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** \frac{1}{2}
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf has total area $1$, so the constant is fixed by $\displaystyle\int_1^{e^2} \frac{k}{x}\,dx = 1$. Positive $k$ keeps $f \ge 0$ on the support.
**Step:** An antiderivative of $\frac1x$ is $\ln x$, so the area is $\displaystyle k\Big[\ln x\Big]_1^{e^2}$.
**Step:** Evaluate the logarithms: $\ln e^2 = 2$ and $\ln 1 = 0$. So the area is $k(2 - 0) = 2k$.
**Step:** Setting $2k = 1$ gives $k = \frac12$. Check: $\frac12\cdot 2 = 1$, and $k > 0$.

---

:: id=pdf-21 kp=pdf d=4 section=pdf-sec3
? The function $f(x) = \dfrac{k}{(1 + x)^2}$ for $0 \le x \le 3$, and $0$ otherwise, is a probability density function. Find $k$.

**Answer:** \frac{4}{3}
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area must be $1$: $\displaystyle\int_0^3 \frac{k}{(1 + x)^2}\,dx = 1$. Rewrite the integrand as $k(1 + x)^{-2}$ so the power rule applies.
**Step:** An antiderivative of $(1 + x)^{-2}$ is $-(1 + x)^{-1} = -\dfrac{1}{1 + x}$. Differentiating it gives back $(1 + x)^{-2}$, which confirms it.
**Step:** Evaluate: $\displaystyle k\left[-\frac{1}{1 + x}\right]_0^3 = k\left(-\frac14 + 1\right) = \frac{3k}{4}$.
**Step:** Setting $\frac{3k}{4} = 1$ gives $k = \frac43$. Note that $f(0) = \frac43$ is larger than $1$, which is fine: only areas are capped at $1$.

---

:: id=pdf-22 kp=pdf d=4 section=pdf-sec3
? The function

$$f(x) = \begin{cases} kx, & 0 \le x \le 1,\\ k, & 1 < x \le 3,\\ 0, & \text{otherwise}\end{cases}$$

is a probability density function. Find $k$.

**Answer:** \frac{2}{5}
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf has total area $1$. For a piecewise $f$ the total area is the sum of the pieces' areas, so $\displaystyle\int_0^1 kx\,dx + \int_1^3 k\,dx = 1$.
**Step:** First piece: $\displaystyle k\Big[\frac{x^2}{2}\Big]_0^1 = \frac{k}{2}$. This is a triangle of base $1$ and height $k$.
**Step:** Second piece: the density is the constant $k$ over a width of $2$, so the area is $2k$, a rectangle.
**Step:** The total is $\frac{k}{2} + 2k = \frac{5k}{2}$. Setting it equal to $1$ gives $k = \frac25$, which is positive, so $f \ge 0$.

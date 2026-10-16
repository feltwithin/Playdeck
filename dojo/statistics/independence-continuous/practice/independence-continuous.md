:: id=independence-continuous-01 kp=independence-continuous d=1 section=independence-continuous-sec1
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = 2x$ for $0 \le x \le 1$ and $f_Y(y) = 3y^2$ for $0 \le y \le 1$. Find $f(x, y)$ for $0 \le x \le 1$ and $0 \le y \le 1$.

**Answer:** 6xy^2

**Solution:**
**Step:** For independent random variables the joint pdf is the product of the marginal pdfs: $f(x, y) = f_X(x)\,f_Y(y)$ at every point.

**Step:** Substitute the two formulas: $f(x, y) = 2x \cdot 3y^2 = 6xy^2$.

**Step:** The product is non-zero only where both margins are, so the support is the rectangle $0 \le x \le 1$, $0 \le y \le 1$, and $f = 0$ elsewhere.

**Step:** Check: $\displaystyle\int_0^1\!\int_0^1 6xy^2\,dy\,dx = \int_0^1 2x\,dx = 1$, so it is a valid joint pdf.

---

:: id=independence-continuous-02 kp=independence-continuous d=1 section=independence-continuous-sec1
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{x}{2}$ for $0 \le x \le 2$ and $f_Y(y) = \dfrac13$ for $0 \le y \le 3$. Find $f(x, y)$ for $0 \le x \le 2$ and $0 \le y \le 3$.

**Answer:** \frac{x}{6}

**Solution:**
**Step:** $X$ and $Y$ are independent, so $f(x, y) = f_X(x)\,f_Y(y)$: multiply the two marginal pdfs.

**Step:** $f(x, y) = \dfrac{x}{2}\cdot\dfrac13 = \dfrac{x}{6}$. The constant margin of $Y$ is uniform, so the factor $\tfrac13$ just scales the answer and does not add a $y$ to it.

**Step:** The support is the rectangle $0 \le x \le 2$, $0 \le y \le 3$, with $f = 0$ elsewhere.

**Step:** Check: $\displaystyle\int_0^2\!\int_0^3 \tfrac{x}{6}\,dy\,dx = \int_0^2 \tfrac{x}{2}\,dx = 1$.

---

:: id=independence-continuous-03 kp=independence-continuous d=2 section=independence-continuous-sec1
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac38 x^2$ for $0 \le x \le 2$ and $f_Y(y) = \dfrac{y}{2}$ for $0 \le y \le 2$. Find $f(x, y)$ for $0 \le x \le 2$ and $0 \le y \le 2$.

**Answer:** \frac{3}{16}x^2y

**Solution:**
**Step:** Independence means $f(x, y) = f_X(x)\,f_Y(y)$, so the joint pdf is the product of the margins, restricted to the rectangle where both are non-zero.

**Step:** Multiply the coefficients and the powers separately: $\dfrac38 \cdot \dfrac12 = \dfrac{3}{16}$, and $x^2 \cdot y$ stays as $x^2 y$. So $f(x, y) = \dfrac{3}{16}x^2 y$.

**Step:** The support is $0 \le x \le 2$, $0 \le y \le 2$, and $f = 0$ elsewhere.

**Step:** Check each margin integrates to $1$: $\int_0^2 \tfrac38 x^2\,dx = \tfrac18 \cdot 8 = 1$ and $\int_0^2 \tfrac{y}{2}\,dy = 1$, so their product integrates to $1$ over the rectangle.

---

:: id=independence-continuous-04 kp=independence-continuous d=2 section=independence-continuous-sec1
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = 6x(1 - x)$ for $0 \le x \le 1$ and $f_Y(y) = \dfrac32\sqrt{y}$ for $0 \le y \le 1$. Find $f(x, y)$ for $0 \le x \le 1$ and $0 \le y \le 1$.

**Answer:** 9x(1-x)\sqrt{y}

**Solution:**
**Step:** The variables are independent, so $f(x, y) = f_X(x)\,f_Y(y)$. Each factor keeps its own variable: the $x$-part comes from $f_X$ and the $y$-part from $f_Y$.

**Step:** The numerical coefficients multiply: $6 \cdot \dfrac32 = 9$. So $f(x, y) = 9\,x(1 - x)\sqrt{y}$.

**Step:** The support is the unit square, and $f = 0$ elsewhere.

**Step:** Check: $\int_0^1 6x(1 - x)\,dx = 6\big(\tfrac12 - \tfrac13\big) = 1$ and $\int_0^1 \tfrac32\sqrt{y}\,dy = \tfrac32\cdot\tfrac23 = 1$, so the joint pdf integrates to $1$.

---

:: id=independence-continuous-05 kp=independence-continuous d=2 section=independence-continuous-sec1
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{2}{x^2}$ for $1 \le x \le 2$ and $f_Y(y) = \dfrac{y}{4}$ for $1 \le y \le 3$. Find $f(x, y)$ for $1 \le x \le 2$ and $1 \le y \le 3$.

**Answer:** \frac{y}{2x^2}

**Solution:**
**Step:** $X$ and $Y$ are independent, so the joint pdf is $f(x, y) = f_X(x)\,f_Y(y)$.

**Step:** $f(x, y) = \dfrac{2}{x^2}\cdot\dfrac{y}{4} = \dfrac{2y}{4x^2} = \dfrac{y}{2x^2}$.

**Step:** The support is the rectangle $[1, 2] \times [1, 3]$, so the formula holds for $1 \le x \le 2$ and $1 \le y \le 3$, and $f = 0$ elsewhere.

**Step:** Check: $\int_1^2 \tfrac{2}{x^2}\,dx = 2\big(1 - \tfrac12\big) = 1$ and $\int_1^3 \tfrac{y}{4}\,dy = \tfrac{9 - 1}{8} = 1$.

---

:: id=independence-continuous-06 kp=independence-continuous d=3 section=independence-continuous-sec1
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = 3e^{-3x}$ for $x \ge 0$ and $f_Y(y) = \dfrac{y}{2}$ for $0 \le y \le 2$. Find $f(x, y)$ for $x \ge 0$ and $0 \le y \le 2$.

**Answer:** \frac{3}{2}ye^{-3x}

**Solution:**
**Step:** Independence gives $f(x, y) = f_X(x)\,f_Y(y)$. One margin has an infinite range and the other a finite one, but the rule is the same: multiply the formulas and combine the ranges.

**Step:** $f(x, y) = 3e^{-3x}\cdot\dfrac{y}{2} = \dfrac32\,y\,e^{-3x}$.

**Step:** The support is the rectangle-like region $x \ge 0$ and $0 \le y \le 2$, which is a product of an interval for $x$ and an interval for $y$. Elsewhere $f = 0$.

**Step:** Check: $\int_0^\infty 3e^{-3x}\,dx = 1$ and $\int_0^2 \tfrac{y}{2}\,dy = 1$, so each margin is valid and the product is a valid joint pdf.

---

:: id=independence-continuous-07 kp=independence-continuous d=3 section=independence-continuous-sec1
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{4}{x^5}$ for $x \ge 1$ and $f_Y(y) = 2y$ for $0 \le y \le 1$. Find $f(x, y)$ for $x \ge 1$ and $0 \le y \le 1$.

**Answer:** \frac{8y}{x^5}

**Solution:**
**Step:** For independent variables $f(x, y) = f_X(x)\,f_Y(y)$. Each variable keeps its own formula.

**Step:** $f(x, y) = \dfrac{4}{x^5}\cdot 2y = \dfrac{8y}{x^5}$.

**Step:** The support is $x \ge 1$, $0 \le y \le 1$, and $f = 0$ elsewhere. The support is allowed to be infinite in $x$ because $f_X$ is a pdf on $[1, \infty)$.

**Step:** Check the margin of $X$: $\int_1^\infty 4x^{-5}\,dx = \big[-x^{-4}\big]_1^\infty = 1$, and $\int_0^1 2y\,dy = 1$, so the joint pdf integrates to $1$.

---

:: id=independence-continuous-08 kp=independence-continuous d=1 section=independence-continuous-sec1
? The marginal pdfs of $X$ and $Y$ are $f_X(x) = 3x^2$ for $0 \le x \le 1$ and $f_Y(y) = 2y$ for $0 \le y \le 1$. We are not told whether $X$ and $Y$ are independent. Find $f(x, y)$ for $0 \le x \le 1$ and $0 \le y \le 1$.

1. $6x^2y$
2. $\dfrac{3x^2}{2y}$
3. Impossible to determine from the given information
4. $3x^2 + 2y$
5. $3x^2y$

**Correct:** 3

**Solution:**
**Step:** The product rule $f(x, y) = f_X(x)\,f_Y(y)$ holds only for independent variables. Here independence is not stated, so we are not allowed to multiply.

**Step:** Different joint pdfs can share the same two margins. The product $6x^2y$ is one of them, but it is not the only one, so the margins do not determine $f(x, y)$.

**Step:** The answer is impossible to determine (option 3). The product $6x^2y$ is the tempting wrong answer, and the others are ratios and sums of the margins that have no meaning here.

---

:: id=independence-continuous-09 kp=independence-continuous d=2 section=independence-continuous-sec1
? Two components have lifetimes $X$ and $Y$ with marginal pdfs $f_X(x) = e^{-x}$ for $x \ge 0$ and $f_Y(y) = \tfrac12 e^{-y/2}$ for $y \ge 0$. Hint: we do not know whether $X$ and $Y$ are independent. Find $f(x, y)$.

1. $\tfrac12 e^{-x - y/2}$
2. $e^{-x} + \tfrac12 e^{-y/2}$
3. $\tfrac12 e^{-x + y/2}$
4. $\dfrac{2e^{-x}}{e^{-y/2}}$
5. Impossible to determine from the given information

**Correct:** 5

**Solution:**
**Step:** A joint pdf is the product of its margins only if the variables are independent. The hint says we do not know that, so the product $\tfrac12 e^{-x - y/2}$ may not be the joint pdf.

**Step:** Two components that share a power supply, for instance, would have these same lifetime distributions and still be dependent. So the margins leave many joint pdfs possible.

**Step:** The joint pdf is impossible to determine from the information given (option 5). Option 1 is the answer to a different question: the joint pdf if the lifetimes were independent.

---

:: id=independence-continuous-10 kp=independence-continuous d=1 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = 3x^2$ for $0 \le x \le 1$ and $f_Y(y) = 4y^3$ for $0 \le y \le 1$. Find $P(X \le 0.5,\ Y \le 1)$. Give an exact fraction.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** By independence, $P(X \le 0.5,\ Y \le 1) = P(X \le 0.5)\,P(Y \le 1)$, and each factor comes from its own margin.

**Step:** $P(X \le 0.5) = \displaystyle\int_0^{0.5} 3x^2\,dx = \big[x^3\big]_0^{0.5} = \tfrac18$.

**Step:** $Y \le 1$ is every possible value of $Y$, so $P(Y \le 1) = 1$.

**Step:** The product is $\tfrac18 \cdot 1 = \tfrac18$. The condition on $Y$ adds no restriction, so this is just $P(X \le 0.5)$.

---

:: id=independence-continuous-11 kp=independence-continuous d=2 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{x}{8}$ for $0 \le x \le 4$ and $f_Y(y) = \dfrac12$ for $1 \le y \le 3$. Find $P(X \ge 2,\ Y \le 2)$. Give an exact fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** The joint probability over the region $x \ge 2$, $y \le 2$ is $\iint f(x, y)\,dy\,dx$ with $f = f_X f_Y$. Because the region is a rectangle and $f$ is a product, it splits: $P(X \ge 2,\ Y \le 2) = P(X \ge 2)\,P(Y \le 2)$.

**Step:** $P(X \ge 2) = \displaystyle\int_2^4 \frac{x}{8}\,dx = \Big[\frac{x^2}{16}\Big]_2^4 = 1 - \frac14 = \frac34$.

**Step:** $P(Y \le 2) = \displaystyle\int_1^2 \frac12\,dy = \frac12$. The lower limit is $1$ because $f_Y$ is $0$ below $y = 1$.

**Step:** $P(X \ge 2,\ Y \le 2) = \tfrac34 \cdot \tfrac12 = \tfrac38$.

---

:: id=independence-continuous-12 kp=independence-continuous d=2 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = 4x^3$ for $0 \le x \le 1$ and $f_Y(y) = 2y$ for $0 \le y \le 1$. Find $P(X \ge 0.5,\ Y \le 0.5)$. Give an exact fraction.

**Answer:** \frac{15}{64}

**Solution:**
**Step:** The variables are independent, so $P(X \ge 0.5,\ Y \le 0.5) = P(X \ge 0.5)\,P(Y \le 0.5)$.

**Step:** $P(X \ge 0.5) = \displaystyle\int_{0.5}^{1} 4x^3\,dx = \big[x^4\big]_{0.5}^{1} = 1 - \tfrac1{16} = \tfrac{15}{16}$.

**Step:** $P(Y \le 0.5) = \displaystyle\int_0^{0.5} 2y\,dy = \big[y^2\big]_0^{0.5} = \tfrac14$.

**Step:** $P(X \ge 0.5,\ Y \le 0.5) = \tfrac{15}{16}\cdot\tfrac14 = \tfrac{15}{64}$.

---

:: id=independence-continuous-13 kp=independence-continuous d=3 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{6}{x^2}$ for $2 \le x \le 3$ and $f_Y(y) = \dfrac{y^2}{9}$ for $0 \le y \le 3$. Find $P(X \ge 2.5,\ Y \le 2)$. Give an exact fraction.

**Answer:** \frac{16}{135}

**Solution:**
**Step:** Independence turns the joint probability over a rectangle into a product of two one-variable probabilities: $P(X \ge 2.5,\ Y \le 2) = P(X \ge 2.5)\,P(Y \le 2)$.

**Step:** For $X$: $\displaystyle\int_{2.5}^{3}\frac{6}{x^2}\,dx = \Big[-\frac6x\Big]_{2.5}^{3} = -2 + \frac{6}{2.5} = -2 + 2.4 = \frac25$.

**Step:** For $Y$: $\displaystyle\int_0^2 \frac{y^2}{9}\,dy = \Big[\frac{y^3}{27}\Big]_0^2 = \frac{8}{27}$.

**Step:** Multiply: $\tfrac25 \cdot \tfrac{8}{27} = \tfrac{16}{135}$.

**Step:** Check the size: $\tfrac{16}{135} \approx 0.119$. The first factor is $0.4$ and the second is about $0.30$, and their product is smaller than both, as a joint probability should be.

---

:: id=independence-continuous-14 kp=independence-continuous d=3 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac32\sqrt{x}$ for $0 \le x \le 1$ and $f_Y(y) = \dfrac23 y$ for $1 \le y \le 2$. Find $P(X \le 0.4,\ Y \le 1.5)$, rounded to $3$ decimal places.

**Answer:** 0.105
**Tolerance:** 0.0005

**Solution:**
**Step:** By independence, $P(X \le 0.4,\ Y \le 1.5) = P(X \le 0.4)\,P(Y \le 1.5)$.

**Step:** For $X$: $\displaystyle\int_0^{0.4}\tfrac32 x^{1/2}\,dx = \big[x^{3/2}\big]_0^{0.4} = 0.4^{1.5} \approx 0.2530$.

**Step:** For $Y$: the lower limit is $1$, where the pdf starts. $\displaystyle\int_1^{1.5}\tfrac23 y\,dy = \Big[\tfrac{y^2}{3}\Big]_1^{1.5} = \tfrac{2.25 - 1}{3} \approx 0.4167$.

**Step:** $P(X \le 0.4,\ Y \le 1.5) \approx 0.2530 \cdot 0.4167 \approx 0.1054$, which rounds to $0.105$.

**Step:** Check: both factors are below $1$ and the product is below each, which is consistent. Using $0$ as the lower limit for $Y$ would be a mistake, since the density of $Y$ is $0$ for $y < 1$.

---

:: id=independence-continuous-15 kp=independence-continuous d=4 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = 2e^{-2x}$ for $x \ge 0$ and $f_Y(y) = 3e^{-3y}$ for $y \ge 0$. Find $P(X > 1,\ Y < 1)$, rounded to $3$ decimal places.

**Answer:** 0.129
**Tolerance:** 0.0005

**Solution:**
**Step:** The variables are independent, so $P(X > 1,\ Y < 1) = P(X > 1)\,P(Y < 1)$, each with its own exponential margin.

**Step:** For $X$, the integral runs to infinity: $\displaystyle\int_1^\infty 2e^{-2x}\,dx = \big[-e^{-2x}\big]_1^\infty = e^{-2} \approx 0.1353$.

**Step:** For $Y$: $\displaystyle\int_0^1 3e^{-3y}\,dy = \big[-e^{-3y}\big]_0^1 = 1 - e^{-3} \approx 0.9502$.

**Step:** $P(X > 1,\ Y < 1) \approx 0.1353 \cdot 0.9502 \approx 0.1286$, which rounds to $0.129$.

**Step:** Check: $P(X > 1)$ is small because the density $2e^{-2x}$ decays quickly, and $P(Y < 1)$ is close to $1$ because $Y$ is usually small. Their product is therefore close to $P(X > 1) \approx 0.135$, a little below it.

---

:: id=independence-continuous-16 kp=independence-continuous d=4 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{4}{x^5}$ for $x \ge 1$ and $f_Y(y) = 2y$ for $0 \le y \le 1$. Find $P(X \ge 2,\ Y \le 0.5)$. Give an exact fraction.

**Answer:** \frac{1}{64}

**Solution:**
**Step:** $X$ and $Y$ are independent, so $P(X \ge 2,\ Y \le 0.5) = P(X \ge 2)\,P(Y \le 0.5)$.

**Step:** $X$ has an infinite range, so the integral is improper: $\displaystyle P(X \ge 2) = \int_2^\infty 4x^{-5}\,dx = \big[-x^{-4}\big]_2^\infty = 0 + 2^{-4} = \tfrac{1}{16}$.

**Step:** $P(Y \le 0.5) = \displaystyle\int_0^{0.5} 2y\,dy = \big[y^2\big]_0^{0.5} = \tfrac14$.

**Step:** $P(X \ge 2,\ Y \le 0.5) = \tfrac{1}{16}\cdot\tfrac14 = \tfrac{1}{64}$.

**Step:** Check: the answer is smaller than both $\tfrac1{16}$ and $\tfrac14$, as it must be.

---

:: id=independence-continuous-17 kp=independence-continuous d=5 section=independence-continuous-sec2
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{x^2}{9}$ for $0 \le x \le 3$ and $f_Y(y) = \dfrac{2}{y^2}$ for $1 \le y \le 2$. Find $P(1 \le X \le 2,\ Y \ge 1.5)$. Give an exact fraction.

**Answer:** \frac{7}{81}

**Solution:**
**Step:** The region $1 \le x \le 2$, $y \ge 1.5$ is a rectangle inside the support, and the variables are independent, so $P(1 \le X \le 2,\ Y \ge 1.5) = P(1 \le X \le 2)\,P(Y \ge 1.5)$.

**Step:** For $X$, both limits are inside $[0, 3]$: $\displaystyle\int_1^2 \frac{x^2}{9}\,dx = \Big[\frac{x^3}{27}\Big]_1^2 = \frac{8 - 1}{27} = \frac{7}{27}$.

**Step:** For $Y$, the event $Y \ge 1.5$ stops at $y = 2$, the end of the support, because $f_Y = 0$ beyond it: $\displaystyle\int_{1.5}^{2}\frac{2}{y^2}\,dy = \Big[-\frac2y\Big]_{1.5}^{2} = -1 + \frac43 = \frac13$.

**Step:** Multiply: $\tfrac{7}{27}\cdot\tfrac13 = \tfrac{7}{81}$.

**Step:** Check: $\tfrac{7}{81} \approx 0.086$, smaller than both factors ($0.26$ and $0.33$). Both margins integrate to $1$ over their supports, since $\tfrac{27}{27} = 1$ and $2\big(1 - \tfrac12\big) = 1$, so they are valid pdfs.

---

:: id=independence-continuous-18 kp=independence-continuous d=2 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = \dfrac34 x^2 y$ for $0 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = \dfrac38 x^2$ for $0 \le x \le 2$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. II and III only
3. I, II and III
4. I only
5. II only

**Correct:** 3

**Solution:**
**Step:** $X$ and $Y$ are independent exactly when $f(x, y) = f_X(x)\,f_Y(y)$. We find the margins by integrating out the other variable, then compare the product with $f$.

**Step:** Statement I: $f_X(x) = \displaystyle\int_0^1 \tfrac34 x^2 y\,dy = \tfrac34 x^2\cdot\tfrac12 = \tfrac38 x^2$. So I is true.

**Step:** The other margin: $f_Y(y) = \displaystyle\int_0^2 \tfrac34 x^2 y\,dx = \tfrac34 y\cdot\tfrac83 = 2y$ for $0 \le y \le 1$.

**Step:** Statement II: $f_X(x)\,f_Y(y) = \tfrac38 x^2\cdot 2y = \tfrac34 x^2 y = f(x, y)$, so II is true, and III follows from II. All three are true (option 3).

---

:: id=independence-continuous-19 kp=independence-continuous d=2 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = \tfrac12\,x\,e^{-y}$ for $0 \le x \le 2$ and $y \ge 0$, and $0$ elsewhere. Which statements are true?

I. $f_Y(y) = e^{-y}$ for $y \ge 0$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. II only
3. None of the statements
4. II and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** To test independence we find both margins and compare their product with $f(x, y)$.

**Step:** Statement I: $f_Y(y) = \displaystyle\int_0^2 \tfrac12 x e^{-y}\,dx = e^{-y}\cdot\tfrac12\cdot\tfrac{x^2}{2}\Big|_0^2 = e^{-y}\cdot 1 = e^{-y}$. So I is true.

**Step:** The other margin: $f_X(x) = \displaystyle\int_0^\infty \tfrac12 x e^{-y}\,dy = \tfrac12 x\cdot 1 = \tfrac{x}{2}$ for $0 \le x \le 2$.

**Step:** Statement II: $f_X(x)\,f_Y(y) = \tfrac{x}{2}\,e^{-y} = f(x, y)$, so II is true, and III follows. All three are true (option 5). A shortcut agrees: the support is a rectangle and $f = \tfrac{x}{2}\cdot e^{-y}$ is a product of a function of $x$ and a function of $y$.

---

:: id=independence-continuous-20 kp=independence-continuous d=3 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = x + y$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = x + \dfrac12$ for $0 \le x \le 1$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. II and III only
2. I, II and III
3. None of the statements
4. I only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** The test compares $f(x, y)$ with the product of the margins, so we start by finding the margins.

**Step:** Statement I: $f_X(x) = \displaystyle\int_0^1 (x + y)\,dy = x + \tfrac12$. So I is true, and by symmetry $f_Y(y) = y + \tfrac12$.

**Step:** Statement II: the product is $\big(x + \tfrac12\big)\big(y + \tfrac12\big) = xy + \tfrac{x + y}{2} + \tfrac14$. At $x = y = 0$ the product is $\tfrac14$, but $f(0, 0) = 0$. They differ, so II is false.

**Step:** III is false because II is false. Only I is true (option 4). The rectangle support does not help here: $x + y$ cannot be written as a function of $x$ times a function of $y$.

---

:: id=independence-continuous-21 kp=independence-continuous d=3 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = \dfrac23(x + 2y)$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = \dfrac23 x + \dfrac13$ for $0 \le x \le 1$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** We integrate out the other variable to get each margin, and then compare their product with $f(x, y)$.

**Step:** Statement I: $f_X(x) = \displaystyle\int_0^1 \tfrac23(x + 2y)\,dy = \tfrac23\big[xy + y^2\big]_0^1 = \tfrac23(x + 1)$. This is $\tfrac23 x + \tfrac23$, not $\tfrac23 x + \tfrac13$, so I is false.

**Step:** The other margin is $f_Y(y) = \displaystyle\int_0^1 \tfrac23(x + 2y)\,dx = \tfrac23\big(\tfrac12 + 2y\big) = \tfrac{1 + 4y}{3}$.

**Step:** Statement II: at $x = y = 0$ the product is $\tfrac23\cdot\tfrac13 = \tfrac29$, but $f(0, 0) = 0$. So II is false and III is false.

**Step:** None of the statements is true (option 4). Another way to see II fail: $x + 2y$ is a sum and cannot factor into a product $g(x)\,h(y)$.

---

:: id=independence-continuous-22 kp=independence-continuous d=3 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = \dfrac{x + y}{3}$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere. Which statements are true?

I. $f_Y(y) = \dfrac{1 + 2y}{6}$ for $0 \le y \le 2$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. I and II only
3. II and III only
4. I only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Independence needs $f(x, y) = f_X(x)\,f_Y(y)$ everywhere, so we first compute the margins. The support is the rectangle $[0, 1] \times [0, 2]$.

**Step:** Statement I: $f_Y(y) = \displaystyle\int_0^1 \tfrac{x + y}{3}\,dx = \tfrac13\big(\tfrac12 + y\big) = \tfrac{1 + 2y}{6}$. So I is true.

**Step:** The other margin: $f_X(x) = \displaystyle\int_0^2 \tfrac{x + y}{3}\,dy = \tfrac13(2x + 2) = \tfrac{2(x + 1)}{3}$.

**Step:** Statement II: at $x = y = 0$ the product is $\tfrac23\cdot\tfrac16 = \tfrac19$, while $f(0, 0) = 0$. So II is false, and III is false. Only I is true (option 4).

---

:: id=independence-continuous-23 kp=independence-continuous d=4 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = 2$ on the triangle $0 \le x \le y \le 1$, and $0$ elsewhere. Which statements are true?

I. $f_Y(y) = 2y$ for $0 \le y \le 1$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. II and III only
2. I, II and III
3. None of the statements
4. II only
5. I only

**Correct:** 5

**Solution:**
**Step:** The support is a triangle, not a rectangle, so the factorisation shortcut cannot prove independence, and we compare with the margins directly.

**Step:** Statement I: for a fixed $y$, the values of $x$ allowed are $0 \le x \le y$, so $f_Y(y) = \displaystyle\int_0^y 2\,dx = 2y$ for $0 \le y \le 1$. So I is true. For $f_X$, a fixed $x$ allows $x \le y \le 1$, giving $f_X(x) = \int_x^1 2\,dy = 2(1 - x)$.

**Step:** Statement II: at the point $(0.5, 0.5)$ the density is $f = 2$, but $f_X(0.5)\,f_Y(0.5) = 1 \cdot 1 = 1$. They differ, so II is false and so is III.

**Step:** Only I is true (option 5). The support makes the variables dependent: knowing $Y = 0.2$ forces $X \le 0.2$, so $Y$ tells us something about $X$.

---

:: id=independence-continuous-24 kp=independence-continuous d=5 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = \dfrac14(1 + xy)$ for $-1 \le x \le 1$ and $-1 \le y \le 1$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = \dfrac{1 + x}{4}$ for $-1 \le x \le 1$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. II only
3. I and II only
4. None of the statements
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** To test independence we find both margins by integrating out the other variable over $[-1, 1]$, then compare the product with $f(x, y)$.

**Step:** Statement I: $f_X(x) = \displaystyle\int_{-1}^{1}\tfrac14(1 + xy)\,dy = \tfrac14\Big[y + \tfrac{xy^2}{2}\Big]_{-1}^{1} = \tfrac14\big(2 + 0\big) = \tfrac12$. The term with $x$ cancels because $y^2$ takes the same value at $y = 1$ and $y = -1$. So $f_X(x) = \tfrac12$, not $\tfrac{1 + x}{4}$, and I is false.

**Step:** By the same calculation $f_Y(y) = \tfrac12$ for $-1 \le y \le 1$, so both margins are uniform on $[-1, 1]$.

**Step:** Statement II: $f_X(x)\,f_Y(y) = \tfrac12\cdot\tfrac12 = \tfrac14$, but $f(x, y) = \tfrac14(1 + xy)$. They agree only when $xy = 0$. At $x = y = 1$, $f = \tfrac12 \ne \tfrac14$, so II is false and III is false.

**Step:** None of the statements is true (option 4). Uniform margins can hide dependence: the term $xy$ in the joint pdf averages out of each margin, but it still links the variables, as the product rule detects.

---

:: id=independence-continuous-25 kp=independence-continuous d=3 section=independence-continuous-sec3
? The joint pdf of $X$ and $Y$ is $f(x, y) = 2e^{-x - 2y}$ for $x \ge 0$ and $y \ge 0$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = 2e^{-x}$ for $x \ge 0$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. I and II only
3. None of the statements
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** To test independence we find both margins by integrating out the other variable, here over $[0, \infty)$, and compare the product with $f(x, y)$.

**Step:** Statement I: $f_X(x) = \displaystyle\int_0^\infty 2e^{-x - 2y}\,dy = e^{-x}\Big[-e^{-2y}\Big]_0^\infty = e^{-x}\cdot 1 = e^{-x}$. The factor $2$ is absorbed by the integral, so $f_X(x) = e^{-x}$, not $2e^{-x}$, and I is false.

**Step:** The other margin: $f_Y(y) = \displaystyle\int_0^\infty 2e^{-x - 2y}\,dx = 2e^{-2y}\cdot 1 = 2e^{-2y}$ for $y \ge 0$.

**Step:** Statement II: $f_X(x)\,f_Y(y) = e^{-x}\cdot 2e^{-2y} = 2e^{-x - 2y} = f(x, y)$, so II is true, and then III is true. The true statements are II and III only (option 4). A product-form check agrees: $f = e^{-x}\cdot 2e^{-2y}$ on a rectangular support.

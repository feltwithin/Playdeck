:: id=conditional-continuous-01 kp=conditional-continuous d=1 section=conditional-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 < y < x < 1$, and $0$ elsewhere. Their marginal pdf of $X$ is $f_X(x) = 2x$ for $0 < x < 1$. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < x < 1$.

**Answer:** \frac{1}{x}

**Solution:**
**Step:** The conditional pdf of $Y$ given $X = x$ is the joint pdf divided by the marginal pdf of $X$:
$$f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}.$$
Both pieces are given, so nothing needs integrating.

**Step:** Substitute the two pieces: the numerator is $f(x, y) = 2$ and the denominator is $f_X(x) = 2x$.

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{2}{2x} = \dfrac1x$ for $0 < y < x$.

**Step:** Check: for a fixed $x$ this is the constant $\tfrac1x$ on an interval of length $x$, so it integrates to $1$. Given $X = x$, $Y$ is uniform on $(0, x)$.

---

:: id=conditional-continuous-02 kp=conditional-continuous d=2 section=conditional-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = 5x^3$ for $0 < y < x < 1$, and $0$ elsewhere. Their marginal pdf of $Y$ is $f_Y(y) = \tfrac54(1 - y^4)$ for $0 < y < 1$. Find $f_{X \mid Y}(x \mid y)$ for $y < x < 1$.

**Answer:** \frac{4x^3}{1-y^4}

**Solution:**
**Step:** The condition is on $Y$, so the rule divides by the marginal of $Y$:
$$f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}.$$
Be careful that the roles are not swapped: the conditioning variable $y$ goes in the denominator.

**Step:** Substitute both given pieces: $f_{X \mid Y}(x \mid y) = \dfrac{5x^3}{\tfrac54(1 - y^4)}$.

**Step:** Dividing by $\tfrac54$ is the same as multiplying by $\tfrac45$, so the $5$ cancels and the result is $\dfrac{4x^3}{1 - y^4}$ for $y < x < 1$.

**Step:** Check: $\displaystyle\int_y^1 4x^3\,dx = 1 - y^4$, so the conditional pdf integrates to $1$ over $x$.

---

:: id=conditional-continuous-03 kp=conditional-continuous d=1 section=conditional-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = x + y$ for $0 < x < 1$ and $0 < y < 1$, and $0$ elsewhere. Their marginal pdf of $X$ is $f_X(x) = x + \tfrac12$ for $0 < x < 1$. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < 1$.

**Answer:** \frac{2(x+y)}{2x+1}

**Solution:**
**Step:** The conditional pdf of $Y$ given $X = x$ is
$$f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)},$$
the joint pdf over the marginal of the variable we were told.

**Step:** Substituting the given pieces, $f_{Y \mid X}(y \mid x) = \dfrac{x + y}{x + \tfrac12}$.

**Step:** Multiply the top and bottom by $2$ to clear the fraction: $f_{Y \mid X}(y \mid x) = \dfrac{2(x + y)}{2x + 1}$ for $0 < y < 1$.

**Step:** Check: $\displaystyle\int_0^1 (x + y)\,dy = x + \tfrac12$, which is the denominator, so the conditional pdf integrates to $1$.

---

:: id=conditional-continuous-04 kp=conditional-continuous d=2 section=conditional-continuous-sec1
? $X$ and $Y$ are continuous. The marginal pdf of $Y$ is $f_Y(y) = 4y^3$ for $0 < y < 1$, and, given $Y = y$, the conditional pdf of $X$ is
$$f_{X \mid Y}(x \mid y) = \frac{3x^2}{y^3}, \qquad 0 < x < y.$$
Find the joint pdf $f(x, y)$ for $0 < x < y < 1$.

**Answer:** 12x^2

**Solution:**
**Step:** Start from the definition $f_{X \mid Y}(x \mid y) = \dfrac{f(x, y)}{f_Y(y)}$. Multiplying both sides by $f_Y(y)$ isolates the joint pdf:
$$f(x, y) = f_{X \mid Y}(x \mid y)\,f_Y(y).$$

**Step:** Substitute: $f(x, y) = \dfrac{3x^2}{y^3} \cdot 4y^3$.

**Step:** The factor $y^3$ cancels, so $f(x, y) = 12x^2$ for $0 < x < y < 1$, and $0$ elsewhere.

**Step:** Check: $\displaystyle\int_0^1\!\!\int_0^y 12x^2\,dx\,dy = \int_0^1 4y^3\,dy = 1$, so this is a valid joint pdf.

---

:: id=conditional-continuous-05 kp=conditional-continuous d=2 section=conditional-continuous-sec1
? $X$ and $Y$ are continuous. The marginal pdf of $X$ is $f_X(x) = 5x^4$ for $0 < x < 1$, and, given $X = x$, the conditional pdf of $Y$ is
$$f_{Y \mid X}(y \mid x) = \frac{3y^2}{x^3}, \qquad 0 < y < x.$$
Find the joint pdf $f(x, y)$ for $0 < y < x < 1$.

**Answer:** 15xy^2

**Solution:**
**Step:** The definition $f_{Y \mid X}(y \mid x) = \dfrac{f(x, y)}{f_X(x)}$ rearranges to
$$f(x, y) = f_{Y \mid X}(y \mid x)\,f_X(x),$$
the conditional pdf times the marginal of the variable we conditioned on.

**Step:** Substitute: $f(x, y) = \dfrac{3y^2}{x^3} \cdot 5x^4$.

**Step:** Combine the powers of $x$: $\dfrac{x^4}{x^3} = x$. So $f(x, y) = 15xy^2$ for $0 < y < x < 1$.

**Step:** Check: $\displaystyle\int_0^x 15xy^2\,dy = 5x^4$, which is the given marginal, and $\displaystyle\int_0^1 5x^4\,dx = 1$.

---

:: id=conditional-continuous-06 kp=conditional-continuous d=3 section=conditional-continuous-sec1
? Two lifetimes $X$ and $Y$ are continuous. The marginal pdf of $X$ is $f_X(x) = 2e^{-2x}$ for $x > 0$, and, given $X = x$, the conditional pdf of $Y$ is
$$f_{Y \mid X}(y \mid x) = x\,e^{-xy}, \qquad y > 0.$$
Find the joint pdf $f(x, y)$ for $x > 0$ and $y > 0$.

**Answer:** 2xe^{-x(y+2)}

**Solution:**
**Step:** The conditional pdf is the joint pdf over the marginal, so the joint pdf is their product:
$$f(x, y) = f_{Y \mid X}(y \mid x)\,f_X(x).$$

**Step:** Substitute: $f(x, y) = x\,e^{-xy} \cdot 2e^{-2x}$.

**Step:** Collect the constant and combine the exponentials, since $e^{a}e^{b} = e^{a + b}$. The result is $2x\,e^{-xy - 2x}$, which factors as
$$f(x, y) = 2x\,e^{-x(y + 2)}, \qquad x > 0,\ y > 0.$$

**Step:** Check: for a fixed $x$, $\displaystyle\int_0^\infty 2x\,e^{-x(y + 2)}\,dy = 2e^{-2x}$, which is the given marginal of $X$. The joint pdf does not factor into a function of $x$ times a function of $y$, so $X$ and $Y$ are not independent.

---

:: id=conditional-continuous-07 kp=conditional-continuous d=2 section=conditional-continuous-sec1
? $X$ and $Y$ are continuous random variables with joint pdf $f$, and the marginal pdfs are $f_X$ and $f_Y$. Which statements are true?

I. $f_{Y \mid X}(y \mid x) = \dfrac{f(x, y)}{f_X(x)}$ for every $x$ with $f_X(x) \ne 0$.

II. For each fixed $x$ with $f_X(x) \ne 0$, $\displaystyle\int_{-\infty}^{\infty} f_{Y \mid X}(y \mid x)\,dy = 1$.

III. $f_{X \mid Y}(x \mid y) = f_{Y \mid X}(y \mid x)$ for all $x$ and $y$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The conditional pdf is defined as the joint pdf divided by the marginal of the variable we are given:
$$f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}, \qquad f_X(x) \ne 0.$$

**Step:** Statement I is exactly this definition, so it is true.

**Step:** Statement II: for a fixed $x$, $\displaystyle\int f_{Y \mid X}(y \mid x)\,dy = \frac{1}{f_X(x)}\int f(x, y)\,dy = \frac{f_X(x)}{f_X(x)} = 1$. A conditional pdf is a genuine pdf, so II is true.

**Step:** Statement III: $f_{X \mid Y}$ divides by $f_Y$ while $f_{Y \mid X}$ divides by $f_X$, so they are different functions in general. For example, with $f = 2$ on $0 < y < x < 1$ we get $f_{Y \mid X} = \tfrac1x$ but $f_{X \mid Y} = \tfrac{1}{1 - y}$. III is false.

**Step:** I and II are true and III is false, which is option 2.

---

:: id=conditional-continuous-08 kp=conditional-continuous d=1 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac13(x + y)$ for $0 < x < 1$ and $0 < y < 2$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < 2$.

**Answer:** \frac{x+y}{2(x+1)}

**Solution:**
**Step:** The conditional pdf is $f_{Y \mid X}(y \mid x) = \dfrac{f(x, y)}{f_X(x)}$. The marginal is not given, so we find it first by integrating out $y$ over its range $0 < y < 2$.

**Step:** Treat $x$ as a constant:
$$f_X(x) = \int_0^2 \tfrac13(x + y)\,dy = \tfrac13\Big[xy + \tfrac{y^2}{2}\Big]_0^2 = \tfrac13(2x + 2) = \tfrac{2(x + 1)}{3}.$$

**Step:** Divide the joint pdf by this marginal: $\dfrac{\tfrac13(x + y)}{\tfrac23(x + 1)}$. The $\tfrac13$ cancels, leaving $\dfrac{x + y}{2(x + 1)}$.

**Step:** Check: $\displaystyle\int_0^2 (x + y)\,dy = 2x + 2 = 2(x + 1)$, so the conditional pdf integrates to $1$.

---

:: id=conditional-continuous-09 kp=conditional-continuous d=1 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 6x^2y$ for $0 < x < 1$ and $0 < y < 1$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < 1$.

**Answer:** 2y

**Solution:**
**Step:** The conditional pdf is $f_{Y \mid X}(y \mid x) = \dfrac{f(x, y)}{f_X(x)}$, so we first need the marginal $f_X(x) = \int f(x, y)\,dy$ over $0 < y < 1$.

**Step:** Only $y$ is integrated, so $6x^2$ is a constant: $f_X(x) = 6x^2\displaystyle\int_0^1 y\,dy = 6x^2 \cdot \tfrac12 = 3x^2$.

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{6x^2y}{3x^2} = 2y$ for $0 < y < 1$.

**Step:** Notice that the answer does not contain $x$. Knowing $X$ does not change the distribution of $Y$, which fits with the joint pdf being a product $6x^2y$ on a rectangle. So $X$ and $Y$ are independent here.

---

:: id=conditional-continuous-10 kp=conditional-continuous d=2 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac25(2x + 3y)$ for $0 < x < 1$ and $0 < y < 1$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < 1$.

**Answer:** \frac{2(2x+3y)}{4x+3}

**Solution:**
**Step:** The rule is $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$, and the marginal is $f_X(x) = \int f(x, y)\,dy$ over $0 < y < 1$.

**Step:** Integrating with $x$ held constant:
$$f_X(x) = \tfrac25\int_0^1 (2x + 3y)\,dy = \tfrac25\Big[2xy + \tfrac{3y^2}{2}\Big]_0^1 = \tfrac25\Big(2x + \tfrac32\Big) = \frac{4x + 3}{5}.$$

**Step:** Divide the joint pdf by the marginal:
$$f_{Y \mid X}(y \mid x) = \frac{\tfrac25(2x + 3y)}{\tfrac15(4x + 3)} = \frac{2(2x + 3y)}{4x + 3}.$$

**Step:** Check: $\displaystyle\int_0^1 (2x + 3y)\,dy = 2x + \tfrac32 = \tfrac{4x + 3}{2}$, so $\displaystyle\int_0^1 \frac{2(2x + 3y)}{4x + 3}\,dy = 1$.

---

:: id=conditional-continuous-11 kp=conditional-continuous d=2 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac38(x^2 + y)$ for $0 < x < 1$ and $0 < y < 2$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < 2$.

**Answer:** \frac{x^2+y}{2(x^2+1)}

**Solution:**
**Step:** We need the marginal of $X$ first, because $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. Integrate out $y$ over $0 < y < 2$.

**Step:** With $x$ held constant,
$$f_X(x) = \tfrac38\int_0^2 (x^2 + y)\,dy = \tfrac38\Big[x^2y + \tfrac{y^2}{2}\Big]_0^2 = \tfrac38(2x^2 + 2) = \tfrac{3(x^2 + 1)}{4}.$$

**Step:** Divide: $\dfrac{\tfrac38(x^2 + y)}{\tfrac34(x^2 + 1)}$. Since $\tfrac38 \div \tfrac34 = \tfrac12$, this is $\dfrac{x^2 + y}{2(x^2 + 1)}$.

**Step:** Check: $\displaystyle\int_0^2 (x^2 + y)\,dy = 2x^2 + 2 = 2(x^2 + 1)$, which is the denominator, so it integrates to $1$.

---

:: id=conditional-continuous-12 kp=conditional-continuous d=2 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 6(x - y)$ for $0 < y < x < 1$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < x$.

**Answer:** \frac{2(x-y)}{x^2}

**Solution:**
**Step:** The rule is $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. The region is a triangle, so for a given $x$ the values of $y$ run from $0$ up to $x$, and these are the limits of the marginal integral.

**Step:** Integrate out $y$:
$$f_X(x) = \int_0^x 6(x - y)\,dy = 6\Big[xy - \tfrac{y^2}{2}\Big]_0^x = 6\Big(x^2 - \tfrac{x^2}{2}\Big) = 3x^2.$$

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{6(x - y)}{3x^2} = \dfrac{2(x - y)}{x^2}$ for $0 < y < x$.

**Step:** Check: $\displaystyle\int_0^x 2(x - y)\,dy = x^2$, so dividing by $x^2$ gives total probability $1$.

---

:: id=conditional-continuous-13 kp=conditional-continuous d=3 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 6xy^2$ for $0 < x < 1$ and $0 < y < 1$, and $0$ elsewhere. Which statements are true?

I. $f_{Y \mid X}(y \mid x) = 3y^2$ for $0 < y < 1$.

II. $f_{X \mid Y}(x \mid y) = 2x$ for $0 < x < 1$.

III. $f_{Y \mid X}(y \mid x)$ depends on the value of $x$.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Each conditional pdf is the joint pdf over the matching marginal, so we need both marginals. Integrating out $y$: $f_X(x) = 6x\displaystyle\int_0^1 y^2\,dy = 2x$. Integrating out $x$: $f_Y(y) = 6y^2\displaystyle\int_0^1 x\,dx = 3y^2$.

**Step:** Statement I: $f_{Y \mid X}(y \mid x) = \dfrac{6xy^2}{2x} = 3y^2$, so I is true.

**Step:** Statement II: $f_{X \mid Y}(x \mid y) = \dfrac{6xy^2}{3y^2} = 2x$, so II is true.

**Step:** Statement III: the answer in I contains no $x$, so $f_{Y \mid X}$ does not depend on $x$. III is false. This is what independence looks like: $f = 2x \cdot 3y^2$ factors on a rectangle, and each conditional pdf equals the matching marginal.

**Step:** I and II are true and III is false, which is option 3.

---

:: id=conditional-continuous-14 kp=conditional-continuous d=3 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 8xy$ for $0 < x < y < 1$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $x < y < 1$.

**Answer:** \frac{2y}{1-x^2}

**Solution:**
**Step:** The rule is $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. The support $0 < x < y < 1$ says that, for a given $x$, $y$ runs from $x$ up to $1$, so the marginal integral has limits $x$ and $1$.

**Step:** Integrate out $y$, with $8x$ as a constant:
$$f_X(x) = \int_x^1 8xy\,dy = 8x\Big[\tfrac{y^2}{2}\Big]_x^1 = 4x(1 - x^2).$$

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{8xy}{4x(1 - x^2)}$. The factor $4x$ cancels, giving $\dfrac{2y}{1 - x^2}$ for $x < y < 1$.

**Step:** Check: $\displaystyle\int_x^1 2y\,dy = 1 - x^2$, so the conditional pdf integrates to $1$ over $y$.

---

:: id=conditional-continuous-15 kp=conditional-continuous d=3 section=conditional-continuous-sec2
? A component fails at time $Y$ after a part started at time $X$, and $X$ and $Y$ have joint pdf $f(x, y) = e^{-y}$ for $0 < x < y$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $y > x$.

**Answer:** e^{x-y}

**Solution:**
**Step:** The rule is $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. For a given $x$, the support $0 < x < y$ lets $y$ run from $x$ to $\infty$, so the marginal is an improper integral.

**Step:** Integrate out $y$:
$$f_X(x) = \int_x^\infty e^{-y}\,dy = \big[-e^{-y}\big]_x^\infty = e^{-x}, \qquad x > 0.$$

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{e^{-y}}{e^{-x}} = e^{-(y - x)} = e^{x - y}$ for $y > x$.

**Step:** Check: with $u = y - x$ the conditional pdf is $e^{-u}$ for $u > 0$, which integrates to $1$. Given $X = x$, the amount $Y - x$ is exponential with rate $1$.

---

:: id=conditional-continuous-16 kp=conditional-continuous d=4 section=conditional-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 3(x + y)$ for $x > 0$, $y > 0$ and $x + y < 1$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < 1 - x$.

**Answer:** \frac{2(x+y)}{1-x^2}

**Solution:**
**Step:** The rule is $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. The support is the triangle under $x + y = 1$, so for a given $x$ the value $y$ runs from $0$ to $1 - x$.

**Step:** Integrate out $y$ over that range:
$$f_X(x) = \int_0^{1-x} 3(x + y)\,dy = 3\Big[xy + \tfrac{y^2}{2}\Big]_0^{1-x} = 3\Big(x(1 - x) + \tfrac{(1 - x)^2}{2}\Big).$$

**Step:** Factor out $(1 - x)$: the bracket is $(1 - x)\big(x + \tfrac{1 - x}{2}\big) = (1 - x)\cdot\tfrac{1 + x}{2}$. So $f_X(x) = \tfrac32(1 - x^2)$ for $0 < x < 1$.

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{3(x + y)}{\tfrac32(1 - x^2)} = \dfrac{2(x + y)}{1 - x^2}$ for $0 < y < 1 - x$.

**Step:** Check: $\displaystyle\int_0^{1-x} 2(x + y)\,dy = 2(1 - x)\cdot\tfrac{1 + x}{2} = 1 - x^2$, so the conditional pdf integrates to $1$.

---

:: id=conditional-continuous-17 kp=conditional-continuous d=2 section=conditional-continuous-sec3
? Given $X = x$, the conditional pdf of $Y$ is
$$f_{Y \mid X}(y \mid x) = \frac{3y^2}{x^3}, \qquad 0 < y < x < 1.$$
Find $P\big(Y < \tfrac12 \mid X = \tfrac34\big)$. Give an exact fraction.

**Answer:** \frac{8}{27}

**Solution:**
**Step:** For a conditional probability we integrate the conditional pdf over the event, after putting in the given value of $x$:
$$P(Y \in A \mid X = x) = \int_A f_{Y \mid X}(y \mid x)\,dy.$$

**Step:** Put in $x = \tfrac34$. Then $x^3 = \tfrac{27}{64}$, so $f_{Y \mid X}(y \mid \tfrac34) = \dfrac{3y^2}{27/64} = \dfrac{64y^2}{9}$ for $0 < y < \tfrac34$.

**Step:** The event $Y < \tfrac12$ lies inside this range, so the limits are $0$ and $\tfrac12$:
$$\int_0^{1/2} \frac{64y^2}{9}\,dy = \frac{64}{9}\cdot\frac{y^3}{3}\Big|_0^{1/2} = \frac{64}{9}\cdot\frac{1}{24} = \frac{8}{27}.$$

**Step:** Check: the whole range gives $\tfrac{64}{9}\cdot\tfrac{1}{3}\cdot\tfrac{27}{64} = 1$, and $\tfrac{8}{27} = \tfrac{(1/2)^3}{(3/4)^3}$, a sensible fraction of it.

---

:: id=conditional-continuous-18 kp=conditional-continuous d=2 section=conditional-continuous-sec3
? Given $Y = y$, the conditional pdf of $X$ is
$$f_{X \mid Y}(x \mid y) = \frac{4x^3}{y^4}, \qquad 0 < x < y < 1.$$
Find $P\big(\tfrac12 < X < 1 \mid Y = 1\big)$. Give an exact fraction.

**Answer:** \frac{15}{16}

**Solution:**
**Step:** The condition is on $Y$, so we integrate $f_{X \mid Y}$ over the event for $x$, with the given $y$ put in first:
$$P(X \in A \mid Y = y) = \int_A f_{X \mid Y}(x \mid y)\,dx.$$

**Step:** Put in $y = 1$: $f_{X \mid Y}(x \mid 1) = 4x^3$ for $0 < x < 1$.

**Step:** The event is $\tfrac12 < x < 1$, which lies inside the support:
$$\int_{1/2}^{1} 4x^3\,dx = \big[x^4\big]_{1/2}^{1} = 1 - \tfrac1{16} = \tfrac{15}{16}.$$

**Step:** Check: the complement $P(X < \tfrac12 \mid Y = 1) = \tfrac1{16}$, and $\tfrac1{16} + \tfrac{15}{16} = 1$.

---

:: id=conditional-continuous-19 kp=conditional-continuous d=2 section=conditional-continuous-sec3
? Given $X = x$, the conditional pdf of $Y$ is
$$f_{Y \mid X}(y \mid x) = x\,e^{-xy}, \qquad y > 0.$$
Find $P(Y > 1 \mid X = 2)$, rounded to $4$ decimal places.

**Answer:** 0.1353

**Tolerance:** 0.0005

**Solution:**
**Step:** The conditional probability is the integral of the conditional pdf over the event, with the given $x$ put in first:
$$P(Y > 1 \mid X = 2) = \int_1^\infty f_{Y \mid X}(y \mid 2)\,dy.$$

**Step:** Put in $x = 2$: $f_{Y \mid X}(y \mid 2) = 2e^{-2y}$ for $y > 0$.

**Step:** The event $Y > 1$ is the unbounded range $y > 1$, so we use an improper integral:
$$\int_1^\infty 2e^{-2y}\,dy = \big[-e^{-2y}\big]_1^\infty = e^{-2} \approx 0.1353.$$

**Step:** Check: the whole range $y > 0$ gives $\big[-e^{-2y}\big]_0^\infty = 1$, and the tail beyond $1$ is a small part of it, as expected for a rate of $2$.

---

:: id=conditional-continuous-20 kp=conditional-continuous d=3 section=conditional-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 1$ for $0 < x < 1$ and $0 < y < 2x$, and $0$ elsewhere. Find $P\big(Y > \tfrac23 \mid X = \tfrac34\big)$. Give an exact fraction.

**Answer:** \frac{5}{9}

**Solution:**
**Step:** We need $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. For a given $x$, the support lets $y$ run from $0$ to $2x$, so $f_X(x) = \displaystyle\int_0^{2x} 1\,dy = 2x$.

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{1}{2x}$ for $0 < y < 2x$. Given $X = x$, $Y$ is uniform on $(0, 2x)$.

**Step:** Put in $x = \tfrac34$. The conditional pdf is the constant $\dfrac{1}{3/2} = \dfrac23$ on $0 < y < \tfrac32$.

**Step:** The event $Y > \tfrac23$ means $\tfrac23 < y < \tfrac32$ inside that range, so
$$P\big(Y > \tfrac23 \mid X = \tfrac34\big) = \int_{2/3}^{3/2} \tfrac23\,dy = \tfrac23\Big(\tfrac32 - \tfrac23\Big) = \tfrac23 \cdot \tfrac56 = \tfrac59.$$

**Step:** Check: for a uniform distribution the probability is a ratio of lengths, $\dfrac{3/2 - 2/3}{3/2} = \dfrac{5/6}{3/2} = \dfrac59$.

---

:: id=conditional-continuous-21 kp=conditional-continuous d=3 section=conditional-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 8xy$ for $0 < y < x < 1$, and $0$ elsewhere. Find $P\big(Y > \tfrac13 \mid X = \tfrac23\big)$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** We need the conditional pdf $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. For a given $x$, $y$ runs from $0$ to $x$, so $f_X(x) = \displaystyle\int_0^x 8xy\,dy = 4x^3$.

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{8xy}{4x^3} = \dfrac{2y}{x^2}$ for $0 < y < x$.

**Step:** Put in $x = \tfrac23$. Then $x^2 = \tfrac49$, so $f_{Y \mid X}(y \mid \tfrac23) = \dfrac{9y}{2}$ for $0 < y < \tfrac23$.

**Step:** The event $Y > \tfrac13$ means $\tfrac13 < y < \tfrac23$. Note the upper limit is $x = \tfrac23$, not $1$, because the conditional support ends there:
$$\int_{1/3}^{2/3} \frac{9y}{2}\,dy = \frac94\Big[y^2\Big]_{1/3}^{2/3} = \frac94\Big(\frac49 - \frac19\Big) = \frac94\cdot\frac13 = \frac34.$$

**Step:** Check: over the whole range, $\tfrac94 \cdot \tfrac49 = 1$, so the conditional pdf is valid and $\tfrac34$ is a plausible share.

---

:: id=conditional-continuous-22 kp=conditional-continuous d=3 section=conditional-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac32(x^2 + y^2)$ for $0 < x < 1$ and $0 < y < 1$, and $0$ elsewhere. Find $P\big(X < \tfrac12 \mid Y = \tfrac12\big)$. Give an exact fraction.

**Answer:** \frac{2}{7}

**Solution:**
**Step:** The condition is on $Y$, so we need $f_{X \mid Y}(x \mid y) = f(x, y)/f_Y(y)$. The marginal is
$$f_Y(y) = \int_0^1 \tfrac32(x^2 + y^2)\,dx = \tfrac32\Big(\tfrac13 + y^2\Big) = \tfrac{1 + 3y^2}{2}.$$

**Step:** Put in $y = \tfrac12$ straight away. The marginal is $f_Y(\tfrac12) = \dfrac{1 + 3/4}{2} = \dfrac78$ and the joint pdf slice is $f(x, \tfrac12) = \tfrac32\big(x^2 + \tfrac14\big)$.

**Step:** Divide the slice by the marginal value: $f_{X \mid Y}(x \mid \tfrac12) = \dfrac{\tfrac32(x^2 + \tfrac14)}{7/8} = \dfrac{12}{7}\Big(x^2 + \dfrac14\Big)$ for $0 < x < 1$.

**Step:** Integrate over the event $0 < x < \tfrac12$:
$$\frac{12}{7}\int_0^{1/2}\Big(x^2 + \frac14\Big)dx = \frac{12}{7}\Big(\frac{1}{24} + \frac18\Big) = \frac{12}{7}\cdot\frac16 = \frac27.$$

**Step:** Check: over $0 < x < 1$ the same integral is $\tfrac{12}{7}\big(\tfrac13 + \tfrac14\big) = 1$, so the conditional pdf is valid.

---

:: id=conditional-continuous-23 kp=conditional-continuous d=4 section=conditional-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 3(x + y)$ for $x > 0$, $y > 0$ and $x + y < 1$, and $0$ elsewhere. Find $P\big(Y < \tfrac14 \mid X = \tfrac12\big)$. Give an exact fraction.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** We need $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. For a given $x$, $y$ runs from $0$ to $1 - x$, and integrating $3(x + y)$ over that range gives $f_X(x) = \tfrac32(1 - x^2)$.

**Step:** Divide: $f_{Y \mid X}(y \mid x) = \dfrac{2(x + y)}{1 - x^2}$ for $0 < y < 1 - x$.

**Step:** Put in $x = \tfrac12$. Then $1 - x^2 = \tfrac34$, so $f_{Y \mid X}(y \mid \tfrac12) = \dfrac{2(\tfrac12 + y)}{3/4} = \dfrac43(1 + 2y)$ for $0 < y < \tfrac12$.

**Step:** The event $Y < \tfrac14$ is inside this range, so
$$P\big(Y < \tfrac14 \mid X = \tfrac12\big) = \frac43\int_0^{1/4}(1 + 2y)\,dy = \frac43\Big(\frac14 + \frac1{16}\Big) = \frac43\cdot\frac{5}{16} = \frac{5}{12}.$$

**Step:** Check: over the full range $0 < y < \tfrac12$, $\tfrac43\big(\tfrac12 + \tfrac14\big) = 1$, so the conditional pdf is valid, and $\tfrac{5}{12} < 1$.

---

:: id=conditional-continuous-24 kp=conditional-continuous d=4 section=conditional-continuous-sec3
? A part starts at time $X$ and fails at time $Y$, with joint pdf $f(x, y) = e^{-y}$ for $0 < x < y$, and $0$ elsewhere. Find $P(Y < 2 \mid X = 1)$, rounded to $4$ decimal places.

**Answer:** 0.6321

**Tolerance:** 0.0005

**Solution:**
**Step:** We need $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$. For a given $x$, $y$ runs from $x$ to $\infty$, so $f_X(x) = \displaystyle\int_x^\infty e^{-y}\,dy = e^{-x}$.

**Step:** Divide: $f_{Y \mid X}(y \mid x) = e^{-y}/e^{-x} = e^{x - y}$ for $y > x$. Put in $x = 1$: $f_{Y \mid X}(y \mid 1) = e^{1 - y}$ for $y > 1$.

**Step:** The event is $Y < 2$, but $Y$ cannot be below $1$ when $X = 1$. So the limits are $1$ and $2$, not $0$ and $2$:
$$P(Y < 2 \mid X = 1) = \int_1^2 e^{1 - y}\,dy = \big[-e^{1 - y}\big]_1^2 = 1 - e^{-1} \approx 0.6321.$$

**Step:** Check: the conditional support is $y > 1$, so the limits must stay inside it. Starting at $0$ would add probability for impossible values.

---

:: id=conditional-continuous-25 kp=conditional-continuous d=5 section=conditional-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 3$ for $0 < x < 1$ and $0 < y < x^2$, and $0$ elsewhere. Find $P\big(X < 0.6 \mid Y = \tfrac14\big)$. Give your answer as a decimal.

**Answer:** 0.2

**Solution:**
**Step:** The condition is on $Y$, so we need $f_{X \mid Y}(x \mid y) = f(x, y)/f_Y(y)$, where $f_Y(y) = \int f(x, y)\,dx$. The support is $0 < y < x^2$ with $0 < x < 1$.

**Step:** Rewrite the support in terms of $y$. The condition $y < x^2$ means $x > \sqrt y$, so for a given $y$ the value $x$ runs from $\sqrt y$ to $1$.

**Step:** Integrate out $x$: $f_Y(y) = \displaystyle\int_{\sqrt y}^{1} 3\,dx = 3(1 - \sqrt y)$. Dividing, $f_{X \mid Y}(x \mid y) = \dfrac{3}{3(1 - \sqrt y)} = \dfrac{1}{1 - \sqrt y}$ for $\sqrt y < x < 1$.

**Step:** Put in $y = \tfrac14$. Then $\sqrt y = \tfrac12$, so $f_{X \mid Y}(x \mid \tfrac14) = \dfrac{1}{1/2} = 2$ for $\tfrac12 < x < 1$. Given $Y = \tfrac14$, $X$ is uniform on $\big(\tfrac12, 1\big)$.

**Step:** The event $X < 0.6$ is, inside the support, $\tfrac12 < x < 0.6$ (values below $\tfrac12$ are impossible):
$$P\big(X < 0.6 \mid Y = \tfrac14\big) = \int_{0.5}^{0.6} 2\,dx = 2(0.1) = 0.2.$$

**Step:** Check: as a ratio of lengths, $\dfrac{0.6 - 0.5}{1 - 0.5} = 0.2$.

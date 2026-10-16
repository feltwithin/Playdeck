---
topic: independence-continuous
title: Independence of two continuous random variables
order: 336
kps:
  - key: independence-continuous
    title: "Independence of continuous random variables: f(x, y) = f_X(x) f_Y(y), the joint pdf and joint probabilities from independent margins, and testing independence from a joint pdf"
    prerequisites: [independence-discrete/independence-discrete, marginal-continuous/marginal-continuous]
---

# Lesson: full
:: id=independence-continuous-lesson minutes=20 title="Independence of two continuous random variables"

## The same idea, with densities
:: role=tutorial kp=independence-continuous

Two continuous random variables $X$ and $Y$ are **independent** when knowing where one lands tells us nothing about the other. For events this reads $P(X \in A,\ Y \in B) = P(X \in A)\,P(Y \in B)$ for all sets $A$ and $B$. That is too many sets to check one by one, so we use the equivalent test on the densities:

$$X \text{ and } Y \text{ are independent} \iff f(x, y) = f_X(x)\, f_Y(y) \quad \text{for all } x \text{ and } y.$$

Here $f(x, y)$ is the joint pdf and $f_X$, $f_Y$ are the marginal pdfs. This is the continuous twin of the discrete rule "each cell is its row total times its column total". It gives two uses:

- **Build:** if we know $X$ and $Y$ are independent, the joint pdf is the product of the margins.
- **Test:** given a joint pdf, find the margins and check whether their product is the joint pdf.

---

## Example: the joint pdf from independent margins
:: role=example kp=independence-continuous id=independence-continuous-sec1

$X$ and $Y$ are independent, with marginal pdfs

$$f_X(x) = \frac{x^3}{4} \ (0 \le x \le 2), \qquad f_Y(y) = \frac{2}{y^2} \ (1 \le y \le 2),$$

and $0$ elsewhere. Find the joint pdf $f(x, y)$.

**Step 1: choose the rule.** The variables are independent, so $f(x, y) = f_X(x)\,f_Y(y)$ at every point.

**Step 2: multiply the formulas.**

$$f(x, y) = \frac{x^3}{4} \cdot \frac{2}{y^2} = \frac{x^3}{2y^2}.$$

**Step 3: state the support.** The product is non-zero only when both margins are non-zero, so $0 \le x \le 2$ and $1 \le y \le 2$. Everywhere else $f(x, y) = 0$. The support of independent variables is always a rectangle.

**Step 4: the full answer.**

$$f(x, y) = \begin{cases} \dfrac{x^3}{2y^2}, & 0 \le x \le 2,\ 1 \le y \le 2, \\ 0, & \text{otherwise.} \end{cases}$$

**Step 5: check.** $\displaystyle\int_0^2 \frac{x^3}{4}\,dx = 1$ and $\displaystyle\int_1^2 \frac{2}{y^2}\,dy = 1$, so the product integrates to $1$ over the rectangle.

---

:: role=check kp=independence-continuous id=independence-continuous-lesson-check-1a
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{x}{2}$ for $0 \le x \le 2$ and $f_Y(y) = 4y^3$ for $0 \le y \le 1$. Find $f(x, y)$ on $0 \le x \le 2$, $0 \le y \le 1$.

**Answer:** 2xy^3

**Solution:**
**Step:** The variables are independent, so $f(x, y) = f_X(x)\,f_Y(y)$. Multiply the margins: $\dfrac{x}{2} \cdot 4y^3 = 2xy^3$ on the rectangle $0 \le x \le 2$, $0 \le y \le 1$ and $0$ elsewhere. Check: $\int_0^2\!\int_0^1 2xy^3\,dy\,dx = \int_0^2 \tfrac{x}{2}\,dx = 1$.

---

:: role=check kp=independence-continuous id=independence-continuous-lesson-check-1b
? The marginal pdfs of $X$ and $Y$ are $f_X(x) = \tfrac14$ for $0 \le x \le 4$ and $f_Y(y) = 2y$ for $0 \le y \le 1$. We are not told whether $X$ and $Y$ are independent. Find $f(x, y)$ on $0 \le x \le 4$, $0 \le y \le 1$.

1. $\dfrac{y}{2}$
2. $\dfrac{1}{8y}$
3. $2y$
4. Impossible to determine from the given information
5. $\dfrac{1}{4}$

**Correct:** 4

**Solution:**
**Step:** The product $\tfrac14 \cdot 2y = \tfrac{y}{2}$ is the joint pdf only if $X$ and $Y$ are independent, which we were not told. Many joint pdfs have the same margins, so the margins alone do not determine $f(x, y)$: it is impossible to determine (option 4).

---

## Example: a joint probability from independent margins
:: role=example kp=independence-continuous id=independence-continuous-sec2

$X$ and $Y$ are independent, with marginal pdfs

$$f_X(x) = \frac{2}{x^2} \ (1 \le x \le 2), \qquad f_Y(y) = \frac{3}{8}\,y^2 \ (0 \le y \le 2).$$

Find $P(X \ge 1.5,\ Y \le 1)$.

**Step 1: write the probability as an integral.** The probability is the integral of $f(x, y)$ over the region $x \ge 1.5$, $y \le 1$. By independence, $f(x, y) = f_X(x)\,f_Y(y)$, so

$$P(X \ge 1.5,\ Y \le 1) = \int_{1.5}^{2}\!\int_{0}^{1} \frac{2}{x^2}\cdot\frac{3}{8}y^2\,dy\,dx.$$

**Step 2: split the integral.** The integrand is a function of $x$ times a function of $y$, over a rectangle, so the double integral splits into a product of two single integrals. This is the same as $P(X \ge 1.5)\,P(Y \le 1)$.

**Step 3: the $X$ part.**

$$P(X \ge 1.5) = \int_{1.5}^{2} \frac{2}{x^2}\,dx = \Big[-\frac{2}{x}\Big]_{1.5}^{2} = -1 + \frac{4}{3} = \frac13.$$

**Step 4: the $Y$ part.**

$$P(Y \le 1) = \int_{0}^{1} \frac{3}{8}y^2\,dy = \Big[\frac{y^3}{8}\Big]_0^1 = \frac18.$$

**Step 5: multiply.**

$$P(X \ge 1.5,\ Y \le 1) = \frac13 \cdot \frac18 = \frac{1}{24}.$$

---

:: role=check kp=independence-continuous id=independence-continuous-lesson-check-2a
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = 2x$ for $0 \le x \le 1$ and $f_Y(y) = \tfrac13$ for $0 \le y \le 3$. Find $P(X \le 0.5,\ Y \ge 1)$. Give an exact fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** By independence, $P(X \le 0.5,\ Y \ge 1) = P(X \le 0.5)\,P(Y \ge 1)$, each from its own margin. $P(X \le 0.5) = \int_0^{0.5} 2x\,dx = 0.25$ and $P(Y \ge 1) = \int_1^3 \tfrac13\,dy = \tfrac23$.

**Step:** The product is $\tfrac14 \cdot \tfrac23 = \tfrac16$.

---

:: role=check kp=independence-continuous id=independence-continuous-lesson-check-2b
? $X$ and $Y$ are independent, with marginal pdfs $f_X(x) = \dfrac{x^2}{9}$ for $0 \le x \le 3$ and $f_Y(y) = \tfrac14$ for $0 \le y \le 4$. Find $P(X \ge 2,\ Y \le 1)$. Give an exact fraction.

**Answer:** \frac{19}{108}

**Solution:**
**Step:** Independence lets us multiply: $P(X \ge 2,\ Y \le 1) = P(X \ge 2)\,P(Y \le 1)$. For $X$: $\int_2^3 \tfrac{x^2}{9}\,dx = \tfrac{27 - 8}{27} = \tfrac{19}{27}$. For $Y$: $\int_0^1 \tfrac14\,dy = \tfrac14$.

**Step:** $\tfrac{19}{27} \cdot \tfrac14 = \tfrac{19}{108}$.

---

## Testing independence, and reading it from the formula
:: role=tutorial kp=independence-continuous

To test independence from a joint pdf, find $f_X$ and $f_Y$ by integrating out the other variable (the last topic), and compare their product with $f(x, y)$. A shortcut helps when the support is a **rectangle** (it may be infinite): if $f(x, y)$ can be written as $g(x)\,h(y)$, a function of $x$ alone times a function of $y$ alone, then $X$ and $Y$ are independent. The two functions need not be pdfs themselves.

Two things break the shortcut.

- A **non-rectangular** support (a triangle, a disc) makes the variables dependent, because the allowed values of $y$ then depend on $x$.
- A formula like $x + y$ cannot be split into a product, so such variables are dependent.

---

## Example: a verdict from the joint pdf
:: role=example kp=independence-continuous id=independence-continuous-sec3

The joint pdf of $X$ and $Y$ is $f(x, y) = 3x^2 e^{-y}$ for $0 \le x \le 1$ and $y \ge 0$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = 3x^2$ for $0 \le x \le 1$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

**Step 1: statement I.** Integrate out $y$ over its whole range:

$$f_X(x) = \int_0^\infty 3x^2 e^{-y}\,dy = 3x^2\Big[-e^{-y}\Big]_0^\infty = 3x^2 \cdot 1 = 3x^2,$$

so I is true.

**Step 2: the other margin.** $f_Y(y) = \displaystyle\int_0^1 3x^2 e^{-y}\,dx = e^{-y}\Big[x^3\Big]_0^1 = e^{-y}$ for $y \ge 0$.

**Step 3: statement II.** $f_X(x)\,f_Y(y) = 3x^2 \cdot e^{-y} = 3x^2 e^{-y} = f(x, y)$ on the support, so II is true.

**Step 4: statement III.** II is the test for independence, so III is true. We could also have seen it at once: the support $[0, 1] \times [0, \infty)$ is a rectangle and $f = g(x)\,h(y)$ with $g = 3x^2$ and $h = e^{-y}$.

**Step 5: answer.** I, II and III are all true.

---

:: role=check kp=independence-continuous id=independence-continuous-lesson-check-3a
? The joint pdf of $X$ and $Y$ is $f(x, y) = \dfrac{x + y}{8}$ for $0 \le x \le 2$ and $0 \le y \le 2$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = \dfrac{x + 1}{4}$ for $0 \le x \le 2$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. II only
3. I only
4. I and II only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I: $f_X(x) = \int_0^2 \tfrac{x + y}{8}\,dy = \tfrac18\big(2x + 2\big) = \tfrac{x + 1}{4}$, so I is true. By symmetry $f_Y(y) = \tfrac{y + 1}{4}$.

**Step:** Statement II: the product $\tfrac{(x + 1)(y + 1)}{16}$ has an $xy$ term, while $f(x, y) = \tfrac{x + y}{8}$ has none. At $x = y = 0$ the product is $\tfrac1{16}$ but $f = 0$, so II is false, and so is III. Only I is true (option 3). The sum $x + y$ cannot be written as a product $g(x)\,h(y)$.

---

:: role=check kp=independence-continuous id=independence-continuous-lesson-check-3b
? The joint pdf of $X$ and $Y$ is $f(x, y) = \dfrac{xy}{9}$ for $0 \le x \le 3$ and $0 \le y \le 2$, and $0$ elsewhere. Which statements are true?

I. $f_Y(y) = \dfrac{y}{2}$ for $0 \le y \le 2$.

II. $f(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. II only
3. I and II only
4. I, II and III
5. None of the statements

**Correct:** 4

**Solution:**
**Step:** Statement I: $f_Y(y) = \int_0^3 \tfrac{xy}{9}\,dx = \tfrac{y}{9}\cdot\tfrac92 = \tfrac{y}{2}$, so I is true. Similarly $f_X(x) = \int_0^2 \tfrac{xy}{9}\,dy = \tfrac{2x}{9}$.

**Step:** Statement II: $\tfrac{2x}{9}\cdot\tfrac{y}{2} = \tfrac{xy}{9} = f(x, y)$, so II is true, and then III is true. The support is a rectangle and $f = x \cdot \tfrac{y}{9}$ is a product, which confirms it (option 4).

---

# Lesson: recap
:: id=independence-continuous-recap minutes=3 title="Recap: independence of two continuous random variables"

## Independence with densities
:: role=tutorial kp=independence-continuous

$X$ and $Y$ are independent exactly when $f(x, y) = f_X(x)\,f_Y(y)$ for all $x, y$.

- **Build the joint pdf:** multiply the margins and state the rectangular support. This needs independence to be given.
- **Joint probabilities:** $P(X \in A,\ Y \in B) = P(X \in A)\,P(Y \in B)$, each factor found with its own single integral.
- **Test a joint pdf:** find $f_X$ and $f_Y$ by integrating out, then compare the product with $f$. On a rectangular support, $f = g(x)\,h(y)$ is enough. A non-rectangular support, or a sum like $x + y$, means dependent.

For example, independent margins $2x$ on $[0, 1]$ and $3y^2$ on $[0, 1]$ give $f(x, y) = 6xy^2$.

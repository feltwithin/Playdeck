---
topic: covariance
title: The covariance of two random variables
order: 342
kps:
  - key: covariance
    title: "Cov(X, Y) from the definition and from E(XY) − E(X)E(Y), for tables and pdfs, with its sign and its zero for independent variables"
    prerequisites: [lotus-two-variables/lotus-two-variables, variance-of-rv/variance-of-rv, continuous-variance/continuous-variance]
---

# Lesson: full
:: id=covariance-lesson minutes=22 title="The covariance of two random variables"

## Do two variables move together?
:: role=tutorial kp=covariance

A mean and a variance describe one random variable at a time. When we have two, $X$ and $Y$, we also want to know whether they **move together**: when $X$ is above its mean, is $Y$ usually above its mean too?

Measure each variable by its **deviation** from its mean, $X - E(X)$ and $Y - E(Y)$. A deviation is positive above the mean and negative below it. Multiply the two deviations and average the result. That average is the **covariance**:

$$\mathrm{Cov}(X, Y) = E\big[(X - E(X))(Y - E(Y))\big].$$

By the rule of the lazy statistician (the previous lesson), averaging a function of $(X, Y)$ means weighting it by the joint pmf. For a table this gives

$$\mathrm{Cov}(X, Y) = \sum_{(x, y)} \big(x - E(X)\big)\big(y - E(Y)\big)\, f(x, y).$$

The sign tells the story. If $X$ and $Y$ tend to be above their means together (or below together), the products are mostly positive and $\mathrm{Cov} > 0$: the variables are **positively correlated**. If one tends to be high when the other is low, the products are mostly negative and $\mathrm{Cov} < 0$: **negatively correlated**.

To use the formula we need both means first, and each mean comes from a marginal: row totals for $X$, column totals for $Y$.

---

## Example: setting up the covariance
:: role=example kp=covariance id=covariance-sec1

$X \in \{2, 5\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Write $\mathrm{Cov}(X, Y)$ as a sum, with the two means worked out.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=2 & 0.3 & 0.2 \\ x=5 & 0.1 & 0.4 \end{array}$$

**Step 1: recall the definition.** $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$ over all cells. The only unknowns are $E(X)$ and $E(Y)$.

**Step 2: marginals.** Row totals give the pmf of $X$: $f_X(2) = 0.3 + 0.2 = 0.5$ and $f_X(5) = 0.1 + 0.4 = 0.5$. Column totals give the pmf of $Y$: $f_Y(1) = 0.3 + 0.1 = 0.4$ and $f_Y(2) = 0.2 + 0.4 = 0.6$.

**Step 3: the means.**

$$E(X) = 2(0.5) + 5(0.5) = 3.5, \qquad E(Y) = 1(0.4) + 2(0.6) = 1.6.$$

**Step 4: write the sum.** Put the means into the formula:

$$\mathrm{Cov}(X, Y) = \sum_{(x, y)} (x - 3.5)(y - 1.6)\, f(x, y).$$

We stop here because the question asked only for the set-up. The next example finishes the arithmetic.

---

:: role=check kp=covariance id=covariance-lesson-check-1a
? $X \in \{1, 4\}$ and $Y \in \{0, 2\}$ have the joint pmf below. Fill in the means so that the sum is $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=2 \\ \hline x=1 & 0.2 & 0.3 \\ x=4 & 0.4 & 0.1 \end{array}$$

**Template:** $\mathrm{Cov}(X, Y) = \displaystyle\sum_{(x, y)} (x - \blank{2.5})(y - \blank{0.8})\, f(x, y)$

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$, so the blanks are $E(X)$ and $E(Y)$. The row totals are $0.5$ and $0.5$, so $E(X) = 1(0.5) + 4(0.5) = 2.5$.

**Step:** The column totals are $0.6$ and $0.4$, so $E(Y) = 0(0.6) + 2(0.4) = 0.8$.

---

:: role=check kp=covariance id=covariance-lesson-check-1b
? $X \in \{0, 1, 2\}$ and $Y \in \{3, 5\}$ have the joint pmf below. Fill in the means so that the sum is $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=3 & y=5 \\ \hline x=0 & 0.1 & 0.2 \\ x=1 & 0.3 & 0.1 \\ x=2 & 0.1 & 0.2 \end{array}$$

**Template:** $\mathrm{Cov}(X, Y) = \displaystyle\sum_{(x, y)} (x - \blank{1})(y - \blank{4})\, f(x, y)$

**Solution:**
**Step:** The blanks are the means. The row totals are $0.3$, $0.4$ and $0.3$, so $E(X) = 0(0.3) + 1(0.4) + 2(0.3) = 1$.

**Step:** The column totals are $0.5$ and $0.5$, so $E(Y) = 3(0.5) + 5(0.5) = 4$.

---

## Finishing the sum, and two facts to know
:: role=tutorial kp=covariance

Once the means are known, finish the sum cell by cell: for each cell compute $(x - E(X))$, $(y - E(Y))$ and $f(x, y)$, multiply the three, and add. A cell where both deviations have the same sign adds a positive amount, and a cell where they differ adds a negative one.

Two facts help with checking:

- **Variance is a special case.** Taking $Y = X$ gives $\mathrm{Cov}(X, X) = E[(X - E(X))^2] = \mathrm{Var}(X)$.
- **Independent variables have zero covariance.** If $X$ and $Y$ are independent, the joint pmf factors, and the deviations average out separately, so $\mathrm{Cov}(X, Y) = 0$. The reverse is false: $\mathrm{Cov}(X, Y) = 0$ does **not** imply independence. Covariance only detects a *linear* relationship, so two variables can be dependent and still have covariance $0$.

---

## Example: covariance from the definition
:: role=example kp=covariance id=covariance-sec2

$X \in \{1, 3\}$ and $Y \in \{0, 2\}$ have the joint pmf below. Find $\mathrm{Cov}(X, Y)$ from the definition.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=2 \\ \hline x=1 & 0.3 & 0.2 \\ x=3 & 0.1 & 0.4 \end{array}$$

**Step 1: recall the definition.** $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$. We need both means first.

**Step 2: the means.** The row totals are $0.5$ and $0.5$, so $E(X) = 1(0.5) + 3(0.5) = 2$. The column totals are $0.4$ and $0.6$, so $E(Y) = 0(0.4) + 2(0.6) = 1.2$.

**Step 3: one term per cell.** Each term is (deviation of $x$) times (deviation of $y$) times the cell probability:

$$\begin{array}{c|c} (x, y) & (x - 2)(y - 1.2)\,f(x, y) \\ \hline (1, 0) & (-1)(-1.2)(0.3) = 0.36 \\ (1, 2) & (-1)(0.8)(0.2) = -0.16 \\ (3, 0) & (1)(-1.2)(0.1) = -0.12 \\ (3, 2) & (1)(0.8)(0.4) = 0.32 \end{array}$$

**Step 4: add.** $\mathrm{Cov}(X, Y) = 0.36 - 0.16 - 0.12 + 0.32 = 0.40$.

**Step 5: interpret.** The covariance is positive. The two cells that carry the most probability, $(1, 0)$ and $(3, 2)$, are the ones where $x$ and $y$ are both low or both high, so large $X$ goes with large $Y$.

---

:: role=check kp=covariance id=covariance-lesson-check-2a
? $X \in \{1, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. It can be shown that $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. Find $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.2 & 0.2 \\ x=2 & 0.3 & 0.3 \end{array}$$

**Answer:** 0

**Solution:**
**Step:** The hint says the joint pmf is the product of the marginals, so $X$ and $Y$ are independent. Independent variables have $\mathrm{Cov}(X, Y) = 0$, with no sum needed.

**Step:** The hint is true here: the row totals are $0.4$ and $0.6$, the column totals are $0.5$ and $0.5$, and for example $0.4 \cdot 0.5 = 0.2$ matches the cell $(1, 1)$.

---

:: role=check kp=covariance id=covariance-lesson-check-2b
? $X \in \{0, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $\mathrm{Cov}(X, Y)$ from the definition.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.4 & 0.1 \\ x=2 & 0.2 & 0.3 \end{array}$$

**Answer:** 0.2

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$. The row totals are $0.5$ and $0.5$, so $E(X) = 1$. The column totals are $0.6$ and $0.4$, so $E(Y) = 1(0.6) + 2(0.4) = 1.4$.

**Step:** The four terms are $(-1)(-0.4)(0.4) = 0.16$, $(-1)(0.6)(0.1) = -0.06$, $(1)(-0.4)(0.2) = -0.08$ and $(1)(0.6)(0.3) = 0.18$. Their sum is $0.16 - 0.06 - 0.08 + 0.18 = 0.2$.

---

## A shortcut formula
:: role=tutorial kp=covariance

The definition needs a sum of products of deviations, which is slow. There is a quicker formula:

$$\mathrm{Cov}(X, Y) = E(XY) - E(X)\,E(Y).$$

Why it holds: expand the product inside the definition,

$$(X - \mu_X)(Y - \mu_Y) = XY - \mu_Y X - \mu_X Y + \mu_X\mu_Y,$$

where $\mu_X = E(X)$ and $\mu_Y = E(Y)$ are constants. Averaging term by term (the average of a sum is the sum of the averages, and constants come out) gives

$$E(XY) - \mu_Y\mu_X - \mu_X\mu_Y + \mu_X\mu_Y = E(XY) - \mu_X\mu_Y.$$

So the work is three averages: $E(X)$ and $E(Y)$ from the marginals, and $E(XY)$ from the rule of the lazy statistician, $E(XY) = \sum xy\,f(x, y)$.

---

## Example: the shortcut
:: role=example kp=covariance id=covariance-sec3

$X \in \{1, 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below, and $E(X) = 2.2$ and $E(Y) = 1.5$. Find $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.1 & 0.3 \\ x=3 & 0.4 & 0.2 \end{array}$$

**Step 1: recall the formula.** $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. The two means are given, so only $E(XY)$ is missing.

**Step 2: $E(XY)$ by the rule of the lazy statistician.** Multiply $xy$ by the cell probability and add:

$$E(XY) = (1)(1)(0.1) + (1)(2)(0.3) + (3)(1)(0.4) + (3)(2)(0.2) = 0.1 + 0.6 + 1.2 + 1.2 = 3.1.$$

**Step 3: subtract the product of the means.** $E(X)E(Y) = 2.2 \times 1.5 = 3.3$, so

$$\mathrm{Cov}(X, Y) = 3.1 - 3.3 = -0.2.$$

**Step 4: interpret.** The covariance is negative: when $X$ is the larger value $3$, $Y$ is slightly more likely to be the smaller value $1$.

---

:: role=check kp=covariance id=covariance-lesson-check-3a
? Two random variables have $E(X) = 6$, $E(Y) = 3$ and $E(XY) = 19.5$. Find $\mathrm{Cov}(X, Y)$.

**Answer:** 1.5

**Solution:**
**Step:** The shortcut is $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Here $E(X)E(Y) = 6 \cdot 3 = 18$.

**Step:** So $\mathrm{Cov}(X, Y) = 19.5 - 18 = 1.5$.

---

:: role=check kp=covariance id=covariance-lesson-check-3b
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below, with $E(X) = 0.5$ and $E(Y) = 1.9$. Find $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.1 & 0.2 & 0.2 \\ x=1 & 0.3 & 0.1 & 0.1 \end{array}$$

**Answer:** -0.15

**Solution:**
**Step:** The shortcut is $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. In the row $x = 0$ the product $xy$ is $0$, so only the row $x = 1$ contributes to $E(XY)$.

**Step:** $E(XY) = (1)(1)(0.3) + (1)(2)(0.1) + (1)(3)(0.1) = 0.3 + 0.2 + 0.3 = 0.8$. Then $E(X)E(Y) = 0.5 \times 1.9 = 0.95$, so $\mathrm{Cov}(X, Y) = 0.8 - 0.95 = -0.15$.

---

## Covariance for continuous variables
:: role=tutorial kp=covariance

For continuous variables the sums become integrals, and the definition and the shortcut keep exactly the same form:

$$\mathrm{Cov}(X, Y) = \iint (x - \mu_X)(y - \mu_Y)\, f(x, y)\,dx\,dy = E(XY) - E(X)E(Y),$$

with $E(XY) = \iint xy\,f(x, y)\,dx\,dy$. In practice we use the shortcut, with three integrals.

For example, take $f(x, y) = \tfrac32(x^2 + y^2)$ on the unit square $0 \le x, y \le 1$. The pdf is symmetric in $x$ and $y$, so $E(X) = E(Y)$, and

$$E(X) = \int_0^1\!\!\int_0^1 x \cdot \tfrac32(x^2 + y^2)\,dy\,dx = \tfrac32\int_0^1 \Big(x^3 + \tfrac{x}{3}\Big)dx = \tfrac32\Big(\tfrac14 + \tfrac16\Big) = \tfrac58.$$

$$E(XY) = \tfrac32\int_0^1\!\!\int_0^1 \big(x^3 y + x y^3\big)\,dy\,dx = \tfrac32\Big(\tfrac14\cdot\tfrac12 + \tfrac12\cdot\tfrac14\Big) = \tfrac38.$$

Then $\mathrm{Cov}(X, Y) = \tfrac38 - \tfrac58\cdot\tfrac58 = \tfrac{24 - 25}{64} = -\tfrac1{64}$.

There is a shortcut for the shortcut. If the pdf **factors** as $f(x, y) = g(x)\,h(y)$ on a **rectangle** (a product of an $x$-part and a $y$-part, with limits that are plain numbers), then $X$ and $Y$ are independent and $\mathrm{Cov}(X, Y) = 0$, with no integral at all.

---

## Example: spotting zero covariance in a pdf
:: role=example kp=covariance id=covariance-sec4

$X$ and $Y$ have joint pdf $f(x, y) = 2x\,e^{-y}$ for $0 \le x \le 1$ and $y \ge 0$, and $0$ elsewhere. Find $\mathrm{Cov}(X, Y)$.

**Step 1: look at the support.** The support is $0 \le x \le 1$ and $y \ge 0$. Each variable has its own fixed range, so the support is a rectangle (unbounded in $y$).

**Step 2: look at the formula.** $f(x, y) = g(x)\,h(y)$ with $g(x) = 2x$ and $h(y) = e^{-y}$. The $x$-part has no $y$ in it and the $y$-part has no $x$ in it.

**Step 3: conclude.** A pdf that factors on a rectangle means $X$ and $Y$ are independent, so $\mathrm{Cov}(X, Y) = 0$.

**Step 4: check.** Independence gives $E(XY) = E(X)E(Y)$, which is exactly what makes $E(XY) - E(X)E(Y)$ vanish. (If the support were a triangle, such as $0 \le y \le x$, the pdf could not factor in this way, because the range of $y$ would depend on $x$.)

---

:: role=check kp=covariance id=covariance-lesson-check-4a
? $X$ and $Y$ have joint pdf $f(x, y) = 6xy^2$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $\mathrm{Cov}(X, Y)$.

**Answer:** 0

**Solution:**
**Step:** The support is the unit square, a rectangle, and the formula factors as $f(x, y) = (6x)(y^2)$. So $X$ and $Y$ are independent and $\mathrm{Cov}(X, Y) = 0$.

**Step:** As a check, the formula has no term that mixes $x$ and $y$ (such as $x + y$), which is what would have prevented the factoring.

---

:: role=check kp=covariance id=covariance-lesson-check-4b
? $X$ and $Y$ have joint pdf $f(x, y) = x + y$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere, with $E(X) = E(Y) = \tfrac{7}{12}$. Find $\mathrm{Cov}(X, Y)$. Give an exact fraction.

**Answer:** -\frac{1}{144}

**Solution:**
**Step:** The pdf is a sum, not a product, so it does not factor and we use $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. The means are given, so we need $E(XY)$.

**Step:** $E(XY) = \displaystyle\int_0^1\!\!\int_0^1 xy(x + y)\,dy\,dx = \int_0^1\!\!\int_0^1 (x^2 y + x y^2)\,dy\,dx = \tfrac13\cdot\tfrac12 + \tfrac12\cdot\tfrac13 = \tfrac13$.

**Step:** $\mathrm{Cov}(X, Y) = \tfrac13 - \tfrac{7}{12}\cdot\tfrac{7}{12} = \tfrac{48}{144} - \tfrac{49}{144} = -\tfrac1{144}$.

---

# Lesson: recap
:: id=covariance-recap minutes=3 title="Recap: covariance"

## Covariance
:: role=tutorial kp=covariance

$\mathrm{Cov}(X, Y) = E[(X - E(X))(Y - E(Y))]$ is the average product of the two deviations. Positive means the variables tend to be high together, negative means one is high when the other is low.

- **Definition:** $\sum (x - \mu_X)(y - \mu_Y)\,f(x, y)$: find both means from the marginals first.
- **Shortcut:** $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$, with $E(XY) = \sum xy\,f(x, y)$ or $\iint xy\,f\,dx\,dy$.
- **Independent** variables have $\mathrm{Cov} = 0$ (a pdf that factors on a rectangle shows this). The reverse is false: $\mathrm{Cov} = 0$ does not prove independence.
- $\mathrm{Cov}(X, X) = \mathrm{Var}(X)$.

For example, $E(X) = 3$, $E(Y) = 4$ and $E(XY) = 11$ give $\mathrm{Cov}(X, Y) = 11 - 12 = -1$.

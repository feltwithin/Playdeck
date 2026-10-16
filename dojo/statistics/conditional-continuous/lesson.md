---
topic: conditional-continuous
title: Conditional distributions of two continuous random variables
order: 337
kps:
  - key: conditional-continuous
    title: "Conditional pdf of continuous random variables: f_{Y|X}(y|x) = f(x, y) / f_X(x), rebuilding the joint pdf, and P(Y ∈ A | X = x) as an integral of the conditional pdf"
    prerequisites: [conditional-discrete/conditional-discrete, independence-continuous/independence-continuous]
---

# Lesson: full
:: id=conditional-continuous-lesson minutes=20 title="Conditional distributions of two continuous random variables"

## The same rule, with densities
:: role=tutorial kp=conditional-continuous

For discrete variables the conditional pmf is a cell divided by a row or column total. Continuous variables work the same way, with densities in place of probabilities. Given $X = x$, the **conditional pdf** of $Y$ is

$$f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}, \qquad f_X(x) \ne 0,$$

where $f(x, y)$ is the joint pdf and $f_X(x)$ is the marginal pdf of $X$. Likewise, given $Y = y$,

$$f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}, \qquad f_Y(y) \ne 0.$$

Three things to keep in mind.

- **It is a real pdf.** For a fixed $x$, the function $y \mapsto f_{Y \mid X}(y \mid x)$ is the slice of the joint pdf at $x$, rescaled so that it integrates to $1$.
- **The order matters.** $f_{Y \mid X}$ divides by $f_X$ and $f_{X \mid Y}$ divides by $f_Y$, so in general $f_{X \mid Y}(x \mid y) \ne f_{Y \mid X}(y \mid x)$.
- **Rearranged, it builds the joint pdf.** Multiplying both sides by $f_X(x)$ gives $f(x, y) = f_{Y \mid X}(y \mid x)\,f_X(x)$.

If $X$ and $Y$ are independent, then $f_{Y \mid X}(y \mid x) = f_Y(y)$ and $f_{X \mid Y}(x \mid y) = f_X(x)$: knowing one variable tells us nothing about the other.

---

## Example: from a conditional pdf back to the joint pdf
:: role=example kp=conditional-continuous id=conditional-continuous-sec1

$X$ and $Y$ have marginal pdf $f_X(x) = 3x^2$ for $0 < x < 1$, and conditional pdf

$$f_{Y \mid X}(y \mid x) = \frac{2y}{x^2}, \qquad 0 < y < x.$$

Find the joint pdf $f(x, y)$.

**Step 1: choose the rule.** The definition $f_{Y \mid X}(y \mid x) = \dfrac{f(x, y)}{f_X(x)}$ has the joint pdf in the numerator. Multiplying both sides by $f_X(x)$ isolates it:

$$f(x, y) = f_{Y \mid X}(y \mid x)\; f_X(x).$$

**Step 2: substitute.** Both factors are given, so

$$f(x, y) = \frac{2y}{x^2} \cdot 3x^2.$$

**Step 3: simplify.** The factor $x^2$ cancels, leaving $f(x, y) = 6y$.

**Step 4: state the support.** The product is non-zero only where both factors are, which is $0 < x < 1$ and $0 < y < x$. So $f(x, y) = 6y$ on that triangle, and $0$ elsewhere.

**Step 5: check.** A joint pdf must integrate to $1$:

$$\int_0^1\!\!\int_0^x 6y\,dy\,dx = \int_0^1 3x^2\,dx = 1.$$

---

:: role=check kp=conditional-continuous id=conditional-continuous-lesson-check-1a
? $X$ has marginal pdf $f_X(x) = 4x^3$ for $0 < x < 1$. Given $X = x$, $Y$ has conditional pdf $f_{Y \mid X}(y \mid x) = \dfrac1x$ for $0 < y < x$. Find $f(x, y)$ for $0 < y < x < 1$.

**Answer:** 4x^2

**Solution:**
**Step:** The joint pdf is the conditional pdf times the marginal: $f(x, y) = f_{Y \mid X}(y \mid x)\,f_X(x)$.

**Step:** Substituting gives $f(x, y) = \dfrac1x \cdot 4x^3 = 4x^2$ on $0 < y < x < 1$. Check: $\displaystyle\int_0^1\!\!\int_0^x 4x^2\,dy\,dx = \int_0^1 4x^3\,dx = 1$.

---

:: role=check kp=conditional-continuous id=conditional-continuous-lesson-check-1b
? $Y$ has marginal pdf $f_Y(y) = 5y^4$ for $0 < y < 1$. Given $Y = y$, $X$ has conditional pdf $f_{X \mid Y}(x \mid y) = \dfrac1y$ for $0 < x < y$. Find $f(x, y)$ for $0 < x < y < 1$.

**Answer:** 5y^3

**Solution:**
**Step:** Now the condition is on $Y$, so the rule is $f(x, y) = f_{X \mid Y}(x \mid y)\,f_Y(y)$.

**Step:** Substituting gives $f(x, y) = \dfrac1y \cdot 5y^4 = 5y^3$ on $0 < x < y < 1$. Check: $\displaystyle\int_0^1\!\!\int_0^y 5y^3\,dx\,dy = \int_0^1 5y^4\,dy = 1$.

---

## Finding a conditional pdf from the joint pdf
:: role=tutorial kp=conditional-continuous

Usually only the joint pdf is given, and the conditional pdf has to be built in two moves.

1. **Find the marginal.** To condition on $X = x$ we need $f_X(x) = \int f(x, y)\,dy$, integrating $y$ over the values the support allows for that $x$.
2. **Divide.** $f_{Y \mid X}(y \mid x) = f(x, y) \big/ f_X(x)$.

State the range of $y$ with the answer. On a triangle the range depends on $x$, and it is the same range the marginal integral used.

---

## Example: a conditional pdf from a joint pdf
:: role=example kp=conditional-continuous id=conditional-continuous-sec2

$X$ and $Y$ have joint pdf $f(x, y) = \tfrac23(x + 2y)$ for $0 < x < 1$ and $0 < y < 1$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$.

**Step 1: write the rule.** We need

$$f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)},$$

and $f_X$ is not given, so we compute it first.

**Step 2: the marginal.** Integrate out $y$ over $0 < y < 1$, treating $x$ as a constant:

$$f_X(x) = \int_0^1 \tfrac23(x + 2y)\,dy = \tfrac23\Big[xy + y^2\Big]_{y=0}^{y=1} = \tfrac23(x + 1).$$

**Step 3: divide.**

$$f_{Y \mid X}(y \mid x) = \frac{\tfrac23(x + 2y)}{\tfrac23(x + 1)} = \frac{x + 2y}{x + 1}.$$

The factor $\tfrac23$ cancels, as any constant in the joint pdf will.

**Step 4: state the range.** The result holds for $0 < y < 1$ (and for every $0 < x < 1$), and is $0$ elsewhere.

**Step 5: check.** For a fixed $x$ the conditional pdf must integrate to $1$ over $y$:

$$\int_0^1 \frac{x + 2y}{x + 1}\,dy = \frac{x + 1}{x + 1} = 1.$$

---

:: role=check kp=conditional-continuous id=conditional-continuous-lesson-check-2a
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac{2}{15}(x + 2y)$ for $0 < x < 3$ and $0 < y < 1$, and $0$ elsewhere. Find $f_{X \mid Y}(x \mid y)$ for $0 < x < 3$.

**Answer:** \frac{2(x+2y)}{9+12y}

**Solution:**
**Step:** The condition is on $Y$, so $f_{X \mid Y}(x \mid y) = f(x, y)/f_Y(y)$, and we first need $f_Y(y) = \int f(x, y)\,dx$ over $0 < x < 3$.

**Step:** $\displaystyle f_Y(y) = \tfrac{2}{15}\Big[\tfrac{x^2}{2} + 2xy\Big]_{0}^{3} = \tfrac{2}{15}\Big(\tfrac92 + 6y\Big) = \tfrac{3 + 4y}{5}$.

**Step:** Dividing, $f_{X \mid Y}(x \mid y) = \dfrac{\tfrac{2}{15}(x + 2y)}{\tfrac{2}{15}\big(\tfrac92 + 6y\big)} = \dfrac{2(x + 2y)}{9 + 12y}$. Check: $\displaystyle\int_0^3 (x + 2y)\,dx = \tfrac92 + 6y$, so it integrates to $1$.

---

:: role=check kp=conditional-continuous id=conditional-continuous-lesson-check-2b
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14(2x + y)$ for $0 < x < 1$ and $0 < y < 2$, and $0$ elsewhere. Find $f_{Y \mid X}(y \mid x)$ for $0 < y < 2$.

**Answer:** \frac{2x+y}{2(2x+1)}

**Solution:**
**Step:** The condition is on $X$, so $f_{Y \mid X}(y \mid x) = f(x, y)/f_X(x)$, and $f_X(x) = \int f(x, y)\,dy$ over $0 < y < 2$.

**Step:** $\displaystyle f_X(x) = \tfrac14\Big[2xy + \tfrac{y^2}{2}\Big]_0^2 = \tfrac14(4x + 2) = \tfrac{2x + 1}{2}$.

**Step:** Dividing, $f_{Y \mid X}(y \mid x) = \dfrac{\tfrac14(2x + y)}{\tfrac12(2x + 1)} = \dfrac{2x + y}{2(2x + 1)}$. Check: $\displaystyle\int_0^2 (2x + y)\,dy = 4x + 2 = 2(2x + 1)$, so it integrates to $1$.

---

## Probabilities from a conditional pdf
:: role=tutorial kp=conditional-continuous

A conditional pdf is used like any other pdf. To find the chance that $Y$ lands in a set $A$ once we know $X = x$, integrate the conditional pdf over $A$:

$$P(Y \in A \mid X = x) = \int_A f_{Y \mid X}(y \mid x)\,dy.$$

The order of work is:

1. find $f_X(x)$ and then $f_{Y \mid X}(y \mid x)$, unless the conditional pdf is already given;
2. put the given value of $x$ into $f_{Y \mid X}$ **before** integrating, so the integrand is a function of $y$ alone;
3. integrate over $A$, keeping only the part of $A$ that lies inside the conditional support for that $x$.

---

## Example: a conditional probability
:: role=example kp=conditional-continuous id=conditional-continuous-sec3

$X$ and $Y$ have joint pdf $f(x, y) = 60x^2y$ for $x > 0$, $y > 0$ and $x + y < 1$, and $0$ elsewhere. Find $P\big(Y < 0.3 \mid X = 0.5\big)$.

**Step 1: the marginal.** For a given $x$ the support lets $y$ run from $0$ to $1 - x$, so

$$f_X(x) = \int_0^{1-x} 60x^2y\,dy = 30x^2(1 - x)^2, \qquad 0 < x < 1.$$

**Step 2: the conditional pdf.** Dividing the joint pdf by the marginal,

$$f_{Y \mid X}(y \mid x) = \frac{60x^2y}{30x^2(1 - x)^2} = \frac{2y}{(1 - x)^2}, \qquad 0 < y < 1 - x.$$

**Step 3: put in $x = 0.5$.** Then $1 - x = 0.5$ and $f_{Y \mid X}(y \mid 0.5) = \dfrac{2y}{0.25} = 8y$ for $0 < y < 0.5$.

**Step 4: integrate over the event.** The event $Y < 0.3$ lies inside the support $0 < y < 0.5$, so

$$P(Y < 0.3 \mid X = 0.5) = \int_0^{0.3} 8y\,dy = \big[4y^2\big]_0^{0.3} = 0.36.$$

**Step 5: check.** The same conditional pdf over the whole support gives $\int_0^{0.5} 8y\,dy = 1$, so it is a valid pdf, and $0.36$ lies between $0$ and $1$.

---

:: role=check kp=conditional-continuous id=conditional-continuous-lesson-check-3a
? Given $X = x$, $Y$ has conditional pdf $f_{Y \mid X}(y \mid x) = \dfrac{5y^4}{x^5}$ for $0 < y < x$. Find $P\big(Y < \tfrac12 \mid X = 1\big)$. Give an exact fraction.

**Answer:** \frac{1}{32}

**Solution:**
**Step:** The conditional pdf is given, so put in $x = 1$: $f_{Y \mid X}(y \mid 1) = 5y^4$ for $0 < y < 1$, and integrate over the event.

**Step:** $\displaystyle P\big(Y < \tfrac12 \mid X = 1\big) = \int_0^{1/2} 5y^4\,dy = \big[y^5\big]_0^{1/2} = \tfrac{1}{32}$.

---

:: role=check kp=conditional-continuous id=conditional-continuous-lesson-check-3b
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14(2x + y)$ for $0 < x < 1$ and $0 < y < 2$, and $0$ elsewhere. Find $P(Y > 1 \mid X = 1)$. Give an exact fraction.

**Answer:** \frac{7}{12}

**Solution:**
**Step:** From the previous check we know $f_{Y \mid X}(y \mid x) = \dfrac{2x + y}{2(2x + 1)}$. At $x = 1$ this is $\dfrac{2 + y}{6}$ for $0 < y < 2$.

**Step:** The event $Y > 1$ means $1 < y < 2$, so $\displaystyle P(Y > 1 \mid X = 1) = \int_1^2 \frac{2 + y}{6}\,dy = \frac16\Big[2y + \frac{y^2}{2}\Big]_1^2 = \frac16\Big(6 - \frac52\Big) = \frac{7}{12}$.

---

# Lesson: recap
:: id=conditional-continuous-recap minutes=3 title="Recap: conditional distributions of continuous random variables"

## Conditional pdfs
:: role=tutorial kp=conditional-continuous

The conditional pdf is the joint pdf divided by the marginal of the variable we are given:

$$f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}, \qquad f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}.$$

- **Joint pdf from a conditional pdf:** $f(x, y) = f_{Y \mid X}(y \mid x)\,f_X(x)$.
- **Conditional pdf from a joint pdf:** integrate out the other variable to get the marginal, then divide, and state the range of $y$.
- **Probability:** $P(Y \in A \mid X = x) = \int_A f_{Y \mid X}(y \mid x)\,dy$, with $x$ put in first and $A$ cut down to the conditional support.
- $f_{X \mid Y} \ne f_{Y \mid X}$ in general. Independence makes the conditional pdf equal the marginal.

For example, $f(x, y) = 2$ on $0 < y < x < 1$ has $f_X(x) = 2x$, so $f_{Y \mid X}(y \mid x) = \dfrac{1}{2x} \cdot 2 = \dfrac1x$ on $0 < y < x$.

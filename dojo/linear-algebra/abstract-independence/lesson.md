---
topic: abstract-independence
title: Linear independence in abstract vector spaces
order: 690
kps:
  - key: abstract-independence
    title: "Deciding whether polynomials or matrices are linearly independent, finding the coefficients of a dependence, and reasoning about independence from given information"
    prerequisites: [linear-independence/linear-independence, abstract-vector-spaces/vector-space-axioms]
---

# Lesson: full
:: id=abstract-independence-lesson minutes=26 title="Linear independence in abstract vector spaces"

## The same definition, new kinds of vectors
:: role=tutorial kp=abstract-independence

In $\mathbb{R}^n$ a set of vectors is linearly independent when no vector is a combination of the others. The definition does not mention columns of numbers at all, so it works in **any** vector space $V$:

*The vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ are **linearly dependent** if there are real numbers $x_1, \dots, x_n$, not all zero, with*

$$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \cdots + x_n\mathbf{v}_n = \mathbf{0}.$$

*If the only solution is $x_1 = \cdots = x_n = 0$, they are **linearly independent**.*

The only new thing is what $\mathbf{0}$ means. In the space $\mathbb{R}[t]$ of polynomials it is the **zero polynomial**, and in the space of $2 \times 2$ matrices it is the **zero matrix**. A polynomial is the zero polynomial when it is $0$ for every $t$, which happens exactly when **every coefficient is $0$**. A matrix is the zero matrix when every entry is $0$.

So the plan never changes. Write $x_1\mathbf{v}_1 + \cdots + x_n\mathbf{v}_n = \mathbf{0}$, collect the left side (by powers of $t$ for polynomials, entry by entry for matrices), and set every coefficient or entry equal to $0$. That gives a linear system in $x_1, \dots, x_n$, and we solve it as usual.

As a first example, take $\{1, t, t^2\}$ in $\mathbb{R}[t]$. The equation $x_1 + x_2t + x_3t^2 = 0$ forces $x_1 = x_2 = x_3 = 0$, so the set is independent. For $\{t^2 + 1,\ -2t^2 - 2\}$ the equation gives $(x_1 - 2x_2)(t^2 + 1) = 0$, so $x_1 = 2x_2$ is enough. A nonzero solution exists, such as $(2, 1)$, and the set is dependent.

---

## Example: polynomials
:: role=example kp=abstract-independence id=abstract-independence-sec1

The polynomials $p_1(t) = 1 + 2t$, $p_2(t) = 3 + t$ and $p_3(t) = 4 + t$ are linearly dependent. Find $\dfrac{x_2}{x_1}$ for a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Step 1: the definition.** The set is dependent exactly when $x_1p_1 + x_2p_2 + x_3p_3 = 0$ has a nonzero solution. Here $0$ is the zero polynomial, so the left side must have every coefficient equal to $0$.

**Step 2: substitute and collect.** Replace each $p_i$ and group by powers of $t$:

$$x_1(1 + 2t) + x_2(3 + t) + x_3(4 + t) = (x_1 + 3x_2 + 4x_3) + (2x_1 + x_2 + x_3)\,t.$$

**Step 3: every coefficient is zero.** This polynomial is zero for all $t$ only if

$$x_1 + 3x_2 + 4x_3 = 0, \qquad 2x_1 + x_2 + x_3 = 0.$$

**Step 4: solve.** Two equations and three unknowns leave a free variable. From the second equation $x_2 = -2x_1 - x_3$. Put this into the first: $x_1 - 6x_1 - 3x_3 + 4x_3 = 0$, so $x_3 = 5x_1$. Then $x_2 = -2x_1 - 5x_1 = -7x_1$.

**Step 5: the ratio.** Every solution is a multiple of $(1, -7, 5)$, so $\dfrac{x_2}{x_1} = -7$ for any nonzero solution.

**Step 6: check.** $1 \cdot (1 + 2t) - 7(3 + t) + 5(4 + t) = (1 - 21 + 20) + (2 - 7 + 5)t = 0$. The relation works.

---

:: role=check kp=abstract-independence id=abstract-independence-check-1a
? The polynomials $p_1 = 1 + t$, $p_2 = 2 - t$ and $p_3 = 1 - t$ are linearly dependent. Find $\dfrac{x_3}{x_1}$ for a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Answer:** 3

**Solution:**
**Step:** Collect by powers of $t$: $x_1(1 + t) + x_2(2 - t) + x_3(1 - t) = (x_1 + 2x_2 + x_3) + (x_1 - x_2 - x_3)\,t$. Both coefficients must be $0$, so $x_1 + 2x_2 + x_3 = 0$ and $x_1 - x_2 - x_3 = 0$. Adding the two equations gives $2x_1 + x_2 = 0$, so $x_2 = -2x_1$, and then $x_3 = x_1 - x_2 = 3x_1$. Every solution is a multiple of $(1, -2, 3)$, so $\dfrac{x_3}{x_1} = 3$. Check: $(1 + t) - 2(2 - t) + 3(1 - t) = 0$.

---

:: role=check kp=abstract-independence id=abstract-independence-check-1b
? The polynomials $p_1 = t + t^2$, $p_2 = 2 - t^2$ and $p_3 = 2 + 2t + t^2$ are linearly dependent. Find $\dfrac{x_2}{x_1}$ for a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Collect by powers of $t$: the constant terms give $2x_2 + 2x_3$, the $t$ terms give $x_1 + 2x_3$, and the $t^2$ terms give $x_1 - x_2 + x_3$. Each must be $0$, so $x_2 = -x_3$ and $x_1 = -2x_3$. Taking $x_3 = -1$ gives the solution $(2, 1, -1)$, and every solution is a multiple of it. So $\dfrac{x_2}{x_1} = \dfrac{1}{2}$. Check the third equation: $x_1 - x_2 + x_3 = 2 - 1 - 1 = 0$.

---

## Example: matrices
:: role=example kp=abstract-independence id=abstract-independence-sec2

The matrices $A = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$, $B = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$ and $C = \begin{bmatrix} 5 & 2 \\ 2 & 5 \end{bmatrix}$ are linearly dependent. Find $\dfrac{x_2}{x_1}$ for a nonzero solution of $x_1A + x_2B + x_3C = O$, where $O$ is the $2 \times 2$ zero matrix.

**Step 1: the definition.** The zero vector here is the zero matrix, so $x_1A + x_2B + x_3C$ must have **every entry** equal to $0$.

**Step 2: combine entry by entry.** Scalar multiples and sums of matrices act entry by entry:

$$x_1A + x_2B + x_3C = \begin{bmatrix} x_1 + 2x_2 + 5x_3 & 2x_1 + 2x_3 \\ x_2 + 2x_3 & -x_1 + 3x_2 + 5x_3 \end{bmatrix}.$$

**Step 3: four equations.** Setting each entry to $0$ gives a system with four equations and three unknowns:

$$x_1 + 2x_2 + 5x_3 = 0, \quad 2x_1 + 2x_3 = 0, \quad x_2 + 2x_3 = 0, \quad -x_1 + 3x_2 + 5x_3 = 0.$$

**Step 4: solve.** The second equation gives $x_3 = -x_1$. The third gives $x_2 = -2x_3 = 2x_1$. Then the first equation reads $x_1 + 4x_1 - 5x_1 = 0$, which is true, and the fourth reads $-x_1 + 6x_1 - 5x_1 = 0$, also true. So the solutions are the multiples of $(1, 2, -1)$.

**Step 5: the ratio.** $\dfrac{x_2}{x_1} = 2$. In fact $A + 2B - C = O$, so $C = A + 2B$ is a combination of the other two, which is what dependence means.

---

:: role=check kp=abstract-independence id=abstract-independence-check-2a
? The matrices $A = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} -6 & 3 \\ -9 & 0 \end{bmatrix}$ are linearly dependent. Find $\dfrac{x_1}{x_2}$ for a nonzero solution of $x_1A + x_2B = O$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** The entries of $x_1A + x_2B$ are $4x_1 - 6x_2$, $-2x_1 + 3x_2$, $6x_1 - 9x_2$ and $0$. Setting them to $0$ gives the single condition $2x_1 = 3x_2$ (the other equations are multiples of it). So $\dfrac{x_1}{x_2} = \dfrac{3}{2}$. Check: $3A + 2B = \begin{bmatrix} 12 - 12 & -6 + 6 \\ 18 - 18 & 0 \end{bmatrix} = O$.

---

:: role=check kp=abstract-independence id=abstract-independence-check-2b
? Let $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 3 & 0 \end{bmatrix}$. Which statement is correct?

1. $\{A, B\}$ is linearly dependent, because $A$ and $B$ both have a zero entry.
2. $\{A, B\}$ is linearly independent, because $x_1A + x_2B = O$ forces $x_1 = x_2 = 0$.
3. $\{A, B\}$ is linearly dependent, because $2A = B$.
4. $\{A, B\}$ is linearly independent, because $A$ and $B$ have different traces.
5. $\{A, B\}$ is linearly dependent, because $A + B$ has no zero entries.

**Correct:** 2

**Solution:**
**Step:** We have $x_1A + x_2B = \begin{bmatrix} x_1 & x_2 \\ 3x_2 & 2x_1 \end{bmatrix}$. Setting the entries to $0$ gives $x_1 = 0$ and $x_2 = 0$ straight away, so the zero solution is the only one and the set is independent (option 2). Option 3 is false, since $2A$ has entries $2$ and $4$ on the diagonal while $B$ has zeros there. The other options give reasons that have nothing to do with the definition.

---

## Dependence means one vector depends on the others
:: role=tutorial kp=abstract-independence

There is another way to see dependence. *A set is linearly dependent exactly when one of its vectors is a combination of the others.* If $x_1\mathbf{v}_1 + \cdots + x_n\mathbf{v}_n = \mathbf{0}$ and $x_1 \neq 0$, then dividing by $x_1$ gives

$$\mathbf{v}_1 = -\frac{x_2}{x_1}\mathbf{v}_2 - \cdots - \frac{x_n}{x_1}\mathbf{v}_n.$$

Three consequences help when we only know **something** about a set rather than the vectors themselves:

- Any set that contains $\mathbf{0}$ is dependent, because $1 \cdot \mathbf{0} + 0 \cdot \mathbf{v}_2 + \cdots = \mathbf{0}$ has a nonzero coefficient.
- Any part of an independent set is independent. If a smaller set had a nonzero relation, adding zero coefficients for the rest would give a relation for the whole set.
- If $\mathbf{w}$ is a combination of independent vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$, then $\{\mathbf{v}_1, \dots, \mathbf{v}_n, \mathbf{w}\}$ is dependent.

To test a new set built from an independent one, write a general relation among the new vectors, rewrite it in terms of the **original** vectors, and use the fact that the original coefficients must be $0$.

---

## Example: independence from given information
:: role=example kp=abstract-independence id=abstract-independence-sec3

The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ of a vector space $V$ are linearly independent. Which statements are true?

I. $\{\mathbf{v}_1,\ \mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_3\}$ is linearly independent.

II. $\{\mathbf{v}_1,\ \mathbf{v}_2,\ 2\mathbf{v}_1 - \mathbf{v}_2\}$ is linearly independent.

III. $\{\mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent.

**Step 1: the tools.** We know $a\mathbf{v}_1 + b\mathbf{v}_2 + c\mathbf{v}_3 = \mathbf{0}$ only when $a = b = c = 0$. For each set we write a general relation, rewrite it in $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$, and see which coefficients are forced to be $0$.

**Step 2: statement I.** Suppose $x_1\mathbf{v}_1 + x_2(\mathbf{v}_1 + \mathbf{v}_2) + x_3\mathbf{v}_3 = \mathbf{0}$. Regrouping gives $(x_1 + x_2)\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$. By independence of the $\mathbf{v}_i$, $x_1 + x_2 = 0$, $x_2 = 0$ and $x_3 = 0$, so $x_1 = 0$ too. Only the zero solution exists, so I is true.

**Step 3: statement II.** The third vector $2\mathbf{v}_1 - \mathbf{v}_2$ is a combination of the first two, so $2\mathbf{v}_1 + (-1)\mathbf{v}_2 + (-1)(2\mathbf{v}_1 - \mathbf{v}_2) = \mathbf{0}$ is a nonzero relation. The set is dependent, so II is false.

**Step 4: statement III.** It is a part of the independent set $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$, so it is independent. III is true.

**Step 5: answer.** The true statements are I and III, so the answer is "I and III only".

---

:: role=check kp=abstract-independence id=abstract-independence-check-3a
? The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ of a vector space $V$ are linearly independent. Which statements are true?

I. $\{\mathbf{v}_1,\ \mathbf{0},\ \mathbf{v}_3\}$ is linearly independent.

II. $\{\mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_2,\ \mathbf{v}_3\}$ is linearly independent.

III. $\{\mathbf{v}_1,\ \mathbf{v}_2,\ \mathbf{v}_3,\ \mathbf{v}_1 + \mathbf{v}_3\}$ is linearly independent.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Statement I is false: any set that contains $\mathbf{0}$ is dependent, since $1 \cdot \mathbf{0} + 0\mathbf{v}_1 + 0\mathbf{v}_3 = \mathbf{0}$. Statement II is true: $x_1(\mathbf{v}_1 + \mathbf{v}_2) + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = x_1\mathbf{v}_1 + (x_1 + x_2)\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ forces $x_1 = 0$, then $x_2 = 0$, then $x_3 = 0$. Statement III is false because $\mathbf{v}_1 + \mathbf{v}_3$ is a combination of the other three vectors. So only II is true (option 2).

---

:: role=check kp=abstract-independence id=abstract-independence-check-3b
? The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ of a vector space $V$ are linearly independent. Which statements are true?

I. $\{\mathbf{v}_1,\ \mathbf{v}_1 + \mathbf{v}_2\}$ is linearly independent.

II. $\{\mathbf{v}_1 - \mathbf{v}_2,\ \mathbf{v}_2 - \mathbf{v}_3,\ \mathbf{v}_3 - \mathbf{v}_1\}$ is linearly independent.

III. $\{3\mathbf{v}_1,\ -\mathbf{v}_2,\ 5\mathbf{v}_3\}$ is linearly independent.

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Statement I is true: $x_1\mathbf{v}_1 + x_2(\mathbf{v}_1 + \mathbf{v}_2) = (x_1 + x_2)\mathbf{v}_1 + x_2\mathbf{v}_2 = \mathbf{0}$ gives $x_2 = 0$ and then $x_1 = 0$. Statement II is false, because the three vectors add to $\mathbf{0}$: $(\mathbf{v}_1 - \mathbf{v}_2) + (\mathbf{v}_2 - \mathbf{v}_3) + (\mathbf{v}_3 - \mathbf{v}_1) = \mathbf{0}$ is a nonzero relation. Statement III is true: $3x_1\mathbf{v}_1 - x_2\mathbf{v}_2 + 5x_3\mathbf{v}_3 = \mathbf{0}$ forces $3x_1 = x_2 = 5x_3 = 0$. So the answer is "I and III only" (option 4).

---

# Lesson: recap
:: id=abstract-independence-recap minutes=4 title="Recap: independence in abstract vector spaces"

## Independence in one minute
:: role=tutorial kp=abstract-independence

Vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ in any vector space are independent when $x_1\mathbf{v}_1 + \cdots + x_n\mathbf{v}_n = \mathbf{0}$ has only the solution $x_1 = \cdots = x_n = 0$. For polynomials, collect by powers of $t$ and set every coefficient to $0$. For matrices, set every entry to $0$. Solve the resulting system: a nonzero solution means dependent. A set is dependent exactly when one vector is a combination of the others; a set containing $\mathbf{0}$ is dependent; a part of an independent set is independent.

**Fresh example.** In $\mathbb{R}_2[t]$ the polynomials $1 + t$ and $2 + 2t$ are dependent, because $2(1 + t) - (2 + 2t) = 0$. The polynomials $1$ and $t$ are independent, because $x_1 + x_2t = 0$ for all $t$ forces $x_1 = x_2 = 0$.

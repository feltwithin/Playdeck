---
topic: linear-independence
title: Linear independence
order: 530
kps:
  - key: linear-independence
    title: "Deciding whether a set of vectors is linearly independent or dependent, by inspection or by row reduction"
    prerequisites: [span/span, pivot-columns/pivot-columns]
---

# Lesson: full
:: id=linear-independence-lesson minutes=24 title="Linear independence"

## Independent and dependent vectors
:: role=tutorial kp=linear-independence

Every set of vectors has one combination that is always available: take all coefficients equal to $0$. The result is the zero vector. The interesting question is whether **any other** combination also gives $\mathbf{0}$.

The vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ are **linearly independent** if the equation

$$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \dots + x_n\mathbf{v}_n = \mathbf{0}$$

has only the solution $x_1 = x_2 = \dots = x_n = 0$. They are **linearly dependent** if some solution has at least one non-zero coefficient. A dependent set contains a vector that is "not needed": it is a combination of the others.

For a set of **two** vectors the test is easy to see. If $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 = \mathbf{0}$ with $x_1 \ne 0$, then $\mathbf{v}_1 = -\tfrac{x_2}{x_1}\mathbf{v}_2$, so the vectors are multiples of each other. So:

- two vectors are **dependent** exactly when they are **parallel** (one is a multiple of the other);
- two vectors are **independent** exactly when they are **not parallel**.

If one of the vectors is the zero vector, the pair is always dependent: $0\cdot\mathbf{v} + 1\cdot\mathbf{0} = \mathbf{0}$ has a non-zero coefficient.

---

## Example: making a pair dependent
:: role=example kp=linear-independence id=linear-independence-sec1

The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, and $\mathbf{a}_1 = \begin{pmatrix} 6 \\ -2 \\ 10 \end{pmatrix}$. Which of $\begin{pmatrix} 3 \\ -1 \\ 5 \end{pmatrix}$, $\begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$, $\begin{pmatrix} -3 \\ 1 \\ 5 \end{pmatrix}$ could be $\mathbf{a}_2$?

**Step 1: translate "dependent".** For two vectors, dependent means parallel: $\mathbf{a}_2$ must be a multiple of $\mathbf{a}_1$, say $\mathbf{a}_2 = c\,\mathbf{a}_1$ for one number $c$ that works in all three components.

**Step 2: test the first candidate.** $\begin{pmatrix} 3 \\ -1 \\ 5 \end{pmatrix}$ against $(6, -2, 10)$: the ratios are $\tfrac36 = \tfrac12$, $\tfrac{-1}{-2} = \tfrac12$ and $\tfrac{5}{10} = \tfrac12$. All equal, so $\mathbf{a}_2 = \tfrac12\mathbf{a}_1$.

**Step 3: test the others.** The second candidate has ratios $\tfrac12, \tfrac12, \tfrac{2}{10} = \tfrac15$, which differ. The third has $-\tfrac12, -\tfrac12, \tfrac12$, which differ. So neither is parallel to $\mathbf{a}_1$.

**Step 4: conclude.** Only the first candidate works. We can see the dependence directly: $\tfrac12\mathbf{a}_1 - \mathbf{a}_2 = \mathbf{0}$ has the non-zero coefficients $\tfrac12$ and $-1$.

---

:: role=check kp=linear-independence id=linear-independence-check-1a
? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, and $\mathbf{a}_1 = \begin{pmatrix} -2 \\ 5 \end{pmatrix}$. Which of these could be $\mathbf{a}_2$?

1. $\begin{pmatrix} 5 \\ -2 \end{pmatrix}$
2. $\begin{pmatrix} 4 \\ 10 \end{pmatrix}$
3. $\begin{pmatrix} -6 \\ 10 \end{pmatrix}$
4. $\begin{pmatrix} 4 \\ -10 \end{pmatrix}$
5. $\begin{pmatrix} 2 \\ 5 \end{pmatrix}$

**Correct:** 4

**Solution:**
**Step:** Two vectors are dependent exactly when they are parallel, so we need a candidate that is a multiple of $(-2, 5)$ with the same multiplier in both components.
**Step:** Option 4 is $(4, -10) = -2 \cdot (-2, 5)$: the multiplier is $-2$ in both entries ✓. Option 3 has ratios $3$ and $2$, option 2 has ratios $-2$ and $2$, and options 1 and 5 swap or flip only one entry, so none of them is a multiple.

---

:: role=check kp=linear-independence id=linear-independence-check-1b
? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, and $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ -3 \end{pmatrix}$. Which of these could be $\mathbf{a}_2$?

1. $\begin{pmatrix} -4 \\ 0 \\ 12 \end{pmatrix}$
2. $\begin{pmatrix} -4 \\ 1 \\ 12 \end{pmatrix}$
3. $\begin{pmatrix} 4 \\ 0 \\ 12 \end{pmatrix}$
4. $\begin{pmatrix} 0 \\ 1 \\ -3 \end{pmatrix}$
5. $\begin{pmatrix} -3 \\ 0 \\ 1 \end{pmatrix}$

**Correct:** 1

**Solution:**
**Step:** $\mathbf{a}_2$ must be a multiple of $\mathbf{a}_1$, so it has to have the same pattern: a $0$ in the middle, and the third entry $-3$ times the first.
**Step:** Option 1 is $-4\,\mathbf{a}_1 = (-4, 0, 12)$ ✓. Options 2 and 4 have a non-zero middle entry, which no multiple of $\mathbf{a}_1$ can have. Option 3 has the wrong sign in the third entry, and option 5 has its entries in the wrong order.

---

## Sets with more than two vectors
:: role=tutorial kp=linear-independence

The definition works for any number of vectors: $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ is independent when $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$ forces every $x_i = 0$.

With three or more vectors, **parallel pairs are no longer the whole story**. If some two vectors are parallel, the set is dependent. But a set can be dependent even when no two vectors are parallel. For example $(1, 0)$, $(0, 1)$ and $(1, 1)$ are pairwise non-parallel, yet $(1, 0) + (0, 1) - (1, 1) = \mathbf{0}$ is a non-trivial combination giving $\mathbf{0}$.

Two quick facts help you decide by inspection:

- A set containing the **zero vector** is dependent: give the zero vector the coefficient $1$ and every other vector $0$.
- If you can spot **one** combination with a non-zero coefficient that equals $\mathbf{0}$ (a relation such as $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$), the set is dependent.

Failing to spot a relation proves nothing, though. To show independence we must show that the **only** solution is zero, which needs the row reduction method of the next section.

---

## Example: judging statements by inspection
:: role=example kp=linear-independence id=linear-independence-sec2

Let $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 3 \\ 1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 3 \\ 2 \end{pmatrix}$. Which statements are true?

I. $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$.

II. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ only if $x_1 = x_2 = x_3 = 0$.

III. The set $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is linearly independent.

**Step 1: check statement I directly.** $\mathbf{a}_1 + \mathbf{a}_2 = (2, 3, 2)$, which is exactly $\mathbf{a}_3$, so $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = (0, 0, 0)$. Statement I is **true**.

**Step 2: use it for statement II.** Statement II says the *only* combination giving $\mathbf{0}$ is the zero one. But statement I just gave a combination with coefficients $1, 1, -1$, none of them zero, that gives $\mathbf{0}$. So statement II is **false**.

**Step 3: statement III.** Independent means exactly what II says, so III is **false** too.

**Step 4: answer.** Only statement I is true.

---

:: role=check kp=linear-independence id=linear-independence-check-2a
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$. Which statements are true?

I. $\mathbf{a}_1 - \mathbf{a}_2 + \mathbf{a}_3 = \mathbf{0}$.

II. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ only if $x_1 = x_2 = x_3 = 0$.

III. The set $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is linearly independent.

1. I only
2. II and III only
3. II only
4. III only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** Statement I: $\mathbf{a}_1 - \mathbf{a}_2 + \mathbf{a}_3 = (1 - 1 + 1,\ 0 - 2 + 2,\ 0 - 0 + 3) = (1, 0, 3) \ne \mathbf{0}$. So I is false.
**Step:** Statement II: the equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ reads $x_1 + x_2 + x_3 = 0$, then $2x_2 + 2x_3 = 0$, then $3x_3 = 0$. Back-substitution gives $x_3 = 0$, then $x_2 = 0$, then $x_1 = 0$. Only the zero solution exists, so II is true.
**Step:** Statement III says the same thing as II, so III is true. The answer is "II and III only", option 2.

---

:: role=check kp=linear-independence id=linear-independence-check-2b
? Which statements are true?

I. The set $\{(1, 0), (0, 1), (2, 3)\}$ is linearly dependent.

II. The set $\{(1, 2), (3, 4)\}$ is linearly dependent, because the two vectors are not parallel.

III. Every set that contains the zero vector is linearly dependent.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I: $2(1, 0) + 3(0, 1) - (2, 3) = (0, 0)$ is a combination with non-zero coefficients giving $\mathbf{0}$, so the set is dependent. True, even though no two of the vectors are parallel.
**Step:** Statement II has the rule backwards: two vectors are dependent exactly when they are parallel. $(1, 2)$ and $(3, 4)$ are not parallel, because the ratios of matching entries are $\tfrac31 = 3$ and $\tfrac42 = 2$, which differ. So they are independent, and II is false.
**Step:** Statement III: give the zero vector the coefficient $1$ and all other vectors $0$. This non-trivial combination equals $\mathbf{0}$, so the set is dependent. True. So the answer is "I and III only", option 3.

---

## Testing independence by row reduction
:: role=tutorial kp=linear-independence

When inspection does not settle it, we solve the equation $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$ with Gaussian elimination. Put the vectors in as the **columns** of a matrix, with a right-hand column of zeros, and reduce.

- If every column is a pivot column, there are no free variables, so the only solution is $x_1 = \dots = x_n = 0$. The vectors are **independent**.
- If some column has no pivot, that variable is free: it can be any number, so there are infinitely many solutions, including non-zero ones. The vectors are **dependent**.

The right-hand column of zeros never changes under row operations, so we can leave it out and look only at the pivots of the matrix of columns.

---

## Example: row reduction
:: role=example kp=linear-independence id=linear-independence-sec3

Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 5 \\ 1 \\ 0 \end{pmatrix}$. Which statements are true?

I. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ has infinitely many non-zero solutions.

II. The vectors are linearly independent.

III. The vectors are linearly dependent.

**Step 1: set up.** The equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ has coefficient matrix with the vectors as columns:
$$\begin{bmatrix} 1 & 2 & 5 \\ -1 & 1 & 1 \\ 2 & -1 & 0 \end{bmatrix}$$

**Step 2: reduce.** $R_2 := R_2 + R_1$ gives $[0\ \ 3\ \ 6]$, and $R_3 := R_3 - 2R_1$ gives $[0\ \ -5\ \ -10]$. Then $R_2 := \tfrac13R_2$ gives $[0\ \ 1\ \ 2]$, and $R_3 := R_3 + 5R_2$ gives $[0\ \ 0\ \ 0]$.

**Step 3: read the pivots.** The echelon form has pivots in columns $1$ and $2$ only. Column $3$ has no pivot, so $x_3$ is a free variable.

**Step 4: interpret.** A free variable can take any value, so the equation has infinitely many solutions, and most of them are non-zero. That makes the vectors dependent. Statements I and III are true and II is false. For instance $x_3 = 1$ gives $x_2 = -2$, $x_1 = -1$: $-\mathbf{a}_1 - 2\mathbf{a}_2 + \mathbf{a}_3 = \mathbf{0}$.

---

:: role=check kp=linear-independence id=linear-independence-check-3a
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$. Which statements are true?

I. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ has only the solution $x_1 = x_2 = x_3 = 0$.

II. The vectors are linearly dependent.

III. The vectors are linearly independent.

1. II only
2. I and III only
3. III only
4. I and II only
5. None of the statements are true

**Correct:** 2

**Solution:**
**Step:** The matrix with the vectors as columns is $\begin{bmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$. Reduce with $R_2 := R_2 - R_1$, which gives $[0\ \ 1\ \ -1]$.
**Step:** Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 2]$. The echelon form has a pivot in every column, so there are no free variables.
**Step:** So the only solution is the zero one: I is true, the vectors are independent (III true) and II is false. The answer is "I and III only", option 2.

---

:: role=check kp=linear-independence id=linear-independence-check-3b
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 4 \\ 5 \\ 1 \end{pmatrix}$. Which statements are true?

I. The vectors are linearly independent.

II. The vectors are linearly dependent.

III. $2\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$.

1. I only
2. II only
3. III only
4. II and III only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** Put the vectors in as columns and reduce: $\begin{bmatrix} 1 & 2 & 4 \\ 2 & 1 & 5 \\ 1 & -1 & 1 \end{bmatrix}$. With $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - R_1$ the rows become $[0\ \ -3\ \ -3]$ and $[0\ \ -3\ \ -3]$.
**Step:** Then $R_3 := R_3 - R_2$ gives a zero row. There are only two pivots, so column $3$ has no pivot and $x_3$ is free. The vectors are dependent, so II is true and I is false.
**Step:** Check III directly: $2\mathbf{a}_1 + \mathbf{a}_2 = (4, 5, 1) = \mathbf{a}_3$, so $2\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$ ✓. The answer is "II and III only", option 4.

---

## Dependent vectors are redundant
:: role=tutorial kp=linear-independence

A relation $c_1\mathbf{v}_1 + \dots + c_n\mathbf{v}_n = \mathbf{0}$ with $c_k \ne 0$ lets us **solve for** $\mathbf{v}_k$: it is a combination of the others. Such a vector adds nothing to what the set can reach: removing it **does not change the span**. We can repeat this until what is left is independent.

Two consequences are worth remembering:

- To span $\mathbb{R}^m$ you need at least $m$ independent vectors, because the matrix of columns needs a pivot in each of its $m$ rows.
- More vectors than entries, say $4$ vectors in $\mathbb{R}^3$, are **always dependent**: the system $x_1\mathbf{v}_1 + \dots + x_4\mathbf{v}_4 = \mathbf{0}$ has $3$ equations and $4$ unknowns, so at most $3$ pivots exist and at least one variable is free.

To show that a set of **combinations** is dependent or independent, we can work with the coefficients. If $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are independent, then $p\,\mathbf{w}_1 + q\,\mathbf{w}_2 + r\,\mathbf{w}_3 = \mathbf{0}$ forces $p = q = r = 0$. So if a combination of new vectors expands into $p\,\mathbf{w}_1 + q\,\mathbf{w}_2 + r\,\mathbf{w}_3 = \mathbf{0}$, we set $p = q = r = 0$ and solve for the original coefficients.

---

## Example: vectors built from independent ones
:: role=example kp=linear-independence id=linear-independence-sec4

The vectors $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are linearly independent. Decide whether $\mathbf{u}_1 = \mathbf{w}_1 + \mathbf{w}_2$, $\mathbf{u}_2 = \mathbf{w}_2 + \mathbf{w}_3$ and $\mathbf{u}_3 = \mathbf{w}_1 - \mathbf{w}_3$ are independent.

**Step 1: write the test equation.** We want to know whether $x_1\mathbf{u}_1 + x_2\mathbf{u}_2 + x_3\mathbf{u}_3 = \mathbf{0}$ has a non-zero solution. Substitute the $\mathbf{u}$'s and collect the $\mathbf{w}$'s:
$$(x_1 + x_3)\,\mathbf{w}_1 + (x_1 + x_2)\,\mathbf{w}_2 + (x_2 - x_3)\,\mathbf{w}_3 = \mathbf{0}.$$

**Step 2: use independence of the $\mathbf{w}$'s.** Since $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are independent, every bracket must be $0$: $x_1 + x_3 = 0$, then $x_1 + x_2 = 0$, then $x_2 - x_3 = 0$.

**Step 3: solve.** From the first two, $x_3 = -x_1$ and $x_2 = -x_1$. The third equation then reads $-x_1 + x_1 = 0$, which is always true. So $x_1$ is free.

**Step 4: conclude.** Take $x_1 = 1$: $x_2 = -1$ and $x_3 = -1$. The vectors are **dependent**, with $\mathbf{u}_1 - \mathbf{u}_2 - \mathbf{u}_3 = \mathbf{0}$. Check: $(\mathbf{w}_1 + \mathbf{w}_2) - (\mathbf{w}_2 + \mathbf{w}_3) - (\mathbf{w}_1 - \mathbf{w}_3) = \mathbf{0}$ ✓.

---

:: role=check kp=linear-independence id=linear-independence-check-4a
? Let $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (1, 1, 0)$, $\mathbf{v}_3 = (1, 1, 1)$ and $\mathbf{v}_4 = (2, 4, 5)$. Write $\mathbf{v}_4 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$ and enter the three coefficients.

**Input:** $c_1 =$
**Answer:** -2
**Input:** $c_2 =$
**Answer:** -1
**Input:** $c_3 =$
**Answer:** 5

**Solution:**
**Step:** Component by component, the equation says $c_1 + c_2 + c_3 = 2$, then $c_2 + c_3 = 4$, then $c_3 = 5$. The system is already triangular, so we back-substitute.
**Step:** The third equation gives $c_3 = 5$. The second gives $c_2 = 4 - 5 = -1$. The first gives $c_1 = 2 - (-1) - 5 = -2$.
**Step:** Check: $-2(1, 0, 0) - (1, 1, 0) + 5(1, 1, 1) = (-2 - 1 + 5,\ -1 + 5,\ 5) = (2, 4, 5)$ ✓. So $\mathbf{v}_4$ is a combination of the other three, which makes the four vectors dependent.

---

:: role=check kp=linear-independence id=linear-independence-check-4b
? Which of these sets of vectors must be linearly dependent, whatever the entries are?

1. Two vectors in $\mathbb{R}^3$
2. Three vectors in $\mathbb{R}^4$
3. Four vectors in $\mathbb{R}^3$
4. Three vectors in $\mathbb{R}^3$
5. One non-zero vector in $\mathbb{R}^3$

**Correct:** 3

**Solution:**
**Step:** For $n$ vectors in $\mathbb{R}^m$, the equation $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$ is a system of $m$ equations in $n$ unknowns. If $n > m$ there are at most $m$ pivots, so some variable is free and non-zero solutions exist.
**Step:** Only option 3 has more vectors ($4$) than entries ($3$), so it must be dependent. The other sets can be independent: for example two non-parallel vectors in $\mathbb{R}^3$, or $(1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0)$ in $\mathbb{R}^4$, or the standard basis of $\mathbb{R}^3$, or a single non-zero vector.

---

# Lesson: recap
:: id=linear-independence-recap minutes=5 title="Recap: linear independence"

## Linear independence in one minute
:: role=tutorial kp=linear-independence

The vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ are independent when $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$ has only the zero solution, and dependent when some non-zero solution exists. Two vectors are dependent exactly when they are parallel. A set containing $\mathbf{0}$ is dependent, and so is any set with a spotted relation, such as $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$, even if no two vectors are parallel. In general, put the vectors in as columns and row-reduce: a pivot in every column means independent, a free variable means dependent. A dependent set has a redundant vector, and more vectors than entries are always dependent.

**Fresh example.** $(1, 2, 0)$, $(0, 1, 1)$, $(1, 3, 1)$: the columns reduce to pivots in columns $1$ and $2$ only, since $(1, 3, 1) = (1, 2, 0) + (0, 1, 1)$. So they are dependent.

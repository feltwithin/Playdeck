## Welcome

Part 1 asked which vectors you can **build** from some given vectors. This lesson asks the opposite question: **is every given vector really needed?** Sometimes one vector is already a combination of the others, so it adds nothing new to the span. Such a set is called **linearly dependent**. A set where every vector is needed is **linearly independent**. The exam asks this question in almost every vector-space exercise, and the next lessons (basis, dimension, rank) are built on it.

Recap from Part 1: a **linear combination** of $\mathbf{v}_1, \dots, \mathbf{v}_n$ is $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n$, and the **span** is the set of all of them. From "Augmented Matrices, Part 3": a **pivot column** has a pivot in echelon form, and a column without a pivot gives a **free variable**.

You will learn to:

- state the definition of **linearly independent** and **linearly dependent**,
- decide for **two vectors** at a glance (parallel or not),
- spot a **relation** such as $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$, and see why it proves dependence,
- test any set by **row reduction** (a pivot in every column or not),
- find an explicit relation from a free variable,
- use two counting facts: more vectors than entries means dependent,
- test vectors that are built from other independent vectors.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| linearly independent | độc lập tuyến tính |
| linearly dependent | phụ thuộc tuyến tính |
| trivial solution | nghiệm tầm thường |
| (dependence) relation | hệ thức phụ thuộc tuyến tính |
| parallel vectors | vectơ cùng phương |
| redundant vector | vectơ thừa |
| pivot column, free variable | cột trụ, ẩn tự do |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **The test equation.** For vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$, look at $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$. The choice "all $x_i = 0$" always works.
2. **The definition.** If that is the **only** solution, the vectors are **independent**. If another solution exists, they are **dependent**.
3. **Two vectors.** Two vectors are dependent exactly when they are **parallel** (one is a multiple of the other).
4. **Relations.** One combination with a non-zero coefficient that gives $\mathbf{0}$ proves dependence. A set with the zero vector in it is always dependent.
5. **Row reduction.** Put the vectors in as **columns** and reduce. A pivot in every column means independent. A free variable means dependent.
6. **Redundancy.** In a dependent set, some vector is a combination of the others. Removing it does not change the span.
7. **Counting.** More vectors than entries (for example $4$ vectors in $\mathbb{R}^3$) are always dependent.

So the main skill is again one move: **turn the question into a linear system, then count the pivots.**

---

## The Test Equation

Take some vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ and look at the equation

$$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \dots + x_n\mathbf{v}_n = \mathbf{0}.$$

One solution always exists: $x_1 = x_2 = \dots = x_n = 0$. It is called the **trivial solution** (nghiệm tầm thường). The question is whether there is **any other** solution.

- The vectors are **linearly independent** if the trivial solution is the **only** solution.
- The vectors are **linearly dependent** if some solution has **at least one** non-zero coefficient.

A combination with at least one non-zero coefficient that gives $\mathbf{0}$ is called a **(dependence) relation**. Some coefficients in it may be $0$. One non-zero coefficient is enough.

**Example.** $\mathbf{v}_1 = (1, 2)$ and $\mathbf{v}_2 = (2, 4)$. Here $2\mathbf{v}_1 - \mathbf{v}_2 = (0, 0)$. The coefficients $2$ and $-1$ are not zero, so this is a relation, and the vectors are dependent.

---

## Check: The Definition

? Three vectors satisfy $3\mathbf{v}_1 - \mathbf{v}_2 + 0\,\mathbf{v}_3 = \mathbf{0}$. What can you conclude about the set $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$?

1. It is independent, because one coefficient is $0$.
2. Nothing, because the trivial solution also gives $\mathbf{0}$.
3. Only $\mathbf{v}_3$ is the zero vector.
4. It is dependent, because the coefficients $3$ and $-1$ are not zero.
5. It is dependent only if $\mathbf{v}_3 = \mathbf{0}$.

**Correct:** 4

**Explain:** A relation needs **at least one** non-zero coefficient, not all of them. The coefficients $(3, -1, 0)$ are not all zero, so the test equation has a non-trivial solution, and the set is dependent. Option 2 is the main trap: the trivial solution exists for every set, so it says nothing. Only a **second** solution decides the question.

---

## Two Vectors: Parallel or Not

For **two** vectors the test is easy to see. Suppose $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 = \mathbf{0}$ with $x_1 \neq 0$. Divide by $x_1$ and move a term:

$$\mathbf{v}_1 = -\frac{x_2}{x_1}\,\mathbf{v}_2.$$

So $\mathbf{v}_1$ is a multiple of $\mathbf{v}_2$. Two vectors where one is a multiple of the other are called **parallel**. This gives the rule:

- two vectors are **dependent** exactly when they are **parallel**;
- two vectors are **independent** exactly when they are **not parallel**.

To test "parallel", divide matching entries. All the ratios must be the **same number**. For $(6, -2, 10)$ and $(3, -1, 5)$ the ratios are $\tfrac36, \tfrac{-1}{-2}, \tfrac{5}{10}$, all $\tfrac12$, so they are parallel.

If one of the two vectors is $\mathbf{0}$, the pair is always dependent: $0 \cdot \mathbf{v} + 1 \cdot \mathbf{0} = \mathbf{0}$ has the non-zero coefficient $1$.

---

## Worked Example: Making a Pair Dependent

? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, and $\mathbf{a}_1 = \begin{pmatrix} 6 \\ -2 \\ 10 \end{pmatrix}$. Which of $\begin{pmatrix} 3 \\ -1 \\ 5 \end{pmatrix}$, $\begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$, $\begin{pmatrix} -3 \\ 1 \\ 5 \end{pmatrix}$ could be $\mathbf{a}_2$?

**Step:** Translate "dependent". For two vectors it means parallel, so $\mathbf{a}_2 = c\,\mathbf{a}_1$ for **one** number $c$ that works in all three entries.

**Step:** Test the first candidate against $(6, -2, 10)$. The ratios are $\tfrac36 = \tfrac12$, $\tfrac{-1}{-2} = \tfrac12$ and $\tfrac{5}{10} = \tfrac12$. All equal, so it is $\tfrac12\mathbf{a}_1$.

**Step:** Test the second candidate. The ratios are $\tfrac12, \tfrac12, \tfrac{2}{10} = \tfrac15$. They differ, so it is not parallel.

**Step:** Test the third candidate. The ratios are $-\tfrac12, -\tfrac12, \tfrac12$. The sign changes in the last entry, so it is not parallel either.

**Step:** Write the relation for the first candidate: $\tfrac12\mathbf{a}_1 - \mathbf{a}_2 = \mathbf{0}$. Its coefficients $\tfrac12$ and $-1$ are not zero.

**Answer:** Only $\begin{pmatrix} 3 \\ -1 \\ 5 \end{pmatrix}$ could be $\mathbf{a}_2$.

---

## Check: Two Vectors

? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, and $\mathbf{a}_1 = \begin{pmatrix} -2 \\ 5 \end{pmatrix}$. Which of these could be $\mathbf{a}_2$?

1. $\begin{pmatrix} 5 \\ -2 \end{pmatrix}$
2. $\begin{pmatrix} 4 \\ 10 \end{pmatrix}$
3. $\begin{pmatrix} -6 \\ 10 \end{pmatrix}$
4. $\begin{pmatrix} 2 \\ 5 \end{pmatrix}$
5. $\begin{pmatrix} 4 \\ -10 \end{pmatrix}$

**Correct:** 5

**Explain:** Dependent means parallel, so we need the same multiplier in both entries. Option 5 is $(4, -10) = -2 \cdot (-2, 5)$: the multiplier is $-2$ in both entries. Option 3 has ratios $3$ and $2$, and option 2 has ratios $-2$ and $2$, so they are not multiples. Options 1 and 4 swap the entries or flip only one sign.

---

## Check: Two Vectors

? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, where $\mathbf{a}_1 = \begin{pmatrix} 3 \\ -6 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} -4 \\ k \end{pmatrix}$. Find $k$.

**Answer:** $8$

**Explain:** The vectors must be parallel: $\mathbf{a}_2 = c\,\mathbf{a}_1$ with one number $c$. The first entries give $-4 = 3c$, so $c = -\tfrac43$. Then the second entry is $k = -\tfrac43 \cdot (-6) = 8$. Check: $\tfrac43\mathbf{a}_1 + \mathbf{a}_2 = (4, -8) + (-4, 8) = (0, 0)$.

---

## Check: Two Vectors

? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ -6 \\ 4 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} -1 \\ 3 \\ k \end{pmatrix}$. Find $k$.

**Answer:** $-2$

**Explain:** We need $\mathbf{a}_2 = c\,\mathbf{a}_1$. The first entry gives $-1 = 2c$, so $c = -\tfrac12$. Confirm with the second entry: $-\tfrac12 \cdot (-6) = 3$ ✓. (If it had failed, no $k$ would work.) The third entry then gives $k = -\tfrac12 \cdot 4 = -2$.

---

## Three or More Vectors

The definition is the same for any number of vectors. But with three or more, **parallel pairs are no longer the whole story.**

- If two of the vectors are parallel, the whole set is dependent. (Use the relation of that pair, and give every other vector the coefficient $0$.)
- A set can be dependent even when **no two** vectors are parallel. For example, $(1, 0)$, $(0, 1)$ and $(1, 1)$ are pairwise not parallel, but $(1, 0) + (0, 1) - (1, 1) = \mathbf{0}$.

Two quick ways to prove dependence by inspection:

1. **The zero vector.** A set that contains $\mathbf{0}$ is dependent. Give $\mathbf{0}$ the coefficient $1$ and every other vector $0$.
2. **A spotted relation.** If you see that one vector is a combination of the others, for example $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$, then $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$ is a relation.

Be careful with the other direction. **Not seeing** a relation proves nothing. To prove independence, you must show that the trivial solution is the only one. That needs row reduction (next section).

---

## Worked Example: Judging Statements by Inspection

? Let $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 3 \\ 1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 3 \\ 2 \end{pmatrix}$. Which statements are true? I. $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$. II. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ only if $x_1 = x_2 = x_3 = 0$. III. The set is linearly independent.

**Step:** Statement I is a concrete claim, so compute it. $\mathbf{a}_1 + \mathbf{a}_2 = (2, 3, 2)$.

**Step:** That is exactly $\mathbf{a}_3$. So $\mathbf{a}_1 + \mathbf{a}_2 - \mathbf{a}_3 = (0, 0, 0)$, and statement I is **true**.

**Step:** Statement II says the trivial solution is the only one. But statement I gives the solution $(1, 1, -1)$, which is not all zeros. So II is **false**.

**Step:** Statement III is the definition of independence, which says the same as II. So III is **false** too.

**Answer:** Only statement I is true. The set is dependent.

---

## Check: Three or More Vectors

? Which statements are true? I. The set $\{(1, 0), (0, 1), (2, 3)\}$ is linearly dependent. II. The set $\{(1, 2), (3, 4)\}$ is linearly dependent, because the two vectors are not parallel. III. Every set that contains the zero vector is linearly dependent.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Explain:** I is true: $2(1, 0) + 3(0, 1) - (2, 3) = (0, 0)$ is a relation, even though no two of the vectors are parallel. II has the rule backwards: not parallel means **independent**. The ratios $\tfrac31 = 3$ and $\tfrac42 = 2$ differ, so $(1, 2)$ and $(3, 4)$ are independent. III is true: give the zero vector the coefficient $1$ and the others $0$.

---

## Check: Three or More Vectors

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 3 \\ 7 \end{pmatrix}$. Which statements are true? I. $2\mathbf{a}_1 + 3\mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$. II. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ only if $x_1 = x_2 = x_3 = 0$. III. The set is linearly independent.

1. I only
2. II and III only
3. II only
4. III only
5. I and III only

**Correct:** 1

**Explain:** Compute statement I: $2\mathbf{a}_1 + 3\mathbf{a}_2 = (2, 0, 4) + (0, 3, 3) = (2, 3, 7) = \mathbf{a}_3$, so I is true. This relation has coefficients $(2, 3, -1)$, not all zero, so II is false. III says the same as II, so it is false too. Option 2 is what you get if you only check that no two vectors are parallel.

---

## Testing Independence by Row Reduction

When inspection does not settle the question, **solve** the test equation $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$. As in Part 1, the vectors become the **columns** of the matrix.

The right side is all zeros, and row operations never change a zero column. So you can leave it out and reduce only the matrix of columns $[\,\mathbf{v}_1\ \cdots\ \mathbf{v}_n\,]$.

Then read the pivots:

| Echelon form | Meaning | Verdict |
|---|---|---|
| a pivot in **every** column | no free variable, only the trivial solution | **independent** |
| some column **without** a pivot | a free variable, so infinitely many solutions | **dependent** |

A system with right side $\mathbf{0}$ always has a solution (the trivial one), so the "no solution" case cannot happen here. Only "one" or "infinitely many" are possible.

---

## Worked Example: Row Reduction

? Decide whether $\mathbf{a}_1 = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 5 \\ 1 \\ 0 \end{pmatrix}$ are linearly independent.

**Step:** Put the vectors in as columns:

$$\begin{bmatrix} 1 & 2 & 5 \\ -1 & 1 & 1 \\ 2 & -1 & 0 \end{bmatrix}$$

**Step:** Clear the first column. $R_2 := R_2 + R_1$ gives $[0\ \ 3\ \ 6]$, and $R_3 := R_3 - 2R_1$ gives $[0\ \ -5\ \ -10]$.

**Step:** Make the next pivot simple. $R_2 := \tfrac13 R_2$ gives $[0\ \ 1\ \ 2]$.

**Step:** Clear below it. $R_3 := R_3 + 5R_2$ gives $[0\ \ 0\ \ 0]$.

**Step:** Read the pivots. They are in columns $1$ and $2$ only. Column $3$ has no pivot, so $x_3$ is free and the test equation has non-trivial solutions.

**Answer:** The vectors are **linearly dependent**.

---

## Check: Row Reduction

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$. Which statement is true?

1. They are dependent, because $\mathbf{a}_1 + \mathbf{a}_2 = \mathbf{a}_3$.
2. They are dependent, because the third row reduces to zeros.
3. They are independent, because the echelon form has a pivot in every column.
4. They are independent, because no two of them are parallel.
5. They are dependent, because $\mathbf{a}_1 - \mathbf{a}_2 + \mathbf{a}_3 = \mathbf{0}$.

**Correct:** 3

**Explain:** The matrix of columns is $\begin{bmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$. $R_2 := R_2 - R_1$ gives $[0\ \ 1\ \ -1]$, then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 2]$. Three pivots, no free variable, so independent. Option 4 reaches the right verdict for a wrong reason: pairwise not parallel does not prove independence. Options 1 and 5 fail: $\mathbf{a}_1 + \mathbf{a}_2 = (1, 2, 1)$ and $\mathbf{a}_1 - \mathbf{a}_2 + \mathbf{a}_3 = (2, 0, 0)$.

---

## Check: Row Reduction

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 4 \\ 5 \\ 1 \end{pmatrix}$. How many pivots does the matrix $[\,\mathbf{a}_1\ \mathbf{a}_2\ \mathbf{a}_3\,]$ have in echelon form?

**Answer:** $2$

**Explain:** $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - R_1$ give the rows $[0\ \ -3\ \ -3]$ and $[0\ \ -3\ \ -3]$. Then $R_3 := R_3 - R_2$ gives a zero row. So there are $2$ pivots for $3$ columns, $x_3$ is free, and the vectors are **dependent**. Indeed $2\mathbf{a}_1 + \mathbf{a}_2 = (4, 5, 1) = \mathbf{a}_3$.

---

## Finding the Relation

Row reduction tells you **that** a set is dependent. Often the exam also wants the relation itself. The free variable gives it.

1. Reduce the matrix of columns to echelon form.
2. Set the free variable to a simple non-zero value, usually $1$.
3. Back-substitute to find the other coefficients.
4. Write the relation and check it.

The relation also shows which vector is **redundant**. Any vector with a non-zero coefficient can be solved for. For example, from $-\mathbf{a}_1 - 2\mathbf{a}_2 + \mathbf{a}_3 = \mathbf{0}$ you get $\mathbf{a}_3 = \mathbf{a}_1 + 2\mathbf{a}_2$.

---

## Worked Example: Finding the Relation

? The vectors $\mathbf{a}_1 = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 5 \\ 1 \\ 0 \end{pmatrix}$ are dependent. Their echelon form is $\begin{bmatrix} 1 & 2 & 5 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$. Find a relation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$.

**Step:** Column $3$ has no pivot, so $x_3$ is free. Choose $x_3 = 1$.

**Step:** Row 2 says $x_2 + 2x_3 = 0$, so $x_2 = -2$.

**Step:** Row 1 says $x_1 + 2x_2 + 5x_3 = 0$, so $x_1 = -2(-2) - 5(1) = -1$.

**Step:** Write the relation: $-\mathbf{a}_1 - 2\mathbf{a}_2 + \mathbf{a}_3 = \mathbf{0}$.

**Step:** Check it: $-(1, -1, 2) - 2(2, 1, -1) + (5, 1, 0) = (-1 - 4 + 5,\ 1 - 2 + 1,\ -2 + 2 + 0) = (0, 0, 0)$ ✓.

**Answer:** $(x_1, x_2, x_3) = (-1, -2, 1)$, so $\mathbf{a}_3 = \mathbf{a}_1 + 2\mathbf{a}_2$.

---

## Check: Finding the Relation

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix}$. These vectors are dependent. Find the solution of $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ with $x_3 = 1$, as a column vector $(x_1, x_2, x_3)$.

**Answer:** $\begin{pmatrix} -2 \\ -3 \\ 1 \end{pmatrix}$

**Explain:** Reduce $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 2 & -1 & 1 \end{bmatrix}$: $R_3 := R_3 - 2R_1$ gives $[0\ \ -1\ \ -3]$, and $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0]$. Column $3$ has no pivot. With $x_3 = 1$: row 2 gives $x_2 = -3$, row 1 gives $x_1 = -2$. Check: $-2\mathbf{a}_1 - 3\mathbf{a}_2 + \mathbf{a}_3 = (-2 + 0 + 2,\ 0 - 3 + 3,\ -4 + 3 + 1) = \mathbf{0}$ ✓.

---

## Dependent Vectors Are Redundant

Suppose $c_1\mathbf{v}_1 + \dots + c_n\mathbf{v}_n = \mathbf{0}$ with $c_k \neq 0$. Then you can solve for $\mathbf{v}_k$, so $\mathbf{v}_k$ is a combination of the other vectors.

Such a vector is **redundant** (thừa): everything it can build, the others can already build. So **removing it does not change the span.**

**Example.** $\mathbf{a}_3 = \mathbf{a}_1 + 2\mathbf{a}_2$. A combination $p\,\mathbf{a}_1 + q\,\mathbf{a}_2 + r\,\mathbf{a}_3$ equals $(p + r)\,\mathbf{a}_1 + (q + 2r)\,\mathbf{a}_2$. So $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\} = \operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$.

You can repeat this: remove one redundant vector, test again, and stop when the vectors that are left are independent. They span the same set as the original vectors, with nothing wasted. Part 4 calls such a set a **basis**.

---

## Check: Redundant Vectors

? Let $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (1, 1, 0)$, $\mathbf{v}_3 = (1, 1, 1)$ and $\mathbf{v}_4 = (2, 4, 5)$. Write $\mathbf{v}_4 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$. Enter $(c_1, c_2, c_3)$ as a column vector.

**Answer:** $\begin{pmatrix} -2 \\ -1 \\ 5 \end{pmatrix}$

**Explain:** Component by component: $c_1 + c_2 + c_3 = 2$, $c_2 + c_3 = 4$ and $c_3 = 5$. The system is already triangular. Back-substitute: $c_3 = 5$, then $c_2 = 4 - 5 = -1$, then $c_1 = 2 + 1 - 5 = -2$. Check: $-2(1, 0, 0) - (1, 1, 0) + 5(1, 1, 1) = (2, 4, 5)$ ✓. So $\mathbf{v}_4$ is redundant, and the four vectors are dependent.

---

## Two Counting Facts

Look at the shape of the matrix of columns. For $n$ vectors in $\mathbb{R}^m$ it has $m$ rows and $n$ columns. Each row holds at most one pivot, so there are **at most $m$ pivots**.

**Fact 1: more vectors than entries means dependent.** If $n > m$, some column has no pivot. So a free variable exists, and the vectors are dependent. For example, any $4$ vectors in $\mathbb{R}^3$ are dependent, whatever their entries.

**Fact 2: spanning $\mathbb{R}^m$ needs a pivot in every row.** The vectors span $\mathbb{R}^m$ only when the system $[\,\mathbf{v}_1\ \cdots\ \mathbf{v}_n \mid \mathbf{b}\,]$ is solvable for **every** $\mathbf{b}$. That needs a pivot in each of the $m$ rows, so you need **at least $m$ vectors**. Three vectors can never span $\mathbb{R}^4$.

For a **square** matrix ($n = m$), "a pivot in every column" and "a pivot in every row" are the same thing. So $n$ vectors in $\mathbb{R}^n$ are independent exactly when they span $\mathbb{R}^n$.

Fewer vectors than entries can still be independent. Two non-parallel vectors in $\mathbb{R}^3$ are independent.

---

## Check: Two Counting Facts

? Which of these sets of vectors must be linearly dependent, whatever the entries are?

1. Two vectors in $\mathbb{R}^3$
2. Three vectors in $\mathbb{R}^4$
3. Three vectors in $\mathbb{R}^3$
4. Four vectors in $\mathbb{R}^3$
5. One non-zero vector in $\mathbb{R}^3$

**Correct:** 4

**Explain:** Four vectors in $\mathbb{R}^3$ give a $3 \times 4$ matrix: at most $3$ pivots for $4$ columns, so a free variable must exist. Each other set **can** be independent: two non-parallel vectors in $\mathbb{R}^3$; $(1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0)$ in $\mathbb{R}^4$; the three standard unit vectors of $\mathbb{R}^3$; a single non-zero vector.

---

## Check: Two Counting Facts

? Four vectors in $\mathbb{R}^4$ satisfy $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$. Do they span $\mathbb{R}^4$?

1. Yes, because any four vectors in $\mathbb{R}^4$ span $\mathbb{R}^4$.
2. Yes, because the relation lets you reach every vector.
3. It depends on the entries of the vectors.
4. No, because they have more entries than vectors.
5. No, because $\mathbf{v}_4$ is redundant, and the three vectors left cannot span $\mathbb{R}^4$.

**Correct:** 5

**Explain:** The relation gives $\mathbf{v}_4 = \mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3$, so removing $\mathbf{v}_4$ does not change the span. The span is the span of three vectors, and three vectors give at most $3$ pivots, not one in each of the $4$ rows. Option 4 is a wrong rule: four vectors in $\mathbb{R}^4$ **can** span $\mathbb{R}^4$ when they are independent. Option 2 confuses redundancy with extra reach.

---

## Vectors Built From Independent Vectors

Some exam questions give no numbers. They say: "$\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are independent. Are $\mathbf{u}_1 = \mathbf{w}_1 + \mathbf{w}_2$, … independent?"

The method uses the definition twice.

1. Write the test equation for the new vectors: $x_1\mathbf{u}_1 + x_2\mathbf{u}_2 + x_3\mathbf{u}_3 = \mathbf{0}$.
2. Substitute each $\mathbf{u}_i$ and **collect** the $\mathbf{w}$'s: $(\ldots)\,\mathbf{w}_1 + (\ldots)\,\mathbf{w}_2 + (\ldots)\,\mathbf{w}_3 = \mathbf{0}$.
3. The $\mathbf{w}$'s are independent, so **every bracket must be $0$**. This gives a linear system in $x_1, x_2, x_3$.
4. Solve it. Only the zero solution: the $\mathbf{u}$'s are independent. A free variable: they are dependent.

A quick first try: add the new vectors, or subtract them. If the $\mathbf{w}$'s cancel, you have found a relation.

---

## Worked Example: Built From Independent Vectors

? The vectors $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are linearly independent. Decide whether $\mathbf{u}_1 = \mathbf{w}_1 + \mathbf{w}_2$, $\mathbf{u}_2 = \mathbf{w}_2 + \mathbf{w}_3$ and $\mathbf{u}_3 = \mathbf{w}_1 - \mathbf{w}_3$ are independent.

**Step:** Write the test equation and substitute:

$$x_1(\mathbf{w}_1 + \mathbf{w}_2) + x_2(\mathbf{w}_2 + \mathbf{w}_3) + x_3(\mathbf{w}_1 - \mathbf{w}_3) = \mathbf{0}.$$

**Step:** Collect each $\mathbf{w}$:

$$(x_1 + x_3)\,\mathbf{w}_1 + (x_1 + x_2)\,\mathbf{w}_2 + (x_2 - x_3)\,\mathbf{w}_3 = \mathbf{0}.$$

**Step:** The $\mathbf{w}$'s are independent, so each bracket is $0$: $x_1 + x_3 = 0$, $x_1 + x_2 = 0$ and $x_2 - x_3 = 0$.

**Step:** Solve. The first two give $x_3 = -x_1$ and $x_2 = -x_1$. The third becomes $-x_1 + x_1 = 0$, which is always true. So $x_1$ is free.

**Step:** Take $x_1 = 1$: then $x_2 = -1$ and $x_3 = -1$. Check: $(\mathbf{w}_1 + \mathbf{w}_2) - (\mathbf{w}_2 + \mathbf{w}_3) - (\mathbf{w}_1 - \mathbf{w}_3) = \mathbf{0}$ ✓.

**Answer:** The vectors are **dependent**: $\mathbf{u}_1 - \mathbf{u}_2 - \mathbf{u}_3 = \mathbf{0}$.

---

## Check: Built From Independent Vectors

? The vectors $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are linearly independent. Let $\mathbf{u}_1 = \mathbf{w}_1 + 2\mathbf{w}_2$, $\mathbf{u}_2 = \mathbf{w}_2 - \mathbf{w}_3$ and $\mathbf{u}_3 = 2\mathbf{w}_1 + 3\mathbf{w}_2 + \mathbf{w}_3$. Which statement is true?

1. They are independent, because the $\mathbf{w}$'s are independent.
2. They are dependent, because $\mathbf{u}_1 + \mathbf{u}_2 + \mathbf{u}_3 = \mathbf{0}$.
3. They are independent, because the only solution of the test equation is zero.
4. They are dependent, because $\mathbf{u}_3 = \mathbf{u}_1 + \mathbf{u}_2$.
5. They are dependent, because $-2\mathbf{u}_1 + \mathbf{u}_2 + \mathbf{u}_3 = \mathbf{0}$.

**Correct:** 5

**Explain:** Collect the $\mathbf{w}$'s in $x_1\mathbf{u}_1 + x_2\mathbf{u}_2 + x_3\mathbf{u}_3 = \mathbf{0}$: the brackets are $x_1 + 2x_3$, $2x_1 + x_2 + 3x_3$ and $-x_2 + x_3$, and each must be $0$. Then $x_2 = x_3$ and $x_1 = -2x_3$, and the middle bracket is $-4x_3 + x_3 + 3x_3 = 0$ for every $x_3$. So $x_3$ is free; $x_3 = 1$ gives $(-2, 1, 1)$. Check: $-2\mathbf{w}_1 - 4\mathbf{w}_2 + \mathbf{w}_2 - \mathbf{w}_3 + 2\mathbf{w}_1 + 3\mathbf{w}_2 + \mathbf{w}_3 = \mathbf{0}$ ✓. Option 4 fails: $\mathbf{u}_1 + \mathbf{u}_2 = \mathbf{w}_1 + 3\mathbf{w}_2 - \mathbf{w}_3$. Option 1 is the trap: new vectors built from independent ones can be dependent.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets. They use exactly the skills of this lesson. The method is always the same:

1. Look for a quick relation first (a parallel pair, a zero vector, a simple sum or difference).
2. If you find none, put the vectors in as columns and row-reduce.
3. Pivot in every column: independent. A free variable: dependent, and the free variable gives the relation.

Take your time and write the matrix on paper.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #7(a) (also "Linear Algebra" #52(a)).** Consider $\mathbf{v}_1 = (1, 3, 2)$, $\mathbf{v}_2 = (2, 1, 3)$ and $\mathbf{v}_3 = (3, 2, 1)$. Which statement is correct?

1. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{v}_3$.
2. The vectors are linearly independent: row reduction leaves a pivot in every column.
3. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
4. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{v}_3$.
5. The vectors are linearly dependent, because $2\mathbf{v}_1 = \mathbf{v}_2 + \mathbf{v}_3$.

**Correct:** 2

**Explain:** The matrix of columns is $\begin{bmatrix} 1 & 2 & 3 \\ 3 & 1 & 2 \\ 2 & 3 & 1 \end{bmatrix}$. $R_2 := R_2 - 3R_1$ and $R_3 := R_3 - 2R_1$ give $[0\ \ -5\ \ -7]$ and $[0\ \ -1\ \ -5]$. Then $R_2 := R_2 - 5R_3$ gives $[0\ \ 0\ \ 18]$. A pivot in all three columns, so independent. Each claimed relation fails: $\mathbf{v}_1 + \mathbf{v}_2 = (3, 4, 5)$, the sum is $(6, 6, 6)$, $\mathbf{v}_1 - \mathbf{v}_2 = (-1, 2, -1)$, and $2\mathbf{v}_1 = (2, 6, 4) \neq (5, 3, 4)$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #7(b) (also "Linear Algebra" #52(b)).** Consider $\mathbf{v}_1 = (1, -3, 2)$, $\mathbf{v}_2 = (2, 1, -3)$ and $\mathbf{v}_3 = (-3, 2, 1)$. Which statement is correct?

1. The vectors are linearly independent, because no two of them are parallel.
2. The vectors are linearly independent, because the only solution of $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ is zero.
3. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{v}_3$.
4. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{v}_3$.
5. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.

**Correct:** 5

**Explain:** Try the sum first. The first entries give $1 + 2 - 3 = 0$, the second $-3 + 1 + 2 = 0$, the third $2 - 3 + 1 = 0$. So $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$, a relation with all coefficients $1$. Option 1 is the classic wrong argument: no two are parallel, yet the set is dependent. Option 3 is close but has the wrong sign: $\mathbf{v}_1 + \mathbf{v}_2 = (3, -2, -1) = -\mathbf{v}_3$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #9(a) (also "Linear Algebra" #54(a)).** Let $\mathbf{v}_1 = (0, 2, -1)$, $\mathbf{v}_2 = (2, 2, 0)$ and $\mathbf{v}_3 = (6, 16, -5)$. Which statement is correct?

1. The vectors are linearly independent, because no two of them are parallel.
2. The vectors are linearly dependent, because $-5\mathbf{v}_1 - 3\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
3. The vectors are linearly dependent, because $5\mathbf{v}_1 + 3\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
4. The vectors are linearly independent, because the equation $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ has only the zero solution.
5. The vectors are linearly dependent, because $\mathbf{v}_3 = \mathbf{v}_1 + 3\mathbf{v}_2$.

**Correct:** 2

**Explain:** The test equation gives $2x_2 + 6x_3 = 0$, $2x_1 + 2x_2 + 16x_3 = 0$ and $-x_1 - 5x_3 = 0$. So $x_2 = -3x_3$ and $x_1 = -5x_3$. The middle equation becomes $-10x_3 - 6x_3 + 16x_3 = 0$, true for every $x_3$, so $x_3$ is free. With $x_3 = 1$: $(-5, -3, 1)$. Check: $(0, -10, 5) + (-6, -6, 0) + (6, 16, -5) = \mathbf{0}$ ✓. Option 3 has the wrong signs, and option 5 fails because $\mathbf{v}_1 + 3\mathbf{v}_2 = (6, 8, -1)$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #12(b) (also "Linear Algebra" #57).** The vectors $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are linearly independent. Let $\mathbf{v}_1 = \mathbf{w}_1 + \mathbf{w}_2$, $\mathbf{v}_2 = \mathbf{w}_2 + \mathbf{w}_3$ and $\mathbf{v}_3 = \mathbf{w}_3 + \mathbf{w}_1$. Which statement is correct?

1. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
2. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
3. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{v}_3$.
4. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly independent: the test equation forces $x_1 + x_3 = x_1 + x_2 = x_2 + x_3 = 0$, whose only solution is zero.
5. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{v}_3$.

**Correct:** 4

**Explain:** Collect the $\mathbf{w}$'s: $(x_1 + x_3)\,\mathbf{w}_1 + (x_1 + x_2)\,\mathbf{w}_2 + (x_2 + x_3)\,\mathbf{w}_3 = \mathbf{0}$, so each bracket is $0$. The first two give $x_3 = -x_1$ and $x_2 = -x_1$. The third becomes $-2x_1 = 0$, so $x_1 = 0$, and then $x_2 = x_3 = 0$. Only the trivial solution: independent. Compare the sheet's part (a) with differences $\mathbf{w}_1 - \mathbf{w}_2$, …, where the sum cancels to $\mathbf{0}$. Here the sum is $2\mathbf{w}_1 + 2\mathbf{w}_2 + 2\mathbf{w}_3 \neq \mathbf{0}$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #5 (also "Linear Algebra" #58).** Let $\mathbf{v}_1 = (1, 1, 0, 0)$, $\mathbf{v}_2 = (1, 0, 1, 0)$, $\mathbf{v}_3 = (0, 0, 1, 1)$ and $\mathbf{v}_4 = (0, 1, 0, 1)$. They satisfy $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$. Keep removing a vector that is a combination of the others until no vector can be removed. How many vectors are left?

**Answer:** $3$

**Explain:** All four coefficients of the relation are non-zero, so any one vector may go; remove $\mathbf{v}_4 = \mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3$. Now test $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$: the equations are $x_1 + x_2 = 0$, $x_1 = 0$, $x_2 + x_3 = 0$, $x_3 = 0$. So $x_1 = x_2 = x_3 = 0$ and the three are independent. Nothing more can be removed, so $3$ vectors are left. Part 4 calls this number the **dimension** of the span.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Test equation:** $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$. The trivial solution (all $0$) always works.
- **Independent:** the trivial solution is the only one. **Dependent:** a relation exists (at least one non-zero coefficient).
- **Two vectors:** dependent exactly when parallel. Test: all entry ratios equal.
- **By inspection:** a parallel pair, the zero vector, or a spotted relation proves **dependence**. Not seeing a relation proves nothing.
- **Row reduction:** vectors as columns. Pivot in every column → independent. A column without a pivot → free variable → dependent.
- **Relation:** set the free variable to $1$, back-substitute, check. A vector with a non-zero coefficient is redundant: removing it keeps the span.
- **Counting:** $n$ vectors in $\mathbb{R}^m$ with $n > m$ are dependent. Spanning $\mathbb{R}^m$ needs a pivot in every row. For $n$ vectors in $\mathbb{R}^n$: independent ⇔ spanning.
- **Built from independent $\mathbf{w}$'s:** substitute, collect the $\mathbf{w}$'s, set every bracket to $0$, solve.

Next up: **Vector Spaces, Part 3: Subspaces, Column Space and Null Space.** A span is the first example of a subspace, and the test equation of this lesson becomes the null space.

---

## Check: Final

? Let $\mathbf{v}_1 = (1, 2, 0)$, $\mathbf{v}_2 = (0, 1, 1)$ and $\mathbf{v}_3 = (1, 3, 1)$. Which statement is correct?

1. The vectors are independent, because no two of them are parallel.
2. The vectors are dependent, because $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
3. The vectors are dependent, because $\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}$.
4. The vectors are independent: the echelon form has a pivot in every column.
5. The vectors are dependent, because $\mathbf{v}_3 = 2\mathbf{v}_1 - \mathbf{v}_2$.

**Correct:** 3

**Explain:** $\mathbf{v}_1 + \mathbf{v}_2 = (1, 3, 1) = \mathbf{v}_3$, so $\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}$ is a relation. Row reduction agrees: the matrix of columns has pivots in columns $1$ and $2$ only. Option 1 is the classic wrong argument. Options 2 and 5 fail: $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = (2, 4, 0)$ and $2\mathbf{v}_1 - \mathbf{v}_2 = (2, 3, -1)$.

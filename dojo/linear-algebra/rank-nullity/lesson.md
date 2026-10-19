---
topic: rank-nullity
title: The rank-nullity theorem
order: 630
kps:
  - key: rank-nullity
    title: "Using rank(A) + nullity(A) = number of columns to find the rank or the nullity"
    prerequisites: [rank/rank, nullity/nullity, column-space/column-space, systems-as-matrix-equations/system-as-matrix-equation]
---

# Lesson: full
:: id=rank-nullity-lesson minutes=18 title="The rank-nullity theorem"

## Pivot columns plus non-pivot columns is every column
:: role=tutorial kp=rank-nullity

When we row reduce a matrix, each column is one of two kinds. It either holds a pivot or it does not. There is no third kind. So

$$(\text{number of pivot columns}) + (\text{number of non-pivot columns}) = (\text{number of columns}).$$

We already know what the two counts are. The number of pivot columns is $\operatorname{rank}(A) = \dim\operatorname{Col}(A)$, and the number of non-pivot columns is $\operatorname{nullity}(A) = \dim\operatorname{Null}(A)$. Putting them in the equation gives the **rank-nullity theorem**. If $A$ has $n$ columns, then

$$\operatorname{rank}(A) + \operatorname{nullity}(A) = n.$$

Here is a short use of it. Suppose that for some matrix $A$,

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} x_2 \\ 3x_2 \\ x_3 \\ -x_3 \end{bmatrix} \;\middle|\; x_2, x_3 \in \mathbb{R} \right\}.$$

The vectors in the null space have $4$ components, so $A$ has $n = 4$ columns. The null space is spanned by $(1, 3, 0, 0)$ and $(0, 0, 1, -1)$, which are independent, so the nullity is $2$. Then $\operatorname{rank}(A) + 2 = 4$, and $\operatorname{rank}(A) = 2$.

The theorem counts **columns**. The number of rows never appears in it.

---

## Example: from the size and one of the two numbers
:: role=example kp=rank-nullity id=rank-nullity-sec1

A $7 \times 9$ matrix $A$ has $\operatorname{rank}(A) = 4$. Find $\operatorname{nullity}(A)$.

**Step 1: write the theorem.** For a matrix with $n$ columns, $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$.

**Step 2: find $n$.** A $7 \times 9$ matrix has $7$ rows and $9$ columns, so $n = 9$. The $7$ is not used.

**Step 3: solve.**

$$4 + \operatorname{nullity}(A) = 9 \quad\Longrightarrow\quad \operatorname{nullity}(A) = 9 - 4 = 5.$$

**Step 4: check.** The rank $4$ is at most the number of rows $7$, so the data are possible. The system $A\mathbf{x} = \mathbf{0}$ has $5$ free variables.

---

:: role=check kp=rank-nullity id=rank-nullity-check-1a
? A $6 \times 10$ matrix $A$ has $\operatorname{rank}(A) = 6$. Find $\operatorname{nullity}(A)$.

**Answer:** 4

**Solution:**
**Step:** The rank-nullity theorem says $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, where $n$ is the number of columns. Here $n = 10$.
**Step:** So $6 + \operatorname{nullity}(A) = 10$, and $\operatorname{nullity}(A) = 10 - 6 = 4$. The number of rows is also $6$, but it plays no part in the subtraction.

---

:: role=check kp=rank-nullity id=rank-nullity-check-1b
? A $9 \times 5$ matrix $A$ has $\operatorname{nullity}(A) = 2$. Find $\operatorname{rank}(A)$.

**Answer:** 3

**Solution:**
**Step:** The theorem says $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, and $n$ is the number of columns, which is $5$ here. The $9$ counts rows, so we ignore it.
**Step:** So $\operatorname{rank}(A) + 2 = 5$, and $\operatorname{rank}(A) = 5 - 2 = 3$. This is possible, because a rank can never be more than the number of columns or the number of rows.

---

## Reading the rank or the nullity from a basis or a description
:: role=tutorial kp=rank-nullity

Often the problem does not hand us the rank or the nullity. It describes a space instead. We turn the description into a number:

- A basis of $\operatorname{Col}(A)$ with $k$ vectors means $\operatorname{rank}(A) = k$.
- A basis of $\operatorname{Null}(A)$ with $k$ vectors means $\operatorname{nullity}(A) = k$. If $\operatorname{Null}(A)$ is written with free parameters, the nullity is the number of independent parameters.
- The number of components of a vector in $\operatorname{Null}(A)$ is the number of columns $n$. The number of components of a vector in $\operatorname{Col}(A)$ is the number of rows.

Then we apply $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$ to the one number we are missing.

---

## Example: from a basis of the column space
:: role=example kp=rank-nullity id=rank-nullity-sec2

Let $A$ be a $4 \times 7$ matrix. The set $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ is a basis of $\operatorname{Col}(A)$. Find $\dim\operatorname{Null}(A)$.

**Step 1: turn the basis into the rank.** A basis of the column space with $3$ vectors means $\dim\operatorname{Col}(A) = 3$, so $\operatorname{rank}(A) = 3$.

**Step 2: find $n$.** The matrix is $4 \times 7$, so it has $n = 7$ columns.

**Step 3: apply the theorem.**

$$3 + \dim\operatorname{Null}(A) = 7 \quad\Longrightarrow\quad \dim\operatorname{Null}(A) = 7 - 3 = 4.$$

**Step 4: meaning.** Three of the seven columns are pivot columns. The other four are free, so every solution of $A\mathbf{x} = \mathbf{0}$ has four free parameters.

---

:: role=check kp=rank-nullity id=rank-nullity-check-2a
? Let $A$ be a $5 \times 8$ matrix. The set $\{\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3, \mathbf{c}_4\}$ is a basis of $\operatorname{Col}(A)$. Find $\dim\operatorname{Null}(A)$.

**Answer:** 4

**Solution:**
**Step:** A basis of $\operatorname{Col}(A)$ with $4$ vectors gives $\operatorname{rank}(A) = 4$. The matrix has $n = 8$ columns.
**Step:** By the rank-nullity theorem, $4 + \dim\operatorname{Null}(A) = 8$, so $\dim\operatorname{Null}(A) = 4$.

---

:: role=check kp=rank-nullity id=rank-nullity-check-2b
? Find $\operatorname{rank}(A)$, given that

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} 2x_1 \\ x_1 \\ -x_1 \\ 0 \end{bmatrix} \;\middle|\; x_1 \in \mathbb{R} \right\}.$$

**Answer:** 3

**Solution:**
**Step:** The vectors in the null space have $4$ components, so $A$ has $n = 4$ columns. The null space is $x_1 (2, 1, -1, 0)$, a line spanned by one nonzero vector, so $\operatorname{nullity}(A) = 1$.
**Step:** By the theorem, $\operatorname{rank}(A) + 1 = 4$, so $\operatorname{rank}(A) = 3$.

---

## Using the theorem with other facts about $A$
:: role=tutorial kp=rank-nullity

The theorem often works together with two facts we already know about a **square** $n \times n$ matrix $A$. If $A$ is invertible, then $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$, so $\operatorname{Null}(A) = \{\mathbf{0}\}$ and the nullity is $0$. The reverse also holds: nullity $0$ means a pivot in every column, and then $A$ reduces to the identity. The next lesson collects these facts in one theorem. For now we only need one line: a square matrix is invertible exactly when its nullity is $0$, which by rank-nullity is when its rank is $n$.

---

## Example: which statements are true?
:: role=example kp=rank-nullity id=rank-nullity-sec3

Which of the following statements are true, given that $A$ is a $4 \times 4$ matrix and

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} x_1 \\ 0 \\ x_3 \\ x_1 + x_3 \end{bmatrix} \;\middle|\; x_1, x_3 \in \mathbb{R} \right\}?$$

I. $\operatorname{rank}(A) = 2$

II. $A$ is invertible

III. $\operatorname{Col}(A)$ is a $3$-dimensional subspace of $\mathbb{R}^4$

**Step 1: find the nullity.** Write the null space as $x_1(1, 0, 0, 1) + x_3(0, 0, 1, 1)$. The two vectors are independent, so $\operatorname{nullity}(A) = 2$.

**Step 2: find the rank.** $A$ has $n = 4$ columns, so $\operatorname{rank}(A) + 2 = 4$ and $\operatorname{rank}(A) = 2$.

**Step 3: statement I.** The rank is $2$, so statement I is true.

**Step 4: statement II.** A square matrix is invertible only when its nullity is $0$. Here the nullity is $2$, so $A$ is not invertible. Statement II is false.

**Step 5: statement III.** $\dim\operatorname{Col}(A) = \operatorname{rank}(A) = 2$, not $3$. Statement III is false.

**Step 6: answer.** Only statement I is true.

---

:: role=check kp=rank-nullity id=rank-nullity-check-3a
? Which of the following statements are true, given that $A$ is a $5 \times 5$ matrix with $4$ pivot columns?

I. $\operatorname{rank}(A) = 4$

II. $A$ is invertible

III. $\operatorname{nullity}(A) = 1$

1. I and III only
2. I and II only
3. III only
4. II only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** The rank is the number of pivot columns, so $\operatorname{rank}(A) = 4$ and statement I is true. $A$ has $5$ columns, so $\operatorname{nullity}(A) = 5 - 4 = 1$ and statement III is true.
**Step:** A square matrix is invertible only when its nullity is $0$. Here it is $1$, so statement II is false. So I and III are true: option 1.

---

:: role=check kp=rank-nullity id=rank-nullity-check-3b
? Which of the following statements are true, given that $A$ is a $3 \times 3$ matrix and

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} 0 \\ x_2 \\ 0 \end{bmatrix} \;\middle|\; x_2 \in \mathbb{R} \right\}?$$

I. $\operatorname{nullity}(A) = 1$

II. $\operatorname{rank}(A) = 1$

III. $A$ is not invertible

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The null space is $x_2(0, 1, 0)$, spanned by one nonzero vector, so $\operatorname{nullity}(A) = 1$ and statement I is true.
**Step:** $A$ has $3$ columns, so $\operatorname{rank}(A) = 3 - 1 = 2$, not $1$. Statement II is false. Since the nullity is not $0$, $A$ is not invertible, and statement III is true. So I and III: option 4.

---

## Example: what the rank says about $A\mathbf{x} = \mathbf{b}$
:: role=example kp=rank-nullity id=rank-nullity-sec4

Let $A$ be a $3 \times 5$ matrix with $\operatorname{rank}(A) = 3$. What can we say about the solutions of $A\mathbf{x} = \mathbf{b}$?

**Step 1: when is there a solution?** $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is in $\operatorname{Col}(A)$. Here $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^3$ with dimension $3$, so it is all of $\mathbb{R}^3$. Every $\mathbf{b}$ is reachable, so there is always a solution.

**Step 2: how many solutions?** $A$ has $5$ columns, so $\operatorname{nullity}(A) = 5 - 3 = 2$. Two solutions of the same system differ by a vector of $\operatorname{Null}(A)$, and $\operatorname{Null}(A)$ has nonzero vectors, so there are infinitely many solutions.

**Step 3: answer.** For every $\mathbf{b}$ in $\mathbb{R}^3$, the system has infinitely many solutions, with $2$ free parameters. In general: the rank equal to the number of rows $m$ means a solution always exists, and the nullity $0$ (rank equal to $n$) means there is never more than one.

---

:: role=check kp=rank-nullity id=rank-nullity-check-4a
? Let $A$ be a $4 \times 6$ matrix with $\operatorname{rank}(A) = 4$. The system $A\mathbf{x} = \mathbf{b}$ is consistent. How many free parameters does its general solution have?

**Answer:** 2

**Solution:**
**Step:** The general solution has as many free parameters as the nullity of $A$, because the solutions of $A\mathbf{x} = \mathbf{b}$ differ by vectors of $\operatorname{Null}(A)$.
**Step:** $A$ has $6$ columns, so $\operatorname{nullity}(A) = 6 - 4 = 2$. The general solution has $2$ free parameters.

---

:: role=check kp=rank-nullity id=rank-nullity-check-4b
? Let $A$ be a $5 \times 3$ matrix with $\operatorname{rank}(A) = 3$. Which of the following is true?

1. $A\mathbf{x} = \mathbf{b}$ has a solution for every $\mathbf{b}$ in $\mathbb{R}^5$
2. $A\mathbf{x} = \mathbf{b}$ has infinitely many solutions for some $\mathbf{b}$
3. $A\mathbf{x} = \mathbf{b}$ has at most one solution for every $\mathbf{b}$, and no solution for some $\mathbf{b}$
4. $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$
5. $A\mathbf{x} = \mathbf{0}$ has a nonzero solution

**Correct:** 3

**Solution:**
**Step:** $A$ has $3$ columns, so $\operatorname{nullity}(A) = 3 - 3 = 0$. So $A\mathbf{x} = \mathbf{0}$ has only the zero solution (option 5 is false), and no system $A\mathbf{x} = \mathbf{b}$ can have two solutions. Option 2 is false.
**Step:** The column space is a $3$-dimensional subspace of $\mathbb{R}^5$, so it is not all of $\mathbb{R}^5$. Some $\mathbf{b}$ have no solution, which rules out options 1 and 4. Option 3 is the only one left: at most one solution each time, and none for some $\mathbf{b}$.

---

# Lesson: recap
:: id=rank-nullity-recap minutes=4 title="Recap: the rank-nullity theorem"

## Rank-nullity in one minute
:: role=tutorial kp=rank-nullity

Every column of $A$ is a pivot column or a non-pivot column, so for a matrix with $n$ columns

$$\operatorname{rank}(A) + \operatorname{nullity}(A) = n.$$

Count columns, not rows. Turn a description into a number first: a basis of $\operatorname{Col}(A)$ with $k$ vectors gives the rank $k$, and a basis (or $k$ free parameters) of $\operatorname{Null}(A)$ gives the nullity $k$. A square matrix is invertible exactly when its nullity is $0$. For $A\mathbf{x} = \mathbf{b}$: a solution always exists when the rank equals the number of rows, and a solution is never repeated when the rank equals the number of columns.

**Fresh example.** If $\operatorname{Null}(A) = \operatorname{Span}\{(1, 1, 0), (0, 0, 1)\}$, then $A$ has $3$ columns and $\operatorname{nullity}(A) = 2$, so $\operatorname{rank}(A) = 3 - 2 = 1$.

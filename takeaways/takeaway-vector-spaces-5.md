## Welcome

Part 4 ended with two counts: the **pivots** give the dimension of $\operatorname{Col}(A)$, and the **free variables** give the dimension of $\operatorname{Null}(A)$. This lesson gives the two counts names, **rank** and **nullity**, and shows that they always add up to the number of columns. Then it uses them to answer the big exam question about a system $A\mathbf{x} = \mathbf{b}$: is there a solution, how many, and what do all of them look like?

Recap: $\operatorname{Col}(A)$ is the span of the columns of $A$, and $\operatorname{Null}(A)$ is the solution set of $A\mathbf{x} = \mathbf{0}$ (Part 3). A basis of $\operatorname{Col}(A)$ is the pivot columns of $A$, and a basis of $\operatorname{Null}(A)$ has one vector per free variable. The **dimension** of a subspace is the number of vectors in a basis (Part 4).

You will learn to:

- find the **rank** of a matrix, from a pivot count or by row reduction,
- find the **nullity** of a matrix,
- use the **rank–nullity theorem** to get one number from the other,
- decide from the rank whether $A\mathbf{x} = \mathbf{b}$ always has a solution, and whether it can have more than one,
- write the **complete solution** of $A\mathbf{x} = \mathbf{b}$ as a particular solution plus the null space,
- build new solutions from known ones, and solve related systems without row reduction.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| rank | hạng |
| nullity | số khuyết (số chiều của không gian nghiệm) |
| rank–nullity theorem | định lý hạng – số khuyết |
| homogeneous system | hệ thuần nhất |
| particular solution | nghiệm riêng |
| complete (general) solution | nghiệm tổng quát |
| consistent / inconsistent | có nghiệm / vô nghiệm |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Rank.** $\operatorname{rank}(A) = \dim \operatorname{Col}(A)$ = the number of **pivot columns** of $A$.
2. **Nullity.** $\operatorname{nullity}(A) = \dim \operatorname{Null}(A)$ = the number of **non-pivot columns** = the number of free variables.
3. **Rank–nullity theorem.** Every column is a pivot column or not, so for $A$ with $n$ columns: $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$.
4. **Existence.** $A\mathbf{x} = \mathbf{b}$ has a solution for **every** $\mathbf{b}$ exactly when the rank equals the number of **rows**.
5. **Structure.** If $\mathbf{x}_p$ is one solution of $A\mathbf{x} = \mathbf{b}$, then **all** solutions are $\mathbf{x}_p + \mathbf{n}$ with $\mathbf{n}$ in $\operatorname{Null}(A)$.
6. **Counting.** So a system has no solution, exactly one (nullity $0$), or infinitely many (nullity $> 0$). Never exactly two.

So the rank and the nullity, two numbers, decide most of what you can say about a system.

---

## Rank

The **rank** (hạng) of a matrix $A$ is the dimension of its column space:

$$\operatorname{rank}(A) = \dim \operatorname{Col}(A).$$

The pivot columns of $A$ are a basis of $\operatorname{Col}(A)$ (Part 4). So the rank is the **number of pivot columns** of $A$.

In an echelon form, each pivot sits in its own row and its own column. So the rank is also the number of **non-zero rows** of an echelon form. This gives two limits:

$$\operatorname{rank}(A) \le \text{number of rows} \quad\text{and}\quad \operatorname{rank}(A) \le \text{number of columns}.$$

**Example.** $\begin{bmatrix} 1 & 2 & 0 \\ 2 & 4 & 3 \\ 3 & 6 & 3 \end{bmatrix}$ reduces to $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$. The pivots are in columns $1$ and $3$, so the rank is $2$.

Some books write $r(A)$ for the rank. It is the same number.

---

## Check: Rank

? A $5 \times 9$ matrix $A$ has $6$ non-pivot columns. Find $\operatorname{rank}(A)$.

**Answer:** $3$

**Explain:** The rank is the number of pivot columns. Each of the $9$ columns either has a pivot or does not. $6$ do not, so $9 - 6 = 3$ do, and $\operatorname{rank}(A) = 3$. The $5$ rows are not needed, but they give a check: the rank cannot be more than $5$, and $3 \le 5$.

---

## Worked Example: Rank by Row Reduction

? Find the rank of $A = \begin{bmatrix} 1 & 2 & 0 \\ -2 & -3 & 1 \\ 3 & 5 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.

**Step:** Plan. $A$ is not in echelon form, so reduce it and count the pivots. It has $3$ columns, so the rank is at most $3$.

**Step:** Clear column $1$. $R_2 := R_2 + 2R_1$ gives $[0\ \ 1\ \ 1]$. $R_3 := R_3 - 3R_1$ gives $[0\ \ -1\ \ 1]$. Row $4$ is already $[0\ \ 1\ \ 2]$.

**Step:** Clear column $2$ with the $1$ in row $2$. $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 2]$. $R_4 := R_4 - R_2$ gives $[0\ \ 0\ \ 1]$.

**Step:** Clear column $3$. $R_4 := R_4 - \tfrac12 R_3$ gives $[0\ \ 0\ \ 0]$. The echelon form is

$$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$

**Step:** Count. There are three pivots ($1$, $1$, $2$), one in each column. One row became zero, but that does not lower the count of pivot columns.

**Answer:** $\operatorname{rank}(A) = 3$, the largest rank a matrix with $3$ columns can have.

---

## Check: Rank

? Find the rank of $A = \begin{bmatrix} 1 & 3 & 2 & 0 \\ 2 & 6 & 5 & 1 \\ 3 & 9 & 7 & 1 \end{bmatrix}$.

**Answer:** $2$

**Explain:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$. Column $2$ now has nothing below row $1$, so it has no pivot. The next pivot is the $1$ in column $3$, and $R_3 := R_3 - R_2$ gives a zero row. The pivots are in columns $1$ and $3$, so the rank is $2$.

---

## Check: Rank

? Which of the following matrices have rank $2$?

I. $S = \begin{bmatrix} 3 & 1 & 0 \\ 0 & 0 & 4 \\ 0 & 0 & 0 \end{bmatrix}$

II. $T = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 0 & 5 & 6 & 7 \\ 0 & 0 & 8 & 9 \end{bmatrix}$

III. $U = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$

1. None
2. I only
3. II only
4. I and III only
5. I, II and III

**Correct:** 4

**Explain:** All three are in echelon form, so the rank is the number of non-zero rows. $S$ has two (pivots $3$ and $4$), $T$ has three, and $U$ has two (pivots $2$ and $1$). So $S$ and $U$ have rank $2$, and $T$ has rank $3$. A zero row in $S$ does not stop it from having rank $2$; only the pivots count.

---

## Nullity

The **nullity** (số khuyết) of $A$ is the dimension of its null space:

$$\operatorname{nullity}(A) = \dim \operatorname{Null}(A).$$

A basis of $\operatorname{Null}(A)$ has one vector per free variable (Part 4). A free variable belongs to a column **without** a pivot. So the nullity is the **number of non-pivot columns** of $A$.

**Example.** $B = \begin{bmatrix} 2 & 4 & 1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$ has pivots in columns $1$ and $3$. Column $2$ has none, so $x_2$ is free. Solving $B\mathbf{x} = \mathbf{0}$ gives $x_3 = 0$ and $x_1 = -2x_2$, so $\operatorname{Null}(B)$ is the line $x_2(-2, 1, 0)$. One free variable, so $\operatorname{nullity}(B) = 1$.

**Nullity $0$.** If every column has a pivot, there is no free variable. Then $\operatorname{Null}(A) = \{\mathbf{0}\}$: the only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{x} = \mathbf{0}$.

---

## Check: Nullity

? A $4 \times 11$ matrix $A$ has $4$ pivot columns. Find $\operatorname{nullity}(A)$.

**Answer:** $7$

**Explain:** The nullity is the number of non-pivot columns. There are $11$ columns and $4$ of them have a pivot, so $11 - 4 = 7$ do not. So $A\mathbf{x} = \mathbf{0}$ has $7$ free variables, and a basis of $\operatorname{Null}(A)$ has $7$ vectors in $\mathbb{R}^{11}$.

---

## Check: Nullity

? A $5 \times 8$ matrix $A$ has $3$ non-pivot columns. Find $\operatorname{nullity}(A)$.

**Answer:** $3$

**Explain:** The nullity **is** the number of non-pivot columns, and the question gives it directly: $3$. Nothing needs to be subtracted. A common slip is to compute $8 - 3 = 5$: that counts the pivot columns, which is the rank, not the nullity.

---

## Check: Nullity

? Find the nullity of $A = \begin{bmatrix} 1 & 1 & 2 & 0 \\ 2 & 2 & 5 & 1 \\ 3 & 3 & 7 & 1 \end{bmatrix}$.

**Answer:** $2$

**Explain:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ gives a zero row. The echelon form has pivots in columns $1$ and $3$. Columns $2$ and $4$ have no pivot, so the nullity is $2$.

---

## The Rank–Nullity Theorem

When you reduce a matrix, every column is one of two kinds: it holds a pivot, or it does not. There is no third kind. So

$$(\text{pivot columns}) + (\text{non-pivot columns}) = (\text{all columns}).$$

The first count is the rank, and the second is the nullity. This is the **rank–nullity theorem**: if $A$ has $n$ columns, then

$$\operatorname{rank}(A) + \operatorname{nullity}(A) = n.$$

The theorem counts **columns**. The number of rows never appears in it.

Often the question does not give the rank or the nullity as a number. Turn the description into a number first:

- A basis of $\operatorname{Col}(A)$ with $k$ vectors: $\operatorname{rank}(A) = k$.
- A basis of $\operatorname{Null}(A)$ with $k$ vectors, or $\operatorname{Null}(A)$ written with $k$ free parameters: $\operatorname{nullity}(A) = k$.
- A vector of $\operatorname{Null}(A)$ has $n$ entries, one per **column** of $A$.

**Square matrices.** An $n \times n$ matrix is invertible exactly when $A\mathbf{x} = \mathbf{0}$ has only $\mathbf{x} = \mathbf{0}$, that is, when its nullity is $0$, that is, when its rank is $n$.

---

## Worked Example: Reading a Null Space

? $A$ is a $4 \times 4$ matrix with $\operatorname{Null}(A) = \left\{ \begin{pmatrix} x_1 \\ 0 \\ x_3 \\ x_1 + x_3 \end{pmatrix} : x_1, x_3 \in \mathbb{R} \right\}$. Which of these are true? I. $\operatorname{rank}(A) = 2$. II. $A$ is invertible. III. $\operatorname{Col}(A)$ is a $3$-dimensional subspace of $\mathbb{R}^4$.

**Step:** Split the null space vector by its parameters: $x_1(1, 0, 0, 1) + x_3(0, 0, 1, 1)$.

**Step:** The two vectors are not parallel, so they are independent and form a basis of $\operatorname{Null}(A)$. So $\operatorname{nullity}(A) = 2$.

**Step:** The null space vectors have $4$ entries, so $A$ has $n = 4$ columns. By rank–nullity, $\operatorname{rank}(A) + 2 = 4$, so $\operatorname{rank}(A) = 2$. Statement I is true.

**Step:** A square matrix is invertible only when its nullity is $0$. Here it is $2$, so statement II is false.

**Step:** $\dim \operatorname{Col}(A) = \operatorname{rank}(A) = 2$, not $3$. Statement III is false.

**Answer:** Only statement I is true.

---

## Check: The Rank–Nullity Theorem

? A $9 \times 5$ matrix $A$ has $\operatorname{nullity}(A) = 2$. Find $\operatorname{rank}(A)$.

**Answer:** $3$

**Explain:** The theorem uses the number of columns, $n = 5$. The $9$ counts rows, so ignore it. Then $\operatorname{rank}(A) + 2 = 5$, and $\operatorname{rank}(A) = 3$. This is possible: $3$ is at most $5$ columns and at most $9$ rows.

---

## Check: The Rank–Nullity Theorem

? Find $\operatorname{rank}(A)$, given that $\operatorname{Null}(A) = \left\{ \begin{pmatrix} 2x_1 \\ x_1 \\ -x_1 \\ 0 \end{pmatrix} : x_1 \in \mathbb{R} \right\}$.

**Answer:** $3$

**Explain:** The null space vectors have $4$ entries, so $A$ has $n = 4$ columns. The null space is $x_1(2, 1, -1, 0)$, a line spanned by one non-zero vector, so $\operatorname{nullity}(A) = 1$. By the theorem, $\operatorname{rank}(A) = 4 - 1 = 3$.

---

## Check: The Rank–Nullity Theorem

? $A$ is a $5 \times 5$ matrix with $4$ pivot columns. Which of these are true? I. $\operatorname{rank}(A) = 4$. II. $A$ is invertible. III. $\operatorname{nullity}(A) = 1$.

1. II only
2. I and III only
3. III only
4. I and II only
5. I, II and III

**Correct:** 2

**Explain:** The rank is the number of pivot columns, so $\operatorname{rank}(A) = 4$: statement I is true. $A$ has $5$ columns, so $\operatorname{nullity}(A) = 5 - 4 = 1$: statement III is true. A square matrix is invertible only when its nullity is $0$, so statement II is false.

---

## What the Rank Says About $A\mathbf{x} = \mathbf{b}$

Let $A$ be an $m \times n$ matrix ($m$ rows, $n$ columns) with rank $r$.

**Existence.** $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is in $\operatorname{Col}(A)$ (Part 3). $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^m$ of dimension $r$. It is all of $\mathbb{R}^m$ exactly when $r = m$. So:

- $r = m$ (a pivot in every **row**): a solution for **every** $\mathbf{b}$.
- $r < m$: **no** solution for some $\mathbf{b}$.

**Uniqueness.** You will see on the next cards that two solutions differ by a vector of $\operatorname{Null}(A)$. So:

- $r = n$ (a pivot in every **column**, nullity $0$): **at most one** solution.
- $r < n$ (nullity $> 0$): when there is a solution, there are **infinitely many**, with $n - r$ free parameters.

Rows decide existence. Columns decide uniqueness.

---

## Worked Example: Rank and the Number of Solutions

? Let $A$ be a $3 \times 5$ matrix with $\operatorname{rank}(A) = 3$. What can you say about the solutions of $A\mathbf{x} = \mathbf{b}$?

**Step:** Read the sizes: $m = 3$ rows, $n = 5$ columns, rank $r = 3$.

**Step:** Existence. $r = m = 3$, so $\operatorname{Col}(A)$ is a $3$-dimensional subspace of $\mathbb{R}^3$. That is all of $\mathbb{R}^3$. So every $\mathbf{b}$ in $\mathbb{R}^3$ has a solution.

**Step:** Uniqueness. $\operatorname{nullity}(A) = n - r = 5 - 3 = 2$. The null space has non-zero vectors, so a solution is never alone.

**Answer:** For every $\mathbf{b}$ in $\mathbb{R}^3$, the system has infinitely many solutions, with $2$ free parameters.

---

## Check: Rank and $A\mathbf{x} = \mathbf{b}$

? Let $A$ be a $5 \times 3$ matrix with $\operatorname{rank}(A) = 3$. Which statement is true?

1. $A\mathbf{x} = \mathbf{b}$ has a solution for every $\mathbf{b}$ in $\mathbb{R}^5$.
2. $A\mathbf{x} = \mathbf{b}$ has infinitely many solutions for some $\mathbf{b}$.
3. $A\mathbf{x} = \mathbf{b}$ has at most one solution for every $\mathbf{b}$, and no solution for some $\mathbf{b}$.
4. $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.
5. $A\mathbf{x} = \mathbf{0}$ has a non-zero solution.

**Correct:** 3

**Explain:** $r = n = 3$, so the nullity is $0$: never more than one solution, which rules out options 2 and 5. But $r = 3 < m = 5$, so $\operatorname{Col}(A)$ is a $3$-dimensional subspace of $\mathbb{R}^5$, not all of it. Some $\mathbf{b}$ have no solution, which rules out options 1 and 4.

---

## Check: Rank and $A\mathbf{x} = \mathbf{b}$

? Let $A$ be a $4 \times 6$ matrix with $\operatorname{rank}(A) = 4$. The system $A\mathbf{x} = \mathbf{b}$ is consistent. How many free parameters does its general solution have?

**Answer:** $2$

**Explain:** The number of free parameters is the nullity, because the solutions differ by vectors of $\operatorname{Null}(A)$. $A$ has $6$ columns, so $\operatorname{nullity}(A) = 6 - 4 = 2$. (Here $r = m = 4$, so the system is in fact consistent for every $\mathbf{b}$.)

---

## Every Solution Is One Solution Plus the Null Space

A system $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \ne \mathbf{0}$ is **inhomogeneous**. Its partner $A\mathbf{x} = \mathbf{0}$ is **homogeneous** (hệ thuần nhất), and its solutions are $\operatorname{Null}(A)$.

Suppose $\mathbf{x}_p$ is **one** solution of $A\mathbf{x} = \mathbf{b}$. It is called a **particular solution** (nghiệm riêng). Two facts follow:

- If $\mathbf{n}$ is in $\operatorname{Null}(A)$, then $\mathbf{x}_p + \mathbf{n}$ is a solution: $A(\mathbf{x}_p + \mathbf{n}) = \mathbf{b} + \mathbf{0} = \mathbf{b}$.
- If $\mathbf{x}$ is any solution, then $\mathbf{x} - \mathbf{x}_p$ is in $\operatorname{Null}(A)$: $A(\mathbf{x} - \mathbf{x}_p) = \mathbf{b} - \mathbf{b} = \mathbf{0}$.

So the solution set is

$$\{\mathbf{x}_p + \mathbf{n} : \mathbf{n} \in \operatorname{Null}(A)\}.$$

It is the null space, **shifted** so that it passes through $\mathbf{x}_p$. If $\operatorname{Null}(A)$ is a line through the origin, the solutions form a parallel line. If $\operatorname{Null}(A) = \{\mathbf{0}\}$, there is exactly one solution.

The solution set is **not** a subspace when $\mathbf{b} \ne \mathbf{0}$: it does not contain $\mathbf{0}$, because $A\mathbf{0} = \mathbf{0} \ne \mathbf{b}$.

---

## The Recipe: The Complete Solution

The **complete solution** (nghiệm tổng quát) of $A\mathbf{x} = \mathbf{b}$ lists every solution. To find it:

1. Reduce $[A \mid \mathbf{b}]$. If a row reads $[0\ \ \cdots\ \ 0 \mid c]$ with $c \ne 0$, there is **no solution**. Stop.
2. **Particular solution:** set every free variable to $0$ and solve for the basic variables. This is $\mathbf{x}_p$.
3. **Special solutions:** solve $A\mathbf{x} = \mathbf{0}$ (same rows, right side $0$). Set one free variable to $1$ and the others to $0$. This gives one vector $\mathbf{n}_i$ per free variable: the basis of $\operatorname{Null}(A)$ from Part 4.
4. Write $\mathbf{x} = \mathbf{x}_p + t_1\mathbf{n}_1 + t_2\mathbf{n}_2 + \cdots$, with one parameter per free variable.

**How to enter it.** In the checks, you type $\mathbf{x}_p, \mathbf{n}_1, \mathbf{n}_2, \dots$ as the **columns of one matrix**, in that order.

---

## Worked Example: The Complete Solution

? Find the complete solution of $A\mathbf{x} = \mathbf{b}$ for $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 1 & -1 \\ 2 & 4 & 1 & 5 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 4 \\ 1 \\ 9 \end{pmatrix}$.

**Step:** Reduce $[A \mid \mathbf{b}]$. $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ -1 \mid 1]$.

**Step:** $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0\ \ 0 \mid 0]$. The right side is $0$, so there is no contradiction: the system is consistent. The rows left are $[1\ \ 2\ \ 0\ \ 3 \mid 4]$ and $[0\ \ 0\ \ 1\ \ -1 \mid 1]$.

**Step:** The pivots are in columns $1$ and $3$, so $x_2$ and $x_4$ are free.

**Step:** Particular solution: put $x_2 = x_4 = 0$. The rows give $x_1 = 4$ and $x_3 = 1$. So $\mathbf{x}_p = (4, 0, 1, 0)$.

**Step:** Special solutions: with right side $0$, the rows say $x_1 = -2x_2 - 3x_4$ and $x_3 = x_4$. Take $x_2 = 1, x_4 = 0$: $\mathbf{n}_1 = (-2, 1, 0, 0)$. Take $x_2 = 0, x_4 = 1$: $\mathbf{n}_2 = (-3, 0, 1, 1)$.

**Step:** Check with the third original equation. On $\mathbf{x}_p$: $2 \cdot 4 + 0 + 1 + 0 = 9 = b_3$ ✓. On $\mathbf{n}_2$: $-6 + 0 + 1 + 5 = 0$ ✓.

**Answer:** $\mathbf{x} = \begin{pmatrix} 4 \\ 0 \\ 1 \\ 0 \end{pmatrix} + s\begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix} + t\begin{pmatrix} -3 \\ 0 \\ 1 \\ 1 \end{pmatrix}$, entered as $\begin{pmatrix} 4 & -2 & -3 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 1 \end{pmatrix}$.

---

## Check: The Complete Solution

? Solve $A\mathbf{x} = \mathbf{b}$ for $A = \begin{bmatrix} 1 & 1 & 0 & 2 \\ 0 & 1 & 1 & 1 \\ 1 & 2 & 1 & 3 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 3 \\ 2 \\ 5 \end{pmatrix}$. Write the complete solution as $\mathbf{x} = \mathbf{x}_p + s\,\mathbf{n}_1 + t\,\mathbf{n}_2$ with $s = x_3$, $t = x_4$, and $\mathbf{x}_p$ with both free variables $0$. Enter $\mathbf{x}_p, \mathbf{n}_1, \mathbf{n}_2$ as the columns of one matrix.

**Answer:** $\begin{pmatrix} 1 & 1 & -1 \\ 2 & -1 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$

**Explain:** $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 1\ \ 1 \mid 2]$, and $R_3 := R_3 - R_2$ gives a zero row, so the system is consistent. $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ -1\ \ 1 \mid 1]$. So $x_1 = 1 + x_3 - x_4$ and $x_2 = 2 - x_3 - x_4$. With $x_3 = x_4 = 0$: $\mathbf{x}_p = (1, 2, 0, 0)$. The special solutions are $(1, -1, 1, 0)$ and $(-1, -1, 0, 1)$.

---

## Check: The Complete Solution

? Let $A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 5 \\ 3 & 4 & 7 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix}$. How many solutions does $A\mathbf{x} = \mathbf{b}$ have?

1. None
2. Exactly one
3. Infinitely many, forming a line
4. Infinitely many, forming a plane
5. Infinitely many, forming all of $\mathbb{R}^3$

**Correct:** 1

**Explain:** Step 1 of the recipe: reduce $[A \mid \mathbf{b}]$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1 \mid 0]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ 1 \mid 1]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0 \mid 1]$, which says $0 = 1$. No solution. The reason: row $3$ of $A$ is row $1$ plus row $2$, but $b_3 = 4$ is not $b_1 + b_2 = 3$.

---

## New Solutions From Known Ones

The fact "two solutions differ by a null-space vector" works without knowing $A$.

Suppose $A\mathbf{x}_1 = \mathbf{b}$ and $A\mathbf{x}_2 = \mathbf{b}$. For any numbers $c_1, c_2$:

$$A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1\mathbf{b} + c_2\mathbf{b} = (c_1 + c_2)\,\mathbf{b}.$$

So only the **sum of the coefficients** matters (with $\mathbf{b} \ne \mathbf{0}$):

- Sum $= 1$: the vector solves $A\mathbf{x} = \mathbf{b}$. Example: $3\mathbf{x}_1 - 2\mathbf{x}_2$.
- Sum $= 0$: the vector solves $A\mathbf{x} = \mathbf{0}$, so it is in $\operatorname{Null}(A)$. Example: $\mathbf{x}_1 - \mathbf{x}_2$.
- Any other sum $c$: the vector solves $A\mathbf{x} = c\,\mathbf{b}$. Example: $\mathbf{x}_1 + \mathbf{x}_2$ solves $A\mathbf{x} = 2\mathbf{b}$.

The same rule works for three or more solutions.

---

## Check: New Solutions From Known Ones

? The vectors $\mathbf{x}_1$ and $\mathbf{x}_2$ both solve $A\mathbf{x} = \mathbf{b}$, with $\mathbf{b} \ne \mathbf{0}$. For some number $k$, $A(5\mathbf{x}_1 - 4\mathbf{x}_2) = k\,\mathbf{b}$. Find $k$.

**Answer:** $1$

**Explain:** $A(5\mathbf{x}_1 - 4\mathbf{x}_2) = 5A\mathbf{x}_1 - 4A\mathbf{x}_2 = 5\mathbf{b} - 4\mathbf{b} = \mathbf{b}$. So $k = 1$, the sum of the coefficients $5 + (-4)$. This means $5\mathbf{x}_1 - 4\mathbf{x}_2$ is itself a solution of $A\mathbf{x} = \mathbf{b}$.

---

## Check: New Solutions From Known Ones

? The vectors $\mathbf{x}_1 \ne \mathbf{x}_2$ both solve $A\mathbf{x} = \mathbf{b}$, with $\mathbf{b} \ne \mathbf{0}$. Which vector must also solve $A\mathbf{x} = \mathbf{b}$?

1. $\mathbf{x}_1 + \mathbf{x}_2$
2. $\mathbf{x}_1 - \mathbf{x}_2$
3. $2\mathbf{x}_1 + \mathbf{x}_2$
4. $\tfrac12\mathbf{x}_1$
5. $2\mathbf{x}_1 - \mathbf{x}_2$

**Correct:** 5

**Explain:** Add the coefficients. Option 5: $2 - 1 = 1$, so $A(2\mathbf{x}_1 - \mathbf{x}_2) = \mathbf{b}$. The others give $2\mathbf{b}$ (option 1), $\mathbf{0}$ (option 2), $3\mathbf{b}$ (option 3) and $\tfrac12\mathbf{b}$ (option 4), and none of these is $\mathbf{b}$ when $\mathbf{b} \ne \mathbf{0}$. Option 2 does solve $A\mathbf{x} = \mathbf{0}$.

---

## Related Systems Without Row Reduction

Suppose you know the complete solution $\mathbf{x}_p + \operatorname{Null}(A)$ of $A\mathbf{x} = \mathbf{b}$. Then you can read off the solutions of related systems:

- **$A\mathbf{y} = c\,\mathbf{b}$** ($c \ne 0$). $A(c\,\mathbf{x}_p) = c\,\mathbf{b}$, so the particular solution is $c\,\mathbf{x}_p$. The matrix is still $A$, so the null space part stays the same.
- **$[A\ \ A]\begin{pmatrix} \mathbf{y} \\ \mathbf{y} \end{pmatrix} = \mathbf{b}$.** The left side is $A\mathbf{y} + A\mathbf{y} = 2A\mathbf{y}$. So this is $A\mathbf{y} = \tfrac12\mathbf{b}$, with particular solution $\tfrac12\mathbf{x}_p$.
- **$\begin{bmatrix} A \\ A \end{bmatrix}\mathbf{y} = \begin{pmatrix} \mathbf{b} \\ \mathbf{b} \end{pmatrix}$.** This says $A\mathbf{y} = \mathbf{b}$ twice. The second copy adds nothing, so the solutions are the same as for $A\mathbf{x} = \mathbf{b}$.

The method: write the new system as $A\mathbf{y} = (\text{number})\,\mathbf{b}$, scale $\mathbf{x}_p$ by that number, and keep the null space.

---

## Check: Related Systems

? The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x}_p + t\,\mathbf{n}$ with $\mathbf{x}_p = (1, 3, -1)$ and $\mathbf{n} = (1, 0, 2)$. Find the complete solution of $A\mathbf{y} = -2\mathbf{b}$, written as $\mathbf{y}_p + t\,\mathbf{n}$. Enter $\mathbf{y}_p$ and $\mathbf{n}$ as the columns of one matrix.

**Answer:** $\begin{pmatrix} -2 & 1 \\ -6 & 0 \\ 2 & 2 \end{pmatrix}$

**Explain:** For $A\mathbf{y} = c\,\mathbf{b}$ the particular solution is $c\,\mathbf{x}_p$. Here $c = -2$, so $\mathbf{y}_p = -2(1, 3, -1) = (-2, -6, 2)$. The matrix is still $A$, so $\mathbf{n} = (1, 0, 2)$ does not change. A common slip is to scale $\mathbf{n}$ as well; that is harmless but not needed.

---

## None, One or Infinitely Many

Put the pieces together. For an $m \times n$ matrix $A$ of rank $r$:

- **No solution:** reduction gives a row $[0\ \ \cdots\ \ 0 \mid c]$ with $c \ne 0$. This can happen only when $r < m$. A homogeneous system $A\mathbf{x} = \mathbf{0}$ is never in this case, because $\mathbf{x} = \mathbf{0}$ works.
- **Exactly one:** the system is consistent and $r = n$ (nullity $0$).
- **Infinitely many:** the system is consistent and $r < n$, with $n - r$ free parameters.

There is no fourth case. Two different solutions $\mathbf{x}_1, \mathbf{x}_2$ already give a whole line of them, $\mathbf{x}_1 + t(\mathbf{x}_1 - \mathbf{x}_2)$.

When the matrix has a parameter $k$, reduce with $k$ inside and look at the last row.

---

## Worked Example: A System With a Parameter

? For which $k$ does $A\mathbf{x} = \mathbf{b}$ have no solution, exactly one, or infinitely many, where $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 3 \\ 3 & 7 & k \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 3 \\ 5 \end{pmatrix}$?

**Step:** Reduce $[A \mid \mathbf{b}]$ with $k$ inside. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1 \mid 1]$.

**Step:** $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ k - 3 \mid 2]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ k - 4 \mid 1]$.

**Step:** The last row says $(k - 4)\,x_3 = 1$. If $k \ne 4$, then $x_3 = \tfrac{1}{k - 4}$, every column has a pivot, and there is exactly one solution.

**Step:** If $k = 4$, the last row is $[0\ \ 0\ \ 0 \mid 1]$, which says $0 = 1$. No solution.

**Step:** Infinitely many would need the last row to be $[0\ \ 0\ \ 0 \mid 0]$. Its right side is always $1$, so this never happens.

**Answer:** No solution for $k = 4$; exactly one solution for every $k \ne 4$; never infinitely many.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets and practice test. Before you compute, decide which tool the question needs:

1. **Rank or nullity of a given matrix:** reduce, then count pivot columns (rank) or non-pivot columns (nullity).
2. **One number from the other:** rank $+$ nullity $=$ number of **columns**.
3. **Existence and uniqueness:** compare the rank with the number of rows (existence) and of columns (uniqueness).
4. **Complete solution:** reduce $[A \mid \mathbf{b}]$, then $\mathbf{x}_p$ (free variables $0$) plus one special solution per free variable.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #69.** A matrix $A$ of size $6 \times 8$ has $4$ pivot columns. Find $\dim \operatorname{Null}(A)$.

**Answer:** $4$

**Explain:** The rank is the number of pivot columns, so $r(A) = 4$. $A$ has $8$ columns, so $\dim \operatorname{Null}(A) = 8 - 4 = 4$. The $6$ rows play no part. The first half of the exercise, the rank, is also $4$.

---

## Check: Exam Warm-up

? **From Algebra Practice Test WS19/20 Q3(b).** Find the nullity of $A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$.

**Answer:** $2$

**Explain:** Swap $R_1$ and $R_2$ to get the pivot $2$ on top. Row $3$ is $-2$ times the new row $1$, so $R_3 := R_3 + 2R_1$ gives a zero row. Column $2$ has nothing below row $1$, so it has no pivot. Swap to bring $[0\ \ 0\ \ 2\ \ -3\ \ 0]$ up: the echelon form has rows $[2\ \ 1\ \ -2\ \ 0\ \ 0]$, $[0\ \ 0\ \ 2\ \ -3\ \ 0]$, $[0\ \ 0\ \ 0\ \ 3\ \ 1]$ and a zero row. Pivots in columns $1$, $3$, $4$; columns $2$ and $5$ have none. So the nullity is $2$ (and the rank is $3$).

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #45(c).** Solve $A\mathbf{x} = \mathbf{b}$ for $A = \begin{bmatrix} 1 & 3 & -2 & 2 \\ -1 & -2 & -1 & -1 \\ -1 & -5 & 8 & -3 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 0 \\ 3 \end{pmatrix}$. Write the complete solution as $\mathbf{x}_p + t\,\mathbf{n}$, with $t$ the free variable and $\mathbf{x}_p$ with $t = 0$. Enter $\mathbf{x}_p$ and $\mathbf{n}$ as the columns of one matrix.

**Answer:** $\begin{pmatrix} 4 & -7 \\ -5 & 3 \\ 0 & 1 \\ 6 & 0 \end{pmatrix}$

**Explain:** $R_2 := R_2 + R_1$ gives $[0\ \ 1\ \ -3\ \ 1 \mid 1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ -2\ \ 6\ \ -1 \mid 4]$; then $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 0\ \ 1 \mid 6]$. So $x_4 = 6$, and $x_3 = t$ is free. Back-substitute: $x_2 = 1 + 3t - 6 = -5 + 3t$, and $x_1 = 1 - 3x_2 + 2t - 2 \cdot 6 = 4 - 7t$. So $\mathbf{x} = (4, -5, 0, 6) + t(-7, 3, 1, 0)$. The rank is $3$ and the nullity is $1$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #49(c).** Let $A$ be an $m \times n$ matrix of rank $r$. Suppose $A\mathbf{x} = \mathbf{b}$ has exactly one solution for some $\mathbf{b}$, and no solution for other $\mathbf{b}$. Which relation is guaranteed?

1. $r = m < n$
2. $r = m = n$
3. $r < m$ and $r < n$
4. $r < n < m$
5. $r = n < m$

**Correct:** 5

**Explain:** Exactly one solution means $\operatorname{Null}(A) = \{\mathbf{0}\}$ (another null-space vector would give a second solution). So the nullity is $0$ and $r = n$. No solution for some $\mathbf{b}$ means $\operatorname{Col}(A) \ne \mathbb{R}^m$, so $r < m$. Together: $r = n < m$. Example: a $3 \times 2$ matrix of rank $2$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #48.** The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x}_p + t\,\mathbf{n}$ with $\mathbf{x}_p = (4, -2, 6)$ and $\mathbf{n} = (1, 0, -1)$. Find the complete solution of $[A\ \ A]\begin{pmatrix} \mathbf{y} \\ \mathbf{y} \end{pmatrix} = \mathbf{b}$, written as $\mathbf{y}_p + t\,\mathbf{n}$. Enter $\mathbf{y}_p$ and $\mathbf{n}$ as the columns of one matrix.

**Answer:** $\begin{pmatrix} 2 & 1 \\ -1 & 0 \\ 3 & -1 \end{pmatrix}$

**Explain:** The left side is $A\mathbf{y} + A\mathbf{y} = 2A\mathbf{y}$, so the system is $A\mathbf{y} = \tfrac12\mathbf{b}$. Its particular solution is $\tfrac12\mathbf{x}_p = (2, -1, 3)$, and the null space of $A$ is unchanged. Check: $2A\mathbf{y}_p = A\mathbf{x}_p = \mathbf{b}$ ✓. Keeping $\mathbf{x}_p$ unchanged would solve $2A\mathbf{y} = 2\mathbf{b}$ instead.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Rank:** $\operatorname{rank}(A) = \dim \operatorname{Col}(A)$ = number of pivot columns = number of non-zero rows of an echelon form. At most the number of rows and of columns.
- **Nullity:** $\operatorname{nullity}(A) = \dim \operatorname{Null}(A)$ = number of non-pivot columns = number of free variables.
- **Rank–nullity:** $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, the number of **columns**. A square $A$ is invertible ⇔ nullity $0$ ⇔ rank $n$.
- **Existence:** a solution for every $\mathbf{b}$ ⇔ $r = m$ (rows). **Uniqueness:** at most one solution ⇔ $r = n$ (columns).
- **Structure:** all solutions of $A\mathbf{x} = \mathbf{b}$ are $\mathbf{x}_p + \mathbf{n}$, $\mathbf{n} \in \operatorname{Null}(A)$. Recipe: reduce $[A \mid \mathbf{b}]$; $\mathbf{x}_p$ with free variables $0$; one special solution per free variable.
- **Combinations:** $A(\sum c_i\mathbf{x}_i) = (\sum c_i)\,\mathbf{b}$. Sum $1$: a solution; sum $0$: a null-space vector.
- **Related systems:** $A\mathbf{y} = c\,\mathbf{b}$ → $c\,\mathbf{x}_p$, same null space; $[A\ A]$ → $\tfrac12\mathbf{x}_p$; stacked $\begin{bmatrix} A \\ A \end{bmatrix}$ → unchanged.
- **Counting:** none, exactly one or infinitely many; never two.

Next up: **Vector Spaces, Part 6: Abstract Vector Spaces.** Polynomials, matrices and sequences behave like vectors too, and every idea so far (subspace, span, independence, basis) works for them.

---

## Check: Final

? $A$ is a $3 \times 5$ matrix. The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x}_p + s\,\mathbf{n}_1 + t\,\mathbf{n}_2$, with $\mathbf{n}_1, \mathbf{n}_2$ independent. Which statement is correct?

1. $\operatorname{nullity}(A) = 2$, $\operatorname{rank}(A) = 3$, and $A\mathbf{x} = \mathbf{c}$ has a solution for every $\mathbf{c}$ in $\mathbb{R}^3$.
2. $\operatorname{nullity}(A) = 2$ and $\operatorname{rank}(A) = 2$.
3. $\operatorname{nullity}(A) = 3$ and $\operatorname{rank}(A) = 2$.
4. $\operatorname{nullity}(A) = 2$, $\operatorname{rank}(A) = 3$, and $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$.
5. $\operatorname{rank}(A) = 3$, and $A\mathbf{x} = \mathbf{b}$ has exactly one solution.

**Correct:** 1

**Explain:** The special solutions $\mathbf{n}_1, \mathbf{n}_2$ are a basis of $\operatorname{Null}(A)$, so the nullity is $2$. $A$ has $5$ columns, so the rank is $5 - 2 = 3$. That equals the number of rows, so $\operatorname{Col}(A) = \mathbb{R}^3$ and every $\mathbf{c}$ has a solution. Option 4 is false: $\mathbf{n}_1$ is a non-zero solution of $A\mathbf{x} = \mathbf{0}$. Option 5 is false: there are two free parameters, so infinitely many solutions.

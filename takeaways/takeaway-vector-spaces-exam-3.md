## Welcome

This is the third of three **exam sets** for the Vector Spaces series. It collects Dr. Tran's exercise-sheet and exam questions on **rank and nullity**, the **solutions of $A\mathbf{x} = \mathbf{b}$** and **abstract vector spaces** (Parts 5–6 of the series), each with a full worked solution.

Every question is cited, so you can find it on your sheet: **"Linear Algebra" #n** is the exercise sheet; **Practice Test WS19/20**, **Midterm WS23/24** and **Final Exam WS20/21** are past papers.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has three sections: rank and nullity (7 questions), solutions of $A\mathbf{x} = \mathbf{b}$ (5) and abstract vector spaces (7). Each section starts with a one-card reminder of the method.

---

## Section 1: Rank and Nullity

For an $m \times n$ matrix $A$ ($m$ rows, $n$ columns):

- $\operatorname{rank}(A)$ = number of pivot columns = $\dim \operatorname{Col}(A)$.
- $\operatorname{nullity}(A)$ = number of free variables = $\dim \operatorname{Null}(A)$.
- **Rank–nullity:** $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$.
- **Existence:** a solution for every $\mathbf{b}$ ⇔ $r = m$. **Uniqueness:** never two solutions ⇔ $r = n$.

**Transpose.** The pivots of $A$ also count the independent **rows**, so $\operatorname{rank}(A^T) = \operatorname{rank}(A)$. The row space $\operatorname{Col}(A^T)$ has dimension $r$, and rank–nullity for $A^T$ (which has $m$ columns) gives $\dim \operatorname{Null}(A^T) = m - r$.

---

## Linear Algebra #45(a)

? Let $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 2 & 0 & 0 \end{bmatrix}$. Find the rank of $A$ and the free variables of $A\mathbf{x} = \mathbf{0}$. Then find the complete solution of $A\mathbf{x} = (1, 0, 3)$.

**Step:** Reduce $[A \mid \mathbf{b}]$. $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 0\ \ -1 \mid 2]$. The rows are now in echelon form, with pivots in columns $1$, $2$ and $4$.

**Step:** Three pivots, so $\operatorname{rank}(A) = 3$. Column $3$ has no pivot: $x_3$ is the free variable, and the nullity is $4 - 3 = 1$. No row says $0 = c \ne 0$, so the system is consistent.

**Step:** Back-substitute with $x_3 = t$: row $3$ gives $x_4 = -2$; row $2$ gives $x_2 = -t$; row $1$ gives $x_1 = 1 - 2x_2 - x_4 = 1 + 2t + 2 = 3 + 2t$.

**Step:** Split: $\mathbf{x} = (3 + 2t,\ -t,\ t,\ -2) = (3, 0, 0, -2) + t(2, -1, 1, 0)$. Check row $3$ of $A$ on $\mathbf{x}_p$: $3 + 0 + 0 + 0 = 3$ ✓.

**Answer:** $\operatorname{rank}(A) = 3$, free variable $x_3$. $\mathbf{x} = (3, 0, 0, -2) + t(2, -1, 1, 0)$.

---

## Linear Algebra #45(b)

? Let $A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$. Find the rank of $A$ and the free variables of $A\mathbf{x} = \mathbf{0}$. Then solve $A\mathbf{x} = (1, 0, 3)$.

**Step:** Reduce $[A \mid \mathbf{b}]$. $R_2 := R_2 - 4R_1$ gives $[0\ \ -3\ \ -6 \mid -4]$. $R_3 := R_3 - 7R_1$ gives $[0\ \ -6\ \ -12 \mid -4]$.

**Step:** $R_3 := R_3 - 2R_2$ gives $[0\ \ 0\ \ 0 \mid 4]$. On the left the pivots are in columns $1$ and $2$: $\operatorname{rank}(A) = 2$, and $x_3$ is free (nullity $1$).

**Step:** The last row says $0 = 4$. So $A\mathbf{x} = (1, 0, 3)$ has **no solution**. Reason: row $3$ of $A$ is $2 \cdot (\text{row } 2) - (\text{row } 1)$, but $b_3 = 3 \ne 2b_2 - b_1 = -1$.

**Step:** For completeness, $\operatorname{Null}(A)$: from $-3x_2 - 6x_3 = 0$, $x_2 = -2x_3$, and $x_1 = -2x_2 - 3x_3 = x_3$. So $\operatorname{Null}(A)$ is the line through $(1, -2, 1)$.

**Answer:** $\operatorname{rank}(A) = 2$, free variable $x_3$. $A\mathbf{x} = (1, 0, 3)$ has no solution.

---

## Linear Algebra #45(c), (d)

? Find the rank and the complete solution of $A\mathbf{x} = (1, 0, 3)$ for (c) $A = \begin{bmatrix} 1 & 3 & -2 & 2 \\ -1 & -2 & -1 & -1 \\ -1 & -5 & 8 & -3 \end{bmatrix}$ and (d) $A = \begin{bmatrix} 1 & 2 & 1 & 2 \\ 1 & 1 & 4 & 0 \\ -1 & -1 & -4 & 1 \end{bmatrix}$.

**Step:** (c) $R_2 + R_1$ gives $[0\ \ 1\ \ -3\ \ 1 \mid 1]$, $R_3 + R_1$ gives $[0\ \ -2\ \ 6\ \ -1 \mid 4]$, then adding $2R_2$ gives $[0\ \ 0\ \ 0\ \ 1 \mid 6]$. Pivots in columns $1, 2, 4$: rank $3$, free $x_3 = t$.

**Step:** (c) $x_4 = 6$; $x_2 = 1 + 3t - 6 = -5 + 3t$; $x_1 = 1 - 3x_2 + 2t - 12 = 4 - 7t$. So $\mathbf{x} = (4, -5, 0, 6) + t(-7, 3, 1, 0)$.

**Step:** (d) $R_2 - R_1$ gives $[0\ \ -1\ \ 3\ \ -2 \mid -1]$, $R_3 + R_1$ gives $[0\ \ 1\ \ -3\ \ 3 \mid 4]$, and adding these two rows gives $[0\ \ 0\ \ 0\ \ 1 \mid 3]$. Pivots in columns $1, 2, 4$: rank $3$, free $x_3 = t$.

**Step:** (d) $x_4 = 3$; $-x_2 + 3t - 6 = -1$ gives $x_2 = -5 + 3t$; $x_1 = 1 - 2x_2 - t - 6 = 5 - 7t$. So $\mathbf{x} = (5, -5, 0, 3) + t(-7, 3, 1, 0)$. Check row $2$ on $\mathbf{x}_p$: $5 - 5 + 0 + 0 = 0$ ✓.

**Answer:** (c) rank $3$; $\mathbf{x} = (4, -5, 0, 6) + t(-7, 3, 1, 0)$. (d) rank $3$; $\mathbf{x} = (5, -5, 0, 3) + t(-7, 3, 1, 0)$.

---

## Linear Algebra #60

? (a) For which $c$ and $d$ does $A = \begin{bmatrix} 1 & 2 & 5 & 0 & 5 \\ 0 & 0 & c & 2 & 2 \\ 0 & 0 & 0 & d & 2 \end{bmatrix}$ have rank $2$? (b) For which $c$ and $d$ does $U = \begin{bmatrix} c & d \\ d & c \end{bmatrix}$ have rank $2$?

**Step:** (a) Row $1$ always has a pivot. Row $2$ contains the entry $2$, so it is never zero. So the rank is at least $2$, and it is exactly $2$ only if row $3$ disappears.

**Step:** (a) If $c \ne 0$, row $2$ has its pivot in column $3$, and row $3$ (which contains a $2$) adds a third pivot. So we need $c = 0$. Then row $2$ is $[0\ \ 0\ \ 0\ \ 2\ \ 2]$, and $R_3 := R_3 - \tfrac{d}{2}R_2$ gives $[0\ \ 0\ \ 0\ \ 0\ \ 2 - d]$. This is zero only for $d = 2$.

**Step:** (b) If $c \ne 0$: $R_2 := R_2 - \tfrac{d}{c}R_1$ gives $\left[0\ \ \tfrac{c^2 - d^2}{c}\right]$, a second pivot exactly when $c^2 \ne d^2$. If $c = 0$: the rows are $[0\ \ d]$ and $[d\ \ 0]$, two pivots exactly when $d \ne 0$, which again means $c^2 \ne d^2$.

**Step:** (b) $c^2 \ne d^2$ means $c \ne d$ and $c \ne -d$. (The sheet's printed key for (a), "$c = d = 0$", is wrong: with $d = 0$, row $3$ is $[0\ 0\ 0\ 0\ 2]$ and gives a third pivot.)

**Answer:** (a) Only $c = 0$, $d = 2$. (b) $c \ne d$ and $c \ne -d$.

---

## Linear Algebra #68 and #69

? (#68) $A$ is a $4 \times 7$ matrix of rank $r$. Find $\dim \operatorname{Null}(A)$, $\dim \operatorname{Col}(A^T)$ (the row space), $\operatorname{rank}(A^T)$ and $\dim \operatorname{Null}(A^T)$. (#69) A $6 \times 8$ matrix $A$ has $4$ pivot columns. Find $r(A)$ and $\dim \operatorname{Null}(A)$.

**Step:** (#68) $A$ has $n = 7$ columns, so $\dim \operatorname{Null}(A) = 7 - r$.

**Step:** (#68) Each pivot sits in a different non-zero row of the echelon form, so the independent rows number $r$: $\dim \operatorname{Col}(A^T) = r$, and $\operatorname{rank}(A^T) = \dim \operatorname{Col}(A^T) = r$.

**Step:** (#68) $A^T$ is $7 \times 4$, with $4$ columns and rank $r$. Rank–nullity for $A^T$: $\dim \operatorname{Null}(A^T) = 4 - r$. (So $r \le 4$.)

**Step:** (#69) The rank is the number of pivot columns: $r(A) = 4$. $A$ has $8$ columns, so $\dim \operatorname{Null}(A) = 8 - 4 = 4$. The $6$ rows are not used.

**Answer:** (#68) $7 - r$, $r$, $r$, $4 - r$. (#69) $r(A) = 4$, $\dim \operatorname{Null}(A) = 4$.

---

## Practice Test WS19/20 Q3(b)

? Let $A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$. Find $\dim \operatorname{Null}(A)$.

**Step:** Swap $R_1$ and $R_2$ to put a non-zero entry on top: $[2\ \ 1\ \ -2\ \ 0\ \ 0]$.

**Step:** Row $3$ is $-2$ times this row, so $R_3 := R_3 + 2R_1$ gives a zero row.

**Step:** Column $2$ has nothing below row $1$: no pivot. Bring $[0\ \ 0\ \ 2\ \ -3\ \ 0]$ up as row $2$; then $[0\ \ 0\ \ 0\ \ 3\ \ 1]$ is row $3$. Pivots in columns $1$, $3$, $4$.

**Step:** Columns $2$ and $5$ have no pivot, so there are two free variables. Check: rank $3$ + nullity $2$ = $5$ columns ✓. (A basis is in exam set 2, PT Q3(c).)

**Answer:** $\dim \operatorname{Null}(A) = 2$.

---

## Linear Algebra #49

? $A$ is an $m \times n$ matrix of rank $r$. What can you say about $r$, $m$, $n$ if $A\mathbf{x} = \mathbf{b}$ has: (a) no solution for some $\mathbf{b}$; (b) infinitely many solutions for every $\mathbf{b}$; (c) exactly one solution for some $\mathbf{b}$ and no solution for others; (d) exactly one solution for every $\mathbf{b}$?

**Step:** Two facts. A solution exists for **every** $\mathbf{b}$ ⇔ $\operatorname{Col}(A) = \mathbb{R}^m$ ⇔ $r = m$. A solution, when it exists, is **unique** ⇔ $\operatorname{Null}(A) = \{\mathbf{0}\}$ ⇔ $r = n$.

**Step:** (a) Some $\mathbf{b}$ is outside $\operatorname{Col}(A)$, so $r < m$.

**Step:** (b) Every $\mathbf{b}$ is reachable: $r = m$. Infinitely many solutions: nullity $n - r > 0$, so $r < n$. Together $r = m < n$ (a wide matrix).

**Step:** (c) Exactly one solution: $r = n$. No solution for others: $r < m$. Together $r = n < m$ (a tall matrix).

**Step:** (d) Both: $r = m$ and $r = n$, so $r = m = n$: a square invertible matrix.

**Answer:** (a) $r < m$. (b) $r = m < n$. (c) $r = n < m$. (d) $r = m = n$.

---

## Section 2: The Solutions of $A\mathbf{x} = \mathbf{b}$

**Structure.** If $A\mathbf{x}_p = \mathbf{b}$, then all solutions are $\mathbf{x}_p + \mathbf{n}$ with $\mathbf{n} \in \operatorname{Null}(A)$.

- **Recipe:** reduce $[A \mid \mathbf{b}]$; free variables $0$ for $\mathbf{x}_p$; one special solution per free variable.
- **Combinations of solutions:** $A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = (c_1 + c_2)\,\mathbf{b}$. Coefficient sum $1$: a solution of $A\mathbf{x} = \mathbf{b}$. Sum $0$: a solution of $A\mathbf{x} = \mathbf{0}$.
- **Related systems:** write the new system as $A\mathbf{y} = c\,\mathbf{b}$; then $\mathbf{y}_p = c\,\mathbf{x}_p$, same null space.
- **Homogeneous** $A\mathbf{x} = \mathbf{0}$: always consistent ($\mathbf{x} = \mathbf{0}$). **Inhomogeneous**: may have no solution.

---

## Linear Algebra #73(e)

? Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$. Find the general solution of $A\mathbf{x} = \mathbf{b}$ when it exists. Give it for $\mathbf{b} = (1, 0, 3)$.

**Step:** Reduce $[A \mid \mathbf{b}]$ with letters. Row $2$ reads $[0\ \ 0\ \ 0\ \ 0 \mid b_2]$: a solution needs $b_2 = 0$ (part (a) of #73). $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -5 \mid b_3 - 2b_1]$.

**Step:** Pivots in columns $1$ and $4$, so $x_2 = s$ and $x_3 = t$ are free. Row $3$: $x_4 = \tfrac{2b_1 - b_3}{5}$. Row $1$: $x_1 = b_1 - 2s - 3x_4 = \tfrac{-b_1 + 3b_3}{5} - 2s$.

**Step:** So for $b_2 = 0$: $\mathbf{x} = \left(\tfrac{-b_1 + 3b_3}{5},\ 0,\ 0,\ \tfrac{2b_1 - b_3}{5}\right) + s(-2, 1, 0, 0) + t(0, 0, 1, 0)$. The special solutions are the basis of $\operatorname{Null}(A)$ from exam set 2.

**Step:** For $\mathbf{b} = (1, 0, 3)$: $x_1$-part $\tfrac{-1 + 9}{5} = \tfrac85$ and $x_4 = \tfrac{2 - 3}{5} = -\tfrac15$. Check row $3$: $2 \cdot \tfrac85 + 1 \cdot (-\tfrac15) = 3$ ✓.

**Answer:** Solvable exactly when $b_2 = 0$. For $\mathbf{b} = (1, 0, 3)$: $\mathbf{x} = \left(\tfrac85, 0, 0, -\tfrac15\right) + s(-2, 1, 0, 0) + t(0, 0, 1, 0)$.

---

## Linear Algebra #47

? Suppose $\mathbf{x}_1 \ne \mathbf{x}_2$ are two solutions of $A\mathbf{x} = \mathbf{b}$. (a) Find two solutions of $A\mathbf{x} = \mathbf{0}$. (b) Find another solution of $A\mathbf{x} = \mathbf{b}$.

**Step:** For any numbers, $A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1\mathbf{b} + c_2\mathbf{b} = (c_1 + c_2)\,\mathbf{b}$.

**Step:** (a) Coefficients that add to $0$ give $A(\cdot) = \mathbf{0}$: for example $\mathbf{x}_1 - \mathbf{x}_2$ and $\mathbf{x}_2 - \mathbf{x}_1$. Both are non-zero because $\mathbf{x}_1 \ne \mathbf{x}_2$. ($\mathbf{0}$ itself and $2(\mathbf{x}_1 - \mathbf{x}_2)$ also work.)

**Step:** (b) Coefficients that add to $1$ give $A(\cdot) = \mathbf{b}$: for example $2\mathbf{x}_1 - \mathbf{x}_2$, or the midpoint $\tfrac12(\mathbf{x}_1 + \mathbf{x}_2)$.

**Step:** A common wrong answer is $\mathbf{x}_1 + \mathbf{x}_2$: it solves $A\mathbf{x} = 2\mathbf{b}$, which is not $\mathbf{b}$ unless $\mathbf{b} = \mathbf{0}$.

**Answer:** (a) $\mathbf{x}_1 - \mathbf{x}_2$ and $\mathbf{x}_2 - \mathbf{x}_1$. (b) $2\mathbf{x}_1 - \mathbf{x}_2$ (or $\tfrac12(\mathbf{x}_1 + \mathbf{x}_2)$).

---

## Linear Algebra #48

? The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x}_p + t\,\mathbf{n}$ with $\mathbf{x}_p = (4, -2, 6)$ and $\mathbf{n} = (1, 0, -1)$. Find the complete solution of (a) $A\mathbf{x} = 2\mathbf{b}$; (b) $[A\ \ A]\begin{pmatrix} \mathbf{x} \\ \mathbf{x} \end{pmatrix} = \mathbf{b}$; (c) $\begin{bmatrix} A \\ A \end{bmatrix}\mathbf{x} = \begin{pmatrix} \mathbf{b} \\ \mathbf{b} \end{pmatrix}$.

**Step:** (a) $A(2\mathbf{x}_p) = 2\mathbf{b}$, so $2\mathbf{x}_p = (8, -4, 12)$ is a particular solution. The matrix is still $A$, so the special solution $\mathbf{n}$ is unchanged.

**Step:** (b) The left side is $A\mathbf{x} + A\mathbf{x} = 2A\mathbf{x}$. So the system is $A\mathbf{x} = \tfrac12\mathbf{b}$, with particular solution $\tfrac12\mathbf{x}_p = (2, -1, 3)$ and the same $\mathbf{n}$.

**Step:** (c) The stacked system says $A\mathbf{x} = \mathbf{b}$ twice. The second copy adds nothing, so the solutions do not change.

**Step:** Check (b): $2A(2, -1, 3) = A(4, -2, 6) = \mathbf{b}$ ✓.

**Answer:** (a) $(8, -4, 12) + t(1, 0, -1)$. (b) $(2, -1, 3) + t(1, 0, -1)$. (c) $(4, -2, 6) + t(1, 0, -1)$, the same as before.

---

## Practice Test WS19/20 Q5

? True or false? "It is false that the solution set of an inhomogeneous linear system always has at least one element."

**Step:** Read the statement carefully. "It is false that [every inhomogeneous system has a solution]" means: **some** inhomogeneous system has **no** solution.

**Step:** Test with an example. $x + y = 1$ and $x + y = 2$ is inhomogeneous (right sides not all $0$). Subtracting gives $0 = 1$: no solution.

**Step:** So an inhomogeneous system can be inconsistent, and the statement is true. In matrix terms: $A\mathbf{x} = \mathbf{b}$ needs $\mathbf{b} \in \operatorname{Col}(A)$, and nothing forces that.

**Step:** Do not confuse this with **homogeneous** systems $A\mathbf{x} = \mathbf{0}$, which always have the solution $\mathbf{x} = \mathbf{0}$.

**Answer:** True.

---

## Final Exam WS20/21 Q1 and Midterm WS23/24

? $A$ is a square matrix with $\det(A) = 0$. True or false? (i) "$A\mathbf{x} = \mathbf{0}$ is inconsistent." (Final WS20/21) (ii) "$A\mathbf{x} = \mathbf{0}$ has infinitely many solutions." (Midterm WS23/24)

**Step:** (i) $\mathbf{x} = \mathbf{0}$ solves $A\mathbf{x} = \mathbf{0}$ for **every** matrix, since $A\mathbf{0} = \mathbf{0}$. A homogeneous system is never inconsistent. (i) is **false**.

**Step:** (ii) $\det(A) = 0$ means $A$ is not invertible. For a square $n \times n$ matrix, invertible ⇔ rank $n$ ⇔ nullity $0$. So here the rank is less than $n$, and the nullity is at least $1$.

**Step:** (ii) A non-zero $\mathbf{v} \in \operatorname{Null}(A)$ gives the solutions $t\mathbf{v}$ for every number $t$: infinitely many. (ii) is **true**.

**Answer:** (i) False. (ii) True.

---

## Section 3: Abstract Vector Spaces

**Vector space:** closed under $+$ and scalar multiplication, with the eight axioms A1–A8 (A1 commutative, A2 associative, A3 zero, A4 negatives, A5 $1\mathbf{x} = \mathbf{x}$, A6 $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$, A7 and A8 distributive).

- **Usual operations:** only closure, the zero and the negatives can fail.
- **Strange operations:** find the zero vector by solving $\mathbf{x} + \mathbf{z} = \mathbf{x}$; test A5 first, then A6–A8 with numbers.

**Subspace** of a known space: zero vector inside; closed under $+$ and under **all** scalars (including $0$ and negatives). **Smallest subspace** containing vectors = their span.

**Independence / basis:** set the combination equal to the zero polynomial or zero matrix, and every coefficient or entry to $0$. $\dim \mathbb{R}_n[t] = n + 1$.

---

## Linear Algebra #36(a)–(d)

? Is the set a vector space with the given operations? If not, name the axioms that fail. (a) $\mathbb{R}^3$, usual $+$, $k(x, y, z) = (kx, y, z)$. (b) $\mathbb{R}^2$, usual $+$, $k \cdot \mathbf{v} = \mathbf{0}$. (c) $\mathbb{R}^3$, $\mathbf{x} \oplus \mathbf{y} = (x_1 + y_1 + 1,\ x_2 + y_2 + 1,\ x_3 + y_3 + 1)$, usual scalar multiplication. (d) $\mathbb{R}^2$, usual $+$, $k(x, y) = (2kx, 2ky)$.

**Step:** (a) A5, A6, A8 hold. A7: $(\alpha + \beta)\mathbf{x} = ((\alpha + \beta)x, y, z)$, but $\alpha\mathbf{x} + \beta\mathbf{x} = ((\alpha + \beta)x, 2y, 2z)$. With $\mathbf{x} = (0, 1, 0)$, $\alpha = \beta = 1$: $(0, 1, 0) \ne (0, 2, 0)$. **A7 fails.**

**Step:** (b) $1 \cdot (2, 5) = (0, 0) \ne (2, 5)$. **A5 fails.** (A6–A8 hold, since both sides are always $\mathbf{0}$.)

**Step:** (c) The zero vector is $(-1, -1, -1)$ and negatives exist ($y_i = -x_i - 2$), so A3, A4 hold. A7: first entries $(\alpha + \beta)x_1$ vs $\alpha x_1 + \beta x_1 + 1$, off by $1$. A8: $\alpha(x_1 + y_1 + 1)$ vs $\alpha x_1 + \alpha y_1 + 1$, off by $\alpha - 1$. **A7 and A8 fail.**

**Step:** (d) $1 \cdot (x, y) = (2x, 2y) \ne (x, y)$: A5 fails. $\alpha(\beta\mathbf{x}) = 4\alpha\beta\,\mathbf{x}$ but $(\alpha\beta)\mathbf{x} = 2\alpha\beta\,\mathbf{x}$: A6 fails. A7, A8 hold. **A5 and A6 fail.**

**Answer:** None of the four is a vector space. Failing axioms: (a) A7; (b) A5; (c) A7, A8; (d) A5, A6.

---

## Linear Algebra #36(e)–(h)

? With the usual operations, which sets are vector spaces? If not, why? (e) $\{(x, y) \in \mathbb{R}^2 : x \ge 0\}$. (f) All $2 \times 2$ matrices. (g) All singular $2 \times 2$ matrices. (h) All non-singular $2 \times 2$ matrices.

**Step:** (e) $(1, 0)$ is in the set, but $(-1)(1, 0) = (-1, 0)$ is not. **Not closed under scalar multiplication** (equivalently, $(1, 0)$ has no negative in the set).

**Step:** (f) Sums and multiples of $2 \times 2$ matrices are $2 \times 2$ matrices, the zero matrix and $-A$ exist, and the identities hold entry by entry. **A vector space.**

**Step:** (g) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ are singular (determinant $0$), but their sum $I$ has determinant $1$. **Not closed under addition.**

**Step:** (h) The zero matrix is singular, so it is not in the set: **no zero vector (A3 fails)**. Closure fails too: $I + (-I) = O$.

**Answer:** Only (f) is a vector space. (e) fails closure under scalars; (g) fails closure under addition; (h) has no zero vector.

---

## Linear Algebra #36(i)–(l)

? Which are vector spaces? (i) Non-singular $2 \times 2$ matrices with $A \oplus B = AB$ and the usual scalar multiplication. (j) Matrices $\begin{bmatrix} a & 1 \\ 1 & b \end{bmatrix}$, usual operations. (k) Diagonal $3 \times 3$ matrices, usual operations. (l) Polynomials of degree exactly $2$, usual operations.

**Step:** (i) Here the "zero" is $I$ (since $AI = A$) and the "negative" of $A$ is $A^{-1}$. But $0 \cdot A = O$ is singular, so it leaves the set: **not closed under scalar multiplication**. (Also A1 fails: $AB \ne BA$ in general.)

**Step:** (j) $\begin{bmatrix} a & 1 \\ 1 & b \end{bmatrix} + \begin{bmatrix} c & 1 \\ 1 & d \end{bmatrix}$ has off-diagonal entries $2$, not $1$. **Not closed under addition** (and the zero matrix is missing).

**Step:** (k) Sums and multiples of diagonal matrices are diagonal, $O$ is diagonal, and the usual identities hold. **A vector space** (a subspace of all $3 \times 3$ matrices).

**Step:** (l) $t^2$ and $-t^2 + t$ have degree $2$, but their sum $t$ has degree $1$. **Not closed under addition.** (The zero polynomial is missing too.)

**Answer:** Only (k) is a vector space. (i) fails closure under scalars; (j) and (l) fail closure under addition.

---

## Linear Algebra #38

? Which of the following subsets of $\mathbb{R}^\infty$ (infinite sequences) are subspaces? (a) Sequences with infinitely many zeros. (b) Sequences that are eventually zero. (c) Decreasing sequences ($a_{n+1} \le a_n$). (d) Convergent sequences. (e) Arithmetic sequences. (f) Geometric sequences $(a, ar, ar^2, \dots)$.

**Step:** (a) $(1, 0, 1, 0, \dots)$ and $(0, 1, 0, 1, \dots)$ each have infinitely many zeros; their sum $(1, 1, 1, \dots)$ has none. **No.**

**Step:** (b) If $a_n = 0$ for $n \ge N$ and $b_n = 0$ for $n \ge M$, the sum is $0$ for $n \ge \max(N, M)$, and $ka_n = 0$ for $n \ge N$. **Yes.**

**Step:** (c) $(1, 0, 0, \dots)$ is decreasing, but $(-1)\cdot$ it $= (-1, 0, 0, \dots)$ increases. **No** (sums are fine; negative scalars fail).

**Step:** (d) Limit laws: $a_n + b_n \to L + L'$ and $ka_n \to kL$. **Yes.** (e) $(a + (n - 1)d) + (b + (n - 1)e) = (a + b) + (n - 1)(d + e)$, and $k$ times is arithmetic too. **Yes.**

**Step:** (f) $(1, 2, 4, 8, \dots) + (1, 3, 9, 27, \dots) = (2, 5, 13, 35, \dots)$, with ratios $\tfrac52 \ne \tfrac{13}{5}$. **No.**

**Answer:** Subspaces: (b), (d), (e). Not subspaces: (a), (c), (f).

---

## Linear Algebra #42

? Describe the smallest subspace of $M_2(\mathbb{R})$ that contains: (a) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$; (b) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$; (c) $\begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}$; (d) $\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & -1 \\ 0 & 2 \end{bmatrix}$, $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$.

**Step:** The smallest subspace is the span: write the general combination. (a) $a\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix}$: matrices with zero second row.

**Step:** (b) $\begin{bmatrix} a & -b \\ b & 0 \end{bmatrix}$. (c) One matrix: all its multiples $k\begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}$, a line.

**Step:** (d) All three have bottom-left entry $0$, so the span lies in the upper-triangular matrices $\begin{bmatrix} a & b \\ 0 & c \end{bmatrix}$, a space of dimension $3$ with coordinates $(a, b, c)$.

**Step:** (d) The coordinates $(1, 2, 0)$, $(0, -1, 2)$, $(-1, 0, 1)$ give $\det\begin{bmatrix} 1 & 2 & 0 \\ 0 & -1 & 2 \\ -1 & 0 & 1 \end{bmatrix} = 1(-1 - 0) - 2(0 + 2) + 0 = -5 \ne 0$. Three independent vectors in a $3$-dimensional space span it.

**Answer:** (a) $\left\{\begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix}\right\}$. (b) $\left\{\begin{bmatrix} a & -b \\ b & 0 \end{bmatrix}\right\}$. (c) $\left\{k\begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}\right\}$. (d) All upper-triangular matrices $\begin{bmatrix} a & b \\ 0 & c \end{bmatrix}$.

---

## Linear Algebra #56

? Let $S = \{1 + t,\ 1 - t,\ 2\}$ in $\mathbb{R}_1[t]$, the polynomials of degree at most $1$. (a) Show that $S$ is linearly dependent. (b) Find a basis for $\operatorname{span}(S)$.

**Step:** (a) Solve $x_1(1 + t) + x_2(1 - t) + 2x_3 = 0$. Collect: $(x_1 + x_2 + 2x_3) + (x_1 - x_2)\,t = 0$, so $x_1 = x_2$ and $x_1 + x_2 + 2x_3 = 0$.

**Step:** (a) Take $x_1 = x_2 = 1$: then $x_3 = -1$. The relation $(1 + t) + (1 - t) - 2 = 0$ has non-zero coefficients, so $S$ is dependent. (Quick reason: $3$ vectors in the $2$-dimensional space $\mathbb{R}_1[t]$.)

**Step:** (b) $2 = (1 + t) + (1 - t)$ is redundant, so $\operatorname{span}(S) = \operatorname{span}\{1 + t, 1 - t\}$.

**Step:** (b) $x_1(1 + t) + x_2(1 - t) = 0$ gives $x_1 + x_2 = 0$ and $x_1 - x_2 = 0$, so $x_1 = x_2 = 0$: independent. Two independent vectors in $\mathbb{R}_1[t]$ span it, so $\operatorname{span}(S) = \mathbb{R}_1[t]$.

**Answer:** (a) $(1 + t) + (1 - t) - 2 = 0$. (b) $\{1 + t,\ 1 - t\}$; $\operatorname{span}(S) = \mathbb{R}_1[t]$, dimension $2$.

---

## Final Exam WS20/21 Q1

? True or false? "If a set $S$ spans a finite-dimensional vector space $V$, then $\dim V = |S|$, the number of vectors in $S$."

**Step:** $\dim V$ is the number of vectors in a **basis**, and a basis must span **and** be independent. A spanning set may contain extra vectors.

**Step:** Counterexample: $S = \{1, 2, t\}$ spans $\mathbb{R}_1[t]$, since $a + bt = a \cdot 1 + 0 \cdot 2 + b \cdot t$.

**Step:** But $S$ is dependent ($2 \cdot 1 - 1 \cdot 2 = 0$). A basis is $\{1, t\}$, so $\dim \mathbb{R}_1[t] = 2$, while $|S| = 3$.

**Step:** What is true: a spanning set has **at least** $\dim V$ vectors, with equality exactly when it is a basis.

**Answer:** False.

---

## Wrap-Up

The patterns of this set:

- **Rank / nullity of a matrix:** reduce, count pivot columns (rank) and free columns (nullity); they add to the number of columns. $\operatorname{rank}(A^T) = \operatorname{rank}(A)$, $\dim \operatorname{Null}(A^T) = m - r$.
- **Rank with a parameter:** find which value makes an extra row vanish. Check every case, including the parameter $= 0$.
- **$r$ vs $m$, $n$:** solution for every $\mathbf{b}$ ⇔ $r = m$; at most one ⇔ $r = n$.
- **Complete solution:** reduce $[A \mid \mathbf{b}]$; $\mathbf{x}_p$ + one special solution per free variable; a row $0 = c \ne 0$ means none.
- **Combinations of solutions:** coefficient sum $1$ → solves $A\mathbf{x} = \mathbf{b}$; sum $0$ → solves $A\mathbf{x} = \mathbf{0}$. Related systems: $A\mathbf{y} = c\,\mathbf{b}$ → $c\,\mathbf{x}_p$.
- **Homogeneous systems are never inconsistent;** $\det A = 0$ (square) means infinitely many solutions of $A\mathbf{x} = \mathbf{0}$.
- **Abstract spaces:** one failure disproves (closure, zero, an axiom with numbers). Smallest subspace = span. Spanning sets can be bigger than a basis.

This completes the Vector Spaces series and its exam sets.

## Welcome

This is the second of three **exam sets** for the Vector Spaces series. It collects Dr. Tran's exercise-sheet and exam questions on the **column space**, the **null space**, **bases** and **dimension** (Parts 3–4 of the series), each with a full worked solution.

Every question is cited, so you can find it on your sheet: **"Vector Spaces" #n** and **"Linear Algebra" #n** are the two exercise sheets; **Practice Test WS19/20**, **Final Exam WS20/21** and **Final Exam WS22/23** are past papers.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has three sections: column and null spaces (6 questions), bases (5) and bases of null spaces with dimension (7). Each section starts with a one-card reminder of the method.

---

## Section 1: Column Space and Null Space

**Column space** $\operatorname{Col}(A)$: the span of the columns of $A$, a subspace of $\mathbb{R}^m$ ($m$ = number of **rows**). $\mathbf{b} \in \operatorname{Col}(A)$ ⇔ $A\mathbf{x} = \mathbf{b}$ is consistent.

- To find the conditions on $\mathbf{b}$: reduce $[A \mid \mathbf{b}]$ with $b_1, b_2, \dots$ as letters. Each zero row on the left gives one condition "right side $= 0$".

**Null space** $\operatorname{Null}(A)$: the solutions of $A\mathbf{x} = \mathbf{0}$, a subspace of $\mathbb{R}^n$ ($n$ = number of **columns**). $\mathbf{u} \in \operatorname{Null}(A)$ ⇔ $A\mathbf{u} = \mathbf{0}$.

- To describe it: reduce $A$, solve, and count free variables. $0$ free: $\{\mathbf{0}\}$. $1$ free: a line. $2$ free: a plane. All free: all of $\mathbb{R}^n$.

**Size check first:** a vector with the wrong number of entries cannot be in the space at all.

---

## Vector Spaces #3 (also Linear Algebra #41)

? The solutions of $\begin{bmatrix} 1 & 1 & 1 \\ 1 & 0 & 2 \end{bmatrix}\mathbf{x} = \mathbf{0}$ form: (a) a plane, (b) a line, (c) a point, (d) a subspace, (e) the null space of $A$, (f) the column space of $A$. Which are true?

**Step:** The equations are $x_1 + x_2 + x_3 = 0$ and $x_1 + 2x_3 = 0$. The second gives $x_1 = -2x_3$.

**Step:** Put it into the first: $x_2 = -x_1 - x_3 = 2x_3 - x_3 = x_3$. So with $x_3 = t$ free, the solutions are $t(-2, 1, 1)$.

**Step:** One free variable, so the solutions form a **line** through the origin: (b) is true, and (a) and (c) are false.

**Step:** The solution set of $A\mathbf{x} = \mathbf{0}$ is by definition the **null space** (e), and every null space is a **subspace** (d).

**Step:** (f) is false: $\operatorname{Col}(A)$ lives in $\mathbb{R}^2$ (the columns have $2$ entries), but the solutions have $3$ entries.

**Answer:** (b), (d) and (e).

---

## Vector Spaces #4 (also Linear Algebra #44)

? For which right sides $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent? (a) $A = \begin{bmatrix} 1 & 2 & 4 \\ 0 & 3 & 6 \\ 0 & 0 & 0 \end{bmatrix}$ (b) $A = \begin{bmatrix} 1 & 4 & 2 \\ 2 & 8 & 4 \\ -1 & -4 & -2 \end{bmatrix}$ (c) $A = \begin{bmatrix} 1 & 4 \\ 2 & 9 \\ -1 & -4 \end{bmatrix}$

**Step:** (a) $A$ is already in echelon form. The rows of $[A \mid \mathbf{b}]$ with pivots can always be solved. The zero row $[0\ \ 0\ \ 0 \mid b_3]$ needs $b_3 = 0$.

**Step:** (b) Rows $2$ and $3$ are multiples of row $1$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0 \mid b_2 - 2b_1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 0\ \ 0 \mid b_3 + b_1]$. Two zero rows, two conditions.

**Step:** (c) $R_2 := R_2 - 2R_1$ gives $[0\ \ 1 \mid b_2 - 2b_1]$, which has a pivot: no condition. $R_3 := R_3 + R_1$ gives $[0\ \ 0 \mid b_3 + b_1]$: one condition.

**Step:** Geometry check: in (b) all columns are multiples of $(1, 2, -1)$, so $\operatorname{Col}(A)$ is a line (two conditions). In (a) and (c), $\operatorname{Col}(A)$ is a plane (one condition).

**Answer:** (a) $b_3 = 0$. (b) $b_2 = 2b_1$ and $b_3 = -b_1$. (c) $b_3 = -b_1$.

---

## Linear Algebra #46

? Find the conditions on $b_1, b_2, b_3, b_4$ for each system to be solvable. (a) $\begin{bmatrix} 1 & 2 \\ 2 & 4 \\ 2 & 5 \\ 3 & 9 \end{bmatrix}\mathbf{x} = \mathbf{b}$ (b) $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 2 & 5 & 7 \\ 3 & 9 & 12 \end{bmatrix}\mathbf{x} = \mathbf{b}$

**Step:** (a) Clear column $1$: $R_2 - 2R_1$, $R_3 - 2R_1$, $R_4 - 3R_1$ give $[0\ \ 0 \mid b_2 - 2b_1]$, $[0\ \ 1 \mid b_3 - 2b_1]$ and $[0\ \ 3 \mid b_4 - 3b_1]$.

**Step:** (a) The pivot of column $2$ is in the row $[0\ \ 1 \mid b_3 - 2b_1]$. Clear below it: $[0\ \ 3 \mid b_4 - 3b_1] - 3[0\ \ 1 \mid b_3 - 2b_1] = [0\ \ 0 \mid b_4 - 3b_3 + 3b_1]$.

**Step:** (a) Two zero rows give two conditions: $b_2 - 2b_1 = 0$ and $b_4 - 3b_3 + 3b_1 = 0$.

**Step:** (b) Column $3$ is $(3, 6, 7, 12) = (1, 2, 2, 3) + (2, 4, 5, 9)$, the sum of columns $1$ and $2$. So it adds nothing to the span: $\operatorname{Col}(A)$ is the same as in (a).

**Step:** (b) Row reduction agrees: the same operations leave column $3$ without a pivot, and the same two zero rows appear.

**Answer:** In both (a) and (b): $b_2 = 2b_1$ and $b_4 = 3b_3 - 3b_1$.

---

## Linear Algebra #70

? Let $A = \begin{bmatrix} 2 & 4 & -2 & 1 \\ -2 & -5 & 7 & 3 \\ 3 & 7 & -8 & 6 \end{bmatrix}$, $\mathbf{u} = (3, -2, -1, 0)$ and $\mathbf{v} = (3, -1, 3)$. (a) Is $\mathbf{u}$ in $\operatorname{Null}(A)$? Could $\mathbf{u}$ be in $\operatorname{Col}(A)$? (b) Is $\mathbf{v}$ in $\operatorname{Col}(A)$? Could $\mathbf{v}$ be in $\operatorname{Null}(A)$?

**Step:** Sizes: $A$ is $3 \times 4$. So $\operatorname{Null}(A) \subseteq \mathbb{R}^4$ and $\operatorname{Col}(A) \subseteq \mathbb{R}^3$. $\mathbf{u}$ has $4$ entries, so it **cannot** be in $\operatorname{Col}(A)$. $\mathbf{v}$ has $3$ entries, so it **cannot** be in $\operatorname{Null}(A)$.

**Step:** (a) Compute $A\mathbf{u}$ row by row: $6 - 8 + 2 + 0 = 0$, then $-6 + 10 - 7 + 0 = -3$, then $9 - 14 + 8 + 0 = 3$. So $A\mathbf{u} = (0, -3, 3) \ne \mathbf{0}$, and $\mathbf{u} \notin \operatorname{Null}(A)$.

**Step:** (b) Reduce $A$: $R_2 := R_2 + R_1$ gives $[0\ \ -1\ \ 5\ \ 4]$, $R_3 := R_3 - \tfrac32 R_1$ gives $[0\ \ 1\ \ -5\ \ \tfrac92]$, then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ \ \tfrac{17}{2}]$.

**Step:** (b) There is a pivot in every row (columns $1$, $2$, $4$). So $A\mathbf{x} = \mathbf{b}$ is consistent for **every** $\mathbf{b} \in \mathbb{R}^3$: $\operatorname{Col}(A) = \mathbb{R}^3$, and $\mathbf{v}$ is in it.

**Answer:** (a) No, $A\mathbf{u} = (0, -3, 3)$; and $\mathbf{u}$ cannot be in $\operatorname{Col}(A) \subseteq \mathbb{R}^3$. (b) Yes, $\operatorname{Col}(A) = \mathbb{R}^3$; and $\mathbf{v}$ cannot be in $\operatorname{Null}(A) \subseteq \mathbb{R}^4$.

---

## Linear Algebra #43

? Describe the null space of each matrix. $A = \begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 & 3 \\ 1 & 2 & 3 \end{bmatrix}$, $C = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, $D = \begin{bmatrix} 1 & 1 & -2 \\ 1 & 1 & -2 \\ 1 & 1 & -2 \\ 1 & 1 & -2 \end{bmatrix}$, $E = \begin{bmatrix} -4 & 6 & 1 \\ -1 & 4 & 1 \\ 5 & 6 & 7 \\ 4 & 7 & 1 \end{bmatrix}$

**Step:** $A$: the only equation is $x_1 - x_2 = 0$, so $x_1 = x_2$ with $x_2$ free. $\operatorname{Null}(A)$ is the **line** through $(1, 1)$ in $\mathbb{R}^2$.

**Step:** $B$: $3x_3 = 0$ gives $x_3 = 0$, then $x_1 + 2x_2 = 0$ gives $x_1 = -2x_2$. One free variable: the **line** through $(-2, 1, 0)$ in $\mathbb{R}^3$.

**Step:** $C$: every $\mathbf{x}$ gives $C\mathbf{x} = \mathbf{0}$. All three variables are free: $\operatorname{Null}(C) = \mathbb{R}^3$.

**Step:** $D$: all rows are equal, so one equation $x_1 + x_2 - 2x_3 = 0$ with $x_2, x_3$ free. The **plane** spanned by $(-1, 1, 0)$ and $(2, 0, 1)$.

**Step:** $E$: use $[-1\ \ 4\ \ 1]$ as the pivot row. The other rows become $[0\ \ -10\ \ -3]$, $[0\ \ 26\ \ 12]$, $[0\ \ 23\ \ 5]$. From the first, $x_2 = -\tfrac{3}{10}x_3$; then $26x_2 + 12x_3 = 4.2\,x_3 = 0$ forces $x_3 = 0$, so $x_2 = 0$ and $x_1 = 0$.

**Answer:** $\operatorname{Null}(A)$: line through $(1, 1)$. $\operatorname{Null}(B)$: line through $(-2, 1, 0)$. $\operatorname{Null}(C) = \mathbb{R}^3$. $\operatorname{Null}(D)$: the plane $x_1 + x_2 - 2x_3 = 0$. $\operatorname{Null}(E) = \{\mathbf{0}\}$.

---

## Vector Spaces #11

? Let $A = \begin{bmatrix} 3 & 1 & 0 \\ 1 & -3 & 2 \\ 4 & -2 & 2 \end{bmatrix}$. (a) Show that the solutions of $A\mathbf{x} = \mathbf{0}$ form a subspace of $\mathbb{R}^3$. (b) Find a basis and the dimension of $\operatorname{Null}(A)$.

**Step:** (a) $A\mathbf{0} = \mathbf{0}$. If $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0}$ and $A(c\mathbf{u}) = c\,A\mathbf{u} = \mathbf{0}$. So the solution set is a subspace.

**Step:** (b) Reduce. Swap $R_1, R_2$ to start with $[1\ \ -3\ \ 2]$. Then $R_2 := R_2 - 3R_1$ gives $[0\ \ 10\ \ -6]$ and $R_3 := R_3 - 4R_1$ gives $[0\ \ 10\ \ -6]$, so $R_3 := R_3 - R_2$ gives a zero row.

**Step:** (b) To RREF: $R_2 := \tfrac{1}{10}R_2$ gives $[0\ \ 1\ \ -\tfrac35]$, and $R_1 := R_1 + 3R_2$ gives $[1\ \ 0\ \ \tfrac15]$. Pivots in columns $1$, $2$; $x_3$ is free.

**Step:** (b) So $x_1 = -\tfrac15 x_3$ and $x_2 = \tfrac35 x_3$: $\mathbf{x} = x_3\left(-\tfrac15, \tfrac35, 1\right)$. Check in row $1$ of $A$: $-\tfrac35 + \tfrac35 + 0 = 0$ ✓.

**Answer:** (b) Basis $\left\{\left(-\tfrac15, \tfrac35, 1\right)\right\}$ (or the multiple $(-1, 3, 5)$); $\dim \operatorname{Null}(A) = 1$.

---

## Section 2: Bases

A **basis** of a subspace $U$ is a set of vectors **in $U$** that **spans** $U$ and is **independent**.

- **Basis of $\mathbb{R}^n$:** exactly $n$ vectors, with a pivot in every column. Fewer than $n$ never span; more than $n$ are never independent.
- **Basis of a span or of $\operatorname{Col}(A)$:** put the vectors in as columns, reduce, and take the **pivot columns of the original matrix**.
- **Dimension** = number of vectors in a basis = number of pivots (for a span or column space).

**True/false about spanning:** the span of some vectors is all of $\mathbb{R}^3$ only if there are $3$ pivots. Many vectors do not help if they are dependent.

---

## Vector Spaces #6 (also Linear Algebra #51)

? Which of the following sets are bases of $\mathbb{R}^3$? (a) $(1, 2, 0)$, $(0, 1, -1)$ (b) $(1, 1, -1)$, $(2, 3, 4)$, $(4, 1, -1)$, $(0, 1, -1)$ (c) $(1, 2, 2)$, $(-1, 2, 1)$, $(0, 8, 0)$ (d) $(1, 2, 2)$, $(-1, 2, 1)$, $(0, 8, 6)$

**Step:** (a) Two vectors: a $3 \times 2$ matrix has at most $2$ pivots, never one in each of $3$ rows. They do not span $\mathbb{R}^3$. **Not a basis.**

**Step:** (b) Four vectors in $\mathbb{R}^3$: a $3 \times 4$ matrix has at most $3$ pivots, so one column has none. They are dependent. **Not a basis.**

**Step:** (c) Rows of the column matrix: $[1\ \ -1\ \ 0]$, $[2\ \ 2\ \ 8]$, $[2\ \ 1\ \ 0]$. $R_2 - 2R_1 = [0\ \ 4\ \ 8]$, $R_3 - 2R_1 = [0\ \ 3\ \ 0]$, then $R_3 - \tfrac34 R_2 = [0\ \ 0\ \ -6]$. Three pivots: **a basis.**

**Step:** (d) Same first steps give $[0\ \ 4\ \ 8]$ and $[0\ \ 3\ \ 6]$, then $R_3 - \tfrac34 R_2 = [0\ \ 0\ \ 0]$. Only two pivots: dependent. Indeed $2(1, 2, 2) + 2(-1, 2, 1) = (0, 8, 6)$. **Not a basis.**

**Answer:** Only (c) is a basis of $\mathbb{R}^3$.

---

## Vector Spaces #7(c), (e) and Linear Algebra #52(c), (e), (f)

? True or false? (c) $(1, 1, -1)$ and $(-1, -1, 1)$ span $\mathbb{R}^3$. (e) $\mathbb{R}^3$ is spanned by the columns of a $3 \times 5$ echelon matrix with $2$ pivots. (f) The vectors of $\mathbb{R}^3$ with all components positive span $\mathbb{R}^3$.

**Step:** (c) $(-1, -1, 1) = -(1, 1, -1)$, so the span is the **line** through $(1, 1, -1)$: dimension $1$. A line is not $\mathbb{R}^3$. **False.**

**Step:** (e) The pivot columns are a basis of the span, so the span has dimension $2$: a plane. Spanning $\mathbb{R}^3$ needs $3$ pivots, one per row. **False.** (Five vectors do not help: three of them are redundant.)

**Step:** (f) A span uses **all** combinations, including negative coefficients. For any $\mathbf{v}$, take $\mathbf{u} = (1, 1, 1)$ and a large $M$: then $\mathbf{v} + M\mathbf{u}$ and $M\mathbf{u}$ have positive components.

**Step:** (f) And $\mathbf{v} = 1 \cdot (\mathbf{v} + M\mathbf{u}) + (-1) \cdot (M\mathbf{u})$. So every $\mathbf{v}$ is in the span. **True.** (Simpler: $(1, 0.1, 0.1)$, $(0.1, 1, 0.1)$, $(0.1, 0.1, 1)$ are positive and independent.)

**Answer:** (c) False (the span is a line, dimension $1$). (e) False (a plane). (f) True.

---

## Vector Spaces #8(b), (c) (also Linear Algebra #53)

? Let $H = \{(s, s, 0) : s \in \mathbb{R}\}$, $\mathbf{v}_1 = (1, 0, 0)$ and $\mathbf{v}_2 = (0, 1, 0)$. (b) Is $\{\mathbf{v}_1, \mathbf{v}_2\}$ a basis for $H$? (c) Find a basis for $H$.

**Step:** (b) A basis of $H$ must consist of vectors **in** $H$. Vectors of $H$ have equal first and second entries.

**Step:** (b) $\mathbf{v}_1 = (1, 0, 0)$ has entries $1 \ne 0$, so $\mathbf{v}_1 \notin H$. So $\{\mathbf{v}_1, \mathbf{v}_2\}$ is not a basis for $H$, even though the two vectors are independent. (They span the whole $xy$-plane, which is bigger than $H$.)

**Step:** (c) Every vector of $H$ is $(s, s, 0) = s(1, 1, 0)$. So $(1, 1, 0)$ spans $H$, and one non-zero vector is independent.

**Answer:** (b) No: $\mathbf{v}_1 \notin H$. (c) $\{(1, 1, 0)\}$; $H$ is a line, $\dim H = 1$.

---

## Vector Spaces #9(b) (also Linear Algebra #54(b))

? Let $\mathbf{v}_1 = (0, 2, -1)$, $\mathbf{v}_2 = (2, 2, 0)$, $\mathbf{v}_3 = (6, 16, -5)$. Find a basis for $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$.

**Step:** Put the vectors in as columns. The rows are $[0\ \ 2\ \ 6]$, $[2\ \ 2\ \ 16]$, $[-1\ \ 0\ \ -5]$.

**Step:** Swap $R_1$ and $R_3$, and multiply the new $R_1$ by $-1$: $[1\ \ 0\ \ 5]$. Then $R_2 := R_2 - 2R_1$ gives $[0\ \ 2\ \ 6]$.

**Step:** The remaining row $[0\ \ 2\ \ 6]$ equals $R_2$, so $R_3 := R_3 - R_2$ gives a zero row. Pivots in columns $1$ and $2$ only.

**Step:** Column $3$ is redundant: $\mathbf{v}_3 = 5\mathbf{v}_1 + 3\mathbf{v}_2$ (check: $(0 + 6,\ 10 + 6,\ -5 + 0) = (6, 16, -5)$ ✓, as found in exam set 1).

**Answer:** $\{\mathbf{v}_1, \mathbf{v}_2\} = \{(0, 2, -1),\ (2, 2, 0)\}$; the span is a plane, dimension $2$. (Any two of the three vectors also form a basis.)

---

## Linear Algebra #73(b), (c)

? Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$. Find a basis for (b) $\operatorname{Null}(A)$ and (c) $\operatorname{Col}(A)$.

**Step:** Reduce. $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -5]$; scale to $[0\ \ 0\ \ 0\ \ 1]$, swap it with the zero row, and clear above with $R_1 := R_1 - 3R_2$. The RREF is $\begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.

**Step:** Pivots in columns $1$ and $4$, so $x_2$ and $x_3$ are free. ($x_3$ is free because column $3$ is the zero column.)

**Step:** (b) The rows say $x_1 = -2x_2$ and $x_4 = 0$. So $\mathbf{x} = (-2x_2,\ x_2,\ x_3,\ 0) = x_2(-2, 1, 0, 0) + x_3(0, 0, 1, 0)$.

**Step:** (c) Take the pivot columns **of the original** $A$: columns $1$ and $4$, $(1, 0, 2)$ and $(3, 0, 1)$. The reduced columns are not in $\operatorname{Col}(A)$ in general.

**Answer:** (b) $\{(-2, 1, 0, 0),\ (0, 0, 1, 0)\}$, $\dim = 2$. (c) $\{(1, 0, 2),\ (3, 0, 1)\}$, $\dim = 2$.

---

## Section 3: Null Space Bases and Dimension

**Basis of $\operatorname{Null}(A)$ or of a set given by equations "$= 0$":**

1. Write the conditions as $A\mathbf{x} = \mathbf{0}$ (move everything to one side).
2. Reduce to RREF; the columns without pivots give the free variables.
3. Solve for the basic variables and split the general solution by the free variables: **one basis vector per free variable**.

**Dimension** of $\operatorname{Null}(A)$ = number of free variables = (number of unknowns) − (number of pivots).

**Words to translate:** "perpendicular to $\mathbf{a}$" means $\mathbf{a} \cdot \mathbf{x} = 0$, one equation. "Components add to zero" means $x_1 + \cdots + x_n = 0$. "All components equal" means $x_1 = x_2 = \cdots$.

---

## Vector Spaces #10 and Linear Algebra #55(a)

? Find a basis for: (a) the set of points $(x, y, z)$ in $\mathbb{R}^3$ with $y = -3x$; (a′) the line $y = -3x$ in $\mathbb{R}^2$ (LA #55(a)); (b) the space of solutions of $x - 3y + 2z = 0$ in $\mathbb{R}^3$.

**Step:** (a) In $\mathbb{R}^3$, $x$ and $z$ are free and $y = -3x$. So $(x, -3x, z) = x(1, -3, 0) + z(0, 0, 1)$. Two free variables: this "line" equation describes a **plane** in $\mathbb{R}^3$.

**Step:** (a′) In $\mathbb{R}^2$ there is no $z$: $(x, -3x) = x(1, -3)$. One vector, a line.

**Step:** (b) The equation is $A\mathbf{x} = \mathbf{0}$ with $A = [1\ \ -3\ \ 2]$, pivot in column $1$. So $y, z$ are free and $x = 3y - 2z$.

**Step:** (b) Split: $(3y - 2z,\ y,\ z) = y(3, 1, 0) + z(-2, 0, 1)$.

**Answer:** (a) $\{(1, -3, 0),\ (0, 0, 1)\}$, $\dim 2$. (a′) $\{(1, -3)\}$, $\dim 1$. (b) $\{(3, 1, 0),\ (-2, 0, 1)\}$, $\dim 2$.

---

## Vector Spaces #13(a), (b) (also Linear Algebra #61)

? Find a basis for each subspace of $\mathbb{R}^4$: (a) all vectors whose components are equal; (b) all vectors whose components add to zero.

**Step:** (a) A vector with equal components is $(a, a, a, a) = a(1, 1, 1, 1)$. One parameter, one basis vector.

**Step:** (b) The condition is $x_1 + x_2 + x_3 + x_4 = 0$: one equation, so $4 - 1 = 3$ free variables.

**Step:** (b) Solve for the last variable: $x_4 = -x_1 - x_2 - x_3$, with $x_1, x_2, x_3$ free. The general vector is $x_1(1, 0, 0, -1) + x_2(0, 1, 0, -1) + x_3(0, 0, 1, -1)$.

**Step:** (b) Solving for $x_1$ instead gives $\{(-1, 1, 0, 0), (-1, 0, 1, 0), (-1, 0, 0, 1)\}$. That is also correct: a subspace has many bases, but always $3$ vectors here.

**Answer:** (a) $\{(1, 1, 1, 1)\}$, $\dim 1$. (b) $\{(1, 0, 0, -1),\ (0, 1, 0, -1),\ (0, 0, 1, -1)\}$, $\dim 3$.

---

## Vector Spaces #13(c), (d) (also Linear Algebra #61)

? (c) Find a basis for the subspace of $\mathbb{R}^4$ of vectors perpendicular to $(1, 1, 0, 1)$ and $(1, 0, 1, 1)$. (d) Find bases and dimensions of the column space and the null space of $U = \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}$.

**Step:** (c) Perpendicular means dot product $0$: $x_1 + x_2 + x_4 = 0$ and $x_1 + x_3 + x_4 = 0$. Reduce $\begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \end{bmatrix}$: $R_2 := -(R_2 - R_1) = [0\ \ 1\ \ -1\ \ 0]$, then $R_1 := R_1 - R_2 = [1\ \ 0\ \ 1\ \ 1]$.

**Step:** (c) Free: $x_3, x_4$. Then $x_1 = -x_3 - x_4$, $x_2 = x_3$. Split: $x_3(-1, 1, 1, 0) + x_4(-1, 0, 0, 1)$.

**Step:** (d) $U$ is in RREF with pivots in columns $1$, $2$. $\operatorname{Col}(U)$ has basis $(1, 0), (0, 1)$: it is all of $\mathbb{R}^2$, dimension $2$.

**Step:** (d) Free: $x_3, x_4, x_5$, with $x_1 = -x_3 - x_5$ and $x_2 = -x_4$. Split: $x_3(-1, 0, 1, 0, 0) + x_4(0, -1, 0, 1, 0) + x_5(-1, 0, 0, 0, 1)$. Check: $2 + 3 = 5$ columns.

**Answer:** (c) $\{(-1, 1, 1, 0),\ (-1, 0, 0, 1)\}$, $\dim 2$. (d) $\operatorname{Col}(U)$: $\{(1, 0), (0, 1)\}$, $\dim 2$; $\operatorname{Null}(U)$: $\{(-1, 0, 1, 0, 0), (0, -1, 0, 1, 0), (-1, 0, 0, 0, 1)\}$, $\dim 3$.

---

## Final Exam WS20/21 Q3(c)

? Let $W$ be the solution set of $x + 2y - z + 2t = 0$, $2x + 4y + z - 2t = 0$, $3x + 6y + 2z - 6t = 0$. Find a basis and the dimension of $W$.

**Step:** $W = \operatorname{Null}(A)$ with $A = \begin{bmatrix} 1 & 2 & -1 & 2 \\ 2 & 4 & 1 & -2 \\ 3 & 6 & 2 & -6 \end{bmatrix}$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 3\ \ -6]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 5\ \ -12]$.

**Step:** $R_2 := \tfrac13 R_2$ gives $[0\ \ 0\ \ 1\ \ -2]$. Then $R_3 := R_3 - 5R_2$ gives $[0\ \ 0\ \ 0\ \ -2]$, so $t = 0$.

**Step:** Back-substitute: $t = 0$, then $z - 2t = 0$ gives $z = 0$, then $x + 2y - z + 2t = 0$ gives $x = -2y$. The pivots are in the columns of $x$, $z$, $t$, so $y$ is the only free variable.

**Step:** So $(x, y, z, t) = y(-2, 1, 0, 0)$. Check in equation 2: $-4 + 4 + 0 - 0 = 0$ ✓.

**Answer:** Basis $\{(-2, 1, 0, 0)\}$; $\dim W = 1$ ($W$ is a line in $\mathbb{R}^4$).

---

## Final Exam WS22/23 Q3

? Let $A = \begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 3 & 9 \\ 1 & 0 & 2 & 0 & -1 \end{bmatrix}$. (a) Solve $A\mathbf{x} = \mathbf{0}$. (b) Find a basis and the dimension of $\operatorname{Null}(A)$.

**Step:** Row $4$ equals row $1$, so $R_4 := R_4 - R_1$ gives a zero row. $R_3 := \tfrac13 R_3$ gives $[0\ \ 0\ \ 0\ \ 1\ \ 3]$. The matrix is now in RREF with pivots in columns $1$, $2$, $4$.

**Step:** (a) Free: $x_3 = s$, $x_5 = t$. The rows give $x_1 = -2s + t$, $x_2 = -3s - 2t$, $x_4 = -3t$.

**Step:** (a) Check row $3$ of the original: $3x_4 + 9x_5 = -9t + 9t = 0$ ✓.

**Step:** (b) Split the solution $(-2s + t,\ -3s - 2t,\ s,\ -3t,\ t)$ by $s$ and $t$: $s(-2, -3, 1, 0, 0) + t(1, -2, 0, -3, 1)$.

**Answer:** (a) $\mathbf{x} = (-2s + t,\ -3s - 2t,\ s,\ -3t,\ t)$. (b) Basis $\{(-2, -3, 1, 0, 0),\ (1, -2, 0, -3, 1)\}$; $\dim \operatorname{Null}(A) = 2$.

---

## Practice Test WS19/20 Q3(c)

? Let $A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$. Find a basis of $\operatorname{Null}(A)$.

**Step:** Row $3$ is $-2$ times row $2$, so $R_3 := R_3 + 2R_2$ gives a zero row. Reorder the others: $[2\ \ 1\ \ -2\ \ 0\ \ 0]$, $[0\ \ 0\ \ 2\ \ -3\ \ 0]$, $[0\ \ 0\ \ 0\ \ 3\ \ 1]$.

**Step:** Pivots in columns $1$, $3$, $4$, so $x_2$ and $x_5$ are free. The equations are $2x_1 + x_2 - 2x_3 = 0$, $2x_3 - 3x_4 = 0$, $3x_4 + x_5 = 0$.

**Step:** Solve from the bottom: $x_4 = -\tfrac13 x_5$, then $x_3 = \tfrac32 x_4 = -\tfrac12 x_5$, then $x_1 = x_3 - \tfrac12 x_2 = -\tfrac12 x_2 - \tfrac12 x_5$.

**Step:** Split: $x_2\left(-\tfrac12, 1, 0, 0, 0\right) + x_5\left(-\tfrac12, 0, -\tfrac12, -\tfrac13, 1\right)$. Multiplying by $2$ and $6$ gives the nicer basis $(-1, 2, 0, 0, 0)$, $(-3, 0, -3, -2, 6)$.

**Answer:** $\left\{\left(-\tfrac12, 1, 0, 0, 0\right),\ \left(-\tfrac12, 0, -\tfrac12, -\tfrac13, 1\right)\right\}$; $\dim \operatorname{Null}(A) = 2$.

---

## Linear Algebra #71

? Find a basis and the dimension of each subspace of $\mathbb{R}^4$: (a) all $\mathbf{x}$ with $x_1 = 2x_4$; (b) all $\mathbf{x}$ with $x_1 + x_2 + x_3 = 0$ and $x_3 + x_4 = 0$; (c) $\operatorname{Span}\{(1, 1, 1, 1),\ (1, 2, 3, 4),\ (2, 3, 4, 5)\}$.

**Step:** (a) $x_1 - 2x_4 = 0$: one pivot (column $1$), free $x_2, x_3, x_4$. Vectors: $(0, 1, 0, 0)$, $(0, 0, 1, 0)$, $(2, 0, 0, 1)$. $\dim 3$.

**Step:** (b) The matrix $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}$ has pivots in columns $1$, $3$; free $x_2, x_4$. Then $x_3 = -x_4$ and $x_1 = -x_2 - x_3 = -x_2 + x_4$.

**Step:** (b) Split: $x_2(-1, 1, 0, 0) + x_4(1, 0, -1, 1)$. $\dim 2$.

**Step:** (c) Columns $\begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 1 & 3 & 4 \\ 1 & 4 & 5 \end{bmatrix}$: subtract $R_1$ from the other rows to get $[0\ \ 1\ \ 1]$, $[0\ \ 2\ \ 2]$, $[0\ \ 3\ \ 3]$; rows $3$, $4$ then become zero. Pivots in columns $1$, $2$; indeed $(2, 3, 4, 5) = (1, 1, 1, 1) + (1, 2, 3, 4)$.

**Answer:** (a) $\{(0, 1, 0, 0), (0, 0, 1, 0), (2, 0, 0, 1)\}$, $\dim 3$. (b) $\{(-1, 1, 0, 0), (1, 0, -1, 1)\}$, $\dim 2$. (c) $\{(1, 1, 1, 1), (1, 2, 3, 4)\}$, $\dim 2$.

---

## Wrap-Up

The patterns of this set:

- **Conditions on $\mathbf{b}$:** reduce $[A \mid \mathbf{b}]$ with letters; each zero row on the left gives "right side $= 0$". A column that is a combination of others adds no condition.
- **Size check:** $\operatorname{Col}(A) \subseteq \mathbb{R}^{\text{rows}}$, $\operatorname{Null}(A) \subseteq \mathbb{R}^{\text{columns}}$. A vector of the wrong size is never in the space.
- **Describe $\operatorname{Null}(A)$:** count free variables: $0$ → $\{\mathbf{0}\}$, $1$ → line, $2$ → plane, all → whole space.
- **Basis of $\mathbb{R}^n$:** exactly $n$ vectors with $n$ pivots. **Basis of a span / $\operatorname{Col}(A)$:** pivot columns of the original matrix. A basis of $H$ must lie **in** $H$.
- **Basis of $\operatorname{Null}(A)$ / a set given by equations:** RREF, solve, split by free variables. Other choices of free variables give other, equally valid bases of the same size.
- **Dimension:** pivots (span, column space) or free variables (null space).

Next: **Vector Spaces Exam Set 3** — rank, nullity, the solutions of $A\mathbf{x} = \mathbf{b}$, and abstract vector spaces.

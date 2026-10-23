## Welcome

This is the first of three **exam sets** for the Vector Spaces series. It collects Dr. Tran's exercise-sheet and exam questions on **span**, **linear independence** and **subspaces** (Parts 1–3 of the series), each with a full worked solution.

Every question is cited, so you can find it on your sheet:

- **"Vector Spaces" #n** and **"Linear Algebra" #n** are the two exercise sheets (many questions appear on both).
- **Practice Test WS19/20**, **Midterm WS23/24** and **Final Exam WS20/21** are past papers.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has three sections: span (3 questions), independence (9) and subspaces (5). Each section starts with a one-card reminder of the method.

---

## Section 1: Span

**The method.** $\mathbf{b}$ is in $\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ exactly when $x_1\mathbf{v}_1 + \cdots + x_k\mathbf{v}_k = \mathbf{b}$ has a solution.

1. Put the vectors in as columns and $\mathbf{b}$ as the last column: $[\mathbf{v}_1 \cdots \mathbf{v}_k \mid \mathbf{b}]$.
2. Reduce. A row $[0\ \cdots\ 0 \mid c]$ with $c \ne 0$ means $\mathbf{b}$ is **not** in the span.
3. The vectors span all of $\mathbb{R}^n$ exactly when the matrix of columns has a pivot in **every row**.

A shortcut: look at the shape of the general combination. If every combination has, say, equal first and second entries, then a $\mathbf{b}$ without that property is not in the span.

---

## Vector Spaces #2 (also Linear Algebra #40)

? Let $\mathbf{v}_1 = (1, -1, -2)$, $\mathbf{v}_2 = (5, -4, -7)$, $\mathbf{v}_3 = (-3, 1, 0)$ and $\mathbf{v} = (-4, 3, h)$. For what value(s) of $h$ is $\mathbf{v}$ in the span of $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$?

**Step:** $\mathbf{v}$ is in the span exactly when $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{v}$ has a solution. Write the augmented matrix:

$$\left[\begin{array}{ccc|c} 1 & 5 & -3 & -4 \\ -1 & -4 & 1 & 3 \\ -2 & -7 & 0 & h \end{array}\right]$$

**Step:** Clear column $1$. $R_2 := R_2 + R_1$ gives $[0\ \ 1\ \ -2 \mid -1]$. $R_3 := R_3 + 2R_1$ gives $[0\ \ 3\ \ -6 \mid h - 8]$.

**Step:** Clear column $2$. $R_3 := R_3 - 3R_2$ gives $[0\ \ 0\ \ 0 \mid h - 8 + 3] = [0\ \ 0\ \ 0 \mid h - 5]$.

**Step:** The last row says $0 = h - 5$. The system has a solution only when $h - 5 = 0$.

**Step:** For $h = 5$, column $3$ has no pivot, so $x_3$ is free and there are infinitely many ways to write $\mathbf{v}$. (The three vectors are dependent.)

**Answer:** $h = 5$.

---

## Linear Algebra #59(a)

? Let $\mathbf{w}_1 = (1, 1, 0)$, $\mathbf{w}_2 = (2, 2, 1)$, $\mathbf{w}_3 = (0, 0, 2)$. Is $\mathbf{b} = (3, 4, 5)$ in the span of $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$?

**Step:** Write the general combination: $x_1\mathbf{w}_1 + x_2\mathbf{w}_2 + x_3\mathbf{w}_3 = (x_1 + 2x_2,\ x_1 + 2x_2,\ x_2 + 2x_3)$.

**Step:** The first two entries are always **equal**, because each $\mathbf{w}_i$ has equal first and second entries.

**Step:** $\mathbf{b} = (3, 4, 5)$ has first entry $3$ and second entry $4$. They are not equal, so no choice of $x_1, x_2, x_3$ gives $\mathbf{b}$.

**Step:** With row reduction: $R_2 := R_2 - R_1$ in $[\mathbf{w}_1\ \mathbf{w}_2\ \mathbf{w}_3 \mid \mathbf{b}]$ gives the row $[0\ \ 0\ \ 0 \mid 1]$, which says $0 = 1$.

**Answer:** No, $\mathbf{b}$ is not in the span.

---

## Linear Algebra #59(b)

? Let $\mathbf{w}_1 = (1, 2, 0)$, $\mathbf{w}_2 = (2, 5, 0)$, $\mathbf{w}_3 = (0, 0, 2)$, $\mathbf{w}_4 = (0, 0, 0)$. Which vectors $\mathbf{b}$ are in the span of $\mathbf{w}_1, \dots, \mathbf{w}_4$?

**Step:** $\mathbf{w}_4 = \mathbf{0}$ adds nothing to the span, so ignore it.

**Step:** The combination is $(x_1 + 2x_2,\ 2x_1 + 5x_2,\ 2x_3)$. The third entry is $2x_3$, so $x_3 = \tfrac{b_3}{2}$ reaches any $b_3$.

**Step:** The first two entries need $x_1 + 2x_2 = b_1$ and $2x_1 + 5x_2 = b_2$. Subtracting twice the first equation gives $x_2 = b_2 - 2b_1$, and then $x_1 = b_1 - 2x_2$. A solution exists for all $b_1, b_2$.

**Step:** Check with pivots: the matrix $[\mathbf{w}_1\ \mathbf{w}_2\ \mathbf{w}_3]$ reduces to a pivot in each of its $3$ rows, so the vectors span $\mathbb{R}^3$.

**Answer:** Every $\mathbf{b} \in \mathbb{R}^3$ is in the span.

---

## Section 2: Linear Independence

**The method.** $\mathbf{v}_1, \dots, \mathbf{v}_k$ are **independent** when $x_1\mathbf{v}_1 + \cdots + x_k\mathbf{v}_k = \mathbf{0}$ has only the solution $x_1 = \cdots = x_k = 0$.

1. Put the vectors in as columns and reduce.
2. A pivot in **every column**: independent. A column without a pivot (a free variable): dependent.
3. For a dependence relation, solve with the free variable set to $1$.

**Shortcuts.** Two parallel vectors, or the zero vector, make a set dependent. More than $n$ vectors in $\mathbb{R}^n$ are always dependent. Try simple relations first: is one vector the sum of two others? Do they add to $\mathbf{0}$?

**When the vectors are not given** (only that $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are independent): write a relation among the new vectors, regroup it in the $\mathbf{w}$'s, and set each $\mathbf{w}$-coefficient to $0$.

---

## Practice Test WS19/20 Q1(c)

? Are the vectors $\mathbf{u} = (1, 0, 0)$, $\mathbf{v} = (0, 1, 1)$ and $\mathbf{w} = (1, 1, 1)$ linearly independent?

**Step:** Look for a simple relation first. Add the first two: $\mathbf{u} + \mathbf{v} = (1, 0, 0) + (0, 1, 1) = (1, 1, 1)$.

**Step:** That is $\mathbf{w}$. So $\mathbf{u} + \mathbf{v} - \mathbf{w} = \mathbf{0}$, a combination with coefficients $1, 1, -1$, not all zero.

**Step:** Check with pivots: the columns give $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}$; $R_3 := R_3 - R_2$ makes row $3$ zero, so column $3$ has no pivot.

**Answer:** No, they are dependent: $\mathbf{w} = \mathbf{u} + \mathbf{v}$.

---

## Midterm WS23/24

? Are $\mathbf{u} = (1, 1, 1)$, $\mathbf{v} = (1, 0, 1)$ and $\mathbf{t} = (2, 0, 2)$ linearly independent?

**Step:** Look for parallel vectors: $\mathbf{t} = (2, 0, 2) = 2(1, 0, 1) = 2\mathbf{v}$.

**Step:** So $0\,\mathbf{u} + 2\mathbf{v} - \mathbf{t} = \mathbf{0}$ is a relation with coefficients not all zero.

**Step:** A note on a common mistake: $\mathbf{u}$ and $\mathbf{v}$ are not parallel, but that does not help. One parallel pair is enough to make the whole set dependent.

**Answer:** No, they are dependent, because $\mathbf{t} = 2\mathbf{v}$.

---

## Vector Spaces #7(a), (b) (also Linear Algebra #52(a), (b))

? True or false? (a) $(1, 3, 2)$, $(2, 1, 3)$, $(3, 2, 1)$ are independent. (b) $(1, -3, 2)$, $(2, 1, -3)$, $(-3, 2, 1)$ are independent.

**Step:** (a) Put the vectors in as columns: $\begin{bmatrix} 1 & 2 & 3 \\ 3 & 1 & 2 \\ 2 & 3 & 1 \end{bmatrix}$. $R_2 := R_2 - 3R_1$ gives $[0\ \ -5\ \ -7]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ -1\ \ -5]$.

**Step:** (a) $R_2 := R_2 - 5R_3$ gives $[0\ \ 0\ \ 18]$. Swap rows $2$ and $3$: the echelon form has rows $[1\ \ 2\ \ 3]$, $[0\ \ -1\ \ -5]$, $[0\ \ 0\ \ 18]$. A pivot in every column, so (a) is **true**.

**Step:** (b) Try the sum first. First entries: $1 + 2 - 3 = 0$. Second: $-3 + 1 + 2 = 0$. Third: $2 - 3 + 1 = 0$.

**Step:** (b) So the three vectors add up to $\mathbf{0}$: a relation with all coefficients $1$. No two of them are parallel, but they are still dependent. (b) is **false**.

**Answer:** (a) True. (b) False: $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.

---

## Vector Spaces #7(d) (also Linear Algebra #52(d))

? True or false? The vectors $(1, 1, 0)$, $(1, 0, 1)$ and $(0, 1, 1)$ span $\mathbb{R}^3$ and form a basis of $\mathbb{R}^3$.

**Step:** Put the vectors in as columns: $\begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}$.

**Step:** $R_2 := R_2 - R_1$ gives $[0\ \ -1\ \ 1]$. Then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 2]$.

**Step:** The echelon form has a pivot in every column, so the vectors are independent. It is a square $3 \times 3$ matrix, so there is also a pivot in every row: the vectors span $\mathbb{R}^3$.

**Step:** Independent and spanning: that is the definition of a basis (Part 4).

**Answer:** True.

---

## Vector Spaces #9(a) (also Linear Algebra #54(a))

? Are $\mathbf{v}_1 = (0, 2, -1)$, $\mathbf{v}_2 = (2, 2, 0)$ and $\mathbf{v}_3 = (6, 16, -5)$ linearly independent? If not, find a dependence relation.

**Step:** Write $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ entry by entry: $2x_2 + 6x_3 = 0$, $2x_1 + 2x_2 + 16x_3 = 0$, $-x_1 - 5x_3 = 0$.

**Step:** The first equation gives $x_2 = -3x_3$. The third gives $x_1 = -5x_3$.

**Step:** Put both into the second: $2(-5x_3) + 2(-3x_3) + 16x_3 = -10x_3 - 6x_3 + 16x_3 = 0$. This holds for **every** $x_3$, so $x_3$ is free.

**Step:** Take $x_3 = 1$: $x_1 = -5$, $x_2 = -3$. Check: $-5(0, 2, -1) - 3(2, 2, 0) + (6, 16, -5) = (0 - 6 + 6,\ -10 - 6 + 16,\ 5 + 0 - 5) = (0, 0, 0)$ ✓.

**Answer:** No, they are dependent: $-5\mathbf{v}_1 - 3\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$, so $\mathbf{v}_3 = 5\mathbf{v}_1 + 3\mathbf{v}_2$.

---

## Linear Algebra #50

? Show that $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (1, 1, 0)$, $\mathbf{v}_3 = (1, 1, 1)$ are independent, but $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4$ with $\mathbf{v}_4 = (2, 3, 4)$ are dependent. Write $\mathbf{v}_4$ as a combination of the others.

**Step:** The matrix of columns $\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$ is already in echelon form, with a pivot in every column. So $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are independent.

**Step:** Four vectors in $\mathbb{R}^3$ are always dependent: a $3 \times 4$ matrix has at most $3$ pivots, so one column has none.

**Step:** To find the relation, solve $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{v}_4$: $c_1 + c_2 + c_3 = 2$, $c_2 + c_3 = 3$, $c_3 = 4$.

**Step:** Back-substitute: $c_3 = 4$, $c_2 = 3 - 4 = -1$, $c_1 = 2 + 1 - 4 = -1$.

**Step:** Check: $-(1, 0, 0) - (1, 1, 0) + 4(1, 1, 1) = (2, 3, 4)$ ✓. (The sheet calls $\mathbf{v}_3$ "$\mathbf{v}_2$" by a typo.)

**Answer:** $\mathbf{v}_4 = -\mathbf{v}_1 - \mathbf{v}_2 + 4\mathbf{v}_3$.

---

## Vector Spaces #5 (also Linear Algebra #58)

? Let $\mathbf{v}_1 = (1, 1, 0, 0)$, $\mathbf{v}_2 = (1, 0, 1, 0)$, $\mathbf{v}_3 = (0, 0, 1, 1)$, $\mathbf{v}_4 = (0, 1, 0, 1)$. (a) Are they independent? (b) Do they span $\mathbb{R}^4$? (c) What is the dimension of their span?

**Step:** (a) Write $x_1\mathbf{v}_1 + \cdots + x_4\mathbf{v}_4 = \mathbf{0}$ entry by entry: $x_1 + x_2 = 0$, $x_1 + x_4 = 0$, $x_2 + x_3 = 0$, $x_3 + x_4 = 0$.

**Step:** (a) From the first three: $x_2 = -x_1$, $x_4 = -x_1$, $x_3 = -x_2 = x_1$. The fourth then reads $x_1 - x_1 = 0$, always true. So $x_1$ is free.

**Step:** (a) Take $x_1 = 1$: $(1, -1, 1, -1)$. So $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$, and the vectors are **dependent**.

**Step:** (b) The relation gives $\mathbf{v}_4 = \mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3$, so the span is the span of three vectors. Three columns give at most $3$ pivots, not one in each of the $4$ rows. They do **not** span $\mathbb{R}^4$.

**Step:** (c) $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are independent: their equations $x_1 + x_2 = 0$, $x_1 = 0$, $x_2 + x_3 = 0$, $x_3 = 0$ force all zero. So they are a basis of the span.

**Answer:** (a) Dependent: $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$. (b) No. (c) The span has dimension $3$.

---

## Vector Spaces #12(a) (also Linear Algebra #57)

? Suppose $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are independent. Show that $\mathbf{v}_1 = \mathbf{w}_1 - \mathbf{w}_2$, $\mathbf{v}_2 = \mathbf{w}_2 - \mathbf{w}_3$, $\mathbf{v}_3 = \mathbf{w}_3 - \mathbf{w}_1$ are dependent. Find a combination of the $\mathbf{v}$'s that gives $\mathbf{0}$.

**Step:** The vectors are built from differences. Try the simplest relation, the sum.

**Step:** $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = (\mathbf{w}_1 - \mathbf{w}_2) + (\mathbf{w}_2 - \mathbf{w}_3) + (\mathbf{w}_3 - \mathbf{w}_1)$.

**Step:** Each $\mathbf{w}$ appears once with $+$ and once with $-$, so everything cancels: the sum is $\mathbf{0}$.

**Step:** The coefficients $1, 1, 1$ are not all zero, so the $\mathbf{v}$'s are dependent. The independence of the $\mathbf{w}$'s does not carry over.

**Answer:** $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.

---

## Vector Spaces #12(b) (also Linear Algebra #57)

? Suppose $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are independent. Are $\mathbf{v}_1 = \mathbf{w}_1 + \mathbf{w}_2$, $\mathbf{v}_2 = \mathbf{w}_2 + \mathbf{w}_3$, $\mathbf{v}_3 = \mathbf{w}_3 + \mathbf{w}_1$ independent?

**Step:** Suppose $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$. Substitute the $\mathbf{w}$'s and regroup:

$$(x_1 + x_3)\,\mathbf{w}_1 + (x_1 + x_2)\,\mathbf{w}_2 + (x_2 + x_3)\,\mathbf{w}_3 = \mathbf{0}.$$

**Step:** The $\mathbf{w}$'s are independent, so each coefficient is $0$: $x_1 + x_3 = 0$, $x_1 + x_2 = 0$, $x_2 + x_3 = 0$.

**Step:** From the first two, $x_3 = -x_1$ and $x_2 = -x_1$. The third becomes $-2x_1 = 0$, so $x_1 = 0$, and then $x_2 = x_3 = 0$.

**Step:** Only the zero combination gives $\mathbf{0}$. Compare with #12(a): there the signs cancelled, here the sum is $2(\mathbf{w}_1 + \mathbf{w}_2 + \mathbf{w}_3) \ne \mathbf{0}$.

**Answer:** Yes, the $\mathbf{v}$'s are independent.

---

## Section 3: Subspaces

**The method.** A subset $H$ of $\mathbb{R}^n$ is a **subspace** when:

1. $\mathbf{0} \in H$ (quick first test: if it fails, stop),
2. $\mathbf{u}, \mathbf{v} \in H \Rightarrow \mathbf{u} + \mathbf{v} \in H$,
3. $\mathbf{u} \in H$, $c$ any number $\Rightarrow c\mathbf{u} \in H$.

To **prove** 2 and 3, take **general** vectors (with letters) and show the result has the defining property. To **disprove**, give **one** concrete example.

**Patterns to remember.** Every span is a subspace. Every solution set of a homogeneous system $A\mathbf{x} = \mathbf{0}$ is a subspace. An equation with a non-zero right side ($b_1 = 1$) is not. A product condition ($b_2b_3 = 0$) usually fails addition.

---

## Linear Algebra #37(a), (b)

? Which of the following subsets of $\mathbb{R}^3$ are subspaces? (a) The vectors with $b_1 = 0$. (b) The vectors with $b_1 = 1$.

**Step:** (a) Zero test: $(0, 0, 0)$ has $b_1 = 0$, so it is in the set.

**Step:** (a) Take general vectors $(0, u_2, u_3)$ and $(0, v_2, v_3)$. Their sum $(0, u_2 + v_2, u_3 + v_3)$ and a multiple $c(0, u_2, u_3) = (0, cu_2, cu_3)$ both have first entry $0$. So (a) **is** a subspace: the plane $b_1 = 0$.

**Step:** (b) Zero test: $(0, 0, 0)$ has $b_1 = 0 \ne 1$, so the zero vector is not in the set. Not a subspace.

**Step:** (b) Closure also fails: $(1, 0, 0) + (1, 0, 0) = (2, 0, 0)$ has $b_1 = 2$. The set is a plane parallel to (a), but it does not pass through the origin.

**Answer:** (a) is a subspace; (b) is not.

---

## Linear Algebra #37(c), (d), (e)

? Which of the following subsets of $\mathbb{R}^3$ are subspaces? (c) The vectors with $b_2b_3 = 0$. (d) All linear combinations of $(1, 1, 0)$ and $(2, 0, 1)$. (e) The vectors with $b_3 - b_2 + 3b_1 = 0$.

**Step:** (c) Zero test passes: $0 \cdot 0 = 0$. Multiples pass too: $(cb_2)(cb_3) = c^2b_2b_3 = 0$.

**Step:** (c) Addition fails: $(1, 1, 0)$ and $(1, 0, 1)$ are in the set ($1 \cdot 0 = 0$ and $0 \cdot 1 = 0$), but their sum $(2, 1, 1)$ has $b_2b_3 = 1 \ne 0$. So (c) is **not** a subspace. (It is the union of two planes.)

**Step:** (d) This is $\operatorname{Span}\{(1, 1, 0), (2, 0, 1)\}$. A sum of two combinations is a combination, and so is a multiple. So (d) **is** a subspace (a plane through the origin).

**Step:** (e) Zero test: $0 - 0 + 0 = 0$ ✓. If $\mathbf{u}$ and $\mathbf{v}$ satisfy the equation, then $\mathbf{u} + \mathbf{v}$ gives $0 + 0 = 0$, and $c\mathbf{u}$ gives $c \cdot 0 = 0$. So (e) **is** a subspace: it is $\operatorname{Null}\begin{bmatrix} 3 & -1 & 1 \end{bmatrix}$.

**Answer:** (c) is not a subspace; (d) and (e) are.

---

## Vector Spaces #1 (also Linear Algebra #39)

? Let $W = \{(6a - b,\ a + b,\ -7a) : a, b \in \mathbb{R}\}$. (a) Show that $W$ is a subspace of $\mathbb{R}^3$. (b) Find a spanning set for $W$.

**Step:** (b) first, because it makes (a) easy. Split the vector by its parameters: $(6a - b,\ a + b,\ -7a) = (6a,\ a,\ -7a) + (-b,\ b,\ 0)$.

**Step:** So $(6a - b,\ a + b,\ -7a) = a(6, 1, -7) + b(-1, 1, 0)$, and $W = \operatorname{Span}\{(6, 1, -7), (-1, 1, 0)\}$.

**Step:** (a) Directly: take two vectors of $W$ with parameters $(a, b)$ and $(a', b')$. Their sum is $(6(a + a') - (b + b'),\ (a + a') + (b + b'),\ -7(a + a'))$: the same shape, with parameters $a + a'$ and $b + b'$.

**Step:** (a) A multiple $c \cdot (6a - b, \dots)$ has the shape with parameters $ca$ and $cb$. And $a = b = 0$ gives $\mathbf{0} \in W$. So $W$ is a subspace. (Shorter: $W$ is a span, and every span is a subspace.)

**Answer:** $W$ is a subspace, spanned by $\{(6, 1, -7),\ (-1, 1, 0)\}$.

---

## Vector Spaces #8(a) (also Linear Algebra #53(a))

? Let $H = \{(s, s, 0) : s \in \mathbb{R}\}$ and $V = \operatorname{Span}\{(1, 0, 0), (0, 1, 0)\}$. Show that $H$ is a subspace of $V$.

**Step:** "Subspace of $V$" needs two things: $H$ is **inside** $V$, and $H$ is closed under the two operations.

**Step:** Inside: $(s, s, 0) = s(1, 0, 0) + s(0, 1, 0)$, a combination of the spanning vectors of $V$. So $H \subseteq V$.

**Step:** Closed under addition: $(s, s, 0) + (t, t, 0) = (s + t,\ s + t,\ 0)$, which has the form $(r, r, 0)$.

**Step:** Closed under scalars: $c(s, s, 0) = (cs, cs, 0)$, again of that form. And $s = 0$ gives $\mathbf{0} \in H$.

**Answer:** $H \subseteq V$ and $H$ is closed under addition and scalar multiplication, so $H$ is a subspace of $V$ (a line inside the plane $V$).

---

## Final Exam WS20/21 Q3(b)

? Let $W$ be the set of solutions $(x, y, z, t)$ of the system $x + 2y - z + 2t = 0$, $2x + 4y + z - 2t = 0$, $3x + 6y + 2z - 6t = 0$. Show that $W$ is a subspace of $\mathbb{R}^4$.

**Step:** Write the system as one matrix equation $A\mathbf{x} = \mathbf{0}$, with $A = \begin{bmatrix} 1 & 2 & -1 & 2 \\ 2 & 4 & 1 & -2 \\ 3 & 6 & 2 & -6 \end{bmatrix}$. So $W = \{\mathbf{x} \in \mathbb{R}^4 : A\mathbf{x} = \mathbf{0}\} = \operatorname{Null}(A)$.

**Step:** Zero: $A\mathbf{0} = \mathbf{0}$, so $\mathbf{0} \in W$.

**Step:** Addition: if $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0} + \mathbf{0} = \mathbf{0}$. So $\mathbf{u} + \mathbf{v} \in W$.

**Step:** Scalars: $A(c\mathbf{u}) = c\,A\mathbf{u} = c\,\mathbf{0} = \mathbf{0}$. So $c\mathbf{u} \in W$.

**Answer:** $W$ contains $\mathbf{0}$ and is closed under addition and scalar multiplication, so it is a subspace of $\mathbb{R}^4$. (Part (c), its basis and dimension, is in exam set 2.)

---

## Wrap-Up

The patterns of this set:

- **Is $\mathbf{b}$ in the span?** Reduce $[\mathbf{v}_1 \cdots \mathbf{v}_k \mid \mathbf{b}]$; a row $[0 \cdots 0 \mid c \ne 0]$ means no. A parameter $h$ in $\mathbf{b}$: set that last entry to $0$.
- **Do they span $\mathbb{R}^n$?** A pivot in every **row**. Fewer than $n$ vectors never span.
- **Independent?** A pivot in every **column**. Look first for quick relations: a parallel pair, a zero vector, a sum equal to $\mathbf{0}$ or to another vector. Pairwise non-parallel is **not** enough.
- **New vectors from independent $\mathbf{w}$'s:** regroup the relation in the $\mathbf{w}$'s and set each coefficient to $0$. Differences that cycle ($\mathbf{w}_1 - \mathbf{w}_2$, …) add up to $\mathbf{0}$.
- **Subspace?** Zero test, then closure with general vectors; one counterexample disproves. Spans and solution sets of $A\mathbf{x} = \mathbf{0}$ are always subspaces.

Next: **Vector Spaces Exam Set 2** — column space, null space, bases and dimension.

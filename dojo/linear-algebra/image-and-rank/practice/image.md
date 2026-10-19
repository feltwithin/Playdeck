:: id=image-01 kp=image d=2 section=image-and-rank-sec1
? **From Algebra Exercise Sheet "Linear Maps" #4(a) (also "Linear Algebra" #65(a)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^2$ be given by $L(v_1, v_2) = (v_2, v_1)$. Which of the following is the image of $L$?

1. The whole plane $\mathbb{R}^2$
2. The line $v_1 = v_2$
3. Only the zero vector, $\{\mathbf{0}\}$
4. The $x$-axis
5. The line $v_1 = -v_2$

**Correct:** 1

**Solution:**
**Step:** The image is the set of all outputs $L(\mathbf{v})$. To show it is the whole plane, we must be able to hit every target $(a, b)$ with some input.
**Step:** Given a target $(a, b)$, the input $(v_1, v_2) = (b, a)$ gives $L(b, a) = (a, b)$. This works for every $a$ and $b$, so every vector of $\mathbb{R}^2$ is an output.
**Step:** The other options are too small. For instance $(1, 2)$ is in the image (it equals $L(2, 1)$), yet it is not on the line $v_1 = v_2$, not on the line $v_1 = -v_2$, and not on the $x$-axis. The image is also not $\{\mathbf{0}\}$, since $L(1, 2) = (2, 1) \neq \mathbf{0}$.

---

:: id=image-02 kp=image d=2 section=image-and-rank-sec1
? **From Algebra Exercise Sheet "Linear Maps" #4(b) (also "Linear Algebra" #65(b)).** Let $L : \mathbb{R}^3 \to \mathbb{R}^2$ be given by $L(v_1, v_2, v_3) = (v_1, v_2)$. Which of the following is the image of $L$?

1. Only the zero vector, $\{\mathbf{0}\}$
2. The $x$-axis of $\mathbb{R}^2$
3. The whole plane $\mathbb{R}^2$
4. The line $v_1 = v_2$ in $\mathbb{R}^2$
5. The $y$-axis of $\mathbb{R}^2$

**Correct:** 3

**Solution:**
**Step:** The outputs of $L$ are vectors of $\mathbb{R}^2$, and the image is the set of those that actually occur. We ask whether a given target $(a, b)$ in $\mathbb{R}^2$ has some input.
**Step:** The input $(a, b, 0)$ gives $L(a, b, 0) = (a, b)$, for every $a$ and $b$. So every vector of $\mathbb{R}^2$ is in the image. (The third input entry is simply forgotten, so the choice $v_3 = 0$ is only one of many.)
**Step:** So $\operatorname{Im}(L) = \mathbb{R}^2$, the whole $xy$-plane. The smaller options each miss a vector that is an output: for example $(1, 2) = L(1, 2, 0)$ is on neither axis and not on the line $v_1 = v_2$.

---

:: id=image-03 kp=image d=1 section=image-and-rank-sec1
? **From Algebra Exercise Sheet "Linear Maps" #4(c) (also "Linear Algebra" #65(c)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^2$ be the zero map, $L(\mathbf{v}) = \mathbf{0}$ for every $\mathbf{v}$. Which of the following is the image of $L$?

1. The whole plane $\mathbb{R}^2$
2. The $x$-axis
3. The line $y = x$
4. The empty set
5. Only the zero vector, $\{\mathbf{0}\}$

**Correct:** 5

**Solution:**
**Step:** The image is the set of all outputs of $L$. We ask what values $L(\mathbf{v})$ can take as $\mathbf{v}$ ranges over $\mathbb{R}^2$.
**Step:** The zero map has exactly one output value, $\mathbf{0}$, whatever the input. So $\operatorname{Im}(L) = \{\mathbf{0}\}$.
**Step:** The image is never empty, because $L(\mathbf{0})$ is always an output and $\mathbf{0}$ is always in the image. The other options contain vectors such as $(1, 0)$ that are never produced by the zero map.

---

:: id=image-04 kp=image d=2 section=image-and-rank-sec1
? **From Algebra Exercise Sheet "Linear Maps" #4(d) (also "Linear Algebra" #65(d)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^2$ be given by $L(v_1, v_2) = (v_1, v_1)$. Which of the following is the image of $L$?

1. The whole plane $\mathbb{R}^2$
2. Only the zero vector, $\{\mathbf{0}\}$
3. The $x$-axis
4. The line $y = -x$
5. The line $y = x$

**Correct:** 5

**Solution:**
**Step:** Every output has the form $(v_1, v_1)$: the two entries are equal, and $v_2$ has no effect at all. So the outputs are exactly the vectors $(a, a)$.
**Step:** Every vector $(a, a)$ does occur, since $L(a, 0) = (a, a)$. So $\operatorname{Im}(L) = \{(a, a) : a \in \mathbb{R}\}$, the line $y = x$.
**Step:** The vector $(1, 2)$ has unequal entries, so it is never an output, which rules out the whole plane. The $x$-axis contains $(1, 0)$ and the line $y = -x$ contains $(1, -1)$; neither has equal entries. And $\{\mathbf{0}\}$ is too small, since $L(1, 0) = (1, 1)$.

---

:: id=image-05 kp=image d=3 section=image-and-rank-sec2
? **From Algebra Exercise Sheet "Linear Maps" #4(e) (also "Linear Algebra" #65(e)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^3$ be given by $L(x, y) = (2x - y,\ 3x + 4y,\ x - 5y)$. Which of the following is the image of $L$?

1. The whole space $\mathbb{R}^3$
2. $\operatorname{Span}\{(2, 3, 1)\}$, a line
3. $\operatorname{Span}\{(2, 3, 1),\ (-1, 4, -5)\}$, a plane
4. $\operatorname{Span}\{(2, -1),\ (3, 4)\}$
5. The line through $(2, 3, 1)$ and $(-1, 4, -5)$ that does not pass through the origin

**Correct:** 3

**Solution:**
**Step:** The image of a linear map is the column space of its standard matrix. Here the matrix is $A = \begin{bmatrix} 2 & -1 \\ 3 & 4 \\ 1 & -5 \end{bmatrix}$, and the output is $A\begin{bmatrix} x \\ y \end{bmatrix} = x\begin{bmatrix} 2 \\ 3 \\ 1 \end{bmatrix} + y\begin{bmatrix} -1 \\ 4 \\ -5 \end{bmatrix}$.
**Step:** So the outputs are exactly the combinations of the two columns, which means $\operatorname{Im}(L) = \operatorname{Span}\{(2, 3, 1), (-1, 4, -5)\}$. Note the second column is $(-1, 4, -5)$, with a $-5$ in the last entry.
**Step:** The two columns are not multiples of each other, so they are independent and the image is a **plane** through the origin, of dimension $2$. A plane cannot fill $\mathbb{R}^3$, which needs three independent columns, so option 1 is wrong, and one column alone gives only a line (option 2).
**Step:** Option 4 uses the rows of the matrix, which live in $\mathbb{R}^2$, not in the output space $\mathbb{R}^3$. Option 5 describes a set not through the origin, but an image always contains $\mathbf{0}$.

---

:: id=image-06 kp=image d=1 section=image-and-rank-sec1
? Let $T(x, y, z) = (x + 3y,\ 2x - y,\ 4x + y)$. Find $k$ such that $\mathbf{v} = (5, -4, k)$ belongs to $\operatorname{Im}(T)$.

**Answer:** -2

**Solution:**
**Step:** $\mathbf{v}$ is in the image exactly when some input $(x, y, z)$ has $T(x, y, z) = \mathbf{v}$. So we need $x + 3y = 5$, $2x - y = -4$ and $4x + y = k$. The variable $z$ does not appear.
**Step:** The first two equations have no $k$. From the second, $y = 2x + 4$. Substituting into the first: $x + 6x + 12 = 5$, so $x = -1$ and $y = 2$.
**Step:** The third entry then gives $k = 4(-1) + 2 = -2$.
**Step:** Check: $T(-1, 2, 0) = (-1 + 6,\ -2 - 2,\ -4 + 2) = (5, -4, -2)$.

---

:: id=image-07 kp=image d=2 section=image-and-rank-sec1
? The map $T$ has standard matrix $\begin{bmatrix} 2 & -1 & 0 \\ 1 & 3 & 0 \\ -3 & 4 & 0 \end{bmatrix}$. Find $k$ such that $\mathbf{v} = (4, -5, k)$ belongs to $\operatorname{Im}(T)$.

**Answer:** -11

**Solution:**
**Step:** The output for an input $(x, y, z)$ is $(2x - y,\ x + 3y,\ -3x + 4y)$, since the third column is zero and $z$ does nothing. $\mathbf{v}$ is in the image when this equals $(4, -5, k)$ for some $x$ and $y$.
**Step:** The first two entries give $2x - y = 4$ and $x + 3y = -5$. From the first, $y = 2x - 4$. In the second: $x + 6x - 12 = -5$, so $x = 1$ and $y = -2$.
**Step:** The third entry is then $k = -3(1) + 4(-2) = -11$.
**Step:** Check: $T(1, -2, 0) = (2 + 2,\ 1 - 6,\ -3 - 8) = (4, -5, -11)$.

---

:: id=image-08 kp=image d=3 section=image-and-rank-sec1
? Let $T(x, y, z) = (x + y,\ y + z,\ x - z)$. Find $k$ such that $\mathbf{v} = (k, 3, 5)$ belongs to $\operatorname{Im}(T)$.

**Answer:** 8

**Solution:**
**Step:** $\mathbf{v}$ is in the image exactly when the equations $x + y = k$, $y + z = 3$ and $x - z = 5$ have a solution $(x, y, z)$. Now $k$ is in the **first** equation, and all three unknowns appear, so we cannot just read off the input.
**Step:** Look at how the entries are related. Subtracting the second equation from the first gives $(x + y) - (y + z) = x - z$, so $k - 3 = x - z$.
**Step:** The third equation says $x - z = 5$, so $k - 3 = 5$ and $k = 8$.
**Step:** Check by finding an input: take $z = 0$, then $x = 5$, $y = 3$, and $x + y = 8$ ✓. Indeed $T(5, 3, 0) = (8, 3, 5)$. The image consists of the vectors whose first entry is the sum of the other two, which is why $k = 3 + 5$.

---

:: id=image-09 kp=image d=2 section=image-and-rank-sec2
? The standard matrix of $T$ and a vector $\mathbf{b}$ are $A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{bmatrix}$ and $\mathbf{b} = (1, 5, 3)$. There is exactly one $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$. Find $x_1 - x_3$.

**Answer:** -1

**Solution:**
**Step:** $\mathbf{b}$ is in the image when $A\mathbf{x} = \mathbf{b}$ is consistent; the problem tells us there is exactly one solution, so we solve the system by elimination.
**Step:** Row $3$ gives $x_1 = 3 - x_3$. Row $1$ gives $2x_1 + x_2 = 1$, so $x_2 = 1 - 2x_1 = 1 - 6 + 2x_3 = -5 + 2x_3$.
**Step:** Row $2$ gives $x_2 + 3x_3 = 5$, so $-5 + 2x_3 + 3x_3 = 5$, hence $5x_3 = 10$ and $x_3 = 2$. Then $x_1 = 1$ and $x_2 = -1$.
**Step:** So $x_1 - x_3 = 1 - 2 = -1$. Check: $A(1, -1, 2) = (2 - 1,\ -1 + 6,\ 1 + 2) = (1, 5, 3)$ ✓.

---

:: id=image-10 kp=image d=2 section=image-and-rank-sec2
? The standard matrix of $T$ and a vector $\mathbf{b}$ are $A = \begin{bmatrix} 1 & -2 & 3 \\ 2 & 1 & 0 \\ 0 & 1 & -1 \end{bmatrix}$ and $\mathbf{b} = (11, 5, -3)$. There is exactly one $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$. Find $x_1 + x_2$.

**Answer:** 2

**Solution:**
**Step:** $\mathbf{b}$ is in $\operatorname{Im}(T) = \operatorname{Col}(A)$ when $A\mathbf{x} = \mathbf{b}$ is consistent. We solve it, since a unique solution exists.
**Step:** Row $3$ gives $x_2 - x_3 = -3$, so $x_3 = x_2 + 3$. Row $2$ gives $2x_1 + x_2 = 5$, so $x_1 = \tfrac{5 - x_2}{2}$.
**Step:** Row $1$: $x_1 - 2x_2 + 3x_3 = 11$. Substitute: $\tfrac{5 - x_2}{2} - 2x_2 + 3x_2 + 9 = 11$. Multiply by $2$: $5 - x_2 + 2x_2 + 18 = 22$, so $x_2 = -1$.
**Step:** Then $x_1 = \tfrac{5 + 1}{2} = 3$ and $x_3 = 2$, so $x_1 + x_2 = 3 - 1 = 2$. Check: $A(3, -1, 2) = (3 + 2 + 6,\ 6 - 1,\ -1 - 2) = (11, 5, -3)$ ✓.

---

:: id=image-11 kp=image d=3 section=image-and-rank-sec2
? The map $T : \mathbb{R}^3 \to \mathbb{R}^4$ is given by $T(x_1, x_2, x_3) = (x_1 + x_2,\ x_2 - x_3,\ 2x_1 - x_3,\ 0)$, and $\mathbf{b} = (1, -4, 1, 0)$. There is exactly one $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$. Find $x_1 - x_3$.

**Answer:** -1

**Solution:**
**Step:** $\mathbf{b}$ is in the image when $T(\mathbf{x}) = \mathbf{b}$ has a solution. The fourth entries of $T(\mathbf{x})$ and $\mathbf{b}$ are both $0$, so that row says $0 = 0$ and is harmless. The three real equations are $x_1 + x_2 = 1$, $x_2 - x_3 = -4$, $2x_1 - x_3 = 1$.
**Step:** From the first, $x_2 = 1 - x_1$. The second becomes $1 - x_1 - x_3 = -4$, so $x_1 + x_3 = 5$.
**Step:** Add this to the third equation: $(2x_1 - x_3) + (x_1 + x_3) = 1 + 5$, so $3x_1 = 6$, $x_1 = 2$. Then $x_3 = 3$ and $x_2 = -1$.
**Step:** So $x_1 - x_3 = 2 - 3 = -1$. Check: $T(2, -1, 3) = (1, -4, 4 - 3, 0) = (1, -4, 1, 0)$ ✓.

---

:: id=image-12 kp=image d=4 section=image-and-rank-sec2
? The standard matrix of $T$ is $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 4 \\ 3 & 7 & 5 \end{bmatrix}$, and the vectors $\mathbf{b}_1 = (1, 2, 3)$, $\mathbf{b}_2 = (1, 1, 3)$, $\mathbf{b}_3 = (2, -1, 1)$ are given. Consider the statements:

I. $\mathbf{b}_1 \in \operatorname{Im}(T)$

II. $\mathbf{b}_2 \in \operatorname{Im}(T)$

III. $\mathbf{b}_3 \in \operatorname{Im}(T)$

Which statements are true?

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** $\operatorname{Im}(T) = \operatorname{Col}(A)$, so $\mathbf{b}$ is in the image exactly when $A\mathbf{x} = \mathbf{b}$ is consistent. Row-reduce $A$ first to see which right-hand sides can occur: $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 2]$, $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ 2]$, and $R_3 := R_3 - R_2$ gives a zero row.
**Step:** The same operations on the right-hand side $(b_1, b_2, b_3)$ turn it into $(b_1,\ b_2 - 2b_1,\ b_3 - 3b_1 - (b_2 - 2b_1)) = (b_1, \ldots,\ b_3 - b_1 - b_2)$. The last row of the augmented matrix is $[0\ \ 0\ \ 0 \mid b_3 - b_1 - b_2]$, so the system is consistent exactly when $b_3 = b_1 + b_2$.
**Step:** Statement I: $\mathbf{b}_1 = (1, 2, 3)$ has $1 + 2 = 3$ ✓, so it is in the image (it is the first column of $A$). Statement II: $\mathbf{b}_2 = (1, 1, 3)$ has $1 + 1 = 2 \neq 3$, so it is **not** in the image. Statement III: $\mathbf{b}_3 = (2, -1, 1)$ has $2 - 1 = 1$ ✓, so it is in the image.
**Step:** The true statements are I and III, option 3. A quick sanity check: the rank of $A$ is $2$, so the image is a plane, and one linear condition ($b_3 = b_1 + b_2$) is what we expect.

---

:: id=image-13 kp=image d=3 section=image-and-rank-sec2
? The standard matrix of $T$ and a vector $\mathbf{b}$ are $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 4 \\ 3 & 7 & 5 \end{bmatrix}$ and $\mathbf{b} = (3, 8, 11)$. The vector $\mathbf{b}$ is in $\operatorname{Im}(T)$. Find the vector $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$ whose third entry is $0$. Enter it as a column.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -1 \\ 2 \\ 0 \end{pmatrix}

**Solution:**
**Step:** To find an input that reaches $\mathbf{b}$, solve $A\mathbf{x} = \mathbf{b}$ by row-reducing the augmented matrix $[A \mid \mathbf{b}]$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 2 \mid 2]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ 2 \mid 2]$.
**Step:** $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0 \mid 0]$. The right side is $0$, so the system is consistent and $\mathbf{b}$ is in the image. The pivots are in columns $1$ and $2$, so $x_3$ is free, which is why the problem fixes $x_3 = 0$.
**Step:** Row $2$ reads $x_2 + 2x_3 = 2$, so with $x_3 = 0$ we get $x_2 = 2$. Row $1$ reads $x_1 + 2x_2 + x_3 = 3$, so $x_1 = 3 - 4 = -1$.
**Step:** Check: $A(-1, 2, 0) = (-1 + 4,\ -2 + 10,\ -3 + 14) = (3, 8, 11)$ ✓. Other choices of $x_3$ give other valid inputs, such as $(2, 0, 1)$.

---

:: id=image-14 kp=image d=1 section=image-and-rank-sec3
? The standard matrix of $T$ is $\begin{bmatrix} 3 & -6 & 9 \\ -1 & 2 & -3 \\ 2 & -4 & 6 \end{bmatrix}$. Find $\operatorname{rank}(T)$.

**Answer:** 1

**Solution:**
**Step:** The rank of $T$ equals the rank of its standard matrix, the number of pivots in an echelon form.
**Step:** Every row is a multiple of $[1\ \ -2\ \ 3]$: row $1$ is $3$ times it, row $2$ is $-1$ times it and row $3$ is $2$ times it. So $R_1 \leftrightarrow R_2$ and then two row operations leave a single non-zero row.
**Step:** There is one pivot, so $\operatorname{rank}(T) = 1$: the image is a line.

---

:: id=image-15 kp=image d=2 section=image-and-rank-sec3
? Find $\operatorname{rank}(T)$ for $T(x, y, z) = (2x + y,\ x - z,\ 3x + y - z)$.

**Answer:** 2

**Solution:**
**Step:** $\operatorname{rank}(T) = \operatorname{rank}(A)$ for the standard matrix $A$, which counts the pivots after row reduction. Here $A = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 0 & -1 \\ 3 & 1 & -1 \end{bmatrix}$.
**Step:** Swap $R_1 \leftrightarrow R_2$ so that the pivot is $1$. Then $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 2]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ 2]$.
**Step:** $R_3 := R_3 - R_2$ gives a zero row. The echelon form has two pivots, so $\operatorname{rank}(T) = 2$. (Indeed the third output entry is the sum of the first two.)

---

:: id=image-16 kp=image d=3 section=image-and-rank-sec3
? The standard matrix of $T$ is $\begin{bmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 3 \\ 3 & 6 & 1 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$. Find $\operatorname{rank}(T)$.

**Answer:** 3

**Solution:**
**Step:** The rank is the number of pivots of the standard matrix after row reduction. The last row is already zero, so it cannot contribute a pivot.
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 2]$.
**Step:** The next pivot is the $1$ in column $3$ of row $2$. $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$, a pivot in column $4$.
**Step:** The pivots are in columns $1$, $3$ and $4$, so $\operatorname{rank}(T) = 3$. The zero row costs one rank, and the image is a $3$-dimensional subspace of $\mathbb{R}^4$.

---

:: id=image-17 kp=image d=4 section=image-and-rank-sec3
? Find $\operatorname{rank}(T)$ for $T(x, y, z, w) = (x + y + 2z - w,\ 2x + 3y + z,\ 3x + 4y + 3z - w,\ x + 2y - z + w)$.

**Answer:** 2

**Solution:**
**Step:** $\operatorname{rank}(T) = \operatorname{rank}(A)$, the number of pivots of $A = \begin{bmatrix} 1 & 1 & 2 & -1 \\ 2 & 3 & 1 & 0 \\ 3 & 4 & 3 & -1 \\ 1 & 2 & -1 & 1 \end{bmatrix}$. Four output entries do not guarantee rank $4$, so we reduce carefully.
**Step:** Clear column $1$: $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -3\ \ 2]$, $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ -3\ \ 2]$ and $R_4 := R_4 - R_1$ gives $[0\ \ 1\ \ -3\ \ 2]$.
**Step:** All three remaining rows are now equal. Clearing column $2$ with $R_3 := R_3 - R_2$ and $R_4 := R_4 - R_2$ makes both zero.
**Step:** Only rows $1$ and $2$ survive, with pivots in columns $1$ and $2$, so $\operatorname{rank}(T) = 2$. A sanity check on the original rows: row $3$ is row $1$ plus row $2$, and row $4$ is row $2$ minus row $1$.

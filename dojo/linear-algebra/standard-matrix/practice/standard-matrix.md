:: id=standard-matrix-01 kp=standard-matrix d=1 section=standard-matrix-sec1
? The images of the standard basis vectors $\mathbf{i}$ and $\mathbf{j}$ under a linear map $T$ are $\begin{bmatrix} 6 \\ -1 \end{bmatrix}$ and $\begin{bmatrix} -3 \\ 4 \end{bmatrix}$. Find the standard matrix of $T$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 6 & -3 \\ -1 & 4 \end{pmatrix}

**Solution:**
**Step:** For a linear map $T$ on $\mathbb{R}^2$, the standard matrix is $A = \begin{bmatrix} T(\mathbf{i}) & T(\mathbf{j}) \end{bmatrix}$: the image of $\mathbf{i}$ is the first column and the image of $\mathbf{j}$ is the second column.
**Step:** The first column is $T(\mathbf{i}) = (6, -1)$ and the second column is $T(\mathbf{j}) = (-3, 4)$.
**Step:** Placing them side by side gives the matrix with rows $(6, -3)$ and $(-1, 4)$. Each image stands upright as a column; writing it along a row would give the transpose, which is a different map.

---

:: id=standard-matrix-02 kp=standard-matrix d=2 section=standard-matrix-sec1
? Given that $\mathbf{i}, \mathbf{j}, \mathbf{k}$ is the standard basis of $\mathbb{R}^3$, the images of $\mathbf{i}, \mathbf{j}, \mathbf{k}$ under a linear map $T$ are $\begin{bmatrix} 3 \\ -2 \\ 5 \end{bmatrix}$, $\begin{bmatrix} 0 \\ 1 \\ -4 \end{bmatrix}$ and $\begin{bmatrix} -1 \\ 6 \\ 2 \end{bmatrix}$. Find the standard matrix of $T$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 3 & 0 & -1 \\ -2 & 1 & 6 \\ 5 & -4 & 2 \end{pmatrix}

**Solution:**
**Step:** The standard matrix of a linear map on $\mathbb{R}^3$ is $A = \begin{bmatrix} T(\mathbf{i}) & T(\mathbf{j}) & T(\mathbf{k}) \end{bmatrix}$, with the three images as its columns in this order.
**Step:** The input and output both have three entries, so $A$ is $3 \times 3$. The first column is $(3, -2, 5)$, the second is $(0, 1, -4)$ and the third is $(-1, 6, 2)$.
**Step:** Writing the columns side by side, the rows of $A$ are $(3, 0, -1)$, $(-2, 1, 6)$ and $(5, -4, 2)$. As a check, the second column of $A$ is $(0, 1, -4)$, which is $T(\mathbf{j})$.

---

:: id=standard-matrix-03 kp=standard-matrix d=3 section=standard-matrix-sec1
? A linear map $T : \mathbb{R}^4 \to \mathbb{R}^3$ sends the standard basis vectors $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3, \mathbf{e}_4$ to $\begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}$, $\begin{bmatrix} -1 \\ 3 \\ 0 \end{bmatrix}$, $\begin{bmatrix} 4 \\ 1 \\ -2 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ -5 \\ 6 \end{bmatrix}$. Find the standard matrix of $T$.

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & -1 & 4 & 0 \\ 0 & 3 & 1 & -5 \\ 2 & 0 & -2 & 6 \end{pmatrix}

**Solution:**
**Step:** For $T : \mathbb{R}^n \to \mathbb{R}^m$, the standard matrix is the $m \times n$ matrix $A = \begin{bmatrix} T(\mathbf{e}_1) & \cdots & T(\mathbf{e}_n) \end{bmatrix}$. One column per input entry, one row per output entry.
**Step:** The input has $4$ entries, so $A$ has $4$ columns. The output has $3$ entries, so $A$ has $3$ rows. The matrix is $3 \times 4$.
**Step:** The columns are, in order, $(1, 0, 2)$, $(-1, 3, 0)$, $(4, 1, -2)$ and $(0, -5, 6)$. Reading across the rows gives $(1, -1, 4, 0)$, $(0, 3, 1, -5)$ and $(2, 0, -2, 6)$.
**Step:** Check the size: a $3 \times 4$ matrix times a vector in $\mathbb{R}^4$ gives a vector in $\mathbb{R}^3$, exactly what $T$ does. A $4 \times 3$ matrix would have the wrong shape.

---

:: id=standard-matrix-04 kp=standard-matrix d=1 section=standard-matrix-sec2
? The diagram shows the standard basis vectors $\mathbf{i}, \mathbf{j}$ of $\mathbb{R}^2$ and their images $\mathbf{i}', \mathbf{j}'$ under a linear map $T$. Find the standard matrix of $T$.

![The vectors i and j with images i' ending at (2, -3) and j' ending at (-3, -1)](https://posh-nightingale-269.convex.site/dojo/figures/4d9b97393965384a.svg)

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & -3 \\ -3 & -1 \end{pmatrix}

**Solution:**
**Step:** The standard matrix has columns $T(\mathbf{i}) = \mathbf{i}'$ and $T(\mathbf{j}) = \mathbf{j}'$. Each arrow starts at the origin, so the coordinates of its tip are the entries of the vector.
**Step:** The tip of $\mathbf{i}'$ is $2$ to the right and $3$ below the origin, so $\mathbf{i}' = (2, -3)$. The tip of $\mathbf{j}'$ is $3$ to the left and $1$ below, so $\mathbf{j}' = (-3, -1)$.
**Step:** Using them as columns, the matrix has rows $(2, -3)$ and $(-3, -1)$.

---

:: id=standard-matrix-05 kp=standard-matrix d=1 section=standard-matrix-sec2
? In the diagram, $\mathbf{i}'$ and $\mathbf{j}'$ are the images of the standard basis vectors $\mathbf{i}$ and $\mathbf{j}$ under a linear map $T$. Find the standard matrix of $T$.

![The vectors i and j with images i' ending at (-1, 3) and j' ending at (2, 1)](https://posh-nightingale-269.convex.site/dojo/figures/b38d42b4f61e5ea9.svg)

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -1 & 2 \\ 3 & 1 \end{pmatrix}

**Solution:**
**Step:** The standard matrix is $\begin{bmatrix} T(\mathbf{i}) & T(\mathbf{j}) \end{bmatrix}$. We read the tips of $\mathbf{i}'$ and $\mathbf{j}'$ from the axes, remembering that left of the origin is negative.
**Step:** The tip of $\mathbf{i}'$ is $1$ to the left of the $y$-axis and $3$ up, so $\mathbf{i}' = (-1, 3)$. The tip of $\mathbf{j}'$ is $2$ to the right and $1$ up, so $\mathbf{j}' = (2, 1)$.
**Step:** The columns $(-1, 3)$ and $(2, 1)$ give the matrix with rows $(-1, 2)$ and $(3, 1)$.

---

:: id=standard-matrix-06 kp=standard-matrix d=2 section=standard-matrix-sec2
? The diagram shows $\mathbf{i}, \mathbf{j}$ and their images under a linear map $T$. Find the standard matrix of $T$.

![The vectors i and j with images i' ending at (3, 3) and j' ending at (-2, 1)](https://posh-nightingale-269.convex.site/dojo/figures/c8b8c68fcb62f45e.svg)

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 3 & -2 \\ 3 & 1 \end{pmatrix}

**Solution:**
**Step:** The images of the standard basis vectors are the columns of the standard matrix: $A = \begin{bmatrix} T(\mathbf{i}) & T(\mathbf{j}) \end{bmatrix}$. We first read both arrows.
**Step:** The blue arrow $\mathbf{i}'$ ends at $x = 3$, $y = 3$, so $T(\mathbf{i}) = (3, 3)$. The orange arrow $\mathbf{j}'$ ends at $x = -2$, $y = 1$, so $T(\mathbf{j}) = (-2, 1)$. Note that $\mathbf{j}'$ is *not* above $\mathbf{j}$: its $x$-entry is nonzero.
**Step:** Placing the columns side by side gives the matrix with rows $(3, -2)$ and $(3, 1)$.

---

:: id=standard-matrix-07 kp=standard-matrix d=1 section=standard-matrix-sec3
? A linear map $T$ has the standard matrix $\begin{bmatrix} 2 & -3 \\ 7 & 1 \end{bmatrix}$. Find the images of the standard basis vectors $\mathbf{i}$ and $\mathbf{j}$.

Enter each image as a $2 \times 1$ matrix.

**Input:** $T(\mathbf{i}) =$
**Answer:** \begin{pmatrix} 2 \\ 7 \end{pmatrix}
**Input:** $T(\mathbf{j}) =$
**Answer:** \begin{pmatrix} -3 \\ 1 \end{pmatrix}

**Solution:**
**Step:** If $A$ is the standard matrix of $T$, then $T(\mathbf{e}_k) = A\mathbf{e}_k$, and multiplying $A$ by $\mathbf{e}_k$ picks out the $k$-th column of $A$.
**Step:** The first column of $A$ is $(2, 7)$, so $T(\mathbf{i}) = (2, 7)$. Directly, $\begin{bmatrix} 2 & -3 \\ 7 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 7 \end{bmatrix}$.
**Step:** The second column is $(-3, 1)$, so $T(\mathbf{j}) = (-3, 1)$. Each image is a column, so we read down the matrix, not along the rows.

---

:: id=standard-matrix-08 kp=standard-matrix d=2 section=standard-matrix-sec3
? A linear map $T$ has the standard matrix $\begin{bmatrix} -3 & 2 & 0 \\ 1 & -4 & 5 \\ 6 & 0 & -1 \end{bmatrix}$. Find the images of $\mathbf{i}, \mathbf{j}$ and $\mathbf{k}$.

Enter each image as a $3 \times 1$ matrix.

**Input:** $T(\mathbf{i}) =$
**Answer:** \begin{pmatrix} -3 \\ 1 \\ 6 \end{pmatrix}
**Input:** $T(\mathbf{j}) =$
**Answer:** \begin{pmatrix} 2 \\ -4 \\ 0 \end{pmatrix}
**Input:** $T(\mathbf{k}) =$
**Answer:** \begin{pmatrix} 0 \\ 5 \\ -1 \end{pmatrix}

**Solution:**
**Step:** For the standard matrix $A$, $T(\mathbf{e}_k) = A\mathbf{e}_k$ is the $k$-th column of $A$. So the images of $\mathbf{i}, \mathbf{j}, \mathbf{k}$ are the first, second and third columns.
**Step:** The first column is $(-3, 1, 6)$ and the second is $(2, -4, 0)$. A zero in a column is still an entry of the image, so it stays.
**Step:** The third column is $(0, 5, -1)$. So $T(\mathbf{i}) = (-3, 1, 6)$, $T(\mathbf{j}) = (2, -4, 0)$, $T(\mathbf{k}) = (0, 5, -1)$.

---

:: id=standard-matrix-09 kp=standard-matrix d=2 section=standard-matrix-sec3
? A linear map $T : \mathbb{R}^4 \to \mathbb{R}^3$ has the standard matrix $\begin{bmatrix} 1 & -2 & 0 & 4 \\ 3 & 5 & -1 & 2 \\ 0 & 6 & 7 & -3 \end{bmatrix}$. Find the image of $\mathbf{e}_3 = (0, 0, 1, 0)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 0 \\ -1 \\ 7 \end{pmatrix}

**Solution:**
**Step:** The image of $\mathbf{e}_k$ under $T(\mathbf{v}) = A\mathbf{v}$ is $A\mathbf{e}_k$, the $k$-th column of $A$. Here $k = 3$.
**Step:** The third column of $A$ is $(0, -1, 7)$. We can confirm by multiplying: the product of $A$ with $(0, 0, 1, 0)$ takes $0$ times columns $1, 2, 4$ and $1$ times column $3$.
**Step:** So $T(\mathbf{e}_3) = (0, -1, 7)$, a vector in $\mathbb{R}^3$ because $A$ has three rows.

---

:: id=standard-matrix-10 kp=standard-matrix d=1 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Maps" #3(a).** Let $P : \mathbb{R}^3 \to \mathbb{R}^2$ be the projection onto the $xy$-plane, $P(x, y, z) = (x, y)$. Find its standard matrix.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The rows of the standard matrix are the coefficients of $x, y, z$ in each output entry. The input has three entries and the output has two, so the matrix is $2 \times 3$.
**Step:** The first output entry is $x = 1\cdot x + 0\cdot y + 0\cdot z$, giving the row $(1, 0, 0)$. The second is $y = 0\cdot x + 1\cdot y + 0\cdot z$, giving the row $(0, 1, 0)$.
**Step:** So the matrix has rows $(1, 0, 0)$ and $(0, 1, 0)$. It keeps the first two entries and drops the third.

---

:: id=standard-matrix-11 kp=standard-matrix d=1 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Maps" #3(b).** Let $F : \mathbb{R}^3 \to \mathbb{R}^3$ be the reflection through the $xy$-plane, $F(x, y, z) = (x, y, -z)$. Find its standard matrix.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix}

**Solution:**
**Step:** The standard matrix has the images of $\mathbf{i}, \mathbf{j}, \mathbf{k}$ as its columns. Equivalently, its rows are the coefficients of $x, y, z$ in the three output entries.
**Step:** $F(\mathbf{i}) = F(1, 0, 0) = (1, 0, 0)$ and $F(\mathbf{j}) = (0, 1, 0)$. A point in the $xy$-plane is not moved by a reflection through that plane. $F(\mathbf{k}) = F(0, 0, 1) = (0, 0, -1)$, which is flipped to the other side.
**Step:** The three columns give the diagonal matrix with entries $1, 1, -1$.

---

:: id=standard-matrix-12 kp=standard-matrix d=2 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Maps" #3(c).** Find the standard matrix of the map $L : \mathbb{R}^2 \to \mathbb{R}^3$ given by $L(x, y) = (2x - y,\ 3x + 4y,\ x - 5y)$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & -1 \\ 3 & 4 \\ 1 & -5 \end{pmatrix}

**Solution:**
**Step:** For a map given by a formula, the standard matrix has one row per output entry, and the entries of that row are the coefficients of $x$ and $y$ in it. The input has $2$ entries and the output $3$, so the matrix is $3 \times 2$.
**Step:** The first output $2x - y$ has coefficients $2$ and $-1$. The second, $3x + 4y$, has $3$ and $4$. The third, $x - 5y$, has $1$ and $-5$.
**Step:** Stacking the three rows gives the matrix. Check with columns: $L(1, 0) = (2, 3, 1)$ is the first column and $L(0, 1) = (-1, 4, -5)$ is the second.

---

:: id=standard-matrix-13 kp=standard-matrix d=1 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #62(a).** Find the standard matrix of the linear map $T(v_1, v_2) = (v_2, v_1)$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The rows of the standard matrix are the coefficients of $v_1$ and $v_2$ in the output entries, a $0$ where a variable is missing.
**Step:** The first output entry is $v_2 = 0\cdot v_1 + 1\cdot v_2$, giving the row $(0, 1)$. The second is $v_1 = 1\cdot v_1 + 0\cdot v_2$, giving the row $(1, 0)$.
**Step:** The matrix has rows $(0, 1)$ and $(1, 0)$. It swaps the two entries of any vector it multiplies.

---

:: id=standard-matrix-14 kp=standard-matrix d=1 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #62(b).** Find the standard matrix of the linear map $T(v_1, v_2) = (v_1, v_1)$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}

**Solution:**
**Step:** Each output entry gives one row of the matrix: the coefficients of $v_1$ and $v_2$ in that entry.
**Step:** The first entry is $v_1 = 1\cdot v_1 + 0\cdot v_2$, so the first row is $(1, 0)$. The second entry is also $v_1$, so the second row is $(1, 0)$ as well.
**Step:** The matrix has two equal rows. Check with columns: $T(\mathbf{i}) = (1, 1)$ and $T(\mathbf{j}) = (0, 0)$, which are the columns $(1, 1)$ and $(0, 0)$.

---

:: id=standard-matrix-15 kp=standard-matrix d=2 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #62(c).** Find the standard matrix of the linear map $T(v_1, v_2) = (0, v_1)$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The rows of the standard matrix are the coefficients of $v_1, v_2$ in the output entries. A constant $0$ is a legal output entry; it simply has all coefficients $0$.
**Step:** The first output entry is $0$, so the first row is $(0, 0)$. The second output entry is $v_1 = 1\cdot v_1 + 0\cdot v_2$, so the second row is $(1, 0)$. The coefficient of $v_1$ comes first, and $v_2$ does not appear.
**Step:** The matrix has rows $(0, 0)$ and $(1, 0)$. Check with columns: $T(\mathbf{i}) = (0, 1)$ is the first column and $T(\mathbf{j}) = (0, 0)$ is the second.

---

:: id=standard-matrix-16 kp=standard-matrix d=2 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #75(a).** Find the standard matrix of $T : \mathbb{R}^4 \to \mathbb{R}^2$, $T(x_1, x_2, x_3, x_4) = (x_2, x_3)$.

Enter a $2 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The input has four entries and the output has two, so the matrix is $2 \times 4$. Row $r$ holds the coefficients of $x_1, x_2, x_3, x_4$ in the $r$-th output entry.
**Step:** The first output entry is $x_2$, so its row is $(0, 1, 0, 0)$. The second is $x_3$, so its row is $(0, 0, 1, 0)$.
**Step:** The matrix picks out the middle two entries of a vector in $\mathbb{R}^4$. Check: its second column is $(1, 0)$, and indeed $T(\mathbf{e}_2) = (1, 0)$.

---

:: id=standard-matrix-17 kp=standard-matrix d=4 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #75(b).** Find the standard matrix of $T : \mathbb{R}^4 \to \mathbb{R}^3$, $T(x_1, x_2, x_3, x_4) = (x_1 + x_2 - x_3,\ 0,\ 3x_4)$.

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 1 & -1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 3 \end{pmatrix}

**Solution:**
**Step:** The matrix has one column per input entry (four) and one row per output entry (three), so it is $3 \times 4$. Each row lists the coefficients of $x_1, x_2, x_3, x_4$ in one output entry, with $0$ for a missing variable.
**Step:** The first output entry $x_1 + x_2 - x_3$ has coefficients $1, 1, -1$ and $0$ for $x_4$, so its row is $(1, 1, -1, 0)$.
**Step:** The second output entry is the constant $0$, so every coefficient is $0$ and the row is $(0, 0, 0, 0)$. A zero row is allowed: it just means this output entry is always $0$.
**Step:** The third entry $3x_4$ has only $x_4$ with coefficient $3$, so its row is $(0, 0, 0, 3)$. Check by columns: $T(\mathbf{e}_4) = (0, 0, 3)$ is the fourth column, and $T(\mathbf{e}_3) = (-1, 0, 0)$ is the third.

---

:: id=standard-matrix-18 kp=standard-matrix d=3 section=standard-matrix-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #75(c).** The map $T : \mathbb{R}^n \to \mathbb{R}^n$ is $T(\mathbf{x}) = 3\mathbf{x}$. Find its standard matrix when $n = 3$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{pmatrix}

**Solution:**
**Step:** The columns of the standard matrix are $T(\mathbf{e}_1), T(\mathbf{e}_2), T(\mathbf{e}_3)$, so we apply $T$, which multiplies every vector by $3$, to each standard basis vector.
**Step:** $T(\mathbf{e}_1) = 3(1, 0, 0) = (3, 0, 0)$, $T(\mathbf{e}_2) = (0, 3, 0)$ and $T(\mathbf{e}_3) = (0, 0, 3)$.
**Step:** Using these as columns gives the diagonal matrix with $3$ on the diagonal, which is $3I_3$. In general the matrix of $T(\mathbf{x}) = 3\mathbf{x}$ on $\mathbb{R}^n$ is $3I_n$.
**Step:** Check: $3I_3\mathbf{x} = 3\mathbf{x}$ for every $\mathbf{x}$, which is exactly the rule of $T$. The map is linear because scaling every entry by $3$ respects sums and multiples.

---

:: id=standard-matrix-19 kp=standard-matrix d=1 section=standard-matrix-sec5
? **From Algebra Exercise Sheet "Linear Maps" #2(a).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (2, 2)$ and $T(2, 0) = (0, 0)$. Find $T(2, 2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 4 \\ 4 \end{pmatrix}

**Solution:**
**Step:** A linear map satisfies $T(k\mathbf{v}) = kT(\mathbf{v})$, so if an input is a multiple of a known input, its image is the same multiple of the known image.
**Step:** The input $(2, 2)$ equals $2\,(1, 1)$, so $T(2, 2) = 2\,T(1, 1)$.
**Step:** Therefore $T(2, 2) = 2\,(2, 2) = (4, 4)$.

---

:: id=standard-matrix-20 kp=standard-matrix d=2 section=standard-matrix-sec5
? **From Algebra Exercise Sheet "Linear Maps" #2(b).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (2, 2)$ and $T(2, 0) = (0, 0)$. Find $T(3, 1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Linearity gives $T(a\mathbf{v} + b\mathbf{w}) = aT(\mathbf{v}) + bT(\mathbf{w})$. We write the new input as a combination of the two inputs whose images we know.
**Step:** $(3, 1) = (1, 1) + (2, 0)$, since $1 + 2 = 3$ and $1 + 0 = 1$.
**Step:** So $T(3, 1) = T(1, 1) + T(2, 0) = (2, 2) + (0, 0) = (2, 2)$.

---

:: id=standard-matrix-21 kp=standard-matrix d=2 section=standard-matrix-sec5
? **From Algebra Exercise Sheet "Linear Maps" #2(c).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (2, 2)$ and $T(2, 0) = (0, 0)$. Find the standard matrix of $T$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 2 \\ 0 & 2 \end{pmatrix}

**Solution:**
**Step:** The standard matrix has columns $T(\mathbf{i})$ and $T(\mathbf{j})$, so we need both images, written in terms of the known inputs.
**Step:** Since $(2, 0) = 2\mathbf{i}$, we have $T(\mathbf{i}) = \tfrac12 T(2, 0) = (0, 0)$. Since $\mathbf{j} = (1, 1) - \mathbf{i}$, we have $T(\mathbf{j}) = T(1, 1) - T(\mathbf{i}) = (2, 2) - (0, 0) = (2, 2)$.
**Step:** The columns $(0, 0)$ and $(2, 2)$ give the matrix with rows $(0, 2)$ and $(0, 2)$. Check: $A(1, 1) = (0 + 2, 0 + 2) = (2, 2)$.

---

:: id=standard-matrix-22 kp=standard-matrix d=4 section=standard-matrix-sec5
? **From Algebra Exercise Sheet "Linear Maps" #2(d).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (2, 2)$ and $T(2, 0) = (0, 0)$. Write $T(a, b) = (u, v)$ and give $u$ and $v$ as expressions in $a$ and $b$.

**Input:** $u =$
**Answer:** 2b
**Input:** $v =$
**Answer:** 2b

**Solution:**
**Step:** Once we know the standard matrix $A$, the formula is $T(a, b) = A\begin{bmatrix} a \\ b \end{bmatrix}$. So we find $A$ first, then multiply.
**Step:** Since $(2, 0) = 2\mathbf{i}$, $T(\mathbf{i}) = (0, 0)$. Since $\mathbf{j} = (1, 1) - \mathbf{i}$, $T(\mathbf{j}) = (2, 2) - (0, 0) = (2, 2)$. So $A = \begin{bmatrix} 0 & 2 \\ 0 & 2 \end{bmatrix}$.
**Step:** Multiplying, $A\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 0\cdot a + 2b \\ 0\cdot a + 2b \end{bmatrix} = \begin{bmatrix} 2b \\ 2b \end{bmatrix}$. So $u = 2b$ and $v = 2b$.
**Step:** Check: $T(1, 1) = (2, 2)$ and $T(2, 0) = (0, 0)$, both as given. The map ignores $a$ completely, which is why $T(2, 0)$ is $\mathbf{0}$.

---

:: id=standard-matrix-23 kp=standard-matrix d=3 section=standard-matrix-sec5
? **From Algebra Exercise Sheet "Linear Maps" #2(e).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (2, 2)$ and $T(2, 0) = (0, 0)$. Find $T^2(2, 2)$, that is, $T$ applied to $T(2, 2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 8 \\ 8 \end{pmatrix}

**Solution:**
**Step:** $T^2(\mathbf{v})$ means apply $T$ twice: first find $T(2, 2)$, then apply $T$ to that answer. Each application uses linearity, or the standard matrix of $T$.
**Step:** The standard matrix is $A = \begin{bmatrix} 0 & 2 \\ 0 & 2 \end{bmatrix}$ (from $T(\mathbf{i}) = (0, 0)$ and $T(\mathbf{j}) = (2, 2)$), so $T(a, b) = (2b, 2b)$.
**Step:** First application: $T(2, 2) = (4, 4)$. Second application: $T(4, 4) = (8, 8)$.
**Step:** Check by squaring the matrix: $A^2 = \begin{bmatrix} 0 & 4 \\ 0 & 4 \end{bmatrix}$, and $A^2(2, 2) = (8, 8)$. Both routes agree.

---

:: id=standard-matrix-24 kp=standard-matrix d=2 section=standard-matrix-sec5
? **From Algebra Exercise Sheet "Linear Algebra" #63(c).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (2, 2)$ and $T(2, 0) = (0, 0)$. Find $T(-1, 1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Linearity lets us split an input that is a combination of known inputs: $T(a\mathbf{v} + b\mathbf{w}) = aT(\mathbf{v}) + bT(\mathbf{w})$.
**Step:** We look for $a, b$ with $(-1, 1) = a(1, 1) + b(2, 0)$. The second entry gives $a = 1$, and then the first gives $1 + 2b = -1$, so $b = -1$.
**Step:** Hence $T(-1, 1) = T(1, 1) - T(2, 0) = (2, 2) - (0, 0) = (2, 2)$.

---

:: id=standard-matrix-25 kp=standard-matrix d=2 section=standard-matrix-sec5
? **From Algebra Final Exam WS22/23 Q5(a).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (1, -2)$ and $T(2, 3) = (-2, 5)$. Find $T(\mathbf{e}_1)$, where $\mathbf{e}_1 = (1, 0)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 5 \\ -11 \end{pmatrix}

**Solution:**
**Step:** To find the image of $\mathbf{e}_1$ from images of other vectors, write $\mathbf{e}_1$ as a combination $a(1, 1) + b(2, 3)$ and use linearity.
**Step:** Matching entries, $a + 2b = 1$ and $a + 3b = 0$. Subtracting gives $b = -1$, and then $a = 3$. So $\mathbf{e}_1 = 3(1, 1) - (2, 3)$.
**Step:** Therefore $T(\mathbf{e}_1) = 3T(1, 1) - T(2, 3) = 3(1, -2) - (-2, 5) = (3 + 2,\ -6 - 5) = (5, -11)$.

---

:: id=standard-matrix-26 kp=standard-matrix d=2 section=standard-matrix-sec5
? **From Algebra Final Exam WS22/23 Q5(a).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (1, -2)$ and $T(2, 3) = (-2, 5)$. Find $T(\mathbf{e}_2)$, where $\mathbf{e}_2 = (0, 1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -4 \\ 9 \end{pmatrix}

**Solution:**
**Step:** As before, write $\mathbf{e}_2 = a(1, 1) + b(2, 3)$ and apply linearity.
**Step:** The entries give $a + 2b = 0$ and $a + 3b = 1$. Subtracting, $b = 1$, and then $a = -2$. So $\mathbf{e}_2 = (2, 3) - 2(1, 1)$.
**Step:** So $T(\mathbf{e}_2) = T(2, 3) - 2T(1, 1) = (-2, 5) - 2(1, -2) = (-2 - 2,\ 5 + 4) = (-4, 9)$.

---

:: id=standard-matrix-27 kp=standard-matrix d=4 section=standard-matrix-sec5
? **From Algebra Final Exam WS22/23 Q5(b).** $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 1) = (1, -2)$ and $T(2, 3) = (-2, 5)$. Find the standard matrix of $T$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 5 & -4 \\ -11 & 9 \end{pmatrix}

**Solution:**
**Step:** The standard matrix has $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$ as its columns, but we are given images of other vectors. So we first write each standard basis vector as a combination of $(1, 1)$ and $(2, 3)$.
**Step:** Solving $a + 2b = 1$, $a + 3b = 0$ gives $\mathbf{e}_1 = 3(1, 1) - (2, 3)$. Solving $a + 2b = 0$, $a + 3b = 1$ gives $\mathbf{e}_2 = (2, 3) - 2(1, 1)$.
**Step:** Linearity then gives $T(\mathbf{e}_1) = 3(1, -2) - (-2, 5) = (5, -11)$ and $T(\mathbf{e}_2) = (-2, 5) - 2(1, -2) = (-4, 9)$.
**Step:** The columns $(5, -11)$ and $(-4, 9)$ give the matrix with rows $(5, -4)$ and $(-11, 9)$.
**Step:** Check by multiplying the matrix by $(1, 1)$: the entries are $5 - 4 = 1$ and $-11 + 9 = -2$, giving $(1, -2)$ as required. Multiplying by $(2, 3)$ gives $(10 - 12,\ -22 + 27) = (-2, 5)$, also as required.

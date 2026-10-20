:: id=basis-matrix-01 kp=basis-matrix d=1 section=basis-matrix-sec1
? **From Algebra Exercise Sheet "Linear Maps" #1(g).** Let $L : M_{m \times n} \to M_{n \times m}$ be the map $L(A) = A^T$, where $M_{m \times n}$ is the space of $m \times n$ matrices. Which statement is correct?

1. $L$ is not linear, because $(A + B)^T \neq A^T + B^T$ in general
2. $L$ is not linear, because $(kA)^T \neq kA^T$ in general
3. $L$ is linear
4. $L$ is not linear, because $L(\mathbf{0}) \neq \mathbf{0}$
5. $L$ cannot be linear, because $M_{m \times n}$ and $M_{n \times m}$ are different spaces

**Correct:** 3

**Solution:**
**Step:** A map $L : V \to W$ is linear when $L(u + v) = L(u) + L(v)$ and $L(ku) = kL(u)$ for all $u, v \in V$ and all scalars $k$. The two spaces may be different: addition on the left happens in $V$ and on the right in $W$.
**Step:** For transposes, $(A + B)^T = A^T + B^T$ (transposing adds entry by entry in new positions) and $(kA)^T = kA^T$ (every entry is multiplied by $k$ either way). So both conditions hold for all $A$, $B$, $k$.
**Step:** The zero matrix transposes to the zero matrix, so $L(\mathbf{0}) = \mathbf{0}$, and options 1, 2 and 4 are all false. Option 5 is false because linearity never needs $V = W$; here $A \in M_{m \times n}$ and $A^T \in M_{n \times m}$, and that is fine. The answer is that $L$ is linear.

---

:: id=basis-matrix-02 kp=basis-matrix d=1 section=basis-matrix-sec1
? Let $L : \mathbb{R}_2[t] \to \mathbb{R}$ be the map $L(p) = p(2)$, which evaluates a polynomial at $t = 2$. Which statement is correct?

1. $L$ is not linear, because $L(p + q) \neq L(p) + L(q)$ for $p = 1$, $q = t$
2. $L$ is not linear, because $L(\mathbf{0}) \neq 0$
3. $L$ is not linear, because $L(3p) \neq 3L(p)$ for $p = t^2$
4. $L$ cannot be linear, because $\mathbb{R}_2[t]$ and $\mathbb{R}$ are different spaces
5. $L$ is linear

**Correct:** 5

**Solution:**
**Step:** We must test $L(p + q) = L(p) + L(q)$ and $L(kp) = kL(p)$. Polynomials are added and scaled pointwise, so $(p + q)(2) = p(2) + q(2)$ and $(kp)(2) = k \cdot p(2)$.
**Step:** Hence both conditions hold for every $p$, $q$ and $k$, and the map is linear. The zero polynomial gives $L(\mathbf{0}) = 0$, so option 2 is false.
**Step:** The specific tests in options 1 and 3 also pass: for $p = 1$ and $q = t$, $L(1 + t) = 3 = 1 + 2 = L(1) + L(t)$, and $L(3t^2) = 12 = 3 \cdot 4 = 3L(t^2)$. Different spaces (option 4) are never a reason. So $L$ is linear.

---

:: id=basis-matrix-03 kp=basis-matrix d=2 section=basis-matrix-sec1
? Let $L : \mathbb{R}_2[t] \to \mathbb{R}$ be the map $L(p) = p(0) \cdot p(1)$. Which statement is correct?

1. $L$ is linear
2. $L$ is not linear, because $L(\mathbf{0}) \neq 0$
3. $L$ cannot be linear, because $\mathbb{R}_2[t]$ and $\mathbb{R}$ are different spaces
4. $L$ is not linear, because for $p = t$ we get $L(2p) \neq 2L(p)$
5. $L$ is not linear, because for $p = 1 + t$ we get $L(2p) = 8$ but $2L(p) = 4$

**Correct:** 5

**Solution:**
**Step:** Linearity requires $L(kp) = kL(p)$ for all $p$ and $k$. Scaling a polynomial by $k$ scales both factors $p(0)$ and $p(1)$, so the product is scaled by $k^2$, not $k$. We look for a $p$ that exposes this.
**Step:** Take $p = 1 + t$. Then $p(0) = 1$ and $p(1) = 2$, so $L(p) = 2$. The polynomial $2p = 2 + 2t$ has values $2$ and $4$, so $L(2p) = 8$, while $2L(p) = 4$. These differ, so $L$ is not linear (option 5).
**Step:** Option 4 is a trap. For $p = t$ we have $p(0) = 0$, so $L(t) = 0$ and $L(2t) = 0$, and the two sides agree. This one $p$ shows nothing. Option 2 is false because $L(\mathbf{0}) = 0 \cdot 0 = 0$, and option 3 is never a valid reason.
**Step:** One failing $p$ is enough to prove a map is not linear, but a $p$ that passes proves nothing.

---

:: id=basis-matrix-04 kp=basis-matrix d=3 section=basis-matrix-sec1
? Let $L : M_{2 \times 2} \to \mathbb{R}$ be the map $L(A) = \det A$. Which statement is correct?

1. $L$ is not linear, because for $A = E_{11}$ we get $L(2A) \neq 2L(A)$
2. $L$ is linear
3. $L$ is not linear, because $L(\mathbf{0}) \neq 0$
4. $L$ is not linear, because for $A = I$ we get $L(2A) = 4$ but $2L(A) = 2$
5. $L$ cannot be linear, because $M_{2 \times 2}$ and $\mathbb{R}$ are different spaces

**Correct:** 4

**Solution:**
**Step:** For a $2 \times 2$ matrix, scaling every entry by $k$ scales both terms of $ad - bc$ by $k^2$, so $\det(kA) = k^2 \det A$. Homogeneity needs $L(kA) = kL(A)$, so we expect it to fail whenever $\det A \neq 0$ and $k \neq 0, 1$.
**Step:** Test it with $A = I$ and $k = 2$. Here $2A = 2I$ has determinant $4$, so $L(2A) = 4$, while $2L(A) = 2 \cdot 1 = 2$. They differ, so $L$ is not linear. This is option 4.
**Step:** Option 1 is a trap: $E_{11} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has $\det = 0$, and so does $2E_{11}$, so both sides are $0$ and nothing fails. Option 3 is false because $\det \mathbf{0} = 0$. Option 5 is false for the usual reason: different spaces do not prevent linearity.
**Step:** The determinant is multiplicative in the matrices, not additive, so it is not a linear map from matrices to numbers.

---

:: id=basis-matrix-05 kp=basis-matrix d=3 section=basis-matrix-sec1
? Let $L : \mathbb{R}^2 \to M_{2 \times 2}$ be the map

$$L(x, y) = \begin{bmatrix} x & y \\ y & x \end{bmatrix}.$$

Which statement is correct?

1. $L$ cannot be linear, because $\mathbb{R}^2$ and $M_{2 \times 2}$ are different spaces
2. $L$ is not linear, because $L(\mathbf{0}) \neq \mathbf{0}$
3. $L$ is not linear, because $L(u + v) \neq L(u) + L(v)$ for $u = (1, 0)$ and $v = (0, 1)$
4. $L$ is linear
5. $L$ is not linear, because $L(3u) \neq 3L(u)$ for $u = (1, 2)$

**Correct:** 4

**Solution:**
**Step:** Linearity needs $L(u + v) = L(u) + L(v)$ and $L(ku) = kL(u)$. The input space is $\mathbb{R}^2$ and the output space is $M_{2 \times 2}$, which has dimension $4$. That is allowed.
**Step:** Every entry of $L(x, y)$ is a multiple of $x$ or of $y$ (or $0$), so adding two inputs adds the matrices entry by entry and scaling an input scales every entry. For $u = (x_1, y_1)$ and $v = (x_2, y_2)$, both $L(u + v)$ and $L(u) + L(v)$ equal $\begin{bmatrix} x_1 + x_2 & y_1 + y_2 \\ y_1 + y_2 & x_1 + x_2 \end{bmatrix}$.
**Step:** The offered counterexamples all fail to be counterexamples. For $u = (1, 0)$, $v = (0, 1)$: $L(u) + L(v) = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} = L(1, 1)$. For $u = (1, 2)$: $L(3u) = L(3, 6) = 3L(u)$. And $L(\mathbf{0}) = \mathbf{0}$.
**Step:** So $L$ is linear. A map between spaces of different dimension can be perfectly linear, even when it is not onto.

---

:: id=basis-matrix-06 kp=basis-matrix d=4 section=basis-matrix-sec1
? Which of the following maps are linear?

1. $L : \mathbb{R}_2[t] \to \mathbb{R}^2$, $L(p) = (p(0),\ p'(0))$
2. $L : M_{2 \times 2} \to \mathbb{R}$, $L(A) = a_{11}a_{22}$
3. $L : \mathbb{R}^2 \to \mathbb{R}_1[t]$, $L(x, y) = x + (x - y)t$
4. $L : \mathbb{R}_1[t] \to \mathbb{R}^2$, $L(a + bt) = (a^2,\ b)$
5. $L : M_{2 \times 2} \to \mathbb{R}^2$, $L(A) = (a_{11} + a_{22},\ a_{12} - a_{21})$

**Correct:** 1, 3, 5

**Solution:**
**Step:** A map is linear when it respects sums and scalar multiples. In practice that means every output is a **sum of constant multiples** of the input's coordinates, with no products, squares or constants added on.
**Step:** Map 1: $p(0)$ is the constant coefficient and $p'(0)$ is the coefficient of $t$. Both are linear in $p$, so $L$ is linear. Map 3: the outputs $x$ and $x - y$ are sums of multiples of the inputs, so it is linear. Map 5: $a_{11} + a_{22}$ and $a_{12} - a_{21}$ are again sums of multiples of the entries, so it is linear.
**Step:** Map 2 multiplies two entries: for $A = I$, $L(2I) = 4$ but $2L(I) = 2$, so it is not linear. Map 4 squares $a$: for $p = 1$, $L(2p) = (4, 0)$ but $2L(p) = (2, 0)$, so it is not linear.
**Step:** Three of the five pass the test: the correct selection is 1, 3 and 5.

---

:: id=basis-matrix-07 kp=basis-matrix d=2 section=basis-matrix-sec2
? **From "Linear Algebra" Exercise Sheet #66.** Let $L : \mathbb{R}_3[t] \to \mathbb{R}_4[t]$ be the map $L(p) = (2 + 3t)\,p$. Find the matrix of $L$ in the bases $\{1, t, t^2, t^3\}$ and $\{1, t, t^2, t^3, t^4\}$.

Enter a $5 \times 4$ matrix.

**Answer:** \begin{pmatrix} 2 & 0 & 0 & 0 \\ 3 & 2 & 0 & 0 \\ 0 & 3 & 2 & 0 \\ 0 & 0 & 3 & 2 \\ 0 & 0 & 0 & 3 \end{pmatrix}

**Solution:**
**Step:** The matrix of $L$ in bases $b_1, \dots, b_n$ and $c_1, \dots, c_m$ is $m \times n$, and its $j$-th column is the coordinate vector of $L(b_j)$ in the output basis. Here $n = 4$ and $m = 5$, so the matrix is $5 \times 4$.
**Step:** Apply $L$ to each input basis vector: $L(1) = 2 + 3t$, $L(t) = 2t + 3t^2$, $L(t^2) = 2t^2 + 3t^3$ and $L(t^3) = 2t^3 + 3t^4$.
**Step:** Their coordinates in $\{1, t, t^2, t^3, t^4\}$ are $(2, 3, 0, 0, 0)$, $(0, 2, 3, 0, 0)$, $(0, 0, 2, 3, 0)$ and $(0, 0, 0, 2, 3)$. These are the four columns.
**Step:** Standing them up gives the matrix, with $2$ on the main diagonal and $3$ just below it. Multiplication by a polynomial shifts the coefficients up by one power, which is why each column is the previous one pushed down a row.

---

:: id=basis-matrix-08 kp=basis-matrix d=1 section=basis-matrix-sec2
? Let $D : \mathbb{R}_2[t] \to \mathbb{R}_1[t]$ be the derivative, $D(p) = p'$. Find the matrix of $D$ in the bases $\{1, t, t^2\}$ and $\{1, t\}$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}

**Solution:**
**Step:** The matrix has one column for each input basis vector, namely the coordinate vector of $D(b_j)$ in the output basis $\{1, t\}$. The input basis has $3$ vectors and the output basis has $2$, so the matrix is $2 \times 3$.
**Step:** Apply $D$: $D(1) = 0$ with coordinates $(0, 0)$, $D(t) = 1$ with coordinates $(1, 0)$, and $D(t^2) = 2t$ with coordinates $(0, 2)$.
**Step:** These are the columns, giving rows $(0, 1, 0)$ and $(0, 0, 2)$. Check with $p = 3 + 4t + t^2$: its coordinates $(3, 4, 1)$ give $A(3, 4, 1)^T = (4, 2)$, and indeed $p' = 4 + 2t$.

---

:: id=basis-matrix-09 kp=basis-matrix d=2 section=basis-matrix-sec2
? Let $L : \mathbb{R}_2[t] \to \mathbb{R}^2$ be the map $L(p) = (p(0),\ p(1))$. Find the matrix of $L$ in the bases $\{1, t, t^2\}$ and the standard basis of $\mathbb{R}^2$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \end{pmatrix}

**Solution:**
**Step:** The input basis has $3$ vectors and the output space $\mathbb{R}^2$ has dimension $2$, so the matrix is $2 \times 3$. Column $j$ is $L(b_j)$, and because the output basis is the standard one, the coordinates are just the entries.
**Step:** For $p = 1$ we have $p(0) = 1$ and $p(1) = 1$, so $L(1) = (1, 1)$. For $p = t$ we have $p(0) = 0$ and $p(1) = 1$, so $L(t) = (0, 1)$.
**Step:** For $p = t^2$ we also have $p(0) = 0$ and $p(1) = 1$, so $L(t^2) = (0, 1)$. The columns $(1, 1)$, $(0, 1)$, $(0, 1)$ give the matrix with rows $(1, 0, 0)$ and $(1, 1, 1)$.

---

:: id=basis-matrix-10 kp=basis-matrix d=3 section=basis-matrix-sec2
? Let $L : \mathbb{R}_2[t] \to \mathbb{R}_3[t]$ be the map $L(p) = (t - 1)\,p$. Find the matrix of $L$ in the bases $\{1, t, t^2\}$ and $\{1, t, t^2, t^3\}$.

Enter a $4 \times 3$ matrix.

**Answer:** \begin{pmatrix} -1 & 0 & 0 \\ 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The matrix of $L$ has one column per input basis vector, which is the coordinate vector of $L(b_j)$ in the output basis. With $3$ inputs and $4$ outputs the matrix is $4 \times 3$.
**Step:** Apply $L$ to the input basis: $L(1) = t - 1 = -1 + t$, then $L(t) = t^2 - t = -t + t^2$, then $L(t^2) = t^3 - t^2 = -t^2 + t^3$.
**Step:** Their coordinates in $\{1, t, t^2, t^3\}$ are $(-1, 1, 0, 0)$, $(0, -1, 1, 0)$ and $(0, 0, -1, 1)$. These are the columns, so the rows of the matrix are $(-1, 0, 0)$, $(1, -1, 0)$, $(0, 1, -1)$ and $(0, 0, 1)$.
**Step:** Check with $p = 1 + t$: its coordinates $(1, 1, 0)$ give $A(1, 1, 0)^T = (-1, 0, 1, 0)$, and $(t - 1)(1 + t) = t^2 - 1$ has exactly these coordinates.

---

:: id=basis-matrix-11 kp=basis-matrix d=4 section=basis-matrix-sec2
? Let $L : \mathbb{R}_3[t] \to \mathbb{R}^3$ be the map $L(p) = (p(1),\ p'(1),\ p''(1))$. Find the matrix of $L$ in the bases $\{1, t, t^2, t^3\}$ and the standard basis of $\mathbb{R}^3$.

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 2 & 6 \end{pmatrix}

**Solution:**
**Step:** The matrix is $3 \times 4$: $4$ input basis vectors and a $3$-dimensional output space with the standard basis. Column $j$ is the vector $L(b_j) = (b_j(1), b_j'(1), b_j''(1))$.
**Step:** For $b = 1$ the derivatives vanish, so $L(1) = (1, 0, 0)$. For $b = t$ we have $b(1) = 1$, $b' = 1$ and $b'' = 0$, so $L(t) = (1, 1, 0)$.
**Step:** For $b = t^2$ we have $b = t^2$, $b' = 2t$ and $b'' = 2$, which at $t = 1$ gives $L(t^2) = (1, 2, 2)$. For $b = t^3$ we have $b' = 3t^2$ and $b'' = 6t$, which at $t = 1$ gives $L(t^3) = (1, 3, 6)$.
**Step:** Standing the four columns up gives rows $(1, 1, 1, 1)$, $(0, 1, 2, 3)$ and $(0, 0, 2, 6)$. Check by applying it to $p = t^2$: the coordinates are $(0, 0, 1, 0)$ and the product is the third column $(1, 2, 2)$, which is $(p(1), p'(1), p''(1))$.

---

:: id=basis-matrix-12 kp=basis-matrix d=3 section=basis-matrix-sec2
? Let $L : \mathbb{R}_2[t] \to \mathbb{R}^2$ be linear, with matrix $A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & 1 \end{bmatrix}$ in the bases $\{1, t, t^2\}$ and the standard basis of $\mathbb{R}^2$. Find $L(1 + 2t - t^2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -3 \\ 7 \end{pmatrix}

**Solution:**
**Step:** If $p$ has coordinate vector $\mathbf{x}$ in the input basis, then the coordinates of $L(p)$ in the output basis are $A\mathbf{x}$. The input basis is $\{1, t, t^2\}$ and the output basis is standard, so the result is the answer itself.
**Step:** The polynomial $1 + 2t - t^2$ has coefficients $1$, $2$, $-1$ on $1$, $t$, $t^2$, so its coordinate vector is $\mathbf{x} = (1, 2, -1)$.
**Step:** Multiply: the first entry is $2 \cdot 1 + (-1) \cdot 2 + 3 \cdot (-1) = 2 - 2 - 3 = -3$, and the second is $0 \cdot 1 + 4 \cdot 2 + 1 \cdot (-1) = 8 - 1 = 7$.
**Step:** So $L(1 + 2t - t^2) = (-3, 7)$. Check: the product combines the columns of $A$ with weights $1, 2, -1$, which is how linearity builds $L(p)$ from $L(1)$, $L(t)$, $L(t^2)$.

---

:: id=basis-matrix-13 kp=basis-matrix d=2 section=basis-matrix-sec3
? **From "Linear Algebra" Exercise Sheet #67.** Let $L : M_{2 \times 2} \to M_{2 \times 2}$ be the transpose map, $L(A) = A^T$. Find the matrix of $L$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The space $M_{2 \times 2}$ has dimension $4$, so the matrix is $4 \times 4$. Column $j$ is the coordinate vector $(a, b, c, d)$ of $L(E_j)$, where a matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ has coordinates $(a, b, c, d)$.
**Step:** Transposing leaves the diagonal alone and swaps the off-diagonal positions. So $L(E_{11}) = E_{11}$ with coordinates $(1, 0, 0, 0)$, and $L(E_{22}) = E_{22}$ with $(0, 0, 0, 1)$.
**Step:** The off-diagonal ones swap: $L(E_{12}) = E_{21}$ with coordinates $(0, 0, 1, 0)$, and $L(E_{21}) = E_{12}$ with $(0, 1, 0, 0)$. Standing the four columns up gives the identity matrix with its middle two columns exchanged, a permutation matrix.

---

:: id=basis-matrix-14 kp=basis-matrix d=3 section=basis-matrix-sec3
? **From "Linear Algebra" Exercise Sheet #67.** Let $A$ be the matrix of the transpose map $L(M) = M^T$ on $M_{2 \times 2}$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$. Which explanation shows that $A^2 = I$?

1. $A$ is symmetric, and every symmetric matrix satisfies $A^2 = I$
2. Every matrix of a linear map satisfies $A^2 = I$
3. Transposing twice gives back the original matrix, so $L \circ L$ is the identity map, and the matrix of $L \circ L$ is $A \cdot A$
4. Transposing negates the off-diagonal entries, and negating twice gives back the original
5. $A$ has a zero row, so $A^2$ has a zero row as well

**Correct:** 3

**Solution:**
**Step:** If $A$ is the matrix of $L$ in a basis, then the matrix of the composite $L \circ L$ in that basis is the product $A \cdot A$. Composition of maps corresponds to multiplication of their matrices.
**Step:** For the transpose map, $L(L(M)) = (M^T)^T = M$ for every matrix $M$. So $L \circ L$ is the identity map, whose matrix is $I$. Therefore $A^2 = I$, which is option 3.
**Step:** The other options are false. A symmetric matrix need not satisfy $A^2 = I$ (take $2I$), and not every matrix does either. Transposing swaps the off-diagonal entries, it does not negate them. And $A$ has no zero row: it is a permutation matrix with a single $1$ in each row.
**Step:** Concretely, $A$ exchanges the coordinates of $E_{12}$ and $E_{21}$, and exchanging twice returns them, so $A^2$ is the identity on both of them as well.

---

:: id=basis-matrix-15 kp=basis-matrix d=3 section=basis-matrix-sec3
? Let $L : M_{2 \times 2} \to M_{2 \times 2}$ be the map $L(A) = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} A$. Find the matrix of $L$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The matrix is $4 \times 4$, and column $j$ is the coordinate vector $(a, b, c, d)$ of $L(E_j)$. Multiplying $A$ on the **left** by the swap matrix exchanges the two **rows** of $A$.
**Step:** Swapping rows gives $L(E_{11}) = E_{21}$, then $L(E_{12}) = E_{22}$, then $L(E_{21}) = E_{11}$, then $L(E_{22}) = E_{12}$.
**Step:** Their coordinates are $(0, 0, 1, 0)$, $(0, 0, 0, 1)$, $(1, 0, 0, 0)$ and $(0, 1, 0, 0)$, which are the four columns. The rows of the matrix are therefore $(0, 0, 1, 0)$, $(0, 0, 0, 1)$, $(1, 0, 0, 0)$ and $(0, 1, 0, 0)$.
**Step:** A check is the shape: each column has exactly one $1$, because the map just moves each basis matrix to another one, and no basis matrix is lost.

---

:: id=basis-matrix-16 kp=basis-matrix d=3 section=basis-matrix-sec3
? Let $L : M_{2 \times 2} \to \mathbb{R}^2$ be the map $L(A) = (a_{11} + a_{22},\ a_{12} - a_{21})$. Find the matrix of $L$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$ and the standard basis of $\mathbb{R}^2$.

Enter a $2 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & -1 & 0 \end{pmatrix}

**Solution:**
**Step:** The input space has dimension $4$ and the output space has dimension $2$, so the matrix is $2 \times 4$. Column $j$ is $L(E_j)$, written in the standard basis of $\mathbb{R}^2$.
**Step:** For $E_{11}$: $a_{11} = 1$ and the other entries are $0$, so $L(E_{11}) = (1, 0)$. For $E_{12}$: only $a_{12} = 1$, so $L(E_{12}) = (0, 1)$.
**Step:** For $E_{21}$: only $a_{21} = 1$, which enters the second output with a minus sign, so $L(E_{21}) = (0, -1)$. For $E_{22}$: only $a_{22} = 1$, so $L(E_{22}) = (1, 0)$.
**Step:** The columns $(1, 0)$, $(0, 1)$, $(0, -1)$, $(1, 0)$ give the matrix. Reading each row across should match the formula's coefficients: row 1 is $a_{11} + a_{22}$ and row 2 is $a_{12} - a_{21}$.

---

:: id=basis-matrix-17 kp=basis-matrix d=4 section=basis-matrix-sec3
? Let $L : M_{2 \times 2} \to M_{2 \times 2}$ be the map $L(A) = A - A^T$. Find the matrix of $L$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 0 & 0 \\ 0 & 1 & -1 & 0 \\ 0 & -1 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The matrix is $4 \times 4$ and column $j$ is the coordinate vector $(a, b, c, d)$ of $L(E_j)$. The map $L(A) = A - A^T$ keeps what is above the diagonal and below it, but subtracts the mirror image, so the diagonal cancels.
**Step:** For $E_{11}$: $E_{11} - E_{11}^T = \mathbf{0}$, with coordinates $(0, 0, 0, 0)$. The same happens for $E_{22}$. For $E_{12}$: $E_{12} - E_{21}$ is $\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, with coordinates $(0, 1, -1, 0)$.
**Step:** For $E_{21}$: $E_{21} - E_{12}$ is $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, with coordinates $(0, -1, 1, 0)$. Standing these four columns up gives the matrix, whose first and last rows are zero and whose middle block is $\begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$.
**Step:** Check: the columns for $E_{11}$ and $E_{22}$ are zero, so these two matrices are in the kernel, and so is every symmetric matrix. The image is spanned by $E_{12} - E_{21}$, so the rank is $1$, which matches the rank of the middle block.

---

:: id=basis-matrix-18 kp=basis-matrix d=4 section=basis-matrix-sec3
? Let $A$ be the matrix of the transpose map $L(M) = M^T$ on $M_{2 \times 2}$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$. Consider the statements:

I. $A^2 = I$

II. $A$ is invertible

III. $A$ has a zero column

Which of them are true?

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The matrix of the transpose map sends the coordinates $(a, b, c, d)$ of $M$ to $(a, c, b, d)$, the coordinates of $M^T$. So $A$ is the identity matrix with its middle two columns swapped.
**Step:** Statement I: transposing twice returns the original, so $L \circ L$ is the identity map and the matrix of $L \circ L$, which is $A^2$, equals $I$. This is **true**.
**Step:** Statement II: from $A^2 = I$ we see that $A$ is its own inverse, so $A$ is invertible. This is **true**. (Equivalently, $L$ is a bijection, since every matrix is the transpose of its transpose.)
**Step:** Statement III: each column of $A$ is the coordinate vector of the transpose of a basis matrix, and that is a nonzero basis matrix. So no column is zero. This is **false**. The answer is "I and II only".


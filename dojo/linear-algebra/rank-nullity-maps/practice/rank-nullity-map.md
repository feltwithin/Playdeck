:: id=rank-nullity-map-01 kp=rank-nullity-map d=3 section=rank-nullity-maps-sec3
? **From Algebra Exercise Sheet "Linear Maps" #5(a).** Let $L : M_{n\times n} \to M_{n\times n}$ be given by $L(A) = \dfrac{A - A^T}{2}$. Which argument shows that $L$ is linear?

1. $L(A + B) = \dfrac{(A + B) - (A + B)^T}{2} = \dfrac{A - A^T}{2} + \dfrac{B - B^T}{2}$ because $(A + B)^T = A^T + B^T$, and $L(cA) = \dfrac{cA - cA^T}{2} = c\,L(A)$.
2. $A - A^T$ always has zero diagonal, and a map whose outputs have zero diagonal is linear.
3. $L(AB) = L(A)L(B)$, because transposing a product transposes each factor.
4. $L(A + B) = L(A) + L(B)$ holds, and that is enough, because $L(cA) = cL(A)$ then follows automatically.
5. The formula contains a division by $2$, which is a scalar, so the map is linear.

**Correct:** 1

**Solution:**
**Step:** A map is linear when it respects addition, $L(A + B) = L(A) + L(B)$, and scalar multiplication, $L(cA) = cL(A)$. Both properties must be checked, and each is checked by computing both sides from the formula.
**Step:** Option 1 does both. For addition it uses $(A + B)^T = A^T + B^T$ to split the numerator into the two pieces that make $L(A) + L(B)$. For scalars it uses $(cA)^T = cA^T$ to factor out $c$.
**Step:** Options 2 and 3 fail. Option 2 describes a property of the outputs, not of how the map treats sums and multiples. Option 3 is false in general and is not what linearity asks (the transpose of a product reverses the order of the factors).
**Step:** Options 4 and 5 fail too. Option 4 is wrong because additivity does not imply homogeneity automatically, so both must be checked. Option 5 is not an argument: dividing by $2$ is allowed, but linearity needs the two identities.

---

:: id=rank-nullity-map-02 kp=rank-nullity-map d=3 section=rank-nullity-maps-sec2
? **From Algebra Exercise Sheet "Linear Maps" #5(b).** Let $L : M_{n\times n} \to M_{n\times n}$ be given by $L(A) = \dfrac{A - A^T}{2}$. Which of the following is $\operatorname{Ker}(L)$?

1. The skew-symmetric matrices, those with $A^T = -A$
2. The symmetric matrices, those with $A^T = A$
3. Only the zero matrix
4. The diagonal matrices
5. The matrices with trace $0$

**Correct:** 2

**Solution:**
**Step:** The kernel is the set of $A$ with $L(A) = O$, the zero matrix. So we solve $\dfrac{A - A^T}{2} = O$.
**Step:** Multiplying by $2$ and moving $A^T$ across gives $A = A^T$, which is the definition of a symmetric matrix. So $\operatorname{Ker}(L)$ is the set of symmetric matrices.
**Step:** Test the tempting wrong options with the symmetric matrix $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. It is in the kernel but is not diagonal, and it is not the zero matrix, so "diagonal" and "only the zero matrix" are wrong. It has trace $0$ but so does $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, which is not symmetric and is not killed by $L$.
**Step:** Skew-symmetric matrices are the opposite of the kernel: for them $A^T = -A$, so $L(A) = \dfrac{A - (-A)}{2} = A \neq O$ unless $A = O$.

---

:: id=rank-nullity-map-03 kp=rank-nullity-map d=3 section=rank-nullity-maps-sec2
? **From Algebra Exercise Sheet "Linear Maps" #5(b).** Let $L : M_{3\times 3} \to M_{3\times 3}$ be given by $L(A) = \dfrac{A - A^T}{2}$. The kernel of $L$ is the set of $3 \times 3$ symmetric matrices. Find $\dim \operatorname{Ker}(L)$.

**Answer:** 6

**Solution:**
**Step:** To find the dimension of a set described by equations, count its free parameters. A symmetric $3 \times 3$ matrix has $a_{ij} = a_{ji}$, so it is determined by the entries on and above the diagonal.
**Step:** There are $3$ diagonal entries ($a_{11}, a_{22}, a_{33}$) and $3$ entries strictly above it ($a_{12}, a_{13}, a_{23}$), and each can be chosen freely. The entries below the diagonal are copies.
**Step:** So the dimension is $3 + 3 = 6$. In general it is $\dfrac{n(n+1)}{2}$, which is $6$ for $n = 3$.
**Step:** A basis is the six matrices with a single $1$ on the diagonal, or with a pair of $1$s at positions $(i, j)$ and $(j, i)$. Each of the six free entries gives exactly one basis matrix.

---

:: id=rank-nullity-map-04 kp=rank-nullity-map d=4 section=rank-nullity-maps-sec2
? **From Algebra Exercise Sheet "Linear Maps" #5(c).** Let $L : M_{n\times n} \to M_{n\times n}$ be given by $L(A) = \dfrac{A - A^T}{2}$. Which of the following is $\operatorname{Im}(L)$?

1. The symmetric matrices
2. The skew-symmetric matrices, those with $a_{ij} = -a_{ji}$
3. All $n \times n$ matrices
4. The upper triangular matrices
5. All matrices whose diagonal entries are $0$

**Correct:** 2

**Solution:**
**Step:** The image is the set of all outputs $L(A)$. First, every output is skew-symmetric: its transpose is $\dfrac{A^T - A}{2} = -\dfrac{A - A^T}{2}$, so $L(A)^T = -L(A)$.
**Step:** Conversely, every skew-symmetric $S$ is an output, because $S^T = -S$ gives $L(S) = \dfrac{S - S^T}{2} = \dfrac{S + S}{2} = S$. So the image is exactly the set of skew-symmetric matrices.
**Step:** So the image is the skew-symmetric matrices, option 2, and both directions of the argument were needed (every output is skew-symmetric, and every skew-symmetric matrix is an output).
**Step:** Option 5 is the tempting wrong choice: the diagonal of $A - A^T$ is zero, but "zero diagonal" is weaker than skew-symmetric, since $\begin{bmatrix} 0 & 1 \\ 2 & 0 \end{bmatrix}$ has zero diagonal and is not an output (it would need $a_{12} = -a_{21}$). The symmetric matrices are the kernel, not the image. An upper triangular matrix such as $\begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}$ is not an output either, because it is not skew-symmetric.

---

:: id=rank-nullity-map-05 kp=rank-nullity-map d=3 section=rank-nullity-maps-sec2
? **From Algebra Exercise Sheet "Linear Maps" #5(c).** Let $L : M_{3\times 3} \to M_{3\times 3}$ be given by $L(A) = \dfrac{A - A^T}{2}$. The image of $L$ is the set of $3 \times 3$ skew-symmetric matrices. Find $\dim \operatorname{Im}(L)$.

**Answer:** 3

**Solution:**
**Step:** A skew-symmetric matrix has $a_{ji} = -a_{ij}$, so its diagonal entries are $0$ (since $a_{ii} = -a_{ii}$) and each entry below the diagonal is minus the one above it.
**Step:** The matrix is therefore determined by the three entries strictly above the diagonal, $a_{12}$, $a_{13}$ and $a_{23}$, which can be chosen freely. So the dimension is $3$.
**Step:** Check with the rank-nullity theorem on the $9$-dimensional space $M_{3\times 3}$: the kernel has dimension $6$ (symmetric matrices), so $\dim\operatorname{Im}(L) = 9 - 6 = 3$ ✓.
**Step:** In general the dimension is $\dfrac{n(n-1)}{2}$, the number of positions strictly above the diagonal. Together with $\dfrac{n(n+1)}{2}$ for the kernel, these add up to $n^2$, as the theorem demands.

---

:: id=rank-nullity-map-06 kp=rank-nullity-map d=1 section=rank-nullity-maps-sec1
? **From Algebra Exercise Sheet "Linear Maps" #8.** Let $L : V \to W$ be a linear map with $\dim V = 8$ and $\dim\operatorname{Im}(L) = 3$. Find $\dim\operatorname{Ker}(L)$.

**Answer:** 5

**Solution:**
**Step:** The rank-nullity theorem says that for a linear map $L$ on $V$, $\dim V = \dim\operatorname{Ker}(L) + \dim\operatorname{Im}(L)$: the dimension of the input space splits into the part sent to $\mathbf{0}$ and the part that survives.
**Step:** Substitute: $8 = \dim\operatorname{Ker}(L) + 3$, so $\dim\operatorname{Ker}(L) = 5$.
**Step:** Sanity check: $5 + 3 = 8$ ✓.

---

:: id=rank-nullity-map-07 kp=rank-nullity-map d=4 section=rank-nullity-maps-sec1
? **From Algebra Exercise Sheet "Linear Maps" #8.** Let $L : V \to W$ be a linear map with $V$ finite-dimensional. We want to prove $\dim V = \dim\operatorname{Ker}(L) + \dim\operatorname{Im}(L)$. Which argument is correct?

1. Take a basis $\mathbf{u}_1, \dots, \mathbf{u}_k$ of $\operatorname{Ker}(L)$ and extend it to a basis $\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r$ of $V$. The vectors $L(\mathbf{v}_1), \dots, L(\mathbf{v}_r)$ span $\operatorname{Im}(L)$ (the $L(\mathbf{u}_i)$ are $\mathbf{0}$) and are independent, so $\dim\operatorname{Im}(L) = r$ and $\dim V = k + r$.
2. Take a basis of $V$ and apply $L$ to each vector. The images form a basis of $\operatorname{Im}(L)$, so $\dim\operatorname{Im}(L) = \dim V$ and $\dim\operatorname{Ker}(L) = 0$.
3. $V$ contains $\operatorname{Ker}(L)$, and $L$ maps $V$ onto $\operatorname{Im}(L)$, so the number of elements of $V$ equals the number of elements of $\operatorname{Ker}(L)$ plus the number of elements of $\operatorname{Im}(L)$.
4. A basis of $\operatorname{Ker}(L)$ together with a basis of $\operatorname{Im}(L)$ is a basis of $V$, because both are subspaces of $V$.
5. $V = \operatorname{Ker}(L) \cup \operatorname{Im}(L)$ with the two sets meeting only in $\mathbf{0}$, so the dimensions add.

**Correct:** 1

**Solution:**
**Step:** The idea is that the part of $V$ that $L$ kills (the kernel) and the part that survives account for all of $V$. To prove it we split a basis of $V$ into kernel vectors and the rest, and show the rest maps onto a basis of the image.
**Step:** Option 1 does this. Extending the basis of the kernel gives the $\mathbf{v}_j$. They span the image because any $L(\mathbf{x})$ is a combination of the $L$ of all basis vectors, and the $L(\mathbf{u}_i)$ contribute nothing. They are independent because a combination $\sum c_j L(\mathbf{v}_j) = \mathbf{0}$ means $L\big(\sum c_j\mathbf{v}_j\big) = \mathbf{0}$, so $\sum c_j\mathbf{v}_j$ is in the kernel and is a combination of the $\mathbf{u}_i$, which independence of the whole basis only allows if all $c_j = 0$.
**Step:** Options 2 and 3 fail. Option 2 forgets that basis vectors from the kernel are sent to $\mathbf{0}$, which can never be part of a basis of the image. Option 3 counts elements, which says nothing about dimension (all these sets are infinite).
**Step:** Options 4 and 5 fail too. Option 4 is false because $\operatorname{Im}(L)$ lives in $W$, not in $V$, so the two bases cannot be combined into a basis of $V$. Option 5 fails because the union of two subspaces is not a subspace and does not span $V$.

---

:: id=rank-nullity-map-08 kp=rank-nullity-map d=1 section=rank-nullity-maps-sec1
? Let $T : \mathbb{R}^9 \to \mathbb{R}^9$ be a linear map with $\operatorname{nullity}(T) = 6$. Find $\operatorname{rank}(T)$.

**Answer:** 3

**Solution:**
**Step:** The rank-nullity theorem says that for $T : \mathbb{R}^n \to \mathbb{R}^n$, $\operatorname{rank}(T) + \operatorname{nullity}(T) = n$: the input directions are split into those that survive (the rank) and those sent to $\mathbf{0}$ (the nullity).
**Step:** Here $n = 9$ and $\operatorname{nullity}(T) = 6$, so $\operatorname{rank}(T) + 6 = 9$.
**Step:** Therefore $\operatorname{rank}(T) = 9 - 6 = 3$.

---

:: id=rank-nullity-map-09 kp=rank-nullity-map d=1 section=rank-nullity-maps-sec1
? Let $T : \mathbb{R}^{10} \to \mathbb{R}^{10}$ be a linear map with $\operatorname{rank}(T) = 7$. Find $\operatorname{nullity}(T)$.

**Answer:** 3

**Solution:**
**Step:** The rank-nullity theorem says $\operatorname{rank}(T) + \operatorname{nullity}(T) = n$, where $n$ is the dimension of the input space.
**Step:** Here $n = 10$ and $\operatorname{rank}(T) = 7$, so $7 + \operatorname{nullity}(T) = 10$.
**Step:** Therefore $\operatorname{nullity}(T) = 10 - 7 = 3$.

---

:: id=rank-nullity-map-10 kp=rank-nullity-map d=2 section=rank-nullity-maps-sec2
? Let $T : \mathbb{R}^3 \to \mathbb{R}^3$ be a linear map with $\operatorname{Im}(T) = \{(x, y, z) : 2x - y + z = 0\}$. Find $\operatorname{nullity}(T)$.

**Answer:** 1

**Solution:**
**Step:** The theorem gives $\operatorname{nullity}(T) = 3 - \operatorname{rank}(T)$, so we need the dimension of the image first, which is the set described by the equation $2x - y + z = 0$.
**Step:** The equation can be solved for $y$: $y = 2x + z$, with $x$ and $z$ free. So every image vector is $(x, 2x + z, z) = x(1, 2, 0) + z(0, 1, 1)$.
**Step:** The two vectors $(1, 2, 0)$ and $(0, 1, 1)$ are independent (neither is a multiple of the other), so $\operatorname{rank}(T) = 2$ and $\operatorname{nullity}(T) = 3 - 2 = 1$.

---

:: id=rank-nullity-map-11 kp=rank-nullity-map d=2 section=rank-nullity-maps-sec2
? Let $T : \mathbb{R}^4 \to \mathbb{R}^4$ be a linear map with $\operatorname{Ker}(T) = \{(x, y, z, w) : x - y + z = 0,\ 2y - w = 0\}$. Find $\operatorname{rank}(T)$.

**Answer:** 2

**Solution:**
**Step:** The theorem gives $\operatorname{rank}(T) = 4 - \operatorname{nullity}(T)$, so we need $\dim\operatorname{Ker}(T)$, the dimension of the set cut out by the two equations.
**Step:** The equations are independent (the second has no $x$ or $z$, and the first is not a multiple of it). So each removes one degree of freedom: the pivot variables are $x$ and $y$, and $z$ and $w$ are free.
**Step:** Solving, $w = 2y$ gives $y = \tfrac{w}{2}$ and $x = y - z = \tfrac{w}{2} - z$, so the kernel is spanned by two independent vectors (one per free variable) and $\operatorname{nullity}(T) = 2$.
**Step:** So $\operatorname{rank}(T) = 4 - 2 = 2$.

---

:: id=rank-nullity-map-12 kp=rank-nullity-map d=3 section=rank-nullity-maps-sec2
? Let $T : \mathbb{R}^4 \to \mathbb{R}^4$ be a linear map with $\operatorname{Ker}(T) = \{(x, y, z, w) : x + y = 0,\ z - w = 0,\ x - z = 0\}$. Find $\operatorname{rank}(T)$.

**Answer:** 3

**Solution:**
**Step:** By the theorem $\operatorname{rank}(T) = 4 - \operatorname{nullity}(T)$, so we need the dimension of the kernel. Three equations in four unknowns do not automatically leave one free variable, so we solve them.
**Step:** From the first equation, $y = -x$. From the third, $z = x$. The second then gives $w = z = x$. Everything is expressed in terms of $x$.
**Step:** So the kernel vectors are $(x, -x, x, x) = x(1, -1, 1, 1)$, a line, and $\operatorname{nullity}(T) = 1$.
**Step:** Therefore $\operatorname{rank}(T) = 4 - 1 = 3$. The three equations were independent, which is why they removed three degrees of freedom.

---

:: id=rank-nullity-map-13 kp=rank-nullity-map d=2 section=rank-nullity-maps-sec3
? Let $T : \mathbb{R}^6 \to \mathbb{R}^6$ be a linear map, and let $\mathbf{v}_1, \mathbf{v}_2$ be linearly independent vectors in $\mathbb{R}^6$. If $\operatorname{Im}(T) = \operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$, which of the following statements can be put in the blank to make a true statement: "then ______"?

I. $\operatorname{rank}(T) = 2$

II. $\operatorname{nullity}(T) = 4$

III. $T$ is a bijection

1. I only
2. II only
3. I and II only
4. III only
5. None of the statements

**Correct:** 3

**Solution:**
**Step:** The rank-nullity theorem gives $\operatorname{rank}(T) + \operatorname{nullity}(T) = 6$, and by the invertible matrix theorem $T$ is a bijection exactly when its rank is $6$.
**Step:** Statement I: the image is spanned by two independent vectors, so they form a basis and $\operatorname{rank}(T) = 2$. True.
**Step:** Statement II: $\operatorname{nullity}(T) = 6 - 2 = 4$. True.
**Step:** Statement III: the rank is $2$, not $6$, so $T$ is not a bijection. False. The true statements are I and II.

---

:: id=rank-nullity-map-14 kp=rank-nullity-map d=3 section=rank-nullity-maps-sec3
? Let $T : \mathbb{R}^4 \to \mathbb{R}^4$ be a linear map. Which of the following statements are true?

I. If $\operatorname{Im}(T) = \{(x, y, z, w) : x + y + z + w = 0\}$, then $\operatorname{nullity}(T) = 1$.

II. If the equation $T\mathbf{x} = \mathbf{b}$ has exactly one solution for some vector $\mathbf{b}$, then $T$ is invertible.

III. If the columns of the standard matrix of $T$ are linearly dependent, then $\operatorname{Im}(T) = \mathbb{R}^4$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I and III only

**Correct:** 3

**Solution:**
**Step:** Recall the rank-nullity theorem $\operatorname{rank}(T) + \operatorname{nullity}(T) = 4$, and that $T$ is invertible exactly when $\operatorname{Ker}(T) = \{\mathbf{0}\}$, that is when the nullity is $0$.
**Step:** Statement I: one equation in four unknowns leaves $3$ free variables, so the image has dimension $3$ and $\operatorname{nullity}(T) = 4 - 3 = 1$. True.
**Step:** Statement II: if $T\mathbf{x} = \mathbf{b}$ had a non-zero kernel vector $\mathbf{n}$, then $\mathbf{x} + \mathbf{n}$ would be a second solution. Exactly one solution forces $\operatorname{Ker}(T) = \{\mathbf{0}\}$, so $T$ is invertible. True.
**Step:** Statement III: dependent columns mean a non-trivial combination of the columns is $\mathbf{0}$, which is a non-zero kernel vector. Then the nullity is at least $1$, the rank is at most $3$ and the image is **not** $\mathbb{R}^4$. False. So the answer is "I and II only".

---

:: id=rank-nullity-map-15 kp=rank-nullity-map d=4 section=rank-nullity-maps-sec3
? Let $T : \mathbb{R}^3 \to \mathbb{R}^3$ be a linear map. Which of the following statements are true?

I. If $\operatorname{Ker}(T) = \{(x, y, z) : x + y + z = 0\}$, then $\operatorname{rank}(T) = 2$.

II. If $\operatorname{rank}(T) = 3$, then $T\mathbf{x} = \mathbf{b}$ has a solution for every $\mathbf{b}$ in $\mathbb{R}^3$.

III. If $T(\mathbf{u}) = T(\mathbf{v})$ for two different vectors $\mathbf{u}$ and $\mathbf{v}$ in $\mathbb{R}^3$, then $T$ is not a bijection.

1. I and II only
2. I only
3. II and III only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** We use $\operatorname{rank}(T) + \operatorname{nullity}(T) = 3$ and the invertible matrix theorem: $T$ is a bijection exactly when the rank is $3$, i.e. when $\operatorname{Ker}(T) = \{\mathbf{0}\}$.
**Step:** Statement I: the kernel is described by one equation in three unknowns, so it has $2$ free variables and $\operatorname{nullity}(T) = 2$. Then $\operatorname{rank}(T) = 3 - 2 = 1$, not $2$. False. (The trap is to read the dimension $2$ of the kernel as the rank.)
**Step:** Statement II: rank $3$ means $\dim\operatorname{Im}(T) = 3$, so the image is all of $\mathbb{R}^3$. Every $\mathbf{b}$ is then an output, so $T\mathbf{x} = \mathbf{b}$ is solvable. True.
**Step:** Statement III: if $T(\mathbf{u}) = T(\mathbf{v})$ with $\mathbf{u} \neq \mathbf{v}$, then $T(\mathbf{u} - \mathbf{v}) = \mathbf{0}$ with $\mathbf{u} - \mathbf{v} \neq \mathbf{0}$, so the kernel is not $\{\mathbf{0}\}$ and $T$ is not a bijection. True. The answer is "II and III only".

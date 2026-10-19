:: id=matrix-product-laws-01 kp=matrix-product-laws d=2 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Matrices" #8(a).** Let $A$ and $B$ be square matrices of the same size. Which expression equals $(A + B)^2$ in general?

1. $A^2 + 2AB + B^2$
2. $A^2 + AB + BA + B^2$
3. $A^2 + B^2$
4. $A^2 + 2BA + B^2$
5. $A^2 + AB + B^2$

**Correct:** 2

**Solution:**
**Step:** A square means multiplying by itself, so $(A + B)^2 = (A + B)(A + B)$. We expand with the distributive law, taking each term of the first bracket times each term of the second, and keeping the order of the factors.
**Step:** The four products are $A \cdot A = A^2$, $A \cdot B = AB$, $B \cdot A = BA$ and $B \cdot B = B^2$. So $(A + B)^2 = A^2 + AB + BA + B^2$.
**Step:** We cannot merge $AB + BA$ into $2AB$, because $AB$ and $BA$ are different matrices in general. Options 1 and 4 each assume they are equal, option 3 drops the middle terms, and option 5 drops $BA$.

---

:: id=matrix-product-laws-02 kp=matrix-product-laws d=2 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Matrices" #8(b).** Let $A$ and $B$ be square matrices of the same size. Which expression equals $(A - B)^2$ in general?

1. $A^2 - 2AB + B^2$
2. $A^2 - B^2$
3. $A^2 - AB + B^2$
4. $A^2 - AB - BA + B^2$
5. $A^2 - 2BA + B^2$

**Correct:** 4

**Solution:**
**Step:** $(A - B)^2 = (A - B)(A - B)$. Multiply each term of the first bracket by each term of the second, keeping the factors in the order they appear.
**Step:** The products are $A \cdot A = A^2$, $A \cdot (-B) = -AB$, $(-B) \cdot A = -BA$ and $(-B)(-B) = B^2$.
**Step:** So $(A - B)^2 = A^2 - AB - BA + B^2$. We may not combine $-AB - BA$ into $-2AB$, because $AB \ne BA$ in general, which rules out options 1 and 5. Option 2 forgets the middle terms and option 3 forgets $-BA$.

---

:: id=matrix-product-laws-03 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Matrices" #8(c).** Let $A$ and $B$ be square matrices of the same size. Which expression equals $(A + B)(A - B)$ in general?

1. $A^2 - AB + BA - B^2$
2. $A^2 - B^2$
3. $A^2 + AB - BA - B^2$
4. $A^2 - 2AB - B^2$
5. $A^2 + AB + BA - B^2$

**Correct:** 1

**Solution:**
**Step:** We expand with the distributive law, multiplying every term of $(A + B)$ by every term of $(A - B)$ and keeping the left factor on the left.
**Step:** The four products are $A \cdot A = A^2$, $A \cdot (-B) = -AB$, $B \cdot A = BA$ and $B \cdot (-B) = -B^2$.
**Step:** Adding them gives $A^2 - AB + BA - B^2$. The middle terms $-AB + BA$ cancel **only if** $AB = BA$, which we cannot assume, so we leave them. Option 2 is the number-algebra identity, which fails here.
**Step:** The sign pattern is the check: the term $BA$ (from $B \cdot A$) is positive and the term $AB$ (from $A \cdot (-B)$) is negative. Option 3 has the two signs the wrong way round, and it is the answer to the next problem, where the brackets are swapped.

---

:: id=matrix-product-laws-04 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Matrices" #8(d).** Let $A$ and $B$ be square matrices of the same size. Which expression equals $(A - B)(A + B)$ in general?

1. $A^2 - B^2$
2. $A^2 - AB + BA - B^2$
3. $A^2 + AB - BA - B^2$
4. $A^2 + 2AB - B^2$
5. $A^2 - AB - BA + B^2$

**Correct:** 3

**Solution:**
**Step:** Expand by multiplying every term of the first bracket $(A - B)$ by every term of the second bracket $(A + B)$, keeping the first bracket's term on the left.
**Step:** The products are $A \cdot A = A^2$, $A \cdot B = AB$, $(-B) \cdot A = -BA$ and $(-B) \cdot B = -B^2$.
**Step:** So $(A - B)(A + B) = A^2 + AB - BA - B^2$. The middle terms $AB - BA$ are zero only when $AB = BA$.
**Step:** Compare with the previous problem: swapping the brackets swaps the signs of the middle terms. So $(A + B)(A - B)$ and $(A - B)(A + B)$ are different in general, though each is $A^2 - B^2$ when $A$ and $B$ commute.

---

:: id=matrix-product-laws-05 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #11.** Let $A$ and $B$ be square matrices of the same size. Which of the following expressions are guaranteed to equal $(A + B)^2$?

1. $A^2 + 2AB + B^2$
2. $A(A + B) + B(A + B)$
3. $(A + B)(B + A)$
4. $A^2 + AB + BA + B^2$
5. $A^2 + AB + B^2$

**Correct:** 2, 3, 4

**Solution:**
**Step:** We first expand the target: $(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2$, keeping $AB$ and $BA$ apart. Each option must be shown equal to this, or shown to differ.
**Step:** Option 2: $A(A + B) + B(A + B) = A^2 + AB + BA + B^2$ by the distributive law. This matches. Option 4 is exactly the expansion, so it matches.
**Step:** Option 3: the sum $B + A$ equals $A + B$, because matrix addition is commutative. So $(A + B)(B + A) = (A + B)(A + B)$, which is $(A + B)^2$.
**Step:** Option 1 would need $AB + BA = 2AB$, true only when $AB = BA$, so it is not guaranteed. Option 5 is missing the $BA$ term. So the answers are 2, 3 and 4.

---

:: id=matrix-product-laws-06 kp=matrix-product-laws d=2 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #10(a).** $A$ and $B$ are matrices for which $AB$ is defined. Columns 1 and 3 of $B$ are equal. What can we say about columns 1 and 3 of $AB$?

1. They are equal, because column $j$ of $AB$ is $A$ times column $j$ of $B$
2. They are equal, because matrix multiplication is commutative
3. They are not necessarily equal
4. They are equal only if $A$ is a square matrix
5. They are equal only if $A$ is the identity matrix

**Correct:** 1

**Solution:**
**Step:** Look at how a column of the product is built. Column $j$ of $AB$ is made of the dot products of every row of $A$ with column $j$ of $B$, which is exactly the matrix-times-vector product $A\mathbf{b}_j$, where $\mathbf{b}_j$ is column $j$ of $B$.
**Step:** If column 1 and column 3 of $B$ are the same vector, then $A\mathbf{b}_1$ and $A\mathbf{b}_3$ are the same calculation, so the two columns of $AB$ are equal. This holds for any $A$.
**Step:** The other options add conditions that are not needed. The product is not commutative (option 2 is false as a reason), and neither squareness nor $A = I$ is required.

---

:: id=matrix-product-laws-07 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #10(b).** $A$ and $B$ are matrices for which $AB$ is defined. Rows 1 and 3 of $B$ are equal. What can we say about rows 1 and 3 of $AB$?

1. They are equal, because row $i$ of $AB$ is row $i$ of $B$ times $A$
2. They are equal, because matrix multiplication is commutative
3. They are equal only if $A$ is the identity matrix
4. They are not necessarily equal: rows of $AB$ come from the rows of $A$
5. They are equal if and only if $A$ is square

**Correct:** 4

**Solution:**
**Step:** Row $i$ of $AB$ is made from **row $i$ of $A$**: it is the dot products of that row with each column of $B$. So the rows of $AB$ are controlled by the rows of $A$, not by the rows of $B$.
**Step:** To see that the claim can fail, take $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$. Rows 1 and 3 of $B$ are both $1$.
**Step:** Then $AB = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$, and rows 1 and 3 of $AB$ are $1$ and $0$, which differ. So the statement is false, and option 4 is right.
**Step:** Compare with the column version in the earlier problem: equal columns of $B$ did give equal columns of $AB$, since a column of $AB$ depends only on the matching column of $B$. Rows behave differently, so the two cases must not be confused.

---

:: id=matrix-product-laws-08 kp=matrix-product-laws d=2 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #10(c).** $A$ and $B$ are matrices for which $AB$ is defined. Rows 1 and 3 of $A$ are equal. What can we say about rows 1 and 3 of $AB$?

1. They are not necessarily equal
2. They are equal only if $B$ is square
3. They are equal, because row $i$ of $AB$ is row $i$ of $A$ times $B$
4. They are equal only if $B$ has equal columns
5. They are equal only if $B$ is the identity matrix

**Correct:** 3

**Solution:**
**Step:** Row $i$ of $AB$ is the dot products of row $i$ of $A$ with every column of $B$. That is the row vector (row $i$ of $A$) times $B$.
**Step:** If rows 1 and 3 of $A$ are the same, they are multiplied by the same $B$, giving the same dot products, so rows 1 and 3 of $AB$ are equal.
**Step:** Nothing is needed of $B$, so options 2, 4 and 5 add conditions that do not matter, and option 1 is wrong because here the equality is guaranteed.

---

:: id=matrix-product-laws-09 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #10(d).** $A$ and $B$ are square matrices of the same size. Is $(AB)^2 = A^2B^2$ always true?

1. Yes, because $(AB)^2 = A^2B^2$ for any two numbers
2. Yes, because matrix multiplication is associative
3. No: $(AB)^2 = ABAB$ and $A^2B^2 = AABB$, which differ unless $AB = BA$
4. No, because $(AB)^2$ is not defined for matrices
5. Yes, but only when $A$ and $B$ are $2 \times 2$

**Correct:** 3

**Solution:**
**Step:** Write both sides out as products. $(AB)^2 = (AB)(AB) = ABAB$, and $A^2B^2 = (AA)(BB) = AABB$.
**Step:** To turn $ABAB$ into $AABB$ we would have to swap the middle $B$ and $A$, which needs $AB = BA$. Associativity only lets us regroup, never swap, so option 2 does not help.
**Step:** A numerical counterexample: take $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$. Then $AB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, so $(AB)^2 = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$.
**Step:** But $A^2 = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ and $B^2 = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}$, so $A^2B^2 = \begin{bmatrix} 5 & 2 \\ 2 & 1 \end{bmatrix}$, which is different. The identity fails, so the answer is option 3.

---

:: id=matrix-product-laws-10 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Matrices" #13.** Let $A = \begin{bmatrix} 2 & 1 \\ 1 & -5 \end{bmatrix}$ and $B = \begin{bmatrix} a & b \\ b & c \end{bmatrix}$. (The sheet shows that $AB = BA$ exactly when $a - c = 7b$.) Take $b = 2$ and $c = -3$. Find the value of $a$ for which $AB = BA$.

**Answer:** 11

**Solution:**
**Step:** The sheet's condition for $AB = BA$ is $a - c = 7b$. We will use it, and then check it by computing both products.
**Step:** With $b = 2$ and $c = -3$ the condition says $a - (-3) = 7 \cdot 2$, so $a + 3 = 14$ and $a = 11$.
**Step:** Check: with $a = 11$, $B = \begin{bmatrix} 11 & 2 \\ 2 & -3 \end{bmatrix}$. Then $AB$ has rows $(2 \cdot 11 + 2,\ 2 \cdot 2 - 3) = (24, 1)$ and $(11 - 10,\ 2 + 15) = (1, 17)$.
**Step:** And $BA$ has rows $(11 \cdot 2 + 2 \cdot 1,\ 11 \cdot 1 + 2 \cdot (-5)) = (24, 1)$ and $(2 \cdot 2 + (-3) \cdot 1,\ 2 \cdot 1 + (-3)(-5)) = (1, 17)$. The two products are equal.

---

:: id=matrix-product-laws-11 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Matrices" #13.** Let $A = \begin{bmatrix} 2 & 1 \\ 1 & -5 \end{bmatrix}$ and $B = \begin{bmatrix} a & b \\ b & c \end{bmatrix}$. Comparing the entries of $AB$ and $BA$, which condition is equivalent to $AB = BA$?

1. $a - c = 7b$
2. $a + c = 7b$
3. $a - c = 3b$
4. $a = c$
5. $a - c = -7b$

**Correct:** 1

**Solution:**
**Step:** Two matrices are equal exactly when all four entries agree, so we compute $AB$ and $BA$ and compare entry by entry. $AB = \begin{bmatrix} 2a + b & 2b + c \\ a - 5b & b - 5c \end{bmatrix}$.
**Step:** $BA = \begin{bmatrix} 2a + b & a - 5b \\ 2b + c & b - 5c \end{bmatrix}$. The two diagonals are the same, so those entries impose no condition.
**Step:** The off-diagonal entries must match: $2b + c = a - 5b$ in position $(1, 2)$, and the same equation again in position $(2, 1)$.
**Step:** Rearranging $2b + c = a - 5b$ gives $a - c = 7b$, which is option 1. Option 5 has the sign of $7b$ wrong, which happens when $a$ and $c$ are moved to the wrong sides.

---

:: id=matrix-product-laws-12 kp=matrix-product-laws d=2 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #12(a).** Which of these $2 \times 2$ matrices satisfies $A^2 = -I$?

1. $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
2. $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$
3. $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$
4. $\begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}$
5. $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$

**Correct:** 3

**Solution:**
**Step:** We need $A^2 = A \cdot A = -I = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$. We test the options by squaring each one.
**Step:** Option 3: $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ has first row $(0 - 1, 0 + 0) = (-1, 0)$ and second row $(0 + 0, -1 + 0) = (0, -1)$. That is $-I$.
**Step:** The others fail. Option 1 squares to $I$, and so does option 2, since $(-1)(-1) = 1$. Option 4 squares to $\begin{bmatrix} 0 & -1 \\ 1 & -1 \end{bmatrix}$. Option 5 squares to the zero matrix.

---

:: id=matrix-product-laws-13 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #12(b).** Which of these $2 \times 2$ matrices satisfies $B^2 = 0$ with $B \ne 0$?

1. $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$
2. $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$
3. $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
4. $\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$
5. $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$

**Correct:** 5

**Solution:**
**Step:** We need a matrix that is not zero, but whose square is the zero matrix. Unlike with numbers, this is possible.
**Step:** To decide, we square each option, multiplying rows by columns, and keep the one whose square is all zeros.
**Step:** Option 5: $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ has first row $(0 \cdot 0 + 1 \cdot 0,\ 0 \cdot 1 + 1 \cdot 0) = (0, 0)$ and second row $(0, 0)$. So $B^2 = 0$ and $B \ne 0$.
**Step:** The others fail: option 1 is the zero matrix, which the problem excludes. Option 2 squares to itself, option 3 squares to $I$, and option 4 squares to itself again (first row $(1, 1)$).

---

:: id=matrix-product-laws-14 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #12(c).** Which pair of $2 \times 2$ matrices satisfies $CD = -DC \ne 0$?

1. $C = I$ and $D = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
2. $C = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ and $D = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$
3. $C = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ and $D = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
4. $C = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $D = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$
5. $C = D = I$

**Correct:** 3

**Solution:**
**Step:** The condition $CD = -DC$ says the two products are negatives of each other, so they must differ. We also need $CD \ne 0$.
**Step:** So we compute $CD$ and $DC$ for the promising options and compare them entry by entry.
**Step:** Option 3: $CD = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, and $DC = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$. Indeed $DC = -CD$, and $CD \ne 0$.
**Step:** Options 1, 2 and 5 are pairs that commute ($CD = DC$), and a commuting pair with $CD \ne 0$ cannot have $CD = -DC$. Option 4 has $CD = 0$, which is excluded.

---

:: id=matrix-product-laws-15 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #12(d).** Which pair of $2 \times 2$ matrices satisfies $EF = 0$ where **no entry** of $E$ or $F$ is zero?

1. $E = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ and $F = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$
2. $E = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $F = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$
3. $E = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $F = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$
4. $E = \begin{bmatrix} 2 & 1 \\ 4 & 2 \end{bmatrix}$ and $F = \begin{bmatrix} 1 & 2 \\ -2 & -1 \end{bmatrix}$
5. $E = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ and $F = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$

**Correct:** 5

**Solution:**
**Step:** Two conditions must hold: the product $EF$ is the zero matrix, and every entry of both $E$ and $F$ is nonzero. We check the second condition first, because it removes options quickly.
**Step:** Options 2 and 3 have zero entries in $E$ or $F$, so they are out. Option 1 gives $EF = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$, which is not zero. Option 4 gives $EF = \begin{bmatrix} 0 & 3 \\ 0 & 6 \end{bmatrix}$, which is not zero either.
**Step:** Option 5: each row of $E$ is $(1, 1)$. Dotted with column 1 of $F$, $(1, -1)$, it gives $1 - 1 = 0$. Dotted with column 2, $(-1, 1)$, it gives $-1 + 1 = 0$. So $EF = 0$.
**Step:** This shows that, unlike for numbers, $EF = 0$ does not force $E = 0$ or $F = 0$.

---

:: id=matrix-product-laws-16 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #15.** Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and $B_1 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$. Suppose $AB_1 = B_1A$. What does comparing the entries force?

1. $b = 0$ and $c = 0$
2. $a = d$
3. $a = 0$ and $d = 0$
4. $b = c$
5. nothing: every $2 \times 2$ matrix commutes with $B_1$

**Correct:** 1

**Solution:**
**Step:** Compute both products. $AB_1$ takes column 1 of $A$ and replaces column 2 by zeros: $AB_1 = \begin{bmatrix} a & 0 \\ c & 0 \end{bmatrix}$.
**Step:** $B_1A$ keeps row 1 of $A$ and replaces row 2 by zeros: $B_1A = \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix}$.
**Step:** For them to be equal, entry by entry: $a = a$ (no condition), $0 = b$, $c = 0$ and $0 = 0$. So $b = 0$ and $c = 0$, which is option 1.
**Step:** The condition $a = d$ (option 2) does not come from this equation. It will appear from the second matrix in the next problem. Option 5 is false because the equation does force two entries to be zero.

---

:: id=matrix-product-laws-17 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #15.** Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and $B_2 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$. Suppose $AB_2 = B_2A$. What does comparing the entries force?

1. $c = 0$ and $a = d$
2. $b = 0$ and $a = d$
3. $c = 0$ and $b = 0$
4. $a = 0$ and $d = 0$
5. $b = c$

**Correct:** 1

**Solution:**
**Step:** Compute $AB_2$. Multiplying by $B_2$ on the right moves column 1 of $A$ into column 2 and zeroes column 1: $AB_2 = \begin{bmatrix} 0 & a \\ 0 & c \end{bmatrix}$.
**Step:** Compute $B_2A$. Multiplying by $B_2$ on the left moves row 2 of $A$ into row 1 and zeroes row 2: $B_2A = \begin{bmatrix} c & d \\ 0 & 0 \end{bmatrix}$.
**Step:** Equating entries: $(1, 1)$ gives $0 = c$, $(1, 2)$ gives $a = d$, $(2, 1)$ gives $0 = 0$ and $(2, 2)$ gives $c = 0$.
**Step:** So $c = 0$ and $a = d$, option 1. Together with $b = 0$ and $c = 0$ from the previous problem, a matrix commuting with both $B_1$ and $B_2$ must be $a$ times the identity.

---

:: id=matrix-product-laws-18 kp=matrix-product-laws d=4 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #15.** A $2 \times 2$ matrix $A$ commutes with both $B_1 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B_2 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$. Which of these could $A$ be?

1. $\begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}$
2. $\begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$
3. $\begin{bmatrix} 3 & 0 \\ 0 & 5 \end{bmatrix}$
4. $\begin{bmatrix} 3 & 0 \\ 2 & 3 \end{bmatrix}$
5. $\begin{bmatrix} 0 & 3 \\ 3 & 0 \end{bmatrix}$

**Correct:** 1

**Solution:**
**Step:** Write $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Commuting with $B_1$ forces $b = 0$ and $c = 0$ (because $AB_1 = \begin{bmatrix} a & 0 \\ c & 0 \end{bmatrix}$ and $B_1A = \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix}$).
**Step:** Commuting with $B_2$ forces $c = 0$ and $a = d$ (because $AB_2 = \begin{bmatrix} 0 & a \\ 0 & c \end{bmatrix}$ and $B_2A = \begin{bmatrix} c & d \\ 0 & 0 \end{bmatrix}$).
**Step:** Together: $b = c = 0$ and $a = d$, so $A = aI$, a diagonal matrix with equal diagonal entries.
**Step:** Test the options against that. Option 1 is $3I$, so it works. Option 2 has $b = 1 \ne 0$. Option 3 has $a \ne d$. Option 4 has $c = 2 \ne 0$. Option 5 has $a = d = 0$ but $b = c = 3 \ne 0$.

---

:: id=matrix-product-laws-19 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #27(a).** The square matrices $A$ and $B$ are symmetric, that is $A^T = A$ and $B^T = B$. Is $A^2 - B^2$ certainly symmetric?

1. Yes, because $(A^2 - B^2)^T = (A^T)^2 - (B^T)^2 = A^2 - B^2$
2. Yes, because $A^2 - B^2$ has the same size as $A$
3. No, because $A^2$ is a product of two matrices, and such a product is never symmetric
4. No, because $A^2 - B^2$ is symmetric only when $AB = BA$
5. No, because the transpose reverses the order and turns $A^2 - B^2$ into $B^2 - A^2$

**Correct:** 1

**Solution:**
**Step:** A matrix $X$ is symmetric when $X^T = X$, so we transpose $A^2 - B^2$ and see whether we get it back. The transpose of a difference is the difference of the transposes, and the transpose of a product reverses the order: $(XY)^T = Y^TX^T$.
**Step:** For a square, $(A^2)^T = (AA)^T = A^TA^T = AA = A^2$ because $A^T = A$. In the same way $(B^2)^T = B^2$.
**Step:** So $(A^2 - B^2)^T = A^2 - B^2$, and the matrix is symmetric. The reversal of the order does not matter here, because both factors are the same matrix.
**Step:** The wrong options: having the same size (option 2) does not make a matrix symmetric. Option 3 is false, since $A^2$ is symmetric here. Option 4 invents a condition on $AB$ that never comes up. Option 5 confuses a transpose with a negative.

---

:: id=matrix-product-laws-20 kp=matrix-product-laws d=4 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #27(b).** The square matrices $A$ and $B$ are symmetric, that is $A^T = A$ and $B^T = B$. Is $(A + B)(A - B)$ certainly symmetric?

1. Yes, because $A + B$ and $A - B$ are both symmetric, so their product is symmetric
2. Yes, because $(A + B)(A - B) = A^2 - B^2$
3. No: its transpose is $(A - B)(A + B)$, which differs from it unless $AB = BA$
4. No, because $A + B$ is not symmetric
5. Yes, because the sum of symmetric terms is symmetric

**Correct:** 3

**Solution:**
**Step:** Transpose the product, reversing the order of the factors: $[(A + B)(A - B)]^T = (A - B)^T(A + B)^T$. Since $A$ and $B$ are symmetric, $(A - B)^T = A - B$ and $(A + B)^T = A + B$, so the transpose is $(A - B)(A + B)$.
**Step:** Expanding both: $(A + B)(A - B) = A^2 - AB + BA - B^2$, while $(A - B)(A + B) = A^2 + AB - BA - B^2$. They agree only if $AB = BA$, which we are not given.
**Step:** A numerical check: with $A = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, both symmetric, the product is $(A + B)(A - B) = \begin{bmatrix} 4 & 10 \\ 6 & 12 \end{bmatrix}$. Its entries $10$ and $6$ differ, so it is not symmetric.
**Step:** Option 1 is the main trap: a product of symmetric matrices is not symmetric in general. Option 2 uses $A^2 - B^2$, which needs $AB = BA$.

---

:: id=matrix-product-laws-21 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #27(c).** The square matrices $A$ and $B$ are symmetric, that is $A^T = A$ and $B^T = B$. Is $ABA$ certainly symmetric?

1. Yes, because $(ABA)^T = A^TB^TA^T = ABA$
2. No, because $(ABA)^T = BAB$
3. Yes, because a product of three symmetric matrices is always symmetric
4. No, because a product of symmetric matrices is never symmetric
5. Yes, because $AB$ is symmetric

**Correct:** 1

**Solution:**
**Step:** Transpose $ABA$. The transpose of a product reverses the order of the factors, so $(ABA)^T = A^TB^TA^T$.
**Step:** Reading the factors $A, B, A$ backwards gives $A, B, A$ again, because the product is a **palindrome**. Each factor is symmetric, so $A^TB^TA^T = ABA$.
**Step:** So $(ABA)^T = ABA$, and the product is symmetric, whatever $A$ and $B$ are.
**Step:** Why the other options fail: the reversed order is $ABA$, not $BAB$ (option 2). Option 3 states a general rule that is false, for example $ABC$ is not symmetric in general, and option 4 is false for the same reason in reverse. Option 5 is false because $AB$ itself is generally not symmetric.

---

:: id=matrix-product-laws-22 kp=matrix-product-laws d=4 section=matrix-product-laws-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #27(d).** The square matrices $A$ and $B$ are symmetric, that is $A^T = A$ and $B^T = B$. Is $ABAB$ certainly symmetric?

1. Yes, because $ABAB = (AB)^2$ and $AB$ is symmetric
2. Yes, because $ABAB$ is a palindrome, like $ABA$
3. No: its transpose is $BABA$, which in general differs from $ABAB$
4. No, because a product of four matrices is never symmetric
5. Yes, because $(ABAB)^T = ABAB$ by reversing the four factors

**Correct:** 3

**Solution:**
**Step:** Transpose the product and reverse the order of the factors: $(ABAB)^T = B^TA^TB^TA^T$. Each factor is symmetric, so this equals $BABA$.
**Step:** The question is whether $BABA = ABAB$. The sequence $A, B, A, B$ read backwards is $B, A, B, A$, which is a different sequence, so it is **not** a palindrome (unlike $ABA$ in the previous problem).
**Step:** A numerical check: take $A = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Then $ABAB = \begin{bmatrix} 7 & 4 \\ 12 & 7 \end{bmatrix}$, which is not symmetric (the entries $4$ and $12$ differ).
**Step:** So $ABAB$ is not certainly symmetric. Option 1 fails because $AB$ is not symmetric in general, and option 5 reverses the factors wrongly.

---

:: id=matrix-product-laws-23 kp=matrix-product-laws d=2 section=matrix-product-laws-sec1
? Find $AB + CB$, where

$$A = \begin{bmatrix} 3 & 1 & -2 \\ 0 & 4 & 5 \\ -1 & 2 & 6 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -4 & 7 \\ 1 & 0 & -3 \\ 5 & 2 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} -2 & -1 & 2 \\ 0 & -3 & -5 \\ 1 & -2 & -5 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & -4 & 7 \\ 1 & 0 & -3 \\ 5 & 2 & 1 \end{pmatrix}

**Solution:**
**Step:** Multiplying out two $3 \times 3$ products would be long. The distributive law offers a shortcut: $B$ is the right factor in both, so $AB + CB = (A + C)B$.
**Step:** Add $A$ and $C$ entry by entry. Every diagonal entry is $3 + (-2) = 1$, $4 + (-3) = 1$ and $6 + (-5) = 1$, and every off-diagonal entry is $0$ (for example $1 + (-1) = 0$, $-2 + 2 = 0$ and $5 + (-5) = 0$). So $A + C = I$.
**Step:** Then $AB + CB = IB = B$, because multiplying by the identity changes nothing. The answer is $B$ itself.

---

:: id=matrix-product-laws-24 kp=matrix-product-laws d=1 section=matrix-product-laws-sec1
? Calculate $BA + BC$, where

$$A = \begin{bmatrix} 1 & 2 \\ 3 & -4 \end{bmatrix}, \qquad B = \begin{bmatrix} 5 & 7 \\ -1 & 2 \end{bmatrix}, \qquad C = \begin{bmatrix} -2 & -2 \\ -3 & 3 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -5 & -7 \\ 1 & -2 \end{pmatrix}

**Solution:**
**Step:** $B$ is the left factor in both products, so by the distributive law $BA + BC = B(A + C)$. Pulling the factor out on the left keeps it on the left.
**Step:** $A + C = \begin{bmatrix} 1 - 2 & 2 - 2 \\ 3 - 3 & -4 + 3 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix} = -I$.
**Step:** So $BA + BC = B(-I) = -B = \begin{bmatrix} -5 & -7 \\ 1 & -2 \end{bmatrix}$.

---

:: id=matrix-product-laws-25 kp=matrix-product-laws d=2 section=matrix-product-laws-sec1
? Find $AB - CB$, where

$$A = \begin{bmatrix} 4 & -2 & 0 \\ 2 & 4 & -1 \\ 0 & 3 & 5 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & -1 & 2 \\ 0 & 3 & -5 \\ 1 & 2 & 2 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & -2 & 0 \\ 2 & 1 & -1 \\ 0 & 3 & 2 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 12 & -3 & 6 \\ 0 & 9 & -15 \\ 3 & 6 & 6 \end{pmatrix}

**Solution:**
**Step:** $B$ is on the right in both terms, so $AB - CB = (A - C)B$. We first look at $A - C$ in the hope that it is simple.
**Step:** Subtract entry by entry. The diagonal gives $4 - 1 = 3$, $4 - 1 = 3$ and $5 - 2 = 3$. Every other entry gives $0$ (for example $-2 - (-2) = 0$ and $2 - 2 = 0$). So $A - C = 3I$.
**Step:** Then $AB - CB = 3IB = 3B$, and multiplying each entry of $B$ by $3$ gives $\begin{bmatrix} 12 & -3 & 6 \\ 0 & 9 & -15 \\ 3 & 6 & 6 \end{bmatrix}$.

---

:: id=matrix-product-laws-26 kp=matrix-product-laws d=3 section=matrix-product-laws-sec1
? Find $AB + AC$, where

$$A = \begin{bmatrix} 7 & -2 & 4 \\ 3 & 5 & -1 \\ -6 & 2 & 8 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 2 & -3 \\ 0 & -4 & 5 \\ 2 & 1 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} -1 & -2 & 3 \\ 0 & 4 & -5 \\ -2 & -1 & -1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** $A$ is the left factor in both products, so $AB + AC = A(B + C)$. Before multiplying $A$ by anything, we look at $B + C$.
**Step:** Add entry by entry: $1 + (-1) = 0$, $2 + (-2) = 0$, $-3 + 3 = 0$, and similarly for the other six entries. So $C = -B$ and $B + C$ is the zero matrix.
**Step:** Then $A(B + C) = A \cdot 0 = 0$, since every dot product with a row of zeros is $0$. The answer is the $3 \times 3$ zero matrix.
**Step:** We avoided computing $AB$ and $AC$, which would have meant eighteen long dot products. The trap is that the individual products are not zero, only their sum is.

---

:: id=matrix-product-laws-27 kp=matrix-product-laws d=4 section=matrix-product-laws-sec1
? Find $AB + 2CB$, where

$$A = \begin{bmatrix} -1 & -4 & 2 \\ 0 & 3 & -6 \\ -4 & -2 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -1 & 4 \\ 3 & 0 & -2 \\ 1 & 5 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 2 & -1 \\ 0 & -1 & 3 \\ 2 & 1 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & -1 & 4 \\ 3 & 0 & -2 \\ 1 & 5 & 1 \end{pmatrix}

**Solution:**
**Step:** $B$ is the right factor of both terms, so $AB + 2CB = (A + 2C)B$. The factor $2$ is a scalar, so it can sit with $C$.
**Step:** Compute $2C = \begin{bmatrix} 2 & 4 & -2 \\ 0 & -2 & 6 \\ 4 & 2 & 2 \end{bmatrix}$.
**Step:** Add to $A$ entry by entry. The diagonal gives $-1 + 2 = 1$, $3 - 2 = 1$ and $-1 + 2 = 1$. The off-diagonal entries give $-4 + 4 = 0$, $2 - 2 = 0$, $0 + 0 = 0$, $-6 + 6 = 0$, $-4 + 4 = 0$ and $-2 + 2 = 0$. So $A + 2C = I$.
**Step:** Then $AB + 2CB = IB = B$. The answer is the matrix $B$ itself.
**Step:** The check is that the shortcut and the long way agree on one entry. Entry $(1,1)$ of $AB$ is $-2 - 12 + 2 = -12$, and entry $(1,1)$ of $2CB$ is $2(2 + 6 - 1) = 14$, so the sum is $2$, which is $b_{11}$.

---

:: id=matrix-product-laws-28 kp=matrix-product-laws d=2 section=matrix-product-laws-sec2
? Calculate $ABC$, where

$$A = \begin{bmatrix} 2 & -1 & 0 \\ 1 & 3 & -2 \\ 0 & 4 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & -2 & 3 \\ 0 & 1 & -1 \\ 2 & 0 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} 3 \\ -1 \\ 2 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 25 \\ -14 \\ -4 \end{pmatrix}

**Solution:**
**Step:** The associative law says $ABC = (AB)C = A(BC)$. $A$ and $B$ are $3 \times 3$ and $C$ is $3 \times 1$. Computing $AB$ means finding $9$ entries, while computing $BC$ means finding only $3$, so we use $A(BC)$.
**Step:** Dot each row of $B$ with $C = (3, -1, 2)$. Row 1 gives $3 + 2 + 6 = 11$, row 2 gives $0 - 1 - 2 = -3$ and row 3 gives $6 + 0 + 2 = 8$. So $BC = \begin{bmatrix} 11 \\ -3 \\ 8 \end{bmatrix}$.
**Step:** Now multiply $A$ by this column. Row 1 gives $22 + 3 + 0 = 25$, row 2 gives $11 - 9 - 16 = -14$ and row 3 gives $0 - 12 + 8 = -4$.

---

:: id=matrix-product-laws-29 kp=matrix-product-laws d=2 section=matrix-product-laws-sec2
? Calculate $ABC$, where

$$A = \begin{bmatrix} 2 & -1 \\ 0 & 3 \\ 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 0 \\ -1 & 0 & 3 \end{bmatrix}, \qquad C = \begin{bmatrix} 2 \\ 1 \\ -1 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 13 \\ -15 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The sizes are $3 \times 2$, $2 \times 3$ and $3 \times 1$. If we multiplied $AB$ first we would get a $3 \times 3$ matrix, which means nine entries. $BC$ is only $2 \times 1$, so we group as $A(BC)$.
**Step:** $BC$: row 1 of $B$ gives $2 + 2 + 0 = 4$ and row 2 gives $-2 + 0 - 3 = -5$. So $BC = \begin{bmatrix} 4 \\ -5 \end{bmatrix}$.
**Step:** $A(BC)$: row 1 of $A$ gives $8 + 5 = 13$, row 2 gives $0 - 15 = -15$ and row 3 gives $4 - 5 = -1$.

---

:: id=matrix-product-laws-30 kp=matrix-product-laws d=3 section=matrix-product-laws-sec2
? Calculate $ABC$, where

$$A = \begin{bmatrix} 2 & 1 & -1 \\ 0 & 3 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 \\ -2 \\ 3 \end{bmatrix}, \qquad C = \begin{bmatrix} 4 & -1 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -12 & 3 \\ 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The sizes are $2 \times 3$, $3 \times 1$ and $1 \times 2$, so the final answer is $2 \times 2$. The two groupings are $(AB)C$ and $A(BC)$. $BC$ is a $3 \times 2$ matrix with six entries, but $AB$ is only $2 \times 1$, with two entries. So $(AB)C$ is cheaper.
**Step:** Dot each row of $A$ with $B = (1, -2, 3)$. Row 1 gives $2 - 2 - 3 = -3$ and row 2 gives $0 - 6 + 6 = 0$. So $AB = \begin{bmatrix} -3 \\ 0 \end{bmatrix}$.
**Step:** Multiply this column by the row $C$. Each entry is a column entry times a row entry: $\begin{bmatrix} -3 \cdot 4 & -3 \cdot (-1) \\ 0 \cdot 4 & 0 \cdot (-1) \end{bmatrix}$.
**Step:** Simplifying gives $\begin{bmatrix} -12 & 3 \\ 0 & 0 \end{bmatrix}$. The associative law guarantees that the other grouping would give the same matrix.

---

:: id=matrix-product-laws-31 kp=matrix-product-laws d=4 section=matrix-product-laws-sec2
? Calculate $ABC$, where

$$A = \begin{bmatrix} 1 & -2 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 & 1 \\ -1 & 3 & 2 \\ 4 & 1 & -2 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}.$$

Enter the single entry of the result.

**Answer:** 19

**Solution:**
**Step:** The sizes are $1 \times 3$, $3 \times 3$ and $3 \times 1$, so the answer is $1 \times 1$, a single number. Both groupings are fairly cheap here, so we choose $(AB)C$ and then check with the other.
**Step:** $AB$ is a row: $(1, -2, 3)$ dotted with the columns of $B$, which are $(2, -1, 4)$, $(0, 3, 1)$ and $(1, 2, -2)$, gives $2 + 2 + 12 = 16$, $0 - 6 + 3 = -3$ and $1 - 4 - 6 = -9$. So $AB = \begin{bmatrix} 16 & -3 & -9 \end{bmatrix}$.
**Step:** Multiply by $C = (1, 2, -1)$: $16 \cdot 1 + (-3) \cdot 2 + (-9)(-1) = 16 - 6 + 9 = 19$.
**Step:** Check by the other grouping. $BC$ has entries $2 + 0 - 1 = 1$, $-1 + 6 - 2 = 3$ and $4 + 2 + 2 = 8$. Then $A(BC) = 1 \cdot 1 + (-2) \cdot 3 + 3 \cdot 8 = 1 - 6 + 24 = 19$. The two groupings agree, as the associative law promises.

---

:: id=matrix-product-laws-32 kp=matrix-product-laws d=2 section=matrix-product-laws-sec3
? Given that $A$, $B$ and $C$ are $5 \times 5$ matrices, which of the following statements are always true?

I. $A(B + C) = AB + AC$

II. $AB = BA$

III. $(A + B)C = AC + BC$

1. I only
2. I and III only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Statement I is the distributive law with $A$ pulled out on the left: $A(B + C) = AB + AC$. It is true.
**Step:** Statement II says that the order of the factors can be swapped. Matrix multiplication is not commutative, so $AB \ne BA$ in general, and II is false.
**Step:** Statement III is the distributive law with $C$ pulled out on the right: $(A + B)C = AC + BC$. It is true.
**Step:** Only I and III hold, which is option 2.

---

:: id=matrix-product-laws-33 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? Given that $A$, $B$ and $C$ are $3 \times 3$ matrices, which of the following statements are always true?

I. $(AB)C = A(BC)$

II. $A(B + C) = BA + CA$

III. $(A + B)C = AC + BC$

1. II only
2. II and III only
3. I, II and III
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Statement I only moves the brackets without changing the order of $A$, $B$ and $C$. That is the associative law, so it is true.
**Step:** Statement II: the distributive law gives $A(B + C) = AB + AC$, with $A$ on the **left** of each term. The statement has $A$ on the right, $BA + CA$, and $BA \ne AB$ in general. So II is false.
**Step:** Statement III is the distributive law with $C$ on the right of both sides. It is true.
**Step:** So I and III are always true, which is option 5.

---

:: id=matrix-product-laws-34 kp=matrix-product-laws d=3 section=matrix-product-laws-sec3
? Given that $A$, $B$ and $C$ are $6 \times 6$ matrices, which of the following statements are always true?

I. $(A + B)^2 = A^2 + 2AB + B^2$

II. $A(BC) = (AB)C$

III. $A(B + C) = AB + AC$

1. I and II only
2. II and III only
3. I, II and III
4. III only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** Statement I: expanding gives $(A + B)^2 = A^2 + AB + BA + B^2$. We may write $2AB$ only if $AB = BA$, and in general it is not, so I is false.
**Step:** Statement II is the associative law, so it is true.
**Step:** Statement III is the distributive law with $A$ on the left, so it is true.
**Step:** So II and III are always true, which is option 2. Statement I is the identity we know from numbers, and it breaks exactly because matrices need not commute.

---

:: id=matrix-product-laws-35 kp=matrix-product-laws d=4 section=matrix-product-laws-sec3
? Given that $A$, $B$ and $C$ are $6 \times 6$ matrices, which of the following statements are always true?

I. $(A + B)(A - B) = A^2 - B^2$

II. $A(B - C) = AB - AC$

III. $A(BC) = (AC)B$

1. II only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Statement I: by the distributive law, $(A + B)(A - B) = A^2 - AB + BA - B^2$. It equals $A^2 - B^2$ only if $-AB + BA = 0$, that is $AB = BA$, which is not guaranteed, so I is false.
**Step:** Statement II is the distributive law over a difference, with $A$ on the left of both terms: $A(B - C) = AB - AC$. It is true.
**Step:** Statement III: $A(BC) = ABC$ keeps the order $A, B, C$, while $(AC)B = ACB$ swaps $B$ and $C$. Without $BC = CB$ these differ, so III is false.
**Step:** Only II is always true, which is option 1. The associative law allows regrouping, not reordering, and statement III reorders.


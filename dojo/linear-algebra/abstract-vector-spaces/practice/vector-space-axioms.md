:: id=vector-space-axioms-01 kp=vector-space-axioms d=3 section=vector-space-axioms-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #36(a).** On $\mathbb{R}^3$ use the usual addition, but define scalar multiplication by $k \cdot (x, y, z) = (kx,\ y,\ z)$. Which vector space axiom fails?

1. A5, $1\mathbf{x} = \mathbf{x}$
2. A6, $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$
3. A7, $(\alpha + \beta)\mathbf{x} = \alpha\mathbf{x} + \beta\mathbf{x}$
4. A8, $\alpha(\mathbf{x} + \mathbf{y}) = \alpha\mathbf{x} + \alpha\mathbf{y}$
5. A2, $(\mathbf{x} + \mathbf{y}) + \mathbf{z} = \mathbf{x} + (\mathbf{y} + \mathbf{z})$

**Correct:** 3

**Solution:**
**Step:** The addition is the usual one, so A1 to A4 hold as in $\mathbb{R}^3$, and option 5 is false. Only A5 to A8 involve the new scalar multiplication, so we test each of them with the new rule $k\cdot(x, y, z) = (kx, y, z)$.
**Step:** A5: $1 \cdot (x, y, z) = (x, y, z)$ holds. A6: $\alpha(\beta\mathbf{x}) = \alpha(\beta x, y, z) = (\alpha\beta x, y, z) = (\alpha\beta)\mathbf{x}$ holds. A8: $\alpha(\mathbf{x} + \mathbf{x}')$ has first entry $\alpha(x + x')$ and the other entries $y + y'$ and $z + z'$, which is the same as $\alpha\mathbf{x} + \alpha\mathbf{x}'$. So A5, A6 and A8 hold.
**Step:** A7: the left side is $(\alpha + \beta)\mathbf{x} = ((\alpha + \beta)x,\ y,\ z)$. The right side is $\alpha\mathbf{x} + \beta\mathbf{x} = (\alpha x + \beta x,\ 2y,\ 2z)$, because the second and third entries are **added** and not scaled.
**Step:** With $\mathbf{x} = (0, 1, 0)$ and $\alpha = \beta = 1$ the left side is $(0, 1, 0)$ and the right side is $(0, 2, 0)$. They differ, so A7 fails (option 3), and the set is not a vector space.

---

:: id=vector-space-axioms-02 kp=vector-space-axioms d=2 section=vector-space-axioms-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #36(b).** On $\mathbb{R}^2$ use the usual addition, but define $k \cdot \mathbf{v} = \mathbf{0}$ for every number $k$ and every vector $\mathbf{v}$. Which vector space axiom fails?

1. A5, $1\mathbf{x} = \mathbf{x}$
2. A6, $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$
3. A7, $(\alpha + \beta)\mathbf{x} = \alpha\mathbf{x} + \beta\mathbf{x}$
4. A8, $\alpha(\mathbf{x} + \mathbf{y}) = \alpha\mathbf{x} + \alpha\mathbf{y}$
5. A3, the existence of a zero vector

**Correct:** 1

**Solution:**
**Step:** Addition is usual, so A3 holds (option 5 is false), and the only candidates are the scalar axioms A5 to A8. Test the quickest one first: A5 asks that $1 \cdot \mathbf{x} = \mathbf{x}$ for every $\mathbf{x}$.
**Step:** With the new rule $1 \cdot \mathbf{x} = \mathbf{0}$. For $\mathbf{x} = (2, 5)$ this is $(0, 0)$, not $(2, 5)$. So A5 fails (option 1).
**Step:** The other scalar axioms are true for this rule, because both sides are always $\mathbf{0}$: $\alpha(\beta\mathbf{x}) = \mathbf{0} = (\alpha\beta)\mathbf{x}$, $(\alpha + \beta)\mathbf{x} = \mathbf{0} = \mathbf{0} + \mathbf{0}$, and $\alpha(\mathbf{x} + \mathbf{y}) = \mathbf{0} = \mathbf{0} + \mathbf{0}$. So A5 is the only failure.

---

:: id=vector-space-axioms-03 kp=vector-space-axioms d=4 section=vector-space-axioms-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #36(c).** On $\mathbb{R}^3$ define the addition $(x_1, x_2, x_3) \oplus (y_1, y_2, y_3) = (x_1 + y_1 + 1,\ x_2 + y_2 + 1,\ x_3 + y_3 + 1)$ and use the usual scalar multiplication. Which statement is correct?

1. A3 fails: there is no zero vector for $\oplus$
2. A4 fails: some vectors have no negative for $\oplus$
3. A7 and A8 both fail
4. A1 fails: $\oplus$ is not commutative
5. All eight axioms hold, so this is a vector space

**Correct:** 3

**Solution:**
**Step:** The addition is new, so we first look for a zero vector. We need $\mathbf{z}$ with $\mathbf{x} \oplus \mathbf{z} = \mathbf{x}$, that is $x_i + z_i + 1 = x_i$, so $z_i = -1$. The zero vector is $(-1, -1, -1)$ and A3 holds, so option 1 is false.
**Step:** For a negative we need $\mathbf{x} \oplus \mathbf{y} = (-1, -1, -1)$, that is $x_i + y_i + 1 = -1$, so $y_i = -x_i - 2$. Every vector has one, so A4 holds and option 2 is false. A1 holds because $x_i + y_i + 1 = y_i + x_i + 1$, so option 4 is false.
**Step:** A7: the left side is $(\alpha + \beta)\mathbf{x}$ and its first entry is $(\alpha + \beta)x_1$. The right side is $\alpha\mathbf{x} \oplus \beta\mathbf{x}$, with first entry $\alpha x_1 + \beta x_1 + 1$. These differ by $1$, so A7 fails.
**Step:** A8: the left side $\alpha(\mathbf{x} \oplus \mathbf{y})$ has first entry $\alpha(x_1 + y_1 + 1)$. The right side $\alpha\mathbf{x} \oplus \alpha\mathbf{y}$ has first entry $\alpha x_1 + \alpha y_1 + 1$. They differ by $\alpha - 1$, which is not $0$ unless $\alpha = 1$. So A8 fails too (option 3).
**Step:** Note that the zero vector and negatives exist, so a quick check of A3 and A4 would have missed the problem. The distributive laws are where the new addition clashes with the old scalar multiplication.

---

:: id=vector-space-axioms-04 kp=vector-space-axioms d=3 section=vector-space-axioms-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #36(d).** On $\mathbb{R}^2$ use the usual addition, but define $k \cdot (x, y) = (2kx,\ 2ky)$. Which axioms fail?

1. A5 and A6
2. A7 only
3. A8 only
4. A7 and A8
5. None: all eight axioms hold

**Correct:** 1

**Solution:**
**Step:** Addition is usual, so A1 to A4 hold, and we test A5 to A8 with the new rule $k\cdot(x, y) = (2kx, 2ky)$. That rule is just "twice the usual multiple".
**Step:** A5: $1 \cdot (x, y) = (2x, 2y)$, which is not $(x, y)$ unless $(x, y) = \mathbf{0}$. So A5 fails.
**Step:** A6: $\alpha(\beta\mathbf{x}) = \alpha \cdot (2\beta x, 2\beta y) = (4\alpha\beta x, 4\alpha\beta y)$, but $(\alpha\beta)\mathbf{x} = (2\alpha\beta x, 2\alpha\beta y)$. These differ, so A6 fails: the factor $2$ is applied once for each multiplication.
**Step:** A7: $(\alpha + \beta)\mathbf{x} = (2(\alpha + \beta)x, \dots) = (2\alpha x + 2\beta x, \dots) = \alpha\mathbf{x} + \beta\mathbf{x}$, so A7 holds. A8 holds in the same way, since $2\alpha(\mathbf{x} + \mathbf{y}) = 2\alpha\mathbf{x} + 2\alpha\mathbf{y}$. The failures are exactly A5 and A6 (option 1).

---

:: id=vector-space-axioms-05 kp=vector-space-axioms d=1 section=vector-space-axioms-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #36(e).** Let $V$ be the set of vectors $(x, y)$ in $\mathbb{R}^2$ with $x \ge 0$, with the usual addition and scalar multiplication. Complete the sentence: "$V$ is not a vector space because ___".

1. the sum of two vectors in $V$ may not be in $V$
2. $V$ does not contain the zero vector
3. a scalar multiple of a vector in $V$ may not be in $V$
4. addition of vectors in $V$ is not commutative
5. $1 \cdot \mathbf{x} \ne \mathbf{x}$ for some $\mathbf{x} \in V$

**Correct:** 3

**Solution:**
**Step:** A vector space must be closed under addition and scalar multiplication. We test the closures first. For addition: if $x_1 \ge 0$ and $x_2 \ge 0$ then $x_1 + x_2 \ge 0$, so the sum stays in $V$, and option 1 is false.
**Step:** The zero vector $(0, 0)$ has $x = 0 \ge 0$, so it is in $V$, and option 2 is false. Commutativity and $1\cdot\mathbf{x} = \mathbf{x}$ are true for the usual operations, so options 4 and 5 are false.
**Step:** For scalar multiplication, take $\mathbf{x} = (1, 0) \in V$ and $\alpha = -1$. Then $\alpha\mathbf{x} = (-1, 0)$ has $x = -1 < 0$, so it is not in $V$. This is the reason (option 3).

---

:: id=vector-space-axioms-06 kp=vector-space-axioms d=1 section=vector-space-axioms-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #36(f).** Let $V$ be the set of all $2 \times 2$ matrices with real entries, with the usual matrix addition and scalar multiplication. Which statement is correct?

1. $V$ is a vector space: it is closed under both operations, and A1 to A8 follow from the same laws for real numbers, entry by entry.
2. $V$ is not a vector space, because matrix addition is not commutative.
3. $V$ is not a vector space, because $V$ has no zero element.
4. $V$ is not a vector space, because it is not closed under scalar multiplication.
5. $V$ is not a vector space, because not every matrix has a negative.

**Correct:** 1

**Solution:**
**Step:** To decide, we check closure and the axioms. A sum of two $2 \times 2$ real matrices is a $2 \times 2$ real matrix, and so is a scalar multiple, so both closures hold.
**Step:** Matrix addition adds entries, and $a + b = b + a$ for real numbers, so A1 holds (option 2 confuses addition with multiplication, which is not commutative). The zero matrix works as the zero vector and $-A$ is the negative of $A$, so A3 and A4 hold and options 3 and 5 are false.
**Step:** The remaining identities A2 and A5 to A8 hold entry by entry because they hold for real numbers. So $V$ is a vector space (option 1).

---

:: id=vector-space-axioms-07 kp=vector-space-axioms d=3 section=vector-space-axioms-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #36(g).** Let $V$ be the set of all **singular** $2 \times 2$ matrices (those with determinant $0$), with the usual operations. Complete the sentence: "$V$ is not a vector space because ___".

1. the sum of two matrices in $V$ may not be in $V$
2. $V$ does not contain the zero matrix
3. $V$ does not contain $-A$ for every $A \in V$
4. a scalar multiple of a matrix in $V$ may not be in $V$
5. addition of matrices is not commutative

**Correct:** 1

**Solution:**
**Step:** We test the closure properties and the zero and negatives. The zero matrix has determinant $0$, so it is in $V$, and option 2 is false. If $\det A = 0$ then $\det(-A) = \det A = 0$ for a $2\times2$ matrix (the sign is $(-1)^2$), so $-A \in V$ and option 3 is false.
**Step:** For a scalar $k$, $\det(kA) = k^2\det A = 0$, so $kA \in V$ and option 4 is false. Commutativity holds for the usual addition, so option 5 is false.
**Step:** For addition, take $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$. Both have determinant $0$, so both are in $V$.
**Step:** The sum is $A + B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ with determinant $1 \ne 0$, so it is not in $V$. The set is not closed under addition (option 1).

---

:: id=vector-space-axioms-08 kp=vector-space-axioms d=3 section=vector-space-axioms-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #36(h).** Let $V$ be the set of all **non-singular** $2 \times 2$ matrices (those with determinant $\ne 0$), with the usual operations. Complete the sentence: "$V$ is not a vector space because ___".

1. $V$ does not contain the zero element
2. addition of matrices is not commutative
3. addition of matrices is not associative
4. $1 \cdot A \ne A$ for some $A \in V$
5. the distributive laws fail

**Correct:** 1

**Solution:**
**Step:** The operations are the usual ones, so the identities A1, A2 and A5 to A8 hold for any set of matrices that is closed under them. That removes options 2 to 5, which claim a failure of a commutative, associative, $1\cdot A$ or distributive law.
**Step:** What remains is whether $V$ has the zero vector required by A3. The only candidate for $\mathbf{0}$ is the zero matrix, since $A + Z = A$ forces $Z = 0$.
**Step:** The zero matrix has determinant $0$, so it is **singular** and is not in $V$. So $V$ has no zero element (option 1).
**Step:** The set also fails closure under addition (for example $I + (-I) = 0$), but the question asks for one reason from the list, and the missing zero element is the one stated.

---

:: id=vector-space-axioms-09 kp=vector-space-axioms d=5 section=vector-space-axioms-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #36(i).** Let $V$ be the set of all non-singular $2 \times 2$ matrices. Define the addition $A \oplus B = AB$ (the matrix product) and use the usual scalar multiplication $k \cdot A = kA$. Which of the following is a reason why $V$ is not a vector space?

1. $V$ is not closed under scalar multiplication, because $0 \cdot A$ is singular
2. A3 fails: there is no zero vector for $\oplus$
3. A4 fails: some matrices in $V$ have no negative for $\oplus$
4. A2 fails: $\oplus$ is not associative
5. A5 fails: $1 \cdot A \ne A$ for some $A$

**Correct:** 1

**Solution:**
**Step:** The addition is now the matrix product, so we test each option with that meaning. For A3 we need $Z$ with $A \oplus Z = AZ = A$ for every $A$. The identity matrix $I$ works, and it is non-singular, so $I \in V$ is the zero vector. Option 2 is false.
**Step:** For A4 we need $B$ with $A \oplus B = AB = I$, the zero vector. The inverse $A^{-1}$ exists and is non-singular, so every $A$ has a negative in $V$. Option 3 is false.
**Step:** The matrix product is associative, $(AB)C = A(BC)$, so A2 holds and option 4 is false. For A5, $1 \cdot A = 1A = A$, so option 5 is false.
**Step:** Scalar multiplication is a different story. Take $k = 0$: then $0 \cdot A = 0A$ is the zero matrix, which is singular and not in $V$. So $V$ is not closed under scalar multiplication (option 1).
**Step:** There are other failures. For example A1 fails, since $AB \ne BA$ in general, and A7 fails too, since $(\alpha + \beta)A$ is not $(\alpha A)(\beta A) = \alpha\beta A^2$. We only needed one.

---

:: id=vector-space-axioms-10 kp=vector-space-axioms d=3 section=vector-space-axioms-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #36(j).** Let $V$ be the set of all matrices of the form $\begin{bmatrix} a & 1 \\ 1 & b \end{bmatrix}$ with $a, b \in \mathbb{R}$, with the usual operations. Complete the sentence: "$V$ is not a vector space because ___".

1. the sum of two matrices in $V$ may not be in $V$
2. addition of matrices in $V$ is not associative
3. addition of matrices in $V$ is not commutative
4. $1 \cdot A \ne A$ for some $A \in V$
5. the distributive laws fail

**Correct:** 1

**Solution:**
**Step:** For the usual operations the identities A1, A2 and A5 to A8 hold for any matrices, so options 2 to 5 are false. What can go wrong is closure.
**Step:** Take two matrices of the form given, $A = \begin{bmatrix} a & 1 \\ 1 & b \end{bmatrix}$ and $B = \begin{bmatrix} c & 1 \\ 1 & d \end{bmatrix}$. Both are in $V$ because their off-diagonal entries are $1$.
**Step:** Their sum is $\begin{bmatrix} a + c & 2 \\ 2 & b + d \end{bmatrix}$. The off-diagonal entries are $2$, not $1$, so the sum is not in $V$. The set is not closed under addition (option 1).
**Step:** Scalar multiples fail for the same reason: $0 \cdot A$ has off-diagonal entries $0$, so $V$ does not even contain the zero matrix.

---

:: id=vector-space-axioms-11 kp=vector-space-axioms d=2 section=vector-space-axioms-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #36(k).** Let $V$ be the set of all diagonal $3 \times 3$ matrices, with the usual matrix addition and scalar multiplication. Which statement is correct?

1. $V$ is a vector space: sums and multiples of diagonal matrices are diagonal, and the usual identities hold.
2. $V$ is not a vector space, because the sum of two diagonal matrices may not be diagonal.
3. $V$ is not a vector space, because it does not contain the zero matrix.
4. $V$ is not a vector space, because a diagonal matrix may have no negative in $V$.
5. $V$ is not a vector space, because it is not closed under scalar multiplication.

**Correct:** 1

**Solution:**
**Step:** We check closure first. The sum of two diagonal matrices adds diagonal entries and leaves the off-diagonal entries $0 + 0 = 0$, so the sum is diagonal. A multiple $kA$ multiplies every entry by $k$, and $k \cdot 0 = 0$, so it is diagonal. Options 2 and 5 are false.
**Step:** The zero matrix is diagonal, so $\mathbf{0} \in V$ (option 3 is false), and $-A$ is diagonal when $A$ is (option 4 is false).
**Step:** The identities A1, A2 and A5 to A8 hold for all matrices under the usual operations, so they hold in $V$. $V$ is a vector space (option 1). It is a subspace of the space of all $3 \times 3$ matrices.

---

:: id=vector-space-axioms-12 kp=vector-space-axioms d=2 section=vector-space-axioms-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #36(l).** Let $V$ be the set of all real polynomials of degree exactly $2$, with the usual operations. Complete the sentence: "$V$ is not a vector space because ___".

1. the sum of two polynomials in $V$ may not be in $V$
2. $V$ does not contain $-p$ for every $p \in V$
3. addition of polynomials is not commutative
4. addition of polynomials is not associative
5. $1 \cdot p \ne p$ for some $p \in V$

**Correct:** 1

**Solution:**
**Step:** For polynomials with the usual operations, A1, A2 and A5 to A8 hold, because they hold for the coefficients. Options 3, 4 and 5 are therefore false. Also $-p$ has degree $2$ whenever $p$ does, so option 2 is false.
**Step:** That leaves closure. Take $p(t) = t^2$ and $q(t) = -t^2 + t$. Both have degree exactly $2$ (the polynomial $q$ has leading term $-t^2$), so both are in $V$.
**Step:** Their sum is $p + q = t$, which has degree $1$ and is not in $V$. So $V$ is not closed under addition (option 1).

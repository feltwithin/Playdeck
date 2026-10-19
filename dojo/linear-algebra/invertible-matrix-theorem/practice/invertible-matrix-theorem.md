:: id=invertible-matrix-theorem-01 kp=invertible-matrix-theorem d=1 section=invertible-matrix-theorem-sec1
? Let $A$ be an $n \times n$ matrix. Complete the true statement. Choose from:

A. $\mathbb{R}^n$

B. $\{\mathbf{0}\}$

C. $n$

D. $0$

E. $\operatorname{Col}(A)$

**Template:** $A \text{ is invertible} \iff \operatorname{Null}(A) = \blank{B}$

**Solution:**
**Step:** The null space is a set of vectors, so the blank must be a set. Options C and D are numbers, so they cannot be the null space.
**Step:** If $A$ is invertible, then $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$, because $\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$. So the null space is the set whose only member is the zero vector, $\{\mathbf{0}\}$, which is option B.
**Step:** $\mathbb{R}^n$ would mean that every vector is sent to $\mathbf{0}$, which is the zero matrix, and $\operatorname{Col}(A)$ is the column space, a different space.

---

:: id=invertible-matrix-theorem-02 kp=invertible-matrix-theorem d=1 section=invertible-matrix-theorem-sec1
? Let $A$ be an $n \times n$ matrix. Complete the true statement. Choose from:

A. $\dim\operatorname{Col}(A)$

B. $\dim\operatorname{Null}(A)$

C. $\operatorname{Null}(A)$

D. $\operatorname{rank}(A)$

E. $\dim\mathbb{R}^n$

**Template:** $A \text{ is invertible} \iff \blank{B} = 0 = \operatorname{nullity}(A)$

**Solution:**
**Step:** The nullity of $A$ is by definition the dimension of its null space, $\dim\operatorname{Null}(A)$. So the blank must be this same quantity, written as a dimension.
**Step:** Check with the theorem: for an invertible matrix, $\operatorname{Null}(A) = \{\mathbf{0}\}$, which has dimension $0$. So $\dim\operatorname{Null}(A) = 0 = \operatorname{nullity}(A)$, which is option B.
**Step:** Options A, D and E are all equal to $n$ for an invertible matrix, not $0$, and option C is a set, not a number.

---

:: id=invertible-matrix-theorem-03 kp=invertible-matrix-theorem d=2 section=invertible-matrix-theorem-sec1
? Let $A$ be an $n \times n$ matrix. Complete the true statement. Choose from:

A. $\operatorname{nullity}(A)$

B. $\dim\operatorname{Null}(A)$

C. $\dim\operatorname{Col}(A)$

D. $0$

E. $\operatorname{Null}(A)$

**Template:** $A \text{ is invertible} \iff \blank{C} = n = \operatorname{rank}(A)$

**Solution:**
**Step:** The rank of a matrix is defined as the dimension of its column space. So the quantity that equals $\operatorname{rank}(A)$ is $\dim\operatorname{Col}(A)$.
**Step:** For an invertible $n \times n$ matrix all $n$ columns are pivot columns, so $\dim\operatorname{Col}(A) = n = \operatorname{rank}(A)$, which is option C.
**Step:** Options A and B are the nullity, which is $0$ for an invertible matrix, not $n$. Option D is the number $0$ and option E is a set.

---

:: id=invertible-matrix-theorem-04 kp=invertible-matrix-theorem d=2 section=invertible-matrix-theorem-sec1
? Let $A$ be an invertible $7 \times 7$ matrix. Find its rank and its nullity.

**Input:** $\operatorname{rank}(A) =$

**Answer:** 7

**Input:** $\operatorname{nullity}(A) =$

**Answer:** 0

**Solution:**
**Step:** By the invertible matrix theorem, an invertible $n \times n$ matrix has $\operatorname{rank}(A) = n$ and $\operatorname{nullity}(A) = 0$. Here $n = 7$.
**Step:** The rank is $7$: every column is a pivot column, so $\operatorname{Col}(A) = \mathbb{R}^7$.
**Step:** The nullity is $0$, because $A\mathbf{x} = \mathbf{0}$ has only the zero solution. Check: $7 + 0 = 7$, the number of columns, as the rank-nullity theorem requires.

---

:: id=invertible-matrix-theorem-05 kp=invertible-matrix-theorem d=2 section=invertible-matrix-theorem-sec2
? Which of the following statements are true, given that $A$ is a $5 \times 5$ matrix and

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} 2x_1 \\ x_1 \\ 0 \\ -x_1 \\ 3x_1 \end{bmatrix} \;\middle|\; x_1 \in \mathbb{R} \right\}?$$

I. $\dim\operatorname{Null}(A) = 0$

II. $A$ is not invertible

III. $\operatorname{rank}(A) = 5$

1. I only
2. II only
3. III only
4. None of the statements are true
5. I and III only

**Correct:** 2

**Solution:**
**Step:** The null space is $x_1(2, 1, 0, -1, 3)$, spanned by one nonzero vector. So $\dim\operatorname{Null}(A) = 1$, and statement I is false.
**Step:** For an invertible $5 \times 5$ matrix the nullity must be $0$. Here it is $1$, so $A$ is not invertible, and statement II is true.
**Step:** By rank-nullity, $\operatorname{rank}(A) = 5 - 1 = 4$, so statement III is false. Only II: option 2.

---

:: id=invertible-matrix-theorem-06 kp=invertible-matrix-theorem d=2 section=invertible-matrix-theorem-sec2
? Which of the following statements are true, given that $A$ is a $4 \times 4$ matrix and $\operatorname{Col}(A) = \mathbb{R}^4$?

I. $A$ is invertible

II. $\operatorname{nullity}(A) = 4$

III. $\operatorname{rank}(A) = 4$

1. I only
2. II only
3. III only
4. II and III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** $\operatorname{Col}(A) = \mathbb{R}^4$ is one statement of the invertible matrix theorem, so $A$ is invertible and every other statement of the theorem holds. Statement I is true.
**Step:** Then $\operatorname{rank}(A) = \dim\operatorname{Col}(A) = 4$, so statement III is true.
**Step:** The nullity is $4 - 4 = 0$, not $4$, so statement II is false. So I and III: option 5.

---

:: id=invertible-matrix-theorem-07 kp=invertible-matrix-theorem d=3 section=invertible-matrix-theorem-sec2
? Which of the following statements are true, given that $A$ is a $6 \times 6$ matrix with $5$ pivot columns?

I. $A$ is not invertible

II. $\det(A) = 0$

III. $\operatorname{Null}(A) = \{\mathbf{0}\}$

1. III only
2. I only
3. II only
4. I and II only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The number of pivot columns is the rank, so $\operatorname{rank}(A) = 5$. An invertible $6 \times 6$ matrix would need rank $6$, so $A$ is not invertible. Statement I is true.
**Step:** Not invertible means $\det(A) = 0$ by the theorem, so statement II is true.
**Step:** By rank-nullity, $\operatorname{nullity}(A) = 6 - 5 = 1$. So $\operatorname{Null}(A)$ holds a nonzero vector, and statement III is false.
**Step:** So I and II are true: option 4.

---

:: id=invertible-matrix-theorem-08 kp=invertible-matrix-theorem d=3 section=invertible-matrix-theorem-sec2
? A $4 \times 4$ matrix $A$ has $\operatorname{Null}(A) = \operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix} \right\}$. Find $\operatorname{rank}(A)$.

**Answer:** 2

**Solution:**
**Step:** The two spanning vectors are independent, because neither is a multiple of the other. So $\operatorname{nullity}(A) = 2$.
**Step:** A matrix with nonzero nullity is not invertible, so the rank is smaller than $n = 4$. We can find it exactly with the rank-nullity theorem.
**Step:** $\operatorname{rank}(A) + 2 = 4$, so $\operatorname{rank}(A) = 2$.
**Step:** Check: $2 < 4$, consistent with $A$ not being invertible, and $\operatorname{Col}(A)$ is a $2$-dimensional subspace of $\mathbb{R}^4$, not all of it.

---

:: id=invertible-matrix-theorem-09 kp=invertible-matrix-theorem d=3 section=invertible-matrix-theorem-sec2
? A $5 \times 5$ matrix $A$ has $\operatorname{Null}(A) = \{\mathbf{0}\}$. Find the number of pivot columns of $A$.

**Answer:** 5

**Solution:**
**Step:** $\operatorname{Null}(A) = \{\mathbf{0}\}$ is a statement of the invertible matrix theorem, so $A$ is invertible. Then all the other statements of the theorem are true as well.
**Step:** One of them says that $A$ has $n$ pivot columns, where $n$ is the size of the matrix.
**Step:** Here $n = 5$, so $A$ has $5$ pivot columns.
**Step:** Check with rank-nullity: the nullity is $0$, so $\operatorname{rank}(A) = 5 - 0 = 5$, and the rank is the number of pivot columns.

---

:: id=invertible-matrix-theorem-10 kp=invertible-matrix-theorem d=2 section=invertible-matrix-theorem-sec3
? Consider the sentence: "If $A$ is an $n \times n$ matrix and $\operatorname{rank}(A) < n$, then $\underline{\qquad}$." Which of the following can fill the blank to make a true statement?

I. $\det(A) = 0$

II. $A$ has an inverse

III. $\operatorname{Null}(A)$ contains a nonzero vector

1. II and III only
2. I only
3. I and III only
4. III only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** $\operatorname{rank}(A) = n$ is a statement of the invertible matrix theorem. Here the rank is less than $n$, so that statement is false, and so are all the others: $A$ is not invertible.
**Step:** Not invertible means $\det(A) = 0$, so statement I is true. It also means $A$ has no inverse, so statement II is false.
**Step:** By rank-nullity, $\operatorname{nullity}(A) = n - \operatorname{rank}(A) > 0$, so $\operatorname{Null}(A)$ contains a nonzero vector and statement III is true. So I and III: option 3.

---

:: id=invertible-matrix-theorem-11 kp=invertible-matrix-theorem d=2 section=invertible-matrix-theorem-sec3
? Consider the sentence: "If $A$ is an $8 \times 8$ matrix and $A$ is invertible, then $\underline{\qquad}$." Which of the following can fill the blank to make a true statement?

I. $\operatorname{rank}(A) = 8$

II. $\operatorname{Null}(A) = \{\mathbf{0}\}$

III. $\det(A) = 0$

1. III only
2. I and II only
3. II only
4. I and III only
5. I only

**Correct:** 2

**Solution:**
**Step:** By the invertible matrix theorem, an invertible $8 \times 8$ matrix has rank $8$, nullity $0$ and a nonzero determinant.
**Step:** Statement I is true because $\operatorname{rank}(A) = 8$. Statement II is true because the null space contains only the zero vector.
**Step:** Statement III is false: $\det(A) \ne 0$ for an invertible matrix. So I and II: option 2.

---

:: id=invertible-matrix-theorem-12 kp=invertible-matrix-theorem d=3 section=invertible-matrix-theorem-sec3
? Consider the sentence: "If $A$ is an $n \times n$ matrix and $\operatorname{Col}(A) \ne \mathbb{R}^n$, then $\underline{\qquad}$." Which of the following can fill the blank to make a true statement?

I. $A$ is not invertible

II. $A\mathbf{x} = \mathbf{0}$ has a nonzero solution

III. $\det(A) \ne 0$

1. III only
2. II only
3. I only
4. II and III only
5. I and II only

**Correct:** 5

**Solution:**
**Step:** $\operatorname{Col}(A) = \mathbb{R}^n$ is a statement of the invertible matrix theorem. It is false here, so every statement of the theorem is false for $A$.
**Step:** So $A$ is not invertible, and statement I is true. Also $\det(A) = 0$, so statement III is false.
**Step:** The nullity is not $0$, so $\operatorname{Null}(A)$ contains a vector other than $\mathbf{0}$, which is a nonzero solution of $A\mathbf{x} = \mathbf{0}$.
**Step:** So statement II is true. Statements I and II are true and III is false: option 5.

---

:: id=invertible-matrix-theorem-13 kp=invertible-matrix-theorem d=3 section=invertible-matrix-theorem-sec3
? **From Algebra Final Exam WS20/21 Q1.** Let $A$ be a square matrix with $\det(A) = 0$. Is the statement "$A\mathbf{x} = \mathbf{0}$ is inconsistent" true or false?

1. True: $\det(A) = 0$ means $A$ has no inverse, so the system has no solution
2. True: $\det(A) = 0$ means every column of $A$ is zero, so $A\mathbf{x} = \mathbf{0}$ cannot hold
3. False: $A\mathbf{x} = \mathbf{0}$ has only $\mathbf{x} = \mathbf{0}$ when $\det(A) = 0$
4. False: $\mathbf{x} = \mathbf{0}$ always solves $A\mathbf{x} = \mathbf{0}$, so the system is consistent
5. True: with $\det(A) = 0$, rank-nullity makes the nullity equal to $0$

**Correct:** 4

**Solution:**
**Step:** A homogeneous system $A\mathbf{x} = \mathbf{0}$ is solved by $\mathbf{x} = \mathbf{0}$ for every matrix $A$, because $A\mathbf{0} = \mathbf{0}$. So it is always consistent. Hence the statement is false.
**Step:** The determinant only tells us how many solutions there are. If $\det(A) = 0$, then $A$ is not invertible, so $\operatorname{nullity}(A) \ge 1$, and the system has more than one solution, not none.
**Step:** Option 1 confuses "no inverse" with "no solution". Option 2 is false, since $\det(A) = 0$ does not make columns zero. Option 3 has the roles reversed: the unique solution $\mathbf{x} = \mathbf{0}$ is the invertible case.
**Step:** Option 5 says the nullity is $0$, but $\det(A) = 0$ gives a positive nullity. Option 4 is the only correct verdict with a correct reason.

---

:: id=invertible-matrix-theorem-14 kp=invertible-matrix-theorem d=3 section=invertible-matrix-theorem-sec3
? **From Algebra Midterm WS23/24.** Let $A$ be a square matrix with $\det(A) = 0$. Is the statement "$A\mathbf{x} = \mathbf{0}$ has infinitely many solutions" true or false?

1. False: $A\mathbf{x} = \mathbf{0}$ has no solution when $\det(A) = 0$
2. False: $A\mathbf{x} = \mathbf{0}$ has exactly one solution, $\mathbf{x} = \mathbf{0}$
3. True: $\det(A) = 0$ makes $A\mathbf{x} = \mathbf{0}$ inconsistent
4. True: $\det(A) = 0$ means the rank equals $n$, which leaves free variables
5. True: $A$ is not invertible, so $\operatorname{nullity}(A) \ge 1$ and there is a free variable

**Correct:** 5

**Solution:**
**Step:** If $\det(A) = 0$, then $A$ is not invertible, and by the invertible matrix theorem $\operatorname{Null}(A) \ne \{\mathbf{0}\}$. So the nullity is at least $1$.
**Step:** A nonzero vector $\mathbf{v}$ in the null space gives infinitely many solutions $\mathbf{x} = t\mathbf{v}$, since $A(t\mathbf{v}) = t A\mathbf{v} = \mathbf{0}$ for every real $t$.
**Step:** So the system has infinitely many solutions, and the statement is true.
**Step:** Options 1 and 3 say there is no solution, but $\mathbf{x} = \mathbf{0}$ always works. Option 2 describes the invertible case. Option 4 has the right verdict but a false reason: the rank is less than $n$, not equal to $n$. Option 5 is the one with the correct reason.

---

:: id=invertible-matrix-theorem-15 kp=invertible-matrix-theorem d=4 section=invertible-matrix-theorem-sec3
? Which of the following statements are true, given that $A$ is a $5 \times 5$ matrix and $A\mathbf{x} = \mathbf{b}$ has two different solutions for some $\mathbf{b}$?

I. $\det(A) = 0$

II. $\operatorname{rank}(A) < 5$

III. $\operatorname{Col}(A) = \mathbb{R}^5$

1. III only
2. I and II only
3. II only
4. I only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Let $\mathbf{x}_1 \ne \mathbf{x}_2$ be two solutions of $A\mathbf{x} = \mathbf{b}$. Then $A(\mathbf{x}_1 - \mathbf{x}_2) = \mathbf{b} - \mathbf{b} = \mathbf{0}$, and $\mathbf{x}_1 - \mathbf{x}_2$ is a nonzero vector.
**Step:** So $\operatorname{Null}(A)$ contains a nonzero vector. That means $\operatorname{nullity}(A) \ge 1$, so $A$ is not invertible.
**Step:** For a non-invertible matrix, $\det(A) = 0$ (statement I true) and $\operatorname{rank}(A) = 5 - \operatorname{nullity}(A) < 5$ (statement II true).
**Step:** Statement III is a statement of the theorem, so it is false for a non-invertible matrix: $\operatorname{Col}(A) \ne \mathbb{R}^5$. So I and II: option 2.

---

:: id=invertible-matrix-theorem-16 kp=invertible-matrix-theorem d=4 section=invertible-matrix-theorem-sec3
? Which of the following statements are true, given that $A$ is a $4 \times 4$ matrix and $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$ in $\mathbb{R}^4$?

I. $\operatorname{rank}(A) = 4$

II. $\operatorname{nullity}(A) = 1$

III. $\operatorname{Null}(A) = \{\mathbf{0}\}$

1. II only
2. I and II only
3. III only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** "A solution for every $\mathbf{b}$" means every $\mathbf{b}$ lies in $\operatorname{Col}(A)$, so $\operatorname{Col}(A) = \mathbb{R}^4$ and $\operatorname{rank}(A) = 4$. Statement I is true.
**Step:** "Exactly one solution" means that two solutions cannot differ by a nonzero vector, so $\operatorname{Null}(A) = \{\mathbf{0}\}$. Statement III is true.
**Step:** The nullity is $\dim\operatorname{Null}(A) = 0$, not $1$, so statement II is false. This also agrees with rank-nullity: $4 + 0 = 4$.
**Step:** So I and III: option 4. This is the invertible case, and both facts come from the same theorem.

---

:: id=invertible-matrix-theorem-17 kp=invertible-matrix-theorem d=4 section=invertible-matrix-theorem-sec2
? Which of the following statements are true, given that $A$ is a $6 \times 6$ matrix with $3$ non-pivot columns?

I. $\operatorname{rank}(A) = 3$

II. $A\mathbf{x} = \mathbf{b}$ has a solution for every $\mathbf{b}$ in $\mathbb{R}^6$

III. $\det(A) = 0$

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The number of non-pivot columns is the nullity, so $\operatorname{nullity}(A) = 3$.
**Step:** By rank-nullity, $\operatorname{rank}(A) = 6 - 3 = 3$, so statement I is true.
**Step:** A non-zero nullity means $A$ is not invertible, so $\det(A) = 0$ by the theorem. Statement III is true.
**Step:** $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$ only when $\operatorname{Col}(A) = \mathbb{R}^6$. That is false here, because $\dim\operatorname{Col}(A) = 3 < 6$. Statement II is false, so only I and III are true: option 2.

---

:: id=invertible-matrix-theorem-18 kp=invertible-matrix-theorem d=4 section=invertible-matrix-theorem-sec3
? Find $k$ such that $A\mathbf{x} = \mathbf{0}$ has a nonzero solution, where

$$A = \begin{bmatrix} 2 & k \\ 3 & 6 \end{bmatrix}.$$

**Answer:** 4

**Solution:**
**Step:** $A\mathbf{x} = \mathbf{0}$ has a nonzero solution exactly when $\operatorname{Null}(A) \ne \{\mathbf{0}\}$. By the invertible matrix theorem, this happens exactly when $A$ is not invertible, that is when $\det(A) = 0$.
**Step:** The determinant of a $2 \times 2$ matrix is $ad - bc$. Here

$$\det(A) = 2 \cdot 6 - k \cdot 3 = 12 - 3k.$$

**Step:** Set it equal to zero: $12 - 3k = 0$, so $k = 4$.
**Step:** Check: for $k = 4$ the rows are $[2\ \ 4]$ and $[3\ \ 6]$. The second row is $1.5$ times the first, so the rows are dependent, the rank is $1$ and there is one free variable.

---

:: id=invertible-matrix-theorem-19 kp=invertible-matrix-theorem d=4 section=invertible-matrix-theorem-sec3
? Find $k$ such that the null space of $A$ contains a nonzero vector, where

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & k \\ 1 & 1 & 1 \end{bmatrix}.$$

**Answer:** 6

**Solution:**
**Step:** $\operatorname{Null}(A)$ contains a nonzero vector exactly when $A$ is not invertible, and by the theorem that is exactly when $\det(A) = 0$.
**Step:** Expand along the first row:

$$\det(A) = 1\,(4 \cdot 1 - k \cdot 1) - 2\,(2 \cdot 1 - k \cdot 1) + 3\,(2 \cdot 1 - 4 \cdot 1).$$

**Step:** Simplify each part: $(4 - k) - 2(2 - k) + 3(-2) = 4 - k - 4 + 2k - 6 = k - 6$.
**Step:** Set $k - 6 = 0$, so $k = 6$.
**Step:** Check: for $k = 6$ the second row is $[2\ \ 4\ \ 6] = 2\,[1\ \ 2\ \ 3]$, a multiple of the first row, so the rank drops to $2$ and the nullity is $1$.

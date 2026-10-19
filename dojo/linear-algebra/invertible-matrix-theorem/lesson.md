---
topic: invertible-matrix-theorem
title: The invertible matrix theorem in terms of rank and nullity
order: 640
kps:
  - key: invertible-matrix-theorem
    title: "Using the invertible matrix theorem to turn invertibility into facts about rank, nullity, pivots, the determinant and the two spaces"
    prerequisites: [rank-nullity/rank-nullity, inverse-intro/inverse-by-verification, determinant-zero/determinant-zero, column-space/column-space]
---

# Lesson: full
:: id=invertible-matrix-theorem-lesson minutes=16 title="The invertible matrix theorem in terms of rank and nullity"

## What invertibility tells us about the two spaces
:: role=tutorial kp=invertible-matrix-theorem

Let $A$ be an $n \times n$ matrix, and suppose $A$ is invertible. Then $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$, because multiplying both sides by $A^{-1}$ gives $\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$. We now read off everything this says, one fact at a time.

- The only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{0}$, so $\operatorname{Null}(A) = \{\mathbf{0}\}$ and $\operatorname{nullity}(A) = 0$.
- The nullity counts the non-pivot columns. With nullity $0$, every column of $A$ is a pivot column, so $\operatorname{rank}(A) = \dim\operatorname{Col}(A) = n$. This is also the rank-nullity theorem: $\operatorname{rank}(A) + 0 = n$.
- $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^n$ with $n$ independent vectors in a basis. A subspace of $\mathbb{R}^n$ of dimension $n$ is all of $\mathbb{R}^n$, so $\operatorname{Col}(A) = \mathbb{R}^n$.

Collecting the results, the **invertible matrix theorem** says that for an $n \times n$ matrix $A$ the following statements are all true together, or all false together:

- $A$ is invertible
- $\det(A) \ne 0$
- $A$ has $n$ pivot columns
- $\operatorname{rank}(A) = \dim\operatorname{Col}(A) = n$, and $\operatorname{Col}(A) = \mathbb{R}^n$
- $\operatorname{nullity}(A) = \dim\operatorname{Null}(A) = 0$, and $\operatorname{Null}(A) = \{\mathbf{0}\}$

"All true together or all false together" has a useful consequence. If **any one** of them is true, all the others are true. If any one is false, all the others are false.

---

## Example: filling in a blank of the theorem
:: role=example kp=invertible-matrix-theorem id=invertible-matrix-theorem-sec1

Let $A$ be an $n \times n$ matrix. Which of the following completes the true statement

$$A \text{ is invertible} \iff \operatorname{Null}(A) = \underline{\qquad}\ ?$$

A. $\mathbb{R}^n$

B. $\{\mathbf{0}\}$

C. $0$

D. $n$

E. $\operatorname{Col}(A)$

**Step 1: what is the blank?** It follows the symbol $\operatorname{Null}(A) =$, and $\operatorname{Null}(A)$ is a set of vectors. So the blank must be a set, not a number. That removes C and D.

**Step 2: use the theorem.** For an invertible matrix the only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{0}$. So the null space is the set that contains only the zero vector, $\{\mathbf{0}\}$.

**Step 3: check the other sets.** $\mathbb{R}^n$ would be the null space of the zero matrix, where everything is sent to $\mathbf{0}$. $\operatorname{Col}(A)$ is a different space, and for an invertible matrix it is $\mathbb{R}^n$.

**Step 4: answer.** B.

---

:: role=check kp=invertible-matrix-theorem id=invertible-matrix-theorem-check-1a
? Let $A$ be an $n \times n$ matrix. Complete the true statement. Choose from:

A. $\operatorname{nullity}(A)$

B. $\operatorname{rank}(A)$

C. $\operatorname{Null}(A)$

D. $0$

E. $\operatorname{Col}(A)$

$$A \text{ is invertible} \iff \dim\operatorname{Col}(A) = n = \underline{\qquad}$$

**Template:** $\dim\operatorname{Col}(A) = n = \blank{B}$

**Solution:**
**Step:** The blank follows $n =$, so it is a number: the dimension of the column space is called the rank. That leaves A, B and D as possible numbers.
**Step:** By the theorem, $\dim\operatorname{Col}(A) = n$ and this number is the rank, so $\dim\operatorname{Col}(A) = n = \operatorname{rank}(A)$: option B. The nullity of an invertible matrix is $0$, not $n$.

---

:: role=check kp=invertible-matrix-theorem id=invertible-matrix-theorem-check-1b
? Let $A$ be an $n \times n$ matrix. Complete the true statement. Choose from:

A. $\{\mathbf{0}\}$

B. $n$

C. $\mathbb{R}^n$

D. $\operatorname{Null}(A)$

E. $\operatorname{rank}(A)$

**Template:** $A \text{ is invertible} \iff \operatorname{Col}(A) = \blank{C}$

**Solution:**
**Step:** $\operatorname{Col}(A)$ is a set of vectors, so the blank is a set. That leaves A, C and D.
**Step:** For an invertible matrix, $\operatorname{rank}(A) = n$, so the column space is a subspace of $\mathbb{R}^n$ with dimension $n$. The only such subspace is $\mathbb{R}^n$ itself: option C. $\{\mathbf{0}\}$ is the null space, not the column space.

---

## Reading the theorem in both directions
:: role=tutorial kp=invertible-matrix-theorem

Problems on this theorem usually give one fact about a square matrix and ask which other facts must follow. Two moves handle almost all of them.

**Move 1: find the nullity or the rank first.** If the problem describes $\operatorname{Null}(A)$, count its free parameters to get the nullity. If it gives pivot columns or a basis of $\operatorname{Col}(A)$, count them to get the rank. Rank-nullity ($\operatorname{rank} + \operatorname{nullity} = n$) converts one into the other.

**Move 2: compare with $n$.** If the nullity is $0$ (rank $= n$), the matrix is invertible and all the statements of the theorem hold, including $\det(A) \ne 0$. If the nullity is at least $1$ (rank $< n$), the matrix is not invertible, and all the statements are false: $\det(A) = 0$, there are fewer than $n$ pivot columns, $\operatorname{Col}(A) \ne \mathbb{R}^n$, and $A\mathbf{x} = \mathbf{0}$ has a nonzero solution.

---

## Example: which statements are true?
:: role=example kp=invertible-matrix-theorem id=invertible-matrix-theorem-sec2

Which of the following statements are true, given that $A$ is a $4 \times 4$ matrix and

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} x_1 \\ 2x_1 \\ 0 \\ -x_1 \end{bmatrix} \;\middle|\; x_1 \in \mathbb{R} \right\}?$$

I. $A$ is not invertible

II. $\operatorname{Col}(A) = \mathbb{R}^4$

III. $\operatorname{rank}(A) = 4$

**Step 1: find the nullity.** The null space is $x_1(1, 2, 0, -1)$, spanned by one nonzero vector, so $\operatorname{nullity}(A) = 1$.

**Step 2: compare with the theorem.** For an invertible $4 \times 4$ matrix the nullity must be $0$. Here it is $1$, so $A$ is not invertible, and every other statement of the theorem is false for $A$.

**Step 3: statement I.** $A$ is not invertible, so statement I is true.

**Step 4: statements II and III.** Since $A$ is not invertible, $\operatorname{Col}(A) \ne \mathbb{R}^4$ and $\operatorname{rank}(A) \ne 4$. Indeed rank-nullity gives $\operatorname{rank}(A) = 4 - 1 = 3$. Statements II and III are false.

**Step 5: answer.** Only statement I is true.

---

:: role=check kp=invertible-matrix-theorem id=invertible-matrix-theorem-check-2a
? Which of the following statements are true, given that $A$ is a $5 \times 5$ matrix and $\operatorname{Col}(A) = \mathbb{R}^5$?

I. $A$ is not invertible

II. $\operatorname{rank}(A) = 5$

III. $\dim\operatorname{Null}(A) = 5$

1. I only
2. II only
3. III only
4. II and III only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** $\operatorname{Col}(A) = \mathbb{R}^5$ is one of the statements of the invertible matrix theorem, so all the others hold: $A$ is invertible, $\operatorname{rank}(A) = 5$ and $\operatorname{Null}(A) = \{\mathbf{0}\}$.
**Step:** So statement I is false. Statement II is true. Statement III is false, because $\dim\operatorname{Null}(A) = 0$, not $5$. Only II: option 2.

---

:: role=check kp=invertible-matrix-theorem id=invertible-matrix-theorem-check-2b
? Which of the following statements are true, given that $A$ is a $3 \times 3$ matrix and

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} x_1 \\ -x_1 \\ x_3 \end{bmatrix} \;\middle|\; x_1, x_3 \in \mathbb{R} \right\}?$$

I. $A$ is invertible

II. $\operatorname{rank}(A) = 1$

III. $\operatorname{Col}(A) = \mathbb{R}^3$

1. None
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The null space is $x_1(1, -1, 0) + x_3(0, 0, 1)$, with two independent vectors, so $\operatorname{nullity}(A) = 2$. That is not $0$, so $A$ is not invertible and statement I is false.
**Step:** Rank-nullity gives $\operatorname{rank}(A) = 3 - 2 = 1$, so statement II is true. Since $A$ is not invertible, $\operatorname{Col}(A) \ne \mathbb{R}^3$, and statement III is false. Only II: option 2.

---

## Example: completing a sentence
:: role=example kp=invertible-matrix-theorem id=invertible-matrix-theorem-sec3

Consider the sentence: "If $A$ is an $n \times n$ matrix and $\operatorname{rank}(A) = n$, then $\underline{\qquad}$." Which of the following can fill the blank to make a true statement?

I. $A\mathbf{x} = \mathbf{0}$ has a nonzero solution

II. $\det(A) \ne 0$

III. $A$ has a pivot in every column

**Step 1: use the given fact.** $\operatorname{rank}(A) = n$ is one of the statements of the theorem, so $A$ is invertible, and all the other statements of the theorem hold.

**Step 2: statement I.** For an invertible matrix, $\operatorname{Null}(A) = \{\mathbf{0}\}$, so $A\mathbf{x} = \mathbf{0}$ has only the zero solution. Statement I is false.

**Step 3: statement II.** An invertible matrix has a nonzero determinant. Statement II is true.

**Step 4: statement III.** The rank is the number of pivot columns, and it equals $n$, which is the number of columns. So every column is a pivot column. Statement III is true.

**Step 5: answer.** II and III can fill the blank.

---

:: role=check kp=invertible-matrix-theorem id=invertible-matrix-theorem-check-3a
? Consider the sentence: "If $A$ is an $n \times n$ matrix and $\det(A) \ne 0$, then $\underline{\qquad}$." Which of the following can fill the blank to make a true statement?

I. $A$ has $n$ pivot columns

II. $\operatorname{Null}(A)$ has a basis with one vector

III. $\operatorname{Col}(A) = \mathbb{R}^n$

1. I only
2. III only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** $\det(A) \ne 0$ means $A$ is invertible, so all the other statements of the theorem hold.
**Step:** Statement I is true: $\operatorname{rank}(A) = n$ means $n$ pivot columns. Statement III is true: $\operatorname{Col}(A) = \mathbb{R}^n$. Statement II is false: $\operatorname{Null}(A) = \{\mathbf{0}\}$ has no basis vector at all, its dimension is $0$. So I and III: option 3.

---

:: role=check kp=invertible-matrix-theorem id=invertible-matrix-theorem-check-3b
? Consider the sentence: "If $A$ is a $6 \times 6$ matrix and $\operatorname{nullity}(A) = 2$, then $\underline{\qquad}$." Which of the following can fill the blank to make a true statement?

I. $\det(A) = 0$

II. $\operatorname{rank}(A) = 4$

III. $A$ has an inverse

1. III only
2. I only
3. II only
4. I and III only
5. I and II only

**Correct:** 5

**Solution:**
**Step:** The nullity is not $0$, so $A$ is not invertible. By the theorem, $\det(A) = 0$ and $A$ has no inverse. So statement I is true and statement III is false.
**Step:** $A$ has $6$ columns, so $\operatorname{rank}(A) = 6 - 2 = 4$ by rank-nullity, and statement II is true. So I and II: option 5.

---

# Lesson: recap
:: id=invertible-matrix-theorem-recap minutes=4 title="Recap: the invertible matrix theorem"

## The theorem in one minute
:: role=tutorial kp=invertible-matrix-theorem

For an $n \times n$ matrix $A$, these statements are all true together or all false together: $A$ is invertible; $\det(A) \ne 0$; $A$ has $n$ pivot columns; $\operatorname{rank}(A) = n$ and $\operatorname{Col}(A) = \mathbb{R}^n$; $\operatorname{nullity}(A) = 0$ and $\operatorname{Null}(A) = \{\mathbf{0}\}$. To use it, find the nullity or the rank first (rank-nullity converts one into the other), compare with $n$, and then say whether every statement is true or every statement is false.

**Fresh example.** A $5 \times 5$ matrix $A$ has $\operatorname{Null}(A) = \operatorname{Span}\{(1, 0, 1, 0, 1)\}$. The nullity is $1 \ne 0$, so $A$ is not invertible, $\det(A) = 0$ and $\operatorname{rank}(A) = 5 - 1 = 4$.

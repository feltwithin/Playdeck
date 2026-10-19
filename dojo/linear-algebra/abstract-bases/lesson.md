---
topic: abstract-bases
title: Bases in abstract vector spaces
order: 695
kps:
  - key: abstract-basis
    title: "Deciding whether a set of polynomials or matrices is a basis, and judging statements about the bases of an abstract vector space"
    prerequisites: [abstract-independence, basis-of-span/basis-of-span]
---

# Lesson: full
:: id=abstract-bases-lesson minutes=26 title="Bases in abstract vector spaces"

## What a basis is, in any vector space
:: role=tutorial kp=abstract-basis

A **basis** of a vector space $V$ is a set $\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}$ of vectors of $V$ that satisfies two conditions:

- $\mathcal{B}$ is **linearly independent**, and
- $\mathcal{B}$ **spans** $V$, which means every vector of $V$ is a linear combination of $\mathbf{b}_1, \dots, \mathbf{b}_n$.

So a basis has no vector to spare (independence) and no vector of $V$ left out (span). To decide whether a set is a basis, we test the two conditions separately. A set that fails either one is not a basis.

Take $V = \mathbb{R}_2[t]$, the polynomials of degree at most $2$, and $\mathcal{B} = \{1, t, t^2\}$.

- *Independent:* $x_1 \cdot 1 + x_2t + x_3t^2$ is the zero polynomial only when $x_1 = x_2 = x_3 = 0$.
- *Spans:* any polynomial $at^2 + bt + c$ of $V$ equals $c \cdot 1 + b \cdot t + a \cdot t^2$.

Both conditions hold, so $\mathcal{B}$ is a basis of $\mathbb{R}_2[t]$. The same two tests work for matrices, functions, or any other kind of vector. For a set of matrices, "spans" means every matrix of the space can be written as a combination, which we usually test with one matrix that cannot be written that way.

---

## Example: sets of polynomials
:: role=example kp=abstract-basis id=abstract-bases-sec1

Consider the vector space $\mathbb{R}_2[t]$ and the set $S = \{1 + t^2,\ t\}$. Which statements are true?

I. $S$ is linearly independent.

II. $t^2$ can be written as a linear combination of the vectors in $S$.

III. $S$ is a basis of $\mathbb{R}_2[t]$.

**Step 1: the plan.** A basis needs independence and span. Statement I is the first condition, statement II tests the second on one polynomial, and statement III is true only if both conditions hold.

**Step 2: statement I.** Suppose $x_1(1 + t^2) + x_2t = 0$. Collecting by powers of $t$ gives $x_1 + x_2t + x_1t^2 = 0$. The constant term gives $x_1 = 0$ and the $t$ term gives $x_2 = 0$. Only the zero solution exists, so $S$ is independent and I is true.

**Step 3: statement II.** Every combination of $S$ has the form $a(1 + t^2) + bt = a + bt + at^2$. Its constant term and $t^2$ coefficient are always **equal**. But $t^2$ has constant term $0$ and $t^2$ coefficient $1$. So $t^2$ is not a combination of $S$, and II is false.

**Step 4: statement III.** The set does not span $\mathbb{R}_2[t]$, because $t^2$ is not in its span. So $S$ is not a basis even though it is independent. III is false.

**Step 5: answer.** Only I is true: "I only".

---

:: role=check kp=abstract-basis id=abstract-bases-check-1a
? Consider the vector space $\mathbb{R}_2[t]$ and the set $S = \{t,\ 1 + t,\ 2 + 2t\}$. Which statements are true?

I. $S$ is linearly independent.

II. $5 + 3t$ can be written as a linear combination of the vectors in $S$.

III. $S$ is a basis of $\mathbb{R}_2[t]$.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Statement I is false: $2 + 2t = 2(1 + t)$, so $2(1 + t) - (2 + 2t) + 0 \cdot t = 0$ is a nonzero relation. Statement II is true: $5 + 3t = (-2)t + 5(1 + t) + 0(2 + 2t)$, and checking gives $-2t + 5 + 5t = 5 + 3t$. Statement III is false, because a basis must be independent, and also because no combination of $S$ has a $t^2$ term. So only II is true (option 2).

---

:: role=check kp=abstract-basis id=abstract-bases-check-1b
? Consider the vector space $\mathbb{R}_2[t]$ and the set $S = \{1,\ 1 + t,\ 1 + t + t^2\}$. Which statements are true?

I. $S$ is linearly independent.

II. $t^2$ can be written as a linear combination of the vectors in $S$.

III. $S$ is a basis of $\mathbb{R}_2[t]$.

1. I and II only
2. I and III only
3. II and III only
4. I, II and III
5. III only

**Correct:** 4

**Solution:**
**Step:** Statement I: $x_1 \cdot 1 + x_2(1 + t) + x_3(1 + t + t^2) = (x_1 + x_2 + x_3) + (x_2 + x_3)t + x_3t^2$. Setting each coefficient to $0$ gives $x_3 = 0$, then $x_2 = 0$, then $x_1 = 0$, so $S$ is independent. Statement II: $t^2 = (1 + t + t^2) - (1 + t)$. Statement III: from II we also get $t = (1 + t) - 1$ and $1 = 1$, so every $a + bt + ct^2$ is a combination of $S$. So $S$ is independent and spans, and I, II and III are all true (option 4).

---

## Example: sets of matrices
:: role=example kp=abstract-basis id=abstract-bases-sec2

Consider the vector space $M_2(\mathbb{R})$ of $2 \times 2$ real matrices and the set $S = \left\{ \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix} \right\}$. Which statements are true?

I. $S$ is linearly independent.

II. $\begin{bmatrix} 2 & 2 \\ 3 & -3 \end{bmatrix}$ can be written as a linear combination of the matrices in $S$.

III. $S$ is a basis of $M_2(\mathbb{R})$.

**Step 1: the plan.** We call the two matrices $P$ and $Q$. For I we solve $x_1P + x_2Q = O$. For II we try to find coefficients. For III we need independence **and** span.

**Step 2: statement I.** The combination is $x_1P + x_2Q = \begin{bmatrix} x_1 & x_1 \\ x_2 & -x_2 \end{bmatrix}$. This is the zero matrix only when $x_1 = 0$ and $x_2 = 0$, so $S$ is independent and I is true.

**Step 3: statement II.** The general combination of $P$ and $Q$ is $\begin{bmatrix} a & a \\ b & -b \end{bmatrix}$. The target $\begin{bmatrix} 2 & 2 \\ 3 & -3 \end{bmatrix}$ has this shape with $a = 2$ and $b = 3$, so it equals $2P + 3Q$. II is true.

**Step 4: statement III.** The space $M_2(\mathbb{R})$ has matrices that do not have the shape $\begin{bmatrix} a & a \\ b & -b \end{bmatrix}$. For example, $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has different entries in its first row. So $S$ does not span $M_2(\mathbb{R})$ and is not a basis. III is false.

**Step 5: answer.** I and II are true, so the answer is "I and II only". One matrix outside the span is enough to show that a set does not span.

---

:: role=check kp=abstract-basis id=abstract-bases-check-2a
? Consider the vector space $M_2(\mathbb{R})$ and the set $S = \left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}$. Which statements are true?

I. $S$ is linearly independent.

II. $\begin{bmatrix} 3 & -2 \\ 0 & 4 \end{bmatrix}$ can be written as a linear combination of the matrices in $S$.

III. $S$ is a basis of $M_2(\mathbb{R})$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The combination of the three matrices is $\begin{bmatrix} a & b \\ 0 & c \end{bmatrix}$. It is the zero matrix only for $a = b = c = 0$, so I is true. The target $\begin{bmatrix} 3 & -2 \\ 0 & 4 \end{bmatrix}$ has this shape with $a = 3$, $b = -2$, $c = 4$, so II is true. Every combination has a $0$ in the bottom-left corner, so $\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$ is not in the span and III is false. The answer is "I and II only" (option 3).

---

:: role=check kp=abstract-basis id=abstract-bases-check-2b
? Consider the vector space $M_2(\mathbb{R})$ and the set $S = \left\{ \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} \right\}$. Which statements are true?

I. $S$ is linearly independent.

II. $\begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix}$ can be written as a linear combination of the matrices in $S$.

III. $S$ is a basis of $M_2(\mathbb{R})$.

1. I only
2. II only
3. I and II only
4. II and III only
5. None of the statements are true

**Correct:** 2

**Solution:**
**Step:** The second matrix is twice the first, so $2 \cdot \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} - \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = O$ is a nonzero relation and I is false. Statement II is true: $\begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix} = 5\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} + 0\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$. Statement III is false: $S$ is dependent, and its span contains only diagonal matrices with equal entries. So only II is true (option 2).

---

## Bases in terms of a maximal independent set, and standard bases
:: role=tutorial kp=abstract-basis

There is a second way to say "basis". A set $\mathcal{B}$ is a basis of $V$ exactly when it is a **maximal independent set**: $\mathcal{B}$ is independent, and adding **any** vector $\mathbf{w}$ of $V$ makes the set $\mathcal{B} \cup \{\mathbf{w}\}$ dependent. This matches the definition above: if $\mathbf{w}$ is a combination of $\mathcal{B}$ (the set spans), then adding $\mathbf{w}$ gives a dependent set.

Two consequences are used all the time when the vectors are not written out:

- If $\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}$ is a basis, any part of it is independent (but may fail to span), and any larger set containing it is dependent.
- Every basis of $V$ has the **same number** of vectors. This number is the **dimension** of $V$.

The standard bases of the common spaces are:

- $\mathbb{R}_n[t]$ (degree at most $n$): $\{1, t, t^2, \dots, t^n\}$, with $n + 1$ vectors.
- $M_2(\mathbb{R})$: the four matrices with a single $1$ and three $0$s, $\left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}$.

---

## Example: statements about a basis
:: role=example kp=abstract-basis id=abstract-bases-sec3

Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ be a basis of a vector space $V$. Which statements are true?

I. $\{\mathbf{b}_1 + \mathbf{b}_2,\ \mathbf{b}_2,\ \mathbf{b}_3\}$ is a basis of $V$.

II. $\{\mathbf{b}_1, \mathbf{b}_2\}$ spans $V$.

III. $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3, 2\mathbf{b}_1 - \mathbf{b}_3\}$ is linearly independent.

**Step 1: what we know.** $\mathcal{B}$ is independent, so $a\mathbf{b}_1 + b\mathbf{b}_2 + c\mathbf{b}_3 = \mathbf{0}$ only for $a = b = c = 0$. It also spans $V$, so every vector of $V$ is a combination of $\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3$.

**Step 2: statement I, independence.** Suppose $x_1(\mathbf{b}_1 + \mathbf{b}_2) + x_2\mathbf{b}_2 + x_3\mathbf{b}_3 = \mathbf{0}$. Regroup: $x_1\mathbf{b}_1 + (x_1 + x_2)\mathbf{b}_2 + x_3\mathbf{b}_3 = \mathbf{0}$. Independence of $\mathcal{B}$ gives $x_1 = 0$, $x_1 + x_2 = 0$ and $x_3 = 0$, so all three are $0$.

**Step 3: statement I, span.** We must write each $\mathbf{b}_i$ using the new set. We have $\mathbf{b}_1 = (\mathbf{b}_1 + \mathbf{b}_2) - \mathbf{b}_2$, while $\mathbf{b}_2$ and $\mathbf{b}_3$ are already in the set. So every combination of $\mathcal{B}$ is a combination of the new set, and the new set spans $V$. I is true.

**Step 4: statement II.** If $\{\mathbf{b}_1, \mathbf{b}_2\}$ spanned $V$, then $\mathbf{b}_3$ would be a combination of $\mathbf{b}_1$ and $\mathbf{b}_2$, and $\mathcal{B}$ would be dependent. That contradicts $\mathcal{B}$ being a basis, so II is false.

**Step 5: statement III.** The fourth vector $2\mathbf{b}_1 - \mathbf{b}_3$ is a combination of the other three, so the relation $2\mathbf{b}_1 - \mathbf{b}_3 - (2\mathbf{b}_1 - \mathbf{b}_3) = \mathbf{0}$ has a nonzero coefficient. The set is dependent, so III is false. The answer is "I only".

---

:: role=check kp=abstract-basis id=abstract-bases-check-3a
? Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ be a basis of a vector space $V$. Which statements are true?

I. $\{2\mathbf{b}_1,\ \mathbf{b}_2,\ \mathbf{b}_3\}$ is a basis of $V$.

II. $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3, \mathbf{b}_1 - \mathbf{b}_2\}$ spans $V$.

III. $\{\mathbf{b}_1, \mathbf{b}_2\}$ is linearly dependent.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Statement I is true. The relation $x_1(2\mathbf{b}_1) + x_2\mathbf{b}_2 + x_3\mathbf{b}_3 = \mathbf{0}$ gives $2x_1 = x_2 = x_3 = 0$, and $\mathbf{b}_1 = \tfrac12(2\mathbf{b}_1)$, so the new set is independent and spans. Statement II is true: it contains the spanning set $\mathcal{B}$, and adding a vector keeps the span the same (it only becomes dependent). Statement III is false: $\{\mathbf{b}_1, \mathbf{b}_2\}$ is part of the independent set $\mathcal{B}$, so it is independent. The answer is "I and II only" (option 3).

---

:: role=check kp=abstract-basis id=abstract-bases-check-3b
? Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ be a basis of a vector space $V$. Which statements are true?

I. $\{\mathbf{b}_1 - \mathbf{b}_2,\ \mathbf{b}_2 - \mathbf{b}_3,\ \mathbf{b}_1 - \mathbf{b}_3\}$ is a basis of $V$.

II. $\{\mathbf{b}_1,\ \mathbf{b}_2 + \mathbf{b}_3,\ \mathbf{b}_3\}$ is a basis of $V$.

III. $\{\mathbf{b}_1 + \mathbf{b}_2 + \mathbf{b}_3\}$ spans $V$.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Statement I is false: $(\mathbf{b}_1 - \mathbf{b}_2) + (\mathbf{b}_2 - \mathbf{b}_3) - (\mathbf{b}_1 - \mathbf{b}_3) = \mathbf{0}$ is a nonzero relation, so the set is dependent. Statement II is true: $x_1\mathbf{b}_1 + x_2(\mathbf{b}_2 + \mathbf{b}_3) + x_3\mathbf{b}_3$ regroups to $x_1\mathbf{b}_1 + x_2\mathbf{b}_2 + (x_2 + x_3)\mathbf{b}_3$, which forces $x_1 = x_2 = x_3 = 0$, and $\mathbf{b}_2 = (\mathbf{b}_2 + \mathbf{b}_3) - \mathbf{b}_3$ is in the span. Statement III is false: one vector spans only its multiples, and $\mathbf{b}_1$ is not a multiple of $\mathbf{b}_1 + \mathbf{b}_2 + \mathbf{b}_3$. So only II is true (option 2).

---

# Lesson: recap
:: id=abstract-bases-recap minutes=4 title="Recap: bases of abstract vector spaces"

## Bases in one minute
:: role=tutorial kp=abstract-basis

A set is a basis of $V$ when it is linearly independent **and** spans $V$. To test it, check the two conditions separately: independence by solving $x_1\mathbf{b}_1 + \cdots + x_n\mathbf{b}_n = \mathbf{0}$, and span by trying to write a general vector (or one suspicious vector) as a combination. A set containing $\mathbf{0}$ is never a basis. A basis is a maximal independent set, and every basis of a space has the same number of vectors, the dimension. The standard bases are $\{1, t, \dots, t^n\}$ for $\mathbb{R}_n[t]$ and the four matrices with a single $1$ for $M_2(\mathbb{R})$.

**Fresh example.** In $\mathbb{R}_1[t]$ the set $\{1 + t, 1 - t\}$ is a basis. It is independent because $x_1(1 + t) + x_2(1 - t) = (x_1 + x_2) + (x_1 - x_2)t = 0$ forces $x_1 = x_2 = 0$. It spans because $a + bt = \tfrac{a + b}{2}(1 + t) + \tfrac{a - b}{2}(1 - t)$.

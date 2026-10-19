---
topic: abstract-subspaces
title: Subspaces of abstract vector spaces
order: 680
kps:
  - key: abstract-subspace
    title: "Deciding whether a subset of a space of polynomials, matrices, functions or sequences is a subspace, and describing the smallest subspace that contains given vectors"
    prerequisites: [subspaces/subspace, abstract-vector-spaces/vector-space-axioms]
---

# Lesson: full
:: id=abstract-subspaces-lesson minutes=26 title="Subspaces of abstract vector spaces"

## The subspace test in any vector space
:: role=tutorial kp=abstract-subspace

A **subspace** of a vector space $V$ is a subset $H$ that is itself a vector space with the operations of $V$. Checking all eight axioms for $H$ would be long. It is not necessary: the identities A1, A2 and A5 to A8 hold for every vector in $V$, so they hold for the vectors of $H$ too. What can break is that $H$ leaves the set when we add or scale. So we use the **subspace criterion**:

*A subset $H$ of $V$ is a subspace exactly when*

- *if $\mathbf{u}, \mathbf{v} \in H$, then $\mathbf{u} + \mathbf{v} \in H$ (closed under addition), and*
- *if $\mathbf{u} \in H$ and $k \in \mathbb{R}$, then $k\mathbf{u} \in H$ (closed under scalar multiplication).*

(Taking $k = 0$ gives $\mathbf{0} \in H$ and $k = -1$ gives negatives, so A3 and A4 come for free.)

This works whatever the vectors are. Take $V = \mathbb{R}_2[t]$, the polynomials of degree at most $2$, and $H = \{a(1 + t) : a \in \mathbb{R}\}$.

- Two elements $a_1(1 + t)$ and $a_2(1 + t)$ add up to $(a_1 + a_2)(1 + t)$, which has the form $a(1 + t)$. So $H$ is closed under addition.
- $k \cdot a_1(1 + t) = (ka_1)(1 + t)$ has the same form, so $H$ is closed under scalar multiplication.

So $H$ is a subspace. A subset that fails is $K = \{p \in \mathbb{R}_1[t] : \text{all coefficients of } p \text{ are} \ge 0\}$. It is closed under addition, but $1 + t \in K$ and $(-1)(1 + t) = -1 - t \notin K$. One counterexample to one of the two conditions is enough to show a set is not a subspace.

The recipe is the same for every kind of vector. To **prove** closure, take general elements of $H$ and show that the sum and the multiple have the defining form. To **disprove** it, give one concrete example.

---

## Example: a subset of polynomials
:: role=example kp=abstract-subspace id=abstract-subspace-sec1

Let $V = \mathbb{R}_3[t]$ and $A = \{at^2 + b : a, b \in \mathbb{R}\}$. Which statements are true?

I. $A$ is closed under polynomial addition.

II. $A$ is closed under scalar multiplication.

III. $A$ is a subspace of $V$.

IV. $A$ is not a subspace of $V$.

**Step 1: the criterion.** $A$ is a subspace exactly when it is closed under addition and under scalar multiplication. So we check statements I and II first, and then III and IV follow.

**Step 2: statement I.** Take $p_1 = a_1t^2 + b_1$ and $p_2 = a_2t^2 + b_2$ in $A$. Then $p_1 + p_2 = (a_1 + a_2)t^2 + (b_1 + b_2)$. The sum of two numbers is a number, so this has the form $at^2 + b$ and is in $A$. Statement I is true.

**Step 3: statement II.** For $k \in \mathbb{R}$, $kp_1 = (ka_1)t^2 + (kb_1)$ has the form $at^2 + b$ too. Statement II is true.

**Step 4: statements III and IV.** Both closure conditions hold, so $A$ is a subspace. III is true and IV is false. The answer is "I, II and III only".

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-1a
? Let $V = \mathbb{R}_2[t]$ and $H = \{p \in V : p(1) = 0\}$. Which statements are true?

I. $H$ is closed under polynomial addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $V$.

IV. $H$ is not a subspace of $V$.

1. I only
2. IV only
3. I, II and III only
4. II and IV only
5. I and IV only

**Correct:** 3

**Solution:**
**Step:** For $p, q \in H$ we have $p(1) = 0$ and $q(1) = 0$. Then $(p + q)(1) = p(1) + q(1) = 0$, so $p + q \in H$ (I is true), and $(kp)(1) = k \cdot p(1) = 0$, so $kp \in H$ (II is true). So $H$ is a subspace: III is true and IV is false. The answer is option 3.

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-1b
? Let $V = \mathbb{R}_2[t]$ and $H = \{at^2 + 1 : a \in \mathbb{R}\}$. Which statements are true?

I. $H$ is closed under polynomial addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $V$.

IV. $H$ is not a subspace of $V$.

1. I only
2. IV only
3. I, II and III only
4. II and IV only
5. I and IV only

**Correct:** 2

**Solution:**
**Step:** Add $p_1 = a_1t^2 + 1$ and $p_2 = a_2t^2 + 1$. The sum is $(a_1 + a_2)t^2 + 2$. The constant term is $2$, not $1$, so the sum is not in $H$ and I is false. Take $k = 0$: $0 \cdot p_1 = 0$ has constant term $0$, so it is not in $H$ and II is false. $H$ is not a subspace (it does not contain the zero polynomial), so III is false and IV is true. The answer is option 2.

---

## Example: a subset of matrices
:: role=example kp=abstract-subspace id=abstract-subspace-sec2

Let $V = M_2(\mathbb{R})$, the $2 \times 2$ real matrices, and let $N$ be the set of matrices in $V$ whose top-left entry is $\ge 0$. Which statements are true?

I. $N$ is closed under matrix addition.

II. $N$ is closed under scalar multiplication.

III. $N$ is a subspace of $V$.

IV. $N$ is not a subspace of $V$.

**Step 1: the criterion.** Again $N$ is a subspace exactly when both closure conditions hold, so we test each one, with a proof if it holds and a counterexample if it does not.

**Step 2: statement I.** If $A$ and $B$ are in $N$, their top-left entries $a_{11}$ and $b_{11}$ are both $\ge 0$. The sum $A + B$ has top-left entry $a_{11} + b_{11} \ge 0$, so $A + B \in N$. Statement I is true.

**Step 3: statement II.** The scalar $k = -1$ is allowed. Take $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \in N$. Then $(-1)A$ has top-left entry $-1 < 0$, so it is not in $N$. Statement II is false.

**Step 4: statements III and IV.** One closure condition fails, so $N$ is not a subspace. III is false and IV is true. The answer is "I and IV only".

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-2a
? Let $V = M_2(\mathbb{R})$ and let $H$ be the set of matrices in $V$ whose two diagonal entries are equal. Which statements are true?

I. $H$ is closed under matrix addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $V$.

IV. $H$ is not a subspace of $V$.

1. I and IV only
2. IV only
3. I, II and III only
4. II and IV only
5. I only

**Correct:** 3

**Solution:**
**Step:** Matrices in $H$ have $a_{11} = a_{22}$. For two of them, $(A + B)$ has diagonal entries $a_{11} + b_{11}$ and $a_{22} + b_{22} = a_{11} + b_{11}$, which are equal, so I is true. For $kA$ the diagonal entries are $ka_{11} = ka_{22}$, so II is true. $H$ is a subspace (III is true, IV false), so the answer is option 3.

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-2b
? Let $V = M_2(\mathbb{R})$ and let $H$ be the set of matrices in $V$ all of whose entries are integers. Which statements are true?

I. $H$ is closed under matrix addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $V$.

IV. $H$ is not a subspace of $V$.

1. I only
2. II and IV only
3. I, II and III only
4. IV only
5. I and IV only

**Correct:** 5

**Solution:**
**Step:** The sum of two integer matrices has integer entries, so I is true. For II, take $k = \tfrac12$ and the matrix with a single entry $1$ in the top-left corner and $0$ elsewhere. The multiple has an entry $\tfrac12$, which is not an integer, so II is false. One closure condition fails, so $H$ is not a subspace: III is false and IV is true. The answer is option 5, "I and IV only".

---

## Example: a subset of functions
:: role=example kp=abstract-subspace id=abstract-subspace-sec3

Let $V = \mathcal{C}[0, 2]$ be the vector space of continuous functions $f : [0, 2] \to \mathbb{R}$, with the usual addition and scalar multiplication of functions. Let $A = \{f \in V : f(1) = 2f(0)\}$. Which statements are true?

I. $A$ is closed under function addition.

II. $A$ is closed under scalar multiplication.

III. $A$ is a subspace of $V$.

IV. $A$ is not a subspace of $V$.

**Step 1: what the operations are.** Functions are added and scaled **pointwise**: $(f + g)(x) = f(x) + g(x)$ and $(kf)(x) = k\,f(x)$. So to test a condition at a point, we evaluate the sum or the multiple at that point.

**Step 2: statement I.** Let $f, g \in A$, so $f(1) = 2f(0)$ and $g(1) = 2g(0)$. Then $(f + g)(1) = f(1) + g(1) = 2f(0) + 2g(0) = 2(f + g)(0)$. So $f + g \in A$ and statement I is true.

**Step 3: statement II.** For $k \in \mathbb{R}$, $(kf)(1) = k\,f(1) = k \cdot 2f(0) = 2(kf)(0)$. So $kf \in A$ and statement II is true.

**Step 4: statements III and IV.** Both conditions hold, so $A$ is a subspace. The answer is "I, II and III only".

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-3a
? Let $V = \mathcal{C}[0, 1]$ and $H = \{f \in V : f(0) = 0\}$. Which statements are true?

I. $H$ is closed under function addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $V$.

IV. $H$ is not a subspace of $V$.

1. I only
2. IV only
3. I and IV only
4. I, II and III only
5. II and IV only

**Correct:** 4

**Solution:**
**Step:** For $f, g \in H$ we have $(f + g)(0) = f(0) + g(0) = 0 + 0 = 0$, so I is true. Also $(kf)(0) = k \cdot 0 = 0$, so II is true. Both conditions hold, so $H$ is a subspace: III is true and IV is false. The answer is option 4.

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-3b
? Let $V = \mathcal{C}[0, 1]$ and $H = \{f \in V : f(1) \ge f(0)\}$. Which statements are true?

I. $H$ is closed under function addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $V$.

IV. $H$ is not a subspace of $V$.

1. I only
2. IV only
3. I and IV only
4. I, II and III only
5. II and IV only

**Correct:** 3

**Solution:**
**Step:** If $f(1) \ge f(0)$ and $g(1) \ge g(0)$, then $(f + g)(1) = f(1) + g(1) \ge f(0) + g(0) = (f + g)(0)$, so I is true. For II, take $k = -1$ and $f(x) = x$, which is in $H$ since $f(1) = 1 \ge 0 = f(0)$. Then $(-f)(1) = -1$ and $(-f)(0) = 0$, so $-1 \ge 0$ fails and $-f \notin H$: II is false. So $H$ is not a subspace, and the answer is option 3.

---

## Sequences, and the smallest subspace
:: role=tutorial kp=abstract-subspace

The criterion works for any vector space. Another one is $\mathbb{R}^\infty$, the set of all infinite real sequences $(a_1, a_2, a_3, \dots)$, with **termwise** addition and scalar multiplication:

$$(a_n) + (b_n) = (a_n + b_n), \qquad k(a_n) = (ka_n).$$

The zero vector is the zero sequence $(0, 0, 0, \dots)$. To test a set of sequences, add two general members and multiply one by $k$, and see whether the result has the defining property.

A second useful idea: given some vectors $\mathbf{v}_1, \dots, \mathbf{v}_m$ in $V$, their **span** is a subspace, because a sum of two combinations is a combination and a multiple of a combination is a combination. Any subspace that contains the $\mathbf{v}_i$ must contain all their combinations, so the span is inside it. So **the smallest subspace containing $\mathbf{v}_1, \dots, \mathbf{v}_m$ is their span**. To describe it, write the general combination $c_1\mathbf{v}_1 + \cdots + c_m\mathbf{v}_m$ and say what shape it has.

---

## Example: a set of sequences
:: role=example kp=abstract-subspace id=abstract-subspace-sec4

Is the set $H$ of **bounded** sequences in $\mathbb{R}^\infty$ a subspace? (A sequence $(a_n)$ is bounded if some number $M$ has $|a_n| \le M$ for all $n$.)

**Step 1: the plan.** We test the two closure conditions, using the general definition of the set: for each sequence there is a bound.

**Step 2: addition.** Let $(a_n)$ have bound $M$ and $(b_n)$ have bound $M'$. For every $n$, the triangle inequality gives $|a_n + b_n| \le |a_n| + |b_n| \le M + M'$. So the sum is bounded by $M + M'$ and is in $H$.

**Step 3: scalar multiplication.** For $k \in \mathbb{R}$, $|ka_n| = |k|\,|a_n| \le |k|M$. So $k(a_n)$ is bounded by $|k|M$ and is in $H$.

**Step 4: conclusion.** The set is closed under both operations. So the bounded sequences form a subspace of $\mathbb{R}^\infty$. (The zero sequence is bounded by $0$, as it should be.)

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-4a
? Let $H$ be the set of sequences in $\mathbb{R}^\infty$ whose first term is $1$. Which statement is correct?

1. $H$ is a subspace, because sums and multiples of sequences with $a_1 = 1$ again have $a_1 = 1$.
2. $H$ is not a subspace, because the zero sequence is not in $H$.
3. $H$ is a subspace, because it contains the sequence $(1, 1, 1, \dots)$.
4. $H$ is not a subspace, because it is not closed under scalar multiplication by positive numbers.
5. $H$ is a subspace, because it is closed under addition.

**Correct:** 2

**Solution:**
**Step:** Every subspace contains $\mathbf{0}$, since $0 \cdot \mathbf{u} = \mathbf{0}$. The zero sequence has first term $0$, not $1$, so $\mathbf{0} \notin H$ and $H$ is not a subspace (option 2). Option 1 is false: the sum of two such sequences has first term $2$. Option 4 is wrong because the real problem is the scalar $0$ (and any $k \ne 1$).

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-4b
? Let $H$ be the set of sequences $(a_n)$ in $\mathbb{R}^\infty$ with $a_{n+2} = a_{n+1} + a_n$ for all $n \ge 1$ (such as $1, 1, 2, 3, 5, \dots$). Which statement is correct?

1. $H$ is not a subspace, because the sum of two such sequences does not satisfy the rule.
2. $H$ is a subspace, because both the sum and a scalar multiple of such sequences satisfy the same rule.
3. $H$ is not a subspace, because the zero sequence is not in $H$.
4. $H$ is not a subspace, because it is not closed under scalar multiplication.
5. $H$ is a subspace, but only because it contains $(1, 1, 2, 3, 5, \dots)$.

**Correct:** 2

**Solution:**
**Step:** Let $(a_n)$ and $(b_n)$ satisfy the rule and let $c_n = a_n + b_n$. Then $c_{n+2} = a_{n+2} + b_{n+2} = (a_{n+1} + a_n) + (b_{n+1} + b_n) = c_{n+1} + c_n$, so the sum is in $H$. For a multiple, $ka_{n+2} = ka_{n+1} + ka_n$, so $k(a_n) \in H$. The zero sequence also satisfies the rule ($0 = 0 + 0$). So $H$ is a subspace (option 2).

---

## Example: the smallest subspace containing given vectors
:: role=example kp=abstract-subspace id=abstract-subspace-sec5

Describe the smallest subspace of $M_2(\mathbb{R})$ that contains $P = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$ and $Q = \begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix}$.

**Step 1: the plan.** The smallest subspace containing some vectors is their span, so we write the general linear combination of $P$ and $Q$ and describe its shape.

**Step 2: the combination.** For numbers $a, b$,

$$aP + bQ = \begin{bmatrix} a & a \\ b & -b \end{bmatrix}.$$

**Step 3: describe it in words.** The matrices have equal entries in the first row, and the entries of the second row are opposite. So the smallest subspace is

$$\left\{ \begin{bmatrix} a & a \\ b & -b \end{bmatrix} : a, b \in \mathbb{R} \right\}.$$

**Step 4: check.** It contains $P$ (take $a = 1$, $b = 0$) and $Q$ ($a = 0$, $b = 1$). It is closed under addition and scalar multiplication, because sums and multiples of such matrices keep the shape. Any subspace containing $P$ and $Q$ contains every $aP + bQ$, so none is smaller.

---

:: role=check kp=abstract-subspace id=abstract-subspace-check-5a
? Which set is the smallest subspace of $M_2(\mathbb{R})$ that contains $I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ and $J = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$?

1. $\left\{ \begin{bmatrix} a & b \\ -b & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
2. $\left\{ \begin{bmatrix} a & b \\ b & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
3. $\left\{ \begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix} : a, b \in \mathbb{R} \right\}$
4. $\left\{ \begin{bmatrix} a & b \\ 0 & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
5. all of $M_2(\mathbb{R})$

**Correct:** 1

**Solution:**
**Step:** The smallest subspace containing $I$ and $J$ is their span. The general combination is $aI + bJ = \begin{bmatrix} a & b \\ -b & a \end{bmatrix}$. The diagonal entries are equal and the off-diagonal entries are opposite, which is option 1. Option 2 would need $J$ to have the same entry $1$ in both off-diagonal places, and $J$ has $1$ and $-1$.

---

# Lesson: recap
:: id=abstract-subspaces-recap minutes=4 title="Recap: subspaces of abstract vector spaces"

## Subspaces in one minute
:: role=tutorial kp=abstract-subspace

A subset $H$ of a vector space $V$ is a subspace exactly when it is closed under addition ($\mathbf{u}, \mathbf{v} \in H \Rightarrow \mathbf{u} + \mathbf{v} \in H$) and under scalar multiplication ($\mathbf{u} \in H, k \in \mathbb{R} \Rightarrow k\mathbf{u} \in H$). To prove closure, take general elements and show the sum and the multiple have the defining form. To disprove it, give one counterexample. Functions and sequences are added and scaled pointwise (termwise). The smallest subspace containing given vectors is their span.

**Fresh example.** In $\mathbb{R}_2[t]$, the set $\{p : p(0) = 1\}$ is not a subspace. The zero polynomial has $p(0) = 0 \ne 1$. Equivalently, $0 \cdot p$ leaves the set for any $p$ in it.

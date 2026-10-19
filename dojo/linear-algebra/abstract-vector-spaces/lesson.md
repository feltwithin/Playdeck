---
topic: abstract-vector-spaces
title: Abstract vector spaces
order: 670
kps:
  - key: vector-space-axioms
    title: "Deciding whether a set with an addition and a scalar multiplication is a vector space, and naming the axiom that fails"
    prerequisites: [subspaces/subspace, matrix-addition/add-subtract-matrices, matrix-scalar-multiplication/scalar-multiply-matrices]
  - key: axiom-proofs
    title: "Proving simple statements about vectors by citing the eight vector space axioms line by line"
    prerequisites: [vector-space-axioms]
---

# Lesson: full
:: id=abstract-vector-spaces-lesson minutes=24 title="Abstract vector spaces"

## What a vector space is
:: role=tutorial kp=vector-space-axioms

So far a "vector" was a column of numbers, and a subspace was a subset of $\mathbb{R}^n$. Many other objects add and scale in the same way: matrices, polynomials, functions. A **vector space** is the general idea behind all of them.

A vector space is a set $V$ with two operations:

- **addition**: two elements $\mathbf{x}, \mathbf{y} \in V$ give an element $\mathbf{x} + \mathbf{y} \in V$ (the set is **closed under addition**);
- **scalar multiplication**: a number $\alpha \in \mathbb{R}$ and $\mathbf{x} \in V$ give an element $\alpha\mathbf{x} \in V$ (the set is **closed under scalar multiplication**).

The operations must obey eight rules, the **axioms**, for all $\mathbf{x}, \mathbf{y}, \mathbf{z} \in V$ and all numbers $\alpha, \beta$:

- **A1** $\mathbf{x} + \mathbf{y} = \mathbf{y} + \mathbf{x}$ (addition is commutative).
- **A2** $(\mathbf{x} + \mathbf{y}) + \mathbf{z} = \mathbf{x} + (\mathbf{y} + \mathbf{z})$ (addition is associative).
- **A3** There is a vector $\mathbf{0}$ with $\mathbf{x} + \mathbf{0} = \mathbf{x}$ (a zero vector).
- **A4** Each $\mathbf{x}$ has a vector $-\mathbf{x}$ with $\mathbf{x} + (-\mathbf{x}) = \mathbf{0}$ (a negative).
- **A5** $1\mathbf{x} = \mathbf{x}$.
- **A6** $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$.
- **A7** $(\alpha + \beta)\mathbf{x} = \alpha\mathbf{x} + \beta\mathbf{x}$.
- **A8** $\alpha(\mathbf{x} + \mathbf{y}) = \alpha\mathbf{x} + \alpha\mathbf{y}$.

The elements of a vector space are called **vectors**, whatever they are. A matrix is a "vector" in the vector space of matrices.

The important examples are $\mathbb{R}^n$, the matrices $M_n(\mathbb{R})$ with entrywise operations, the polynomials $\mathbb{R}[t]$, the polynomials of degree at most $n$, written $\mathbb{R}_n[t]$, and the real functions of one variable. In each, the zero vector is the zero object: the zero matrix, the zero polynomial, the function that is $0$ everywhere.

To show a set is **not** a vector space, find one thing that fails: a sum or multiple that leaves the set, a missing zero or negative, or an axiom that breaks. One failure is enough.

---

## Example: why a set with the usual operations is not a vector space
:: role=example kp=vector-space-axioms id=vector-space-axioms-sec1

Let $V$ be the set of all $2 \times 2$ matrices whose entries are all **integers**, with the usual matrix addition and scalar multiplication. Complete the sentence: "$V$ is not a vector space because ___".

I. the sum of two matrices in $V$ may not be in $V$.

II. a scalar multiple of a matrix in $V$ may not be in $V$.

III. addition of matrices in $V$ is not commutative.

**Step 1: what to check.** A vector space needs closure under both operations and the eight axioms. Because the operations are the usual ones on matrices, the identities A1, A2 and A5 to A8 are inherited: they are true for all real matrices, so they are true for the integer ones. What can fail is closure, or the zero and negative of A3 and A4.

**Step 2: statement I.** Add two integer matrices entry by entry. A sum of integers is an integer, so the sum is in $V$. Statement I is false.

**Step 3: statement II.** Take $\alpha = \tfrac12$ and $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \in V$. The product is $\begin{bmatrix} \tfrac12 & 0 \\ 0 & 0 \end{bmatrix}$, which has a non-integer entry, so it is not in $V$. Scalar multiplication is not closed, and statement II is true.

**Step 4: statement III.** Matrix addition adds entries, and $a + b = b + a$ for numbers, so it is commutative. Statement III is false.

**Step 5: the zero and the negatives.** They are fine: the zero matrix has integer entries, and so does the negative of an integer matrix. The one failure is closure under scalar multiplication, so the answer is II.

---

:: role=check kp=vector-space-axioms id=vector-space-axioms-check-1a
? Let $V$ be the set of all real polynomials of degree exactly $4$, with the usual addition and scalar multiplication of polynomials. Complete the sentence: "$V$ is not a vector space because ___".

1. the sum of two polynomials in $V$ may not be in $V$
2. $V$ does not contain $-p$ for every $p \in V$
3. addition of polynomials is not commutative
4. addition of polynomials is not associative
5. $1 \cdot p \ne p$ for some $p \in V$

**Correct:** 1

**Solution:**
**Step:** The identities for polynomials (A1, A2, A5 to A8) hold because they hold for real-number coefficients, and $-p$ has the same degree as $p$, so options 2 to 5 are false. But $p = t^4$ and $q = -t^4 + 1$ both have degree $4$, while $p + q = 1$ has degree $0$. So $V$ is not closed under addition (option 1).

---

:: role=check kp=vector-space-axioms id=vector-space-axioms-check-1b
? Let $V$ be the set of all $2 \times 2$ matrices whose entries are all greater than or equal to $0$, with the usual operations. Complete the sentence: "$V$ is not a vector space because ___".

1. the sum of two matrices in $V$ may not be in $V$
2. $V$ does not contain the zero matrix
3. $V$ does not contain $-A$ for every $A \in V$
4. addition of matrices is not commutative
5. the distributive laws fail

**Correct:** 3

**Solution:**
**Step:** Sums of entries that are $\ge 0$ are $\ge 0$, so option 1 is false. The zero matrix has entries $0 \ge 0$, so it is in $V$ and option 2 is false. Options 4 and 5 fail because the usual matrix operations satisfy all the identities. But $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ is in $V$ while $-A$ has an entry $-1 < 0$, so $-A \notin V$ (option 3).

---

## Strange operations
:: role=tutorial kp=vector-space-axioms

The "addition" and "multiplication" in a vector space need not be the usual ones. We can define our own on a set, for example on $\mathbb{R}^2$, and then ask whether the eight axioms hold. Now each axiom has to be checked **with the new definitions**.

A useful routine:

1. Find the zero vector. Solve $\mathbf{x} + \mathbf{z} = \mathbf{x}$ for $\mathbf{z}$ using the new addition. If no single $\mathbf{z}$ works for every $\mathbf{x}$, A3 fails.
2. Test A5, $1\mathbf{x} = \mathbf{x}$. It is quick, and the most common casualty of a strange scalar multiplication.
3. Test A6, A7 and A8 by expanding both sides with the new definitions. Plug in a number or two to find a failure.

Do not test A1 and A2 for a new scalar multiplication: they involve only addition.

---

## Example: which axiom fails
:: role=example kp=vector-space-axioms id=vector-space-axioms-sec2

On $\mathbb{R}^2$ use the usual addition, but define scalar multiplication by $k \cdot (x, y) = (kx,\ 0)$. Which axioms fail?

**Step 1: the plan.** Addition is unchanged, so A1 to A4 hold as in $\mathbb{R}^2$. Only A5 to A8 involve the new scalar multiplication, so we test those four.

**Step 2: A5.** We need $1 \cdot \mathbf{x} = \mathbf{x}$. With $\mathbf{x} = (3, 5)$ we get $1 \cdot (3, 5) = (3, 0)$, which is not $(3, 5)$. A5 fails. One bad vector is enough.

**Step 3: A6.** $\alpha(\beta\mathbf{x}) = \alpha(\beta x, 0) = (\alpha\beta x, 0)$, and $(\alpha\beta)\mathbf{x} = (\alpha\beta x, 0)$. These are equal, so A6 holds.

**Step 4: A7 and A8.** $(\alpha + \beta)\mathbf{x} = ((\alpha + \beta)x, 0)$ and $\alpha\mathbf{x} + \beta\mathbf{x} = (\alpha x + \beta x, 0)$, so A7 holds. $\alpha(\mathbf{x} + \mathbf{y}) = (\alpha x_1 + \alpha y_1, 0) = \alpha\mathbf{x} + \alpha\mathbf{y}$, so A8 holds.

**Step 5: conclusion.** Only **A5** fails, so this is not a vector space.

---

:: role=check kp=vector-space-axioms id=vector-space-axioms-check-2a
? On $\mathbb{R}^2$ use the usual addition, but define $k \cdot (x, y) = (x,\ ky)$. Which axiom fails?

1. A5
2. A6
3. A7
4. A8
5. A3

**Correct:** 3

**Solution:**
**Step:** Test the scalar axioms with the new definition. A5: $1 \cdot (x, y) = (x, y)$ holds. A6: $\alpha(\beta\mathbf{x}) = (x, \alpha\beta y) = (\alpha\beta)\mathbf{x}$ holds. A8: $\alpha(\mathbf{x} + \mathbf{y}) = (x_1 + y_1,\ \alpha(x_2 + y_2))$ and $\alpha\mathbf{x} + \alpha\mathbf{y} = (x_1 + y_1,\ \alpha x_2 + \alpha y_2)$ are equal, so it holds. A7: $(\alpha + \beta)\mathbf{x} = (x, (\alpha + \beta)y)$, but $\alpha\mathbf{x} + \beta\mathbf{x} = (2x, (\alpha + \beta)y)$, and the first entries $x$ and $2x$ differ when $x \ne 0$. So A7 fails (option 3). A3 is not involved, because addition is the usual one.

---

:: role=check kp=vector-space-axioms id=vector-space-axioms-check-2b
? On $\mathbb{R}^2$ define the addition $(x_1, x_2) \oplus (y_1, y_2) = (x_1 + y_1,\ x_2 + y_2 + 1)$ and use the usual scalar multiplication. The zero vector for $\oplus$ has the form $(0, c)$. Find $c$.

**Answer:** -1

**Solution:**
**Step:** A zero vector $\mathbf{z}$ must satisfy $\mathbf{x} \oplus \mathbf{z} = \mathbf{x}$ for every $\mathbf{x}$. Put $\mathbf{z} = (0, c)$. Then $(x_1, x_2) \oplus (0, c) = (x_1,\ x_2 + c + 1)$.
**Step:** This equals $(x_1, x_2)$ exactly when $c + 1 = 0$, so $c = -1$. The zero vector of this addition is $(0, -1)$, not $(0, 0)$. This is why we must always solve for the zero vector with the new operation, rather than assume it is the usual one.

---

## Proving statements from the axioms
:: role=tutorial kp=axiom-proofs

The axioms are the only facts we are allowed to use about the vectors, because in a general vector space we do not know what the vectors are. So every step of a proof must be one of these:

- the hypothesis (the "given"),
- an operation applied to both sides of an equation, such as "add $-\mathbf{x}$ to both sides",
- one of the axioms A1 to A8, cited by name,
- a fact about numbers, such as $0 + 0 = 0$, or a result already proved.

A proof is a chain of equal expressions, with a reason beside each link. A few moves appear again and again:

- To cancel something, **add its negative** to both sides, then regroup with A2 and turn $\mathbf{x} + (-\mathbf{x})$ into $\mathbf{0}$ with A4.
- To regroup, use **A2**. To reorder two vectors, use **A1**.
- To finish, replace $\mathbf{x} + \mathbf{0}$ by $\mathbf{x}$ with **A3**.
- To split a sum of scalars, or a sum of vectors, use the distributive laws **A7** and **A8**.

---

## Example: filling in the reasons of a proof
:: role=example kp=axiom-proofs id=axiom-proofs-sec3

Complete the proof of: *if $\mathbf{u} + \mathbf{v} = \mathbf{u} + \mathbf{w}$, then $\mathbf{v} = \mathbf{w}$.*

$$\begin{aligned}
\mathbf{u} + \mathbf{v} &= \mathbf{u} + \mathbf{w} && [\text{given}] \\
(-\mathbf{u}) + (\mathbf{u} + \mathbf{v}) &= (-\mathbf{u}) + (\mathbf{u} + \mathbf{w}) && [\text{add } -\mathbf{u} \text{ to both sides}] \\
((-\mathbf{u}) + \mathbf{u}) + \mathbf{v} &= ((-\mathbf{u}) + \mathbf{u}) + \mathbf{w} && [\text{axiom } \_\_] \\
(\mathbf{u} + (-\mathbf{u})) + \mathbf{v} &= (\mathbf{u} + (-\mathbf{u})) + \mathbf{w} && [\text{axiom A1}] \\
\mathbf{0} + \mathbf{v} &= \mathbf{0} + \mathbf{w} && [\text{axiom } \_\_] \\
\mathbf{v} + \mathbf{0} &= \mathbf{w} + \mathbf{0} && [\text{axiom A1}] \\
\mathbf{v} &= \mathbf{w} && [\text{axiom } \_\_]
\end{aligned}$$

**Step 1: the idea.** To remove $\mathbf{u}$ from both sides, we add $-\mathbf{u}$, then try to make the pair $-\mathbf{u}$ and $\mathbf{u}$ meet so that A4 can turn them into $\mathbf{0}$.

**Step 2: third line.** The left side changed from $(-\mathbf{u}) + (\mathbf{u} + \mathbf{v})$ to $((-\mathbf{u}) + \mathbf{u}) + \mathbf{v}$. Only the brackets moved, which is **A2**, associativity.

**Step 3: fifth line.** The fourth line has $\mathbf{u} + (-\mathbf{u})$, and A4 says exactly that this is $\mathbf{0}$. The reason is **A4**. (The fourth line itself used A1 to put the pair in the order that A4 states.)

**Step 4: last line.** The sixth line has $\mathbf{v} + \mathbf{0}$ and $\mathbf{w} + \mathbf{0}$ (A1 swapped the order so that the zero is on the right), and A3 says $\mathbf{x} + \mathbf{0} = \mathbf{x}$. The reason is **A3**. The blanks are A2, A4, A3.

---

:: role=check kp=axiom-proofs id=axiom-proofs-check-3a
? Fill in the axioms in the proof of $\mathbf{x} + (\mathbf{y} + \mathbf{x}) = (\mathbf{x} + \mathbf{x}) + \mathbf{y}$.

$$\begin{aligned}
\mathbf{x} + (\mathbf{y} + \mathbf{x}) &= \mathbf{x} + (\mathbf{x} + \mathbf{y}) && [\text{axiom A}n_1] \\
&= (\mathbf{x} + \mathbf{x}) + \mathbf{y} && [\text{axiom A}n_2]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 1
**Input:** $n_2 =$
**Answer:** 2

**Solution:**
**Step:** In the first line only the inner sum changed from $\mathbf{y} + \mathbf{x}$ to $\mathbf{x} + \mathbf{y}$, which is a reordering, so A1 (commutativity), $n_1 = 1$. In the second line the brackets moved from $\mathbf{x} + (\mathbf{x} + \mathbf{y})$ to $(\mathbf{x} + \mathbf{x}) + \mathbf{y}$, which is A2 (associativity), $n_2 = 2$.

---

:: role=check kp=axiom-proofs id=axiom-proofs-check-3b
? Fill in the axioms in the proof of $(-\mathbf{x}) + (\mathbf{x} + \mathbf{y}) = \mathbf{y}$.

$$\begin{aligned}
(-\mathbf{x}) + (\mathbf{x} + \mathbf{y}) &= ((-\mathbf{x}) + \mathbf{x}) + \mathbf{y} && [\text{axiom A2}] \\
&= (\mathbf{x} + (-\mathbf{x})) + \mathbf{y} && [\text{axiom A1}] \\
&= \mathbf{0} + \mathbf{y} && [\text{axiom A}n_1] \\
&= \mathbf{y} + \mathbf{0} && [\text{axiom A1}] \\
&= \mathbf{y} && [\text{axiom A}n_2]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 4
**Input:** $n_2 =$
**Answer:** 3

**Solution:**
**Step:** The third line replaced the pair $\mathbf{x} + (-\mathbf{x})$ by $\mathbf{0}$. That is the definition of the negative, A4, so $n_1 = 4$.
**Step:** The last line replaced $\mathbf{y} + \mathbf{0}$ by $\mathbf{y}$. That is the defining property of the zero vector, A3, so $n_2 = 3$.

---

# Lesson: recap
:: id=abstract-vector-spaces-recap minutes=4 title="Recap: abstract vector spaces"

## Vector spaces in one minute
:: role=tutorial kp=vector-space-axioms

A vector space is a set with an addition and a scalar multiplication, closed under both, that satisfies A1 to A8: commutativity, associativity, a zero, negatives, $1\mathbf{x} = \mathbf{x}$, $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$, and the two distributive laws. To show a set is not one, give one failure: a sum or multiple that leaves the set, a missing zero or negative, or an axiom that breaks. With strange operations, find the zero vector by solving $\mathbf{x} + \mathbf{z} = \mathbf{x}$ and test A5 first.

**Fresh example.** The set of real functions $f$ with $f(0) \ge 0$ is not a vector space (usual operations): take $f = 1$, and then $(-1)f$ has $(-1)f(0) = -1 < 0$, so $-f$ is not in the set.

---

## Axiom proofs in one minute
:: role=tutorial kp=axiom-proofs

Each line of a proof is the hypothesis, an operation on both sides, an axiom, or a known fact. To cancel, add the negative to both sides, regroup with A2, use A4 to get $\mathbf{0}$ and A3 to remove it. A1 reorders, A7 and A8 distribute.

**Fresh example.** To show $\mathbf{x} + \mathbf{x} = 2\mathbf{x}$: write $2\mathbf{x} = (1 + 1)\mathbf{x}$, split it with A7 as $1\mathbf{x} + 1\mathbf{x}$, then use A5 to get $\mathbf{x} + \mathbf{x}$.

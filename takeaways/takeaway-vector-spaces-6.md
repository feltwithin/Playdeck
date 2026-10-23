## Welcome

Until now a vector was a column of numbers in $\mathbb{R}^n$. But polynomials, matrices, functions and sequences can also be added and multiplied by numbers, and they follow the same rules. This lesson calls any such set a **vector space**, and shows that every idea of Parts 1–5 (subspace, span, independence, basis, dimension) works there without change. The exam asks "is this a vector space?", "is this a subspace?" and "is this set independent / a basis?" for exactly these new kinds of vectors.

Recap: a **subspace** of $\mathbb{R}^n$ contains $\mathbf{0}$ and is closed under addition and scalar multiplication (Part 3). Vectors are **independent** when the only combination that gives $\mathbf{0}$ has all coefficients $0$ (Part 2). A **basis** is an independent spanning set, and the **dimension** is the number of vectors in a basis (Part 4).

You will learn to:

- state what a **vector space** is, with its eight **axioms**,
- show that a set is **not** a vector space by finding one failure,
- test whether a set of polynomials, matrices, functions or sequences is a **subspace**,
- describe the **smallest subspace** that contains given vectors,
- test polynomials and matrices for **independence**, and find a dependence relation,
- decide whether a set is a **basis**, and find the **dimension** of spaces of polynomials and matrices.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| vector space | không gian vectơ |
| axiom | tiên đề |
| closed under addition | đóng với phép cộng |
| zero vector | vectơ không |
| polynomial (of degree at most $n$) | đa thức (bậc không quá $n$) |
| sequence | dãy số |
| smallest subspace containing … | không gian con nhỏ nhất chứa … |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Vector space.** A set with an addition and a scalar multiplication that stay inside the set and obey eight rules (the axioms). Its elements are called vectors, whatever they are.
2. **Not a vector space.** One failure is enough: a sum or multiple that leaves the set, no zero vector, or one broken axiom.
3. **Subspace.** Inside a known vector space, only two things need checking: closed under addition, closed under scalar multiplication.
4. **Smallest subspace** containing some vectors = their **span**.
5. **Independence.** Same definition as in $\mathbb{R}^n$. The zero vector is now the zero polynomial or the zero matrix: **every coefficient or entry is $0$**.
6. **Basis and dimension.** Same definitions. $\{1, t, \dots, t^n\}$ is a basis of the polynomials of degree at most $n$, so that space has dimension $n + 1$; the $2 \times 2$ matrices have dimension $4$.

So nothing new is computed: you translate polynomials and matrices into lists of coefficients or entries, and use the methods you already know.

---

## What a Vector Space Is

A **vector space** (không gian vectơ) is a set $V$ with two operations:

- **addition:** $\mathbf{x}, \mathbf{y} \in V$ give $\mathbf{x} + \mathbf{y} \in V$ (closed under addition),
- **scalar multiplication:** a number $\alpha$ and $\mathbf{x} \in V$ give $\alpha\mathbf{x} \in V$ (closed under scalar multiplication).

The operations must obey eight **axioms** (tiên đề), for all $\mathbf{x}, \mathbf{y}, \mathbf{z}$ in $V$ and all numbers $\alpha, \beta$:

| | Axiom | Name |
|---|---|---|
| A1 | $\mathbf{x} + \mathbf{y} = \mathbf{y} + \mathbf{x}$ | addition is commutative |
| A2 | $(\mathbf{x} + \mathbf{y}) + \mathbf{z} = \mathbf{x} + (\mathbf{y} + \mathbf{z})$ | addition is associative |
| A3 | there is $\mathbf{0}$ with $\mathbf{x} + \mathbf{0} = \mathbf{x}$ | a zero vector |
| A4 | each $\mathbf{x}$ has $-\mathbf{x}$ with $\mathbf{x} + (-\mathbf{x}) = \mathbf{0}$ | negatives |
| A5 | $1\mathbf{x} = \mathbf{x}$ | |
| A6 | $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$ | |
| A7 | $(\alpha + \beta)\mathbf{x} = \alpha\mathbf{x} + \beta\mathbf{x}$ | distributive law |
| A8 | $\alpha(\mathbf{x} + \mathbf{y}) = \alpha\mathbf{x} + \alpha\mathbf{y}$ | distributive law |

The elements of $V$ are called **vectors**, even when they are matrices or polynomials.

---

## Check: What a Vector Space Is

? In a vector space, which axiom says that $2(3\mathbf{x})$ and $6\mathbf{x}$ are the same vector?

1. A6
2. A7
3. A8
4. A5
5. A2

**Correct:** 1

**Explain:** A6 says $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$: scaling by $\beta$ and then by $\alpha$ is the same as scaling once by the product. With $\alpha = 2$ and $\beta = 3$ this is $2(3\mathbf{x}) = 6\mathbf{x}$. A7 and A8 are the distributive laws, which split a **sum**; A2 is about addition only.

---

## The Main Examples

These sets, with their usual addition and scalar multiplication, are vector spaces:

| Space | Its vectors | Its zero vector |
|---|---|---|
| $\mathbb{R}^n$ | columns of $n$ numbers | $(0, \dots, 0)$ |
| $M_{m \times n}(\mathbb{R})$, $M_2(\mathbb{R})$ | $m \times n$ (or $2 \times 2$) matrices, entry by entry | the zero matrix $O$ |
| $\mathbb{R}_n[t]$ | polynomials of degree **at most** $n$ | the zero polynomial $0$ |
| functions $f : [a, b] \to \mathbb{R}$ | $(f + g)(x) = f(x) + g(x)$, $(kf)(x) = k\,f(x)$ | the function that is $0$ everywhere |
| $\mathbb{R}^\infty$ | infinite sequences $(a_1, a_2, \dots)$, term by term | $(0, 0, 0, \dots)$ |

**How to show a set is not a vector space.** You need only **one** failure:

- a sum or a multiple that **leaves the set** (for example $\tfrac12$ times an integer matrix), or
- no zero vector, or a vector with no negative, or
- one axiom that breaks, shown with concrete numbers.

When the operations are the usual ones, the identities A1, A2, A5–A8 are automatically true (they hold for all numbers). Then only **closure** and the **zero vector / negatives** can fail.

---

## Worked Example: Why It Is Not a Vector Space

? Let $V$ be the set of $2 \times 2$ matrices whose entries are all **integers**, with the usual operations. Why is $V$ not a vector space?

**Step:** The operations are the usual ones, so the identities A1, A2 and A5–A8 hold. Only closure, the zero and the negatives can fail.

**Step:** Addition: a sum of integers is an integer, so the sum of two matrices in $V$ is in $V$. No failure here.

**Step:** Zero and negatives: the zero matrix has integer entries, and so does $-A$ when $A$ does. No failure here.

**Step:** Scalar multiplication: take $\alpha = \tfrac12$ and $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \in V$. Then $\tfrac12 A = \begin{bmatrix} \tfrac12 & 0 \\ 0 & 0 \end{bmatrix}$ has a non-integer entry, so it is not in $V$.

**Answer:** $V$ is not closed under scalar multiplication. The scalars are **all** real numbers, not only integers.

---

## Check: What a Vector Space Is

? Let $V$ be the set of $2 \times 2$ matrices whose entries are all $\ge 0$, with the usual operations. Complete the sentence: "$V$ is not a vector space because ___".

1. the sum of two matrices in $V$ may not be in $V$
2. $V$ does not contain the zero matrix
3. $V$ does not contain $-A$ for every $A \in V$
4. addition of matrices is not commutative
5. the distributive laws fail

**Correct:** 3

**Explain:** Sums of entries $\ge 0$ are $\ge 0$, so option 1 is false. The zero matrix has entries $0 \ge 0$, so option 2 is false. With the usual operations the identities hold, so options 4 and 5 are false. But $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ is in $V$, while $-A$ has the entry $-1 < 0$ and is not.

---

## Strange Operations

Sometimes the question **defines its own** addition or scalar multiplication on a set, for example on $\mathbb{R}^2$. Then every axiom must be checked **with the new definitions**. A routine:

1. **Find the zero vector.** Solve $\mathbf{x} + \mathbf{z} = \mathbf{x}$ for $\mathbf{z}$, using the new addition. It need not be $(0, 0)$. If no single $\mathbf{z}$ works for all $\mathbf{x}$, A3 fails.
2. **Test A5**, $1\mathbf{x} = \mathbf{x}$. It is quick, and it is the most common failure of a strange scalar multiplication.
3. **Test A6, A7, A8** by working out both sides with the new rules. Then put in numbers to show a failure.

If only the scalar multiplication is new, A1–A4 cannot fail: they involve only the addition. If only the addition is new, start with A3 and A4.

---

## Worked Example: Which Axiom Fails

? On $\mathbb{R}^2$ use the usual addition, but define scalar multiplication by $k \cdot (x, y) = (kx,\ 0)$. Which axioms fail?

**Step:** Addition is usual, so A1–A4 hold. Test only A5–A8.

**Step:** A5: $1 \cdot (3, 5) = (3, 0)$, which is not $(3, 5)$. So A5 fails. One vector is enough to show it.

**Step:** A6: $\alpha \cdot (\beta \cdot \mathbf{x}) = \alpha \cdot (\beta x, 0) = (\alpha\beta x, 0)$, and $(\alpha\beta) \cdot \mathbf{x} = (\alpha\beta x, 0)$. Equal, so A6 holds.

**Step:** A7: $(\alpha + \beta) \cdot \mathbf{x} = ((\alpha + \beta)x, 0)$ and $\alpha \cdot \mathbf{x} + \beta \cdot \mathbf{x} = (\alpha x + \beta x, 0)$. Equal. A8 works the same way: both sides are $(\alpha x_1 + \alpha y_1, 0)$.

**Answer:** Only **A5** fails, and that is enough: $\mathbb{R}^2$ with these operations is not a vector space.

---

## Check: Strange Operations

? On $\mathbb{R}^2$ use the usual addition, but define $k \cdot (x, y) = (x,\ ky)$. Which axiom fails?

1. A5
2. A6
3. A3
4. A7
5. A8

**Correct:** 4

**Explain:** A5: $1 \cdot (x, y) = (x, y)$ holds. A6: both sides are $(x, \alpha\beta y)$. A8: both sides are $(x_1 + y_1,\ \alpha x_2 + \alpha y_2)$. A7: $(\alpha + \beta) \cdot (x, y) = (x, (\alpha + \beta)y)$, but $\alpha \cdot (x, y) + \beta \cdot (x, y) = (x, \alpha y) + (x, \beta y) = (2x, (\alpha + \beta)y)$. The first entries $x$ and $2x$ differ when $x \ne 0$. A3 is not involved: the addition is the usual one.

---

## Check: Strange Operations

? On $\mathbb{R}^2$ define the addition $(x_1, x_2) \oplus (y_1, y_2) = (x_1 + y_1,\ x_2 + y_2 + 1)$, with the usual scalar multiplication. The zero vector for $\oplus$ has the form $(0, c)$. Find $c$.

**Answer:** $-1$

**Explain:** The zero vector $\mathbf{z} = (0, c)$ must satisfy $\mathbf{x} \oplus \mathbf{z} = \mathbf{x}$ for every $\mathbf{x}$. Here $(x_1, x_2) \oplus (0, c) = (x_1,\ x_2 + c + 1)$. This equals $(x_1, x_2)$ when $c + 1 = 0$, so $c = -1$. The zero vector of this addition is $(0, -1)$, not $(0, 0)$: always solve for it.

---

## Subspaces of Any Vector Space

A **subspace** of a vector space $V$ is a subset $H$ that is itself a vector space, with the same operations. You do not need to check all eight axioms: the identities already hold for every vector of $V$. You only check the two closure conditions (Part 3):

1. if $\mathbf{u}, \mathbf{v} \in H$, then $\mathbf{u} + \mathbf{v} \in H$,
2. if $\mathbf{u} \in H$ and $k$ is any number, then $k\mathbf{u} \in H$.

(Taking $k = 0$ shows that $\mathbf{0}$ must be in $H$. So a quick first test: **is the zero vector in $H$?** If not, $H$ is not a subspace.)

- To **prove** closure: take general elements of $H$, and show the sum and the multiple have the defining property.
- To **disprove** it: give **one** concrete example.

**Example.** In $\mathbb{R}_2[t]$, $H = \{p : p(1) = 0\}$ is a subspace: if $p(1) = 0$ and $q(1) = 0$, then $(p + q)(1) = 0 + 0 = 0$ and $(kp)(1) = k \cdot 0 = 0$.

---

## Worked Example: A Subspace of Functions

? Let $V$ be the vector space of continuous functions $f : [0, 2] \to \mathbb{R}$. Is $A = \{f \in V : f(1) = 2f(0)\}$ a subspace of $V$?

**Step:** Functions are added and scaled **pointwise**: $(f + g)(x) = f(x) + g(x)$ and $(kf)(x) = k\,f(x)$. So evaluate the sum and the multiple at $0$ and at $1$.

**Step:** Quick test: the zero function has $0(1) = 0 = 2 \cdot 0(0)$. So $\mathbf{0} \in A$, and $A$ may be a subspace.

**Step:** Addition. Let $f, g \in A$, so $f(1) = 2f(0)$ and $g(1) = 2g(0)$. Then $(f + g)(1) = f(1) + g(1) = 2f(0) + 2g(0) = 2\,(f + g)(0)$. So $f + g \in A$.

**Step:** Scalar multiplication. $(kf)(1) = k\,f(1) = k \cdot 2f(0) = 2\,(kf)(0)$. So $kf \in A$.

**Answer:** Both closure conditions hold, so $A$ is a subspace of $V$.

---

## Check: Subspaces of Any Vector Space

? Let $H = \{at^2 + 1 : a \in \mathbb{R}\}$ in $\mathbb{R}_2[t]$. Which statement is correct?

1. $H$ is a subspace, because it is closed under scalar multiplication.
2. $H$ is not a subspace, because the zero polynomial is not in $H$.
3. $H$ is a subspace, because all its polynomials have degree at most $2$.
4. $H$ is not a subspace, because addition of polynomials is not commutative.
5. $H$ is a subspace, because it contains $t^2 + 1$.

**Correct:** 2

**Explain:** Every polynomial in $H$ has constant term $1$, and the zero polynomial has constant term $0$. So $\mathbf{0} \notin H$, and $H$ is not a subspace. Closure fails too: $(t^2 + 1) + (t^2 + 1) = 2t^2 + 2$ has constant term $2$, and $0 \cdot (t^2 + 1) = 0$. So option 1 is false as well.

---

## Check: Subspaces of Any Vector Space

? Let $H$ be the set of $2 \times 2$ matrices whose two diagonal entries are equal, inside $M_2(\mathbb{R})$. Which statement is correct?

1. $H$ is not a subspace, because the sum of two matrices in $H$ may leave $H$.
2. $H$ is not a subspace, because the zero matrix is not in $H$.
3. $H$ is not a subspace, because $-A$ may leave $H$.
4. $H$ is a subspace: sums and multiples of such matrices again have equal diagonal entries.
5. $H$ is a subspace, but only because it contains the identity matrix.

**Correct:** 4

**Explain:** Let $a_{11} = a_{22}$ and $b_{11} = b_{22}$. Then $A + B$ has diagonal entries $a_{11} + b_{11}$ and $a_{22} + b_{22}$, which are equal. And $kA$ has diagonal entries $ka_{11} = ka_{22}$. Both closure conditions hold. Option 5 gives a wrong reason: containing one particular matrix proves nothing.

---

## Sequences, and the Smallest Subspace

**Sequences.** In $\mathbb{R}^\infty$, sequences are added and scaled **term by term**: $(a_n) + (b_n) = (a_n + b_n)$ and $k(a_n) = (ka_n)$. To test a set of sequences, add two general members, multiply one by $k$, and check the defining property.

**The smallest subspace.** Given vectors $\mathbf{v}_1, \dots, \mathbf{v}_m$ in $V$:

- their span is a subspace (a sum of combinations is a combination, and so is a multiple),
- every subspace that contains the $\mathbf{v}_i$ contains all their combinations.

So the **smallest subspace containing $\mathbf{v}_1, \dots, \mathbf{v}_m$ is their span**. To describe it, write the general combination $c_1\mathbf{v}_1 + \cdots + c_m\mathbf{v}_m$ and say what shape it has.

---

## Check: Sequences

? Let $H$ be the set of sequences in $\mathbb{R}^\infty$ whose first term is $1$. Which statement is correct?

1. $H$ is a subspace, because sums and multiples of such sequences again have first term $1$.
2. $H$ is a subspace, because it contains $(1, 1, 1, \dots)$.
3. $H$ is not a subspace, because the zero sequence is not in $H$.
4. $H$ is not a subspace, because it is not closed under multiplication by positive numbers only.
5. $H$ is a subspace, because it is closed under addition.

**Correct:** 3

**Explain:** Every subspace contains the zero vector. The zero sequence has first term $0$, not $1$, so it is not in $H$. Option 1 is false: two such sequences add up to a sequence with first term $2$. Option 5 is false for the same reason.

---

## Worked Example: The Smallest Subspace

? Describe the smallest subspace of $M_2(\mathbb{R})$ that contains $P = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$ and $Q = \begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix}$.

**Step:** The smallest subspace containing $P$ and $Q$ is their span. So write the general combination.

**Step:** For numbers $a, b$: $aP + bQ = \begin{bmatrix} a & a \\ b & -b \end{bmatrix}$.

**Step:** Describe the shape in words: the two entries of the first row are equal, and the two entries of the second row are opposite.

**Step:** Check: $a = 1, b = 0$ gives $P$, and $a = 0, b = 1$ gives $Q$. Sums and multiples keep the shape, so it is a subspace.

**Answer:** $\left\{ \begin{bmatrix} a & a \\ b & -b \end{bmatrix} : a, b \in \mathbb{R} \right\}$.

---

## Check: The Smallest Subspace

? Which set is the smallest subspace of $M_2(\mathbb{R})$ that contains $I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ and $J = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$?

1. $\left\{ \begin{bmatrix} a & b \\ b & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
2. $\left\{ \begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix} : a, b \in \mathbb{R} \right\}$
3. $\left\{ \begin{bmatrix} a & b \\ 0 & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
4. all of $M_2(\mathbb{R})$
5. $\left\{ \begin{bmatrix} a & b \\ -b & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$

**Correct:** 5

**Explain:** The smallest subspace is the span: $aI + bJ = \begin{bmatrix} a & b \\ -b & a \end{bmatrix}$. The diagonal entries are equal and the off-diagonal entries are opposite. Option 1 does not contain $J$, whose off-diagonal entries are $1$ and $-1$. Option 4 contains $I$ and $J$, but it is not the smallest.

---

## Independence of Polynomials and Matrices

The definition is the same as in $\mathbb{R}^n$ (Part 2). Vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ are **dependent** if some numbers $x_1, \dots, x_n$, **not all zero**, give

$$x_1\mathbf{v}_1 + \cdots + x_n\mathbf{v}_n = \mathbf{0}.$$

If only $x_1 = \cdots = x_n = 0$ works, they are **independent**.

The only new thing is the meaning of $\mathbf{0}$:

- A polynomial is the zero polynomial exactly when **every coefficient is $0$**.
- A matrix is the zero matrix exactly when **every entry is $0$**.

So the method is:

1. Write $x_1\mathbf{v}_1 + \cdots + x_n\mathbf{v}_n = \mathbf{0}$.
2. Collect the left side: by powers of $t$ for polynomials, entry by entry for matrices.
3. Set each coefficient (or entry) to $0$. This is a homogeneous linear system in $x_1, \dots, x_n$.
4. Solve. Only the zero solution: independent. A free variable: dependent.

**Example.** $\{1, t, t^2\}$ is independent: $x_1 + x_2t + x_3t^2 = 0$ for all $t$ forces $x_1 = x_2 = x_3 = 0$.

---

## Worked Example: Dependent Polynomials

? The polynomials $p_1 = 1 + 2t$, $p_2 = 3 + t$ and $p_3 = 4 + t$ are dependent. Find $\dfrac{x_2}{x_1}$ for a non-zero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Step:** Substitute and collect by powers of $t$: $x_1(1 + 2t) + x_2(3 + t) + x_3(4 + t) = (x_1 + 3x_2 + 4x_3) + (2x_1 + x_2 + x_3)\,t$.

**Step:** The result must be the zero polynomial, so both coefficients are $0$: $x_1 + 3x_2 + 4x_3 = 0$ and $2x_1 + x_2 + x_3 = 0$.

**Step:** Two equations, three unknowns: there is a free variable. From the second equation, $x_2 = -2x_1 - x_3$.

**Step:** Put this into the first: $x_1 - 6x_1 - 3x_3 + 4x_3 = 0$, so $x_3 = 5x_1$. Then $x_2 = -2x_1 - 5x_1 = -7x_1$.

**Step:** Every solution is a multiple of $(1, -7, 5)$. Check: $(1 + 2t) - 7(3 + t) + 5(4 + t) = (1 - 21 + 20) + (2 - 7 + 5)t = 0$ ✓.

**Answer:** $\dfrac{x_2}{x_1} = -7$.

---

## Check: Independence of Polynomials and Matrices

? The polynomials $p_1 = 1 + t$, $p_2 = 2 - t$ and $p_3 = 1 - t$ are dependent. Find $\dfrac{x_3}{x_1}$ for a non-zero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Answer:** $3$

**Explain:** Collect: $(x_1 + 2x_2 + x_3) + (x_1 - x_2 - x_3)\,t = 0$, so $x_1 + 2x_2 + x_3 = 0$ and $x_1 - x_2 - x_3 = 0$. Adding the two equations gives $2x_1 + x_2 = 0$, so $x_2 = -2x_1$. Then $x_3 = x_1 - x_2 = 3x_1$. Check with $(1, -2, 3)$: $(1 + t) - 2(2 - t) + 3(1 - t) = 0$ ✓.

---

## Check: Independence of Polynomials and Matrices

? The matrices $A = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} -6 & 3 \\ -9 & 0 \end{bmatrix}$ are dependent. Find $\dfrac{x_1}{x_2}$ for a non-zero solution of $x_1A + x_2B = O$.

**Answer:** $\dfrac{3}{2}$

**Explain:** The entries of $x_1A + x_2B$ are $4x_1 - 6x_2$, $-2x_1 + 3x_2$, $6x_1 - 9x_2$ and $0$. Each must be $0$. All three non-trivial equations are multiples of $2x_1 - 3x_2 = 0$, so $x_1 = \tfrac32 x_2$. Check: $3A + 2B = O$ ✓.

---

## Independence From Given Information

Sometimes the vectors are not written out. You only know that $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are independent, and you must decide about new vectors built from them. Useful facts:

- A set containing $\mathbf{0}$ is always dependent.
- Any part of an independent set is independent.
- If one vector is a combination of the others, the set is dependent.

**The method.** Write a general relation among the **new** vectors. Regroup it as a combination of the **original** vectors. Their coefficients must all be $0$. Solve for the new coefficients.

**Example.** Is $\{\mathbf{v}_1,\ \mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_3\}$ independent? Suppose $x_1\mathbf{v}_1 + x_2(\mathbf{v}_1 + \mathbf{v}_2) + x_3\mathbf{v}_3 = \mathbf{0}$. Regroup: $(x_1 + x_2)\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$. So $x_1 + x_2 = 0$, $x_2 = 0$, $x_3 = 0$, which gives $x_1 = 0$ too. Independent.

**A trap.** $\{\mathbf{v}_1 - \mathbf{v}_2,\ \mathbf{v}_2 - \mathbf{v}_3,\ \mathbf{v}_3 - \mathbf{v}_1\}$ is dependent: the three vectors add up to $\mathbf{0}$.

---

## Check: Independence From Given Information

? The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly independent. Which statements are true? I. $\{\mathbf{v}_1,\ \mathbf{v}_1 + \mathbf{v}_2\}$ is independent. II. $\{\mathbf{v}_1 - \mathbf{v}_2,\ \mathbf{v}_2 - \mathbf{v}_3,\ \mathbf{v}_3 - \mathbf{v}_1\}$ is independent. III. $\{3\mathbf{v}_1,\ -\mathbf{v}_2,\ 5\mathbf{v}_3\}$ is independent.

1. I only
2. III only
3. I and II only
4. I, II and III
5. I and III only

**Correct:** 5

**Explain:** I: $x_1\mathbf{v}_1 + x_2(\mathbf{v}_1 + \mathbf{v}_2) = (x_1 + x_2)\mathbf{v}_1 + x_2\mathbf{v}_2 = \mathbf{0}$ gives $x_2 = 0$, then $x_1 = 0$. True. II: the three vectors add up to $\mathbf{0}$, a non-zero relation. False. III: $3x_1\mathbf{v}_1 - x_2\mathbf{v}_2 + 5x_3\mathbf{v}_3 = \mathbf{0}$ forces $3x_1 = -x_2 = 5x_3 = 0$. True.

---

## Basis and Dimension of Any Vector Space

A **basis** of $V$ is a set of vectors of $V$ that is **independent** and **spans** $V$. Every basis of $V$ has the same number of vectors, the **dimension** $\dim V$. The standard bases:

| Space | Standard basis | $\dim$ |
|---|---|---|
| $\mathbb{R}_n[t]$ | $\{1, t, t^2, \dots, t^n\}$ | $n + 1$ |
| $M_2(\mathbb{R})$ | the four matrices with one entry $1$ and three entries $0$ | $4$ |
| $M_{m \times n}(\mathbb{R})$ | the $mn$ matrices with one entry $1$ | $mn$ |

Count carefully: $\mathbb{R}_2[t]$ has dimension $3$, not $2$, because of the constant polynomial $1$.

**Coordinates.** With a standard basis, a vector becomes a list of numbers: $a + bt + ct^2 \leftrightarrow (a, b, c)$, and $\begin{bmatrix} a & b \\ c & d \end{bmatrix} \leftrightarrow (a, b, c, d)$. Then the methods of Part 4 (pivots, free variables) work on these lists.

**To show a set does not span,** find one vector of $V$ that is not a combination. Often the general combination has a fixed shape, and one vector without that shape is enough.

---

## Worked Example: Is It a Basis?

? In $\mathbb{R}_2[t]$, let $S = \{1 + t^2,\ t\}$. Which statements are true? I. $S$ is independent. II. $t^2$ is a combination of the vectors of $S$. III. $S$ is a basis of $\mathbb{R}_2[t]$.

**Step:** Statement I. Suppose $x_1(1 + t^2) + x_2t = 0$. Collect: $x_1 + x_2t + x_1t^2 = 0$. The constant term gives $x_1 = 0$, the $t$ term gives $x_2 = 0$. Only the zero solution, so I is true.

**Step:** Statement II. Every combination is $a(1 + t^2) + bt = a + bt + at^2$. Its constant term and its $t^2$ coefficient are always **equal**.

**Step:** $t^2$ has constant term $0$ and $t^2$ coefficient $1$. These are not equal, so $t^2$ is not a combination. II is false.

**Step:** Statement III. $S$ does not span $\mathbb{R}_2[t]$, because $t^2$ is missing. A quicker count: $\dim \mathbb{R}_2[t] = 3$, and two vectors can never span a $3$-dimensional space. III is false.

**Answer:** Only statement I is true.

---

## Check: Basis and Dimension

? In $\mathbb{R}_2[t]$, let $S = \{1,\ 1 + t,\ 1 + t + t^2\}$. Which statements are true? I. $S$ is independent. II. $t^2$ is a combination of the vectors of $S$. III. $S$ is a basis of $\mathbb{R}_2[t]$.

1. I, II and III
2. I and II only
3. I and III only
4. II and III only
5. III only

**Correct:** 1

**Explain:** I: $x_1 + x_2(1 + t) + x_3(1 + t + t^2) = (x_1 + x_2 + x_3) + (x_2 + x_3)t + x_3t^2 = 0$ gives $x_3 = 0$, then $x_2 = 0$, then $x_1 = 0$. II: $t^2 = (1 + t + t^2) - (1 + t)$. III: three independent vectors in the $3$-dimensional space $\mathbb{R}_2[t]$ also span it, so $S$ is a basis.

---

## Check: Basis and Dimension

? Find the dimension of the subspace $H = \left\{ \begin{bmatrix} a & b \\ c & a \end{bmatrix} : a, b, c \in \mathbb{R} \right\}$ of $M_2(\mathbb{R})$ (the matrices with equal diagonal entries).

**Answer:** $3$

**Explain:** Split the general element by its parameters: $a\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + c\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$. These three matrices span $H$. They are independent: the combination is the zero matrix only for $a = b = c = 0$. So they are a basis, and $\dim H = 3$. One condition ($a_{11} = a_{22}$) cuts $\dim M_2 = 4$ down by one.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets and the WS20/21 final exam. Before you answer, decide which test the question needs:

1. **Vector space with usual operations:** test closure, the zero and the negatives; with **strange** operations, also find the zero vector and test A5–A8.
2. **Subspace:** zero vector in it? Closed under $+$ and under every scalar? One counterexample disproves.
3. **Smallest subspace:** write the general combination.
4. **Independence / basis:** collect coefficients or entries, set them to $0$, solve.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #36(d).** On $\mathbb{R}^2$ use the usual addition, but define $k \cdot (x, y) = (2kx,\ 2ky)$. Which axioms fail?

1. A7 only
2. A8 only
3. A5 and A6
4. A7 and A8
5. None: all eight axioms hold

**Correct:** 3

**Explain:** The new rule is "twice the usual multiple". A5: $1 \cdot (x, y) = (2x, 2y) \ne (x, y)$ unless $(x, y) = \mathbf{0}$. Fails. A6: $\alpha \cdot (\beta \cdot \mathbf{x}) = (4\alpha\beta x, 4\alpha\beta y)$, but $(\alpha\beta) \cdot \mathbf{x} = (2\alpha\beta x, 2\alpha\beta y)$. Fails. A7 and A8 hold, because $2(\alpha + \beta)x = 2\alpha x + 2\beta x$ and $2\alpha(x + y) = 2\alpha x + 2\alpha y$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #38(f).** Let $H$ be the set of **geometric** sequences in $\mathbb{R}^\infty$, that is, sequences $(a, ar, ar^2, ar^3, \dots)$ for some numbers $a$ and $r$. Which statement is correct?

1. $H$ is a subspace: the sum of two geometric sequences is geometric.
2. $H$ is not a subspace, because the zero sequence is not geometric.
3. $H$ is not a subspace, because a multiple of a geometric sequence is not geometric.
4. $H$ is not a subspace, because $(1, 2, 4, 8, \dots) + (1, 3, 9, 27, \dots)$ is not geometric.
5. $H$ is a subspace, because two geometric sequences with the same $r$ add up to a geometric sequence.

**Correct:** 4

**Explain:** A multiple $k(a, ar, \dots) = (ka, kar, \dots)$ is geometric, and the zero sequence is geometric ($a = 0$). So options 2 and 3 are false. But $(1, 2, 4, 8, \dots) + (1, 3, 9, 27, \dots) = (2, 5, 13, 35, \dots)$, with ratios $\tfrac52$ and $\tfrac{13}{5}$, which differ. So $H$ is not closed under addition. Option 5 is a true fact, but closure must hold for **all** pairs.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #42(b).** Which set is the smallest subspace of $M_2(\mathbb{R})$ that contains $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$?

1. $\left\{ \begin{bmatrix} a & b \\ b & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
2. $\left\{ \begin{bmatrix} a & -b \\ b & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
3. $\left\{ \begin{bmatrix} a & -b \\ -b & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
4. $\left\{ \begin{bmatrix} a & -b \\ b & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
5. $\left\{ \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$

**Correct:** 2

**Explain:** The smallest subspace is the span. The general combination is $a\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + b\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} a & -b \\ b & 0 \end{bmatrix}$. Option 4 puts $a$ in the bottom-right corner, but both matrices have $0$ there. Option 5 forces a zero second row, but the second matrix has $1$ in it.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #56(a).** The polynomials $1 + t$, $1 - t$ and $2$ in $\mathbb{R}_1[t]$ are linearly dependent. In a relation $x_1(1 + t) + x_2(1 - t) + x_3 \cdot 2 = 0$, take $x_1 = 1$. Find $x_3$.

**Answer:** $-1$

**Explain:** Collect: $(x_1 + x_2 + 2x_3) + (x_1 - x_2)\,t = 0$. The $t$ coefficient gives $x_2 = x_1 = 1$. The constant term gives $1 + 1 + 2x_3 = 0$, so $x_3 = -1$. The relation is $(1 + t) + (1 - t) - 2 = 0$. Three vectors in the $2$-dimensional space $\mathbb{R}_1[t]$ are always dependent.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS20/21 Q1.** "If a set $S$ spans a finite-dimensional vector space $V$, then $\dim V = |S|$, the number of vectors in $S$." Which option is correct?

1. True, because a spanning set always has exactly $\dim V$ vectors.
2. False: $S = \{1,\ 2,\ t\}$ spans $\mathbb{R}_1[t]$, but $\dim \mathbb{R}_1[t] = 2$ and $|S| = 3$.
3. True, because $\dim V$ is defined as the size of a spanning set.
4. False: no finite set can span a vector space.
5. False: $S = \{1,\ t\}$ spans $\mathbb{R}_1[t]$, but $\dim \mathbb{R}_1[t] = 3$.

**Correct:** 2

**Explain:** The dimension counts a **basis**: a spanning set that is also independent. A spanning set may carry extra vectors. $\{1, 2, t\}$ spans $\mathbb{R}_1[t]$, since $a + bt = a \cdot 1 + 0 \cdot 2 + b \cdot t$, but it is dependent ($2 \cdot 1 - 1 \cdot 2 = 0$). So $|S| = 3$ while $\dim \mathbb{R}_1[t] = 2$. Option 5 is wrong: $\{1, t\}$ is a basis, and $\dim \mathbb{R}_1[t] = 2$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Vector space:** a set closed under $+$ and scalar multiplication, obeying A1–A8 (commutative, associative, zero, negatives, $1\mathbf{x} = \mathbf{x}$, $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$, two distributive laws).
- **Not a vector space:** one failure. Usual operations → only closure, zero or negatives can fail. Strange operations → solve for the zero vector, test A5 first, then A6–A8.
- **Main spaces:** $\mathbb{R}^n$, $M_{m \times n}$, $\mathbb{R}_n[t]$ (degree **at most** $n$), functions (pointwise), sequences $\mathbb{R}^\infty$ (term by term).
- **Subspace:** zero vector in it; closed under $+$ and under **all** scalars (including $0$ and negatives). Prove with general elements, disprove with one example.
- **Smallest subspace containing vectors** = their span: write the general combination.
- **Independence:** set $x_1\mathbf{v}_1 + \cdots = \mathbf{0}$; every coefficient / entry $= 0$; solve. From given information: regroup in the original vectors.
- **Dimension:** $\dim \mathbb{R}_n[t] = n + 1$, $\dim M_2 = 4$, $\dim M_{m \times n} = mn$. A spanning set can be bigger than a basis.

This finishes the series. Next up: the **Vector Spaces exam sets** (three files of cited exam questions with full worked solutions), to practise everything from Parts 1–6 at exam level.

---

## Check: Final

? Let $V = \mathbb{R}_2[t]$. Which statement is correct?

1. $\{1,\ t,\ t^2,\ 1 + t\}$ is a basis of $V$.
2. $\dim V = 2$.
3. $\{p \in V : p(0) = 0\}$ is a subspace of $V$ with basis $\{t,\ t^2\}$.
4. $\{p \in V : p(0) = 1\}$ is a subspace of $V$.
5. $\{1 + t,\ 1 - t,\ 2\}$ is linearly independent.

**Correct:** 3

**Explain:** $p(0)$ is the constant term, so $p(0) = 0$ means $p = bt + ct^2$: a span, hence a subspace, with independent spanning set $\{t, t^2\}$. Option 1 is dependent ($1 + t$ is a combination of $1$ and $t$). Option 2 forgets the constant: $\dim V = 3$. Option 4 does not contain the zero polynomial. Option 5 is dependent: $(1 + t) + (1 - t) - 2 = 0$.

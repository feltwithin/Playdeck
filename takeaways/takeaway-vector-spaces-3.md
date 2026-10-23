## Welcome

Parts 1 and 2 worked with lists of vectors: their span, and whether each vector is needed. This lesson looks at the **sets** those vectors live in. A **subspace** is a set of vectors that is closed under adding and scaling, like a line or a plane through the origin. Every matrix gives two subspaces for free: its **column space** (which right sides $\mathbf{b}$ can $A\mathbf{x}$ reach?) and its **null space** (which $\mathbf{x}$ does $A$ send to $\mathbf{0}$?). The exam asks about all three, and the next lessons (basis, dimension, rank) find the size of exactly these sets.

Recap: in the lesson "Sets" you met **closed under addition** and **closed under scalar multiplication**. In Part 1, $\mathbf{b}$ is in a span when a linear system has a solution. In Part 2, vectors are independent when $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n = \mathbf{0}$ has only the trivial solution.

You will learn to:

- decide whether a line, a plane or a set given by a rule is a **subspace**,
- prove a subspace with general vectors, and disprove one with a single counterexample,
- decide whether $\mathbf{b}$ is in the **column space** $\operatorname{Col}(A)$, and find an unknown entry that puts it there,
- describe $\operatorname{Col}(A)$ by conditions on $b_1, b_2, b_3$,
- decide whether $\mathbf{x}$ is in the **null space** $\operatorname{Null}(A)$,
- write the whole null space with free variables.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| subspace | không gian con |
| closed under addition / scalar multiplication | đóng với phép cộng / phép nhân vô hướng |
| counterexample | phản ví dụ |
| column space $\operatorname{Col}(A)$ | không gian cột |
| null space $\operatorname{Null}(A)$ | không gian nghiệm (hạt nhân) của ma trận |
| homogeneous system $A\mathbf{x} = \mathbf{0}$ | hệ thuần nhất |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Subspace.** A set $H$ of vectors in $\mathbb{R}^n$ is a subspace when sums and multiples of its vectors stay in $H$. Then $\mathbf{0}$ is always in $H$.
2. **Fast test.** If $\mathbf{0}$ is not in $H$, it is not a subspace. A line or plane is a subspace exactly when it passes through the origin.
3. **Two typical subspaces.** Every span is a subspace. Every solution set of linear equations "$= 0$" is a subspace.
4. **Column space.** $\operatorname{Col}(A)$ is the span of the columns of $A$. "$\mathbf{b} \in \operatorname{Col}(A)$" means "$A\mathbf{x} = \mathbf{b}$ has a solution". It lives in $\mathbb{R}^m$ ($m$ = number of **rows**).
5. **Null space.** $\operatorname{Null}(A)$ is the set of solutions of $A\mathbf{x} = \mathbf{0}$. It lives in $\mathbb{R}^n$ ($n$ = number of **columns**).
6. **The link to Part 2.** The columns of $A$ are independent exactly when $\operatorname{Null}(A) = \{\mathbf{0}\}$.

So the column space asks about the **right side** $\mathbf{b}$, and the null space asks about the **unknown** $\mathbf{x}$. Both are answered by row reduction.

---

## Subspaces

A **subspace** (không gian con) of $\mathbb{R}^n$ is a set $H \subseteq \mathbb{R}^n$ with two properties:

- **Closed under addition:** if $\mathbf{u}$ and $\mathbf{v}$ are in $H$, then $\mathbf{u} + \mathbf{v}$ is in $H$.
- **Closed under scalar multiplication:** if $\mathbf{u}$ is in $H$ and $c$ is any real number, then $c\mathbf{u}$ is in $H$.

The second rule allows $c = 0$, and $0 \cdot \mathbf{u} = \mathbf{0}$. So **every subspace contains the zero vector.** This gives a fast first test: if $\mathbf{0} \notin H$, then $H$ is **not** a subspace.

How to answer depends on the verdict:

- To **prove** that $H$ is a subspace, take **general** vectors of $H$ (with letters) and show that the sum and every multiple still fit the description of $H$.
- To **disprove** it, **one** specific failure is enough: $\mathbf{0}$ is missing, or two named vectors of $H$ whose sum is not in $H$, or one vector and a number whose multiple is not in $H$.

Note: $\mathbf{0} \in H$ is necessary but **not enough**. A set can contain $\mathbf{0}$ and still fail a rule.

---

## Lines and Planes

For lines and planes, the whole question is one test: **does it pass through the origin?**

- **A line $y = mx + c$ in $\mathbb{R}^2$.** Put in $x = 0$: you get $y = c$. So the origin is on the line only when $c = 0$. A line through the origin is $\operatorname{Span}\{(1, m)\}$, so it is a subspace.
- **A line in $\mathbb{R}^3$ through two points $P$ and $Q$.** Its points are $P + t(Q - P)$. Ask whether one value of $t$ gives $\mathbf{0}$ in **every** component.
- **A plane $ax + by + cz = d$.** The origin gives $0 = d$. So the plane is a subspace exactly when $d = 0$.

Why a plane with $d = 0$ passes both rules: if $\mathbf{u}$ and $\mathbf{v}$ satisfy $ax + by + cz = 0$, add the two equations. The sum satisfies it too: $0 + 0 = 0$. And $k\mathbf{u}$ gives $k \cdot 0 = 0$.

When $d \neq 0$ and you must show a failure of addition, pick two easy points (set two coordinates to $0$ and solve for the third) and check their sum.

---

## Worked Example: A Line Off the Origin

? Let $L$ be the line $y = 4x + 6$ in $\mathbb{R}^2$. Which statements are true? I. $L$ contains the zero vector. II. $L$ is closed under addition. III. $L$ is closed under scalar multiplication. IV. $L$ is **not** a subspace of $\mathbb{R}^2$.

**Step:** Test the zero vector first. At $x = 0$ the line has $y = 4(0) + 6 = 6$, not $0$. So $(0, 0) \notin L$, and statement I is **false**.

**Step:** Use that for statement III. Closure under scalar multiplication with $c = 0$ would put $\mathbf{0}$ in $L$. It is not there, so III is **false**.

**Step:** For statement II, find two points on $L$. At $x = 0$: $(0, 6)$. At $x = 1$: $(1, 10)$.

**Step:** Add them: $(1, 16)$. On $L$, $x = 1$ needs $y = 10$, not $16$. So the sum is not on $L$, and II is **false**.

**Step:** $L$ fails both rules, so statement IV is **true**.

**Answer:** Only statement IV is true.

---

## Check: Lines and Planes

? Let $L$ be the line $x = 3y$ in $\mathbb{R}^2$. Which statements are true? I. $L$ contains the zero vector. II. $L$ is closed under addition. III. $L$ is closed under scalar multiplication. IV. $L$ is **not** a subspace of $\mathbb{R}^2$.

1. IV only
2. I and III only
3. I, II and III only
4. II only
5. I and IV only

**Correct:** 3

**Explain:** $(0, 0)$ satisfies $0 = 3 \cdot 0$, so I is true. The vectors of $L$ are $(3y, y)$. A sum $(3y + 3y',\ y + y') = (3(y + y'),\ y + y')$ has the same form, and so does a multiple $(3cy, cy)$. So II and III are true, $L$ is a subspace, and IV is false. Option 5 is the trap: containing $\mathbf{0}$ does not make IV true.

---

## Check: Lines and Planes

? Let $\Pi$ be the plane $x + 3y - z = 4$ in $\mathbb{R}^3$. Which statement is correct?

1. $\Pi$ is not a subspace: $(4, 0, 0)$ and $(0, 0, -4)$ are on $\Pi$, but their sum is not.
2. $\Pi$ is a subspace, because it is a plane.
3. $\Pi$ is a subspace, because sums of its points satisfy $x + 3y - z = 8$.
4. $\Pi$ is not a subspace, because $(4, 0, 0)$ is not on $\Pi$.
5. $\Pi$ is a subspace, because $\mathbf{0}$ satisfies $x + 3y - z = 0$.

**Correct:** 1

**Explain:** The origin gives $0 \neq 4$, so $\Pi$ already fails. For a counterexample to addition: $(4, 0, 0)$ gives $4 = 4$ and $(0, 0, -4)$ gives $0 + 0 + 4 = 4$, so both are on $\Pi$. Their sum $(4, 0, -4)$ gives $4 + 4 = 8 \neq 4$. Option 3 describes exactly this failure: the sum lands on a different plane. Option 5 uses the wrong equation; the right side is $4$, not $0$.

---

## Check: Lines and Planes

? Let $L$ be the line in $\mathbb{R}^3$ through $(1, 0, 2)$ and $(2, 1, 0)$. Is $L$ a subspace of $\mathbb{R}^3$?

1. Yes, because every line in $\mathbb{R}^3$ is a span.
2. No, because no value of $t$ puts the origin on $L$.
3. Yes, because $t = -1$ gives the origin.
4. Yes, because the two points are not parallel.
5. No, because $L$ is not closed under scalar multiplication by $c = 1$.

**Correct:** 2

**Explain:** The direction is $(2, 1, 0) - (1, 0, 2) = (1, 1, -2)$, so the points are $(1 + t,\ t,\ 2 - 2t)$. For the origin we need $1 + t = 0$ and $t = 0$ at the same time, which is impossible. So $\mathbf{0} \notin L$, and $L$ is not a subspace. Option 3 checks only the first component: $t = -1$ gives $(0, -1, 4)$. Option 5 is false: multiplying by $1$ never leaves a set.

---

## Sets Given by a Rule or a Formula

Exam sets often look like the ones from the lesson "Sets":

- **Formula form:** $W = \{(2a + b,\ a - b,\ 3a) : a, b \in \mathbb{R}\}$. Split by parameter: $a(2, 1, 3) + b(1, -1, 0)$. So $W$ is a **span**, and a span is always a subspace. The vectors you split off are a **spanning set**.
- **Linear equations equal to $0$:** $\{\mathbf{b} : b_3 - b_2 + 3b_1 = 0\}$ is a subspace, for the same reason as a plane through the origin.
- **Solutions of $A\mathbf{x} = \mathbf{0}$:** if $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0}$ and $A(c\mathbf{u}) = c\,A\mathbf{u} = \mathbf{0}$. So this set is always a subspace.

Look for a counterexample when the rule is **not linear** (like $b_2 b_3 = 0$ or $b_1 \geq 0$) or has a **non-zero right side** (like $b_1 = 1$).

---

## Worked Example: A Set Given by a Formula

? Is $W = \{(2a + b,\ a - b,\ 3a) : a, b \in \mathbb{R}\}$ a subspace of $\mathbb{R}^3$? If so, give a spanning set.

**Step:** Split the formula by parameter: $(2a + b,\ a - b,\ 3a) = a(2, 1, 3) + b(1, -1, 0)$.

**Step:** So $W = \operatorname{Span}\{(2, 1, 3), (1, -1, 0)\}$: every vector of $W$ is a linear combination of these two, and every combination is in $W$.

**Step:** Check addition with general vectors. Parameters $a, b$ and $a', b'$ give two vectors of $W$. Their sum is the formula with parameters $a + a'$ and $b + b'$, so it is in $W$.

**Step:** Check scaling. $c$ times the vector with parameters $a, b$ is the formula with parameters $ca$ and $cb$, so it is in $W$.

**Answer:** $W$ is a subspace of $\mathbb{R}^3$, spanned by $\{(2, 1, 3), (1, -1, 0)\}$.

---

## Check: A Set Given by a Formula

? Let $W = \{(a + 3b,\ 2a,\ a - b) : a, b \in \mathbb{R}\}$. Which statement is correct?

1. $W$ is a subspace, and $\{(1, 2, 1), (1, 0, -1)\}$ spans it.
2. $W$ is not a subspace, because it has no equation.
3. $W$ is not a subspace, because the sum of two vectors of $W$ uses $a + a'$.
4. $W$ is a subspace, and $\{(1, 2, 1), (3, 0, -1)\}$ spans it.
5. $W$ is a subspace only when $a = b$.

**Correct:** 4

**Explain:** Split by parameter: $(a + 3b,\ 2a,\ a - b) = a(1, 2, 1) + b(3, 0, -1)$. So $W$ is a span, hence a subspace, with spanning set $\{(1, 2, 1), (3, 0, -1)\}$. Option 1 takes the wrong coefficient of $b$ in the first entry. Option 3 describes exactly **why** $W$ is closed: the sum is the formula with new parameters. A set in formula form needs no equation.

---

## The Column Space

Every matrix gives a list of vectors for free: its columns. The **column space** of $A$, written $\operatorname{Col}(A)$, is the span of the columns:

$$\operatorname{Col}(A) = \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}.$$

Recall that $A\mathbf{x}$ **is** the combination $x_1\mathbf{a}_1 + \dots + x_n\mathbf{a}_n$. So

$$\mathbf{b} \in \operatorname{Col}(A) \iff A\mathbf{x} = \mathbf{b} \text{ has a solution.}$$

This is exactly the test from Part 1: row-reduce $[A \mid \mathbf{b}]$. A solution gives the coefficients. A row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ means $\mathbf{b} \notin \operatorname{Col}(A)$.

**Size.** If $A$ is $m \times n$, each column has $m$ entries. So $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^m$ ($m$ = number of **rows**). A vector with a different number of entries cannot be in it. No computation is needed to say so.

---

## Worked Example: Is $\mathbf{b}$ in the Column Space?

? Let $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 0 & 3 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 5 \\ -3 \end{pmatrix}$. Decide whether $\mathbf{b} \in \operatorname{Col}(A)$. If so, find $x_1 x_2$, where $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Step:** Check the size. $A$ has $3$ rows and $\mathbf{b}$ has $3$ entries, so the question makes sense.

**Step:** Write the augmented matrix $[A \mid \mathbf{b}]$:

$$\left[\begin{array}{cc|c} 1 & 2 & 1 \\ 2 & 1 & 5 \\ 0 & 3 & -3 \end{array}\right]$$

**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ -3 \mid 3]$. Then $R_3 := R_3 + R_2$ gives $[0\ \ 0 \mid 0]$. No bad row, so the system is consistent.

**Step:** Back-substitute: $-3x_2 = 3$ gives $x_2 = -1$, and $x_1 + 2(-1) = 1$ gives $x_1 = 3$.

**Step:** Check the third entry: $0 \cdot 3 + 3 \cdot (-1) = -3$ ✓. So $\mathbf{b} = 3\mathbf{a}_1 - \mathbf{a}_2$.

**Answer:** $\mathbf{b} \in \operatorname{Col}(A)$, and $x_1 x_2 = -3$.

---

## Check: The Column Space

? Let $A = \begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 3 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 3 \\ 5 \end{pmatrix}$. Is $\mathbf{b} \in \operatorname{Col}(A)$? If so, what is $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$?

1. $1$
2. $3$
3. $\mathbf{b}$ is not in $\operatorname{Col}(A)$
4. $-1$
5. $0$

**Correct:** 3

**Explain:** $A\mathbf{x} = \mathbf{b}$ reads $x_1 = 1$, $2x_1 + x_2 = 3$ and $3x_1 + x_2 = 5$. The first two give $x_1 = 1$ and $x_2 = 1$, which suggests option 1. But the third needs $3 + 1 = 4$, not $5$. The system is inconsistent, so $\mathbf{b} \notin \operatorname{Col}(A)$.

---

## Check: The Column Space

? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 5 \\ 3 \\ k \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 1 & 3 \\ 2 & -1 \\ 3 & 2 \end{bmatrix}$.

**Answer:** $8$

**Explain:** We need $A\mathbf{x} = \mathbf{b}$: $x_1 + 3x_2 = 5$, $2x_1 - x_2 = 3$ and $3x_1 + 2x_2 = k$. The first two have no $k$, so they fix the coefficients. From the second, $x_2 = 2x_1 - 3$. Then $x_1 + 6x_1 - 9 = 5$ gives $x_1 = 2$ and $x_2 = 1$. The third equation gives $k = 3(2) + 2(1) = 8$.

---

## Describing the Column Space by Conditions

Instead of one given $\mathbf{b}$, the exam often asks: **for which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent?** That is a description of the whole column space.

1. Write $[A \mid \mathbf{b}]$ with the letters $b_1, b_2, b_3$ in the last column.
2. Row-reduce. The row operations act on the letters too.
3. Look at each row $[0\ \cdots\ 0 \mid \text{expression in the } b_i]$. Each such expression must be $0$. These equations are the conditions.

How to read the result in $\mathbb{R}^3$:

| Zero rows of $A$ | Conditions | $\operatorname{Col}(A)$ is |
|---|---|---|
| none (3 pivots) | none | all of $\mathbb{R}^3$ |
| one | one equation | a plane through the origin |
| two | two equations | a line through the origin |

Rows with a pivot can always be solved, so they give no condition.

---

## Worked Example: Which $\mathbf{b}$ Are Reachable?

? For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent, where $A = \begin{bmatrix} 1 & 3 \\ 2 & 6 \\ 0 & 1 \end{bmatrix}$?

**Step:** Write the augmented matrix with letters:

$$\left[\begin{array}{cc|c} 1 & 3 & b_1 \\ 2 & 6 & b_2 \\ 0 & 1 & b_3 \end{array}\right]$$

**Step:** $R_2 := R_2 - 2R_1$ turns row 2 into $[0\ \ 0 \mid b_2 - 2b_1]$. The letters are subtracted just like numbers.

**Step:** Rows 1 and 3 have pivots, so they can always be solved: $x_2 = b_3$ and $x_1 = b_1 - 3b_3$. They give no condition.

**Step:** Row 2 says $0 = b_2 - 2b_1$. This is a real condition.

**Answer:** Consistent exactly when $b_2 = 2b_1$. So $\operatorname{Col}(A)$ is the plane $b_2 = 2b_1$, not all of $\mathbb{R}^3$.

---

## Check: Conditions on $\mathbf{b}$

? For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent, where $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix}$?

1. $b_3 = 0$
2. $b_1 = b_2 = b_3$
3. $b_1 + b_2 + b_3 = 0$
4. Every $\mathbf{b}$
5. $b_3 = b_1 + b_2$

**Correct:** 5

**Explain:** The rows are $[1\ \ 0 \mid b_1]$, $[0\ \ 1 \mid b_2]$, $[1\ \ 1 \mid b_3]$. $R_3 := R_3 - R_1 - R_2$ gives $[0\ \ 0 \mid b_3 - b_1 - b_2]$, so we need $b_3 = b_1 + b_2$. A quick check: any combination $x_1(1, 0, 1) + x_2(0, 1, 1)$ has third entry $x_1 + x_2$, the sum of the first two. Option 4 forgets the zero row.

---

## The Null Space

The **null space** of $A$ is the set of all solutions of the homogeneous system $A\mathbf{x} = \mathbf{0}$:

$$\operatorname{Null}(A) = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}.$$

- **Size.** If $A$ is $m \times n$, then $\mathbf{x}$ has $n$ entries (one per **column**). So $\operatorname{Null}(A)$ is a subspace of $\mathbb{R}^n$. Compare: $\operatorname{Col}(A)$ is in $\mathbb{R}^m$.
- **Subspace.** It always contains $\mathbf{0}$, and it is closed: $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0}$ and $A(c\mathbf{u}) = c\,A\mathbf{u} = \mathbf{0}$.
- **Testing one vector.** You do not need to solve anything. Multiply $A\mathbf{x}$. The vector is in $\operatorname{Null}(A)$ only if **every** entry of the result is $0$.

**Example.** $A = \begin{bmatrix} 4 & -2 \\ 2 & -1 \end{bmatrix}$ and $\mathbf{x} = (1, 2)$: $A\mathbf{x} = (4 - 4,\ 2 - 2) = (0, 0)$. So $(1, 2) \in \operatorname{Null}(A)$.

An unknown entry works the same way: multiply, and set every entry of $A\mathbf{x}$ equal to $0$.

---

## Check: The Null Space

? Let $A = \begin{bmatrix} 3 & 1 & -2 \\ 1 & -1 & 2 \end{bmatrix}$, $\mathbf{c}_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 0 \\ 2 \\ 1 \end{pmatrix}$ and $\mathbf{c}_3 = \begin{pmatrix} 2 \\ -4 \\ -1 \end{pmatrix}$. Which of these vectors lie in $\operatorname{Null}(A)$?

1. $\mathbf{c}_1$ only
2. $\mathbf{c}_2$ only
3. $\mathbf{c}_1$ and $\mathbf{c}_3$ only
4. $\mathbf{c}_2$ and $\mathbf{c}_3$ only
5. None

**Correct:** 2

**Explain:** Multiply each one. $A\mathbf{c}_1 = (3 + 1 - 2,\ 1 - 1 + 2) = (2, 2)$. $A\mathbf{c}_2 = (0 + 2 - 2,\ 0 - 2 + 2) = (0, 0)$ ✓. $A\mathbf{c}_3 = (6 - 4 + 2,\ 2 + 4 - 2) = (4, 4)$. Only $\mathbf{c}_2$ gives the zero vector.

---

## Check: The Null Space

? Find $k$ such that $\mathbf{b} = \begin{pmatrix} k \\ 3 \\ 1 \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 0 & 2 & -6 \\ -1 & 1 & -2 \end{bmatrix}$.

**Answer:** $1$

**Explain:** We need $A\mathbf{b} = \mathbf{0}$. Row 1 gives $0 \cdot k + 2(3) - 6(1) = 0$. It has no $k$, and it is already $0$, as it must be. Row 2 gives $-k + 3 - 2 = 1 - k$. Setting $1 - k = 0$ gives $k = 1$.

---

## The Whole Null Space

To list **every** vector of $\operatorname{Null}(A)$, solve $A\mathbf{x} = \mathbf{0}$. The right side is zeros, so you only reduce $A$.

1. Row-reduce $A$ (RREF is easiest to read).
2. Pivot columns give **basic** variables. The other columns give **free** variables. Name each free variable with a letter, such as $s$ or $t$.
3. Solve each basic variable in terms of the free ones.
4. Write the general solution as one vector.

How to read the result:

- **No free variable** (a pivot in every column): only $\mathbf{x} = \mathbf{0}$, so $\operatorname{Null}(A) = \{\mathbf{0}\}$.
- **One free variable:** a line through the origin.
- **Two free variables:** a plane through the origin.

Now the link to Part 2. A pivot in every column is exactly the test for **independent columns**. So the columns of $A$ are independent exactly when $\operatorname{Null}(A) = \{\mathbf{0}\}$.

---

## Worked Example: A Null Space With a Free Variable

? Find $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 5 \\ 1 & 2 & 3 \end{bmatrix}$.

**Step:** Clear the first column. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1]$, and $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 1]$.

**Step:** $R_3 := R_3 - R_2$ makes row 3 all zeros. Then $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ 1]$. This is the RREF.

**Step:** Read the system: $x_1 + x_3 = 0$ and $x_2 + x_3 = 0$. Pivots are in columns $1$ and $2$, so $x_3$ is free.

**Step:** Let $x_3 = t$. Then $x_1 = -t$ and $x_2 = -t$.

**Step:** Check with $t = 1$: $A(-1, -1, 1) = (-1 - 1 + 2,\ -2 - 3 + 5,\ -1 - 2 + 3) = (0, 0, 0)$ ✓.

**Answer:** $\operatorname{Null}(A) = \left\{ \begin{pmatrix} -t \\ -t \\ t \end{pmatrix} : t \in \mathbb{R} \right\}$, a line through the origin.

---

## Check: The Whole Null Space

? Let $A = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 3 \\ 1 & 1 & 1 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, x_2, t)$ with $x_3 = t$ free. Enter the general solution as a column vector in terms of $t$.

**Answer:** $\begin{pmatrix} 2t \\ -3t \\ t \end{pmatrix}$

**Explain:** $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 3]$, and $R_3 := R_3 - R_2$ gives a zero row. The other rows say $x_1 - 2x_3 = 0$ and $x_2 + 3x_3 = 0$. With $x_3 = t$: $x_1 = 2t$ and $x_2 = -3t$. Check the original third row: $2t - 3t + t = 0$ ✓.

---

## Check: The Whole Null Space

? Let $A = \begin{bmatrix} 1 & -2 & 3 \\ -2 & 4 & -6 \\ 3 & -6 & 9 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, s, t)$ with $x_2 = s$ and $x_3 = t$ free. Find $x_1$ in terms of $s$ and $t$.

**Answer:** $2s - 3t$

**Explain:** Rows 2 and 3 are $-2$ and $3$ times row 1, so reduction leaves one equation: $x_1 - 2x_2 + 3x_3 = 0$. With $x_2 = s$ and $x_3 = t$, $x_1 = 2s - 3t$. Two free variables, so $\operatorname{Null}(A)$ is a plane in $\mathbb{R}^3$.

---

## Check: The Whole Null Space

? Let $A = \begin{bmatrix} 1 & 2 \\ 3 & 7 \\ 2 & 5 \end{bmatrix}$. What is $\operatorname{Null}(A)$?

1. $\left\{ \begin{pmatrix} -2s \\ s \end{pmatrix} : s \in \mathbb{R} \right\}$
2. $\{\mathbf{0}\}$
3. $\left\{ \begin{pmatrix} s \\ 2s \end{pmatrix} : s \in \mathbb{R} \right\}$
4. All of $\mathbb{R}^2$
5. All of $\mathbb{R}^3$

**Correct:** 2

**Explain:** $A$ has $2$ columns, so $\operatorname{Null}(A)$ is in $\mathbb{R}^2$ (option 5 has the wrong size). $R_2 := R_2 - 3R_1$ and $R_3 := R_3 - 2R_1$ both give $[0\ \ 1]$, and then row 3 becomes zero. There is a pivot in each of the two columns, so no free variable: $x_2 = 0$ and then $x_1 = 0$. Option 1 comes from reading only the first row, $x_1 + 2x_2 = 0$.

---

## Column Space and Null Space Side by Side

The two spaces are easy to mix up. Keep this table in mind for $A$ of size $m \times n$:

| | Column space $\operatorname{Col}(A)$ | Null space $\operatorname{Null}(A)$ |
|---|---|---|
| Question | which $\mathbf{b}$ can $A\mathbf{x}$ reach? | which $\mathbf{x}$ give $A\mathbf{x} = \mathbf{0}$? |
| Lives in | $\mathbb{R}^m$ (number of rows) | $\mathbb{R}^n$ (number of columns) |
| Test a vector | solve $A\mathbf{x} = \mathbf{b}$ | multiply $A\mathbf{x}$ |
| Describe it | conditions from zero rows of $[A \mid \mathbf{b}]$ | general solution with free variables |
| All of the space when | a pivot in every **row** | $A$ is the zero matrix |
| Only $\mathbf{0}$ when | $A$ is the zero matrix | a pivot in every **column** |

So the **rows** without pivots shrink the column space, and the **columns** without pivots make the null space bigger.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets and exams. They use exactly the skills of this lesson. Before you compute, always ask two things:

1. **Which space?** Column space (a right side $\mathbf{b}$, in $\mathbb{R}^m$) or null space (an unknown $\mathbf{x}$, in $\mathbb{R}^n$)?
2. **Prove or disprove?** Prove with general vectors; disprove with one counterexample.

Take your time and write the matrix on paper.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #4(b) (also "Linear Algebra" #44).** Let $A = \begin{bmatrix} 1 & 4 & 2 \\ 2 & 8 & 4 \\ -1 & -4 & -2 \end{bmatrix}$. For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent?

1. $b_2 = 2b_1$
2. $b_3 = -b_1$
3. $b_2 = 2b_1$ and $b_3 = -b_1$
4. $b_1 + b_2 + b_3 = 0$
5. Every $\mathbf{b}$

**Correct:** 3

**Explain:** Rows 2 and 3 of $A$ are $2$ and $-1$ times row 1. So $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0 \mid b_2 - 2b_1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 0\ \ 0 \mid b_3 + b_1]$. Two zero rows give two conditions: $b_2 = 2b_1$ and $b_3 = -b_1$. Options 1 and 2 each keep only one. All columns are multiples of $(1, 2, -1)$, so $\operatorname{Col}(A)$ is a line, and a line in $\mathbb{R}^3$ needs two conditions.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #46(a).** Let $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \\ 2 & 5 \\ 3 & 9 \end{bmatrix}$. For which $\mathbf{b} = (b_1, b_2, b_3, b_4)$ is $A\mathbf{x} = \mathbf{b}$ consistent?

1. $b_2 = 2b_1$ and $b_4 = 3b_3 - 3b_1$
2. $b_2 = 2b_1$ only
3. $b_2 = 2b_1$ and $b_4 = 3b_3 - b_1$
4. $b_4 = 3b_3 - 3b_1$ only
5. Every $\mathbf{b}$

**Correct:** 1

**Explain:** Clear column 1: rows 2, 3, 4 become $[0\ \ 0 \mid b_2 - 2b_1]$, $[0\ \ 1 \mid b_3 - 2b_1]$ and $[0\ \ 3 \mid b_4 - 3b_1]$. Use row 3 as the pivot row: $R_4 := R_4 - 3R_3$ gives $[0\ \ 0 \mid b_4 - 3b_1 - 3b_3 + 6b_1] = [0\ \ 0 \mid b_4 + 3b_1 - 3b_3]$. Two zero rows: $b_2 = 2b_1$ and $b_4 = 3b_3 - 3b_1$. Option 3 slips on the coefficient of $b_1$.

---

## Check: Exam Warm-up

? **Adapted from Algebra Exercise Sheet "Vector Spaces" #3 (also "Linear Algebra" #41).** Let $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 0 & 2 \end{bmatrix}$. Which description of the solution set of $A\mathbf{x} = \mathbf{0}$ is correct?

1. A plane through the origin in $\mathbb{R}^3$
2. A line through the origin in $\mathbb{R}^2$
3. The column space of $A$
4. A line through the origin in $\mathbb{R}^3$, spanned by $(-2, 1, 1)$
5. Only the zero vector

**Correct:** 4

**Explain:** The solution set is $\operatorname{Null}(A)$, a subspace of $\mathbb{R}^3$ because $A$ has $3$ columns. Solve: $x_1 + 2x_3 = 0$ gives $x_1 = -2x_3$, and $x_1 + x_2 + x_3 = 0$ gives $x_2 = x_3$. With $x_3 = t$: $t(-2, 1, 1)$, one free variable, so a line. Option 1 would need two free variables. Option 3 is wrong because $\operatorname{Col}(A)$ lives in $\mathbb{R}^2$.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS20/21 Q3(b).** Let $W$ be the set of solutions $(x, y, z, t)$ of the system $x + 2y - z + 2t = 0$, $2x + 4y + z - 2t = 0$, $3x + 6y + 2z - 6t = 0$. Which argument shows that $W$ is a subspace of $\mathbb{R}^4$?

1. $A\mathbf{x} = \mathbf{0}$ has the solution $\mathbf{x} = \mathbf{0}$, so $W$ is a subspace.
2. If $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u}\mathbf{v}) = \mathbf{0}$.
3. The system has three equations and four unknowns, so $W$ has dimension one.
4. The coefficient matrix is not square, so $W$ cannot be a subspace.
5. Write the system as $A\mathbf{x} = \mathbf{0}$. Then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0}$ and $A(c\mathbf{u}) = cA\mathbf{u} = \mathbf{0}$ for $\mathbf{u}, \mathbf{v} \in W$.

**Correct:** 5

**Explain:** $W = \operatorname{Null}(A)$ for the $3 \times 4$ coefficient matrix $A$. The proof takes **general** solutions $\mathbf{u}, \mathbf{v}$ and shows that the sum and every multiple are solutions too. Option 1 checks only the zero vector, which is not enough. Option 2 multiplies two vectors, which is not an operation here. Option 3 talks about size, not closure, and option 4 is false: any size of matrix works.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #70 (null space part).** Let $A = \begin{bmatrix} 2 & 4 & -2 & 1 \\ -2 & -5 & 7 & 3 \\ 3 & 7 & -8 & 6 \end{bmatrix}$ and $\mathbf{u} = (3, -2, -1, 0)$. Is $\mathbf{u}$ in $\operatorname{Null}(A)$?

1. Yes, because the first entry of $A\mathbf{u}$ is $0$.
2. No, because $A\mathbf{u} = (0, -3, 3) \neq \mathbf{0}$.
3. No, because $\mathbf{u}$ has the wrong number of entries.
4. Yes, because $\mathbf{u}$ has $4$ entries, matching the $4$ columns of $A$.
5. No, because $\mathbf{u}$ is not a column of $A$.

**Correct:** 2

**Explain:** $A$ has $4$ columns, so $\mathbf{u} \in \mathbb{R}^4$ is the right size. Multiply row by row: $6 - 8 + 2 + 0 = 0$, then $-6 + 10 - 7 + 0 = -3$, then $9 - 14 + 8 + 0 = 3$. So $A\mathbf{u} = (0, -3, 3)$. Every entry must be $0$, so $\mathbf{u} \notin \operatorname{Null}(A)$. Option 1 stops after the first row. Option 4 is true about the size, but the right size does not make a vector a solution.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Subspace:** closed under addition and scalar multiplication; always contains $\mathbf{0}$. $\mathbf{0} \notin H$ → not a subspace.
- **Prove** with general vectors (letters). **Disprove** with one counterexample (named numbers, both vectors in $H$).
- **Lines and planes:** a subspace exactly when through the origin. Plane $ax + by + cz = d$: subspace ⇔ $d = 0$.
- **Always subspaces:** a span (formula form: split by parameter), and the solution set of $A\mathbf{x} = \mathbf{0}$.
- **Column space:** $\operatorname{Col}(A)$ = span of the columns, in $\mathbb{R}^m$. $\mathbf{b} \in \operatorname{Col}(A)$ ⇔ $A\mathbf{x} = \mathbf{b}$ consistent.
- **Conditions on $\mathbf{b}$:** reduce $[A \mid \mathbf{b}]$ with letters; each zero row $[0 \cdots 0 \mid \text{expr}]$ gives $\text{expr} = 0$.
- **Null space:** $\operatorname{Null}(A)$ = solutions of $A\mathbf{x} = \mathbf{0}$, in $\mathbb{R}^n$. Test a vector by multiplying.
- **Whole null space:** reduce $A$, free variables = letters, write the general solution. No free variable → $\{\mathbf{0}\}$.
- **Link:** columns of $A$ independent ⇔ $\operatorname{Null}(A) = \{\mathbf{0}\}$.

Next up: **Vector Spaces, Part 4: Basis and Dimension.** A basis is a spanning set with no redundant vector. You will find bases of a span, of $\operatorname{Col}(A)$ and of $\operatorname{Null}(A)$, and count their size.

---

## Check: Final

? Let $A = \begin{bmatrix} 1 & -1 \\ 2 & -2 \end{bmatrix}$. Which statement is correct?

1. $\operatorname{Null}(A) = \{\mathbf{0}\}$, because $A$ has no zero entries.
2. $\operatorname{Col}(A)$ is all of $\mathbb{R}^2$, because $A$ is square.
3. $\operatorname{Null}(A) = \{(s, -s) : s \in \mathbb{R}\}$
4. $\operatorname{Null}(A) = \{(s, s) : s \in \mathbb{R}\}$, and $\operatorname{Col}(A)$ is the line $b_2 = 2b_1$.
5. $\operatorname{Null}(A)$ is the line $b_2 = 2b_1$.

**Correct:** 4

**Explain:** Row 2 is twice row 1, so $R_2 := R_2 - 2R_1$ gives a zero row. Null space: the one equation $x_1 - x_2 = 0$ gives $x_1 = x_2$, so $(s, s)$. Check: $A(1, 1) = (0, 0)$ ✓. Column space: the zero row of $[A \mid \mathbf{b}]$ reads $0 = b_2 - 2b_1$. Option 3 is a sign slip ($x_1 + x_2 = 0$). Option 5 gives the column space's condition to the null space.

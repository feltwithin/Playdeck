## Welcome

This lesson answers one question: **which vectors can you build from a few given vectors?** You build them by scaling the given vectors and adding the results. The set of everything you can build is called the **span**. Almost every later topic (independence, subspaces, basis, dimension) is a question about spans, so this lesson is the foundation for the rest of the series.

This is the first lesson of a six-part series on vector spaces. It assumes only that you can solve a linear system by Gaussian elimination (TakeAway "Augmented Matrices", Parts 1 and 2).

You will learn to:

- add and scale vectors in $\mathbb{R}^n$, and compute a **linear combination**,
- find a missing **coefficient** or a missing vector in a linear combination,
- turn a vector equation into a **linear system** and solve it,
- decide whether a vector is in the **span** of other vectors,
- find the unknown entry that puts a vector in a span,
- see a span as a **line** or a **plane** through the origin.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| vector, component | vectơ, thành phần (tọa độ) |
| scalar | vô hướng (một số thực) |
| linear combination | tổ hợp tuyến tính |
| coefficient | hệ số |
| span | bao tuyến tính (không gian sinh) |
| consistent / inconsistent system | hệ có nghiệm / hệ vô nghiệm |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Vectors in $\mathbb{R}^n$.** A vector is a list of $n$ numbers. You can add two vectors and multiply a vector by a number. Both work one component at a time.
2. **Linear combination.** Scale some vectors and add them: $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \dots$. The numbers $x_1, x_2, \dots$ are the **coefficients**.
3. **Working backwards.** If you know the result but not a coefficient, compare components. One vector equation becomes several ordinary equations.
4. **A vector equation is a linear system.** With two or more unknown coefficients, those equations form a linear system. You solve it with an augmented matrix, as in earlier lessons.
5. **Span.** The span of some vectors is the set of **all** their linear combinations. "Is $\mathbf{b}$ in the span?" means "does the system have a solution?"
6. **Geometry.** The span of one non-zero vector is a line through the origin. The span of two non-parallel vectors is a plane through the origin.

So the main skill of this lesson is one move: **turn a question about vectors into a linear system, then solve the system.**

---

## Vectors in $\mathbb{R}^n$

A **vector** in $\mathbb{R}^n$ is an ordered list of $n$ real numbers. We write it as a column:

$$\mathbf{u} = \begin{pmatrix} 2 \\ -1 \\ 0 \\ 3 \end{pmatrix} \in \mathbb{R}^4.$$

Each number in the list is a **component** (or entry). This vector has $4$ components, so it is in $\mathbb{R}^4$. In running text we also write it as a row, $\mathbf{u} = (2, -1, 0, 3)$. It is the same vector.

Three rules do all the work:

- **Equality.** Two vectors are equal only when **every** component is equal. $(1, 2, 3) = (1, 2, x)$ means $x = 3$.
- **Addition.** Add component by component: $(1, 2) + (4, -5) = (5, -3)$.
- **Scalar multiplication.** A **scalar** is a single real number. Multiply every component by it: $3\,(1, -2) = (3, -6)$.

You can only add two vectors with the same number of components. A vector in $\mathbb{R}^3$ and a vector in $\mathbb{R}^4$ cannot be added.

---

## Check: Vector Arithmetic

? Let $\mathbf{u} = \begin{pmatrix} 2 \\ -1 \\ 0 \\ 3 \end{pmatrix}$ and $\mathbf{v} = \begin{pmatrix} 1 \\ 4 \\ -2 \\ -1 \end{pmatrix}$. Compute $2\mathbf{u} - \mathbf{v}$.

**Answer:** $\begin{pmatrix} 3 \\ -6 \\ 2 \\ 7 \end{pmatrix}$

**Explain:** First scale: $2\mathbf{u} = (4, -2, 0, 6)$. Then subtract $\mathbf{v}$ one component at a time: $(4 - 1,\ -2 - 4,\ 0 - (-2),\ 6 - (-1)) = (3, -6, 2, 7)$. A common slip is to double only the first component of $\mathbf{u}$. Scalar multiplication changes every component.

---

## Linear Combinations

A **linear combination** of vectors $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n$ is any vector of the form

$$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \dots + x_n\mathbf{v}_n,$$

where $x_1, \dots, x_n$ are scalars. These scalars are the **coefficients** (or **weights**). So a linear combination does two things: it scales each vector, then it adds the results.

**Example.** Take $\mathbf{v}_1 = (1, 2)$ and $\mathbf{v}_2 = (0, -1)$. With coefficients $4$ and $-3$:

$$4\mathbf{v}_1 - 3\mathbf{v}_2 = (4, 8) + (0, 3) = (4, 11).$$

So $(4, 11)$ is a linear combination of $\mathbf{v}_1$ and $\mathbf{v}_2$. Note the sign: $-3 \cdot (-1) = +3$.

Coefficients can be any real numbers: negative, zero or fractions. With all coefficients $0$, every linear combination gives the **zero vector** $\mathbf{0} = (0, 0, \dots, 0)$.

---

## Check: Computing a Linear Combination

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 2 \\ -1 \\ 1 \end{pmatrix}$. Compute the linear combination $3\mathbf{a}_1 - 2\mathbf{a}_2$.

**Answer:** $\begin{pmatrix} -1 \\ 2 \\ 4 \end{pmatrix}$

**Explain:** Scale each vector: $3\mathbf{a}_1 = (3, 0, 6)$ and $2\mathbf{a}_2 = (4, -2, 2)$. Subtract component by component: $(3 - 4,\ 0 - (-2),\ 6 - 2) = (-1, 2, 4)$. Watch the middle entry: subtracting $-2$ gives $+2$.

---

## Check: Computing a Linear Combination

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 4 \\ -1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. Compute $2\mathbf{a}_1 - \mathbf{a}_2 + 3\mathbf{a}_3$.

**Answer:** $\begin{pmatrix} -2 \\ 8 \end{pmatrix}$

**Explain:** Scale: $2\mathbf{a}_1 = (2, 4)$, $-\mathbf{a}_2 = (-4, 1)$ and $3\mathbf{a}_3 = (0, 3)$. Add: first components $2 - 4 + 0 = -2$, second components $4 + 1 + 3 = 8$. The result is $(-2, 8)$.

---

## Finding One Missing Coefficient

Now the question goes the other way. You know the result $\mathbf{b}$ of a linear combination, but one coefficient is unknown. For example:

$$2\mathbf{a}_1 + s\,\mathbf{a}_2 = \mathbf{b}, \qquad s = \;?$$

The method has two moves.

1. **Isolate the unknown term.** Move every known term to the other side, as you would with numbers: $s\,\mathbf{a}_2 = \mathbf{b} - 2\mathbf{a}_1$.
2. **Compare components.** Two vectors are equal only when every component is equal. So each component gives one small equation for $s$.

Every component must give the **same** value of $s$. If two components give different values, then no $s$ works. The reason: one coefficient can only stretch $\mathbf{a}_2$ (make it longer, shorter or reverse it). It cannot change its direction.

---

## Worked Example: One Missing Coefficient

? Find $s$ if $2\mathbf{a}_1 + s\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} -2 \\ 1 \\ 4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 0 \\ 1 \\ 16 \end{pmatrix}$.

**Step:** Isolate the unknown term. Only $s\,\mathbf{a}_2$ contains $s$, so subtract $2\mathbf{a}_1$ from both sides:

$$s\,\mathbf{a}_2 = \mathbf{b} - 2\mathbf{a}_1.$$

**Step:** Scale the known vector: $2\mathbf{a}_1 = (6, -2, 4)$.

**Step:** Subtract component by component:

$$\mathbf{b} - 2\mathbf{a}_1 = (0 - 6,\ 1 + 2,\ 16 - 4) = (-6, 3, 12).$$

**Step:** Write out the left side: $s\,\mathbf{a}_2 = (-2s,\ s,\ 4s)$. Now compare it with $(-6, 3, 12)$, one component at a time:

$$-2s = -6, \qquad s = 3, \qquad 4s = 12.$$

**Step:** All three equations give $s = 3$, so the answer is consistent.

**Answer:** $s = 3$.

---

## Check: One Missing Coefficient

? Find $t$ if $4\mathbf{a}_1 + t\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 3 \\ -2 \\ 5 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -2 \\ 4 \\ -18 \end{pmatrix}$.

**Answer:** $-2$

**Explain:** Isolate the unknown term: $t\,\mathbf{a}_2 = \mathbf{b} - 4\mathbf{a}_1$. Since $4\mathbf{a}_1 = (4, 0, -8)$, the right side is $(-2 - 4,\ 4 - 0,\ -18 + 8) = (-6, 4, -10)$. Compare with $t\,\mathbf{a}_2 = (3t, -2t, 5t)$: $3t = -6$, $-2t = 4$ and $5t = -10$ all give $t = -2$.

---

## Check: One Missing Coefficient

? Find $q$ if $3\mathbf{a}_1 + q\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ -3 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 7 \\ 0 \end{pmatrix}$.

**Answer:** $1$

**Explain:** Subtract the known part: $q\,\mathbf{a}_2 = \mathbf{b} - 3\mathbf{a}_1 = (7, 0) - (6, 3) = (1, -3)$. The left side is $(q, -3q)$. The first component gives $q = 1$, and the second, $-3q = -3$, also gives $q = 1$.

---

## Check: One Missing Coefficient

? Find $k$ if $2\mathbf{a}_1 + k\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 2 \\ -1 \\ 0 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 4 \\ 3 \\ 5 \end{pmatrix}$.

1. $k = 1$
2. $k = -1$
3. No value of $k$ works
4. $k = 2$
5. $k = \tfrac12$

**Correct:** 3

**Explain:** Isolate the unknown term: $k\,\mathbf{a}_2 = \mathbf{b} - 2\mathbf{a}_1 = (4, 3, 5) - (2, 4, 6) = (2, -1, -1)$. The left side is $(2k, -k, 0)$. The first two components give $k = 1$. But the third component says $0 = -1$, which is false for every $k$, because $\mathbf{a}_2$ has third entry $0$. So no $k$ works. Option 1 is the trap: it checks only the first two components.

---

## Solving for a Whole Vector

Sometimes the unknown is a whole vector $\mathbf{x}$, as in $\mathbf{a} + 2\mathbf{x} = \mathbf{b}$.

You can rearrange a vector equation exactly like an equation with numbers, as long as you only use these moves:

- add or subtract the same vector on both sides,
- multiply or divide both sides by the same non-zero number.

So from $\mathbf{a} + 2\mathbf{x} = \mathbf{b}$ you get $2\mathbf{x} = \mathbf{b} - \mathbf{a}$, and then $\mathbf{x} = \tfrac12(\mathbf{b} - \mathbf{a})$. After that, you compute component by component.

A question may give $\mathbf{x} = (x_1, x_2, x_3, \dots)$ and ask only for something like $x_1 + x_2$. You still find the whole vector $\mathbf{x}$ first, then combine the entries it asks for.

---

## Worked Example: A Vector Unknown

? Find $\mathbf{x}$ if $2\mathbf{a} + 4\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 5 \\ -3 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 14 \\ 0 \\ 10 \end{pmatrix}$.

**Step:** Subtract $2\mathbf{a}$ from both sides: $4\mathbf{x} = \mathbf{b} - 2\mathbf{a}$.

**Step:** Divide both sides by $4$: $\mathbf{x} = \tfrac14(\mathbf{b} - 2\mathbf{a})$. Now only arithmetic is left.

**Step:** Scale first: $2\mathbf{a} = (10, -6, 2)$. Every component is multiplied by $2$, not only the first.

**Step:** Subtract: $\mathbf{b} - 2\mathbf{a} = (14 - 10,\ 0 + 6,\ 10 - 2) = (4, 6, 8)$.

**Step:** Divide every component by $4$: $\mathbf{x} = \left(1, \tfrac32, 2\right)$.

**Step:** Check by putting $\mathbf{x}$ back: $2\mathbf{a} + 4\mathbf{x} = (10, -6, 2) + (4, 6, 8) = (14, 0, 10) = \mathbf{b}$ ✓.

**Answer:** $\mathbf{x} = \begin{pmatrix} 1 \\ \tfrac32 \\ 2 \end{pmatrix}$

---

## Check: A Vector Unknown

? Find $\mathbf{x}$ if $3\mathbf{a} + 2\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 1 \\ -2 \\ 4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 9 \\ 4 \\ 6 \end{pmatrix}$.

**Answer:** $\begin{pmatrix} 3 \\ 5 \\ -3 \end{pmatrix}$

**Explain:** Isolate $\mathbf{x}$: $\mathbf{x} = \tfrac12(\mathbf{b} - 3\mathbf{a})$. Here $3\mathbf{a} = (3, -6, 12)$, so $\mathbf{b} - 3\mathbf{a} = (6, 10, -6)$. Halve it: $\mathbf{x} = (3, 5, -3)$. Check: $3\mathbf{a} + 2\mathbf{x} = (3, -6, 12) + (6, 10, -6) = (9, 4, 6) = \mathbf{b}$ ✓.

---

## Check: A Vector Unknown

? Find $x_1 + x_2$ given that $\mathbf{a} - 5\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 4 \\ -1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -6 \\ 9 \\ 5 \\ 7 \end{pmatrix}$.

**Answer:** $0$

**Explain:** Add $5\mathbf{x}$ and subtract $\mathbf{b}$ on both sides: $5\mathbf{x} = \mathbf{a} - \mathbf{b}$. Then $\mathbf{a} - \mathbf{b} = (10, -10, -5, -5)$, so $\mathbf{x} = (2, -2, -1, -1)$. The question asks only for $x_1 + x_2 = 2 + (-2) = 0$.

---

## A Vector Equation Is a Linear System

When **two or more** coefficients are unknown, you cannot isolate one term. Instead, write the vector equation one component at a time. Each component gives one equation:

$$x_1\begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix} + x_2\begin{pmatrix} 0 \\ 3 \\ 1 \end{pmatrix} = \begin{pmatrix} 2x_1 \\ x_1 + 3x_2 \\ -x_1 + x_2 \end{pmatrix}.$$

So $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$ is a **linear system**: one equation per component, one unknown per vector.

Look at where the numbers go in the augmented matrix. The vectors become the **columns**, and $\mathbf{d}$ becomes the last column:

$$\left[\begin{array}{cc|c} \mathbf{c}_1 & \mathbf{c}_2 & \mathbf{d} \end{array}\right].$$

This is the key fact of the lesson. A question about a linear combination is a question about a linear system, and you already know how to solve linear systems.

---

## Three Possible Outcomes

A linear system has exactly one of three outcomes. Each one says something about the vectors.

| The system has | It means |
|---|---|
| exactly one solution | $\mathbf{d}$ is a linear combination in exactly one way |
| no solution | $\mathbf{d}$ is **not** a linear combination of the vectors |
| infinitely many solutions | $\mathbf{d}$ is a linear combination in many ways |

A system with no solution is **inconsistent**. In row reduction you see it as a row $[0\ \ 0\ \cdots\ 0 \mid c]$ with $c \neq 0$, which says $0 = c$.

A common trap: with **more equations than unknowns** (for example $3$ components but $2$ coefficients), two of the equations may give a neat answer that the third equation rejects. So always check **every** equation, including the ones you did not use to solve.

---

## Worked Example: Two Unknown Coefficients

? Find $x_1 + x_2$ if $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, where $\mathbf{c}_1 = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 5 \\ 3 \\ 2 \end{pmatrix}$.

**Step:** Write one equation per component:

$$x_1 + 3x_2 = 5, \qquad 2x_1 - x_2 = 3, \qquad 2x_2 = 2.$$

There are three equations and two unknowns.

**Step:** Start with the simplest equation. The third one gives $x_2 = 1$.

**Step:** Put $x_2 = 1$ in the first equation: $x_1 + 3 = 5$, so $x_1 = 2$.

**Step:** Check the equation you did not use. The second equation needs $2(2) - 1 = 3$ ✓. It holds, so the solution is real.

**Step:** So $2\mathbf{c}_1 + \mathbf{c}_2 = \mathbf{d}$, and $x_1 + x_2 = 2 + 1 = 3$.

**Answer:** $x_1 + x_2 = 3$.

---

## Check: Two Unknown Coefficients

? Find $x_1 + x_2$ if $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, where $\mathbf{c}_1 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 0 \\ 3 \\ 1 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 6 \\ 0 \\ -4 \end{pmatrix}$.

**Answer:** $2$

**Explain:** The components give $2x_1 = 6$, $x_1 + 3x_2 = 0$ and $-x_1 + x_2 = -4$. The first gives $x_1 = 3$. The second gives $3 + 3x_2 = 0$, so $x_2 = -1$. Check the third: $-3 + (-1) = -4$ ✓. So $x_1 + x_2 = 3 + (-1) = 2$.

---

## Check: Two Unknown Coefficients

? Let $\mathbf{c}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 4 \\ 1 \\ 5 \end{pmatrix}$. If $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, what is $x_1 + x_2$?

1. $1$
2. No solution
3. $2$
4. $3$
5. $-1$

**Correct:** 2

**Explain:** The components give $x_1 + 2x_2 = 4$, $x_2 = 1$ and $2x_1 - x_2 = 5$. The second gives $x_2 = 1$, and the first then gives $x_1 = 2$. That would suggest $x_1 + x_2 = 3$ (option 4). But the third equation needs $2(2) - 1 = 3$, not $5$. The equations contradict each other, so there is no solution: $\mathbf{d}$ is not a linear combination of $\mathbf{c}_1$ and $\mathbf{c}_2$.

---

## Worked Example: Three Unknown Coefficients

? Find $x_1 + x_2 + x_3$ if $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -1 \\ 3 \\ 3 \end{pmatrix}$.

**Step:** Build the augmented matrix. The vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ are the columns, and $\mathbf{b}$ is the last column:

$$\left[\begin{array}{ccc|c} 1 & 0 & 2 & -1 \\ 1 & 1 & 0 & 3 \\ 0 & 2 & 1 & 3 \end{array}\right]$$

**Step:** Clear below the first pivot. $R_2 := R_2 - R_1$ turns row 2 into $[0\ \ 1\ \ -2 \mid 4]$. Row 3 already starts with $0$.

**Step:** Clear below the second pivot. $R_3 := R_3 - 2R_2$ turns row 3 into $[0\ \ 0\ \ 5 \mid -5]$, because $1 - 2(-2) = 5$ and $3 - 2(4) = -5$.

**Step:** Back-substitute from the bottom row. Row 3 says $5x_3 = -5$, so $x_3 = -1$.

**Step:** Row 2 says $x_2 - 2x_3 = 4$, so $x_2 = 4 + 2(-1) = 2$. Row 1 says $x_1 + 2x_3 = -1$, so $x_1 = -1 + 2 = 1$.

**Step:** So $\mathbf{a}_1 + 2\mathbf{a}_2 - \mathbf{a}_3 = \mathbf{b}$, and $x_1 + x_2 + x_3 = 1 + 2 - 1 = 2$.

**Answer:** $x_1 + x_2 + x_3 = 2$.

---

## Check: Three Unknown Coefficients

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ -1 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 8 \\ 2 \\ 5 \end{pmatrix}$. If $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$, find $x_1 + x_2 + x_3$.

**Answer:** $4$

**Explain:** The system is $x_1 + 2x_3 = 8$, $x_2 + x_3 = 2$ and $2x_1 - x_2 = 5$. Use $R_3 := R_3 - 2R_1$: the third equation becomes $-x_2 - 4x_3 = -11$. Add the second equation to it: $-3x_3 = -9$, so $x_3 = 3$. Then $x_2 = 2 - 3 = -1$ and $x_1 = 8 - 6 = 2$. So $x_1 + x_2 + x_3 = 2 - 1 + 3 = 4$.

---

## Check: Three Unknown Coefficients

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 2 \\ 3 \\ 5 \end{pmatrix}$. Is $\mathbf{b}$ a linear combination of $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$?

1. Yes, with $x_1 = 2$, $x_2 = 1$ and $x_3 = 0$.
2. Yes, with $x_1 = 1$, $x_2 = 1$ and $x_3 = 1$.
3. Yes, and there is exactly one choice of coefficients.
4. No, because the equations contradict each other.
5. Yes, but only if the third vector is left out.

**Correct:** 4

**Explain:** Notice that $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$, so $\mathbf{a}_3$ adds nothing new. Every combination has the form $(p,\ p + q,\ p + 2q)$, and for such a vector the third entry equals $2 \cdot (\text{second}) - (\text{first})$. For $\mathbf{b}$ that would be $2 \cdot 3 - 2 = 4$, but $b_3 = 5$. So row reduction ends with a row $[0\ 0\ 0 \mid 1]$, and there is no solution. Option 1 gives $(2, 3, 4)$ and option 2 gives $(2, 4, 6)$. Neither is $\mathbf{b}$.

---

## Span

Take some vectors, for example $\mathbf{a}_1$ and $\mathbf{a}_2$. You may now choose **any** coefficients you like. The set of every vector you can build this way is the **span** of $\mathbf{a}_1$ and $\mathbf{a}_2$:

$$\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\} = \{\, x_1\mathbf{a}_1 + x_2\mathbf{a}_2 \;:\; x_1, x_2 \in \mathbb{R} \,\}.$$

Read the right side aloud as: "the set of all vectors $x_1\mathbf{a}_1 + x_2\mathbf{a}_2$, where $x_1$ and $x_2$ can be any real numbers." The colon means "where". The symbol $\in$ means "is in" (is an element of).

The vectors $\mathbf{a}_1, \mathbf{a}_2$ are the **generators** of the span. The same definition works for any number of generators.

Some vectors are always in the span:

- each generator (take its coefficient $1$ and the others $0$),
- the zero vector (take all coefficients $0$).

---

## Testing Whether a Vector Is in a Span

A vector $\mathbf{b}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$ only if it equals **some** linear combination of $\mathbf{a}_1$ and $\mathbf{a}_2$. So the two questions below are the same question:

- "Is $\mathbf{b}$ in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$?"
- "Does the system $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ have a solution?"

The recipe:

1. Build the augmented matrix: generators as columns, $\mathbf{b}$ as the last column.
2. Row-reduce it.
3. Read the result.
   - The system has a solution: $\mathbf{b}$ **is** in the span. The solution gives the coefficients.
   - A row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ appears: $\mathbf{b}$ is **not** in the span.

With only two or three small equations, you can also solve them directly, without a matrix. The rule about checking every equation still applies.

---

## Worked Example: Is a Vector in the Span?

? Decide whether $\mathbf{b} = \begin{pmatrix} 3 \\ 2 \\ 1 \end{pmatrix}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$.

**Step:** Turn the question into a system. $\mathbf{b}$ is in the span only if $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ has a solution.

**Step:** Write one equation per component:

$$x_1 + 2x_2 = 3, \qquad x_2 = 2, \qquad 2x_1 - x_2 = 1.$$

**Step:** Solve with two of the equations. The second gives $x_2 = 2$. The first then gives $x_1 = 3 - 4 = -1$.

**Step:** Test the equation you have not used. The third needs $2(-1) - 2 = -4$, but the right side is $1$. It fails.

**Step:** No pair $(x_1, x_2)$ satisfies all three equations. So the system is inconsistent.

**Answer:** $\mathbf{b}$ is **not** in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$.

---

## Check: Is a Vector in the Span?

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 2 \\ 1 \\ 4 \end{pmatrix}$. Is $\mathbf{b}$ in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$? If so, what is $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$?

1. $6$
2. $8$
3. $\mathbf{b}$ is not in the span
4. $3$
5. $12$

**Correct:** 3

**Explain:** The components give $x_1 = 2$, $-x_1 + x_2 = 1$ and $x_2 = 4$. The first two equations give $x_1 = 2$ and $x_2 = 3$, which would suggest $x_1x_2 = 6$ (option 1). But the third equation says $x_2 = 4$, which contradicts $x_2 = 3$. So the system has no solution, and $\mathbf{b}$ is not in the span.

---

## Check: Is a Vector in the Span?

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 3 \\ 1 \\ 2 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -1 \\ 3 \\ -4 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$. Find $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** $-2$

**Explain:** The components give $x_1 + 3x_2 = -1$, $2x_1 + x_2 = 3$ and $-x_1 + 2x_2 = -4$. From the second, $x_2 = 3 - 2x_1$. Put it in the first: $x_1 + 9 - 6x_1 = -1$, so $x_1 = 2$ and $x_2 = -1$. Check the third: $-2 + 2(-1) = -4$ ✓. So $\mathbf{b} = 2\mathbf{a}_1 - \mathbf{a}_2$ and $x_1x_2 = -2$.

---

## Finding the Entry That Puts a Vector in a Span

Sometimes one entry of $\mathbf{b}$ is unknown, say $k$. The question asks: for which $k$ is $\mathbf{b}$ in the span?

The method does not change. The system $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ must have a solution. Here is how to use the extra equation:

1. Find the equations that do **not** contain $k$. With two unknown coefficients, two of them are enough to find $x_1$ and $x_2$.
2. If there are more equations without $k$, check that they agree too.
3. Put $x_1$ and $x_2$ into the equation that **does** contain $k$. It now gives one value of $k$.

For that value, $\mathbf{b}$ is in the span. For every other value, the equations contradict each other.

You can also row-reduce the augmented matrix with $k$ inside it. The bottom row then looks like $[0\ \ 0 \mid k - c]$, and you need $k - c = 0$.

---

## Worked Example: The Entry That Makes It Fit

? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 7 \\ k \\ 11 \end{pmatrix}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 3 \\ -1 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 0 \\ 4 \end{pmatrix}$.

**Step:** Write the system $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$:

$$x_1 + 2x_2 = 7, \qquad 3x_1 = k, \qquad -x_1 + 4x_2 = 11.$$

The unknown $k$ is only in the second equation.

**Step:** Use the two equations without $k$. Add the first and the third: $6x_2 = 18$, so $x_2 = 3$.

**Step:** Then the first equation gives $x_1 = 7 - 2(3) = 1$.

**Step:** Now the second equation gives $k = 3x_1 = 3$.

**Answer:** $k = 3$. Then $\mathbf{b} = \mathbf{a}_1 + 3\mathbf{a}_2$.

---

## Check: The Entry That Makes It Fit

? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 8 \\ 1 \\ k \end{pmatrix}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \\ -3 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$.

**Answer:** $-5$

**Explain:** The system is $2x_1 + x_2 = 8$, $x_1 - x_2 = 1$ and $-3x_1 + 2x_2 = k$. The first two equations do not contain $k$. Add them: $3x_1 = 9$, so $x_1 = 3$ and $x_2 = 2$. The third equation gives $k = -3(3) + 2(2) = -5$.

---

## Check: The Entry That Makes It Fit

? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 2 \\ -3 \\ k \\ -11 \end{pmatrix}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \\ -1 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ -1 \\ 3 \end{pmatrix}$.

**Answer:** $7$

**Explain:** These vectors are in $\mathbb{R}^4$, so there are four equations: $x_1 = 2$, $x_2 = -3$, $2x_1 - x_2 = k$ and $-x_1 + 3x_2 = -11$. The first two give $x_1 = 2$ and $x_2 = -3$. Before you find $k$, check the fourth equation, which has no $k$: $-2 + 3(-3) = -11$ ✓. Then the third gives $k = 2(2) - (-3) = 7$. If the fourth equation had failed, no value of $k$ would work.

---

## Spans as Lines and Planes

In $\mathbb{R}^2$ and $\mathbb{R}^3$ you can picture a span. Think of each vector as an arrow that starts at the **origin** $(0, 0, 0)$. The span is every point you can reach by moving along the generators, forwards or backwards, any distance.

- **One non-zero vector $\mathbf{a}$.** Its span is all multiples $t\mathbf{a}$. That is a **line** through the origin in the direction of $\mathbf{a}$.
- **Two vectors that are not parallel.** Their span is a **plane** through the origin that contains both vectors.
- **Two parallel vectors** (one is a multiple of the other). The second vector adds no new direction, so the span is still only a line.

A plane through the origin is often written in **parametric form**:

$$\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}, \qquad s, t \in \mathbb{R}.$$

This is exactly $\operatorname{Span}\{\mathbf{b}, \mathbf{c}\}$. So "$\mathbf{u}$ lies on $\Pi$" means "$\mathbf{u}$ is in the span of $\mathbf{b}$ and $\mathbf{c}$". You test it by solving $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$, as before.

---

## Worked Example: Does a Vector Lie on the Plane?

? Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 2, 1, -1 \rangle$ and $\mathbf{c} = \langle 1, 3, 2 \rangle$. Does $\mathbf{u} = \langle 3, -1, -4 \rangle$ lie on $\Pi$? If so, find $s \cdot t$.

**Step:** $\mathbf{u}$ lies on $\Pi$ only if $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$ has a solution. One equation per component:

$$2s + t = 3, \qquad s + 3t = -1, \qquad -s + 2t = -4.$$

**Step:** Solve with the first two. The first gives $t = 3 - 2s$. Put it in the second: $s + 3(3 - 2s) = -1$, so $9 - 5s = -1$ and $s = 2$.

**Step:** Then $t = 3 - 2(2) = -1$.

**Step:** Test the third equation: $-2 + 2(-1) = -4$ ✓. It holds, so $\mathbf{u}$ is on the plane.

**Answer:** Yes. $\mathbf{u} = 2\mathbf{b} - \mathbf{c}$, so $s \cdot t = 2 \cdot (-1) = -2$.

---

## Check: Does a Vector Lie on the Plane?

? Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 1, 1, 2 \rangle$ and $\mathbf{c} = \langle 0, 2, -1 \rangle$. The vector $\mathbf{u} = \langle 3, 7, 4 \rangle$ lies on $\Pi$. Find $s \cdot t$.

**Answer:** $6$

**Explain:** Solve $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$: the components give $s = 3$, $s + 2t = 7$ and $2s - t = 4$. So $s = 3$ and $t = 2$. Check the third: $2(3) - 2 = 4$ ✓. So $s \cdot t = 6$.

---

## Check: Does a Vector Lie on the Plane?

? Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 1, 0, 1 \rangle$ and $\mathbf{c} = \langle 0, 1, 1 \rangle$. Does $\mathbf{u} = \langle 2, 3, 4 \rangle$ lie on $\Pi$? If so, what is $s \cdot t$?

1. $6$
2. $5$
3. $1$
4. $\mathbf{u}$ does not lie on $\Pi$
5. $0$

**Correct:** 4

**Explain:** We need $s = 2$, $t = 3$ and $s + t = 4$. The first two equations fix $s = 2$ and $t = 3$, which would give $s \cdot t = 6$ (option 1). But then $s + t = 5$, not $4$. The equations contradict each other, so $\mathbf{u}$ is not in $\operatorname{Span}\{\mathbf{b}, \mathbf{c}\}$ and does not lie on $\Pi$.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets. They use exactly the skills of this lesson, but with less help in the question. The method is always the same:

1. Write "$\mathbf{b}$ is in the span" as a vector equation.
2. Turn it into a linear system (generators as columns, $\mathbf{b}$ as the last column).
3. Row-reduce and read the result.

Take your time and write the matrix on paper.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #2 (also "Linear Algebra" #40).** Let $\mathbf{v}_1 = (1, -1, -2)$, $\mathbf{v}_2 = (5, -4, -7)$, $\mathbf{v}_3 = (-3, 1, 0)$ and $\mathbf{v} = (-4, 3, h)$. For which value of $h$ is $\mathbf{v}$ in $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$?

**Answer:** $5$

**Explain:** Put $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ in as columns and $\mathbf{v}$ as the last column:
$$\left[\begin{array}{ccc|c} 1 & 5 & -3 & -4 \\ -1 & -4 & 1 & 3 \\ -2 & -7 & 0 & h \end{array}\right]$$
$R_2 := R_2 + R_1$ and $R_3 := R_3 + 2R_1$ give rows $[0\ \ 1\ \ -2 \mid -1]$ and $[0\ \ 3\ \ -6 \mid h - 8]$. Then $R_3 := R_3 - 3R_2$ gives $[0\ \ 0\ \ 0 \mid h - 5]$. That row says $0 = h - 5$, so a solution exists only when $h = 5$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #59(a).** Let $\mathbf{w}_1 = (1, 1, 0)$, $\mathbf{w}_2 = (2, 2, 1)$, $\mathbf{w}_3 = (0, 0, 2)$ and $\mathbf{b} = (3, 4, 5)$. Which statement is true?

1. $\mathbf{b}$ is in the span, because $\mathbf{w}_3$ can supply the missing third entry.
2. $\mathbf{b}$ is in the span, with $x_1 = 3$, $x_2 = 0$ and $x_3 = \tfrac52$.
3. $\mathbf{b}$ is not in the span, because $\mathbf{w}_3$ is a multiple of $\mathbf{w}_2$.
4. $\mathbf{b}$ is not in the span, because three vectors can never span $\mathbb{R}^3$.
5. $\mathbf{b}$ is not in the span, because every combination has equal first and second entries.

**Correct:** 5

**Explain:** A combination is $x_1\mathbf{w}_1 + x_2\mathbf{w}_2 + x_3\mathbf{w}_3 = (x_1 + 2x_2,\ x_1 + 2x_2,\ x_2 + 2x_3)$. Its first two entries are always equal, because all three generators have equal first and second entries. But $\mathbf{b}$ has $3 \neq 4$, so no coefficients work. Option 2 gives $(3, 3, 5) \neq \mathbf{b}$. Option 3 is false: $(0, 0, 2)$ is not a multiple of $(2, 2, 1)$. Option 4 is false in general: three suitable vectors can span $\mathbb{R}^3$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #59(b).** Let $\mathbf{w}_1 = (1, 2, 0)$, $\mathbf{w}_2 = (2, 5, 0)$, $\mathbf{w}_3 = (0, 0, 2)$ and $\mathbf{w}_4 = (0, 0, 0)$. Which vectors $\mathbf{b} \in \mathbb{R}^3$ are in $\operatorname{Span}\{\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3, \mathbf{w}_4\}$?

1. Every vector of $\mathbb{R}^3$
2. Only vectors with $b_3 = 0$
3. Only vectors with $b_2 = 2b_1$
4. Only vectors with $b_1 = b_2$
5. Only the zero vector

**Correct:** 1

**Explain:** $\mathbf{w}_4$ is the zero vector, so it adds nothing. A combination of the others is $(x_1 + 2x_2,\ 2x_1 + 5x_2,\ 2x_3)$. The third entry is $2x_3$, so $x_3 = \tfrac{b_3}{2}$ works for any $b_3$. For the first two entries, $x_1 + 2x_2 = b_1$ and $2x_1 + 5x_2 = b_2$ give $x_2 = b_2 - 2b_1$ and $x_1 = b_1 - 2x_2$, which works for any $b_1, b_2$. So every $\mathbf{b}$ is in the span. Option 2 would be right without $\mathbf{w}_3$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Vectors in $\mathbb{R}^n$:** equal only when every component is equal; add and scale component by component.
- **Linear combination:** $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n$; the $x_i$ are the **coefficients**.
- **One unknown coefficient:** isolate its term, compare components. Every component must give the same value, or no value works.
- **Unknown vector:** rearrange like a number equation, then compute component by component.
- **Several unknown coefficients:** the vector equation is a linear system. Augmented matrix = $[\,\mathbf{v}_1\ \cdots\ \mathbf{v}_n \mid \mathbf{b}\,]$ (vectors as columns).
- **Check every equation**, including the ones you did not use. A row $[0\ \cdots\ 0 \mid c]$, $c \neq 0$, means no solution.
- **Span:** $\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ = all linear combinations. "$\mathbf{b}$ in the span" = "the system has a solution".
- **Unknown entry $k$:** the equations without $k$ fix the coefficients; the equation with $k$ gives its value.
- **Geometry:** one non-zero vector spans a line through the origin; two non-parallel vectors span a plane through the origin.

Next up: **Vector Spaces, Part 2: Linear Independence.** Some generators add nothing new to a span (like $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$ above). The next lesson gives a test for exactly this.

---

## Check: Final

? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 4 \\ 7 \end{pmatrix}$. Which statement is true?

1. $\mathbf{b}$ is not in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$.
2. $\mathbf{b} = \mathbf{a}_1 + 3\mathbf{a}_2$
3. $\mathbf{b} = 4\mathbf{a}_1 + \tfrac32\mathbf{a}_2$
4. $\mathbf{b} = \mathbf{a}_1 + 4\mathbf{a}_2$
5. $\mathbf{b} = 3\mathbf{a}_1 + \mathbf{a}_2$

**Correct:** 2

**Explain:** Solve $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$: the components give $x_1 = 1$, $x_1 + x_2 = 4$ and $x_1 + 2x_2 = 7$. The first two give $x_1 = 1$ and $x_2 = 3$. Check the third: $1 + 2(3) = 7$ ✓. So $\mathbf{b} = \mathbf{a}_1 + 3\mathbf{a}_2$, and $\mathbf{b}$ is in the span. Option 5 swaps the two coefficients: $3\mathbf{a}_1 + \mathbf{a}_2 = (3, 4, 5)$.

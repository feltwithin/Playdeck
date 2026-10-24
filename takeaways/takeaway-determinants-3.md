## Welcome

You can now compute determinants (Part 1) and use their properties (Part 2). This last part shows two uses that appear on Dr. Tran's exams:

- **Scaling.** A matrix stretches or squashes every area (or volume) by the same factor, and that factor is $|\det|$. Questions like "the parallelogram of $\mathbf{u}$ and $\mathbf{v}$ has area $10$; what is the area for $3\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - 2\mathbf{v}$?" are one determinant away.
- **Cramer's rule** (quy tắc Cramer). It solves a square linear system with determinants only, one formula per unknown.

This is Part 3 of the series **Determinants**. It assumes Parts 1 and 2.

You will learn to:

- find the **area scale factor** $|\det T|$ of a $2 \times 2$ matrix, and the area of an image region,
- find the area or volume spanned by **new vectors built from old ones**,
- solve a $2 \times 2$ or $3 \times 3$ system with **Cramer's rule**, or find just one unknown,
- write down $D$, $D_x$, $D_y$, $D_z$ correctly, and know what $D = 0$ means.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| linear transformation | phép biến đổi tuyến tính |
| image of a region | ảnh của một miền |
| scale factor | hệ số tỉ lệ |
| parallelepiped, volume | hình hộp, thể tích |
| coefficient matrix | ma trận hệ số |
| right-hand side | vế phải |
| Cramer's rule | quy tắc Cramer |
| unique solution | nghiệm duy nhất |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Area scale factor.** A $2 \times 2$ matrix $T$ moves each point $\mathbf{x}$ to $T\mathbf{x}$. Every region's area is multiplied by $|\det T|$: $\text{Area}(T(D)) = |\det T| \cdot \text{Area}(D)$.
2. **New edges from old.** If new vectors are combinations of $\mathbf{u}$ and $\mathbf{v}$, put the coefficients of each new vector in a column of a matrix $C$. The area is multiplied by $|\det C|$. The same works for volumes in 3D.
3. **Cramer's rule.** For a square system $A\mathbf{x} = \mathbf{b}$ with $D = \det A \neq 0$: each unknown is $x_i = D_i / D$, where $D_i$ is $D$ with column $i$ replaced by $\mathbf{b}$.
4. **One unknown only.** Cramer gives each unknown its own formula, so you can find one unknown without the others.
5. **$D = 0$.** Cramer's rule does not apply. The system has no solution or infinitely many, never exactly one.

---

## The Area Scale Factor

A $2 \times 2$ matrix $T$ moves every point $\mathbf{x}$ of the plane to the point $T\mathbf{x}$. Apply it to every point of a region $D$ (a triangle, a square, a disc) and you get a new region, the **image** $T(D)$.

The image usually has a different shape. But its area changes by a fixed factor:

$$\text{Area}\big(T(D)\big) = |\det T| \cdot \text{Area}(D).$$

So $|\det T|$ is the **area scale factor** of $T$. It is the same for every region.

**Why.** The unit square, with sides $(1, 0)$ and $(0, 1)$, goes to the parallelogram with sides $T(1, 0)$ and $T(0, 1)$. These are the two columns of $T$, so the new area is $|\det T|$ (Part 1). Every region can be filled with tiny squares, and each tiny square is scaled by the same factor.

The sign of $\det T$ tells you whether $T$ **flips** the plane over (negative) or not (positive). The area uses the absolute value.

In 3D, a $3 \times 3$ matrix multiplies every **volume** by $|\det T|$.

---

## Worked Example: The Area of an Image

? A triangle $D$ has vertices $(0, 1)$, $(4, 1)$ and $(1, 6)$. Find the area of its image under $T = \begin{bmatrix} 3 & -2 \\ 1 & 2 \end{bmatrix}$.

**Step:** The rule is $\text{Area}(T(D)) = |\det T| \cdot \text{Area}(D)$. We need two numbers.

**Step:** Area of $D$. The vertices $(0, 1)$ and $(4, 1)$ have the same $y$, so one side is horizontal with length $4$. The third vertex is $6 - 1 = 5$ above it. So $\text{Area}(D) = \tfrac12 \cdot 4 \cdot 5 = 10$.

**Step:** The determinant: $\det T = 3 \cdot 2 - (-2) \cdot 1 = 6 + 2 = 8$.

**Step:** Combine: $\text{Area}(T(D)) = |8| \cdot 10 = 80$.

**Step:** Note that we never computed the image triangle itself. Mapping the three vertices would give the same answer with more work.

**Answer:** The image has area $80$.

---

## Check: The Area Scale Factor

? What is the area scale factor of the transformation with matrix $T = \begin{bmatrix} 4 & -1 \\ 2 & 3 \end{bmatrix}$?

**Answer:** $14$

**Explain:** The area scale factor is $|\det T| = |4 \cdot 3 - (-1) \cdot 2| = |12 + 2| = 14$. Every region's area is multiplied by $14$.

---

## Check: The Area Scale Factor

? A triangle $D$ has vertices $(1, 1)$, $(5, 1)$ and $(1, 4)$. Find the area of its image under $T = \begin{bmatrix} 2 & 5 \\ 1 & -3 \end{bmatrix}$.

**Answer:** $66$

**Explain:** $D$ is a right triangle with legs $5 - 1 = 4$ and $4 - 1 = 3$, so its area is $\tfrac12 \cdot 4 \cdot 3 = 6$. $\det T = -6 - 5 = -11$, and the scale factor is $|-11| = 11$. So the image has area $11 \cdot 6 = 66$. A negative answer would forget the absolute value.

---

## New Edges From Old Ones

A common exam question: *the parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $7$. What is the area of the parallelogram spanned by $2\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - 3\mathbf{v}$?* You do not know $\mathbf{u}$ and $\mathbf{v}$, and you do not need them.

Write each new vector as a combination of the old ones, and put its **coefficients** in a column:

$$2\mathbf{u} + \mathbf{v} \to \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad \mathbf{u} - 3\mathbf{v} \to \begin{bmatrix} 1 \\ -3 \end{bmatrix}, \qquad C = \begin{bmatrix} 2 & 1 \\ 1 & -3 \end{bmatrix}.$$

Then

$$\text{Area}_{\text{new}} = |\det C| \cdot \text{Area}_{\text{old}}.$$

**Why.** In matrix form, $[\,2\mathbf{u} + \mathbf{v}\ \ \mathbf{u} - 3\mathbf{v}\,] = [\,\mathbf{u}\ \ \mathbf{v}\,]\,C$. The product rule gives $\det[\text{new}] = \det[\mathbf{u}\ \mathbf{v}] \cdot \det C$. Take absolute values.

**In 3D**, the same holds for the volume of a parallelepiped: put the coefficients of each of the three new vectors in a column of a $3 \times 3$ matrix $C$.

---

## Worked Example: New Edges From Old Ones

? The parallelepiped spanned by $\mathbf{u}, \mathbf{v}, \mathbf{w}$ has volume $4$. Find the volume of the parallelepiped spanned by $\mathbf{u}$, $\mathbf{v} + \mathbf{w}$ and $2\mathbf{w} - \mathbf{u}$.

**Step:** Write the coefficients of each new vector in terms of $\mathbf{u}, \mathbf{v}, \mathbf{w}$. $\mathbf{u} \to (1, 0, 0)$; $\mathbf{v} + \mathbf{w} \to (0, 1, 1)$; $2\mathbf{w} - \mathbf{u} \to (-1, 0, 2)$.

**Step:** Put them in the columns: $C = \begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 0 \\ 0 & 1 & 2 \end{bmatrix}$.

**Step:** Expand down column 1, which has only the entry $1$: $\det C = 1 \cdot \begin{vmatrix} 1 & 0 \\ 1 & 2 \end{vmatrix} = 2$.

**Step:** Scale the volume: $|\det C| \cdot 4 = 2 \cdot 4 = 8$.

**Step:** Sanity check with Part 2: start from $\mathbf{u}, \mathbf{v}, \mathbf{w}$. Doubling $\mathbf{w}$ doubles the volume. Then adding $\mathbf{w}$-multiples or $\mathbf{u}$-multiples to other edges is "add a multiple of a column", which changes nothing. So the factor is $2$ ✓.

**Answer:** The volume is $8$.

---

## Check: New Edges From Old Ones

? The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $5$. Find the area of the parallelogram spanned by $\mathbf{u} + 2\mathbf{v}$ and $3\mathbf{u} - \mathbf{v}$.

**Answer:** $35$

**Explain:** The coefficient columns are $(1, 2)$ and $(3, -1)$, so $C = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix}$ and $\det C = -1 - 6 = -7$. The area is $|-7| \cdot 5 = 35$.

---

## Check: New Edges From Old Ones

? The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $6$. Which pair of vectors spans a parallelogram of area $0$?

1. $\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - \mathbf{v}$
2. $2\mathbf{u}$ and $3\mathbf{v}$
3. $\mathbf{u} + 2\mathbf{v}$ and $2\mathbf{u} + 4\mathbf{v}$
4. $\mathbf{v}$ and $\mathbf{u}$
5. $\mathbf{u}$ and $\mathbf{u} + \mathbf{v}$

**Correct:** 3

**Explain:** For option 3, $C = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ and $\det C = 4 - 4 = 0$: the second vector is twice the first, so the parallelogram is flat. The other options have $|\det C| = 2, 6, 1, 1$, giving areas $12$, $36$, $6$ and $6$.

---

## Cramer's Rule for $2 \times 2$ Systems

Take a system of two equations in two unknowns:

$$\begin{cases} a_{11}x + a_{12}y = b_1 \\ a_{21}x + a_{22}y = b_2 \end{cases}$$

Build three determinants:

- $D = \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}$, the **coefficient determinant**.
- $D_x$: $D$ with **column 1** (the $x$ coefficients) replaced by the right-hand sides $(b_1, b_2)$.
- $D_y$: $D$ with **column 2** (the $y$ coefficients) replaced by $(b_1, b_2)$.

$$D_x = \begin{vmatrix} b_1 & a_{12} \\ b_2 & a_{22} \end{vmatrix}, \qquad D_y = \begin{vmatrix} a_{11} & b_1 \\ a_{21} & b_2 \end{vmatrix}.$$

**Cramer's rule.** If $D \neq 0$, the system has exactly one solution:

$$x = \frac{D_x}{D}, \qquad y = \frac{D_y}{D}.$$

The rule needs $D \neq 0$, because we divide by $D$. The denominator is the same for both unknowns; only the numerator changes.

---

## Worked Example: Cramer's Rule for a $2 \times 2$ System

? Solve $\begin{cases} 3x + 2y = 8 \\ x - y = 1 \end{cases}$ by Cramer's rule.

**Step:** The coefficient determinant: $D = \begin{vmatrix} 3 & 2 \\ 1 & -1 \end{vmatrix} = -3 - 2 = -5$. It is not $0$, so the rule applies.

**Step:** $D_x$: replace column 1 by the right-hand sides $(8, 1)$: $D_x = \begin{vmatrix} 8 & 2 \\ 1 & -1 \end{vmatrix} = -8 - 2 = -10$.

**Step:** $D_y$: replace column 2 by $(8, 1)$: $D_y = \begin{vmatrix} 3 & 8 \\ 1 & 1 \end{vmatrix} = 3 - 8 = -5$.

**Step:** Divide: $x = \dfrac{-10}{-5} = 2$ and $y = \dfrac{-5}{-5} = 1$.

**Step:** Check in both equations: $3 \cdot 2 + 2 \cdot 1 = 8$ ✓ and $2 - 1 = 1$ ✓.

**Answer:** $x = 2$, $y = 1$.

---

## Check: Cramer's Rule for $2 \times 2$

? Use Cramer's rule on $\begin{cases} 4x - y = 10 \\ x + 2y = 7 \end{cases}$. Find $y$.

**Answer:** $2$

**Explain:** $D = \begin{vmatrix} 4 & -1 \\ 1 & 2 \end{vmatrix} = 8 + 1 = 9$. For $y$, replace column 2 by $(10, 7)$: $D_y = \begin{vmatrix} 4 & 10 \\ 1 & 7 \end{vmatrix} = 28 - 10 = 18$. So $y = \tfrac{18}{9} = 2$. (And $x = D_x / D = \tfrac{20 + 7}{9} = 3$; check: $12 - 2 = 10$ ✓.)

---

## Check: Cramer's Rule for $2 \times 2$

? For the system $\begin{cases} 5x + 2y = 1 \\ 3x - 4y = 6 \end{cases}$, Cramer's rule gives $y = D_y / D$. Enter the $2 \times 2$ matrix whose determinant is $D_y$.

**Answer:** $\begin{pmatrix} 5 & 1 \\ 3 & 6 \end{pmatrix}$

**Explain:** The coefficient matrix is $\begin{bmatrix} 5 & 2 \\ 3 & -4 \end{bmatrix}$. $y$ is the second unknown, so replace **column 2** by the right-hand sides $(1, 6)$ and keep column 1. A common slip is to replace column 1, which gives the matrix of $D_x$.

---

## Cramer's Rule for $3 \times 3$ Systems

The rule is the same for any square system. For three unknowns:

$$x = \frac{D_x}{D}, \qquad y = \frac{D_y}{D}, \qquad z = \frac{D_z}{D}, \qquad D \neq 0,$$

where $D$ is the coefficient determinant and $D_x$, $D_y$, $D_z$ replace column 1, 2 or 3 by the right-hand sides $(b_1, b_2, b_3)$.

In general, for $A\mathbf{x} = \mathbf{b}$ with $A$ an $n \times n$ matrix and $\det A \neq 0$:

$$x_i = \frac{\det A_i}{\det A}, \qquad A_i = A \text{ with column } i \text{ replaced by } \mathbf{b}.$$

Two habits prevent most mistakes:

1. **Write every unknown in every equation**, in the order $x, y, z$. A missing unknown has coefficient $0$, and the $0$ must appear in the matrix.
2. **Change only one column** per determinant. The right-hand sides go in with their signs, in the order of the equations.

Cramer gives each unknown its own formula. So to find **only** $y$, you need just $D$ and $D_y$: two determinants instead of four.

---

## Worked Example: Cramer's Rule for a $3 \times 3$ System

? Solve $\begin{cases} 2x + 2y - z = 13 \\ -2x + 2y - z = 5 \\ x + 2y = 8 \end{cases}$ by Cramer's rule.

**Step:** The third equation has no $z$, so its $z$ coefficient is $0$. Expand along the top row: $D = \begin{vmatrix} 2 & 2 & -1 \\ -2 & 2 & -1 \\ 1 & 2 & 0 \end{vmatrix} = 2(0 + 2) - 2(0 + 1) + (-1)(-4 - 2) = 4 - 2 + 6 = 8 \neq 0$.

**Step:** $D_x$: column 1 becomes $(13, 5, 8)$. $D_x = \begin{vmatrix} 13 & 2 & -1 \\ 5 & 2 & -1 \\ 8 & 2 & 0 \end{vmatrix} = 13(2) - 2(8) + (-1)(10 - 16) = 26 - 16 + 6 = 16$.

**Step:** $D_y$: column 2 becomes $(13, 5, 8)$. $D_y = \begin{vmatrix} 2 & 13 & -1 \\ -2 & 5 & -1 \\ 1 & 8 & 0 \end{vmatrix} = 2(8) - 13(1) + (-1)(-16 - 5) = 16 - 13 + 21 = 24$.

**Step:** $D_z$: column 3 becomes $(13, 5, 8)$. $D_z = \begin{vmatrix} 2 & 2 & 13 \\ -2 & 2 & 5 \\ 1 & 2 & 8 \end{vmatrix} = 2(16 - 10) - 2(-16 - 5) + 13(-4 - 2) = 12 + 42 - 78 = -24$.

**Step:** Divide: $x = \tfrac{16}{8} = 2$, $y = \tfrac{24}{8} = 3$, $z = \tfrac{-24}{8} = -3$. Check the first equation: $4 + 6 + 3 = 13$ ✓.

**Answer:** $x = 2$, $y = 3$, $z = -3$.

---

## Check: Cramer's Rule for $3 \times 3$

? Use Cramer's rule on $\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$ to find only $z$.

**Answer:** $3$

**Explain:** $D = \begin{vmatrix} 1 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & 2 & -1 \end{vmatrix} = 1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = -1 + 3 + 5 = 7$. Replace column 3 by $(6, 3, 2)$: $D_z = \begin{vmatrix} 1 & 1 & 6 \\ 2 & -1 & 3 \\ 1 & 2 & 2 \end{vmatrix} = 1(-2 - 6) - 1(4 - 3) + 6(4 + 1) = -8 - 1 + 30 = 21$. So $z = \tfrac{21}{7} = 3$.

---

## Check: Cramer's Rule for $3 \times 3$

? For the system $\begin{cases} 2x + y = 4 \\ x - z = 1 \\ 3y + z = 2 \end{cases}$, Cramer's rule gives $z = D_z / D$. Enter the $3 \times 3$ matrix whose determinant is $D_z$.

**Answer:** $\begin{pmatrix} 2 & 1 & 4 \\ 1 & 0 & 1 \\ 0 & 3 & 2 \end{pmatrix}$

**Explain:** Write every unknown in every equation: $2x + y + 0z = 4$, $x + 0y - z = 1$, $0x + 3y + z = 2$. The coefficient matrix is $\begin{bmatrix} 2 & 1 & 0 \\ 1 & 0 & -1 \\ 0 & 3 & 1 \end{bmatrix}$. For $z$, replace column 3 by $(4, 1, 2)$. (Then $D = 5$, $D_z = 4$ and $z = \tfrac45$.) Forgetting the zeros shifts entries into the wrong columns.

---

## When $D = 0$

If the coefficient determinant is $D = 0$, Cramer's rule cannot be used: it would divide by $0$.

What does $D = 0$ say about the system? From Part 2, $\det A = 0$ means $A$ is not invertible, and its columns are dependent. Then $A\mathbf{x} = \mathbf{b}$ can **not** have exactly one solution. It has either **no solution** or **infinitely many**. To find out which, use Gaussian elimination.

Summary for a square system $A\mathbf{x} = \mathbf{b}$:

| $\det A$ | Number of solutions |
|---|---|
| $\neq 0$ | exactly one, for every $\mathbf{b}$ (Cramer's rule gives it) |
| $= 0$ | none or infinitely many, depending on $\mathbf{b}$ |

This is why exam questions ask "for which $\lambda$ does the system have a unique solution?": the answer is "for every $\lambda$ with $\det \neq 0$".

**Cramer or elimination?** Cramer's rule is neat for $2 \times 2$ systems, for one unknown of a $3 \times 3$ system, and for systems with letters. For a full $3 \times 3$ or larger system with numbers, Gaussian elimination is usually faster. Use Cramer when the exam asks for it.

---

## Check: When $D = 0$

? For which $\lambda$ does the system $\begin{cases} x + 2y = 3 \\ 3x + \lambda y = 1 \end{cases}$ **fail** to have a unique solution?

**Answer:** $6$

**Explain:** A unique solution exists exactly when $D \neq 0$. $D = \begin{vmatrix} 1 & 2 \\ 3 & \lambda \end{vmatrix} = \lambda - 6$, which is $0$ for $\lambda = 6$. Then the left sides are proportional ($3x + 6y$ is $3 \times (x + 2y)$), but $3 \times 3 = 9 \neq 1$, so the system has no solution at all.

---

## Check: When $D = 0$

? A system of three equations in three unknowns has coefficient determinant $D = 0$. Which statement is true?

1. The system has exactly one solution, $\mathbf{x} = \mathbf{0}$.
2. Cramer's rule gives the solution $x_i = D_i / 0 = 0$.
3. The system always has infinitely many solutions.
4. The system has no solution or infinitely many; elimination decides which.
5. The system always has no solution.

**Correct:** 4

**Explain:** $D = 0$ means the coefficient matrix is not invertible, so there is never exactly one solution. Depending on the right-hand sides, there are none (an inconsistent row like $0 = 1$ appears in elimination) or infinitely many (a free variable appears). Division by $0$ is undefined, so option 2 is meaningless.

---

## Check: The Sign of the Determinant

? A matrix $T$ has $\det T = -4$. Which statement about the transformation $\mathbf{x} \mapsto T\mathbf{x}$ is true?

1. It multiplies every area by $-4$.
2. It multiplies every area by $\tfrac14$.
3. It multiplies every area by $16$.
4. It cannot be used to compute areas, because the determinant is negative.
5. It multiplies every area by $4$ and flips the plane over.

**Correct:** 5

**Explain:** The area scale factor is $|\det T| = 4$. The negative sign means the orientation is reversed: $T$ flips the plane, like a mirror, as well as stretching it. An area is never negative, so option 1 is wrong. $16 = (-4)^2$ would be the factor for $T^2$.

---

## Exam Warm-up

The next checks are from Dr. Tran's sheets and exams. Remember:

1. Scaling questions: write the coefficient matrix $C$ column by column, then use $|\det C|$.
2. Cramer: write all unknowns in every equation (zeros included) before you build $D$.
3. To find one unknown, compute only $D$ and that unknown's $D_i$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #30(b).** The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $10$. What is the area of the parallelogram spanned by $3\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - 2\mathbf{v}$?

**Answer:** $70$

**Explain:** The coefficient columns are $(3, 1)$ and $(1, -2)$, so $C = \begin{bmatrix} 3 & 1 \\ 1 & -2 \end{bmatrix}$ and $\det C = -6 - 1 = -7$. The area is $|-7| \cdot 10 = 70$.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $10\ \text{cm}^2$. What is the area of the parallelogram spanned by $2\mathbf{u}$ and $-2\mathbf{u} + \mathbf{v}$, in $\text{cm}^2$?

**Answer:** $20$

**Explain:** $C = \begin{bmatrix} 2 & -2 \\ 0 & 1 \end{bmatrix}$ (columns $(2, 0)$ and $(-2, 1)$), so $\det C = 2 - 0 = 2$. The area is $2 \cdot 10 = 20\ \text{cm}^2$. The $-2\mathbf{u}$ part does not change the area: adding a multiple of one edge to the other is a shear.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #35(b).** The parallelepiped spanned by $\mathbf{u}, \mathbf{v}, \mathbf{w}$ has volume $10$. What is the volume of the parallelepiped spanned by $\mathbf{u}$, $\mathbf{v}$ and $2\mathbf{w} - 3\mathbf{u} - \mathbf{v}$?

**Answer:** $20$

**Explain:** The coefficient columns are $(1, 0, 0)$, $(0, 1, 0)$ and $(-3, -1, 2)$, so $C = \begin{bmatrix} 1 & 0 & -3 \\ 0 & 1 & -1 \\ 0 & 0 & 2 \end{bmatrix}$. It is upper triangular, so $\det C = 1 \cdot 1 \cdot 2 = 2$. The volume is $2 \cdot 10 = 20$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #33(a).** Use Cramer's rule to solve $\begin{cases} 7x_1 - 2x_2 = 3 \\ 3x_1 + x_2 = 5 \end{cases}$. Find $x_2$.

**Answer:** $2$

**Explain:** $D = \begin{vmatrix} 7 & -2 \\ 3 & 1 \end{vmatrix} = 7 + 6 = 13$. Replace column 2 by $(3, 5)$: $D_2 = \begin{vmatrix} 7 & 3 \\ 3 & 5 \end{vmatrix} = 35 - 9 = 26$. So $x_2 = \tfrac{26}{13} = 2$. (And $x_1 = \tfrac{1}{13}\begin{vmatrix} 3 & -2 \\ 5 & 1 \end{vmatrix} = \tfrac{13}{13} = 1$.)

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #28(a).** Use Cramer's rule to solve $\begin{cases} x_1 + x_2 + 4x_3 = 1 \\ x_3 = 3 \\ 3x_1 - 3x_2 + 5x_3 = 0 \end{cases}$. Find $x_1$.

**Answer:** $-8$

**Explain:** The second equation is $0x_1 + 0x_2 + 1x_3 = 3$. $D = \begin{vmatrix} 1 & 1 & 4 \\ 0 & 0 & 1 \\ 3 & -3 & 5 \end{vmatrix}$; along row 2 only the $1$ at $(2, 3)$ survives, with sign $-$: $D = -\begin{vmatrix} 1 & 1 \\ 3 & -3 \end{vmatrix} = -(-3 - 3) = 6$. $D_1 = \begin{vmatrix} 1 & 1 & 4 \\ 3 & 0 & 1 \\ 0 & -3 & 5 \end{vmatrix} = 1(0 + 3) - 1(15 - 0) + 4(-9 - 0) = 3 - 15 - 36 = -48$. So $x_1 = \tfrac{-48}{6} = -8$.

---

## Check: Exam Warm-up

? **From Algebra Practice Test WS19/20 Q2(c).** Take the system $\begin{cases} x_1 + 2x_2 + x_3 = -3 \\ -2x_1 + x_2 - 2x_3 = 6 \\ 2x_1 + 5x_2 - x_3 = 3 \end{cases}$ (the practice-test system with $\lambda = 1$). Use Cramer's rule to find $x_2$.

**Answer:** $0$

**Explain:** $D = 1(-1 + 10) - 2(2 + 4) + 1(-10 - 2) = 9 - 12 - 12 = -15 \neq 0$. Replace column 2 by $(-3, 6, 3)$: $D_2 = \begin{vmatrix} 1 & -3 & 1 \\ -2 & 6 & -2 \\ 2 & 3 & -1 \end{vmatrix}$. Row 2 $= -2 \times$ row 1, so $D_2 = 0$ and $x_2 = \tfrac{0}{-15} = 0$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Area scale factor:** $\text{Area}(T(D)) = |\det T| \cdot \text{Area}(D)$. In 3D, volumes scale by $|\det T|$.
- **New edges from old:** coefficients of each new vector in a column of $C$; new area (or volume) $= |\det C| \times$ old.
- **Cramer's rule:** if $D = \det A \neq 0$, then $x_i = D_i / D$, with $D_i$ = $D$ with column $i$ replaced by $\mathbf{b}$.
- **Write zeros** for missing unknowns; change **one** column per $D_i$.
- **One unknown:** only $D$ and its $D_i$.
- **$D = 0$:** no unique solution (none or infinitely many). "Unique solution for which $\lambda$?" means $\det \neq 0$.

This completes the series **Determinants**. Practise everything together in **Exam Set: Determinants**, then go on to **The Invertible Matrix Theorem**.

---

## Check: Final

? The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $3$. Let $T = \begin{bmatrix} 1 & 4 \\ 2 & 5 \end{bmatrix}$. What is the area of the parallelogram spanned by $T\mathbf{u}$ and $T\mathbf{v}$?

**Answer:** $9$

**Explain:** $T$ maps the parallelogram of $\mathbf{u}, \mathbf{v}$ onto the parallelogram of $T\mathbf{u}, T\mathbf{v}$. Its area scale factor is $|\det T| = |5 - 8| = 3$. So the new area is $3 \cdot 3 = 9$.

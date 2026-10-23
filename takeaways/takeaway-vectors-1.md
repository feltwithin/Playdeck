## Welcome

This lesson is about **vectors**: lists of numbers that you can add, scale and measure. You will learn to compute the **length** of a vector, the **distance** between two points, the **dot product** of two vectors and the **angle** between them. The exam asks for all of these, and every later topic (linear systems, matrices, vector spaces) is built on vector arithmetic.

The lesson works in $\mathbb{R}^n$, so every rule holds for vectors with any number of components. The examples use $\mathbb{R}^2$ (the plane) and $\mathbb{R}^3$ (space), because there you can picture the arrows.

You will learn to:

- write a vector in the three usual notations and read its **components**,
- add, subtract and scale vectors, and find unknown entries from an equation,
- compute the **length** (norm) of a vector and the **distance** between two points,
- find the **unit vector** in the direction of a vector,
- compute the **dot product**, and use it to test whether two vectors are **orthogonal**,
- find the **angle** between two vectors, and the angle at a corner of a triangle.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| vector, component | vectơ, thành phần (tọa độ) |
| scalar | vô hướng (một số thực) |
| length, norm, magnitude | độ dài, chuẩn |
| distance | khoảng cách |
| unit vector | vectơ đơn vị |
| dot product (inner product) | tích vô hướng |
| orthogonal, perpendicular | trực giao, vuông góc |
| angle between two vectors | góc giữa hai vectơ |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **A vector is a list of numbers.** A vector in $\mathbb{R}^n$ has $n$ components. In $\mathbb{R}^2$ and $\mathbb{R}^3$ you can draw it as an arrow.
2. **Arithmetic.** Add, subtract and scale **one component at a time**. Two vectors are equal only when every component is equal.
3. **Length.** Square the components, add them, take the square root: $|\mathbf{v}| = \sqrt{v_1^2 + \dots + v_n^2}$. The distance between two points is the length of the vector between them.
4. **Unit vector.** Divide a vector by its length. The result has length $1$ and the same direction.
5. **Dot product.** Multiply matching components and add: $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + \dots + a_nb_n$. The result is a **number**, not a vector.
6. **Orthogonal.** Two vectors are perpendicular exactly when their dot product is $0$.
7. **Angle.** $\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}|\,|\mathbf{b}|}$. So the dot product and the two lengths give the angle.

So the lesson has two tools: **component-by-component arithmetic**, and the **dot product**, which gives lengths, right angles and angles.

---

## What a Vector Is

A **vector** in $\mathbb{R}^n$ is an ordered list of $n$ real numbers. Each number is a **component** (or entry). The vector $\mathbf{a} = (7, 3, 5)$ has $3$ components, so it is in $\mathbb{R}^3$.

In $\mathbb{R}^3$, think of $\mathbf{a}$ as an arrow: $7$ steps along the $x$-axis, $3$ along the $y$-axis and $5$ along the $z$-axis. The arrow can start anywhere. Only its steps matter.

Books and exams write the same vector in several ways:

$$\mathbf{a} = \begin{pmatrix} 7 \\ 3 \\ 5 \end{pmatrix} = (7, 3, 5) = \langle 7, 3, 5 \rangle = 7\mathbf{i} + 3\mathbf{j} + 5\mathbf{k} = \vec a.$$

- The **column** form is the one this course uses in matrices. In running text we write it as a row, $(7, 3, 5)$.
- $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$ and $\mathbf{k} = (0, 0, 1)$ are the **standard unit vectors** along the axes. In $\mathbb{R}^n$ they are called $\mathbf{e}_1, \dots, \mathbf{e}_n$.
- A bold letter $\mathbf{a}$ and an arrow $\vec a$ mean the same thing. Dr. Tran's sheets use the arrow.

---

## Check: Notation

? Which column vector is the same as $3\mathbf{i} - \mathbf{k}$?

1. $\begin{pmatrix} 3 \\ -1 \\ 0 \end{pmatrix}$
2. $\begin{pmatrix} 3 \\ 0 \\ -1 \end{pmatrix}$
3. $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$
4. $\begin{pmatrix} 2 \\ 0 \\ 0 \end{pmatrix}$
5. $\begin{pmatrix} -3 \\ 0 \\ 1 \end{pmatrix}$

**Correct:** 2

**Explain:** $3\mathbf{i} - \mathbf{k} = 3(1, 0, 0) + 0(0, 1, 0) - 1(0, 0, 1) = (3, 0, -1)$. There is no $\mathbf{j}$ term, so the middle component is $0$. Option 1 puts $-1$ in the $\mathbf{j}$ place. Option 3 drops the missing component, but a vector in $\mathbb{R}^3$ always has three.

---

## Adding, Subtracting and Scaling

Three rules do all the work. Each one acts **one component at a time**.

- **Addition and subtraction.** Pair up the components in the same position: $(a_1, a_2, a_3) \pm (b_1, b_2, b_3) = (a_1 \pm b_1,\ a_2 \pm b_2,\ a_3 \pm b_3)$. Both vectors must have the same number of components.
- **Scalar multiplication.** A **scalar** is a single real number. Multiply **every** component by it: $k(a_1, a_2, a_3) = (ka_1, ka_2, ka_3)$.
- **Equality.** Two vectors are equal only when every component is equal.

In a longer expression, use the order you use for numbers: **brackets first, then scalar multiples, then sums and differences**. A minus sign in front of a bracket flips every sign inside it: $-(\mathbf{b} - \mathbf{c}) = -\mathbf{b} + \mathbf{c}$.

**Example.** $(5, -2, 3) - (-1, 4, -6) = (5 + 1,\ -2 - 4,\ 3 + 6) = (6, -6, 9)$. Taking away a negative number adds.

---

## Worked Example: Scaling, Then Subtracting

? Let $\mathbf{a} = \begin{pmatrix} 2 \\ -1 \\ 4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 3 \\ 0 \\ -2 \end{pmatrix}$. Find $4\mathbf{a} - 3\mathbf{b}$.

**Step:** Scalar multiples come first. Multiply every component of $\mathbf{a}$ by $4$: $4\mathbf{a} = (8, -4, 16)$.

**Step:** Multiply every component of $\mathbf{b}$ by $3$: $3\mathbf{b} = (9, 0, -6)$.

**Step:** Subtract position by position, always "first minus second":

$$4\mathbf{a} - 3\mathbf{b} = (8 - 9,\ -4 - 0,\ 16 - (-6)) = (-1, -4, 22).$$

**Step:** Check one component by itself. The third should be $4 \cdot 4 - 3 \cdot (-2) = 16 + 6 = 22$. It matches.

**Answer:** $4\mathbf{a} - 3\mathbf{b} = \begin{pmatrix} -1 \\ -4 \\ 22 \end{pmatrix}$

---

## Check: Vector Arithmetic

? Let $\mathbf{p} = \begin{pmatrix} 1 \\ -2 \\ 0 \end{pmatrix}$ and $\mathbf{q} = \begin{pmatrix} -1 \\ 4 \\ 5 \end{pmatrix}$. Find $3\mathbf{p} + 2\mathbf{q}$.

**Answer:** $\begin{pmatrix} 1 \\ 2 \\ 10 \end{pmatrix}$

**Explain:** Scale first: $3\mathbf{p} = (3, -6, 0)$ and $2\mathbf{q} = (-2, 8, 10)$. Then add matching components: $3 - 2 = 1$, $-6 + 8 = 2$ and $0 + 10 = 10$.

---

## Check: Vector Arithmetic

? Let $\mathbf{u} = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $\mathbf{v} = \begin{pmatrix} 5 \\ 0 \\ -2 \end{pmatrix}$ and $\mathbf{w} = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$. Find $2\mathbf{u} - (\mathbf{v} - 3\mathbf{w})$.

**Answer:** $\begin{pmatrix} 0 \\ -1 \\ 10 \end{pmatrix}$

**Explain:** The bracket comes first, and inside it the scalar multiple: $3\mathbf{w} = (3, -3, 6)$, so $\mathbf{v} - 3\mathbf{w} = (5 - 3,\ 0 + 3,\ -2 - 6) = (2, 3, -8)$. Then $2\mathbf{u} = (2, 2, 2)$, and $(2, 2, 2) - (2, 3, -8) = (0, -1, 10)$.

---

## Check: Unknown Entries

? Find $x + y$ if $\begin{pmatrix} x \\ 3 \end{pmatrix} + 2\begin{pmatrix} 1 \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ -1 \end{pmatrix}$.

**Answer:** $1$

**Explain:** The left side is $(x + 2,\ 3 + 2y)$. Two vectors are equal only when every component is equal, so $x + 2 = 5$ and $3 + 2y = -1$. These give $x = 3$ and $y = -2$, so $x + y = 1$.

---

## Arrows: Sums and Parallel Vectors

In $\mathbb{R}^2$ and $\mathbb{R}^3$ the rules have a picture.

- **Sum.** Put the tail of $\mathbf{b}$ at the head of $\mathbf{a}$. The arrow from the tail of $\mathbf{a}$ to the head of $\mathbf{b}$ is $\mathbf{a} + \mathbf{b}$. It is the diagonal of the **parallelogram** with sides $\mathbf{a}$ and $\mathbf{b}$.
- **Scalar multiple.** $k\mathbf{a}$ is $|k|$ times as long as $\mathbf{a}$. For $k > 0$ it points the same way. For $k < 0$ it points the opposite way.
- **Parallel vectors.** Two non-zero vectors are **parallel** when one is a scalar multiple of the other: $\mathbf{b} = k\mathbf{a}$.

To test for parallel vectors, divide matching components. All the ratios must be the same number $k$. For example, $(-1, 2, -3) = -\tfrac12\,(2, -4, 6)$, so these two vectors are parallel and point in opposite directions.

---

## Check: Parallel Vectors

? Which vector is parallel to $\mathbf{a} = (2, -4, 6)$?

1. $(1, -2, 2)$
2. $(4, -8, 10)$
3. $(-2, 4, 6)$
4. $(-1, 2, -3)$
5. $(1, 2, 3)$

**Correct:** 4

**Explain:** A parallel vector is $k\mathbf{a}$ for one number $k$. For option 4 the ratios are $\tfrac{-1}{2} = \tfrac{2}{-4} = \tfrac{-3}{6} = -\tfrac12$, so $(-1, 2, -3) = -\tfrac12\mathbf{a}$. Options 1 and 2 match the first two components but not the third. Option 3 has ratios $-1, -1, 1$, which are not all equal.

---

## Length of a Vector

The **length** of a vector $\mathbf{v}$ is also called its **norm** or **magnitude**. We write it $|\mathbf{v}|$ or $\|\mathbf{v}\|$. It is a single number, never negative.

$$|\mathbf{v}| = \sqrt{v_1^2 + v_2^2 + \dots + v_n^2}.$$

So: square every component, add the squares, take the square root.

**Why.** In $\mathbb{R}^2$ the components are the two short sides of a right triangle, and the arrow is the long side. Pythagoras gives $|\mathbf{v}| = \sqrt{v_1^2 + v_2^2}$. In $\mathbb{R}^3$ you use Pythagoras twice, and the formula gains one more square.

Squaring removes the signs: $(-4)^2 = 4^2 = 16$. Leave a square root in simplest form, for example $\sqrt{75} = \sqrt{25 \cdot 3} = 5\sqrt3$.

---

## Worked Example: A Length

? Find $|\mathbf{a}|$ for $\mathbf{a} = \begin{pmatrix} 1 \\ -4 \\ 6 \end{pmatrix}$.

**Step:** The formula is $|\mathbf{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}$, with $a_1 = 1$, $a_2 = -4$ and $a_3 = 6$.

**Step:** Square each component. Put the negative number in brackets: $1^2 = 1$, $(-4)^2 = 16$ and $6^2 = 36$.

**Step:** Add: $1 + 16 + 36 = 53$.

**Step:** Take the root: $|\mathbf{a}| = \sqrt{53}$. Since $53$ has no square factor, this is the simplest form.

**Step:** Sanity check: the length is never smaller than the largest component in size. $\sqrt{53} \approx 7.3 \ge 6$ ✓.

**Answer:** $|\mathbf{a}| = \sqrt{53}$

---

## Check: Length

? Find $|\mathbf{u}|$ for $\mathbf{u} = \begin{pmatrix} 2 \\ -3 \\ 6 \end{pmatrix}$.

**Answer:** $7$

**Explain:** $2^2 + (-3)^2 + 6^2 = 4 + 9 + 36 = 49$, and $\sqrt{49} = 7$.

---

## Check: Length

? Find the norm of $\mathbf{w} = (1, 2, -2, 4) \in \mathbb{R}^4$.

**Answer:** $5$

**Explain:** The formula works for any number of components. Here there are four squares: $1 + 4 + 4 + 16 = 25$, so $|\mathbf{w}| = \sqrt{25} = 5$.

---

## Distance Between Two Points

A point $A = (a_1, a_2, a_3)$ is a position. The vector **from $A$ to $B$** is written $\overrightarrow{AB}$. Its components are **head minus tail**:

$$\overrightarrow{AB} = B - A = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3).$$

The **distance** between $A$ and $B$ is the length of this vector:

$$d(A, B) = |\overrightarrow{AB}| = \sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2}.$$

The order does not change the distance: $\overrightarrow{BA} = -\overrightarrow{AB}$ has the same squares.

**Example.** For $A(2, 3, -1)$ and $B(5, -1, 3)$: $\overrightarrow{AB} = (3, -4, 4)$, so $d(A, B) = \sqrt{9 + 16 + 16} = \sqrt{41}$.

---

## Check: Distance

? Let $A(-1, 4, 0)$ and $B(3, 1, 12)$. Find the distance between $A$ and $B$.

**Answer:** $13$

**Explain:** Head minus tail: $\overrightarrow{AB} = (3 - (-1),\ 1 - 4,\ 12 - 0) = (4, -3, 12)$. Then $|\overrightarrow{AB}| = \sqrt{16 + 9 + 144} = \sqrt{169} = 13$.

---

## Check: Distance

? Let $A(0, 5, -3)$ and $B(2, 3, 1)$. Find the distance between $A$ and $B$. Give the exact value.

**Answer:** $2\sqrt{6}$

**Explain:** $\overrightarrow{AB} = (2, -2, 4)$, so the distance is $\sqrt{4 + 4 + 16} = \sqrt{24}$. Since $24 = 4 \cdot 6$, this is $2\sqrt6$.

---

## Length of a Multiple, Length of a Sum

Two facts about lengths are used all the time.

- **Scaling.** $|k\mathbf{v}| = |k|\,|\mathbf{v}|$. Scaling by $k$ multiplies the length by the **size** of $k$. A minus sign turns the arrow around but does not change its length. For example, $|-3\mathbf{v}| = 3|\mathbf{v}|$.
- **Sums.** In general $|\mathbf{a} + \mathbf{b}| \ne |\mathbf{a}| + |\mathbf{b}|$. Lengths do not add. To find $|\mathbf{a} + \mathbf{b}|$, first compute the vector $\mathbf{a} + \mathbf{b}$, then its length.

**Example.** $\mathbf{a} = (3, 0)$ and $\mathbf{b} = (0, 4)$ have lengths $3$ and $4$. But $\mathbf{a} + \mathbf{b} = (3, 4)$ has length $5$, not $7$.

---

## Check: Length of a Multiple

? A vector $\mathbf{v}$ has length $4$. What is the length of $-3\mathbf{v}$?

1. $-12$
2. $7$
3. $1$
4. $36$
5. $12$

**Correct:** 5

**Explain:** $|-3\mathbf{v}| = |-3| \cdot |\mathbf{v}| = 3 \cdot 4 = 12$. A length is never negative, so option 1 is impossible: the minus sign only reverses the direction. Option 2 adds $3$ and $4$ instead of multiplying them.

---

## Unit Vectors

A **unit vector** is a vector of length exactly $1$. It carries only a direction.

Every non-zero vector $\mathbf{v}$ has one unit vector in the same direction. Divide $\mathbf{v}$ by its own length:

$$\mathbf{u} = \frac{\mathbf{v}}{|\mathbf{v}|} = \frac{1}{|\mathbf{v}|}\,\mathbf{v}.$$

**Why it works.** By the scaling rule, $|\mathbf{u}| = \dfrac{1}{|\mathbf{v}|} \cdot |\mathbf{v}| = 1$. The factor $\dfrac{1}{|\mathbf{v}|}$ is positive, so the direction does not change. This step is called **normalizing** $\mathbf{v}$.

The recipe has two stages: (1) find $|\mathbf{v}|$, (2) divide **every** component by it. To check the answer, the squares of the components of $\mathbf{u}$ must add up to $1$.

The question "is $\mathbf{x}$ a unit vector?" means "is $|\mathbf{x}| = 1$?". Since $|\mathbf{x}| = 1$ exactly when $|\mathbf{x}|^2 = 1$, you can test the sum of squares and skip the root.

---

## Worked Example: A Unit Vector

? Find the unit vector in the direction of $\mathbf{v} = \begin{pmatrix} 6 \\ -2 \\ 3 \end{pmatrix}$.

**Step:** Stage 1, the length: $|\mathbf{v}| = \sqrt{36 + 4 + 9} = \sqrt{49} = 7$.

**Step:** Stage 2, divide every component by $7$:

$$\mathbf{u} = \frac{1}{7}\begin{pmatrix} 6 \\ -2 \\ 3 \end{pmatrix} = \begin{pmatrix} 6/7 \\ -2/7 \\ 3/7 \end{pmatrix}.$$

**Step:** The signs stay as they are, because we divided by a positive number.

**Step:** Check: $\dfrac{36}{49} + \dfrac{4}{49} + \dfrac{9}{49} = \dfrac{49}{49} = 1$ ✓.

**Answer:** $\mathbf{u} = \left(\tfrac67, -\tfrac27, \tfrac37\right)$

---

## Check: Unit Vector

? Find the unit vector in the direction of $\mathbf{v} = \begin{pmatrix} 2 \\ -2 \\ 1 \end{pmatrix}$.

**Answer:** $\begin{pmatrix} \frac{2}{3} \\ -\frac{2}{3} \\ \frac{1}{3} \end{pmatrix}$

**Explain:** The length is $\sqrt{4 + 4 + 1} = 3$. Divide every component by $3$: $\left(\tfrac23, -\tfrac23, \tfrac13\right)$. Check: $\tfrac{4 + 4 + 1}{9} = 1$.

---

## Check: Unit Vector

? The vector $\mathbf{x} = \left(\tfrac12,\ a,\ \tfrac12\right)$ is a unit vector and $a > 0$. Find $a$.

**Answer:** $\frac{\sqrt{2}}{2}$

**Explain:** A unit vector has $|\mathbf{x}|^2 = 1$, so $\tfrac14 + a^2 + \tfrac14 = 1$. This gives $a^2 = \tfrac12$, so $a = \pm\tfrac{1}{\sqrt2} = \pm\tfrac{\sqrt2}{2}$. The question asks for $a > 0$, so $a = \tfrac{\sqrt2}{2} \approx 0.707$. Without that condition there would be two answers.

---

## The Dot Product

The **dot product** (also called the **inner product** or scalar product) of two vectors with the same number of components is

$$\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + \dots + a_nb_n.$$

Multiply the components in matching positions, then add all the products. The result is a **number**, not a vector.

**Example.** $(3, -5, 2) \cdot (4, 6, 7) = 12 - 30 + 14 = -4$.

The dot product follows rules that look like ordinary multiplication:

- $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$ (order does not matter),
- $\mathbf{a} \cdot (\mathbf{b} + \mathbf{c}) = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}$ (brackets expand),
- $(k\mathbf{a}) \cdot \mathbf{b} = k\,(\mathbf{a} \cdot \mathbf{b})$ (scalars move out),
- $\mathbf{v} \cdot \mathbf{v} = v_1^2 + \dots + v_n^2 = |\mathbf{v}|^2$ (a vector dotted with itself is its squared length).

---

## Check: Dot Product

? Let $\mathbf{a} = \begin{pmatrix} 5 \\ -1 \\ 2 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 3 \\ 4 \\ -6 \end{pmatrix}$. Find $\mathbf{a} \cdot \mathbf{b}$.

**Answer:** $-1$

**Explain:** Multiply matching components: $5 \cdot 3 = 15$, $(-1) \cdot 4 = -4$ and $2 \cdot (-6) = -12$. Add: $15 - 4 - 12 = -1$.

---

## Check: Dot Product

? Find the inner product of $\mathbf{a} = (1, 0, -2, 3)$ and $\mathbf{b} = (2, 5, 1, -1)$ in $\mathbb{R}^4$.

**Answer:** $-3$

**Explain:** There are four products: $1 \cdot 2 = 2$, $0 \cdot 5 = 0$, $(-2) \cdot 1 = -2$ and $3 \cdot (-1) = -3$. Their sum is $2 + 0 - 2 - 3 = -3$.

---

## Expanding $|\mathbf{a} + \mathbf{b}|^2$

The rule $|\mathbf{v}|^2 = \mathbf{v} \cdot \mathbf{v}$ lets you expand squared lengths like brackets:

$$|\mathbf{a} + \mathbf{b}|^2 = (\mathbf{a} + \mathbf{b}) \cdot (\mathbf{a} + \mathbf{b}) = |\mathbf{a}|^2 + 2\,\mathbf{a} \cdot \mathbf{b} + |\mathbf{b}|^2.$$

The middle term is $2\,\mathbf{a} \cdot \mathbf{b}$ because $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$. In the same way,

$$|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 - 2\,\mathbf{a} \cdot \mathbf{b} + |\mathbf{b}|^2.$$

So you can find the length of a sum from the two lengths and the dot product, without the components. Exam questions also ask you to **prove** identities with these two expansions: add or subtract them, and see which terms cancel.

---

## Check: Expanding a Squared Length

? The vectors $\mathbf{a}$ and $\mathbf{b}$ have $|\mathbf{a}| = 3$, $|\mathbf{b}| = 2$ and $\mathbf{a} \cdot \mathbf{b} = 1$. Find $|\mathbf{a} + \mathbf{b}|^2$.

**Answer:** $15$

**Explain:** Expand: $|\mathbf{a} + \mathbf{b}|^2 = |\mathbf{a}|^2 + 2\,\mathbf{a} \cdot \mathbf{b} + |\mathbf{b}|^2 = 9 + 2 + 4 = 15$. A common slip is to forget the middle term and answer $13$. Another is to add the lengths first: $(3 + 2)^2 = 25$ is wrong, because lengths do not add.

---

## Orthogonal Vectors

The dot product has a second formula, with lengths and the angle $\theta$ between the vectors:

$$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\theta.$$

If $\theta = 90^\circ$, then $\cos\theta = 0$, so $\mathbf{a} \cdot \mathbf{b} = 0$. The reverse also holds for non-zero vectors. So:

$$\mathbf{a} \perp \mathbf{b} \iff \mathbf{a} \cdot \mathbf{b} = 0.$$

Vectors with dot product $0$ are called **orthogonal** (perpendicular). This turns "perpendicular" into an equation. If a vector has an unknown entry, write out the dot product with the unknown inside, set it equal to $0$, and solve.

---

## Worked Example: Making Two Vectors Orthogonal

? Let $\mathbf{a} = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -4 \\ 6 \\ t \end{pmatrix}$. Find $t$ so that $\mathbf{a} \perp \mathbf{b}$.

**Step:** Perpendicular means $\mathbf{a} \cdot \mathbf{b} = 0$.

**Step:** Compute the dot product with $t$ left in: $3(-4) + (-1)(6) + 2t = -12 - 6 + 2t = 2t - 18$.

**Step:** Set it to zero: $2t - 18 = 0$, so $t = 9$.

**Step:** Check: with $\mathbf{b} = (-4, 6, 9)$, $\mathbf{a} \cdot \mathbf{b} = -12 - 6 + 18 = 0$ ✓.

**Answer:** $t = 9$

---

## Check: Orthogonal Vectors

? Let $\mathbf{u} = \begin{pmatrix} 2 \\ t \\ -1 \end{pmatrix}$ and $\mathbf{v} = \begin{pmatrix} 5 \\ 3 \\ t \end{pmatrix}$. Find $t$ so that $\mathbf{u} \perp \mathbf{v}$.

**Answer:** $-5$

**Explain:** The unknown is in both vectors: $\mathbf{u} \cdot \mathbf{v} = 2 \cdot 5 + t \cdot 3 + (-1) \cdot t = 10 + 3t - t = 10 + 2t$. Setting $10 + 2t = 0$ gives $t = -5$. Check: $(2, -5, -1) \cdot (5, 3, -5) = 10 - 15 + 5 = 0$.

---

## Check: Orthogonal Vectors

? Let $\mathbf{u} = (1, 2, -1)$, $\mathbf{v} = (3, -1, 1)$ and $\mathbf{w} = (1, 1, 3)$. Which pairs are orthogonal?

1. Only $\mathbf{u}$ and $\mathbf{v}$
2. Only $\mathbf{u}$ and $\mathbf{w}$
3. $\mathbf{u}$ and $\mathbf{v}$, and also $\mathbf{u}$ and $\mathbf{w}$
4. All three pairs
5. No pair

**Correct:** 3

**Explain:** Test all three pairs. $\mathbf{u} \cdot \mathbf{v} = 3 - 2 - 1 = 0$, orthogonal. $\mathbf{u} \cdot \mathbf{w} = 1 + 2 - 3 = 0$, orthogonal. $\mathbf{v} \cdot \mathbf{w} = 3 - 1 + 3 = 5 \ne 0$, not orthogonal. So two pairs are orthogonal. Stopping after the first pair gives option 1.

---

## The Angle Between Two Vectors

Put two vectors tail to tail. The **angle** $\theta$ between them is the opening, always between $0^\circ$ and $180^\circ$. Solve the second dot-product formula for $\theta$:

$$\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}|\,|\mathbf{b}|}, \qquad \theta = \arccos\left(\frac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}|\,|\mathbf{b}|}\right).$$

So the recipe needs three numbers: the dot product and the two lengths. Then press $\cos^{-1}$ on the calculator (in degree mode).

The **sign** of the dot product tells you the type of angle before you compute it:

| $\mathbf{a} \cdot \mathbf{b}$ | angle |
|---|---|
| positive | acute ($\theta < 90^\circ$) |
| zero | right ($\theta = 90^\circ$) |
| negative | obtuse ($\theta > 90^\circ$) |

---

## Worked Example: An Angle

? Find the angle between $\mathbf{a} = (1, -2, 3)$ and $\mathbf{b} = (4, 0, -2)$, to $1$ decimal place.

**Step:** The dot product: $\mathbf{a} \cdot \mathbf{b} = 4 + 0 - 6 = -2$. It is negative, so the angle is obtuse.

**Step:** The lengths: $|\mathbf{a}| = \sqrt{1 + 4 + 9} = \sqrt{14}$ and $|\mathbf{b}| = \sqrt{16 + 0 + 4} = \sqrt{20}$.

**Step:** Put them in the formula: $\cos\theta = \dfrac{-2}{\sqrt{14}\,\sqrt{20}} = \dfrac{-2}{\sqrt{280}} \approx -0.1195$.

**Step:** Undo the cosine: $\theta = \arccos(-0.1195) \approx 96.9^\circ$. This is just over $90^\circ$, as the small negative dot product predicted.

**Answer:** $\theta \approx 96.9^\circ$

---

## Check: Angle

? Find the angle between $\mathbf{a} = (1, 0, -1)$ and $\mathbf{b} = (-1, 1, 0)$, in degrees.

**Answer:** $120$

**Tolerance:** 0.1

**Explain:** $\mathbf{a} \cdot \mathbf{b} = -1 + 0 + 0 = -1$, and both lengths are $\sqrt2$. So $\cos\theta = \dfrac{-1}{\sqrt2\,\sqrt2} = -\dfrac12$, and $\theta = 120^\circ$. The negative dot product means an obtuse angle, so $60^\circ$ cannot be right.

---

## Check: Angle

? Find the angle between $\mathbf{a} = (1, 2, 2)$ and $\mathbf{b} = (2, -1, 2)$, in degrees, to $1$ decimal place.

**Answer:** $63.6$

**Tolerance:** 0.1

**Explain:** $\mathbf{a} \cdot \mathbf{b} = 2 - 2 + 4 = 4$, and both lengths are $\sqrt{1 + 4 + 4} = 3$. So $\cos\theta = \dfrac{4}{9} \approx 0.4444$, and $\theta = \arccos(0.4444) \approx 63.6^\circ$.

---

## The Angle at a Corner of a Triangle

A question may give three points $A$, $B$, $C$ and ask for the angle **at** one of them. For the angle at $A$ (written $\angle BAC$), use the two sides that **leave** $A$:

$$\overrightarrow{AB} = B - A, \qquad \overrightarrow{AC} = C - A.$$

Then use the angle formula with these two vectors. The vertex in the middle of the name ($A$ in $\angle BAC$) is the tail of both vectors.

A common slip is to use $\overrightarrow{AB}$ and $\overrightarrow{CA}$. One vector then points **into** the corner, and you get $180^\circ - \theta$ instead of $\theta$.

---

## Worked Example: The Angle at a Corner

? Find $\angle BAC$ for $A(1, 0, 2)$, $B(3, 1, 1)$ and $C(2, 4, 3)$, to $1$ decimal place.

**Step:** Both vectors start at the corner $A$: $\overrightarrow{AB} = (2, 1, -1)$ and $\overrightarrow{AC} = (1, 4, 1)$.

**Step:** The dot product: $\overrightarrow{AB} \cdot \overrightarrow{AC} = 2 + 4 - 1 = 5$.

**Step:** The lengths: $|\overrightarrow{AB}| = \sqrt{4 + 1 + 1} = \sqrt6$ and $|\overrightarrow{AC}| = \sqrt{1 + 16 + 1} = \sqrt{18}$.

**Step:** $\cos\theta = \dfrac{5}{\sqrt6\,\sqrt{18}} = \dfrac{5}{\sqrt{108}} \approx 0.4811$, so $\theta \approx 61.2^\circ$.

**Answer:** $\angle BAC \approx 61.2^\circ$

---

## Check: The Angle at a Corner

? Find $\angle BAC$ for $A(0, 1, 1)$, $B(2, 1, 3)$ and $C(1, -1, 3)$, in degrees.

**Answer:** $45$

**Tolerance:** 0.1

**Explain:** From the corner $A$: $\overrightarrow{AB} = (2, 0, 2)$ and $\overrightarrow{AC} = (1, -2, 2)$. The dot product is $2 + 0 + 4 = 6$. The lengths are $\sqrt8 = 2\sqrt2$ and $3$. So $\cos\theta = \dfrac{6}{6\sqrt2} = \dfrac{1}{\sqrt2}$, and $\theta = 45^\circ$.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets and past papers. They use exactly the skills of this lesson, with less help in the question. Before you start each one, decide which tool it needs:

1. **Component arithmetic**: sums, multiples, unknown entries.
2. **Length**: $|\mathbf{v}|^2$ is the sum of the squares. A condition on a length is an equation in the squares.
3. **Dot product**: perpendicular means $\mathbf{a} \cdot \mathbf{b} = 0$; angles use $\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #5.** Let $\vec a = (-2, 3, 1)^T$, $\vec b = (0, -1, 4)^T$ and $\vec c = (6, -1, 2)^T$. Compute $\vec y = 5(\vec b - 3\vec a) - 2\vec c$.

**Answer:** $\begin{pmatrix} 18 \\ -48 \\ 1 \end{pmatrix}$

**Explain:** The bracket first: $3\vec a = (-6, 9, 3)$, so $\vec b - 3\vec a = (0 + 6,\ -1 - 9,\ 4 - 3) = (6, -10, 1)$. Scale it: $5(6, -10, 1) = (30, -50, 5)$. Then $2\vec c = (12, -2, 4)$, and $(30, -50, 5) - (12, -2, 4) = (18, -48, 1)$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #12.** Let $\vec a = (2, 1, -c)^T$ and $\vec b = (4, -3, 2)^T$. For which $c$ is $|\vec a - \vec b| = \sqrt{29}$?

1. $c = 1$ or $c = -5$
2. $c = -1$ or $c = 5$
3. Only $c = 1$
4. $c = 3$ or $c = -3$
5. No value of $c$

**Correct:** 1

**Explain:** $\vec a - \vec b = (2 - 4,\ 1 + 3,\ -c - 2) = (-2, 4, -c - 2)$. Square the length condition: $4 + 16 + (c + 2)^2 = 29$, so $(c + 2)^2 = 9$. Then $c + 2 = 3$ or $c + 2 = -3$, which gives $c = 1$ or $c = -5$. Option 2 comes from the sign slip $(c - 2)^2 = 9$. Option 3 forgets the negative root.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #3.** For which $a$ is $\vec x = \left(\tfrac13,\ a,\ \tfrac13\right)^T$ a unit vector?

1. $a = \tfrac13$
2. $a = \pm\tfrac79$
3. $a = \tfrac{\sqrt7}{3}$ only
4. $a = \pm\tfrac{\sqrt7}{3}$
5. $a = \pm\tfrac13$

**Correct:** 4

**Explain:** A unit vector has $|\vec x|^2 = 1$: $\tfrac19 + a^2 + \tfrac19 = 1$, so $a^2 = \tfrac79$. Taking the root gives $a = \pm\tfrac{\sqrt7}{3}$. Both signs work, because $a$ is squared. Option 2 forgets the square root. Option 3 drops the negative solution.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** Find $\lambda$ so that the vectors $(1, 2, 3, 4)$ and $(1 - \lambda,\ 2 - \lambda,\ 3 - \lambda,\ 4 - \lambda)$ are perpendicular.

**Answer:** $3$

**Explain:** Perpendicular means the dot product is $0$: $1(1 - \lambda) + 2(2 - \lambda) + 3(3 - \lambda) + 4(4 - \lambda) = (1 + 4 + 9 + 16) - \lambda(1 + 2 + 3 + 4) = 30 - 10\lambda$. So $30 - 10\lambda = 0$ and $\lambda = 3$. Check: $(1, 2, 3, 4) \cdot (-2, -1, 0, 1) = -2 - 2 + 0 + 4 = 0$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #15.** Let $A = (1, 1, 1)$, $B = (2, 2, 1)$ and $C = (2, 1, 2)$. Find the angle $\angle ABC$ (the angle at $B$), in degrees.

**Answer:** $60$

**Tolerance:** 0.1

**Explain:** The corner is $B$, so both vectors leave $B$: $\overrightarrow{BA} = A - B = (-1, -1, 0)$ and $\overrightarrow{BC} = C - B = (0, -1, 1)$. The dot product is $0 + 1 + 0 = 1$, and both lengths are $\sqrt2$. So $\cos\theta = \tfrac12$ and $\theta = 60^\circ$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Notation:** $(a_1, a_2, a_3) = a_1\mathbf{i} + a_2\mathbf{j} + a_3\mathbf{k} = \vec a$, a column in matrices.
- **Arithmetic:** add, subtract and scale **component by component**. Brackets, then scalar multiples, then sums. Equal vectors have equal components.
- **Parallel:** $\mathbf{b} = k\mathbf{a}$; all component ratios equal the same $k$.
- **Length:** $|\mathbf{v}| = \sqrt{v_1^2 + \dots + v_n^2}$. $|k\mathbf{v}| = |k||\mathbf{v}|$. Lengths do not add.
- **Distance:** $\overrightarrow{AB} = B - A$ (head minus tail), $d(A, B) = |\overrightarrow{AB}|$.
- **Unit vector:** $\mathbf{u} = \mathbf{v} / |\mathbf{v}|$. "Unit" means $|\mathbf{x}|^2 = 1$.
- **Dot product:** $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + \dots + a_nb_n$, a number. $\mathbf{v} \cdot \mathbf{v} = |\mathbf{v}|^2$.
- **Expansions:** $|\mathbf{a} \pm \mathbf{b}|^2 = |\mathbf{a}|^2 \pm 2\,\mathbf{a} \cdot \mathbf{b} + |\mathbf{b}|^2$.
- **Orthogonal:** $\mathbf{a} \perp \mathbf{b} \iff \mathbf{a} \cdot \mathbf{b} = 0$. With an unknown: dot product $= 0$, solve.
- **Angle:** $\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$, $0^\circ \le \theta \le 180^\circ$. At a corner $A$: use $\overrightarrow{AB}$ and $\overrightarrow{AC}$.

Next up: **Vectors, Part 2: Direction, Components and the Cross Product.** It finds a vector from its length and direction in the plane, and uses the cross product to compute areas in space.

---

## Check: Final

? Let $\mathbf{a} = (1, 2, 2)$ and $\mathbf{b} = (2, -2, 1)$. Which statement is true?

1. $|\mathbf{a}| = 5$ and the angle between $\mathbf{a}$ and $\mathbf{b}$ is acute.
2. $\mathbf{a} \cdot \mathbf{b} = (2, -4, 2)$, so the vectors are not orthogonal.
3. $\mathbf{a}$ and $\mathbf{b}$ are parallel, because they have the same length.
4. $|\mathbf{a} + \mathbf{b}| = |\mathbf{a}| + |\mathbf{b}| = 6$.
5. $|\mathbf{a}| = |\mathbf{b}| = 3$ and $\mathbf{a} \perp \mathbf{b}$.

**Correct:** 5

**Explain:** $|\mathbf{a}| = \sqrt{1 + 4 + 4} = 3$ and $|\mathbf{b}| = \sqrt{4 + 4 + 1} = 3$. The dot product is $2 - 4 + 2 = 0$, so the vectors are orthogonal. Option 2 multiplies the components but forgets to add: a dot product is a number. Option 3 confuses length with direction. Option 4 adds lengths: in fact $\mathbf{a} + \mathbf{b} = (3, 0, 3)$ has length $\sqrt{18} = 3\sqrt2 \approx 4.24$.

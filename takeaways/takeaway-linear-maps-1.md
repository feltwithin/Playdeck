## Welcome

So far a matrix $A$ was a table of numbers. From now on we also read it as a **function**: it takes a vector $\mathbf{x}$ and returns the vector $A\mathbf{x}$. Functions of this kind are called **linear maps** or **linear transformations** (ánh xạ tuyến tính). They are the main object of the last chapter of Dr. Tran's course and of the exercise sheet "Linear Maps", and the exams ask the same things every year: is this map linear? What is its matrix? What is $T(\mathbf{v})$?

This is Part 1 of a four-part series:

- **Part 1** (this lesson): what a linear map is, and its standard matrix.
- **Part 2**: rotations, reflections and doing one map after another.
- **Part 3**: kernel, image and the rank–nullity theorem for maps.
- **Part 4**: linear maps between other vector spaces (polynomials, matrices).

You need: vectors in $\mathbb{R}^n$, matrix times vector, and the set language of the first sets lesson ("for all", counterexamples).

You will learn to:

- read the notation $T : \mathbb{R}^n \to \mathbb{R}^m$ and compute images,
- decide whether a map is linear: prove it with letters, or disprove it with one counterexample,
- use linearity to find $T(\mathbf{v})$ from the images of other vectors,
- find the **standard matrix** of a linear map from the images of $\mathbf{e}_1, \dots, \mathbf{e}_n$, from a formula, or from the images of other vectors.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| map, transformation | ánh xạ, phép biến đổi |
| linear map | ánh xạ tuyến tính |
| domain, codomain | tập nguồn (miền xác định), tập đích |
| image of a vector | ảnh của một vectơ |
| additive, homogeneous | cộng tính, thuần nhất |
| standard basis | cơ sở chính tắc |
| standard matrix | ma trận chính tắc |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Maps.** $T : \mathbb{R}^n \to \mathbb{R}^m$ takes each vector $\mathbf{x}$ of $\mathbb{R}^n$ to a vector $T(\mathbf{x})$ of $\mathbb{R}^m$, its **image**.
2. **Linear.** $T$ is linear when $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ and $T(c\mathbf{u}) = cT(\mathbf{u})$ for all vectors and numbers. Then $T(\mathbf{0}) = \mathbf{0}$.
3. **Testing.** Prove linearity with letters. Disprove it with **one** counterexample. Quick test for formula maps: every output entry must be a sum of constant multiples of the inputs, with no constant term and no products, powers, roots or absolute values.
4. **Images from images.** Linearity gives $T(a\mathbf{u} + b\mathbf{v}) = aT(\mathbf{u}) + bT(\mathbf{v})$.
5. **The standard matrix.** Every linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ is $T(\mathbf{x}) = A\mathbf{x}$ for one $m \times n$ matrix $A = [\,T(\mathbf{e}_1)\ \cdots\ T(\mathbf{e}_n)\,]$. And every matrix gives a linear map.

---

## Maps From $\mathbb{R}^n$ to $\mathbb{R}^m$

A **map** (or **transformation**) $T$ takes a vector as input and returns a vector as output. We write

$$T : \mathbb{R}^n \to \mathbb{R}^m$$

to say: the inputs are vectors of $\mathbb{R}^n$ (the **domain**), and the outputs are vectors of $\mathbb{R}^m$ (the **codomain**). The output $T(\mathbf{x})$ is the **image** of $\mathbf{x}$.

**Example.** $T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (x + y,\ 2y)$. To find the image of $(-1, 3)$, put $x = -1$ and $y = 3$ into the formula:

$$T(-1, 3) = (-1 + 3,\ 2 \cdot 3) = (2, 6).$$

The two numbers $n$ and $m$ can be different. $T(x, y, z) = (x - z,\ 4y)$ is a map $\mathbb{R}^3 \to \mathbb{R}^2$: three numbers go in, two come out. A map can also return a single number, as $T(x, y) = 2x - y$, a map $\mathbb{R}^2 \to \mathbb{R}$.

Vectors are written as rows $(x, y)$ or as columns $\begin{bmatrix} x \\ y \end{bmatrix}$; the meaning is the same. For matrix products we use columns.

---

## Check: Maps From $\mathbb{R}^n$ to $\mathbb{R}^m$

? Let $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (2x - y,\ y + 3z)$. Find $T(1, -2, 4)$ as a column vector.

**Answer:** $\begin{pmatrix} 4 \\ 10 \end{pmatrix}$

**Explain:** Put $x = 1$, $y = -2$, $z = 4$: the first entry is $2(1) - (-2) = 4$, and the second is $-2 + 3(4) = 10$. So $T(1, -2, 4) = (4, 10)$, a vector of $\mathbb{R}^2$.

---

## Linear Maps

A map $T : \mathbb{R}^n \to \mathbb{R}^m$ is **linear** if it respects the two vector operations:

1. **Additive:** $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ for all $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$.
2. **Homogeneous:** $T(c\,\mathbf{u}) = c\,T(\mathbf{u})$ for all $\mathbf{u} \in \mathbb{R}^n$ and all $c \in \mathbb{R}$.

In words: adding the inputs adds the outputs, and scaling the input scales the output.

Two consequences:

- **$T(\mathbf{0}) = \mathbf{0}$.** Take $c = 0$ in property 2: $T(\mathbf{0}) = T(0\,\mathbf{u}) = 0\,T(\mathbf{u}) = \mathbf{0}$. So a map with $T(\mathbf{0}) \neq \mathbf{0}$ is **never** linear. This is the quickest test.
- **Combinations.** Together the two properties give $T(a\mathbf{u} + b\mathbf{v}) = aT(\mathbf{u}) + bT(\mathbf{v})$, and the same for longer combinations.

Both properties say "**for all**". So, as in the first sets lesson:

- **To prove** linearity, use letters: arbitrary $\mathbf{u} = (u_1, \dots)$, $\mathbf{v} = (v_1, \dots)$ and $c$.
- **To disprove** it, give **one** concrete counterexample with numbers.

---

## Worked Example: Proving a Map Is Linear

? Show that $T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (3x - y,\ x + 2y)$, is linear.

**Step:** Take arbitrary vectors $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$. Then $\mathbf{u} + \mathbf{v} = (u_1 + v_1,\ u_2 + v_2)$.

**Step:** Additivity. Put $\mathbf{u} + \mathbf{v}$ into the formula: $T(\mathbf{u} + \mathbf{v}) = \big(3(u_1 + v_1) - (u_2 + v_2),\ (u_1 + v_1) + 2(u_2 + v_2)\big)$.

**Step:** Regroup each entry into a $\mathbf{u}$-part and a $\mathbf{v}$-part: $= \big((3u_1 - u_2) + (3v_1 - v_2),\ (u_1 + 2u_2) + (v_1 + 2v_2)\big) = T(\mathbf{u}) + T(\mathbf{v})$ ✓.

**Step:** Homogeneity. For any $c$: $T(c\mathbf{u}) = T(cu_1, cu_2) = (3cu_1 - cu_2,\ cu_1 + 2cu_2) = c\,(3u_1 - u_2,\ u_1 + 2u_2) = c\,T(\mathbf{u})$ ✓.

**Step:** Both properties hold for **arbitrary** $\mathbf{u}$, $\mathbf{v}$ and $c$, so $T$ is linear. (Checking only one pair of numeric vectors would prove nothing.)

**Answer:** $T$ is additive and homogeneous, so it is linear.

---

## Spotting a Map That Is Not Linear

For maps given by a formula in the coordinates, there is a quick rule:

> $T$ is linear exactly when **every output entry is a sum of constant multiples of the inputs**, such as $3x - 2y + z$ or $\sqrt2\,x$, with **no constant term**.

Anything else breaks linearity. Typical culprits and a counterexample for each:

| Culprit | Example | Counterexample |
|---|---|---|
| constant term | $(x, y - 1)$ | $T(\mathbf{0}) = (0, -1) \neq \mathbf{0}$ |
| product of inputs | $xy$ | $T(2, 2) = 4$, but $2\,T(1, 1) = 2$ |
| power | $x^2$ | $T(2) = 4$, but $2\,T(1) = 2$ |
| absolute value | $\lvert x \rvert$ | $T(-1) = 1$, but $-1 \cdot T(1) = -1$ |
| max or min | $\max\{x, y\}$ | $T(1, 1) = 1$, but $T(1, 0) + T(0, 1) = 2$ |
| constant output | $(0, 1)$ | $T(\mathbf{0}) = (0, 1) \neq \mathbf{0}$ |

The counterexample must use the property honestly: compute **both sides** with actual numbers and show they differ. On an exam, write which property fails and the numbers.

A translation $T(\mathbf{v}) = \mathbf{v} + (1, 1)$ moves every vector, including $\mathbf{0}$, so it is not linear.

---

## Check: Linear or Not?

? Which map $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear?

1. $T(x, y) = (x + 1,\ y)$
2. $T(x, y) = (x^2,\ y)$
3. $T(x, y) = (\lvert x \rvert,\ y)$
4. $T(x, y) = (xy,\ x)$
5. $T(x, y) = (2x - y,\ 0)$

**Correct:** 5

**Explain:** Each entry of option 5 is a sum of constant multiples of $x$ and $y$ ($0 = 0x + 0y$ is allowed), so it is linear. Option 1 has $T(\mathbf{0}) = (1, 0) \neq \mathbf{0}$. Option 2 fails homogeneity: $T(2, 0) = (4, 0)$, but $2\,T(1, 0) = (2, 0)$. Option 3 fails with $c = -1$: $T(-1, 0) = (1, 0)$, but $-T(1, 0) = (-1, 0)$. Option 4 has a product: $T(2, 2) = (4, 2)$, but $2\,T(1, 1) = (2, 2)$.

---

## Check: Linear or Not?

? Let $T(x, y) = \max\{x, y\}$. Which is a **valid** counterexample showing that $T$ is not linear?

1. $T(1, 1) = 1$, so $T$ is not linear.
2. $T(1, 0) + T(0, 1) = 1 + 1 = 2$, but $T(1, 1) = 1$.
3. $T(\mathbf{0}) = 0$, so $T$ is not linear.
4. $T(2, 3) = 3$ and $T(3, 2) = 3$, so $T$ is not linear.
5. $2\,T(1, 2) = 4 = T(2, 4)$.

**Correct:** 2

**Explain:** Option 2 compares $T(\mathbf{u} + \mathbf{v})$ with $T(\mathbf{u}) + T(\mathbf{v})$ for $\mathbf{u} = (1, 0)$, $\mathbf{v} = (0, 1)$: the two sides are $1$ and $2$, so additivity fails. Option 3 is true but proves nothing: $T(\mathbf{0}) = \mathbf{0}$ is necessary, not sufficient. Options 1 and 4 do not test a property. Option 5 shows a case where homogeneity **works**, which proves nothing either.

---

## Using Linearity to Find Images

If you know the images of some vectors, linearity gives you the images of all their **combinations**:

$$T(a\mathbf{u} + b\mathbf{v}) = a\,T(\mathbf{u}) + b\,T(\mathbf{v}).$$

You never need the formula of $T$. The recipe:

1. Write the new vector as a combination of the vectors whose images you know (solve for $a$ and $b$ if needed).
2. Apply $T$ to each part and combine.

**Example.** $T$ is linear with $T(20, -10) = (30, -40)$. Since $(20, -10) = 10\,(2, -1)$, we get $T(20, -10) = 10\,T(2, -1)$, so $T(2, -1) = \tfrac{1}{10}(30, -40) = (3, -4)$.

The same works backwards: from $T(5\mathbf{u} + \mathbf{v})$ and $T(\mathbf{v})$ you can find $T(\mathbf{u})$, by splitting $T(5\mathbf{u} + \mathbf{v}) = 5T(\mathbf{u}) + T(\mathbf{v})$ and solving.

---

## Worked Example: An Image From Two Known Images

? $T$ is linear with $T(5\mathbf{v}_1 + \mathbf{v}_2) = (-3, 17)$ and $T(\mathbf{v}_2) = (2, -3)$. Find $T(\mathbf{v}_1)$.

**Step:** Split the first image with linearity: $T(5\mathbf{v}_1 + \mathbf{v}_2) = 5\,T(\mathbf{v}_1) + T(\mathbf{v}_2)$.

**Step:** Substitute what is known: $(-3, 17) = 5\,T(\mathbf{v}_1) + (2, -3)$.

**Step:** Move $(2, -3)$ to the other side: $5\,T(\mathbf{v}_1) = (-3 - 2,\ 17 + 3) = (-5, 20)$.

**Step:** Divide by $5$: $T(\mathbf{v}_1) = (-1, 4)$.

**Step:** Check: $5(-1, 4) + (2, -3) = (-5 + 2,\ 20 - 3) = (-3, 17)$ ✓.

**Answer:** $T(\mathbf{v}_1) = (-1, 4)$.

---

## Check: Using Linearity

? $T$ is linear with $T(\mathbf{v}_1) = (1, 2)$ and $T(\mathbf{v}_2) = (3, -1)$. Find $T(2\mathbf{v}_1 - 3\mathbf{v}_2)$ as a column vector.

**Answer:** $\begin{pmatrix} -7 \\ 7 \end{pmatrix}$

**Explain:** $T(2\mathbf{v}_1 - 3\mathbf{v}_2) = 2\,T(\mathbf{v}_1) - 3\,T(\mathbf{v}_2) = 2(1, 2) - 3(3, -1) = (2 - 9,\ 4 + 3) = (-7, 7)$.

---

## Check: Using Linearity

? $T$ is linear with $T(3, -6) = (12, 3)$. Find $T(-1, 2)$ as a column vector.

**Answer:** $\begin{pmatrix} -4 \\ -1 \end{pmatrix}$

**Explain:** $(3, -6) = -3\,(-1, 2)$, so $T(3, -6) = -3\,T(-1, 2)$. Then $T(-1, 2) = -\tfrac13 (12, 3) = (-4, -1)$. Forgetting the minus sign gives $(4, 1)$.

---

## The Standard Matrix

The **standard basis** of $\mathbb{R}^n$ is $\mathbf{e}_1 = (1, 0, \dots, 0)$, $\mathbf{e}_2 = (0, 1, 0, \dots, 0)$, …, $\mathbf{e}_n = (0, \dots, 0, 1)$. In $\mathbb{R}^2$ they are also called $\mathbf{i}, \mathbf{j}$, and in $\mathbb{R}^3$, $\mathbf{i}, \mathbf{j}, \mathbf{k}$. Every vector is a combination of them: $(x, y) = x\,\mathbf{e}_1 + y\,\mathbf{e}_2$.

Let $T$ be linear. Apply linearity to this combination:

$$T(x, y) = x\,T(\mathbf{e}_1) + y\,T(\mathbf{e}_2) = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$

The right side is a matrix times the vector. So:

> **Theorem.** A linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ equals $T(\mathbf{x}) = A\mathbf{x}$ for the $m \times n$ matrix
> $$A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix},$$
> the **standard matrix** of $T$. Its columns are the images of the standard basis vectors, in order.

**Size.** $n$ columns (one per input entry) and $m$ rows (one per output entry).

**The other direction.** Every matrix gives a linear map: $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$ and $A(c\mathbf{u}) = cA\mathbf{u}$. So "linear map $\mathbb{R}^n \to \mathbb{R}^m$" and "$m \times n$ matrix" are two views of the same thing.

**Reading back.** $A\mathbf{e}_k$ is the $k$-th column of $A$. So the image of $\mathbf{e}_k$ is the $k$-th column: read **down** the matrix, not along a row.

---

## Worked Example: The Standard Matrix From Images

? A linear map $T : \mathbb{R}^3 \to \mathbb{R}^3$ has $T(\mathbf{i}) = (2, 0, -1)$, $T(\mathbf{j}) = (1, 3, 4)$ and $T(\mathbf{k}) = (-2, 5, 1)$. Find its standard matrix and $T(1, 1, 2)$.

**Step:** The size: $3$ inputs, $3$ outputs, so $A$ is $3 \times 3$.

**Step:** Place the images as **columns**, in the order $\mathbf{i}, \mathbf{j}, \mathbf{k}$: $A = \begin{bmatrix} 2 & 1 & -2 \\ 0 & 3 & 5 \\ -1 & 4 & 1 \end{bmatrix}$.

**Step:** Check one column: $A\mathbf{j}$ picks out the second column, $(1, 3, 4)$, the given image of $\mathbf{j}$ ✓.

**Step:** Now $T(1, 1, 2) = A(1, 1, 2) = 1 \cdot (2, 0, -1) + 1 \cdot (1, 3, 4) + 2 \cdot (-2, 5, 1)$.

**Step:** Add: $(2 + 1 - 4,\ 0 + 3 + 10,\ -1 + 4 + 2) = (-1, 13, 5)$.

**Answer:** $A = \begin{bmatrix} 2 & 1 & -2 \\ 0 & 3 & 5 \\ -1 & 4 & 1 \end{bmatrix}$ and $T(1, 1, 2) = (-1, 13, 5)$.

---

## Check: The Standard Matrix

? A linear map $T : \mathbb{R}^3 \to \mathbb{R}^2$ has $T(\mathbf{e}_1) = (1, 4)$, $T(\mathbf{e}_2) = (0, -2)$ and $T(\mathbf{e}_3) = (3, 5)$. Enter its standard matrix.

**Answer:** $\begin{pmatrix} 1 & 0 & 3 \\ 4 & -2 & 5 \end{pmatrix}$

**Explain:** The images are the columns, in order. The matrix has $3$ columns (inputs in $\mathbb{R}^3$) and $2$ rows (outputs in $\mathbb{R}^2$), so it is $2 \times 3$. Writing the images as rows would give a $3 \times 2$ matrix, which cannot multiply a vector of $\mathbb{R}^3$.

---

## Check: The Columns Are the Images

? A linear map has standard matrix $A = \begin{bmatrix} 3 & -1 \\ 2 & 5 \\ 0 & 4 \end{bmatrix}$. Find $T(\mathbf{e}_2)$ as a column vector.

**Answer:** $\begin{pmatrix} -1 \\ 5 \\ 4 \end{pmatrix}$

**Explain:** $T(\mathbf{e}_2) = A\mathbf{e}_2$, which is the second **column** of $A$: $(-1, 5, 4)$. The map goes $\mathbb{R}^2 \to \mathbb{R}^3$ (2 columns, 3 rows), so images have $3$ entries. The second row $(2, 5)$ is not an image of anything.

---

## The Matrix of a Formula

When $T$ is given by a formula, there is a shortcut. Each output entry is a sum of multiples of the inputs, and

> the **coefficients of the $r$-th output entry form the $r$-th row** of the matrix.

Write a $0$ where an input does not appear.

**Example.** $T(x, y, z) = (x + 2z,\ 3y - z)$. The first output is $1x + 0y + 2z$, so row 1 is $(1, 0, 2)$. The second is $0x + 3y - 1z$, so row 2 is $(0, 3, -1)$:

$$A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 3 & -1 \end{bmatrix}.$$

Check by columns: $T(\mathbf{e}_1) = T(1, 0, 0) = (1, 0)$, the first column ✓.

If an output entry contains a constant, a product or a power, the map has no matrix, because it is not linear.

---

## Check: The Matrix of a Formula

? Enter the standard matrix of $T(x, y, z) = (x - 2y + z,\ 4y - 3z,\ 2x)$.

**Answer:** $\begin{pmatrix} 1 & -2 & 1 \\ 0 & 4 & -3 \\ 2 & 0 & 0 \end{pmatrix}$

**Explain:** Row $r$ holds the coefficients of $x, y, z$ in output entry $r$. Row 1: $(1, -2, 1)$. Row 2: $0x + 4y - 3z$, so $(0, 4, -3)$. Row 3: $2x + 0y + 0z$, so $(2, 0, 0)$. The zeros for missing inputs are essential.

---

## The Matrix From Images of Other Vectors

Sometimes you know the images of vectors that are **not** the standard basis, for example $T(1, 1)$ and $T(1, -1)$. You still need $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$ for the columns.

The recipe:

1. Write $\mathbf{e}_1$ and $\mathbf{e}_2$ as combinations of the vectors with known images.
2. Apply linearity to get $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$.
3. Put them in the columns.

**Example.** $T(1, 1) = (3, 1)$ and $T(1, -1) = (1, 5)$. Adding and subtracting: $\mathbf{e}_1 = \tfrac12\big((1, 1) + (1, -1)\big)$ and $\mathbf{e}_2 = \tfrac12\big((1, 1) - (1, -1)\big)$. So $T(\mathbf{e}_1) = \tfrac12\big((3, 1) + (1, 5)\big) = (2, 3)$ and $T(\mathbf{e}_2) = \tfrac12\big((3, 1) - (1, 5)\big) = (1, -2)$, and

$$A = \begin{bmatrix} 2 & 1 \\ 3 & -2 \end{bmatrix}.$$

Check: $A(1, 1) = (3, 1)$ ✓ and $A(1, -1) = (1, 5)$ ✓.

---

## Check: The Matrix From Images of Other Vectors

? A linear map has $T(1, 2) = (5, 1)$ and $T(0, 1) = (2, -1)$. Enter its standard matrix.

**Answer:** $\begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}$

**Explain:** $\mathbf{e}_2 = (0, 1)$, so $T(\mathbf{e}_2) = (2, -1)$ directly. And $\mathbf{e}_1 = (1, 2) - 2(0, 1)$, so $T(\mathbf{e}_1) = (5, 1) - 2(2, -1) = (1, 3)$. The columns are $(1, 3)$ and $(2, -1)$. Check: $A(1, 2) = (1 + 4,\ 3 - 2) = (5, 1)$ ✓.

---

## Exam Warm-up

The next checks are from Dr. Tran's exercise sheet "Linear Maps", the exams and the midterm.

1. **Linear or not?** First test $T(\mathbf{0}) = \mathbf{0}$. Then look for products, powers, absolute values, max/min or constants. If the map passes, prove both properties with letters.
2. **Images:** write the vector as a combination of the known ones.
3. **Matrices:** images of $\mathbf{e}_k$ go in the **columns**.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Maps" #1(a)–(f).** Which of these maps are linear? (a) $L(x, y, z) = (3x - 2y + z,\ 3x - 2y)$; (b) $L(x, y, z) = (x,\ y - 1,\ z)$; (c) $L(x, y) = xy$; (d) $L(x, y) = (x, -y)$; (e) $L(x, y) = \max\{x, y\}$; (f) $L(x, y) = (0, 1)$.

1. (a) and (d) only
2. (a), (c) and (d) only
3. (d) only
4. (a), (d) and (f) only
5. (a), (b) and (d) only

**Correct:** 1

**Explain:** (a) and (d) have entries that are sums of constant multiples of the inputs, so they are linear. (b) and (f) send $\mathbf{0}$ to $(0, -1, 0)$ and $(0, 1)$, not to $\mathbf{0}$. (c) fails homogeneity: $L(2, 2) = 4 \neq 2 = 2L(1, 1)$. (e) fails additivity: $L(1, 0) + L(0, 1) = 2 \neq 1 = L(1, 1)$.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** Which of these maps are linear? (i) $T(x, y) = (2x + 1,\ y)$; (ii) $T(x, y) = 2x - y$; (iii) $T(x, y) = \max\{x, y\}$; (iv) $T(x, y) = \sqrt{2}\,x + 3y$.

1. (ii) only
2. (i) and (ii) only
3. (ii), (iii) and (iv) only
4. (iv) only
5. (ii) and (iv) only

**Correct:** 5

**Explain:** (ii) and (iv) are sums of constant multiples of $x$ and $y$; the constant $\sqrt{2}$ is a coefficient, which is allowed. (i) has the constant $+1$: $T(\mathbf{0}) = (1, 0)$. (iii) fails additivity, as in the previous check.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS22/23 Q1.** True or false: "$T(x, y) = (x, y) + (1, 1)$ is a linear map."

1. True, because it adds two vectors.
2. True, because $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$.
3. False, because $T(\mathbf{0}) = (1, 1) \neq \mathbf{0}$.
4. False, because $T$ is not defined at $\mathbf{0}$.
5. False, because a map $\mathbb{R}^2 \to \mathbb{R}^2$ must be a rotation.

**Correct:** 3

**Explain:** Every linear map sends $\mathbf{0}$ to $\mathbf{0}$, and this one sends it to $(1, 1)$. Additivity fails too: $T(\mathbf{u} + \mathbf{v}) = \mathbf{u} + \mathbf{v} + (1, 1)$, but $T(\mathbf{u}) + T(\mathbf{v}) = \mathbf{u} + \mathbf{v} + (2, 2)$. A translation is not linear.

---

## Check: Exam Warm-up

? **From Algebra Practice Test WS19/20 Q4 (also Midterm WS23/24).** To prove that $T(x, y, z) = (2x + y,\ 2y - z)$ is linear, which line correctly shows **additivity** for $\mathbf{u} = (u_1, u_2, u_3)$, $\mathbf{v} = (v_1, v_2, v_3)$?

1. $T(1, 0, 0) + T(0, 1, 0) = (2, 0) + (1, 2) = (3, 2) = T(1, 1, 0)$.
2. $T(\mathbf{u} + \mathbf{v}) = \big(2(u_1 + v_1) + (u_2 + v_2),\ 2(u_2 + v_2) - (u_3 + v_3)\big) = (2u_1 + u_2,\ 2u_2 - u_3) + (2v_1 + v_2,\ 2v_2 - v_3) = T(\mathbf{u}) + T(\mathbf{v})$.
3. $T(\mathbf{0}) = (0, 0)$, so $T$ is additive.
4. $T(\mathbf{u} + \mathbf{v}) = (2u_1 + v_2,\ 2u_2 - v_3) = T(\mathbf{u}) + T(\mathbf{v})$.
5. $T(c\mathbf{u}) = (2cu_1 + cu_2,\ 2cu_2 - cu_3) = cT(\mathbf{u})$.

**Correct:** 2

**Explain:** Option 2 uses arbitrary vectors and regroups each entry into a $\mathbf{u}$-part plus a $\mathbf{v}$-part. Option 1 checks one numeric example, which proves nothing for all vectors. Option 3 is necessary but not enough. Option 4 mixes up the components. Option 5 is correct, but it proves homogeneity, the other property.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** A linear map has $T(\mathbf{u}) = (1, 2)$ and $T(\mathbf{v}) = (-3, 4)$. Find $T(2\mathbf{u} - \mathbf{v})$ as a column vector.

**Answer:** $\begin{pmatrix} 5 \\ 0 \end{pmatrix}$

**Explain:** $T(2\mathbf{u} - \mathbf{v}) = 2\,T(\mathbf{u}) - T(\mathbf{v}) = (2, 4) - (-3, 4) = (5, 0)$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Maps" #3(c).** Enter the standard matrix of $L : \mathbb{R}^2 \to \mathbb{R}^3$, $L(x, y) = (2x - y,\ 3x + 4y,\ x - 5y)$.

**Answer:** $\begin{pmatrix} 2 & -1 \\ 3 & 4 \\ 1 & -5 \end{pmatrix}$

**Explain:** Row $r$ holds the coefficients of $x$ and $y$ in output entry $r$: $(2, -1)$, $(3, 4)$, $(1, -5)$. The matrix is $3 \times 2$: $2$ inputs, $3$ outputs. Check: $L(\mathbf{e}_1) = (2, 3, 1)$, the first column ✓.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Map** $T : \mathbb{R}^n \to \mathbb{R}^m$: inputs in $\mathbb{R}^n$, images in $\mathbb{R}^m$.
- **Linear:** $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ and $T(c\mathbf{u}) = cT(\mathbf{u})$, for all. Then $T(\mathbf{0}) = \mathbf{0}$ and $T(a\mathbf{u} + b\mathbf{v}) = aT(\mathbf{u}) + bT(\mathbf{v})$.
- **Prove** with letters; **disprove** with one numeric counterexample (compute both sides).
- **Quick test:** each output entry a sum of constant multiples of the inputs, no constants. Constants, products, powers, $\lvert\cdot\rvert$, max: not linear. Translations are not linear.
- **Standard matrix:** $A = [\,T(\mathbf{e}_1)\ \cdots\ T(\mathbf{e}_n)\,]$, size $m \times n$; $T(\mathbf{x}) = A\mathbf{x}$.
- **From a formula:** coefficients of output $r$ = row $r$ (zeros for missing inputs).
- **From other images:** write $\mathbf{e}_1, \mathbf{e}_2$ as combinations of the known vectors, apply $T$.

Next up: **Linear Maps, Part 2: Rotations, Reflections and Composition.**

---

## Check: Final

? A linear map $T : \mathbb{R}^2 \to \mathbb{R}^2$ has $T(1, 1) = (3, 3)$ and $T(1, -1) = (1, -1)$. What is $T(5, 1)$?

1. $(5, 1)$
2. $(9, 7)$
3. $(15, 1)$
4. $(11, 7)$
5. $(8, 2)$

**Correct:** 4

**Explain:** Write $(5, 1) = a(1, 1) + b(1, -1)$: $a + b = 5$ and $a - b = 1$, so $a = 3$, $b = 2$. Then $T(5, 1) = 3(3, 3) + 2(1, -1) = (9 + 2,\ 9 - 2) = (11, 7)$. (The standard matrix is $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, and indeed $(10 + 1,\ 5 + 2) = (11, 7)$.)

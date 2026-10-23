## Welcome

This lesson finishes the vector toolkit. In the **plane**, a vector can be described in two ways: by its components $(x, y)$, or by its **length and direction**. You will learn to switch between the two, which is how forces are added in physics questions. In **space**, you will learn the **cross product**, which builds a vector perpendicular to two given vectors and measures **areas** of parallelograms and triangles.

Part 1 gave you the tools this lesson uses: component arithmetic, length $|\mathbf{v}| = \sqrt{v_1^2 + \dots + v_n^2}$, the vector $\overrightarrow{AB} = B - A$, and the dot product with $\mathbf{a} \perp \mathbf{b} \iff \mathbf{a} \cdot \mathbf{b} = 0$.

You will learn to:

- find the **direction angle** of a vector in the plane, in any quadrant,
- find the **components** of a vector from its length and direction,
- add forces given by length and direction, and give the **resultant** as a length and an angle,
- compute the **cross product** $\mathbf{a} \times \mathbf{b}$ in $\mathbb{R}^3$ and use its properties,
- find the **area** of a parallelogram or triangle in space, its vertices and an altitude.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| direction angle | góc chỉ phương (góc với trục $x$) |
| quadrant | góc phần tư |
| resultant force | hợp lực |
| cross product (vector product) | tích có hướng |
| parallelogram | hình bình hành |
| area, altitude (height) | diện tích, đường cao |
| midpoint, vertex | trung điểm, đỉnh |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Direction angle.** A vector $(x, y)$ in the plane makes an angle $\theta$ with the positive $x$-axis, measured anticlockwise, $0^\circ \le \theta < 360^\circ$. The quadrant of $(x, y)$ decides which angle is right.
2. **Components from length and angle.** $\mathbf{v} = |\mathbf{v}|\,(\cos\theta,\ \sin\theta)$. This is the reverse of step 1.
3. **Adding forces.** Turn each force into components (step 2), add the components, then turn the sum back into a length and an angle (step 1).
4. **Cross product.** For $\mathbf{a}, \mathbf{b} \in \mathbb{R}^3$, $\mathbf{a} \times \mathbf{b}$ is a **vector** perpendicular to both. Swapping the order flips its sign.
5. **Area.** $|\mathbf{a} \times \mathbf{b}|$ is the area of the parallelogram with sides $\mathbf{a}$ and $\mathbf{b}$. A triangle is half of it.

So the lesson has two halves: **length-and-angle** descriptions in the plane (trigonometry), and **areas** in space (the cross product).

---

## The Direction Angle

The **direction** of a non-zero vector $\mathbf{v} = (x, y)$ in the plane is the angle $\theta$ from the positive $x$-axis to $\mathbf{v}$, turning **anticlockwise**. We give it as $0^\circ \le \theta < 360^\circ$.

Draw $\mathbf{v}$ from the origin and drop a line to the $x$-axis. This gives a right triangle with legs $|x|$ and $|y|$. Its angle at the origin is the **reference angle**

$$\alpha = \arctan\left(\frac{|y|}{|x|}\right), \qquad 0^\circ \le \alpha \le 90^\circ.$$

If $\mathbf{v}$ is in the **first quadrant** ($x > 0$, $y > 0$), then $\theta = \alpha$.

**Example.** $\mathbf{v} = (2, 7)$: $\alpha = \arctan(3.5) \approx 74.1^\circ$, and $\mathbf{v}$ is in the first quadrant, so $\theta \approx 74.1^\circ$.

---

## Check: Direction Angle

? Find the angle that $\mathbf{v} = \begin{pmatrix} 6 \\ 5 \end{pmatrix}$ makes with the positive $x$-axis, in degrees, to $1$ decimal place.

**Answer:** $39.8$

**Tolerance:** 0.1

**Explain:** Both components are positive, so $\mathbf{v}$ is in the first quadrant and $\theta = \alpha$. Then $\theta = \arctan\left(\tfrac56\right) \approx 39.8^\circ$.

---

## The Other Three Quadrants

The calculator's $\tan^{-1}$ only returns angles between $-90^\circ$ and $90^\circ$. So it cannot tell $(2, 3)$ from $(-2, -3)$: both have $\tfrac{y}{x} = \tfrac32$. Always find the **quadrant** first, from the signs of $x$ and $y$, then place the reference angle $\alpha$ in it:

| signs of $(x, y)$ | quadrant | $\theta$ |
|---|---|---|
| $(+, +)$ | I | $\alpha$ |
| $(-, +)$ | II | $180^\circ - \alpha$ |
| $(-, -)$ | III | $180^\circ + \alpha$ |
| $(+, -)$ | IV | $360^\circ - \alpha$ |

A quick sketch of the arrow catches most mistakes. A vector pointing left and up must have an angle between $90^\circ$ and $180^\circ$.

---

## Worked Example: Second Quadrant

? Find the direction angle of $\mathbf{v} = \begin{pmatrix} -3 \\ 2 \end{pmatrix}$, to $1$ decimal place.

**Step:** Find the quadrant. $x = -3 < 0$ and $y = 2 > 0$, so $\mathbf{v}$ points left and up: quadrant II.

**Step:** The reference angle uses the sizes of the components: $\alpha = \arctan\left(\tfrac23\right) \approx 33.7^\circ$.

**Step:** In quadrant II, $\theta = 180^\circ - \alpha \approx 180^\circ - 33.7^\circ = 146.3^\circ$.

**Step:** Sanity check: $146.3^\circ$ is between $90^\circ$ and $180^\circ$, so the arrow points left and up ✓. The calculator's $\tan^{-1}(2 / (-3)) \approx -33.7^\circ$ would point right and down, which is wrong.

**Answer:** $\theta \approx 146.3^\circ$

---

## Check: Direction Angle

? Find the direction angle of $\mathbf{v} = \begin{pmatrix} -4 \\ -1 \end{pmatrix}$, in degrees, to $1$ decimal place.

**Answer:** $194.0$

**Tolerance:** 0.1

**Explain:** Both components are negative, so $\mathbf{v}$ is in quadrant III. The reference angle is $\alpha = \arctan\left(\tfrac14\right) \approx 14.0^\circ$, so $\theta = 180^\circ + 14.0^\circ = 194.0^\circ$.

---

## Check: Direction Angle

? Find the direction angle of $\mathbf{v} = \begin{pmatrix} 2 \\ -5 \end{pmatrix}$, in degrees, to $1$ decimal place.

**Answer:** $291.8$

**Tolerance:** 0.1

**Explain:** $x > 0$ and $y < 0$, so $\mathbf{v}$ is in quadrant IV. The reference angle is $\alpha = \arctan\left(\tfrac52\right) \approx 68.2^\circ$, so $\theta = 360^\circ - 68.2^\circ = 291.8^\circ$. The calculator gives $-68.2^\circ$, which is the same direction; adding $360^\circ$ puts it in the range $0^\circ$ to $360^\circ$.

---

## Components From Length and Direction

Now go the other way. You know the length $|\mathbf{v}|$ and the direction angle $\theta$, and you want the components. In the right triangle, the length is the long side, so

$$\mathbf{v} = \begin{pmatrix} |\mathbf{v}|\cos\theta \\ |\mathbf{v}|\sin\theta \end{pmatrix}.$$

This formula works in **every** quadrant, as long as $\theta$ is measured from the positive $x$-axis. The signs of $\cos\theta$ and $\sin\theta$ give the signs of the components by themselves.

**Example.** $|\mathbf{v}| = 9$ and $\theta = -52^\circ$ (that is, $52^\circ$ clockwise): $\mathbf{v} = (9\cos(-52^\circ),\ 9\sin(-52^\circ)) \approx (5.54,\ -7.09)$. It points right and down, as a clockwise angle should.

If the angle is measured from another axis, first convert it into $\theta$ from the positive $x$-axis. For example, "$30^\circ$ from the positive $y$-axis, towards the left" is $\theta = 90^\circ + 30^\circ = 120^\circ$.

---

## Check: Components

? A vector $\mathbf{v}$ has length $8$ and direction angle $\theta = 210^\circ$. Find its components. Give exact values.

**Answer:** $\begin{pmatrix} -4\sqrt{3} \\ -4 \end{pmatrix}$

**Explain:** $210^\circ$ is in quadrant III, $30^\circ$ past the negative $x$-axis. So $\cos 210^\circ = -\tfrac{\sqrt3}{2}$ and $\sin 210^\circ = -\tfrac12$. Then $\mathbf{v} = (8 \cdot (-\tfrac{\sqrt3}{2}),\ 8 \cdot (-\tfrac12)) = (-4\sqrt3, -4)$. Both components are negative, as expected in quadrant III.

---

## Check: Components

? A vector $\mathbf{v}$ has length $12$. It makes an angle of $30^\circ$ with the positive $y$-axis and points up and to the left. Find its components. Give exact values.

**Answer:** $\begin{pmatrix} -6 \\ 6\sqrt{3} \end{pmatrix}$

**Explain:** Convert to an angle from the positive $x$-axis: up-and-left, $30^\circ$ past the $y$-axis, is $\theta = 90^\circ + 30^\circ = 120^\circ$. Then $\mathbf{v} = (12\cos 120^\circ,\ 12\sin 120^\circ) = (12 \cdot (-\tfrac12),\ 12 \cdot \tfrac{\sqrt3}{2}) = (-6,\ 6\sqrt3)$.

---

## Adding Forces

A **force** is a vector: it has a size (in newtons, N) and a direction. When several forces act on one point, their combined effect is the **resultant**, the sum $\mathbf{F} = \mathbf{F}_1 + \mathbf{F}_2 + \dots$.

Forces are usually given by length and angle. You cannot add lengths or angles directly. The recipe has three stages:

1. **Components.** Write each force as $|\mathbf{F}_i|\,(\cos\theta_i,\ \sin\theta_i)$.
2. **Add.** Add all the $x$-components, and add all the $y$-components.
3. **Back to length and angle.** The resultant has length $|\mathbf{F}| = \sqrt{F_x^2 + F_y^2}$ and a direction angle from its quadrant, as before.

Keep exact values (or $3$ decimals) until the last stage, so rounding errors do not pile up.

---

## Worked Example: The Resultant of Two Forces

? Two forces act on a point: $\mathbf{F}_1$ of $6$ N at $30^\circ$ and $\mathbf{F}_2$ of $4$ N at $150^\circ$, both from the positive $x$-axis. Find the length and the direction angle of the resultant.

**Step:** Components of $\mathbf{F}_1$: $(6\cos 30^\circ,\ 6\sin 30^\circ) = (3\sqrt3,\ 3)$.

**Step:** Components of $\mathbf{F}_2$: $(4\cos 150^\circ,\ 4\sin 150^\circ) = (-2\sqrt3,\ 2)$. The $x$-component is negative, because $150^\circ$ points left.

**Step:** Add: $\mathbf{F} = (3\sqrt3 - 2\sqrt3,\ 3 + 2) = (\sqrt3,\ 5)$.

**Step:** Length: $|\mathbf{F}| = \sqrt{3 + 25} = \sqrt{28} = 2\sqrt7 \approx 5.29$ N.

**Step:** Direction: both components are positive (quadrant I), so $\theta = \arctan\left(\tfrac{5}{\sqrt3}\right) \approx 70.9^\circ$.

**Answer:** $|\mathbf{F}| = 2\sqrt7 \approx 5.29$ N at $\theta \approx 70.9^\circ$.

---

## Check: The Resultant

? A force of $3$ N acts at $0^\circ$ and a force of $4$ N acts at $90^\circ$ on the same point. Find the length of the resultant, in newtons.

**Answer:** $5$

**Explain:** In components the forces are $(3, 0)$ and $(0, 4)$, so the resultant is $(3, 4)$ and its length is $\sqrt{9 + 16} = 5$ N. It is not $3 + 4 = 7$: lengths of vectors do not add. (Its direction is $\arctan\tfrac43 \approx 53.1^\circ$.)

---

## The Cross Product

The **cross product** of two vectors in $\mathbb{R}^3$ is the vector

$$\mathbf{a} \times \mathbf{b} = \begin{pmatrix} a_2b_3 - a_3b_2 \\ a_3b_1 - a_1b_3 \\ a_1b_2 - a_2b_1 \end{pmatrix}.$$

Unlike the dot product, the result is a **vector**, and it exists only in $\mathbb{R}^3$.

A way to remember it: write a $3 \times 3$ determinant with $\mathbf{i}, \mathbf{j}, \mathbf{k}$ in the top row and expand along that row:

$$\mathbf{a} \times \mathbf{b} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = \mathbf{i}\,(a_2b_3 - a_3b_2) - \mathbf{j}\,(a_1b_3 - a_3b_1) + \mathbf{k}\,(a_1b_2 - a_2b_1).$$

For each component, cover its column and take the $2 \times 2$ determinant of what is left. The **minus sign on the middle term** is the most common slip.

---

## Worked Example: A Cross Product

? Find $\mathbf{a} \times \mathbf{b}$ for $\mathbf{a} = (3, -1, 4)$ and $\mathbf{b} = (2, 5, -3)$.

**Step:** $\mathbf{i}$-component: cover the first column. $a_2b_3 - a_3b_2 = (-1)(-3) - 4 \cdot 5 = 3 - 20 = -17$.

**Step:** $\mathbf{j}$-component: cover the middle column and **change the sign**. $-(a_1b_3 - a_3b_1) = -(3 \cdot (-3) - 4 \cdot 2) = -(-9 - 8) = 17$.

**Step:** $\mathbf{k}$-component: cover the last column. $a_1b_2 - a_2b_1 = 3 \cdot 5 - (-1) \cdot 2 = 15 + 2 = 17$.

**Step:** Check: the answer must be perpendicular to both vectors. $(-17, 17, 17) \cdot (3, -1, 4) = -51 - 17 + 68 = 0$ ✓ and $(-17, 17, 17) \cdot (2, 5, -3) = -34 + 85 - 51 = 0$ ✓.

**Answer:** $\mathbf{a} \times \mathbf{b} = \begin{pmatrix} -17 \\ 17 \\ 17 \end{pmatrix}$

---

## Check: Cross Product

? Find $\mathbf{a} \times \mathbf{b}$ for $\mathbf{a} = (2, 0, -3)$ and $\mathbf{b} = (1, 4, 5)$.

**Answer:** $\begin{pmatrix} 12 \\ -13 \\ 8 \end{pmatrix}$

**Explain:** $\mathbf{i}$: $0 \cdot 5 - (-3) \cdot 4 = 12$. $\mathbf{j}$: $-(2 \cdot 5 - (-3) \cdot 1) = -(10 + 3) = -13$. $\mathbf{k}$: $2 \cdot 4 - 0 \cdot 1 = 8$. Check: $(12, -13, 8) \cdot (2, 0, -3) = 24 - 24 = 0$ ✓.

---

## Check: Cross Product

? Find $\mathbf{u} \times \mathbf{v}$ for $\mathbf{u} = (-1, 2, 2)$ and $\mathbf{v} = (3, -4, 1)$.

**Answer:** $\begin{pmatrix} 10 \\ 7 \\ -2 \end{pmatrix}$

**Explain:** $\mathbf{i}$: $2 \cdot 1 - 2 \cdot (-4) = 2 + 8 = 10$. $\mathbf{j}$: $-((-1) \cdot 1 - 2 \cdot 3) = -(-1 - 6) = 7$. $\mathbf{k}$: $(-1)(-4) - 2 \cdot 3 = 4 - 6 = -2$. Check with $\mathbf{u}$: $-10 + 14 - 4 = 0$ ✓.

---

## Properties of the Cross Product

Four facts, each with a reason you can see in the formula or the picture.

- **Perpendicular to both.** $(\mathbf{a} \times \mathbf{b}) \cdot \mathbf{a} = 0$ and $(\mathbf{a} \times \mathbf{b}) \cdot \mathbf{b} = 0$. This is your free check after every computation.
- **Order matters.** $\mathbf{b} \times \mathbf{a} = -(\mathbf{a} \times \mathbf{b})$. Swapping two rows of the determinant flips its sign.
- **Parallel vectors give zero.** $\mathbf{a} \times \mathbf{a} = \mathbf{0}$, and $\mathbf{a} \times (k\mathbf{a}) = \mathbf{0}$. A determinant with two proportional rows is $0$.
- **Length.** $|\mathbf{a} \times \mathbf{b}| = |\mathbf{a}|\,|\mathbf{b}|\sin\theta$, where $\theta$ is the angle between the vectors. Compare $\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\theta$.

For the unit vectors: $\mathbf{i} \times \mathbf{j} = \mathbf{k}$, $\mathbf{j} \times \mathbf{k} = \mathbf{i}$, $\mathbf{k} \times \mathbf{i} = \mathbf{j}$, and the reverse order gives the minus sign.

---

## Check: Properties

? Given $\mathbf{a} \times \mathbf{b} = (1, -2, 3)$, what is $(2\mathbf{b}) \times \mathbf{a}$?

1. $(2, -4, 6)$
2. $(-2, 4, -6)$
3. $(0, 0, 0)$
4. $(-1, 2, -3)$
5. $(-2, -4, -6)$

**Correct:** 2

**Explain:** Swapping the order flips the sign: $\mathbf{b} \times \mathbf{a} = (-1, 2, -3)$. A scalar moves out of a cross product, just as for the dot product, so $(2\mathbf{b}) \times \mathbf{a} = 2(\mathbf{b} \times \mathbf{a}) = (-2, 4, -6)$. Option 1 forgets the sign flip. Option 4 forgets the factor $2$.

---

## Areas With the Cross Product

The length of the cross product is an **area**.

- The **parallelogram** with sides $\mathbf{a}$ and $\mathbf{b}$ has area $|\mathbf{a} \times \mathbf{b}|$.
- The **triangle** with sides $\mathbf{a}$ and $\mathbf{b}$ (from one corner) is half of that parallelogram, so its area is $\tfrac12|\mathbf{a} \times \mathbf{b}|$.

**Why.** A parallelogram's area is base times height. The base is $|\mathbf{a}|$, and the height is $|\mathbf{b}|\sin\theta$. So the area is $|\mathbf{a}|\,|\mathbf{b}|\sin\theta = |\mathbf{a} \times \mathbf{b}|$.

When the question gives **points** $A$, $B$, $C$, pick one corner and use the two sides that leave it: area of $\triangle ABC = \tfrac12\,|\overrightarrow{AB} \times \overrightarrow{AC}|$. Any corner gives the same area.

---

## Worked Example: A Triangle From Its Vertices

? Find the area of $\triangle ABC$ for $A(2, -1, 0)$, $B(3, 1, 2)$ and $C(0, 2, 1)$.

**Step:** Two sides from the corner $A$, head minus tail: $\overrightarrow{AB} = (1, 2, 2)$ and $\overrightarrow{AC} = (-2, 3, 1)$.

**Step:** The cross product. $\mathbf{i}$: $2 \cdot 1 - 2 \cdot 3 = -4$. $\mathbf{j}$: $-(1 \cdot 1 - 2 \cdot (-2)) = -5$. $\mathbf{k}$: $1 \cdot 3 - 2 \cdot (-2) = 7$. So $\overrightarrow{AB} \times \overrightarrow{AC} = (-4, -5, 7)$.

**Step:** Check: $(-4, -5, 7) \cdot (1, 2, 2) = -4 - 10 + 14 = 0$ ✓.

**Step:** Its length: $\sqrt{16 + 25 + 49} = \sqrt{90} = 3\sqrt{10}$. That is the parallelogram.

**Step:** The triangle is half: $\tfrac{3\sqrt{10}}{2} \approx 4.74$.

**Answer:** Area $= \dfrac{3\sqrt{10}}{2}$

---

## Check: Area of a Parallelogram

? Find the area of the parallelogram with sides $\mathbf{a} = (1, 0, 2)$ and $\mathbf{b} = (3, 1, -1)$. Give the exact value.

**Answer:** $3\sqrt{6}$

**Explain:** $\mathbf{a} \times \mathbf{b} = (0 \cdot (-1) - 2 \cdot 1,\ -(1 \cdot (-1) - 2 \cdot 3),\ 1 \cdot 1 - 0 \cdot 3) = (-2, 7, 1)$. Its length is $\sqrt{4 + 49 + 1} = \sqrt{54} = 3\sqrt6$. A parallelogram is not halved.

---

## Check: Area of a Triangle

? Find the area of $\triangle PQR$ for $P(1, 2, -1)$, $Q(2, 2, 1)$ and $R(1, 4, 2)$. Give the exact value.

**Answer:** $\frac{\sqrt{29}}{2}$

**Explain:** From $P$: $\overrightarrow{PQ} = (1, 0, 2)$ and $\overrightarrow{PR} = (0, 2, 3)$. The cross product is $(0 \cdot 3 - 2 \cdot 2,\ -(1 \cdot 3 - 2 \cdot 0),\ 1 \cdot 2 - 0 \cdot 0) = (-4, -3, 2)$, with length $\sqrt{16 + 9 + 4} = \sqrt{29}$. Half of it is the triangle: $\tfrac{\sqrt{29}}{2}$.

---

## Vertices, Midpoints and Altitudes

Three more questions about the same shapes.

- **Vertices of a parallelogram.** With one corner $P$ and sides $\mathbf{a}$ and $\mathbf{b}$ from it, the four corners are $P$, $P + \mathbf{a}$, $P + \mathbf{b}$ and $P + \mathbf{a} + \mathbf{b}$. The last one is the far corner, reached by walking along both sides.
- **Midpoint.** The midpoint of $AB$ is the average of the ends: $M = \tfrac12(A + B)$, one coordinate at a time.
- **Altitude.** The **altitude** (height) from $C$ in $\triangle ABC$ is the distance from $C$ to the line $AB$. Since area $= \tfrac12 \cdot \text{base} \cdot \text{height}$ and the area is $\tfrac12|\overrightarrow{AB} \times \overrightarrow{AC}|$:

$$h_C = \frac{|\overrightarrow{AB} \times \overrightarrow{AC}|}{|\overrightarrow{AB}|}.$$

---

## Check: Vertices of a Parallelogram

? A parallelogram has a corner at $P = (2, 0, 1)$, and its two sides from $P$ are $\mathbf{a} = (1, 1, 0)$ and $\mathbf{b} = (0, 2, 3)$. Which list gives all four vertices?

1. $(2, 0, 1),\ (3, 1, 1),\ (2, 2, 4),\ (3, 3, 4)$
2. $(0, 0, 0),\ (1, 1, 0),\ (0, 2, 3),\ (1, 3, 3)$
3. $(2, 0, 1),\ (3, 1, 1),\ (2, 2, 4),\ (1, 3, 3)$
4. $(2, 0, 1),\ (3, 1, 1),\ (2, 2, 4),\ (3, -1, -2)$
5. $(2, 0, 1),\ (1, 1, 0),\ (0, 2, 3),\ (3, 3, 4)$

**Correct:** 1

**Explain:** $P + \mathbf{a} = (3, 1, 1)$, $P + \mathbf{b} = (2, 2, 4)$, and the far corner is $P + \mathbf{a} + \mathbf{b} = (2, 0, 1) + (1, 3, 3) = (3, 3, 4)$. Option 2 forgets to start at $P$. Option 3 uses $\mathbf{a} + \mathbf{b}$ without $P$ for the far corner. Option 4 uses $P + \mathbf{a} - \mathbf{b}$. Option 5 lists the side vectors instead of the corners.

---

## Check: Altitude

? Find the length of the altitude from $C$ in $\triangle ABC$ for $A(1, 2, 0)$, $B(3, 2, 1)$ and $C(2, 4, 3)$.

**Answer:** $3$

**Explain:** $\overrightarrow{AB} = (2, 0, 1)$ and $\overrightarrow{AC} = (1, 2, 3)$. The cross product is $(0 \cdot 3 - 1 \cdot 2,\ -(2 \cdot 3 - 1 \cdot 1),\ 2 \cdot 2 - 0 \cdot 1) = (-2, -5, 4)$, with length $\sqrt{45}$. The base is $|\overrightarrow{AB}| = \sqrt5$. So $h_C = \tfrac{\sqrt{45}}{\sqrt5} = \sqrt9 = 3$.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheet "Vectors". They use exactly the skills of this lesson. Before you start each one, decide which half of the lesson it needs:

1. **Plane, length and angle:** find the quadrant first; components are $|\mathbf{v}|(\cos\theta, \sin\theta)$.
2. **Space, areas:** sides from one corner, cross product, length; halve it for a triangle.
3. **Shapes with points:** corners are $P + \mathbf{a}$, $P + \mathbf{b}$, $P + \mathbf{a} + \mathbf{b}$; midpoints are averages.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #6.** Let $\vec b = (-3, 4)^T$. Find the angle between $\vec b$ and the positive $x$-axis, in degrees, to $1$ decimal place.

**Answer:** $126.9$

**Tolerance:** 0.1

**Explain:** $x < 0$ and $y > 0$, so $\vec b$ is in quadrant II. The reference angle is $\alpha = \arctan\left(\tfrac43\right) \approx 53.1^\circ$, so $\theta = 180^\circ - 53.1^\circ = 126.9^\circ$. (Its length is $|\vec b| = \sqrt{9 + 16} = 5$.)

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #7.** Three forces act on a point: $\vec F_1$ of $4$ N at $45^\circ$, $\vec F_2$ of $3$ N at $120^\circ$ and $\vec F_3$ of $2$ N at $330^\circ$, all from the positive $x$-axis. Find the magnitude of the resultant $\vec F = \vec F_1 + \vec F_2 + \vec F_3$, in newtons, to $2$ decimal places.

**Answer:** $5.38$

**Tolerance:** 0.01

**Explain:** Components: $\vec F_1 = (2\sqrt2, 2\sqrt2) \approx (2.828, 2.828)$, $\vec F_2 = \left(-\tfrac32, \tfrac{3\sqrt3}{2}\right) \approx (-1.500, 2.598)$ and $\vec F_3 = (\sqrt3, -1) \approx (1.732, -1.000)$. Add: $\vec F \approx (3.060,\ 4.427)$. Length: $\sqrt{3.060^2 + 4.427^2} \approx 5.38$ N. Its direction is $\arctan\tfrac{4.427}{3.060} \approx 55.3^\circ$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #10.** A parallelogram has one vertex at $(1, 1, 1)$, and its two sides from that vertex are the vectors $(1, 2, 3)$ and $(-1, 0, 2)$. Find its area. Give the exact value.

**Answer:** $3\sqrt{5}$

**Explain:** Only the side vectors matter for the area. $(1, 2, 3) \times (-1, 0, 2) = (2 \cdot 2 - 3 \cdot 0,\ -(1 \cdot 2 - 3 \cdot (-1)),\ 1 \cdot 0 - 2 \cdot (-1)) = (4, -5, 2)$. Its length is $\sqrt{16 + 25 + 4} = \sqrt{45} = 3\sqrt5$. (The four vertices are $(1, 1, 1)$, $(2, 3, 4)$, $(0, 1, 3)$ and $(1, 3, 6)$.)

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #15.** Let $A = (1, 1, 1)$, $B = (2, 2, 1)$ and $C = (2, 1, 2)$. Find the area of the triangle $ABC$. Give the exact value.

**Answer:** $\frac{\sqrt{3}}{2}$

**Explain:** From $A$: $\overrightarrow{AB} = (1, 1, 0)$ and $\overrightarrow{AC} = (1, 0, 1)$. The cross product is $(1 \cdot 1 - 0 \cdot 0,\ -(1 \cdot 1 - 0 \cdot 1),\ 1 \cdot 0 - 1 \cdot 1) = (1, -1, -1)$, with length $\sqrt3$. Half of it: $\tfrac{\sqrt3}{2}$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vectors" #11.** In a triangle $ABC$, let $P$, $Q$ and $R$ be the midpoints of the sides $BC$, $CA$ and $AB$. Which statement about the "middle triangle" $PQR$ is true?

1. Each side of $PQR$ is perpendicular to one side of $ABC$ and half as long.
2. Each side of $PQR$ is parallel to one side of $ABC$ and the same length.
3. Each side of $PQR$ is parallel to one side of $ABC$ and half as long.
4. Each side of $PQR$ is parallel to one side of $ABC$ and a third as long.
5. There is no fixed relation; it depends on the shape of $ABC$.

**Correct:** 3

**Explain:** Midpoints are averages: $P = \tfrac12(B + C)$ and $Q = \tfrac12(C + A)$. Then $\overrightarrow{PQ} = Q - P = \tfrac12(C + A) - \tfrac12(B + C) = \tfrac12(A - B) = \tfrac12\overrightarrow{BA}$. A scalar multiple means parallel, and the factor $\tfrac12$ means half as long. The other two sides work the same way. The computation never used the shape of $ABC$, so option 5 is false.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Direction angle** of $(x, y)$: reference angle $\alpha = \arctan\tfrac{|y|}{|x|}$, then by quadrant: I $\alpha$, II $180^\circ - \alpha$, III $180^\circ + \alpha$, IV $360^\circ - \alpha$. Find the quadrant **first**.
- **Components** from length and angle: $\mathbf{v} = |\mathbf{v}|(\cos\theta, \sin\theta)$, $\theta$ from the positive $x$-axis. Convert other angles first.
- **Resultant force:** components of each force, add, then length $\sqrt{F_x^2 + F_y^2}$ and direction angle.
- **Cross product** ($\mathbb{R}^3$ only): $\mathbf{a} \times \mathbf{b} = (a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1)$. Minus sign on the middle term of the determinant.
- **Properties:** perpendicular to $\mathbf{a}$ and $\mathbf{b}$ (check with dot products); $\mathbf{b} \times \mathbf{a} = -\mathbf{a} \times \mathbf{b}$; parallel vectors give $\mathbf{0}$; $|\mathbf{a} \times \mathbf{b}| = |\mathbf{a}||\mathbf{b}|\sin\theta$.
- **Areas:** parallelogram $|\mathbf{a} \times \mathbf{b}|$; triangle $\tfrac12|\overrightarrow{AB} \times \overrightarrow{AC}|$.
- **Shapes:** corners $P,\ P + \mathbf{a},\ P + \mathbf{b},\ P + \mathbf{a} + \mathbf{b}$; midpoint $\tfrac12(A + B)$; altitude $h_C = |\overrightarrow{AB} \times \overrightarrow{AC}| / |\overrightarrow{AB}|$.

Next up: the **Vectors Exam Set**, with every question from the "Vectors" sheet and solutions step by step.

---

## Check: Final

? Let $\mathbf{a} = (1, 0, 0)$ and $\mathbf{b} = (0, 2, 0)$. Which statement is true?

1. The triangle with sides $\mathbf{a}$ and $\mathbf{b}$ has area $2$.
2. $\mathbf{a} \times \mathbf{b} = 0$, because $\mathbf{a} \cdot \mathbf{b} = 0$.
3. $\mathbf{a} \times \mathbf{b} = (0, 0, -2)$, and the parallelogram has area $2$.
4. $\mathbf{a} \times \mathbf{b} = \mathbf{b} \times \mathbf{a}$, because the vectors are perpendicular.
5. $\mathbf{a} \times \mathbf{b} = (0, 0, 2)$, and the triangle with sides $\mathbf{a}$ and $\mathbf{b}$ has area $1$.

**Correct:** 5

**Explain:** $\mathbf{a} \times \mathbf{b} = (0 \cdot 0 - 0 \cdot 2,\ -(1 \cdot 0 - 0 \cdot 0),\ 1 \cdot 2 - 0 \cdot 0) = (0, 0, 2)$, which is $2\mathbf{i} \times \mathbf{j} = 2\mathbf{k}$. The parallelogram has area $2$, so the triangle has area $1$. Option 2 mixes up the two products: a zero **dot** product means perpendicular, and then the cross product is as long as possible. Option 3 has the wrong sign. Option 4 is false: swapping always flips the sign. Option 1 forgets to halve.

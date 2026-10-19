---
topic: unit-vectors
title: Unit vectors
order: 30
kps:
  - key: unit-vector
    title: "Finding the unit vector parallel to a given vector by dividing by its length"
    prerequisites: [vector-magnitude/vector-magnitude]
---

# Lesson: full
:: id=unit-vectors-lesson minutes=18 title="Unit vectors"

## A vector of length one
:: role=tutorial kp=unit-vector

A **unit vector** is a vector whose magnitude is exactly $1$. Unit vectors are useful because they carry only a **direction**: the length is fixed at $1$, so nothing but "which way?" is left.

Any non-zero vector $\vec a$ has a unit vector pointing the same way. To get it, divide $\vec a$ by its own length:

$$\vec u = \frac{\vec a}{|\vec a|} = \frac{1}{|\vec a|}\,\vec a.$$

Why does this work? Multiplying a vector by a positive number $k$ stretches it to $k$ times its length without turning it. So $|k\vec a| = k|\vec a|$. With $k = 1/|\vec a|$ the new length is $\dfrac{1}{|\vec a|} \cdot |\vec a| = 1$. And since $k > 0$, the arrow still points the same way. We say $\vec u$ is **parallel** to $\vec a$ and has the same direction.

If $|\vec a| = 8$, then $\vec u = \tfrac18\vec a$.

---

## Example: the length is given
:: role=example kp=unit-vector id=unit-vectors-sec1

The vector $\vec a$ has magnitude $8$. Find a unit vector parallel to $\vec a$.

**Step 1: recall the formula.** The unit vector in the direction of $\vec a$ is $\vec u = \dfrac{\vec a}{|\vec a|}$. It needs only the length of $\vec a$, not its components.

**Step 2: substitute the length.** Here $|\vec a| = 8$, so

$$\vec u = \frac{\vec a}{8} = \frac18\,\vec a.$$

**Step 3: check.** The length of $\vec u$ is $\tfrac18 \cdot |\vec a| = \tfrac18 \cdot 8 = 1$, so $\vec u$ is a unit vector, and the positive factor $\tfrac18$ keeps its direction.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-1a
? The vector $\vec b$ has magnitude $10$. The vector $\vec u = k\vec b$ is a unit vector with the same direction as $\vec b$. Find $k$.

**Answer:** \frac{1}{10}

**Solution:**
**Step:** The unit vector in the direction of $\vec b$ is $\vec u = \dfrac{1}{|\vec b|}\vec b$, so the factor is $k = \dfrac{1}{|\vec b|}$.
**Step:** With $|\vec b| = 10$ this gives $k = \dfrac{1}{10}$. Check: $|\vec u| = \tfrac{1}{10} \cdot 10 = 1$.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-1b
? The vector $\vec v$ has magnitude $\tfrac12$. The vector $\vec u = k\vec v$ is a unit vector with the same direction as $\vec v$. Find $k$.

**Answer:** 2

**Solution:**
**Step:** The factor is $k = \dfrac{1}{|\vec v|}$, because $|k\vec v| = k|\vec v|$ must equal $1$.
**Step:** Here $|\vec v| = \tfrac12$, so $k = 1 \div \tfrac12 = 2$. This time the vector is too short, so we stretch it by $2$ instead of shrinking it. Check: $2 \cdot \tfrac12 = 1$.

---

## Unit vector from components
:: role=tutorial kp=unit-vector

When the vector is given by its components, we do not have its length yet. So the method has two stages: **(1)** find $|\vec a|$ with $\sqrt{a_1^2 + a_2^2 + a_3^2}$, **(2)** divide every component by it:

$$\vec u = \frac{1}{|\vec a|}\begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix} = \begin{pmatrix} a_1/|\vec a| \\ a_2/|\vec a| \\ a_3/|\vec a| \end{pmatrix}.$$

The answer keeps the signs of the components of $\vec a$, since we divide by a positive number. If the length is a surd, such as $\sqrt{35}$, we simply leave $\sqrt{35}$ in each denominator.

---

## Example: components given
:: role=example kp=unit-vector id=unit-vectors-sec2

Find a unit vector parallel to $\vec a = \begin{pmatrix} -1 \\ 5 \\ 3 \end{pmatrix}$.

**Step 1: recall the method.** First compute the length $|\vec a| = \sqrt{a_1^2 + a_2^2 + a_3^2}$. Then $\vec u = \dfrac{1}{|\vec a|}\vec a$.

**Step 2: the length.** The squares are $(-1)^2 = 1$, $5^2 = 25$ and $3^2 = 9$. Their sum is $35$, so $|\vec a| = \sqrt{35}$.

**Step 3: divide each component by the length.**

$$\vec u = \frac{1}{\sqrt{35}}\begin{pmatrix} -1 \\ 5 \\ 3 \end{pmatrix} = \begin{pmatrix} -\dfrac{1}{\sqrt{35}} \\[2mm] \dfrac{5}{\sqrt{35}} \\[2mm] \dfrac{3}{\sqrt{35}} \end{pmatrix}.$$

**Step 4: check.** The squares of the components of $\vec u$ should add to $1$: $\dfrac{1 + 25 + 9}{35} = \dfrac{35}{35} = 1$.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-2a
? Find a unit vector parallel to $\vec a = \begin{pmatrix} 6 \\ -2 \\ 3 \end{pmatrix}$.

**Answer:** \begin{pmatrix} \frac{6}{7} \\ -\frac{2}{7} \\ \frac{3}{7} \end{pmatrix}

**Solution:**
**Step:** First the length: $|\vec a| = \sqrt{6^2 + (-2)^2 + 3^2} = \sqrt{36 + 4 + 9} = \sqrt{49} = 7$.
**Step:** Divide every component by $7$: $\vec u = \dfrac17(6, -2, 3) = \left(\tfrac67, -\tfrac27, \tfrac37\right)$. Check: $\tfrac{36 + 4 + 9}{49} = 1$.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-2b
? Find a unit vector parallel to $\vec p = \langle 0, 0, -4\rangle$. Write it as a column vector.

**Answer:** \begin{pmatrix} 0 \\ 0 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The length is $|\vec p| = \sqrt{0^2 + 0^2 + (-4)^2} = \sqrt{16} = 4$. A vector along one axis has a length equal to the size of its single non-zero component.
**Step:** Divide by $4$: $\vec u = \tfrac14(0, 0, -4) = (0, 0, -1)$. The sign stays negative, because the unit vector must keep pointing the same way as $\vec p$, down the $z$-axis.

---

## Reading a vector from a diagram
:: role=tutorial kp=unit-vector

Sometimes the vector is drawn on a grid. Then its components are the **horizontal and vertical steps from the tail to the head**: the head's coordinates minus the tail's coordinates, as in the last lesson. Once you have the components, the method is the one above.

A right-angled triangle is hidden in the picture. The horizontal step and the vertical step are its two shorter sides, and the arrow is its longest side, so Pythagoras gives the length in 2D: $|\vec a| = \sqrt{a_1^2 + a_2^2}$.

---

## Example: a vector in a picture
:: role=example kp=unit-vector id=unit-vectors-sec3

![Vector a drawn from A(1,1) to B(6,3) on x and y axes with dashed guides to the coordinates](https://posh-nightingale-269.convex.site/dojo/figures/19a0873686e19324.svg)

Find a unit vector parallel to $\vec a$, the arrow from $A$ to $B$.

**Step 1: read the components.** The tail $A$ is at $(1, 1)$ and the head $B$ at $(6, 3)$. The dashed guides show both. Head minus tail gives $\vec a = (6 - 1,\ 3 - 1) = (5, 2)$: five steps right and two steps up.

**Step 2: the length.** The two steps are the legs of a right triangle, so $|\vec a| = \sqrt{5^2 + 2^2} = \sqrt{29}$.

**Step 3: divide by the length.**

$$\vec u = \frac{1}{\sqrt{29}}\begin{pmatrix} 5 \\ 2 \end{pmatrix} = \begin{pmatrix} \dfrac{5}{\sqrt{29}} \\[2mm] \dfrac{2}{\sqrt{29}} \end{pmatrix}.$$

**Step 4: check.** The arrow rises less than it runs, and $\vec u$ has $2/\sqrt{29} \approx 0.37$ in the $y$ part and $5/\sqrt{29} \approx 0.93$ in the $x$ part. The squares add to $\tfrac{25 + 4}{29} = 1$.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-3a
? Find a unit vector parallel to $\vec c$, the arrow from $A$ to $B$ in the picture. Write it as a column vector.

![Vector c drawn from A(1,2) to B(5,5) on x and y axes with dashed guides to the coordinates](https://posh-nightingale-269.convex.site/dojo/figures/2e9f1e3af8f6cdd1.svg)

**Answer:** \begin{pmatrix} \frac{4}{5} \\ \frac{3}{5} \end{pmatrix}

**Solution:**
**Step:** Read the components as head minus tail: $A = (1, 2)$ and $B = (5, 5)$, so $\vec c = (4, 3)$.
**Step:** The length is $\sqrt{4^2 + 3^2} = \sqrt{25} = 5$. Divide each component by $5$: $\vec u = \left(\tfrac45, \tfrac35\right)$. Check: $\tfrac{16 + 9}{25} = 1$.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-3b
? Find a unit vector parallel to $\vec d$, the arrow from $A$ to $B$ in the picture. Write it as a column vector.

![Vector d drawn from A(2,1) to B(3,5) on x and y axes with dashed guides to the coordinates](https://posh-nightingale-269.convex.site/dojo/figures/5f82544a7c24b101.svg)

**Answer:** \begin{pmatrix} \frac{1}{\sqrt{17}} \\ \frac{4}{\sqrt{17}} \end{pmatrix}

**Solution:**
**Step:** From the picture $A = (2, 1)$ and $B = (3, 5)$, so $\vec d = (3 - 2,\ 5 - 1) = (1, 4)$: one step right and four up.
**Step:** The length is $\sqrt{1^2 + 4^2} = \sqrt{17}$, so $\vec u = \dfrac{1}{\sqrt{17}}(1, 4)$. Check: $\tfrac{1 + 16}{17} = 1$.

---

## The unit vector of a sum
:: role=tutorial kp=unit-vector

The same method works for a **sum** of vectors, as long as we first find the sum $\vec s = \vec a + \vec b$ as one vector. Then $\vec u = \dfrac{\vec s}{|\vec s|}$.

Think of the sum as the arrow from the tail of $\vec a$ to the head of $\vec b$ when they are placed head to tail. When $\vec a$ and $\vec b$ point in perpendicular directions, such as east and south, the two vectors and their sum form a right triangle, so $|\vec a + \vec b|^2 = |\vec a|^2 + |\vec b|^2$. Always find the sum first. The length of a sum is **not** $|\vec a| + |\vec b|$.

---

## Example: the unit vector of a sum
:: role=example kp=unit-vector id=unit-vectors-sec4

The vector $\vec a$ points due east with magnitude $3$, and the vector $\vec b$ points due south with magnitude $6$. Find a unit vector parallel to $\vec a + \vec b$.

**Step 1: put the vectors in components.** Let east be the positive $x$ direction and north the positive $y$ direction. Then $\vec a = (3, 0)$ and, since south is negative $y$, $\vec b = (0, -6)$.

**Step 2: find the sum.** Add matching components: $\vec a + \vec b = (3, -6)$.

**Step 3: its length.** $|\vec a + \vec b| = \sqrt{3^2 + (-6)^2} = \sqrt{45} = 3\sqrt5$. This is the right-triangle shortcut $\sqrt{|\vec a|^2 + |\vec b|^2} = \sqrt{9 + 36}$ in action. It is not $3 + 6 = 9$.

**Step 4: divide the sum by its length.**

$$\vec u = \frac{1}{3\sqrt5}\begin{pmatrix} 3 \\ -6 \end{pmatrix} = \begin{pmatrix} \dfrac{1}{\sqrt5} \\[2mm] -\dfrac{2}{\sqrt5} \end{pmatrix}.$$

**Step 5: check.** $\tfrac{1 + 4}{5} = 1$. The unit vector points right and down, which is what the sum of an east vector and a south vector should do.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-4a
? The vector $\vec a$ points due east with magnitude $8$ and the vector $\vec b$ points due north with magnitude $15$. Take east as the positive $x$ direction and north as the positive $y$ direction. Find a unit vector parallel to $\vec a + \vec b$, as a column vector.

**Answer:** \begin{pmatrix} \frac{8}{17} \\ \frac{15}{17} \end{pmatrix}

**Solution:**
**Step:** In components $\vec a = (8, 0)$ and $\vec b = (0, 15)$, so the sum is $(8, 15)$, and its length is $\sqrt{64 + 225} = \sqrt{289} = 17$.
**Step:** Divide the sum by $17$: $\vec u = \left(\tfrac{8}{17}, \tfrac{15}{17}\right)$. Check: $\tfrac{64 + 225}{289} = 1$.

---

:: role=check kp=unit-vector id=unit-vectors-lesson-check-4b
? The vector $\vec a$ points due west with magnitude $2$ and the vector $\vec b$ points due north with magnitude $3$. Take east as the positive $x$ direction and north as the positive $y$ direction. Find a unit vector parallel to $\vec a + \vec b$, as a column vector.

**Answer:** \begin{pmatrix} -\frac{2}{\sqrt{13}} \\ \frac{3}{\sqrt{13}} \end{pmatrix}

**Solution:**
**Step:** West is the negative $x$ direction, so $\vec a = (-2, 0)$ and $\vec b = (0, 3)$. The sum is $(-2, 3)$ and its length is $\sqrt{4 + 9} = \sqrt{13}$.
**Step:** Divide: $\vec u = \dfrac{1}{\sqrt{13}}(-2, 3)$. Check: $\tfrac{4 + 9}{13} = 1$.

---

# Lesson: recap
:: id=unit-vectors-recap minutes=4 title="Recap: unit vectors"

## Unit vectors in one minute
:: role=tutorial kp=unit-vector

A unit vector has length $1$. The one parallel to $\vec a$ is

$$\vec u = \frac{\vec a}{|\vec a|}.$$

Find the components first (from a diagram: head minus tail; for a sum: add first), then the length, then divide every component by the length.

**Fresh example.** For $\vec a = (2, -2, 1)$: $|\vec a| = \sqrt{4 + 4 + 1} = 3$, so $\vec u = \left(\tfrac23, -\tfrac23, \tfrac13\right)$.

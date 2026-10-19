---
topic: vector-magnitude
title: The length of a vector
order: 20
kps:
  - key: vector-magnitude
    title: "The magnitude of a vector from its components or from two points"
    prerequisites: [vector-arithmetic/vector-arithmetic]
---

# Lesson: full
:: id=vector-magnitude-lesson minutes=12 title="The length of a vector"

## Pythagoras in three dimensions
:: role=tutorial kp=vector-magnitude

The **magnitude** (or **length**, or **norm**) of a vector $\vec a$ is the length of its arrow. We write it $|\vec a|$ or $\|\vec a\|$. It is a single non-negative number, not a vector.

Take $\vec a = (a_1, a_2, a_3)$. Walk $a_1$ along $x$ and $a_2$ along $y$. That takes you to a point whose distance from the start, by Pythagoras, is $\sqrt{a_1^2 + a_2^2}$. Now rise $a_3$ in the $z$ direction. This is a second right angle, with legs $\sqrt{a_1^2 + a_2^2}$ and $a_3$, so the arrow has length $\sqrt{\left(\sqrt{a_1^2 + a_2^2}\right)^2 + a_3^2}$. Simplified:

$$|\vec a| = \sqrt{a_1^2 + a_2^2 + a_3^2}.$$

Square every component, add, and take the square root. Squaring makes every term non-negative, so the signs of the components do not matter: $(-5)^2 = 5^2 = 25$.

---

## Example: magnitude from components
:: role=example kp=vector-magnitude id=vector-magnitude-sec1

Find $|\vec a|$ for $\vec a = \begin{pmatrix} 1 \\ -4 \\ 6 \end{pmatrix}$.

**Step 1: recall the formula.** For $\vec a = (a_1, a_2, a_3)$ the magnitude is $|\vec a| = \sqrt{a_1^2 + a_2^2 + a_3^2}$, where $a_1, a_2, a_3$ are the three components.

**Step 2: set up.** Here $a_1 = 1,\ a_2 = -4,\ a_3 = 6$.

**Step 3: square each component and add.** Put the negative number in brackets so the whole number is squared, which gives a positive result:

$$1^2 + (-4)^2 + 6^2 = 1 + 16 + 36 = 53.$$

**Step 4: take the square root.** $|\vec a| = \sqrt{53}$. This is not a perfect square and has no square factor, so we leave it as it is.

**Step 5: sanity check.** The largest component is $6$ in size, and the length can never be smaller than that. $\sqrt{53} \approx 7.3 \geq 6$, as it should be.

---

:: role=check kp=vector-magnitude id=vector-magnitude-lesson-check-1a
? Find $|\vec u|$ for $\vec u = \begin{pmatrix} 2 \\ -3 \\ 6 \end{pmatrix}$.

**Answer:** 7

**Solution:**
**Step:** The formula is $|\vec u| = \sqrt{u_1^2 + u_2^2 + u_3^2}$. Each component is squared, so the minus sign on $-3$ disappears.
**Step:** $2^2 + (-3)^2 + 6^2 = 4 + 9 + 36 = 49$, and $\sqrt{49} = 7$. This is a perfect square, so the length is the whole number $7$.

---

:: role=check kp=vector-magnitude id=vector-magnitude-lesson-check-1b
? Find $|\vec w|$ for $\vec w = \langle 5, 5, -5\rangle$. Give an exact value, simplified.

**Answer:** 5\sqrt{3}

**Solution:**
**Step:** Use $|\vec w| = \sqrt{w_1^2 + w_2^2 + w_3^2}$. All three components have size $5$, so each square is $25$.
**Step:** The sum is $25 + 25 + 25 = 75$. Since $75 = 25 \cdot 3$, we can take the $25$ out of the root: $\sqrt{75} = 5\sqrt{3}$.

---

## The vector between two points
:: role=tutorial kp=vector-magnitude

Often we are given two points, not a vector. The vector that goes **from $A$ to $B$** is written $\overrightarrow{AB}$, and its components are the coordinates of the head minus the coordinates of the tail:

$$\overrightarrow{AB} = B - A = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3).$$

To see why, think of the two position vectors from the origin: going from $A$ to $B$ means going back to the origin along $-\vec{OA}$ and then out along $\vec{OB}$, so $\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$.

The length of $\overrightarrow{AB}$ is the **distance between the points**:

$$|\overrightarrow{AB}| = \sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2}.$$

Because of the squares, the order of $A$ and $B$ does not change the distance.

---

## Example: magnitude from two points
:: role=example kp=vector-magnitude id=vector-magnitude-sec2

Let $A(2, 3, -1)$ and $B(5, -1, 3)$. Find $|\overrightarrow{AB}|$.

**Step 1: recall the method.** First build $\overrightarrow{AB} = B - A$ (head minus tail), then apply the magnitude formula $|\vec v| = \sqrt{v_1^2 + v_2^2 + v_3^2}$.

**Step 2: subtract the coordinates.** Take the coordinates of $B$ and subtract those of $A$ in each position:

$$\overrightarrow{AB} = \begin{pmatrix} 5 - 2 \\ -1 - 3 \\ 3 - (-1) \end{pmatrix} = \begin{pmatrix} 3 \\ -4 \\ 4 \end{pmatrix}.$$

**Step 3: apply the formula.**

$$|\overrightarrow{AB}| = \sqrt{3^2 + (-4)^2 + 4^2} = \sqrt{9 + 16 + 16} = \sqrt{41}.$$

**Step 4: check.** Subtracting the other way round gives $(-3, 4, -4)$, with the same squares, so the same length. Distance does not depend on which point we start from.

---

:: role=check kp=vector-magnitude id=vector-magnitude-lesson-check-2a
? Let $A(-1, 4, 0)$ and $B(3, 1, 12)$. Find $|\overrightarrow{AB}|$.

**Answer:** 13

**Solution:**
**Step:** First $\overrightarrow{AB} = B - A = (3 - (-1),\ 1 - 4,\ 12 - 0) = (4, -3, 12)$. We subtract the tail from the head in every position.
**Step:** Then $|\overrightarrow{AB}| = \sqrt{4^2 + (-3)^2 + 12^2} = \sqrt{16 + 9 + 144} = \sqrt{169} = 13$.

---

:: role=check kp=vector-magnitude id=vector-magnitude-lesson-check-2b
? Let $A(0, 5, -3)$ and $B(2, 3, 1)$. Find the distance between $A$ and $B$. Give an exact value, simplified.

**Answer:** 2\sqrt{6}

**Solution:**
**Step:** The distance between two points is the length of $\overrightarrow{AB} = (2 - 0,\ 3 - 5,\ 1 - (-3)) = (2, -2, 4)$.
**Step:** $|\overrightarrow{AB}| = \sqrt{4 + 4 + 16} = \sqrt{24}$. Since $24 = 4 \cdot 6$, this simplifies to $2\sqrt{6}$.

---

# Lesson: recap
:: id=vector-magnitude-recap minutes=3 title="Recap: the length of a vector"

## Magnitude in one minute
:: role=tutorial kp=vector-magnitude

$$|\vec a| = \sqrt{a_1^2 + a_2^2 + a_3^2}, \qquad \overrightarrow{AB} = B - A, \qquad \text{distance}(A, B) = |\overrightarrow{AB}|.$$

Square, add, take the root. For two points, subtract head minus tail first.

**Fresh example.** For $\vec a = (2, 3, 6)$: $4 + 9 + 36 = 49$, so $|\vec a| = 7$. For $A(1, 1, 1)$ and $B(3, 1, 2)$: $\overrightarrow{AB} = (2, 0, 1)$, so the distance is $\sqrt{5}$.

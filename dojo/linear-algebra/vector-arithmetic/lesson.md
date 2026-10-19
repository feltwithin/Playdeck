---
topic: vector-arithmetic
title: Adding and scaling vectors
order: 10
kps:
  - key: vector-arithmetic
    title: "Adding, subtracting and scaling vectors component by component"
    prerequisites: []
---

# Lesson: full
:: id=vector-arithmetic-lesson minutes=18 title="Adding and scaling vectors"

## A vector is a list of numbers
:: role=tutorial kp=vector-arithmetic

A vector in space is a list of three numbers, called its **components**: how far it goes along the $x$-axis, the $y$-axis and the $z$-axis. We write the list in any of three equivalent ways:

$$\vec a = \begin{pmatrix} 7 \\ 3 \\ 5 \end{pmatrix} = \langle 7, 3, 5\rangle = 7\mathbf i + 3\mathbf j + 5\mathbf k.$$

The first is a **column vector**, the one this course uses. The second is angle-bracket form. The third uses the unit vectors $\mathbf i, \mathbf j, \mathbf k$ along the three axes. They all say the same thing, so everything below works in each notation.

**Adding and subtracting.** Two vectors are added by adding the components that sit in the same position: $x$ with $x$, $y$ with $y$, $z$ with $z$. Subtraction works the same way:

$$\begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix} \pm \begin{pmatrix} b_1 \\ b_2 \\ b_3 \end{pmatrix} = \begin{pmatrix} a_1 \pm b_1 \\ a_2 \pm b_2 \\ a_3 \pm b_3 \end{pmatrix}.$$

Both vectors must have the same number of components, otherwise there is nothing to pair up. Keep the order for subtraction: $\vec a - \vec b$ takes $\vec b$ **away from** $\vec a$.

---

## Example: sums and differences
:: role=example kp=vector-arithmetic id=vector-arithmetic-sec1

Let $\vec a = \begin{pmatrix} 5 \\ -2 \\ 3 \end{pmatrix}$ and $\vec b = \begin{pmatrix} -1 \\ 4 \\ -6 \end{pmatrix}$. Find $\vec a - \vec b$.

**Step 1: recall the rule.** To subtract two vectors we subtract the matching components, always "first vector minus second vector":

$$\vec a - \vec b = \begin{pmatrix} a_1 - b_1 \\ a_2 - b_2 \\ a_3 - b_3 \end{pmatrix}.$$

**Step 2: set up.** Here $a_1 = 5,\ a_2 = -2,\ a_3 = 3$ and $b_1 = -1,\ b_2 = 4,\ b_3 = -6$.

**Step 3: subtract position by position.** Be careful with the minus signs. Taking away a negative number adds, so

$$\vec a - \vec b = \begin{pmatrix} 5 - (-1) \\ -2 - 4 \\ 3 - (-6) \end{pmatrix} = \begin{pmatrix} 6 \\ -6 \\ 9 \end{pmatrix}.$$

**Step 4: check.** Add $\vec b$ back to the result. We should get $\vec a$ again: $6 + (-1) = 5$, $-6 + 4 = -2$, $9 + (-6) = 3$. It does.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-1a
? Let $\vec u = \begin{pmatrix} 4 \\ -3 \\ 0 \end{pmatrix}$ and $\vec v = \begin{pmatrix} -2 \\ 5 \\ 7 \end{pmatrix}$. Find $\vec u + \vec v$.

**Answer:** \begin{pmatrix} 2 \\ 2 \\ 7 \end{pmatrix}

**Solution:**
**Step:** To add vectors we add matching components: $\vec u + \vec v = (u_1 + v_1,\ u_2 + v_2,\ u_3 + v_3)$. Nothing is carried between positions.
**Step:** Position by position: $4 + (-2) = 2$, then $-3 + 5 = 2$, then $0 + 7 = 7$. So $\vec u + \vec v = \begin{pmatrix} 2 \\ 2 \\ 7 \end{pmatrix}$.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-1b
? Let $\vec p = \langle 6, 1, -4\rangle$ and $\vec q = \langle -3, 1, 2\rangle$. Find $\vec p - \vec q$ and write it as a column vector.

**Answer:** \begin{pmatrix} 9 \\ 0 \\ -6 \end{pmatrix}

**Solution:**
**Step:** The rule is $\vec p - \vec q = (p_1 - q_1,\ p_2 - q_2,\ p_3 - q_3)$. Angle brackets and columns hold the same three numbers, so we subtract in the same way and then write the result as a column.
**Step:** $6 - (-3) = 9$, since taking away a negative adds. Then $1 - 1 = 0$, and $-4 - 2 = -6$. The answer is $\begin{pmatrix} 9 \\ 0 \\ -6 \end{pmatrix}$.

---

## Multiplying a vector by a number
:: role=tutorial kp=vector-arithmetic

A plain number is called a **scalar**. To multiply a vector by a scalar $k$, multiply **every** component by $k$:

$$k\begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix} = \begin{pmatrix} k a_1 \\ k a_2 \\ k a_3 \end{pmatrix}.$$

Geometrically the arrow gets $|k|$ times as long. If $k$ is negative, it also turns around and points the opposite way. Dividing by a number, such as $\tfrac12\vec a$ or $\vec a / 4$, is the same as multiplying by the fraction $\tfrac12$ or $\tfrac14$.

The most common slip is to multiply only the first component. Every one of the three gets multiplied.

---

## Example: multiplying by a scalar
:: role=example kp=vector-arithmetic id=vector-arithmetic-sec2

Let $\vec v = \begin{pmatrix} 2 \\ -4 \\ 1 \end{pmatrix}$. Find $-3\vec v$.

**Step 1: recall the rule.** A scalar $k$ multiplies each component: $k\vec v = (kv_1,\ kv_2,\ kv_3)$.

**Step 2: set up.** Here $k = -3$ and $v_1 = 2,\ v_2 = -4,\ v_3 = 1$.

**Step 3: multiply every component by $-3$.** Watch the signs: a negative times a positive is negative, and a negative times a negative is positive.

$$-3\vec v = \begin{pmatrix} -3 \cdot 2 \\ -3 \cdot (-4) \\ -3 \cdot 1 \end{pmatrix} = \begin{pmatrix} -6 \\ 12 \\ -3 \end{pmatrix}.$$

**Step 4: check.** The original arrow pointed mostly in the negative $y$ direction. After multiplying by $-3$ it is three times as long and reversed, so its $y$-component should be large and positive: $12$. It is.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-2a
? Let $\vec w = \begin{pmatrix} -8 \\ 6 \\ -2 \end{pmatrix}$. Find $\tfrac12 \vec w$.

**Answer:** \begin{pmatrix} -4 \\ 3 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The rule is $k\vec w = (kw_1,\ kw_2,\ kw_3)$. Here $k = \tfrac12$, so every component is halved.
**Step:** Halving each: $\tfrac12(-8) = -4$, $\tfrac12(6) = 3$, $\tfrac12(-2) = -1$. So $\tfrac12\vec w = \begin{pmatrix} -4 \\ 3 \\ -1 \end{pmatrix}$, an arrow half as long and pointing the same way.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-2b
? Let $\vec m = \langle 2, 0, -3\rangle$. Find $5\vec m$ and write it as a column vector.

**Answer:** \begin{pmatrix} 10 \\ 0 \\ -15 \end{pmatrix}

**Solution:**
**Step:** Multiply each component of $\vec m$ by the scalar $5$: $5\vec m = (5m_1,\ 5m_2,\ 5m_3)$. Including the middle component, even though it is zero.
**Step:** $5 \cdot 2 = 10$, $5 \cdot 0 = 0$ and $5 \cdot (-3) = -15$. The result is $\begin{pmatrix} 10 \\ 0 \\ -15 \end{pmatrix}$.

---

## Combining both operations
:: role=tutorial kp=vector-arithmetic

Expressions such as $4\vec a - 3\vec b$ use both operations. Work the way you would with numbers: **scalar multiples first, then add or subtract**. So $4\vec a - 3\vec b$ means "scale $\vec a$ by $4$, scale $\vec b$ by $3$, then subtract the second result from the first".

You can do it in two clean stages, or in one stage by writing each component as an expression such as $4a_1 - 3b_1$. The two stages are safer on paper because each line only does one kind of arithmetic.

---

## Example: scaling and then adding
:: role=example kp=vector-arithmetic id=vector-arithmetic-sec3

Let $\vec a = \begin{pmatrix} 2 \\ -1 \\ 4 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 3 \\ 0 \\ -2 \end{pmatrix}$. Find $4\vec a - 3\vec b$.

**Step 1: recall the order.** In an expression with scalar multiples and sums, the scalar multiples are done first, and then the vectors are added or subtracted component by component.

**Step 2: scale each vector.** Multiply every component of $\vec a$ by $4$, and every component of $\vec b$ by $3$:

$$4\vec a = \begin{pmatrix} 8 \\ -4 \\ 16 \end{pmatrix}, \qquad 3\vec b = \begin{pmatrix} 9 \\ 0 \\ -6 \end{pmatrix}.$$

**Step 3: subtract.** Now take the second vector away from the first, position by position:

$$4\vec a - 3\vec b = \begin{pmatrix} 8 - 9 \\ -4 - 0 \\ 16 - (-6) \end{pmatrix} = \begin{pmatrix} -1 \\ -4 \\ 22 \end{pmatrix}.$$

**Step 4: check one component by itself.** The third component should be $4 \cdot 4 - 3 \cdot (-2) = 16 + 6 = 22$. It matches.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-3a
? Let $\vec p = \begin{pmatrix} 1 \\ -2 \\ 0 \end{pmatrix}$ and $\vec q = \begin{pmatrix} -1 \\ 4 \\ 5 \end{pmatrix}$. Find $3\vec p + 2\vec q$.

**Answer:** \begin{pmatrix} 1 \\ 2 \\ 10 \end{pmatrix}

**Solution:**
**Step:** Scalar multiples come first, then the sum. Scale $\vec p$ by $3$ and $\vec q$ by $2$ componentwise: $3\vec p = (3, -6, 0)$ and $2\vec q = (-2, 8, 10)$.
**Step:** Add matching components: $3 + (-2) = 1$, $-6 + 8 = 2$, $0 + 10 = 10$. So $3\vec p + 2\vec q = \begin{pmatrix} 1 \\ 2 \\ 10 \end{pmatrix}$.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-3b
? Let $\vec m = \begin{pmatrix} 3 \\ 3 \\ -1 \end{pmatrix}$ and $\vec n = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$. Find $2\vec m - 5\vec n$.

**Answer:** \begin{pmatrix} 1 \\ 11 \\ -12 \end{pmatrix}

**Solution:**
**Step:** Scale first: $2\vec m = (6, 6, -2)$ and $5\vec n = (5, -5, 10)$. Every component of each vector is multiplied.
**Step:** Subtract position by position, keeping the order "first minus second": $6 - 5 = 1$, then $6 - (-5) = 11$, then $-2 - 10 = -12$. The answer is $\begin{pmatrix} 1 \\ 11 \\ -12 \end{pmatrix}$.

---

## Brackets and more than two vectors
:: role=tutorial kp=vector-arithmetic

Expressions can have brackets, as in $\vec a - (\vec b - \vec c)$. Vectors follow the same rules as numbers: work out the **inside of the bracket first**, as one vector, and then use it in the outer operation.

A minus sign in front of a bracket flips every sign inside it: $-(\vec b - \vec c) = -\vec b + \vec c$. Students often forget to flip the second term. When in doubt, evaluate the bracket to a single vector first and only then subtract. That cannot go wrong.

---

## Example: a bracket with three vectors
:: role=example kp=vector-arithmetic id=vector-arithmetic-sec4

Let $\vec a = \begin{pmatrix} 1 \\ 5 \\ -2 \end{pmatrix}$, $\vec b = \begin{pmatrix} 4 \\ -1 \\ 3 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 2 \\ 2 \\ -5 \end{pmatrix}$. Find $\vec a - (\vec b - \vec c)$.

**Step 1: recall the order.** Brackets come first. The bracket $\vec b - \vec c$ is a single vector, so we compute it and then subtract it from $\vec a$.

**Step 2: the bracket.** Subtract matching components of $\vec c$ from $\vec b$:

$$\vec b - \vec c = \begin{pmatrix} 4 - 2 \\ -1 - 2 \\ 3 - (-5) \end{pmatrix} = \begin{pmatrix} 2 \\ -3 \\ 8 \end{pmatrix}.$$

**Step 3: the outer subtraction.** Now $\vec a - (\vec b - \vec c)$ becomes $\vec a$ minus this vector:

$$\begin{pmatrix} 1 \\ 5 \\ -2 \end{pmatrix} - \begin{pmatrix} 2 \\ -3 \\ 8 \end{pmatrix} = \begin{pmatrix} -1 \\ 8 \\ -10 \end{pmatrix}.$$

**Step 4: check with the flipped signs.** The expression equals $\vec a - \vec b + \vec c$. In the first component, $1 - 4 + 2 = -1$. It matches.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-4a
? Let $\vec p = \begin{pmatrix} 3 \\ 0 \\ 1 \end{pmatrix}$, $\vec q = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$ and $\vec r = \begin{pmatrix} -2 \\ 1 \\ 4 \end{pmatrix}$. Find $\vec p - (\vec q + \vec r)$.

**Answer:** \begin{pmatrix} 4 \\ -3 \\ -2 \end{pmatrix}

**Solution:**
**Step:** The bracket is done first. $\vec q + \vec r = (1 + (-2),\ 2 + 1,\ -1 + 4) = (-1, 3, 3)$.
**Step:** Now subtract this vector from $\vec p$: $3 - (-1) = 4$, $0 - 3 = -3$, $1 - 3 = -2$. So the result is $\begin{pmatrix} 4 \\ -3 \\ -2 \end{pmatrix}$.

---

:: role=check kp=vector-arithmetic id=vector-arithmetic-lesson-check-4b
? Let $\vec u = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $\vec v = \begin{pmatrix} 5 \\ 0 \\ -2 \end{pmatrix}$ and $\vec w = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$. Find $2\vec u - (\vec v - 3\vec w)$.

**Answer:** \begin{pmatrix} 0 \\ -1 \\ 10 \end{pmatrix}

**Solution:**
**Step:** Work inside the bracket first, and scale before subtracting there. $3\vec w = (3, -3, 6)$, so $\vec v - 3\vec w = (5 - 3,\ 0 - (-3),\ -2 - 6) = (2, 3, -8)$.
**Step:** Scale the outside vector: $2\vec u = (2, 2, 2)$.
**Step:** Subtract the bracket result: $2 - 2 = 0$, $2 - 3 = -1$, $2 - (-8) = 10$. The answer is $\begin{pmatrix} 0 \\ -1 \\ 10 \end{pmatrix}$.

---

# Lesson: recap
:: id=vector-arithmetic-recap minutes=4 title="Recap: adding and scaling vectors"

## Vector arithmetic in one minute
:: role=tutorial kp=vector-arithmetic

Everything is done **one component at a time**.

$$\vec a \pm \vec b = (a_1 \pm b_1,\ a_2 \pm b_2,\ a_3 \pm b_3), \qquad k\vec a = (ka_1,\ ka_2,\ ka_3).$$

In a longer expression, do the brackets first, then the scalar multiples, then the additions and subtractions. A minus sign before a bracket flips every sign inside.

**Fresh example.** For $\vec a = (2, 0, -1)$ and $\vec b = (1, 3, 4)$, find $2\vec a - \vec b$. Scale: $2\vec a = (4, 0, -2)$. Subtract: $(4 - 1,\ 0 - 3,\ -2 - 4) = (3, -3, -6)$.

---
topic: linear-combinations
title: Linear combinations
order: 510
kps:
  - key: linear-combination
    title: "Finding the unknown coefficients (or the unknown vector) in a linear combination of vectors"
    prerequisites: [vector-arithmetic/vector-arithmetic, gaussian-elimination-nxm/gaussian-nxm]
---

# Lesson: full
:: id=linear-combinations-lesson minutes=22 title="Linear combinations"

## Weighted sums of vectors
:: role=tutorial kp=linear-combination

You already know how to scale a vector and how to add vectors. A **linear combination** does both at once: pick some vectors $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n$, multiply each by a number, and add the results:

$$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \dots + x_n\mathbf{v}_n.$$

The numbers $x_1, \dots, x_n$ are the **coefficients** (or **weights**). For example, with $\mathbf{v}_1 = (1, 2)$ and $\mathbf{v}_2 = (0, -1)$, the vector $4\mathbf{v}_1 - 3\mathbf{v}_2 = (4, 8) + (0, 3) = (4, 11)$ is a linear combination of $\mathbf{v}_1$ and $\mathbf{v}_2$ with coefficients $4$ and $-3$.

The questions in this lesson run the other way. We are told that some vector $\mathbf{b}$ equals a linear combination, one piece of it is unknown, and we must find that piece. Because vectors are equal exactly when **every component** is equal, one vector equation always becomes several ordinary equations, one per component.

---

## Example: one unknown coefficient
:: role=example kp=linear-combination id=linear-combination-sec1

Find $s$ if $2\mathbf{a}_1 + s\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} -2 \\ 1 \\ 4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 0 \\ 1 \\ 16 \end{pmatrix}$.

**Step 1: isolate the unknown term.** Only $s\,\mathbf{a}_2$ contains the unknown, so move the known part to the other side by subtracting $2\mathbf{a}_1$ from both sides: $s\,\mathbf{a}_2 = \mathbf{b} - 2\mathbf{a}_1$.

**Step 2: compute the right side.** $2\mathbf{a}_1 = (6, -2, 4)$, so $\mathbf{b} - 2\mathbf{a}_1 = (0 - 6,\ 1 + 2,\ 16 - 4) = (-6, 3, 12)$.

**Step 3: compare components.** We need $s(-2, 1, 4) = (-6, 3, 12)$, which says $-2s = -6$, $s = 3$ and $4s = 12$. All three components must give the same $s$.

**Step 4: read off the answer.** The three equations all say $s = 3$, so $s = 3$. Had they disagreed, there would be no such $s$: a single coefficient can only stretch $\mathbf{a}_2$, not turn it.

---

:: role=check kp=linear-combination id=linear-combinations-check-1a
? Find $t$ if $4\mathbf{a}_1 + t\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 3 \\ -2 \\ 5 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -2 \\ 4 \\ -18 \end{pmatrix}$.

**Answer:** -2

**Solution:**
**Step:** Isolate the unknown term: $t\,\mathbf{a}_2 = \mathbf{b} - 4\mathbf{a}_1$. Since $4\mathbf{a}_1 = (4, 0, -8)$, the right side is $(-2 - 4,\ 4 - 0,\ -18 + 8) = (-6, 4, -10)$.
**Step:** Compare with $t\,\mathbf{a}_2 = (3t, -2t, 5t)$. The first component gives $3t = -6$, so $t = -2$. The other two agree: $-2t = 4$ and $5t = -10$ both give $t = -2$.

---

:: role=check kp=linear-combination id=linear-combinations-check-1b
? Find $q$ if $3\mathbf{a}_1 + q\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ -3 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 7 \\ 0 \end{pmatrix}$.

**Answer:** 1

**Solution:**
**Step:** Subtract the known part: $q\,\mathbf{a}_2 = \mathbf{b} - 3\mathbf{a}_1 = (7, 0) - (6, 3) = (1, -3)$.
**Step:** The vector $q\,\mathbf{a}_2 = (q, -3q)$ must equal $(1, -3)$. The first component gives $q = 1$, and the second, $-3q = -3$, gives $q = 1$ as well. So $q = 1$.

---

## Solving for a vector
:: role=tutorial kp=linear-combination

Sometimes the unknown is a whole vector $\mathbf{x}$. The rules for vectors are the same as the rules for numbers, as long as we only add, subtract and scale: we can add or subtract a vector on both sides, and multiply or divide both sides by a nonzero number. So we isolate $\mathbf{x}$ exactly as we would in $a + 2x = b$, and then do the arithmetic component by component.

For instance, from $\mathbf{a} + 2\mathbf{x} = \mathbf{b}$ we get $2\mathbf{x} = \mathbf{b} - \mathbf{a}$, and then $\mathbf{x} = \tfrac12(\mathbf{b} - \mathbf{a})$. A question may instead give $\mathbf{x}$'s components $x_1, x_2, \dots$ and ask for some combination of them, such as $x_1 + x_2$: first find all of $\mathbf{x}$, then combine the entries it asks for.

---

## Example: a vector unknown
:: role=example kp=linear-combination id=linear-combination-sec2

Find $\mathbf{x}$ if $2\mathbf{a} + 4\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 5 \\ -3 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 14 \\ 0 \\ 10 \end{pmatrix}$.

**Step 1: isolate $\mathbf{x}$.** Subtract $2\mathbf{a}$ from both sides: $4\mathbf{x} = \mathbf{b} - 2\mathbf{a}$. Then divide both sides by $4$: $\mathbf{x} = \tfrac14(\mathbf{b} - 2\mathbf{a})$.

**Step 2: scale first.** $2\mathbf{a} = (10, -6, 2)$. Every component is multiplied by $2$, not only the first.

**Step 3: subtract and divide.** $\mathbf{b} - 2\mathbf{a} = (14 - 10,\ 0 + 6,\ 10 - 2) = (4, 6, 8)$, and so $\mathbf{x} = \tfrac14(4, 6, 8) = \left(1, \tfrac32, 2\right)$.

**Step 4: check.** Put it back: $2\mathbf{a} + 4\mathbf{x} = (10, -6, 2) + (4, 6, 8) = (14, 0, 10) = \mathbf{b}$ ✓.

---

:: role=check kp=linear-combination id=linear-combinations-check-2a
? Find $\mathbf{x}$ if $3\mathbf{a} + 2\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 1 \\ -2 \\ 4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 9 \\ 4 \\ 6 \end{pmatrix}$.

**Answer:** \begin{pmatrix} 3 \\ 5 \\ -3 \end{pmatrix}

**Solution:**
**Step:** Isolate the vector: $2\mathbf{x} = \mathbf{b} - 3\mathbf{a}$, so $\mathbf{x} = \tfrac12(\mathbf{b} - 3\mathbf{a})$. Here $3\mathbf{a} = (3, -6, 12)$.
**Step:** Then $\mathbf{b} - 3\mathbf{a} = (9 - 3,\ 4 + 6,\ 6 - 12) = (6, 10, -6)$, and halving gives $\mathbf{x} = (3, 5, -3)$. As a check, $3\mathbf{a} + 2\mathbf{x} = (3, -6, 12) + (6, 10, -6) = (9, 4, 6) = \mathbf{b}$ ✓.

---

:: role=check kp=linear-combination id=linear-combinations-check-2b
? Find $x_1 + x_2$ given that $\mathbf{a} - 5\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 4 \\ -1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -6 \\ 9 \\ 5 \\ 7 \end{pmatrix}$.

**Answer:** 0

**Solution:**
**Step:** Isolate $\mathbf{x}$: subtracting $\mathbf{b}$ and adding $5\mathbf{x}$ to both sides gives $5\mathbf{x} = \mathbf{a} - \mathbf{b}$, so $\mathbf{x} = \tfrac15(\mathbf{a} - \mathbf{b})$.
**Step:** Compute $\mathbf{a} - \mathbf{b} = (4 + 6,\ -1 - 9,\ 0 - 5,\ 2 - 7) = (10, -10, -5, -5)$, so $\mathbf{x} = (2, -2, -1, -1)$.
**Step:** The question asks only for the first two entries: $x_1 + x_2 = 2 + (-2) = 0$. The other entries were still needed along the way, because the whole vector is found at once.

---

## Several unknown coefficients
:: role=tutorial kp=linear-combination

When two or more coefficients are unknown, one vector equation such as $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$ is really a **system of linear equations**: scaling and adding vectors works one component at a time, so the first components give the first equation, the second components the second equation, and so on.

$$x_1\begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix} + x_2\begin{pmatrix} 0 \\ 3 \\ 1 \end{pmatrix} = \begin{pmatrix} 2x_1 \\ x_1 + 3x_2 \\ -x_1 + x_2 \end{pmatrix}$$

Note that the vectors become the **columns** of the coefficient matrix, and $\mathbf{d}$ becomes the right-hand column. So we can write the augmented matrix directly and use Gaussian elimination, as in the earlier lessons.

There are three possible outcomes: a **unique** solution, **no** solution (a row $0 = c$ with $c \ne 0$ appears: $\mathbf{d}$ is not a linear combination), or **infinitely many** (a free variable appears). Be careful with the middle case: with more equations than unknowns, the first two equations can give a neat answer that the third equation then rejects, so all equations must be checked.

---

## Example: two unknown coefficients
:: role=example kp=linear-combination id=linear-combination-sec3

Find $x_1 + x_2$ if $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, where $\mathbf{c}_1 = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 5 \\ 3 \\ 2 \end{pmatrix}$.

**Step 1: write the system.** Component by component, the vector equation says $x_1 + 3x_2 = 5$, then $2x_1 - x_2 = 3$, then $2x_2 = 2$. Three equations, two unknowns.

**Step 2: solve with the simplest equation.** The third equation is $2x_2 = 2$, so $x_2 = 1$. Put it in the first: $x_1 + 3(1) = 5$, so $x_1 = 2$.

**Step 3: check the equation we did not use.** With only two unknowns, one equation is left over and it must agree. The second equation gives $2(2) - 1 = 3$ ✓. If it had failed, no pair $(x_1, x_2)$ would work and $\mathbf{d}$ would not be a linear combination of $\mathbf{c}_1$ and $\mathbf{c}_2$.

**Step 4: answer.** $x_1 = 2$ and $x_2 = 1$, so $x_1 + x_2 = 3$. In vector form, $2\mathbf{c}_1 + \mathbf{c}_2 = \mathbf{d}$.

---

:: role=check kp=linear-combination id=linear-combinations-check-3a
? Find $x_1 + x_2$ if $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, where $\mathbf{c}_1 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 0 \\ 3 \\ 1 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 6 \\ 0 \\ -4 \end{pmatrix}$.

**Answer:** 2

**Solution:**
**Step:** The components give the system $2x_1 = 6$, then $x_1 + 3x_2 = 0$, then $-x_1 + x_2 = -4$.
**Step:** The first equation gives $x_1 = 3$. The second then gives $3 + 3x_2 = 0$, so $x_2 = -1$. The third equation must also hold: $-3 + (-1) = -4$ ✓.
**Step:** So $x_1 = 3$ and $x_2 = -1$, and $x_1 + x_2 = 2$.

---

:: role=check kp=linear-combination id=linear-combinations-check-3b
? Let $\mathbf{c}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 4 \\ 1 \\ 5 \end{pmatrix}$. If $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, what is $x_1 + x_2$?

1. $3$
2. $1$
3. $2$
4. $-1$
5. No solution

**Correct:** 5

**Solution:**
**Step:** The components give $x_1 + 2x_2 = 4$, then $x_2 = 1$, then $2x_1 - x_2 = 5$. The second equation gives $x_2 = 1$ at once, and the first then gives $x_1 = 4 - 2 = 2$. Those two equations alone would suggest $x_1 + x_2 = 3$, which is option 1.
**Step:** But there are three equations, so the third must hold too: $2(2) - 1 = 3$, not $5$. The equations contradict each other, so no coefficients work and $\mathbf{d}$ is not a linear combination of $\mathbf{c}_1$ and $\mathbf{c}_2$. The answer is option 5.

---

## Three unknown coefficients
:: role=tutorial kp=linear-combination

With three unknown coefficients, the equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$ gives an augmented matrix whose first three columns are $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ and whose last column is $\mathbf{b}$. Row-reduce it and read the solution, exactly as for any system.

$$\left[\begin{array}{ccc|c} \mathbf{a}_1 & \mathbf{a}_2 & \mathbf{a}_3 & \mathbf{b} \end{array}\right]$$

If a row $[0\ 0\ 0 \mid c]$ with $c \neq 0$ appears, $\mathbf{b}$ cannot be written as a combination of the three vectors.

---

## Example: three unknown coefficients
:: role=example kp=linear-combination id=linear-combination-sec4

Find $x_1 + x_2 + x_3$ if $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -1 \\ 3 \\ 3 \end{pmatrix}$.

**Step 1: build the augmented matrix.** The vectors are the columns and $\mathbf{b}$ is the last column:
$$\left[\begin{array}{ccc|c} 1 & 0 & 2 & -1 \\ 1 & 1 & 0 & 3 \\ 0 & 2 & 1 & 3 \end{array}\right]$$

**Step 2: clear below the first pivot.** $R_2 := R_2 - R_1$ turns row 2 into $[0\ \ 1\ \ -2 \mid 4]$. Row 3 already has a $0$ in the first column.

**Step 3: clear below the second pivot.** $R_3 := R_3 - 2R_2$ turns row 3 into $[0\ \ 0\ \ 5 \mid -5]$, because $1 - 2(-2) = 5$ and $3 - 2(4) = -5$.

**Step 4: back-substitute.** The last row says $5x_3 = -5$, so $x_3 = -1$. The second row says $x_2 - 2x_3 = 4$, so $x_2 = 4 + 2(-1) = 2$. The first row says $x_1 + 2x_3 = -1$, so $x_1 = -1 - 2(-1) = 1$.

**Step 5: answer.** $x_1 + x_2 + x_3 = 1 + 2 - 1 = 2$. In vector form, $\mathbf{a}_1 + 2\mathbf{a}_2 - \mathbf{a}_3 = \mathbf{b}$.

---

:: role=check kp=linear-combination id=linear-combinations-check-4a
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ -1 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 8 \\ 2 \\ 5 \end{pmatrix}$. If $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$, find $x_1 + x_2 + x_3$.

**Answer:** 4

**Solution:**
**Step:** The system is $x_1 + 2x_3 = 8$, then $x_2 + x_3 = 2$, then $2x_1 - x_2 = 5$. Use the augmented matrix with the three vectors as columns and $\mathbf{b}$ as the last column.
**Step:** Eliminate $x_1$ from the third equation with $R_3 := R_3 - 2R_1$: it becomes $-x_2 - 4x_3 = -11$. Add the second equation to it: $-3x_3 = -9$, so $x_3 = 3$.
**Step:** Then $x_2 = 2 - 3 = -1$ and $x_1 = 8 - 6 = 2$. So $x_1 + x_2 + x_3 = 2 - 1 + 3 = 4$.

---

:: role=check kp=linear-combination id=linear-combinations-check-4b
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 2 \\ 3 \\ 5 \end{pmatrix}$. Is $\mathbf{b}$ a linear combination of $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$?

1. Yes, with $x_1 = 2$, $x_2 = 1$ and $x_3 = 0$.
2. Yes, with $x_1 = 1$, $x_2 = 1$ and $x_3 = 1$.
3. Yes, and there is exactly one choice of coefficients.
4. Yes, but only if the third vector is left out.
5. No, because the equations contradict each other.

**Correct:** 5

**Solution:**
**Step:** Notice that $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$, so $\mathbf{a}_3$ adds nothing new: every combination of the three vectors is already a combination of $\mathbf{a}_1$ and $\mathbf{a}_2$, namely $(x_1, x_1 + x_2, x_1 + 2x_2)$ with the combined coefficients.
**Step:** For such a vector the third entry equals $2 \cdot (\text{second}) - (\text{first})$. For $\mathbf{b}$ this would be $2 \cdot 3 - 2 = 4$, but $b_3 = 5$. So the elimination ends with a row $[0\ 0\ 0 \mid 1]$ and there is no solution.
**Step:** Option 1 gives $(2, 3, 4) \ne \mathbf{b}$ and option 2 gives $(2, 4, 6)$, which also fails. So the correct answer is option 5.

---

# Lesson: recap
:: id=linear-combinations-recap minutes=5 title="Recap: linear combinations"

## Linear combinations in one minute
:: role=tutorial kp=linear-combination

A linear combination of $\mathbf{v}_1, \dots, \mathbf{v}_n$ is $x_1\mathbf{v}_1 + \dots + x_n\mathbf{v}_n$. To find one unknown coefficient, isolate its term and compare components: all components must give the same value. To find an unknown vector, isolate it like a number and compute component by component. With two or more unknown coefficients, compare components to get a linear system, put the vectors in as the columns of an augmented matrix with the right-hand vector as the last column, and row-reduce. A row $[0\ \cdots\ 0 \mid c]$ with $c \ne 0$ means no combination exists.

**Fresh example.** $x_1(1, 2) + x_2(1, -1) = (5, 1)$ gives $x_1 + x_2 = 5$ and $2x_1 - x_2 = 1$. Adding them, $3x_1 = 6$, so $x_1 = 2$ and $x_2 = 3$.

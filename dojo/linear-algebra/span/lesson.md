---
topic: span
title: Linear span
order: 520
kps:
  - key: span
    title: "Deciding whether a vector lies in the span of given vectors, finding the unknown that makes it so, and reading spans as lines and planes"
    prerequisites: [linear-combinations/linear-combination]
---

# Lesson: full
:: id=span-lesson minutes=22 title="Linear span"

## The span of some vectors
:: role=tutorial kp=span

Take some vectors, say $\mathbf{a}_1$ and $\mathbf{a}_2$. If we are allowed to use **any** coefficients, which vectors can we build? The set of all linear combinations is called the **span**:

$$\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\} = \{\, x_1\mathbf{a}_1 + x_2\mathbf{a}_2 \;:\; x_1, x_2 \in \mathbb{R} \,\}.$$

The vectors $\mathbf{a}_1, \mathbf{a}_2$ are the **generators** of the span. The same definition works for any number of generators.

A vector is in the span only if it is *exactly* one of those combinations. So the question "is $\mathbf{b}$ in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$?" is the question "does the equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ have a solution?" This is exactly the kind of equation from the last lesson: compare components, build the augmented matrix with the generators as columns, and row-reduce.

- If the system has a solution, $\mathbf{b}$ is in the span, and the solution gives the coefficients.
- If row reduction produces a row $[0\ 0 \mid c]$ with $c \ne 0$, there is no solution, and $\mathbf{b}$ is **not** in the span.

---

## Example: is a vector in the span?
:: role=example kp=span id=span-sec1

Decide whether $\mathbf{b} = \begin{pmatrix} 3 \\ 2 \\ 1 \end{pmatrix}$ lies in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$.

**Step 1: turn the question into a system.** $\mathbf{b}$ is in the span exactly when $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ has a solution. Component by component: $x_1 + 2x_2 = 3$, then $x_2 = 2$, then $2x_1 - x_2 = 1$.

**Step 2: solve with two of the equations.** The second equation gives $x_2 = 2$. The first then gives $x_1 = 3 - 4 = -1$.

**Step 3: test the equation we have not used.** The third equation needs $2x_1 - x_2 = 2(-1) - 2 = -4$, but the right side is $1$. It fails.

**Step 4: conclude.** No pair $(x_1, x_2)$ satisfies all three equations, so $\mathbf{b}$ is **not** in the span. (Had the third equation held, we would also have the coefficients $x_1 = -1$ and $x_2 = 2$.)

---

:: role=check kp=span id=span-check-1a
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 2 \\ 1 \\ 4 \end{pmatrix}$. Is $\mathbf{b}$ in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$? If so, what is $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$?

1. $6$
2. $8$
3. $3$
4. $12$
5. $\mathbf{b}$ is not in the span

**Correct:** 5

**Solution:**
**Step:** The question is whether $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ has a solution. Component by component: $x_1 = 2$, then $-x_1 + x_2 = 1$, then $x_2 = 4$.
**Step:** The first two equations give $x_1 = 2$ and $x_2 = 3$, which would suggest $x_1x_2 = 6$ (option 1). But the third equation says $x_2 = 4$, which contradicts $x_2 = 3$.
**Step:** So the system has no solution and $\mathbf{b}$ is not in the span. The answer is option 5.

---

:: role=check kp=span id=span-check-1b
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} -1 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 5 \\ 1 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$. Find $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -6

**Solution:**
**Step:** The equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ gives $x_1 - x_2 = 5$ and $2x_1 + x_2 = 1$.
**Step:** Adding the two equations eliminates $x_2$: $3x_1 = 6$, so $x_1 = 2$. Then $x_2 = x_1 - 5 = -3$. Check in the second equation: $2(2) + (-3) = 1$ ✓.
**Step:** So $x_1 x_2 = 2 \cdot (-3) = -6$.

---

## Which unknown puts a vector in the span?
:: role=tutorial kp=span

Sometimes one entry of $\mathbf{b}$ is unknown, say $k$, and we are asked for the value of $k$ that puts $\mathbf{b}$ in the span. The method is unchanged: the system $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ must be consistent.

There are more equations than unknowns, so the equations **not** containing $k$ fix $x_1$ and $x_2$. The equation that does contain $k$ is then a statement about $k$: it holds for exactly one value. You can find it two ways:

- solve the other equations first, then substitute into the equation with $k$; or
- row-reduce the augmented matrix with $k$ in it, and demand that the bottom row, which looks like $[0\ 0 \mid k - c]$, reads $0 = 0$.

---

## Example: the unknown that makes the vector fit
:: role=example kp=span id=span-sec2

Find $k$ such that $\mathbf{b} = \begin{pmatrix} 7 \\ k \\ 11 \end{pmatrix}$ lies in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 3 \\ -1 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 0 \\ 4 \end{pmatrix}$.

**Step 1: write the system.** We need $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$, which is $x_1 + 2x_2 = 7$, then $3x_1 = k$, then $-x_1 + 4x_2 = 11$. The unknown $k$ appears only in the second equation.

**Step 2: use the equations without $k$.** Adding the first and third equations gives $6x_2 = 18$, so $x_2 = 3$. Then $x_1 = 7 - 2(3) = 1$.

**Step 3: find $k$.** The second equation says $k = 3x_1 = 3$.

**Step 4: answer.** $k = 3$. For this value, $\mathbf{b} = \mathbf{a}_1 + 3\mathbf{a}_2$, and for any other value of $k$, the three equations would contradict each other.

---

:: role=check kp=span id=span-check-2a
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 8 \\ 1 \\ k \end{pmatrix}$ lies in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \\ -3 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$.

**Answer:** -5

**Solution:**
**Step:** We need $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$, i.e. $2x_1 + x_2 = 8$, then $x_1 - x_2 = 1$, then $-3x_1 + 2x_2 = k$. The first two equations do not contain $k$.
**Step:** Adding them gives $3x_1 = 9$, so $x_1 = 3$, and then $x_2 = x_1 - 1 = 2$.
**Step:** The third equation gives $k = -3(3) + 2(2) = -9 + 4 = -5$.

---

:: role=check kp=span id=span-check-2b
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} k \\ -7 \\ 11 \end{pmatrix}$ lies in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ -2 \\ 4 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 3 \\ 1 \\ -1 \end{pmatrix}$.

**Answer:** -7

**Solution:**
**Step:** The system is $x_1 + 3x_2 = k$, then $-2x_1 + x_2 = -7$, then $4x_1 - x_2 = 11$. This time $k$ is in the first equation, so the second and third equations determine the coefficients.
**Step:** Adding the second and third equations gives $2x_1 = 4$, so $x_1 = 2$. Then $x_2 = -7 + 2x_1 = -3$.
**Step:** The first equation gives $k = x_1 + 3x_2 = 2 - 9 = -7$.

---

## Spans as lines and planes
:: role=tutorial kp=span

Geometrically, the span is everything you can reach by walking along the generators, forward or backward, any distance.

- The span of **one nonzero vector** $\mathbf{a}$ is a **line** through the origin, with direction $\mathbf{a}$.
- The span of **two vectors that are not parallel** is a **plane** through the origin, containing both vectors.
- If the two vectors *are* parallel, they only reach a line again.

A plane through the origin is often written in parametric form, $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $s, t \in \mathbb{R}$. That is exactly $\operatorname{Span}\{\mathbf{b}, \mathbf{c}\}$, so "$\mathbf{u}$ lies on $\Pi$" means "$\mathbf{u}$ is in the span of $\mathbf{b}$ and $\mathbf{c}$", and we test it by solving $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$.

---

## Example: does a vector lie on the plane?
:: role=example kp=span id=span-sec3

Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 2, 1, -1 \rangle$ and $\mathbf{c} = \langle 1, 3, 2 \rangle$. Does $\mathbf{u} = \langle 3, -1, -4 \rangle$ lie on $\Pi$? If so, find $s \cdot t$.

**Step 1: write the condition.** $\mathbf{u}$ lies on $\Pi$ exactly when $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$ has a solution. The components say $2s + t = 3$, then $s + 3t = -1$, then $-s + 2t = -4$.

**Step 2: solve with two equations.** From the first, $t = 3 - 2s$. Substituting in the second: $s + 3(3 - 2s) = -1$, so $9 - 5s = -1$ and $s = 2$. Then $t = 3 - 4 = -1$.

**Step 3: test the third equation.** $-s + 2t = -2 - 2 = -4$ ✓. It holds, so the system is consistent.

**Step 4: answer.** $\mathbf{u}$ lies on $\Pi$, with $\mathbf{u} = 2\mathbf{b} - \mathbf{c}$, and $s \cdot t = 2 \cdot (-1) = -2$.

---

:: role=check kp=span id=span-check-3a
? Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 1, 1, 2 \rangle$ and $\mathbf{c} = \langle 0, 2, -1 \rangle$. The vector $\mathbf{u} = \langle 3, 7, 4 \rangle$ lies on $\Pi$. Find $s \cdot t$.

**Answer:** 6

**Solution:**
**Step:** We solve $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$. Component by component: $s = 3$, then $s + 2t = 7$, then $2s - t = 4$.
**Step:** The first equation gives $s = 3$. The second then gives $2t = 4$, so $t = 2$. The third equation checks: $2(3) - 2 = 4$ ✓.
**Step:** So $s \cdot t = 3 \cdot 2 = 6$.

---

:: role=check kp=span id=span-check-3b
? Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 1, 0, 1 \rangle$ and $\mathbf{c} = \langle 0, 1, 1 \rangle$. Does $\mathbf{u} = \langle 2, 3, 4 \rangle$ lie on $\Pi$? If so, what is $s \cdot t$?

1. $6$
2. $5$
3. $1$
4. $0$
5. $\mathbf{u}$ does not lie on $\Pi$

**Correct:** 5

**Solution:**
**Step:** We need $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$, i.e. $s = 2$, then $t = 3$, then $s + t = 4$. The first two equations fix $s$ and $t$ immediately.
**Step:** With $s = 2$ and $t = 3$ the first two components match, giving $s \cdot t = 6$ (option 1). But the third equation needs $s + t = 5$, not $4$.
**Step:** The equations contradict each other, so $\mathbf{u}$ does not lie on $\Pi$. The answer is option 5.

---

# Lesson: recap
:: id=span-recap minutes=5 title="Recap: span"

## Span in one minute
:: role=tutorial kp=span

$\operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ is the set of all linear combinations of the generators. To test whether $\mathbf{b}$ is in it, solve $x_1\mathbf{a}_1 + \dots + x_n\mathbf{a}_n = \mathbf{b}$: build the augmented matrix with the generators as columns and $\mathbf{b}$ as the last column, and row-reduce. A solution means yes (the solution gives the coefficients), a row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ means no. When an entry $k$ of $\mathbf{b}$ is unknown, the equations without $k$ fix the coefficients and the equation with $k$ gives its value. One nonzero vector spans a line through the origin; two non-parallel vectors span a plane through the origin.

**Fresh example.** Is $(4, 3, 7)$ in $\operatorname{Span}\{(1, 0, 2), (0, 1, 1)\}$? We need $x_1 = 4$ and $x_2 = 3$, and then the third entry is $2(4) + 3 = 11 \ne 7$. So no.

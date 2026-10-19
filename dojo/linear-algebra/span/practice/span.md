:: id=span-01 kp=span d=4 section=span-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #2 (also "Linear Algebra" #40).** Let $\mathbf{v}_1 = (1, -1, -2)$, $\mathbf{v}_2 = (5, -4, -7)$, $\mathbf{v}_3 = (-3, 1, 0)$ and $\mathbf{v} = (-4, 3, h)$. For which value of $h$ is $\mathbf{v}$ in $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$?

**Answer:** 5

**Solution:**
**Step:** $\mathbf{v}$ is in the span exactly when $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{v}$ has a solution. Put the vectors in as columns and $\mathbf{v}$ as the last column:
$$\left[\begin{array}{ccc|c} 1 & 5 & -3 & -4 \\ -1 & -4 & 1 & 3 \\ -2 & -7 & 0 & h \end{array}\right]$$
**Step:** Clear the first column with $R_2 := R_2 + R_1$ and $R_3 := R_3 + 2R_1$. Row 2 becomes $[0\ \ 1\ \ -2 \mid -1]$ and row 3 becomes $[0\ \ 3\ \ -6 \mid h - 8]$.
**Step:** Clear below the second pivot with $R_3 := R_3 - 3R_2$. Row 3 becomes $[0\ \ 0\ \ 0 \mid h - 8 + 3] = [0\ \ 0\ \ 0 \mid h - 5]$.
**Step:** A row $[0\ 0\ 0 \mid c]$ is allowed only when $c = 0$, so we need $h - 5 = 0$, i.e. $h = 5$. For any other $h$ the system has no solution and $\mathbf{v}$ is outside the span. (For $h = 5$ there are infinitely many solutions, because $x_3$ is free: the three given vectors are not independent.)

---

:: id=span-02 kp=span d=2 section=span-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #59(a).** Let $\mathbf{w}_1 = (1, 1, 0)$, $\mathbf{w}_2 = (2, 2, 1)$, $\mathbf{w}_3 = (0, 0, 2)$ and $\mathbf{b} = (3, 4, 5)$. Which statement is true?

1. $\mathbf{b}$ is in the span, because $\mathbf{w}_3$ can supply the missing third entry.
2. $\mathbf{b}$ is in the span, with $x_1 = 3$, $x_2 = 0$ and $x_3 = \tfrac52$.
3. $\mathbf{b}$ is not in the span, because every combination has equal first and second entries.
4. $\mathbf{b}$ is not in the span, because three vectors can never span $\mathbb{R}^3$.
5. $\mathbf{b}$ is not in the span, because $\mathbf{w}_3$ is a multiple of $\mathbf{w}_2$.

**Correct:** 3

**Solution:**
**Step:** $\mathbf{b}$ is in the span exactly when $x_1\mathbf{w}_1 + x_2\mathbf{w}_2 + x_3\mathbf{w}_3 = \mathbf{b}$ has a solution. Look at what a combination looks like: $(x_1 + 2x_2,\ x_1 + 2x_2,\ x_2 + 2x_3)$.
**Step:** The first two entries of every combination are equal, because $\mathbf{w}_1$, $\mathbf{w}_2$ and $\mathbf{w}_3$ all have equal first and second entries. The vector $\mathbf{b} = (3, 4, 5)$ has $3 \neq 4$, so no coefficients can produce it, which is option 3.
**Step:** Option 1 forgets that $\mathbf{w}_3$ only changes the third entry, it cannot repair the mismatch. Option 2 gives $(3, 3, 5) \ne \mathbf{b}$. Option 4 is false in general (three suitable vectors can span $\mathbb{R}^3$, the ones here just do not). Option 5 is false: $\mathbf{w}_3 = (0, 0, 2)$ is not a multiple of $(2, 2, 1)$.

---

:: id=span-03 kp=span d=3 section=span-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #59(b).** Let $\mathbf{w}_1 = (1, 2, 0)$, $\mathbf{w}_2 = (2, 5, 0)$, $\mathbf{w}_3 = (0, 0, 2)$ and $\mathbf{w}_4 = (0, 0, 0)$. Which vectors $\mathbf{b} \in \mathbb{R}^3$ lie in $\operatorname{Span}\{\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3, \mathbf{w}_4\}$?

1. Every vector of $\mathbb{R}^3$
2. Only vectors with $b_3 = 0$
3. Only vectors with $b_2 = 2b_1$
4. Only vectors with $b_1 = b_2$
5. Only the zero vector

**Correct:** 1

**Solution:**
**Step:** We ask whether $x_1\mathbf{w}_1 + x_2\mathbf{w}_2 + x_3\mathbf{w}_3 + x_4\mathbf{w}_4 = \mathbf{b}$ can be solved for every $\mathbf{b}$. The vector $\mathbf{w}_4$ is the zero vector, so it contributes nothing and can be ignored.
**Step:** The remaining combination is $(x_1 + 2x_2,\ 2x_1 + 5x_2,\ 2x_3)$. The third entry equals $2x_3$, so $x_3 = \tfrac{b_3}{2}$ always works, whatever $b_3$ is.
**Step:** For the first two entries we need $x_1 + 2x_2 = b_1$ and $2x_1 + 5x_2 = b_2$. Subtracting twice the first from the second gives $x_2 = b_2 - 2b_1$, and then $x_1 = b_1 - 2x_2$. A solution exists for every $b_1, b_2$.
**Step:** So every $\mathbf{b}$ is in the span (option 1). Option 2 would be right if $\mathbf{w}_3$ were missing, since $\mathbf{w}_1$ and $\mathbf{w}_2$ both have third entry $0$, but $\mathbf{w}_3$ supplies any third entry. Options 3 and 4 name conditions that the vectors never impose, and option 5 would need all the generators to be $\mathbf{0}$.

---

:: id=span-04 kp=span d=1 section=span-sec1
? The vector $\mathbf{b} = \begin{pmatrix} 7 \\ 1 \end{pmatrix}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$. Find $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** 6

**Solution:**
**Step:** A vector is in the span when it equals some linear combination of the generators, so we solve $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ component by component: $2x_1 + x_2 = 7$ and $2x_1 - x_2 = 1$.
**Step:** Adding the two equations eliminates $x_2$: $4x_1 = 8$, so $x_1 = 2$. Then $x_2 = 7 - 4 = 3$. Check in the second equation: $2(2) - 3 = 1$ ✓.
**Step:** The product is $x_1 x_2 = 2 \cdot 3 = 6$.

---

:: id=span-05 kp=span d=2 section=span-sec1
? The vector $\mathbf{b}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where

$$\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}, \quad \mathbf{a}_2 = \begin{pmatrix} 3 \\ 1 \\ 2 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} -1 \\ 3 \\ -4 \end{pmatrix}.$$

Find $x_1 x_2$ in the decomposition $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -2

**Solution:**
**Step:** The decomposition $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$ is a system, one equation per component: $x_1 + 3x_2 = -1$, then $2x_1 + x_2 = 3$, then $-x_1 + 2x_2 = -4$. There are more equations than unknowns, so we solve with two and check the third.
**Step:** From the second equation, $x_2 = 3 - 2x_1$. Substituting into the first: $x_1 + 9 - 6x_1 = -1$, so $-5x_1 = -10$ and $x_1 = 2$. Then $x_2 = -1$.
**Step:** Check the third equation: $-2 + 2(-1) = -4$ ✓. So $\mathbf{b} = 2\mathbf{a}_1 - \mathbf{a}_2$, and $x_1 x_2 = 2 \cdot (-1) = -2$.

---

:: id=span-06 kp=span d=2 section=span-sec1
? Let $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 6 \\ 2 \\ 3 \end{pmatrix}$. Determine whether $\mathbf{b}$ is in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$. If so, what is $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$?

1. $4$
2. $6$
3. $2$
4. $8$
5. $\mathbf{b}$ is not in the span

**Correct:** 5

**Solution:**
**Step:** $\mathbf{b}$ is in the span if and only if $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ has a solution. The components give $2x_1 + x_2 = 6$, then $x_2 = 2$, then $x_1 - x_2 = 3$.
**Step:** The second equation gives $x_2 = 2$, and the first then gives $x_1 = 2$. Using only these two equations, $x_1 x_2 = 4$, which is option 1 and the trap.
**Step:** The third equation must hold as well: $x_1 - x_2 = 2 - 2 = 0$, but it should equal $3$. The system is inconsistent, so $\mathbf{b}$ is not in the span, which is option 5.

---

:: id=span-07 kp=span d=2 section=span-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 5 \\ -1 \\ k \end{pmatrix}$ lies in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 1 \\ -2 \\ 1 \end{pmatrix}$.

**Answer:** 8

**Solution:**
**Step:** We need $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$. The first two components do not contain $k$: $2x_1 + x_2 = 5$ and $-x_1 - 2x_2 = -1$. They determine $x_1$ and $x_2$, and the third component then fixes $k$.
**Step:** From the first equation, $x_2 = 5 - 2x_1$. Substituting into the second: $-x_1 - 10 + 4x_1 = -1$, so $3x_1 = 9$ and $x_1 = 3$. Then $x_2 = -1$.
**Step:** The third component gives $k = 3x_1 + x_2 = 9 - 1 = 8$. For any other $k$ the three equations would disagree.

---

:: id=span-08 kp=span d=3 section=span-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 8 \\ k \\ -8 \end{pmatrix}$ lies in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} -2 \\ 1 \\ 4 \end{pmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The system $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ reads $x_1 - 2x_2 = 8$, then $3x_1 + x_2 = k$, then $2x_1 + 4x_2 = -8$. The unknown $k$ is in the middle equation, so the first and third equations fix the coefficients.
**Step:** Divide the third equation by $2$ to get $x_1 + 2x_2 = -4$. Adding it to the first equation gives $2x_1 = 4$, so $x_1 = 2$. Then $2x_2 = -4 - 2$, so $x_2 = -3$.
**Step:** Check the first equation: $2 - 2(-3) = 8$ ✓. Now the middle equation gives $k = 3(2) + (-3) = 3$.
**Step:** So $k = 3$, and $\mathbf{b} = 2\mathbf{a}_1 - 3\mathbf{a}_2$. Any other $k$ breaks the middle equation while the other two keep demanding the same $x_1, x_2$.

---

:: id=span-09 kp=span d=4 section=span-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 2 \\ -3 \\ k \\ -11 \end{pmatrix}$ lies in $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \\ -1 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ -1 \\ 3 \end{pmatrix}$.

**Answer:** 7

**Solution:**
**Step:** Here the vectors live in $\mathbb{R}^4$, so $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{b}$ is a system of four equations in two unknowns: $x_1 = 2$, then $x_2 = -3$, then $2x_1 - x_2 = k$, then $-x_1 + 3x_2 = -11$.
**Step:** The first two equations give the coefficients directly: $x_1 = 2$ and $x_2 = -3$. Before using them to find $k$, test the fourth equation, which also has no $k$: $-2 + 3(-3) = -11$ ✓. It agrees, so a solution is possible.
**Step:** The third equation then gives $k = 2(2) - (-3) = 7$.
**Step:** So $k = 7$ and $\mathbf{b} = 2\mathbf{a}_1 - 3\mathbf{a}_2$. Had the fourth equation failed, no value of $k$ could have rescued the problem, since $k$ appears only in the third.

---

:: id=span-10 kp=span d=2 section=span-sec3
? The vector $\mathbf{u} = \langle 1, 5, -3 \rangle$ lies on the plane $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$, where $\mathbf{b} = \langle 1, 2, 0 \rangle$ and $\mathbf{c} = \langle 2, 1, 3 \rangle$. Find $s \cdot t$ from $\mathbf{u} = s\mathbf{b} + t\mathbf{c}$.

**Answer:** -3

**Solution:**
**Step:** The plane $\Pi$ is $\operatorname{Span}\{\mathbf{b}, \mathbf{c}\}$, so $\mathbf{u}$ on $\Pi$ means $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$ for some $s, t$. Component by component: $s + 2t = 1$, then $2s + t = 5$, then $3t = -3$.
**Step:** The third equation gives $t = -1$ directly. Then the first gives $s = 1 - 2(-1) = 3$.
**Step:** Check the second equation: $2(3) + (-1) = 5$ ✓. So $s = 3$, $t = -1$, and $s \cdot t = -3$.

---

:: id=span-11 kp=span d=3 section=span-sec3
? Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 1, -1, 2 \rangle$ and $\mathbf{c} = \langle 2, 0, 1 \rangle$. Determine whether $\mathbf{u} = \langle 4, -2, 6 \rangle$ lies on $\Pi$. If it does, what is $s \cdot t$?

1. $2$
2. $5$
3. $-1$
4. $0$
5. $\mathbf{u}$ does not lie on $\Pi$

**Correct:** 5

**Solution:**
**Step:** $\mathbf{u}$ lies on $\Pi$ exactly when $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$ has a solution. The components give $s + 2t = 4$, then $-s = -2$, then $2s + t = 6$.
**Step:** The second equation gives $s = 2$, and the first then gives $t = 1$. Taking only these two, $s \cdot t = 2$ (option 1), which is the trap.
**Step:** The third equation says $2s + t = 4 + 1 = 5$, but the right side is $6$. So the system is inconsistent.
**Step:** Therefore $\mathbf{u}$ is not a combination of $\mathbf{b}$ and $\mathbf{c}$, and it does not lie on $\Pi$ (option 5). Geometrically, $\mathbf{u}$ sits off the plane through the origin spanned by $\mathbf{b}$ and $\mathbf{c}$.

---

:: id=span-12 kp=span d=4 section=span-sec3
? Let $\Pi: \mathbf{r} = s\mathbf{b} + t\mathbf{c}$ with $\mathbf{b} = \langle 2, 3, 1 \rangle$ and $\mathbf{c} = \langle 1, -1, 4 \rangle$. Find $k$ such that $\mathbf{u} = \langle 7, 3, k \rangle$ lies on $\Pi$.

**Answer:** 14

**Solution:**
**Step:** $\mathbf{u}$ lies on the plane when $s\mathbf{b} + t\mathbf{c} = \mathbf{u}$ has a solution, which is the same test as "$\mathbf{u}$ is in $\operatorname{Span}\{\mathbf{b}, \mathbf{c}\}$". The components give $2s + t = 7$, then $3s - t = 3$, then $s + 4t = k$.
**Step:** The first two equations do not contain $k$. Adding them: $5s = 10$, so $s = 2$, and then $t = 7 - 4 = 3$. Check the second: $3(2) - 3 = 3$ ✓.
**Step:** The third equation then gives $k = s + 4t = 2 + 12 = 14$.
**Step:** So $k = 14$, and $\mathbf{u} = 2\mathbf{b} + 3\mathbf{c}$. For every other $k$, the point $\langle 7, 3, k \rangle$ sits directly above or below the plane, not on it.

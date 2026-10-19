:: id=kernel-01 kp=kernel d=2 section=kernel-sec3
? **From Algebra Exercise Sheet "Linear Maps" #4(a) (also "Linear Algebra" #65(a)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^2$ be given by $L(v_1, v_2) = (v_2, v_1)$. Which of the following is $\operatorname{Ker}(L)$?

1. Only the zero vector, $\{\mathbf{0}\}$
2. The line $v_1 = v_2$
3. The line $v_1 = -v_2$
4. The whole plane $\mathbb{R}^2$
5. The $x$-axis

**Correct:** 1

**Solution:**
**Step:** The kernel is the set of inputs that $L$ sends to the zero vector: $\operatorname{Ker}(L) = \{\mathbf{v} : L(\mathbf{v}) = \mathbf{0}\}$. So we solve $(v_2, v_1) = (0, 0)$.
**Step:** The first entry gives $v_2 = 0$ and the second gives $v_1 = 0$. The only solution is $\mathbf{v} = (0, 0)$, so $\operatorname{Ker}(L) = \{\mathbf{0}\}$.
**Step:** The other options each contain a vector that $L$ does not kill. On the line $v_1 = v_2$ we have $L(1, 1) = (1, 1)$. On the line $v_1 = -v_2$ we have $L(1, -1) = (-1, 1)$. On the $x$-axis we have $L(1, 0) = (0, 1)$. None of these is $\mathbf{0}$, so the whole plane and these lines are too big.

---

:: id=kernel-02 kp=kernel d=2 section=kernel-sec3
? **From Algebra Exercise Sheet "Linear Maps" #4(b) (also "Linear Algebra" #65(b)).** Let $L : \mathbb{R}^3 \to \mathbb{R}^2$ be given by $L(v_1, v_2, v_3) = (v_1, v_2)$. Which of the following is $\operatorname{Ker}(L)$?

1. Only the zero vector, $\{\mathbf{0}\}$
2. The $z$-axis, $\{(0, 0, t) : t \in \mathbb{R}\}$
3. The $xy$-plane, $\{(a, b, 0) : a, b \in \mathbb{R}\}$
4. The line $\{(t, t, t) : t \in \mathbb{R}\}$
5. The whole space $\mathbb{R}^3$

**Correct:** 2

**Solution:**
**Step:** The kernel is the set of $\mathbf{v}$ with $L(\mathbf{v}) = \mathbf{0}$. Here that means $(v_1, v_2) = (0, 0)$, so $v_1 = 0$ and $v_2 = 0$.
**Step:** Nothing is said about $v_3$, so it is free: the kernel is $\{(0, 0, t) : t \in \mathbb{R}\}$, the $z$-axis. This map forgets the third coordinate, so everything that differs only in $v_3$ lands on the same output.
**Step:** The kernel is not $\{\mathbf{0}\}$, since $L(0, 0, 1) = (0, 0)$. It is not the $xy$-plane, since $L(1, 0, 0) = (1, 0)$. It is not the line $\{(t, t, t)\}$, since $L(1, 1, 1) = (1, 1)$. And it is not all of $\mathbb{R}^3$, since $L(1, 0, 0) \neq \mathbf{0}$.

---

:: id=kernel-03 kp=kernel d=1 section=kernel-sec3
? **From Algebra Exercise Sheet "Linear Maps" #4(c) (also "Linear Algebra" #65(c)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^2$ be the zero map, $L(\mathbf{v}) = \mathbf{0}$ for every $\mathbf{v}$. Which of the following is $\operatorname{Ker}(L)$?

1. Only the zero vector, $\{\mathbf{0}\}$
2. The $x$-axis
3. The line $y = x$
4. The empty set
5. The whole plane $\mathbb{R}^2$

**Correct:** 5

**Solution:**
**Step:** The kernel is $\{\mathbf{v} : L(\mathbf{v}) = \mathbf{0}\}$. We ask which inputs the zero map sends to the zero vector.
**Step:** The zero map sends **every** input to $\mathbf{0}$, so every vector of $\mathbb{R}^2$ satisfies the condition. The kernel is all of $\mathbb{R}^2$.
**Step:** The kernel is never empty, because $\mathbf{0}$ is always in it. A line or the set $\{\mathbf{0}\}$ would leave out vectors such as $(1, 2)$ that $L$ also sends to $\mathbf{0}$.

---

:: id=kernel-04 kp=kernel d=2 section=kernel-sec3
? **From Algebra Exercise Sheet "Linear Maps" #4(d) (also "Linear Algebra" #65(d)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^2$ be given by $L(v_1, v_2) = (v_1, v_1)$. Which of the following is $\operatorname{Ker}(L)$?

1. Only the zero vector, $\{\mathbf{0}\}$
2. The $x$-axis, $\{(t, 0)\}$
3. The $y$-axis, $\{(0, t)\}$
4. The line $v_1 = v_2$
5. The whole plane $\mathbb{R}^2$

**Correct:** 3

**Solution:**
**Step:** We need $L(\mathbf{v}) = (v_1, v_1) = (0, 0)$. Both entries are the same quantity $v_1$, so the only condition is $v_1 = 0$.
**Step:** The entry $v_2$ is free, so the kernel is $\{(0, t) : t \in \mathbb{R}\}$, the $y$-axis. As a check, $L(0, 5) = (0, 0)$.
**Step:** The $x$-axis fails because $L(1, 0) = (1, 1) \neq \mathbf{0}$, and the line $v_1 = v_2$ fails because $L(1, 1) = (1, 1)$. The set $\{\mathbf{0}\}$ is too small, since $L(0, 1) = \mathbf{0}$, and the whole plane is too big.

---

:: id=kernel-05 kp=kernel d=3 section=kernel-sec3
? **From Algebra Exercise Sheet "Linear Maps" #4(e) (also "Linear Algebra" #65(e)).** Let $L : \mathbb{R}^2 \to \mathbb{R}^3$ be given by $L(x, y) = (2x - y,\ 3x + 4y,\ x - 5y)$. Which of the following is $\operatorname{Ker}(L)$?

1. Only the zero vector, $\{\mathbf{0}\}$
2. The line $y = 2x$
3. The line $3x + 4y = 0$
4. The line $x = 5y$
5. The whole plane $\mathbb{R}^2$

**Correct:** 1

**Solution:**
**Step:** The kernel is the null space of the standard matrix. We need all three output entries to be zero at once, so $2x - y = 0$, $3x + 4y = 0$ and $x - 5y = 0$.
**Step:** The first equation gives $y = 2x$. Substituting into the second: $3x + 8x = 11x = 0$, so $x = 0$ and then $y = 0$.
**Step:** The only candidate is $(0, 0)$, and it also satisfies the third equation. So $\operatorname{Ker}(L) = \{\mathbf{0}\}$. Equivalently, the standard matrix has two columns and two pivots, so there is no free variable.
**Step:** Each wrong line solves only one equation. The line $y = 2x$ solves the first, but $3x + 4y = 11x \neq 0$ there. The line $3x + 4y = 0$ solves the second, but then $2x - y \neq 0$. The line $x = 5y$ solves the third only. A vector must satisfy all three equations, not one.

---

:: id=kernel-06 kp=kernel d=3 section=kernel-sec3
? **From Algebra Midterm WS23/24.** Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ be given by $T(x, y, z) = (2x + y,\ 2y - z)$. The kernel of $T$ is a line through the origin. Find a basis of $\operatorname{Ker}(T)$. Enter the single basis vector, with first entry $1$, as a column.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 1 \\ -2 \\ -4 \end{pmatrix}

**Solution:**
**Step:** The kernel is the set of solutions of $T(x, y, z) = (0, 0)$. The standard matrix is $A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & -1 \end{bmatrix}$, so we solve $A\mathbf{x} = \mathbf{0}$.
**Step:** The matrix is already in echelon form, with pivots in columns $1$ and $2$. So $x$ and $y$ are basic and $z$ is free. Put $z = t$.
**Step:** The second equation $2y - z = 0$ gives $y = \tfrac{t}{2}$. The first, $2x + y = 0$, gives $x = -\tfrac{y}{2} = -\tfrac{t}{4}$.
**Step:** So the kernel is $\{t(-\tfrac14, \tfrac12, 1)\}$. Scaling the direction vector by $-4$ gives $(1, -2, -4)$, which spans the same line and has first entry $1$.
**Step:** Check: $T(1, -2, -4) = (2 - 2,\ -4 + 4) = (0, 0)$.

---

:: id=kernel-07 kp=kernel d=4 section=kernel-sec3
? **From Algebra Exercise Sheet "Linear Maps" #7.** Let $L : V \to W$ be a linear map with $\operatorname{Ker}(L) = \{\mathbf{0}\}$, and let $\mathbf{v}_1, \dots, \mathbf{v}_n$ be linearly independent vectors in $V$. We want to prove that $L(\mathbf{v}_1), \dots, L(\mathbf{v}_n)$ are linearly independent. Which argument is correct?

1. Suppose $c_1 L(\mathbf{v}_1) + \dots + c_n L(\mathbf{v}_n) = \mathbf{0}$. By linearity $L(c_1\mathbf{v}_1 + \dots + c_n\mathbf{v}_n) = \mathbf{0}$, so $c_1\mathbf{v}_1 + \dots + c_n\mathbf{v}_n$ is in the kernel, hence equals $\mathbf{0}$. Independence of the $\mathbf{v}_i$ then forces every $c_i = 0$.
2. Suppose $c_1\mathbf{v}_1 + \dots + c_n\mathbf{v}_n = \mathbf{0}$. Applying $L$ gives $c_1 L(\mathbf{v}_1) + \dots + c_n L(\mathbf{v}_n) = \mathbf{0}$, which shows that the images are independent.
3. Since $L(\mathbf{0}) = \mathbf{0}$ and the kernel is $\{\mathbf{0}\}$, none of the images $L(\mathbf{v}_i)$ is the zero vector, and a list of non-zero vectors is independent.
4. A kernel of $\{\mathbf{0}\}$ means $L$ is onto, and a linear map that is onto carries independent vectors to independent vectors.
5. Because $L$ is a function, different inputs $\mathbf{v}_i$ give different outputs $L(\mathbf{v}_i)$, and different vectors are independent.

**Correct:** 1

**Solution:**
**Step:** To show vectors are independent we must show that the only way a combination of them gives $\mathbf{0}$ is with all coefficients $0$. So we start from a combination of the **images** that equals $\mathbf{0}$ and try to force every coefficient to be $0$.
**Step:** Option 1 does exactly this. Linearity lets us pull the coefficients inside $L$, so the combination of images becomes $L$ of a combination of the $\mathbf{v}_i$. That combination is sent to $\mathbf{0}$, so it lies in the kernel. The kernel is $\{\mathbf{0}\}$, so the combination of the $\mathbf{v}_i$ is $\mathbf{0}$, and independence of the $\mathbf{v}_i$ gives all $c_i = 0$. This is where **both** hypotheses are used.
**Step:** Option 2 starts from the wrong combination: it shows that a dependence among the $\mathbf{v}_i$ passes to the images, which says nothing about independence of the images. Option 3 only shows that each image is non-zero, and non-zero vectors can still be dependent (for example $(1, 0)$ and $(2, 0)$).
**Step:** Option 4 is false, since a map with trivial kernel need not be onto (for example $x \mapsto (x, 0)$ from $\mathbb{R}$ to $\mathbb{R}^2$), and option 5 confuses "different" with "independent": $(1, 0)$ and $(2, 0)$ are different but dependent.

---

:: id=kernel-08 kp=kernel d=1 section=kernel-sec1
? Let $T(x, y) = (-2x + 6y,\ 5x - 15y)$ and let $\mathbf{v}_1 = (1, 3)$, $\mathbf{v}_2 = (-3, -1)$, $\mathbf{v}_3 = (2, -6)$. Which of the given vectors belong to $\operatorname{Ker}(T)$?

1. $\mathbf{v}_1$ only
2. $\mathbf{v}_2$ only
3. $\mathbf{v}_1$ and $\mathbf{v}_3$ only
4. None of the given vectors
5. $\mathbf{v}_1$, $\mathbf{v}_2$ and $\mathbf{v}_3$

**Correct:** 2

**Solution:**
**Step:** A vector $\mathbf{u}$ is in $\operatorname{Ker}(T)$ exactly when $T(\mathbf{u}) = \mathbf{0}$. So we apply $T$ to each vector and see whether both output entries are zero.
**Step:** $T(1, 3) = (-2 + 18,\ 5 - 45) = (16, -40)$, which is not $\mathbf{0}$, so $\mathbf{v}_1$ is not in the kernel.
**Step:** $T(-3, -1) = (6 - 6,\ -15 + 15) = (0, 0)$, so $\mathbf{v}_2$ is in the kernel.
**Step:** $T(2, -6) = (-4 - 36,\ 10 + 90) = (-40, 100)$, which is not $\mathbf{0}$, so $\mathbf{v}_3$ is not in the kernel. Only $\mathbf{v}_2$ qualifies.

---

:: id=kernel-09 kp=kernel d=2 section=kernel-sec1
? Let $T(x, y, z) = (2x - y + z,\ x + 3y - 4z,\ 0)$ and let $\mathbf{v}_1 = (1, 1, 1)$, $\mathbf{v}_2 = (2, 18, 14)$, $\mathbf{v}_3 = (0, 0, 0)$. Which of the given vectors belong to $\operatorname{Ker}(T)$?

1. $\mathbf{v}_1$ and $\mathbf{v}_2$ only
2. $\mathbf{v}_2$ and $\mathbf{v}_3$ only
3. $\mathbf{v}_2$ only
4. $\mathbf{v}_3$ only
5. $\mathbf{v}_1$, $\mathbf{v}_2$ and $\mathbf{v}_3$

**Correct:** 2

**Solution:**
**Step:** $\mathbf{u}$ is in $\operatorname{Ker}(T)$ exactly when $T(\mathbf{u}) = \mathbf{0}$, so we apply $T$ to each vector. The third output entry is always $0$, so only the first two entries can disqualify a vector.
**Step:** $T(1, 1, 1) = (2 - 1 + 1,\ 1 + 3 - 4,\ 0) = (2, 0, 0)$. The first entry is $2$, so $\mathbf{v}_1$ is not in the kernel.
**Step:** $T(2, 18, 14) = (4 - 18 + 14,\ 2 + 54 - 56,\ 0) = (0, 0, 0)$, so $\mathbf{v}_2$ is in the kernel.
**Step:** $T(\mathbf{0}) = \mathbf{0}$ for every linear map, so $\mathbf{v}_3$ is in the kernel. The vectors are $\mathbf{v}_2$ and $\mathbf{v}_3$.

---

:: id=kernel-10 kp=kernel d=3 section=kernel-sec1
? Let $T(x, y, z) = (x + 2y - z,\ 2x - y + 3z,\ x - 3y + 4z)$ and let $\mathbf{v}_1 = (-3, 3, 3)$, $\mathbf{v}_2 = (1, 1, 3)$, $\mathbf{v}_3 = (0, 0, 0)$. Which of the given vectors belong to $\operatorname{Ker}(T)$?

1. $\mathbf{v}_1$ and $\mathbf{v}_2$ only
2. $\mathbf{v}_2$ only
3. $\mathbf{v}_3$ only
4. $\mathbf{v}_1$ and $\mathbf{v}_3$ only
5. $\mathbf{v}_1$, $\mathbf{v}_2$ and $\mathbf{v}_3$

**Correct:** 4

**Solution:**
**Step:** $\mathbf{u}$ is in $\operatorname{Ker}(T)$ exactly when **all three** entries of $T(\mathbf{u})$ are zero. One zero entry is not enough, so we compute every entry for each vector.
**Step:** $T(-3, 3, 3) = (-3 + 6 - 3,\ -6 - 3 + 9,\ -3 - 9 + 12) = (0, 0, 0)$, so $\mathbf{v}_1$ is in the kernel.
**Step:** $T(1, 1, 3) = (1 + 2 - 3,\ 2 - 1 + 9,\ 1 - 3 + 12) = (0, 10, 10)$. The first entry is $0$, but the other two are not, so $\mathbf{v}_2$ is not in the kernel.
**Step:** $\mathbf{v}_3 = \mathbf{0}$ is always in the kernel. So the answer is $\mathbf{v}_1$ and $\mathbf{v}_3$ only.
**Step:** The trap is $\mathbf{v}_2$: it passes the first equation, which tempts you to stop checking.

---

:: id=kernel-11 kp=kernel d=1 section=kernel-sec2
? Let $T(x, y) = (-6x + 9y,\ 4x - 6y)$ and $\mathbf{u} = (k, 4)$. Find $k$ such that $\mathbf{u} \in \operatorname{Ker}(T)$.

**Answer:** 6

**Solution:**
**Step:** $\mathbf{u}$ is in the kernel exactly when $T(\mathbf{u}) = \mathbf{0}$. So we apply $T$ to $(k, 4)$ and set both entries equal to $0$.
**Step:** Substituting $x = k$ and $y = 4$ gives $T(k, 4) = (-6k + 36,\ 4k - 24)$.
**Step:** The first entry is zero when $-6k + 36 = 0$, so $k = 6$. The second is zero when $4k = 24$, which is also $k = 6$. The two equations agree, so $k = 6$.

---

:: id=kernel-12 kp=kernel d=2 section=kernel-sec2
? Let $T(x, y, z) = (x + y - z,\ 2x - y - 8z,\ -3x + 3y + 15z)$ and $\mathbf{u} = (3, k, 1)$. Find $k$ such that $\mathbf{u} \in \operatorname{Ker}(T)$.

**Answer:** -2

**Solution:**
**Step:** We need $T(\mathbf{u}) = \mathbf{0}$, so all three output entries must be zero. Put $x = 3$, $y = k$ and $z = 1$ into the formula for $T$.
**Step:** The three entries are $3 + k - 1 = k + 2$, then $6 - k - 8 = -k - 2$, then $-9 + 3k + 15 = 3k + 6$.
**Step:** Setting each to zero gives $k = -2$, $k = -2$ and $k = -2$. The equations agree, so $k = -2$.
**Step:** Check: $T(3, -2, 1) = (3 - 2 - 1,\ 6 + 2 - 8,\ -9 - 6 + 15) = (0, 0, 0)$.

---

:: id=kernel-13 kp=kernel d=3 section=kernel-sec2
? Let $T(x, y, z) = (3x + 5y,\ 2y + z,\ 3x - y - 3z)$ and $\mathbf{u} = (k, -3, 6)$. Find $k$ such that $\mathbf{u} \in \operatorname{Ker}(T)$.

**Answer:** 5

**Solution:**
**Step:** We need all three entries of $T(\mathbf{u})$ to be zero. Substituting $x = k$, $y = -3$, $z = 6$ gives the three entries one at a time.
**Step:** The first entry is $3k - 15$ and the third is $3k + 3 - 18 = 3k - 15$. The second entry is $2(-3) + 6 = 0$ and does not contain $k$ at all, so it is zero for every $k$ and gives no information.
**Step:** Setting $3k - 15 = 0$ gives $k = 5$. The first and third equations agree.
**Step:** Check: $T(5, -3, 6) = (15 - 15,\ -6 + 6,\ 15 + 3 - 18) = (0, 0, 0)$. An equation without $k$ can only confirm the vector, never choose $k$, so we must use the others.

---

:: id=kernel-14 kp=kernel d=2 section=kernel-sec3
? Let $T(x, y) = (-2x + 8y,\ 3x - 12y)$. Every vector of $\operatorname{Ker}(T)$ has the form $(x, s)$ with $y = s$ free. Find $x$ in terms of $s$.

**Input:** $x =$
**Answer:** 4s

**Solution:**
**Step:** The kernel is the null space of the standard matrix $A = \begin{bmatrix} -2 & 8 \\ 3 & -12 \end{bmatrix}$, so we solve $A\mathbf{x} = \mathbf{0}$.
**Step:** The second row is $-\tfrac32$ times the first, so $R_2 := R_2 + \tfrac32 R_1$ makes it zero. The echelon form has one non-zero row $[-2\ \ 8]$ and one pivot, in column $1$. So $x$ is basic and $y$ is free.
**Step:** The only equation is $-2x + 8y = 0$. With $y = s$ it gives $x = 4s$.
**Step:** So $\operatorname{Ker}(T) = \{(4s, s)\}$, a line. Check with $s = 1$: $T(4, 1) = (-8 + 8,\ 12 - 12) = (0, 0)$.

---

:: id=kernel-15 kp=kernel d=3 section=kernel-sec3
? Let $T(x, y, z) = (2x - y + z,\ x + 2y - 3z,\ 3x + y - 2z)$. Every vector of $\operatorname{Ker}(T)$ has the form $(s, y, z)$ with $x = s$ free. Find $y$ and $z$ in terms of $s$.

**Input:** $y =$
**Answer:** 7s
**Input:** $z =$
**Answer:** 5s

**Solution:**
**Step:** The kernel is $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 2 & -1 & 1 \\ 1 & 2 & -3 \\ 3 & 1 & -2 \end{bmatrix}$, so we need all three equations to hold: $2x - y + z = 0$, $x + 2y - 3z = 0$ and $3x + y - 2z = 0$.
**Step:** Add the first two equations: $3x + y - 2z = 0$. This is exactly the third equation, so the third row is redundant (row $3$ = row $1$ + row $2$), and only the first two equations matter. With two independent equations in three unknowns, there is one free variable, as the problem says.
**Step:** Put $x = s$ and solve the first two equations for $y$ and $z$. The first gives $z = y - 2s$. Substituting into the second: $s + 2y - 3(y - 2s) = 7s - y = 0$, so $y = 7s$ and then $z = 7s - 2s = 5s$.
**Step:** So $\operatorname{Ker}(T) = \{(s, 7s, 5s)\}$. Check with $s = 1$: $T(1, 7, 5) = (2 - 7 + 5,\ 1 + 14 - 15,\ 3 + 7 - 10) = (0, 0, 0)$.

---

:: id=kernel-16 kp=kernel d=2 section=kernel-sec3
? Let $T(x, y, z) = (2x - y,\ x + y + z,\ 3y - z)$. Solve $T(x, y, z) = (0, 0, 0)$ and enter the solution as a column.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}

**Solution:**
**Step:** The kernel is $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 2 & -1 & 0 \\ 1 & 1 & 1 \\ 0 & 3 & -1 \end{bmatrix}$. We row-reduce to see how many free variables there are.
**Step:** Swap to put the $1$ on top, then $R_2 := R_2 - 2R_1$ turns $[2\ \ -1\ \ 0]$ into $[0\ \ -3\ \ -2]$. The matrix is now $\begin{bmatrix} 1 & 1 & 1 \\ 0 & -3 & -2 \\ 0 & 3 & -1 \end{bmatrix}$.
**Step:** $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ -3]$. There are three pivots (columns $1$, $2$, $3$), so there is no free variable.
**Step:** Back-substitute: the last row gives $z = 0$, then $-3y - 2z = 0$ gives $y = 0$, then $x + y + z = 0$ gives $x = 0$. The only solution is the zero vector, so $\operatorname{Ker}(T) = \{\mathbf{0}\}$.

---

:: id=kernel-17 kp=kernel d=1 section=kernel-sec3
? Let $T(x, y) = (-6x - 2y,\ -9x - 3y)$. Find a basis of $\operatorname{Ker}(T)$. Enter the single basis vector, with first entry $1$, as a column.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 1 \\ -3 \end{pmatrix}

**Solution:**
**Step:** The kernel is the null space of $A = \begin{bmatrix} -6 & -2 \\ -9 & -3 \end{bmatrix}$. Row $2$ is $\tfrac32$ times row $1$, so $R_2 := R_2 - \tfrac32 R_1$ makes it zero and the only equation is $-6x - 2y = 0$.
**Step:** There is one equation and two unknowns, so one unknown can be chosen freely. Take $x$ as the parameter: solving $-6x - 2y = 0$ for $y$ gives $y = -3x$, so a vector of the kernel is $(x, -3x) = x(1, -3)$.
**Step:** One non-zero vector spans the line and is independent, so $\{(1, -3)\}$ is a basis. Check: $T(1, -3) = (-6 + 6,\ -9 + 9) = (0, 0)$.

---

:: id=kernel-18 kp=kernel d=3 section=kernel-sec3
? Let $T(x, y, z) = (x - 2y + 3z,\ 2x - 4y + 6z,\ -x + 2y - 3z)$. Find a basis of $\operatorname{Ker}(T)$. Enter the basis vectors, for the free variables in the order $y, z$, as the columns of one matrix.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & -3 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The kernel is $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & -2 & 3 \\ 2 & -4 & 6 \\ -1 & 2 & -3 \end{bmatrix}$. Rows $2$ and $3$ are multiples of row $1$, so $R_2 := R_2 - 2R_1$ and $R_3 := R_3 + R_1$ make them zero rows.
**Step:** One pivot, in column $1$, so $x$ is basic and $y$, $z$ are free. The only equation is $x - 2y + 3z = 0$, which gives $x = 2y - 3z$.
**Step:** Write the general vector, separating the free variables: $(2y - 3z,\ y,\ z) = y(2, 1, 0) + z(-3, 0, 1)$.
**Step:** The two vectors span the kernel and are independent (each has a $1$ where the other has $0$ in the free positions), so they are a basis. The kernel is a plane, with dimension $2$, matching the two free variables.

---

:: id=kernel-19 kp=kernel d=1 section=kernel-sec4
? Let $T(x, y) = (4x - 6y,\ -6x + 9y)$. Find $3\cdot\operatorname{nullity}(T) + 1$.

**Answer:** 4

**Solution:**
**Step:** The nullity of $T$ is the dimension of its kernel, which is the number of non-pivot columns of the standard matrix $A = \begin{bmatrix} 4 & -6 \\ -6 & 9 \end{bmatrix}$.
**Step:** Row $2$ is $-\tfrac32$ times row $1$, so $R_2 := R_2 + \tfrac32 R_1$ gives a zero row. There is one pivot, in column $1$, and column $2$ is non-pivot, so $\operatorname{nullity}(T) = 1$.
**Step:** The question asks for $3\cdot 1 + 1 = 4$.

---

:: id=kernel-20 kp=kernel d=2 section=kernel-sec4
? Find $\operatorname{nullity}(T)$ for $T(x, y, z) = (x - 2y + 3z,\ 2x - 4y + 6z,\ -3x + 6y - 9z)$.

**Answer:** 2

**Solution:**
**Step:** $\operatorname{nullity}(T) = \dim\operatorname{Ker}(T)$ is the number of non-pivot columns in an echelon form of the standard matrix $A = \begin{bmatrix} 1 & -2 & 3 \\ 2 & -4 & 6 \\ -3 & 6 & -9 \end{bmatrix}$.
**Step:** Every row is a multiple of $[1\ \ -2\ \ 3]$: $R_2 := R_2 - 2R_1$ and $R_3 := R_3 + 3R_1$ both give zero rows. The echelon form is $[1\ \ -2\ \ 3]$ over two zero rows.
**Step:** There is one pivot, so columns $2$ and $3$ are non-pivot. Therefore $\operatorname{nullity}(T) = 2$: the kernel is the plane $x - 2y + 3z = 0$.

---

:: id=kernel-21 kp=kernel d=4 section=kernel-sec4
? Let $T(x, y, z, w) = (x + 2y - w,\ 2x + 4y + z,\ 3x + 6y + z - w)$. Find a basis of $\operatorname{Ker}(T)$. Enter the basis vectors, for the free variables in the order $y, w$, as the columns of one matrix.

Enter a $4 \times 2$ matrix.

**Answer:** \begin{pmatrix} -2 & 1 \\ 1 & 0 \\ 0 & -2 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The kernel is $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 2 & 0 & -1 \\ 2 & 4 & 1 & 0 \\ 3 & 6 & 1 & -1 \end{bmatrix}$. This map goes from $\mathbb{R}^4$ to $\mathbb{R}^3$, so the vectors in the kernel have four entries.
**Step:** Row-reduce: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 2]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 2]$, then $R_3 := R_3 - R_2$ gives a zero row.
**Step:** The pivots are in columns $1$ and $3$, so $x$ and $z$ are basic and $y$, $w$ are free. The equations are $x + 2y - w = 0$ and $z + 2w = 0$.
**Step:** Back-substitute: $z = -2w$ and $x = -2y + w$. The general vector is $(-2y + w,\ y,\ -2w,\ w) = y(-2, 1, 0, 0) + w(1, 0, -2, 1)$.
**Step:** These two vectors are independent and span the kernel, so they are a basis, and $\operatorname{nullity}(T) = 2$. Check the second vector: $T(1, 0, -2, 1) = (1 - 1,\ 2 - 2,\ 3 - 2 - 1) = (0, 0, 0)$.

---

:: id=kernel-22 kp=kernel d=3 section=kernel-sec4
? Find $\operatorname{nullity}(T)$ for $T(x, y, z, w) = (x - y + 2z,\ 2x - 2y + z - w,\ 3x - 3y + 3z - w)$.

**Answer:** 2

**Solution:**
**Step:** The nullity is the number of non-pivot columns of the standard matrix, which here is $A = \begin{bmatrix} 1 & -1 & 2 & 0 \\ 2 & -2 & 1 & -1 \\ 3 & -3 & 3 & -1 \end{bmatrix}$ (a $3 \times 4$ matrix, one column per variable).
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ -3\ \ -1]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ -3\ \ -1]$.
**Step:** $R_3 := R_3 - R_2$ gives a zero row. The echelon form has pivots in columns $1$ and $3$, so columns $2$ and $4$ are non-pivot.
**Step:** So $\operatorname{nullity}(T) = 2$. A sanity check: the matrix has $4$ columns and $2$ pivots, and $4 - 2 = 2$ is the number of free variables.

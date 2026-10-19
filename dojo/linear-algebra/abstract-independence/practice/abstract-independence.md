:: id=abstract-independence-01 kp=abstract-independence d=1 section=abstract-independence-sec1
? In the space $\mathbb{R}_2[t]$ the polynomials $p_1 = 3t - 6t^2$ and $p_2 = 2t - 4t^2$ are linearly dependent. Find $\dfrac{x_2}{x_1}$ for a nonzero solution of $x_1p_1 + x_2p_2 = 0$.

**Answer:** -\frac{3}{2}

**Solution:**
**Step:** The set is dependent when $x_1p_1 + x_2p_2 = 0$ has a nonzero solution, where $0$ is the zero polynomial. So we collect the left side by powers of $t$ and set every coefficient to $0$.
**Step:** $x_1(3t - 6t^2) + x_2(2t - 4t^2) = (3x_1 + 2x_2)\,t + (-6x_1 - 4x_2)\,t^2$. The constant term is already $0$.
**Step:** The $t$ coefficient gives $3x_1 + 2x_2 = 0$, and the $t^2$ coefficient gives $-6x_1 - 4x_2 = 0$, which is the same equation multiplied by $-2$. So there is one condition, $2x_2 = -3x_1$.
**Step:** Therefore $\dfrac{x_2}{x_1} = -\dfrac{3}{2}$. Check with $(x_1, x_2) = (2, -3)$: $2(3t - 6t^2) - 3(2t - 4t^2) = 6t - 12t^2 - 6t + 12t^2 = 0$.

---

:: id=abstract-independence-02 kp=abstract-independence d=1 section=abstract-independence-sec1
? In the space $\mathbb{R}_2[t]$ the polynomials $p_1 = 2 - 4t + 2t^2$ and $p_2 = -3 + 6t - 3t^2$ are linearly dependent. Find $\dfrac{x_1}{x_2}$ for a nonzero solution of $x_1p_1 + x_2p_2 = 0$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** We need a nonzero pair $(x_1, x_2)$ with $x_1p_1 + x_2p_2$ equal to the zero polynomial, so every coefficient of the combination must be $0$.
**Step:** Collecting by powers of $t$ gives $(2x_1 - 3x_2) + (-4x_1 + 6x_2)\,t + (2x_1 - 3x_2)\,t^2$.
**Step:** All three coefficients are multiples of $2x_1 - 3x_2$, so there is one condition: $2x_1 = 3x_2$.
**Step:** Hence $\dfrac{x_1}{x_2} = \dfrac{3}{2}$. Check with $(3, 2)$: $3p_1 + 2p_2 = (6 - 6) + (-12 + 12)t + (6 - 6)t^2 = 0$. (Here $p_2 = -\tfrac32 p_1$, so $p_2$ depends on $p_1$.)

---

:: id=abstract-independence-03 kp=abstract-independence d=2 section=abstract-independence-sec1
? The polynomials $p_1 = 1 - t$, $p_2 = 8 + t$ and $p_3 = 2 + t$ in $\mathbb{R}[t]$ are linearly dependent. Find $\dfrac{x_2}{x_1}$ for a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** The set is dependent when $x_1p_1 + x_2p_2 + x_3p_3 = 0$ has a nonzero solution. The right side is the zero polynomial, so the constant term and the $t$ coefficient of the left side must both be $0$.
**Step:** Collecting: $x_1(1 - t) + x_2(8 + t) + x_3(2 + t) = (x_1 + 8x_2 + 2x_3) + (-x_1 + x_2 + x_3)\,t$. This gives the system $x_1 + 8x_2 + 2x_3 = 0$ and $-x_1 + x_2 + x_3 = 0$.
**Step:** Add the two equations to eliminate $x_1$: $9x_2 + 3x_3 = 0$, so $x_3 = -3x_2$. Put this into the second equation: $-x_1 + x_2 - 3x_2 = 0$, so $x_1 = -2x_2$.
**Step:** Every solution is a multiple of $(x_1, x_2, x_3) = (-2, 1, -3)$, so $\dfrac{x_2}{x_1} = -\dfrac{1}{2}$. Check with $(2, -1, 3)$: $2(1 - t) - (8 + t) + 3(2 + t) = (2 - 8 + 6) + (-2 - 1 + 3)t = 0$.

---

:: id=abstract-independence-04 kp=abstract-independence d=2 section=abstract-independence-sec1
? The polynomials $p_1 = 3 + t$, $p_2 = 3 - 2t$ and $p_3 = 3 - t$ in $\mathbb{R}[t]$ are linearly dependent. Find $\dfrac{x_3}{x_2}$ for a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Answer:** -\frac{3}{2}

**Solution:**
**Step:** For dependence we need a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$. We collect by powers of $t$ and set the constant term and the $t$ coefficient to $0$.
**Step:** The combination is $(3x_1 + 3x_2 + 3x_3) + (x_1 - 2x_2 - x_3)\,t$, so $x_1 + x_2 + x_3 = 0$ (after dividing the first equation by $3$) and $x_1 - 2x_2 - x_3 = 0$.
**Step:** Add the two equations: $2x_1 - x_2 = 0$, so $x_2 = 2x_1$. Then $x_3 = -x_1 - x_2 = -3x_1$.
**Step:** The solutions are the multiples of $(1, 2, -3)$, so $\dfrac{x_3}{x_2} = \dfrac{-3}{2}$. Check: $(3 + t) + 2(3 - 2t) - 3(3 - t) = (3 + 6 - 9) + (1 - 4 + 3)t = 0$.

---

:: id=abstract-independence-05 kp=abstract-independence d=3 section=abstract-independence-sec1
? The polynomials $p_1 = 1 + 2t^2$, $p_2 = t + t^2$ and $p_3 = -3 + 2t - 4t^2$ in $\mathbb{R}_2[t]$ are linearly dependent. Find $\dfrac{x_2}{x_3}$ for a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$.

**Answer:** -2

**Solution:**
**Step:** The definition of dependence asks for a nonzero solution of $x_1p_1 + x_2p_2 + x_3p_3 = 0$. Three polynomials of degree at most $2$ give three equations, one for each power of $t$.
**Step:** Collect by powers of $t$: the constant term is $x_1 - 3x_3$, the $t$ term is $x_2 + 2x_3$, and the $t^2$ term is $2x_1 + x_2 - 4x_3$. Each must be $0$.
**Step:** From the first two equations, $x_1 = 3x_3$ and $x_2 = -2x_3$. Substitute both into the third: $2(3x_3) + (-2x_3) - 4x_3 = 6x_3 - 2x_3 - 4x_3 = 0$. It holds for every $x_3$, which is why a free variable (and so a nonzero solution) exists.
**Step:** Taking $x_3 = 1$ gives the solution $(3, -2, 1)$, so $\dfrac{x_2}{x_3} = -2$.
**Step:** As a check, $3(1 + 2t^2) - 2(t + t^2) + (-3 + 2t - 4t^2) = (3 - 3) + (-2 + 2)t + (6 - 2 - 4)t^2 = 0$.

---

:: id=abstract-independence-06 kp=abstract-independence d=2 section=abstract-independence-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #56(a).** The polynomials $1 + t$, $1 - t$ and $2$ in $\mathbb{R}_1[t]$ are linearly dependent. In a relation $x_1(1 + t) + x_2(1 - t) + x_3 \cdot 2 = 0$ take $x_1 = 1$. Find $x_3$.

**Answer:** -1

**Solution:**
**Step:** The relation is an equation between polynomials, and the right side is the zero polynomial. So the constant term and the $t$ coefficient of the left side must both be $0$.
**Step:** Collecting: $x_1(1 + t) + x_2(1 - t) + 2x_3 = (x_1 + x_2 + 2x_3) + (x_1 - x_2)\,t$. The $t$ coefficient gives $x_1 = x_2$, so with $x_1 = 1$ we get $x_2 = 1$.
**Step:** The constant term gives $x_1 + x_2 + 2x_3 = 0$, so $1 + 1 + 2x_3 = 0$ and $x_3 = -1$.
**Step:** The relation is $(1 + t) + (1 - t) - 2 = 0$. The nonzero coefficients show the set is dependent: the constant polynomial $2$ equals $(1 + t) + (1 - t)$.

---

:: id=abstract-independence-07 kp=abstract-independence d=2 section=abstract-independence-sec2
? The matrices $A = \begin{bmatrix} 2 & 10 \\ -4 & 6 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 5 \\ -2 & 3 \end{bmatrix}$ are linearly dependent. Find $\dfrac{x_1}{x_2}$ for a nonzero solution of $x_1A + x_2B = O$, where $O$ is the $2 \times 2$ zero matrix.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** The zero vector of the space is the zero matrix, so $x_1A + x_2B$ must have every entry equal to $0$. We combine the two matrices entry by entry.
**Step:** The entries of $x_1A + x_2B$ are $2x_1 + x_2$, $10x_1 + 5x_2$, $-4x_1 - 2x_2$ and $6x_1 + 3x_2$. Each is a multiple of $2x_1 + x_2$ (the second is $5$ times it, the third is $-2$ times it, the fourth is $3$ times it).
**Step:** So there is a single condition, $2x_1 + x_2 = 0$, giving $x_2 = -2x_1$ and $\dfrac{x_1}{x_2} = -\dfrac{1}{2}$.
**Step:** Check with $(1, -2)$: $A - 2B = \begin{bmatrix} 2 - 2 & 10 - 10 \\ -4 + 4 & 6 - 6 \end{bmatrix} = O$. Indeed $A = 2B$.

---

:: id=abstract-independence-08 kp=abstract-independence d=2 section=abstract-independence-sec2
? The matrices $A = \begin{bmatrix} 9 & 3 \\ 0 & -6 \end{bmatrix}$ and $B = \begin{bmatrix} 6 & 2 \\ 0 & -4 \end{bmatrix}$ are linearly dependent. Find $\dfrac{x_1}{x_2}$ for a nonzero solution of $x_1A + x_2B = O$.

**Answer:** -\frac{2}{3}

**Solution:**
**Step:** Dependence means $x_1A + x_2B = O$ has a nonzero solution, and $O$ has every entry $0$. We write the entries of the combination and set each to $0$.
**Step:** The combination is $\begin{bmatrix} 9x_1 + 6x_2 & 3x_1 + 2x_2 \\ 0 & -6x_1 - 4x_2 \end{bmatrix}$. The bottom-left entry is always $0$, so it adds no condition.
**Step:** The other three entries are $3(3x_1 + 2x_2)$, $3x_1 + 2x_2$ and $-2(3x_1 + 2x_2)$, so the single condition is $3x_1 + 2x_2 = 0$, that is $\dfrac{x_1}{x_2} = -\dfrac{2}{3}$.
**Step:** Check with $(2, -3)$: $2A - 3B = \begin{bmatrix} 18 - 18 & 6 - 6 \\ 0 & -12 + 12 \end{bmatrix} = O$.

---

:: id=abstract-independence-09 kp=abstract-independence d=3 section=abstract-independence-sec2
? The matrices $A = \begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 3 \\ 1 & 1 \end{bmatrix}$ and $C = \begin{bmatrix} 2 & 3 \\ 5 & -1 \end{bmatrix}$ are linearly dependent. Find $\dfrac{x_3}{x_1}$ for a nonzero solution of $x_1A + x_2B + x_3C = O$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** A nonzero solution of $x_1A + x_2B + x_3C = O$ shows dependence. Each of the four entries of the combination must be $0$, which gives four equations in three unknowns.
**Step:** The entries of $x_1A + x_2B + x_3C$ are $x_1 + 2x_3$ (top left), $3x_2 + 3x_3$ (top right), $2x_1 + x_2 + 5x_3$ (bottom left) and $-x_1 + x_2 - x_3$ (bottom right). Setting each to $0$ gives the system.
**Step:** The first equation gives $x_1 = -2x_3$, and the second gives $x_2 = -x_3$. Put both into the third: $-4x_3 - x_3 + 5x_3 = 0$, true. Put them into the fourth: $2x_3 - x_3 - x_3 = 0$, also true. So the solutions are the multiples of $(-2, -1, 1)$.
**Step:** Hence $\dfrac{x_3}{x_1} = \dfrac{1}{-2} = -\dfrac{1}{2}$. Check with $(2, 1, -1)$: $2A + B - C = \begin{bmatrix} 2 + 0 - 2 & 0 + 3 - 3 \\ 4 + 1 - 5 & -2 + 1 + 1 \end{bmatrix} = O$.

---

:: id=abstract-independence-10 kp=abstract-independence d=3 section=abstract-independence-sec3
? The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ of a vector space $V$ are linearly independent, and $\mathbf{v}_4 = \mathbf{v}_1 - 2\mathbf{v}_2 + 4\mathbf{v}_3$. Which statements are true?

I. $\mathbf{v}_3$ is a linear combination of $\mathbf{v}_1$, $\mathbf{v}_2$ and $\mathbf{v}_4$.

II. $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 + x_4\mathbf{v}_4 = \mathbf{0}$ has only the zero solution.

III. $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_4\}$ is linearly independent.

1. I only
2. II only
3. I and II only
4. II and III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** A set is dependent exactly when one of its vectors is a combination of the others. We know $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is independent and $\mathbf{v}_4$ is a combination of those three. We test each statement with that in mind.
**Step:** Statement I: solve the given equation for $\mathbf{v}_3$. We get $4\mathbf{v}_3 = \mathbf{v}_4 - \mathbf{v}_1 + 2\mathbf{v}_2$, so $\mathbf{v}_3 = \tfrac14\mathbf{v}_4 - \tfrac14\mathbf{v}_1 + \tfrac12\mathbf{v}_2$. This is possible because the coefficient $4$ of $\mathbf{v}_3$ is not $0$. So I is true.
**Step:** Statement II: the relation $\mathbf{v}_1 - 2\mathbf{v}_2 + 4\mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$ is a solution with $x_4 = -1 \neq 0$. So there is a nonzero solution and II is false.
**Step:** Statement III: suppose $a\mathbf{v}_1 + b\mathbf{v}_2 + c\mathbf{v}_4 = \mathbf{0}$. Replace $\mathbf{v}_4$: $(a + c)\mathbf{v}_1 + (b - 2c)\mathbf{v}_2 + 4c\,\mathbf{v}_3 = \mathbf{0}$. Independence of $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ gives $4c = 0$, then $a = 0$ and $b = 0$. So III is true.
**Step:** The true statements are I and III, so the answer is option 5.

---

:: id=abstract-independence-11 kp=abstract-independence d=3 section=abstract-independence-sec3
? The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ of a vector space $V$ are linearly independent. Which statements are true?

I. $\{\mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_2 + \mathbf{v}_3,\ \mathbf{v}_1 + \mathbf{v}_3\}$ is linearly independent.

II. $\{\mathbf{v}_1,\ \mathbf{v}_2,\ \mathbf{v}_1 - \mathbf{v}_2\}$ is linearly independent.

III. $\{\mathbf{v}_1,\ \mathbf{v}_2,\ \mathbf{v}_3,\ \mathbf{v}_1 - \mathbf{v}_2\}$ is linearly independent.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** For each set we write a general relation, rewrite it in $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$, and use the fact that independence of the $\mathbf{v}_i$ forces every coefficient of the rewritten relation to be $0$.
**Step:** Statement I: $a(\mathbf{v}_1 + \mathbf{v}_2) + b(\mathbf{v}_2 + \mathbf{v}_3) + c(\mathbf{v}_1 + \mathbf{v}_3) = (a + c)\mathbf{v}_1 + (a + b)\mathbf{v}_2 + (b + c)\mathbf{v}_3 = \mathbf{0}$. So $a + c = 0$, $a + b = 0$, $b + c = 0$. Subtracting the second from the first gives $c = b$, and then $b + c = 0$ gives $b = c = 0$ and $a = 0$. I is true.
**Step:** Statement II: the third vector is $\mathbf{v}_1 - \mathbf{v}_2$, a combination of the first two, so $\mathbf{v}_1 - \mathbf{v}_2 - (\mathbf{v}_1 - \mathbf{v}_2) = \mathbf{0}$ is a nonzero relation. II is false.
**Step:** Statement III: the set contains the dependent subset from statement II, and the vector $\mathbf{v}_1 - \mathbf{v}_2$ is a combination of the others. So it is dependent and III is false.
**Step:** Only I is true, which is option 1.

---

:: id=abstract-independence-12 kp=abstract-independence d=4 section=abstract-independence-sec3
? The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ of a vector space $V$ are linearly independent. Which statements are true?

I. $\{\mathbf{v}_1 - \mathbf{v}_2,\ \mathbf{v}_2 - \mathbf{v}_3,\ \mathbf{v}_3 - \mathbf{v}_1\}$ is linearly independent.

II. $\{\mathbf{v}_1,\ \mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3\}$ is linearly independent.

III. $\{\mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_2 + \mathbf{v}_3,\ \mathbf{v}_1 - \mathbf{v}_3\}$ is linearly independent.

1. I only
2. III only
3. I and II only
4. II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** For a set built from an independent set, we look for a nonzero relation among the new vectors. If we find none after rewriting in $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$, the new set is independent.
**Step:** Statement I: add the three vectors: $(\mathbf{v}_1 - \mathbf{v}_2) + (\mathbf{v}_2 - \mathbf{v}_3) + (\mathbf{v}_3 - \mathbf{v}_1) = \mathbf{0}$. The coefficients $1, 1, 1$ are not all zero, so the set is dependent and I is false.
**Step:** Statement II: suppose $a\mathbf{v}_1 + b(\mathbf{v}_1 + \mathbf{v}_2) + c(\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3) = \mathbf{0}$. Regroup: $(a + b + c)\mathbf{v}_1 + (b + c)\mathbf{v}_2 + c\,\mathbf{v}_3 = \mathbf{0}$. Then $c = 0$, so $b = 0$, so $a = 0$. II is true.
**Step:** Statement III: note $(\mathbf{v}_1 + \mathbf{v}_2) - (\mathbf{v}_2 + \mathbf{v}_3) = \mathbf{v}_1 - \mathbf{v}_3$. So $1 \cdot (\mathbf{v}_1 + \mathbf{v}_2) - 1 \cdot (\mathbf{v}_2 + \mathbf{v}_3) - 1 \cdot (\mathbf{v}_1 - \mathbf{v}_3) = \mathbf{0}$ is a nonzero relation, and III is false.
**Step:** The common trap is that sums or differences of the same three vectors look new but can hide a relation. Only II is true (option 4).

---

:: id=abstract-independence-13 kp=abstract-independence d=5 section=abstract-independence-sec3
? The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4$ of a vector space $V$ are linearly independent. Which statements are true?

I. $\{\mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_2 + \mathbf{v}_3,\ \mathbf{v}_3 + \mathbf{v}_4,\ \mathbf{v}_4 + \mathbf{v}_1\}$ is linearly independent.

II. $\{\mathbf{v}_1,\ \mathbf{v}_1 + \mathbf{v}_2,\ \mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3,\ \mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 + \mathbf{v}_4\}$ is linearly independent.

III. $\{\mathbf{v}_1 - \mathbf{v}_2,\ \mathbf{v}_2 - \mathbf{v}_3,\ \mathbf{v}_3 - \mathbf{v}_4\}$ is linearly independent.

1. I only
2. I and II only
3. II only
4. I and III only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** The method is the same as for three vectors: write a general relation among the new vectors, regroup by $\mathbf{v}_1, \dots, \mathbf{v}_4$, and see whether independence forces all coefficients to $0$.
**Step:** Statement I: $a(\mathbf{v}_1 + \mathbf{v}_2) + b(\mathbf{v}_2 + \mathbf{v}_3) + c(\mathbf{v}_3 + \mathbf{v}_4) + d(\mathbf{v}_4 + \mathbf{v}_1)$ regroups to $(a + d)\mathbf{v}_1 + (a + b)\mathbf{v}_2 + (b + c)\mathbf{v}_3 + (c + d)\mathbf{v}_4$. The equations $d = -a$, $b = -a$, $c = a$ and $c + d = 0$ all hold for $a = 1$, $b = -1$, $c = 1$, $d = -1$. That is a nonzero relation: $(\mathbf{v}_1 + \mathbf{v}_2) - (\mathbf{v}_2 + \mathbf{v}_3) + (\mathbf{v}_3 + \mathbf{v}_4) - (\mathbf{v}_4 + \mathbf{v}_1) = \mathbf{0}$. So I is false.
**Step:** Statement II: the relation regroups to $(a + b + c + d)\mathbf{v}_1 + (b + c + d)\mathbf{v}_2 + (c + d)\mathbf{v}_3 + d\,\mathbf{v}_4 = \mathbf{0}$. Reading from the bottom: $d = 0$, then $c = 0$, then $b = 0$, then $a = 0$. So II is true.
**Step:** Statement III: $a(\mathbf{v}_1 - \mathbf{v}_2) + b(\mathbf{v}_2 - \mathbf{v}_3) + c(\mathbf{v}_3 - \mathbf{v}_4)$ regroups to $a\mathbf{v}_1 + (b - a)\mathbf{v}_2 + (c - b)\mathbf{v}_3 - c\,\mathbf{v}_4$. The first and last coefficients give $a = 0$ and $c = 0$, and then $b - a = 0$ gives $b = 0$. So III is true.
**Step:** Only II and III are true. With four vectors an even cycle of sums has the alternating relation of statement I, while a chain of sums or differences does not, so the answer is option 5.

---

:: id=abstract-independence-14 kp=abstract-independence d=2 section=abstract-independence-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #56(a).** Consider the set $S = \{1 + t,\ 1 - t,\ 2\}$ in the vector space $\mathbb{R}_1[t]$. Which statement is correct?

1. $S$ is independent, because no two of its polynomials are multiples of each other.
2. $S$ is dependent, because $(1 + t) + (1 - t) - 2 = 0$.
3. $S$ is dependent, because it contains a constant polynomial.
4. $S$ is independent, because $x_1 = x_2 = x_3 = 0$ is a solution of $x_1(1 + t) + x_2(1 - t) + 2x_3 = 0$.
5. $S$ is dependent, because $\mathbb{R}_1[t]$ has dimension $3$.

**Correct:** 2

**Solution:**
**Step:** A set is dependent when some combination with coefficients not all zero gives the zero polynomial. Showing one such combination is enough.
**Step:** Add the first two polynomials: $(1 + t) + (1 - t) = 2$. Moving the $2$ to the left gives $(1 + t) + (1 - t) - 2 = 0$, with coefficients $1, 1, -1$. So $S$ is dependent, and the reason is option 2.
**Step:** Option 1 is wrong: a set can be dependent even if no two vectors are multiples of each other. Option 4 is wrong because the zero solution always exists, so it cannot prove independence. Option 3 is wrong because a constant polynomial such as $1$ together with $t$ is independent. Option 5 is wrong because $\mathbb{R}_1[t]$ has dimension $2$.

---

:: id=abstract-independence-15 kp=abstract-independence d=1 section=abstract-independence-sec1
? Which statement about the set $\{1,\ t,\ t^2\}$ in the vector space $\mathbb{R}[t]$ is correct?

1. It is dependent, because $t^2$ is the square of $t$.
2. It is independent, because $x_1 + x_2t + x_3t^2 = 0$ for all $t$ only when $x_1 = x_2 = x_3 = 0$.
3. It is dependent, because it contains the constant polynomial $1$.
4. It is independent, because all three polynomials take a nonzero value at $t = 1$.
5. It is dependent, because $1 + t + t^2$ is not zero.

**Correct:** 2

**Solution:**
**Step:** The set is independent when the only combination $x_1 \cdot 1 + x_2 \cdot t + x_3 \cdot t^2$ equal to the zero polynomial has all coefficients $0$.
**Step:** A polynomial is the zero polynomial when every coefficient is $0$. The coefficients of $x_1 + x_2t + x_3t^2$ are $x_1, x_2, x_3$ themselves, so $x_1 = x_2 = x_3 = 0$ is forced.
**Step:** So the set is independent (option 2). The other options confuse "square of" or "contains a constant" with dependence, and option 4 gives the right verdict with a false reason: having a nonzero value at one point says nothing about the coefficients.

---

:: id=abstract-independence-16 kp=abstract-independence d=2 section=abstract-independence-sec2
? Let $A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and $C = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix}$. Which statement is correct?

1. $\{A, B, C\}$ is independent, because no two of the matrices are multiples of each other.
2. $\{A, B, C\}$ is dependent, because $C = A + B$.
3. $\{A, B, C\}$ is independent, because the matrices all have different determinants.
4. $\{A, B, C\}$ is dependent, because they are $2 \times 2$ matrices and there are three of them.
5. $\{A, B, C\}$ is independent, because $A + B + C \neq O$.

**Correct:** 2

**Solution:**
**Step:** A set is dependent when one matrix is a combination of the others. We test whether $C$ is a combination of $A$ and $B$ by adding $A$ and $B$ entry by entry.
**Step:** $A + B = \begin{bmatrix} 1 + 0 & 1 + 1 \\ 0 + 1 & 2 + 0 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix} = C$.
**Step:** So $A + B - C = O$ is a relation with coefficients $1, 1, -1$, and the set is dependent (option 2).
**Step:** The other options give irrelevant tests. Not being multiples of each other proves nothing for three vectors. The space of $2 \times 2$ matrices has four dimensions, so three matrices are not forced to be dependent.

---

:: id=abstract-independence-17 kp=abstract-independence d=3 section=abstract-independence-sec3
? The vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ of a vector space $V$ are linearly independent, and $\mathbf{w}$ is another vector of $V$. Which statement is correct?

1. $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{w}\}$ is always independent.
2. $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{w}\}$ is dependent exactly when $\mathbf{w}$ is a combination of $\mathbf{v}_1$ and $\mathbf{v}_2$.
3. $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{w}\}$ is dependent whenever $\mathbf{w} \neq \mathbf{0}$.
4. $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{w}\}$ is independent exactly when $\mathbf{w}$ is a multiple of $\mathbf{v}_1$.
5. $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{w}\}$ is dependent exactly when $\mathbf{w} = \mathbf{0}$.

**Correct:** 2

**Solution:**
**Step:** A set is dependent exactly when some vector in it is a combination of the others. Here we know the two vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ are independent, so neither is a combination of the other.
**Step:** Suppose $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{w} = \mathbf{0}$ with the coefficients not all zero. If $x_3 = 0$, then $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 = \mathbf{0}$ and independence forces $x_1 = x_2 = 0$, a contradiction. So $x_3 \neq 0$, and $\mathbf{w} = -\tfrac{x_1}{x_3}\mathbf{v}_1 - \tfrac{x_2}{x_3}\mathbf{v}_2$ is a combination of $\mathbf{v}_1$ and $\mathbf{v}_2$.
**Step:** Conversely, if $\mathbf{w} = a\mathbf{v}_1 + b\mathbf{v}_2$, then $a\mathbf{v}_1 + b\mathbf{v}_2 - \mathbf{w} = \mathbf{0}$ is a nonzero relation (the coefficient of $\mathbf{w}$ is $-1$). So the set is dependent exactly when $\mathbf{w}$ is a combination of $\mathbf{v}_1, \mathbf{v}_2$, option 2.
**Step:** Option 1 fails for $\mathbf{w} = \mathbf{v}_1 + \mathbf{v}_2$. Option 3 fails for $\mathbf{w}$ outside the span, for example in $\mathbb{R}^3$ with $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (0, 1, 0)$ and $\mathbf{w} = (0, 0, 1)$. Options 4 and 5 describe only some of the dependent cases.

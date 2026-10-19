:: id=abstract-basis-01 kp=abstract-basis d=1 section=abstract-bases-sec1
? Consider the vector space $\mathbb{R}_2[t]$ and the set $S = \{t,\ t^2\}$. Which statements are true?

I. $S$ is linearly independent.

II. $3t^2 - 2t$ can be written as a linear combination of the vectors in $S$.

III. $S$ is a basis of $\mathbb{R}_2[t]$.

1. I and II only
2. II only
3. I and III only
4. III only
5. None of the statements are true

**Correct:** 1

**Solution:**
**Step:** A basis must be independent and must span the space, so we test each condition. Statement I: $x_1t + x_2t^2 = 0$ for all $t$ forces $x_1 = x_2 = 0$, so $S$ is independent and I is true.
**Step:** Statement II: $3t^2 - 2t = (-2) \cdot t + 3 \cdot t^2$, a combination of $S$. II is true.
**Step:** Statement III: every combination of $S$ has constant term $0$, so the polynomial $1$ is not in the span. $S$ does not span $\mathbb{R}_2[t]$ and is not a basis, so III is false.
**Step:** The true statements are I and II, option 1.

---

:: id=abstract-basis-02 kp=abstract-basis d=1 section=abstract-bases-sec1
? Consider the vector space $\mathbb{R}_3[t]$ and the set $S = \{0,\ t,\ t^2,\ t^3\}$. Which statements are true?

I. $S$ is linearly independent.

II. $t^3 - 4t$ can be written as a linear combination of the vectors in $S$.

III. $S$ is a basis of $\mathbb{R}_3[t]$.

1. I only
2. I and II only
3. II only
4. II and III only
5. None of the statements are true

**Correct:** 3

**Solution:**
**Step:** Statement I: the set contains the zero polynomial, and $1 \cdot 0 + 0 \cdot t + 0 \cdot t^2 + 0 \cdot t^3 = 0$ has a nonzero coefficient. Any set containing the zero vector is dependent, so I is false.
**Step:** Statement II: $t^3 - 4t = (-4) \cdot t + 0 \cdot t^2 + 1 \cdot t^3$ (with any coefficient on $0$). So II is true.
**Step:** Statement III: a basis must be independent, and $S$ is not. Besides, the polynomial $1$ is not in the span. III is false.
**Step:** Only II is true, option 3.

---

:: id=abstract-basis-03 kp=abstract-basis d=2 section=abstract-bases-sec1
? Consider the vector space $\mathbb{R}_2[t]$ and the set $S = \{1 + t,\ 1 - t,\ t^2\}$. Which statements are true?

I. $S$ is linearly independent.

II. $5 - 3t + t^2$ can be written as a linear combination of the vectors in $S$.

III. $S$ is a basis of $\mathbb{R}_2[t]$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Independence: $x_1(1 + t) + x_2(1 - t) + x_3t^2 = (x_1 + x_2) + (x_1 - x_2)t + x_3t^2$. Setting the coefficients to $0$ gives $x_3 = 0$, $x_1 + x_2 = 0$ and $x_1 - x_2 = 0$, so all are $0$. I is true.
**Step:** Statement II: we need $x_1 + x_2 = 5$, $x_1 - x_2 = -3$ and $x_3 = 1$. Adding the first two gives $x_1 = 1$, and then $x_2 = 4$. So $5 - 3t + t^2 = (1 + t) + 4(1 - t) + t^2$, and II is true.
**Step:** Statement III: the same computation works for any target $a + bt + ct^2$. We solve $x_1 + x_2 = a$, $x_1 - x_2 = b$ with $x_1 = \tfrac{a + b}{2}$, $x_2 = \tfrac{a - b}{2}$, and $x_3 = c$. So $S$ spans, and being independent as well, it is a basis. III is true.
**Step:** All three are true, option 5.

---

:: id=abstract-basis-04 kp=abstract-basis d=3 section=abstract-bases-sec1
? Consider the vector space $\mathbb{R}_2[t]$ and the set $S = \{1,\ t,\ 1 + t\}$. Which statements are true?

I. $S$ is linearly independent.

II. $t^2$ can be written as a linear combination of the vectors in $S$.

III. $S$ is a basis of $\mathbb{R}_2[t]$.

1. I only
2. II only
3. III only
4. I and III only
5. None of the statements are true

**Correct:** 5

**Solution:**
**Step:** We test independence and span, which together make a basis. Statement I: $1 + t$ is the sum of the other two, so $1 \cdot 1 + 1 \cdot t - 1 \cdot (1 + t) = 0$ is a nonzero relation. $S$ is dependent and I is false.
**Step:** Statement II: every combination $a \cdot 1 + b \cdot t + c(1 + t) = (a + c) + (b + c)t$ has no $t^2$ term. So $t^2$ is not a combination of $S$ and II is false.
**Step:** Statement III: $S$ fails both conditions, so it is not a basis and III is false.
**Step:** None of the statements is true, option 5. Note that it is not enough to count vectors: three vectors in a space with a three-vector basis can still fail.

---

:: id=abstract-basis-05 kp=abstract-basis d=1 section=abstract-bases-sec2
? Consider the vector space $M_2(\mathbb{R})$ and the set $S = \left\{ \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix} \right\}$. Which statements are true?

I. $S$ is linearly independent.

II. $\begin{bmatrix} 0 & 4 \\ -3 & 2 \end{bmatrix}$ can be written as a linear combination of the matrices in $S$.

III. $S$ is a basis of $M_2(\mathbb{R})$.

1. I only
2. II only
3. I and II only
4. I and III only
5. None of the statements are true

**Correct:** 1

**Solution:**
**Step:** The combination of the two matrices is $x_1\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + x_2\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & x_1 \\ x_2 & 0 \end{bmatrix}$. It is zero only for $x_1 = x_2 = 0$, so I is true.
**Step:** Statement II: every combination has zeros on the diagonal, but the target has a diagonal entry $2$. So it is not a combination and II is false.
**Step:** Statement III: $S$ does not span, because the matrix in II is not in its span. So $S$ is not a basis and III is false.
**Step:** Only I is true, option 1.

---

:: id=abstract-basis-06 kp=abstract-basis d=1 section=abstract-bases-sec2
? Consider the vector space $M_2(\mathbb{R})$ and the set $S = \left\{ \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix} \right\}$. Which statements are true?

I. $S$ is linearly independent.

II. $\begin{bmatrix} 6 & -3 \\ 0 & 9 \end{bmatrix}$ can be written as a linear combination of the matrices in $S$.

III. $S$ is a basis of $M_2(\mathbb{R})$.

1. I only
2. II only
3. I and II only
4. III only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Statement I: $S$ contains the zero matrix $O$, and $1 \cdot O + 0 \cdot \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix} = O$ has a nonzero coefficient. A set with the zero vector is dependent, so I is false.
**Step:** Statement II: $\begin{bmatrix} 6 & -3 \\ 0 & 9 \end{bmatrix} = 3\begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}$, which is a combination with the zero matrix having coefficient $0$. II is true.
**Step:** Statement III: $S$ is dependent, so it cannot be a basis. It also does not span, since all its combinations are multiples of one matrix. III is false.
**Step:** Only II is true, option 2.

---

:: id=abstract-basis-07 kp=abstract-basis d=2 section=abstract-bases-sec2
? Consider the vector space $M_2(\mathbb{R})$ and the set $S = \left\{ \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} \right\}$. Which statements are true?

I. $S$ is linearly independent.

II. $\begin{bmatrix} 2 & 3 \\ 1 & 2 \end{bmatrix}$ can be written as a linear combination of the matrices in $S$.

III. $S$ is a basis of $M_2(\mathbb{R})$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Call the matrices $I$, $X$ and $J$. Their combination is $aI + bX + cJ = \begin{bmatrix} a & b + c \\ b - c & a \end{bmatrix}$.
**Step:** Statement I: the zero matrix needs $a = 0$, $b + c = 0$ and $b - c = 0$, which give $b = c = 0$. So $S$ is independent and I is true.
**Step:** Statement II: we need $a = 2$, $b + c = 3$ and $b - c = 1$. Then $b = 2$ and $c = 1$, and the matrix equals $2I + 2X + J$. II is true.
**Step:** Statement III: both diagonal entries of every combination are equal, so $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ is not in the span. $S$ does not span and III is false. The answer is option 3.

---

:: id=abstract-basis-08 kp=abstract-basis d=3 section=abstract-bases-sec2
? Consider the vector space $M_2(\mathbb{R})$ and the set $S = \left\{ \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} \right\}$. Which statements are true?

I. $S$ is linearly independent.

II. $\begin{bmatrix} 0 & 0 \\ 0 & 5 \end{bmatrix}$ can be written as a linear combination of the matrices in $S$.

III. $S$ is a basis of $M_2(\mathbb{R})$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Name the matrices $I$, $D$, $X$, $J$. The general combination is $aI + bD + cX + dJ = \begin{bmatrix} a + b & c + d \\ c - d & a - b \end{bmatrix}$.
**Step:** Statement I: for the zero matrix, $a + b = 0$, $a - b = 0$, $c + d = 0$, $c - d = 0$. The first pair gives $a = b = 0$ and the second pair gives $c = d = 0$. So $S$ is independent and I is true.
**Step:** Statement II: we need $a + b = 0$, $a - b = 5$, $c + d = 0$, $c - d = 0$. Then $a = \tfrac52$, $b = -\tfrac52$, $c = d = 0$, so the matrix is $\tfrac52 I - \tfrac52 D$. II is true.
**Step:** Statement III: the same method works for any target $\begin{bmatrix} p & q \\ r & s \end{bmatrix}$: solve $a + b = p$, $a - b = s$, $c + d = q$, $c - d = r$, which always has a solution ($a = \tfrac{p + s}{2}$, $b = \tfrac{p - s}{2}$, $c = \tfrac{q + r}{2}$, $d = \tfrac{q - r}{2}$). So $S$ spans, and with I it is a basis. III is true.
**Step:** All three are true, option 5.

---

:: id=abstract-basis-09 kp=abstract-basis d=2 section=abstract-bases-sec3
? Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2\}$ and $\mathcal{C} = \{\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3\}$ be bases of $\mathbb{R}^2$ and $\mathbb{R}^3$ respectively. Which statements are true?

I. $\{\mathbf{c}_1, \mathbf{c}_2\}$ is a basis of $\mathbb{R}^3$.

II. $\{\mathbf{c}_3, \mathbf{c}_1, \mathbf{c}_2\}$ is a basis of $\mathbb{R}^3$.

III. $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_1 + \mathbf{b}_2\}$ is a basis of $\mathbb{R}^2$.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Every basis of a space has the same number of vectors, the dimension: $2$ for $\mathbb{R}^2$ and $3$ for $\mathbb{R}^3$. We use this and the two conditions for a basis.
**Step:** Statement I: two vectors cannot span $\mathbb{R}^3$, since $\mathbf{c}_3$ is not a combination of $\mathbf{c}_1, \mathbf{c}_2$ (otherwise $\mathcal{C}$ would be dependent). I is false.
**Step:** Statement II: this is the same three vectors in a different order. Order does not change independence or span, so it is a basis. II is true.
**Step:** Statement III: $\mathbf{b}_1 + \mathbf{b}_2$ is a combination of the other two, so the set is dependent and cannot be a basis. III is false.
**Step:** Only II is true, option 2.

---

:: id=abstract-basis-10 kp=abstract-basis d=3 section=abstract-bases-sec3
? Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ be a basis of a vector space $V$. Which statements are true?

I. $\{\mathbf{b}_1, \mathbf{b}_2\}$ is linearly independent.

II. $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3, \mathbf{w}\}$ is linearly dependent for every vector $\mathbf{w}$ of $V$.

III. $\{\mathbf{b}_1, \mathbf{b}_2\}$ spans $V$.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Recall that a basis is independent and spans $V$, equivalently a maximal independent set. We use both forms.
**Step:** Statement I: any part of an independent set is independent. So $\{\mathbf{b}_1, \mathbf{b}_2\}$ is independent and I is true.
**Step:** Statement II: $\mathcal{B}$ spans $V$, so $\mathbf{w}$ is a combination of $\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3$. Then $\mathbf{w} - (\text{that combination}) = \mathbf{0}$ is a relation with coefficient $1$ on $\mathbf{w}$. So the larger set is dependent for every $\mathbf{w}$, and II is true.
**Step:** Statement III: if $\mathbf{b}_1, \mathbf{b}_2$ spanned $V$, then $\mathbf{b}_3$ would be a combination of them and $\mathcal{B}$ would be dependent, which is impossible. III is false.
**Step:** The true statements are I and II, option 3.

---

:: id=abstract-basis-11 kp=abstract-basis d=3 section=abstract-bases-sec3
? Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ be a basis of a vector space $V$. Which statements are true?

I. $\{\mathbf{b}_1 + \mathbf{b}_2,\ \mathbf{b}_2 + \mathbf{b}_3,\ \mathbf{b}_3\}$ is a basis of $V$.

II. $\{\mathbf{b}_2,\ \mathbf{b}_3,\ \mathbf{0}\}$ spans $V$.

III. $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3, \mathbf{b}_1 + \mathbf{b}_2\}$ is linearly dependent.

1. I only
2. I and II only
3. II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Statement I, independence: $x_1(\mathbf{b}_1 + \mathbf{b}_2) + x_2(\mathbf{b}_2 + \mathbf{b}_3) + x_3\mathbf{b}_3$ regroups to $x_1\mathbf{b}_1 + (x_1 + x_2)\mathbf{b}_2 + (x_2 + x_3)\mathbf{b}_3$, so $x_1 = 0$, then $x_2 = 0$, then $x_3 = 0$.
**Step:** Statement I, span: $\mathbf{b}_3$ is in the set, $\mathbf{b}_2 = (\mathbf{b}_2 + \mathbf{b}_3) - \mathbf{b}_3$ and $\mathbf{b}_1 = (\mathbf{b}_1 + \mathbf{b}_2) - \mathbf{b}_2$. So the set spans $V$ and is a basis: I is true.
**Step:** Statement II: the span of $\{\mathbf{b}_2, \mathbf{b}_3, \mathbf{0}\}$ is the span of $\mathbf{b}_2, \mathbf{b}_3$, and $\mathbf{b}_1$ is not in it (otherwise $\mathcal{B}$ would be dependent). II is false.
**Step:** Statement III: $\mathbf{b}_1 + \mathbf{b}_2$ is a combination of the other three, so the set is dependent and III is true.
**Step:** The true statements are I and III, option 4.

---

:: id=abstract-basis-12 kp=abstract-basis d=4 section=abstract-bases-sec3
? Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ be a basis of a vector space $V$. Which statements are true?

I. $\{\mathbf{b}_1 - \mathbf{b}_2,\ \mathbf{b}_2 - \mathbf{b}_3,\ \mathbf{b}_3 - \mathbf{b}_1\}$ is a basis of $V$.

II. $\{\mathbf{b}_1 - \mathbf{b}_2,\ \mathbf{b}_2 - \mathbf{b}_3,\ \mathbf{b}_3\}$ is a basis of $V$.

III. $\{\mathbf{b}_1 + \mathbf{b}_2,\ \mathbf{b}_1 - \mathbf{b}_2\}$ spans $V$.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** For each new set we look for a nonzero relation (then it is not a basis) or show independence and span.
**Step:** Statement I: the three vectors add up to $\mathbf{0}$, since $(\mathbf{b}_1 - \mathbf{b}_2) + (\mathbf{b}_2 - \mathbf{b}_3) + (\mathbf{b}_3 - \mathbf{b}_1) = \mathbf{0}$. This is a nonzero relation, so the set is dependent and I is false.
**Step:** Statement II, independence: $x_1(\mathbf{b}_1 - \mathbf{b}_2) + x_2(\mathbf{b}_2 - \mathbf{b}_3) + x_3\mathbf{b}_3 = x_1\mathbf{b}_1 + (x_2 - x_1)\mathbf{b}_2 + (x_3 - x_2)\mathbf{b}_3$, which gives $x_1 = 0$, $x_2 = 0$, $x_3 = 0$.
**Step:** Statement II, span: $\mathbf{b}_3$ is in the set, $\mathbf{b}_2 = (\mathbf{b}_2 - \mathbf{b}_3) + \mathbf{b}_3$ and $\mathbf{b}_1 = (\mathbf{b}_1 - \mathbf{b}_2) + \mathbf{b}_2$. So II is true.
**Step:** Statement III: all combinations of two vectors from the span of $\mathbf{b}_1, \mathbf{b}_2$ stay in that span, and $\mathbf{b}_3$ is not in it. So the set does not span $V$ and III is false. Only II is true, option 2.

---

:: id=abstract-basis-13 kp=abstract-basis d=5 section=abstract-bases-sec3
? Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3, \mathbf{b}_4\}$ be a basis of a vector space $V$. Which statements are true?

I. $\{\mathbf{b}_1 + \mathbf{b}_2,\ \mathbf{b}_2 + \mathbf{b}_3,\ \mathbf{b}_3 + \mathbf{b}_4,\ \mathbf{b}_4 - \mathbf{b}_1\}$ is a basis of $V$.

II. $\{\mathbf{b}_1 + \mathbf{b}_2,\ \mathbf{b}_2 + \mathbf{b}_3,\ \mathbf{b}_3 + \mathbf{b}_4,\ \mathbf{b}_4 + \mathbf{b}_1\}$ is a basis of $V$.

III. $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ spans $V$.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** A basis of $V$ has $4$ vectors here, and a set of four vectors is a basis when it is independent and spans. We write a general relation and regroup in $\mathbf{b}_1, \dots, \mathbf{b}_4$.
**Step:** Statement I: $a(\mathbf{b}_1 + \mathbf{b}_2) + b(\mathbf{b}_2 + \mathbf{b}_3) + c(\mathbf{b}_3 + \mathbf{b}_4) + d(\mathbf{b}_4 - \mathbf{b}_1) = (a - d)\mathbf{b}_1 + (a + b)\mathbf{b}_2 + (b + c)\mathbf{b}_3 + (c + d)\mathbf{b}_4$. Setting the coefficients to $0$: $d = a$, $b = -a$, $c = a$, and then $c + d = 2a = 0$. So $a = 0$ and all coefficients vanish. The set is independent.
**Step:** Statement I, span: the four new vectors are independent in the four-dimensional space, so they span it. (Directly: solving the same system for any target gives a unique solution because the only solution of the zero system is zero.) So I is true.
**Step:** Statement II: the last vector is $\mathbf{b}_4 + \mathbf{b}_1$, and $(\mathbf{b}_1 + \mathbf{b}_2) - (\mathbf{b}_2 + \mathbf{b}_3) + (\mathbf{b}_3 + \mathbf{b}_4) - (\mathbf{b}_4 + \mathbf{b}_1) = \mathbf{0}$ is a nonzero relation, so II is false.
**Step:** Statement III: three vectors of a basis cannot span, because $\mathbf{b}_4$ would then be a combination of them and $\mathcal{B}$ would be dependent. III is false. Only I is true, option 1.

---

:: id=abstract-basis-14 kp=abstract-basis d=2 section=abstract-bases-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #56(b).** Let $S = \{1 + t,\ 1 - t,\ 2\}$ in the vector space $\mathbb{R}_1[t]$. Which set is a basis of $\operatorname{span}(S)$?

1. $\{1 + t,\ 1 - t,\ 2\}$
2. $\{1 + t,\ 1 - t\}$
3. $\{1 + t\}$
4. $\{2\}$
5. $\{1 + t,\ 2(1 + t)\}$

**Correct:** 2

**Solution:**
**Step:** A basis of the span must be independent and must span the same space as $S$. First we find that space: $(1 + t) + (1 - t) = 2$, so the third polynomial is already a combination of the first two, and $\operatorname{span}(S) = \operatorname{span}\{1 + t, 1 - t\}$.
**Step:** The two polynomials $1 + t$ and $1 - t$ are independent: $x_1(1 + t) + x_2(1 - t) = (x_1 + x_2) + (x_1 - x_2)t$ is zero only for $x_1 = x_2 = 0$. So option 2 is independent and spans, a basis.
**Step:** Option 1 is dependent. Options 3 and 4 are independent but span only the multiples of one polynomial (each misses $t$ or $1$). Option 5 is dependent, since the second polynomial is twice the first.

---

:: id=abstract-basis-15 kp=abstract-basis d=3 section=abstract-bases-sec3
? **From Algebra Final Exam WS20/21 Q1.** Consider the statement: "If a set $S$ spans a finite-dimensional vector space $V$, then $\dim V = |S|$, the number of vectors in $S$." Which option is correct?

1. True, because a spanning set always has exactly as many vectors as the space has dimensions.
2. True, because $\dim V$ is defined as the size of the largest spanning set.
3. False: $S = \{1,\ 2,\ t\}$ spans $\mathbb{R}_1[t]$, but $\dim \mathbb{R}_1[t] = 2$ and $|S| = 3$.
4. False: no set can span a finite-dimensional space.
5. False: $S = \{1,\ t\}$ spans $\mathbb{R}_1[t]$, but $\dim \mathbb{R}_1[t] = 3$.

**Correct:** 3

**Solution:**
**Step:** The dimension of $V$ is the number of vectors in a basis, and a basis is a spanning set that is also independent. A spanning set needs only the first property, so it can contain extra vectors.
**Step:** A counterexample: $S = \{1, 2, t\}$ spans $\mathbb{R}_1[t]$, because $a + bt = a \cdot 1 + 0 \cdot 2 + b \cdot t$. But $S$ is dependent, since $2 \cdot 1 - 1 \cdot 2 = 0$, so it is not a basis. The dimension is $2$ (a basis is $\{1, t\}$) and $|S| = 3$.
**Step:** The mistake in the statement is to treat "spanning" as "basis". Options 1 and 2 repeat that mistake, and option 4 is false since $\{1, t\}$ spans $\mathbb{R}_1[t]$.
**Step:** So the statement is false, option 3. It becomes true if $S$ is also independent, that is, if $S$ is a basis. Option 5 is wrong because $\dim \mathbb{R}_1[t] = 2$, and $\{1, t\}$ is a basis, for which the equality does hold.

---

:: id=abstract-basis-16 kp=abstract-basis d=1 section=abstract-bases-sec3
? Which set is the standard basis of $M_2(\mathbb{R})$, the vector space of $2 \times 2$ real matrices?

1. $\left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}$
2. $\left\{ \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} \right\}$
3. $\left\{ \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \right\}$
4. $\left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}$
5. $\left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}$

**Correct:** 1

**Solution:**
**Step:** The standard basis uses matrices with a single $1$ and zeros elsewhere, one for each of the four entry positions. Any matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ equals $a$ times the first matrix plus $b$ times the second, $c$ times the third and $d$ times the fourth. So the four matrices span, and they are independent.
**Step:** The four matrices are independent too: $a, b, c, d$ are exactly the four entries of the combination, so the combination is the zero matrix only when $a = b = c = d = 0$. That makes option 1 a basis.
**Step:** Options 2, 3, 4 and 5 have too few matrices: a basis of $M_2(\mathbb{R})$ has $4$ vectors, since the space has four entries to choose freely. Each smaller set misses some matrix (option 5 misses the bottom-left entry, for example), so it does not span.

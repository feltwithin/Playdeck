:: id=linear-independence-01 kp=linear-independence d=3 section=linear-independence-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #5 (also "Linear Algebra" #58).** Let $\mathbf{v}_1 = (1, 1, 0, 0)$, $\mathbf{v}_2 = (1, 0, 1, 0)$, $\mathbf{v}_3 = (0, 0, 1, 1)$ and $\mathbf{v}_4 = (0, 1, 0, 1)$. Which statement is correct?

1. The vectors are linearly independent, because the only solution of $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 + x_4\mathbf{v}_4 = \mathbf{0}$ is zero.
2. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$.
3. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 + \mathbf{v}_4 = \mathbf{0}$.
4. The vectors are linearly dependent, because $\mathbf{v}_1 = \mathbf{v}_3 + \mathbf{v}_4$.
5. The vectors are linearly dependent, because $\mathbf{v}_1 = \mathbf{v}_2 + \mathbf{v}_3$.

**Correct:** 2

**Solution:**
**Step:** The vectors are independent when $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 + x_4\mathbf{v}_4 = \mathbf{0}$ has only the zero solution, and dependent when a non-zero solution exists. Component by component the equation says $x_1 + x_2 = 0$, then $x_1 + x_4 = 0$, then $x_2 + x_3 = 0$, then $x_3 + x_4 = 0$.
**Step:** From the first equation $x_2 = -x_1$, from the second $x_4 = -x_1$, and from the third $x_3 = -x_2 = x_1$. The fourth equation then reads $x_1 - x_1 = 0$, which is always true, so $x_1$ is free.
**Step:** Take $x_1 = 1$: then $(x_1, x_2, x_3, x_4) = (1, -1, 1, -1)$ is a non-zero solution, which says $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$. Check: $(1, 1, 0, 0) - (1, 0, 1, 0) + (0, 0, 1, 1) - (0, 1, 0, 1) = (0, 0, 0, 0)$ ✓. That is option 2.
**Step:** Option 1 is false because a non-zero solution exists. Option 3 is false because the sum is $(2, 2, 2, 2) \ne \mathbf{0}$. Option 4 is false because $\mathbf{v}_3 + \mathbf{v}_4 = (0, 1, 1, 2) \ne \mathbf{v}_1$, and option 5 is false because $\mathbf{v}_2 + \mathbf{v}_3 = (1, 0, 2, 1) \ne \mathbf{v}_1$.

---

:: id=linear-independence-02 kp=linear-independence d=4 section=linear-independence-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #5 (also "Linear Algebra" #58).** The vectors $\mathbf{v}_1 = (1, 1, 0, 0)$, $\mathbf{v}_2 = (1, 0, 1, 0)$, $\mathbf{v}_3 = (0, 0, 1, 1)$ and $\mathbf{v}_4 = (0, 1, 0, 1)$ satisfy $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$. Do they span $\mathbb{R}^4$?

1. No. $\mathbf{v}_4$ is a combination of the other three, so the span is that of three vectors, and three vectors cannot span $\mathbb{R}^4$.
2. Yes. Any four vectors in $\mathbb{R}^4$ span $\mathbb{R}^4$.
3. Yes. No two of the vectors are parallel.
4. No. Each of the vectors has zero entries.
5. Yes. The relation $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$ shows that every vector can be reached.

**Correct:** 1

**Solution:**
**Step:** From the relation, $\mathbf{v}_4 = \mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3$. A vector that is a combination of the others adds nothing to the span, so $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\} = \operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$.
**Step:** To span $\mathbb{R}^4$, the matrix whose columns are the generators needs a pivot in each of its $4$ rows. Three generators give a matrix with only $3$ columns, hence at most $3$ pivots, so some row has no pivot and a vector with a non-zero entry there cannot be reached.
**Step:** So the vectors do not span $\mathbb{R}^4$, which is option 1. Concretely, a vector such as $(1, 0, 0, 0)$ cannot be reached, because the three remaining generators leave one row of the reduced matrix without a pivot.
**Step:** Now the wrong options. Option 2 is false, since four vectors can fail to span (as here). Option 3 is false because pairwise non-parallel vectors can still be dependent. Option 4 is irrelevant, because zero entries do not prevent spanning (the standard basis is full of them). Option 5 confuses a relation with reaching new vectors: a relation shows redundancy, not extra reach.

---

:: id=linear-independence-03 kp=linear-independence d=4 section=linear-independence-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #5 (also "Linear Algebra" #58).** Let $\mathbf{v}_1 = (1, 1, 0, 0)$, $\mathbf{v}_2 = (1, 0, 1, 0)$, $\mathbf{v}_3 = (0, 0, 1, 1)$ and $\mathbf{v}_4 = (0, 1, 0, 1)$, which satisfy $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$. Keep removing any vector that is a combination of the others, until no vector can be removed. How many vectors are left?

**Answer:** 3

**Solution:**
**Step:** A vector with a non-zero coefficient in a relation can be solved for, so it is a combination of the others and can be removed without changing the span. The relation $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = \mathbf{0}$ has all four coefficients non-zero, so any one of the four may go. Remove $\mathbf{v}_4 = \mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3$.
**Step:** Now test the remaining vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$. The equation $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ gives $x_1 + x_2 = 0$, then $x_1 = 0$, then $x_2 + x_3 = 0$, then $x_3 = 0$. The second equation gives $x_1 = 0$, the first then gives $x_2 = 0$, and $x_3 = 0$ follows. Only the zero solution exists.
**Step:** The three vectors are independent, so no further vector can be removed and the process stops at $3$ vectors.
**Step:** Whichever of the four vectors we remove first, we end with three independent ones, so the answer is $3$. (This count is the "size" of the span, which later lessons will call its dimension.)

---

:: id=linear-independence-04 kp=linear-independence d=2 section=linear-independence-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #7(a) (also "Linear Algebra" #52(a)).** Consider $\mathbf{v}_1 = (1, 3, 2)$, $\mathbf{v}_2 = (2, 1, 3)$ and $\mathbf{v}_3 = (3, 2, 1)$. Which statement is correct?

1. The vectors are linearly independent: row reduction leaves a pivot in every column, so only the zero combination gives $\mathbf{0}$.
2. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{v}_3$.
3. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
4. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{v}_3$.
5. The vectors are linearly dependent, because $2\mathbf{v}_1 = \mathbf{v}_2 + \mathbf{v}_3$.

**Correct:** 1

**Solution:**
**Step:** The vectors are independent exactly when $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ has only the zero solution, which we test by putting the vectors in as columns and counting pivots:
$$\begin{bmatrix} 1 & 2 & 3 \\ 3 & 1 & 2 \\ 2 & 3 & 1 \end{bmatrix}$$
**Step:** Clear the first column with $R_2 := R_2 - 3R_1$ and $R_3 := R_3 - 2R_1$. The rows become $[0\ \ -5\ \ -7]$ and $[0\ \ -1\ \ -5]$.
**Step:** Use $R_2 := R_2 - 5R_3$ to get $[0\ \ 0\ \ 18]$. Now there is a pivot in each of the three columns, so there are no free variables and only the zero solution exists. The vectors are independent (option 1).
**Step:** The other options each claim a relation, and each is false: $\mathbf{v}_1 + \mathbf{v}_2 = (3, 4, 5) \ne \mathbf{v}_3$, the sum $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = (6, 6, 6) \ne \mathbf{0}$, $\mathbf{v}_1 - \mathbf{v}_2 = (-1, 2, -1) \ne \mathbf{v}_3$, and $2\mathbf{v}_1 = (2, 6, 4) \ne (5, 3, 4)$.

---

:: id=linear-independence-05 kp=linear-independence d=2 section=linear-independence-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #7(b) (also "Linear Algebra" #52(b)).** Consider $\mathbf{v}_1 = (1, -3, 2)$, $\mathbf{v}_2 = (2, 1, -3)$ and $\mathbf{v}_3 = (-3, 2, 1)$. Which statement is correct?

1. The vectors are linearly independent, because no two of them are parallel.
2. The vectors are linearly independent, because the only solution of $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ is zero.
3. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
4. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{v}_3$.
5. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{v}_3$.

**Correct:** 3

**Solution:**
**Step:** A set is dependent as soon as one combination with a non-zero coefficient equals $\mathbf{0}$, so a good first move is to look for a simple relation, such as the sum. Add the three vectors component by component.
**Step:** The first components give $1 + 2 - 3 = 0$, the second give $-3 + 1 + 2 = 0$ and the third give $2 - 3 + 1 = 0$. So $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$, a relation whose coefficients are all $1$. The vectors are dependent, which is option 3.
**Step:** Option 1 is not a valid argument: three vectors can be dependent although no two are parallel, and these are exactly that case. Option 2 is false, because we just found a non-zero solution. Options 4 and 5 are false: $\mathbf{v}_1 + \mathbf{v}_2 = (3, -2, -1) = -\mathbf{v}_3$, not $\mathbf{v}_3$, and $\mathbf{v}_1 - \mathbf{v}_2 = (-1, -4, 5) \ne \mathbf{v}_3$.

---

:: id=linear-independence-06 kp=linear-independence d=3 section=linear-independence-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #7(d) (also "Linear Algebra" #52(d)).** The sheet claims that $\mathbf{v}_1 = (1, 1, 0)$, $\mathbf{v}_2 = (1, 0, 1)$ and $\mathbf{v}_3 = (0, 1, 1)$ span $\mathbb{R}^3$ and form a basis. Check the independence part of the claim. Which statement is correct?

1. The vectors are linearly independent: row reduction leaves a pivot in every column.
2. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{v}_3$.
3. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{v}_3$.
4. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
5. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.

**Correct:** 1

**Solution:**
**Step:** The vectors are independent when $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ has only the zero solution, and we test this by reducing the matrix whose columns are the vectors:
$$\begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}$$
**Step:** Use $R_2 := R_2 - R_1$ to get $[0\ \ -1\ \ 1]$. Then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 2]$, so the echelon form has a pivot in all three columns.
**Step:** There are no free variables, so only $x_1 = x_2 = x_3 = 0$ works: the vectors are independent (option 1). Every other option proposes a relation, and each fails: $\mathbf{v}_1 + \mathbf{v}_2 = (2, 1, 1)$, $\mathbf{v}_1 - \mathbf{v}_2 = (0, 1, -1)$, $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = (2, 2, 2)$ and $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = (0, 2, 0)$ are all different from what the option claims.
**Step:** Three independent vectors in $\mathbb{R}^3$ give a pivot in every row too, which is why they also span $\mathbb{R}^3$. The spanning half of the claim, and the idea of a basis, come in the later lessons.

---

:: id=linear-independence-07 kp=linear-independence d=3 section=linear-independence-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #9(a) (also "Linear Algebra" #54(a)).** Let $\mathbf{v}_1 = (0, 2, -1)$, $\mathbf{v}_2 = (2, 2, 0)$ and $\mathbf{v}_3 = (6, 16, -5)$. Which statement is correct?

1. The vectors are linearly independent, because no two of them are parallel.
2. The vectors are linearly dependent, because $-5\mathbf{v}_1 - 3\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
3. The vectors are linearly dependent, because $5\mathbf{v}_1 + 3\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
4. The vectors are linearly independent, because the equation $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ has only the zero solution.
5. The vectors are linearly dependent, because $\mathbf{v}_3 = \mathbf{v}_1 + 3\mathbf{v}_2$.

**Correct:** 2

**Solution:**
**Step:** To test independence we solve $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$, i.e. $2x_2 + 6x_3 = 0$, then $2x_1 + 2x_2 + 16x_3 = 0$, then $-x_1 - 5x_3 = 0$. The first equation gives $x_2 = -3x_3$ and the third gives $x_1 = -5x_3$.
**Step:** Substitute into the second equation: $2(-5x_3) + 2(-3x_3) + 16x_3 = -10x_3 - 6x_3 + 16x_3 = 0$. It holds for every $x_3$, so $x_3$ is a free variable and non-zero solutions exist.
**Step:** Take $x_3 = 1$, so $x_1 = -5$ and $x_2 = -3$: this is the relation $-5\mathbf{v}_1 - 3\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$. Check: $(0, -10, 5) + (-6, -6, 0) + (6, 16, -5) = (0, 0, 0)$ ✓. The vectors are dependent, which is option 2.
**Step:** Option 3 has the wrong signs: $5\mathbf{v}_1 + 3\mathbf{v}_2 + \mathbf{v}_3 = (12, 32, -10) \ne \mathbf{0}$. Option 5 fails because $\mathbf{v}_1 + 3\mathbf{v}_2 = (6, 8, -1) \ne \mathbf{v}_3$. Options 1 and 4 are false verdicts.

---

:: id=linear-independence-08 kp=linear-independence d=3 section=linear-independence-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #12(a) (also "Linear Algebra" #57).** The vectors $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are linearly independent. Let $\mathbf{v}_1 = \mathbf{w}_1 - \mathbf{w}_2$, $\mathbf{v}_2 = \mathbf{w}_2 - \mathbf{w}_3$ and $\mathbf{v}_3 = \mathbf{w}_3 - \mathbf{w}_1$. Which statement is correct?

1. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly independent, because each $\mathbf{v}_i$ involves different $\mathbf{w}$'s.
2. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly independent, because no $\mathbf{v}_i$ is a multiple of another.
3. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
4. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
5. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2$.

**Correct:** 3

**Solution:**
**Step:** We can expand the $\mathbf{v}$'s in terms of the $\mathbf{w}$'s and look for a relation. Try the simplest one, the sum: $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = (\mathbf{w}_1 - \mathbf{w}_2) + (\mathbf{w}_2 - \mathbf{w}_3) + (\mathbf{w}_3 - \mathbf{w}_1)$.
**Step:** Each $\mathbf{w}$ appears once with a plus sign and once with a minus sign, so everything cancels and the sum is $\mathbf{0}$. This is a non-trivial relation (all coefficients are $1$), so the $\mathbf{v}$'s are dependent, which is option 3.
**Step:** Options 1 and 2 give the wrong verdict. Note that independence of the $\mathbf{w}$'s does not carry over to the $\mathbf{v}$'s: the $\mathbf{v}$'s are built from only differences, which always cancel when added.
**Step:** Option 4 is false: $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = -2\mathbf{w}_2 + 2\mathbf{w}_3 \ne \mathbf{0}$. Option 5 is false: $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{w}_1 - \mathbf{w}_3 = -\mathbf{v}_3$, not $\mathbf{v}_3$.

---

:: id=linear-independence-09 kp=linear-independence d=4 section=linear-independence-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #12(b) (also "Linear Algebra" #57).** The vectors $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are linearly independent. Let $\mathbf{v}_1 = \mathbf{w}_1 + \mathbf{w}_2$, $\mathbf{v}_2 = \mathbf{w}_2 + \mathbf{w}_3$ and $\mathbf{v}_3 = \mathbf{w}_3 + \mathbf{w}_1$. Which statement is correct?

1. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
2. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
3. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly independent: $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ forces $x_1 + x_3 = x_1 + x_2 = x_2 + x_3 = 0$, whose only solution is zero.
4. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{v}_3$.
5. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{v}_3$.

**Correct:** 3

**Solution:**
**Step:** To test independence we start from $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ and expand: $x_1(\mathbf{w}_1 + \mathbf{w}_2) + x_2(\mathbf{w}_2 + \mathbf{w}_3) + x_3(\mathbf{w}_3 + \mathbf{w}_1) = \mathbf{0}$. Collecting the $\mathbf{w}$'s gives
$$(x_1 + x_3)\,\mathbf{w}_1 + (x_1 + x_2)\,\mathbf{w}_2 + (x_2 + x_3)\,\mathbf{w}_3 = \mathbf{0}.$$
**Step:** Because $\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3$ are independent, each bracket must be zero: $x_1 + x_3 = 0$, $x_1 + x_2 = 0$ and $x_2 + x_3 = 0$.
**Step:** From the first two, $x_3 = -x_1$ and $x_2 = -x_1$. The third equation becomes $-x_1 - x_1 = 0$, so $x_1 = 0$, and then $x_2 = x_3 = 0$. Only the zero solution exists, so the $\mathbf{v}$'s are independent (option 3).
**Step:** Compare with the previous kind of problem, where the signs made everything cancel. Here the sum is $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = 2\mathbf{w}_1 + 2\mathbf{w}_2 + 2\mathbf{w}_3 \ne \mathbf{0}$, and the other proposed relations fail the same way, e.g. $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{w}_1 + 2\mathbf{w}_2 + \mathbf{w}_3 \ne \mathbf{v}_3$.

---

:: id=linear-independence-10 kp=linear-independence d=2 section=linear-independence-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #50.** Let $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (1, 1, 0)$ and $\mathbf{v}_3 = (1, 1, 1)$. Which statement is correct?

1. The vectors are linearly independent: the matrix with these columns is upper triangular with three pivots.
2. The vectors are linearly dependent, because $\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2$.
3. The vectors are linearly dependent, because $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
4. The vectors are linearly dependent, because $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
5. The vectors are linearly dependent, because $\mathbf{v}_3 = 2\mathbf{v}_2 - \mathbf{v}_1$.

**Correct:** 1

**Solution:**
**Step:** The vectors are independent when only the zero combination gives $\mathbf{0}$. Put them in as columns: $\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$. This is already in row echelon form, so there is nothing to reduce.
**Step:** Each column contains a pivot (the three diagonal entries, all $1$). No free variable exists, so $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ forces $x_3 = 0$, then $x_2 = 0$, then $x_1 = 0$. The vectors are independent (option 1).
**Step:** The false relations: $\mathbf{v}_1 + \mathbf{v}_2 = (2, 1, 0) \ne \mathbf{v}_3$, the sum $\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = (3, 2, 1) \ne \mathbf{0}$, $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = (1, 0, 1) \ne \mathbf{0}$ and $2\mathbf{v}_2 - \mathbf{v}_1 = (1, 2, 0) \ne \mathbf{v}_3$.

---

:: id=linear-independence-11 kp=linear-independence d=3 section=linear-independence-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #50.** Let $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (1, 1, 0)$, $\mathbf{v}_3 = (1, 1, 1)$ and $\mathbf{v}_4 = (2, 3, 4)$. Adding $\mathbf{v}_4$ makes the set dependent. Write $\mathbf{v}_4 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$ and enter the three coefficients.

**Input:** $c_1 =$
**Answer:** -1
**Input:** $c_2 =$
**Answer:** -1
**Input:** $c_3 =$
**Answer:** 4

**Solution:**
**Step:** Four vectors in $\mathbb{R}^3$ are always dependent, because the equation has $3$ equations and $4$ unknowns. To find the explicit relation, write $\mathbf{v}_4 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$ component by component: $c_1 + c_2 + c_3 = 2$, then $c_2 + c_3 = 3$, then $c_3 = 4$.
**Step:** The system is triangular, so back-substitute. The third equation gives $c_3 = 4$. The second gives $c_2 = 3 - 4 = -1$. The first gives $c_1 = 2 - (-1) - 4 = -1$.
**Step:** Check: $-(1, 0, 0) - (1, 1, 0) + 4(1, 1, 1) = (-1 - 1 + 4,\ -1 + 4,\ 4) = (2, 3, 4)$ ✓.
**Step:** So $\mathbf{v}_4 = -\mathbf{v}_1 - \mathbf{v}_2 + 4\mathbf{v}_3$, i.e. $\mathbf{v}_1 + \mathbf{v}_2 - 4\mathbf{v}_3 + \mathbf{v}_4 = \mathbf{0}$ is the dependence relation.

---

:: id=linear-independence-12 kp=linear-independence d=2 section=linear-independence-sec2
? **From Algebra Practice Test WS19/20 Q1(c).** Let $\mathbf{u} = (1, 0, 0)$, $\mathbf{v} = (0, 1, 1)$ and $\mathbf{w} = (1, 1, 1)$. Which statement is correct?

1. The vectors are linearly dependent, because $\mathbf{w} = \mathbf{u} + \mathbf{v}$.
2. The vectors are linearly independent, because no two of them are parallel.
3. The vectors are linearly dependent, because $\mathbf{w} = \mathbf{u} - \mathbf{v}$.
4. The vectors are linearly independent, because the only solution of $x\mathbf{u} + y\mathbf{v} + z\mathbf{w} = \mathbf{0}$ is zero.
5. The vectors are linearly dependent, because $\mathbf{u} + \mathbf{v} + \mathbf{w} = \mathbf{0}$.

**Correct:** 1

**Solution:**
**Step:** A set is dependent when some non-zero combination gives $\mathbf{0}$, equivalently when one vector is a combination of the others. Look for a simple relation first, such as one vector being the sum of two others.
**Step:** Here $\mathbf{u} + \mathbf{v} = (1, 0, 0) + (0, 1, 1) = (1, 1, 1) = \mathbf{w}$. So $\mathbf{u} + \mathbf{v} - \mathbf{w} = \mathbf{0}$, a relation with non-zero coefficients $1, 1, -1$. The vectors are dependent (option 1).
**Step:** Option 3 is false, since $\mathbf{u} - \mathbf{v} = (1, -1, -1) \ne \mathbf{w}$, and option 5 is false, since $\mathbf{u} + \mathbf{v} + \mathbf{w} = (2, 2, 2) \ne \mathbf{0}$. Options 2 and 4 give the wrong verdict, and option 2 uses the faulty idea that pairwise non-parallel vectors are independent.

---

:: id=linear-independence-13 kp=linear-independence d=1 section=linear-independence-sec2
? **From Algebra Midterm WS23/24.** Let $\mathbf{u} = (1, 1, 1)$, $\mathbf{v} = (1, 0, 1)$ and $\mathbf{t} = (2, 0, 2)$. Which statement is correct?

1. The vectors are linearly dependent, because $\mathbf{t} = 2\mathbf{v}$.
2. The vectors are linearly independent, because the only combination giving $\mathbf{0}$ is the zero combination.
3. The vectors are linearly dependent, because $\mathbf{t} = \mathbf{u} + \mathbf{v}$.
4. The vectors are linearly independent, because $\mathbf{u}$ is not a multiple of $\mathbf{v}$.
5. The vectors are linearly dependent, because $\mathbf{u} = \mathbf{v} + \mathbf{t}$.

**Correct:** 1

**Solution:**
**Step:** If two vectors in a set are parallel, the whole set is dependent, because those two already give a non-trivial relation. So we first look for parallel pairs.
**Step:** The vector $\mathbf{t} = (2, 0, 2)$ is $2\mathbf{v} = 2(1, 0, 1)$. Then $2\mathbf{v} - \mathbf{t} = \mathbf{0}$ is a non-trivial combination (coefficients $2$ and $-1$, with $0$ for $\mathbf{u}$), so the set is dependent (option 1).
**Step:** Option 4 notes that $\mathbf{u}$ and $\mathbf{v}$ are not parallel, which is true, but independence needs *every* pair and every combination to behave, and $\mathbf{v}$ and $\mathbf{t}$ are parallel. Options 3 and 5 are false relations: $\mathbf{u} + \mathbf{v} = (2, 1, 2) \ne \mathbf{t}$ and $\mathbf{v} + \mathbf{t} = (3, 0, 3) \ne \mathbf{u}$.

---

:: id=linear-independence-14 kp=linear-independence d=1 section=linear-independence-sec1
? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, where $\mathbf{a}_1 = \begin{pmatrix} 3 \\ -6 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} -4 \\ k \end{pmatrix}$. Find $k$.

**Answer:** 8

**Solution:**
**Step:** A set of two vectors is linearly dependent exactly when the vectors are parallel, i.e. when one is a multiple of the other with the same multiplier in every entry. So we need $\mathbf{a}_2 = c\,\mathbf{a}_1$ for a single number $c$.
**Step:** The first entries give $-4 = 3c$, so $c = -\tfrac43$. The second entry of $\mathbf{a}_2$ must then be $k = c \cdot (-6) = -\tfrac43 \cdot (-6) = 8$.
**Step:** Check: $\tfrac43\mathbf{a}_1 + \mathbf{a}_2 = (4, -8) + (-4, 8) = (0, 0)$, a relation with non-zero coefficients. For any other $k$ the multipliers $-\tfrac43$ and $\tfrac{k}{-6}$ would differ and the vectors would not be parallel.

---

:: id=linear-independence-15 kp=linear-independence d=2 section=linear-independence-sec1
? The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly dependent, where $\mathbf{a}_1 = \begin{pmatrix} 2 \\ -6 \\ 4 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} -1 \\ 3 \\ k \end{pmatrix}$. Find $k$.

**Answer:** -2

**Solution:**
**Step:** Two vectors are dependent exactly when they are parallel, so $\mathbf{a}_2 = c\,\mathbf{a}_1$ with the same $c$ in all three entries. The entries of $\mathbf{a}_1$ are $2, -6, 4$.
**Step:** The first entry gives $-1 = 2c$, so $c = -\tfrac12$. We confirm with the second entry: $-\tfrac12 \cdot (-6) = 3$ ✓. If the second entry had not matched, no $k$ could make the vectors parallel.
**Step:** The third entry then gives $k = -\tfrac12 \cdot 4 = -2$. So $\mathbf{a}_2 = (-1, 3, -2) = -\tfrac12\mathbf{a}_1$, and the relation $\tfrac12\mathbf{a}_1 + \mathbf{a}_2 = \mathbf{0}$ has non-zero coefficients.

---

:: id=linear-independence-16 kp=linear-independence d=1 section=linear-independence-sec2
? Consider the vectors $\mathbf{a}_1 = \begin{pmatrix} 4 \\ 2 \\ -1 \end{pmatrix}$ and $\mathbf{a}_2 = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}$. Which statements are true?

I. $\mathbf{a}_1 - 2\mathbf{a}_2 = \mathbf{0}$.

II. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = \mathbf{0}$ only if $x_1 = x_2 = 0$.

III. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is linearly independent.

1. II and III only
2. I and III only
3. I only
4. II only
5. III only

**Correct:** 1

**Solution:**
**Step:** Statement I is a concrete relation, so we compute it: $\mathbf{a}_1 - 2\mathbf{a}_2 = (4 - 4,\ 2 - 2,\ -1 - 0) = (0, 0, -1) \ne \mathbf{0}$. Statement I is false.
**Step:** For II and III, recall that two vectors are independent exactly when they are not parallel. The first two entries of $\mathbf{a}_1$ are twice those of $\mathbf{a}_2$, but the third entries are $-1$ and $0$, and no multiplier turns $0$ into $-1$. So the vectors are not parallel.
**Step:** Hence they are independent (III true), and by the definition of independence the only combination equal to $\mathbf{0}$ is the zero one (II true). The answer is "II and III only", option 1.

---

:: id=linear-independence-17 kp=linear-independence d=2 section=linear-independence-sec2
? Consider the vectors $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 3 \\ 7 \end{pmatrix}$. Which statements are true?

I. $2\mathbf{a}_1 + 3\mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$.

II. $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ only if $x_1 = x_2 = x_3 = 0$.

III. The set $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is linearly independent.

1. I only
2. II and III only
3. II only
4. III only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** Statement I is a specific relation, so compute it: $2\mathbf{a}_1 = (2, 0, 4)$ and $3\mathbf{a}_2 = (0, 3, 3)$, so $2\mathbf{a}_1 + 3\mathbf{a}_2 = (2, 3, 7) = \mathbf{a}_3$. Therefore $2\mathbf{a}_1 + 3\mathbf{a}_2 - \mathbf{a}_3 = \mathbf{0}$, and statement I is true.
**Step:** This relation has non-zero coefficients, $2$, $3$ and $-1$, so the equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ has the non-zero solution $(2, 3, -1)$. Statement II says that the zero solution is the only one, so II is false.
**Step:** Independence means exactly what statement II says, so III is false as well. Only statement I is true, which is option 1.

---

:: id=linear-independence-18 kp=linear-independence d=2 section=linear-independence-sec3
? Consider the vectors $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 3 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 5 \\ 1 \end{pmatrix}$. Assume that $x_1, x_2, x_3$ are real numbers. Which statements are true?

I. The equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ has an infinite number of non-zero solutions.

II. The vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ are linearly dependent.

III. The vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ are linearly independent.

1. I and II only
2. I and III only
3. III only
4. I only
5. None of the statements are true

**Correct:** 1

**Solution:**
**Step:** The equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ has the vectors as the columns of its coefficient matrix. Reduce it and count pivots:
$$\begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 5 \\ -1 & 3 & 1 \end{bmatrix}$$
**Step:** Clear the first column with $R_2 := R_2 - 2R_1$ and $R_3 := R_3 + R_1$. The rows become $[0\ \ 1\ \ 1]$ and $[0\ \ 3\ \ 3]$. Then $R_3 := R_3 - 3R_2$ gives $[0\ \ 0\ \ 0]$.
**Step:** There are pivots in columns $1$ and $2$ but none in column $3$, so $x_3$ is a free variable. A free variable means infinitely many solutions, so statement I is true and the vectors are dependent (II true, III false).
**Step:** Indeed $x_3 = 1$ gives $x_2 = -1$ and $x_1 = -2$, i.e. $2\mathbf{a}_1 + \mathbf{a}_2 = \mathbf{a}_3$: $(2, 4, -2) + (0, 1, 3) = (2, 5, 1)$ ✓. The answer is "I and II only", option 1.

---

:: id=linear-independence-19 kp=linear-independence d=2 section=linear-independence-sec3
? Consider the vectors $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ 0 \\ 3 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 0 \\ 2 \\ 1 \end{pmatrix}$. Assume that $x_1, x_2, x_3$ are real numbers. Which statements are true?

I. The equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$ has only the solution $x_1 = x_2 = x_3 = 0$.

II. The vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ are linearly dependent.

III. The vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ are linearly independent.

1. II only
2. I and III only
3. III only
4. II and III only
5. None of the statements are true

**Correct:** 2

**Solution:**
**Step:** Put the vectors in as columns of the coefficient matrix, reduce it, and see whether every column gets a pivot:
$$\begin{bmatrix} 2 & 1 & 0 \\ 1 & 0 & 2 \\ 0 & 3 & 1 \end{bmatrix}$$
**Step:** Swap the first two rows so the pivot is $1$: $\begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 3 & 1 \end{bmatrix}$. Then $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -4]$.
**Step:** Clear below the second pivot with $R_3 := R_3 - 3R_2$: it becomes $[0\ \ 0\ \ 13]$. The echelon form has a pivot in every column, so there are no free variables.
**Step:** So only the zero solution exists: I is true, the vectors are independent (III true), and II is false. The answer is "I and III only", option 2. (As a check, $\det = -13 \neq 0$.)

:: id=axiom-proofs-01 kp=axiom-proofs d=2 section=axiom-proofs-sec3
? Fill in the axioms in the proof of $0\mathbf{x} = \mathbf{0}$ for every vector $\mathbf{x}$ (here $0$ on the left is the number zero).

$$\begin{aligned}
0\mathbf{x} &= (0 + 0)\mathbf{x} && [0 + 0 = 0 \text{ for numbers}] \\
0\mathbf{x} &= 0\mathbf{x} + 0\mathbf{x} && [\text{axiom A}n_1] \\
0\mathbf{x} + (-(0\mathbf{x})) &= (0\mathbf{x} + 0\mathbf{x}) + (-(0\mathbf{x})) && [\text{add } -(0\mathbf{x}) \text{ to both sides}] \\
0\mathbf{x} + (-(0\mathbf{x})) &= 0\mathbf{x} + (0\mathbf{x} + (-(0\mathbf{x}))) && [\text{axiom A2}] \\
\mathbf{0} &= 0\mathbf{x} + \mathbf{0} && [\text{axiom A4, on both sides}] \\
\mathbf{0} &= 0\mathbf{x} && [\text{axiom A}n_2]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 7
**Input:** $n_2 =$
**Answer:** 3

**Solution:**
**Step:** The proof uses only the axioms, so each line must be one of them. In line 2 the right side $(0 + 0)\mathbf{x}$ has become $0\mathbf{x} + 0\mathbf{x}$: a sum of scalars was split into a sum of vectors. That is the distributive law $(\alpha + \beta)\mathbf{x} = \alpha\mathbf{x} + \beta\mathbf{x}$, which is A7, so $n_1 = 7$.
**Step:** In the last line we go from $\mathbf{0} = 0\mathbf{x} + \mathbf{0}$ to $\mathbf{0} = 0\mathbf{x}$. The axiom that removes a $+\mathbf{0}$ is A3, $\mathbf{x} + \mathbf{0} = \mathbf{x}$, so $n_2 = 3$.
**Step:** Check the idea of the whole proof: adding $-(0\mathbf{x})$ to both sides of $0\mathbf{x} = 0\mathbf{x} + 0\mathbf{x}$ cancels one copy of $0\mathbf{x}$ and leaves $\mathbf{0} = 0\mathbf{x}$. Line 4 only regrouped the right side, so that A4 could pair $0\mathbf{x}$ with its negative.

---

:: id=axiom-proofs-02 kp=axiom-proofs d=1 section=axiom-proofs-sec3
? Suppose a vector $\mathbf{0}'$ satisfies $\mathbf{x} + \mathbf{0}' = \mathbf{x}$ for **every** vector $\mathbf{x}$. Fill in the axioms in the proof that $\mathbf{0}' = \mathbf{0}$.

$$\begin{aligned}
\mathbf{0}' &= \mathbf{0}' + \mathbf{0} && [\text{axiom A}n_1] \\
&= \mathbf{0} + \mathbf{0}' && [\text{axiom A}n_2] \\
&= \mathbf{0} && [\text{hypothesis, with } \mathbf{x} = \mathbf{0}]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 3
**Input:** $n_2 =$
**Answer:** 1

**Solution:**
**Step:** In line 1 we wrote $\mathbf{0}'$ as $\mathbf{0}' + \mathbf{0}$. Adding the zero vector to any vector leaves it unchanged, which is A3, applied to the vector $\mathbf{0}'$. So $n_1 = 3$.
**Step:** In line 2 the two vectors $\mathbf{0}'$ and $\mathbf{0}$ swapped places. Reordering a sum is A1, commutativity, so $n_2 = 1$.
**Step:** In the last line the hypothesis says $\mathbf{x} + \mathbf{0}' = \mathbf{x}$ for every $\mathbf{x}$, and $\mathbf{x} = \mathbf{0}$ gives $\mathbf{0} + \mathbf{0}' = \mathbf{0}$. The result is that a vector space has only one zero vector.

---

:: id=axiom-proofs-03 kp=axiom-proofs d=3 section=axiom-proofs-sec3
? Suppose $\mathbf{x} + \mathbf{y} = \mathbf{0}$. Fill in the axioms in the proof that $\mathbf{y} = -\mathbf{x}$.

$$\begin{aligned}
\mathbf{y} &= \mathbf{y} + \mathbf{0} && [\text{axiom A3}] \\
&= \mathbf{y} + (\mathbf{x} + (-\mathbf{x})) && [\text{axiom A4}] \\
&= (\mathbf{y} + \mathbf{x}) + (-\mathbf{x}) && [\text{axiom A}n_1] \\
&= (\mathbf{x} + \mathbf{y}) + (-\mathbf{x}) && [\text{axiom A}n_2] \\
&= \mathbf{0} + (-\mathbf{x}) && [\text{given}] \\
&= (-\mathbf{x}) + \mathbf{0} && [\text{axiom A1}] \\
&= -\mathbf{x} && [\text{axiom A3}]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 2
**Input:** $n_2 =$
**Answer:** 1

**Solution:**
**Step:** The aim is to show that the vector which adds to $\mathbf{x}$ to give $\mathbf{0}$ can only be $-\mathbf{x}$. The proof starts from $\mathbf{y}$ and rewrites it in steps, always keeping the value the same.
**Step:** Line 3 changed $\mathbf{y} + (\mathbf{x} + (-\mathbf{x}))$ into $(\mathbf{y} + \mathbf{x}) + (-\mathbf{x})$. The order of the three vectors is the same and only the brackets moved, which is A2, associativity, so $n_1 = 2$.
**Step:** Line 4 changed $\mathbf{y} + \mathbf{x}$ into $\mathbf{x} + \mathbf{y}$, which swaps the order of two vectors. That is A1, commutativity, so $n_2 = 1$.
**Step:** After that, the given $\mathbf{x} + \mathbf{y} = \mathbf{0}$ turns the left bracket into $\mathbf{0}$, and A1 and A3 finish the proof. The result shows that **negatives are unique**: each vector has exactly one negative.

---

:: id=axiom-proofs-04 kp=axiom-proofs d=3 section=axiom-proofs-sec3
? Fill in the axioms in the proof that $\mathbf{u} + \mathbf{v} = \mathbf{w} + \mathbf{v}$ implies $\mathbf{u} = \mathbf{w}$.

$$\begin{aligned}
\mathbf{u} + \mathbf{v} &= \mathbf{w} + \mathbf{v} && [\text{given}] \\
(\mathbf{u} + \mathbf{v}) + (-\mathbf{v}) &= (\mathbf{w} + \mathbf{v}) + (-\mathbf{v}) && [\text{add } -\mathbf{v} \text{ to both sides}] \\
\mathbf{u} + (\mathbf{v} + (-\mathbf{v})) &= \mathbf{w} + (\mathbf{v} + (-\mathbf{v})) && [\text{axiom A}n_1] \\
\mathbf{u} + \mathbf{0} &= \mathbf{w} + \mathbf{0} && [\text{axiom A}n_2] \\
\mathbf{u} &= \mathbf{w} && [\text{axiom A}n_3]
\end{aligned}$$

Enter the numbers $n_1$, $n_2$ and $n_3$, in this order.

**Input:** $n_1 =$
**Answer:** 2
**Input:** $n_2 =$
**Answer:** 4
**Input:** $n_3 =$
**Answer:** 3

**Solution:**
**Step:** To cancel $\mathbf{v}$ from both sides, we add its negative and try to bring $\mathbf{v}$ and $-\mathbf{v}$ together. The second line did the adding.
**Step:** Line 3 moved the brackets, from $(\mathbf{u} + \mathbf{v}) + (-\mathbf{v})$ to $\mathbf{u} + (\mathbf{v} + (-\mathbf{v}))$, with the order unchanged. That is A2, so $n_1 = 2$.
**Step:** Line 4 replaced $\mathbf{v} + (-\mathbf{v})$ by $\mathbf{0}$, which is exactly what A4 says, so $n_2 = 4$. Line 5 replaced $\mathbf{u} + \mathbf{0}$ by $\mathbf{u}$ and $\mathbf{w} + \mathbf{0}$ by $\mathbf{w}$, which is A3, so $n_3 = 3$.
**Step:** This is the **cancellation law** $\mathbf{u} + \mathbf{v} = \mathbf{w} + \mathbf{v} \Rightarrow \mathbf{u} = \mathbf{w}$. It looks obvious in $\mathbb{R}^n$, but in a general vector space it has to be proved from the axioms, as above.

---

:: id=axiom-proofs-05 kp=axiom-proofs d=3 section=axiom-proofs-sec3
? You may use the fact that $0\mathbf{x} = \mathbf{0}$ for every $\mathbf{x}$. Fill in the axioms in the proof that $(-1)\mathbf{x}$ is the negative of $\mathbf{x}$.

$$\begin{aligned}
\mathbf{x} + (-1)\mathbf{x} &= 1\mathbf{x} + (-1)\mathbf{x} && [\text{axiom A}n_1] \\
&= (1 + (-1))\mathbf{x} && [\text{axiom A}n_2] \\
&= 0\mathbf{x} && [1 + (-1) = 0 \text{ for numbers}] \\
&= \mathbf{0} && [0\mathbf{x} = \mathbf{0}]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 5
**Input:** $n_2 =$
**Answer:** 7

**Solution:**
**Step:** We want to show $\mathbf{x} + (-1)\mathbf{x} = \mathbf{0}$, because then $(-1)\mathbf{x}$ is a vector that adds to $\mathbf{x}$ to give $\mathbf{0}$, which means it is $-\mathbf{x}$ (negatives are unique). The first move must make the scalars visible on both terms.
**Step:** In line 1 the first term $\mathbf{x}$ became $1\mathbf{x}$. Multiplying by the number $1$ changes nothing, which is A5, so $n_1 = 5$.
**Step:** In line 2 the two terms $1\mathbf{x}$ and $(-1)\mathbf{x}$ were combined into one multiple. That is the distributive law over the scalars, $\alpha\mathbf{x} + \beta\mathbf{x} = (\alpha + \beta)\mathbf{x}$, which is A7, so $n_2 = 7$.
**Step:** Then $1 + (-1) = 0$ is arithmetic with numbers, and $0\mathbf{x} = \mathbf{0}$ is the earlier fact. So $\mathbf{x} + (-1)\mathbf{x} = \mathbf{0}$.

---

:: id=axiom-proofs-06 kp=axiom-proofs d=3 section=axiom-proofs-sec3
? You may use the fact that $\alpha\mathbf{0} = \mathbf{0}$ for every number $\alpha$. Fill in the axioms in the proof that $\alpha(-\mathbf{x})$ is the negative of $\alpha\mathbf{x}$.

$$\begin{aligned}
\alpha\mathbf{x} + \alpha(-\mathbf{x}) &= \alpha(\mathbf{x} + (-\mathbf{x})) && [\text{axiom A}n_1] \\
&= \alpha\mathbf{0} && [\text{axiom A}n_2] \\
&= \mathbf{0} && [\alpha\mathbf{0} = \mathbf{0}]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 8
**Input:** $n_2 =$
**Answer:** 4

**Solution:**
**Step:** To show that $\alpha(-\mathbf{x})$ is the negative of $\alpha\mathbf{x}$, we show that the two add up to $\mathbf{0}$. The first line has a sum of two multiples with the same scalar $\alpha$, and we want to write it as one multiple.
**Step:** The step $\alpha\mathbf{x} + \alpha(-\mathbf{x}) = \alpha(\mathbf{x} + (-\mathbf{x}))$ factors out $\alpha$ from a sum of vectors. That is the distributive law A8, so $n_1 = 8$.
**Step:** Inside the bracket $\mathbf{x} + (-\mathbf{x})$ became $\mathbf{0}$, which is the definition of the negative, A4, so $n_2 = 4$.
**Step:** The earlier fact $\alpha\mathbf{0} = \mathbf{0}$ finishes the proof: $\alpha\mathbf{x} + \alpha(-\mathbf{x}) = \mathbf{0}$, so $\alpha(-\mathbf{x})$ is a vector that adds to $\alpha\mathbf{x}$ to give $\mathbf{0}$, which is the negative of $\alpha\mathbf{x}$.

---

:: id=axiom-proofs-07 kp=axiom-proofs d=2 section=axiom-proofs-sec3
? Fill in the axioms in the proof that $\mathbf{x}$ is the negative of $-\mathbf{x}$, that is, $(-\mathbf{x}) + \mathbf{x} = \mathbf{0}$.

$$\begin{aligned}
(-\mathbf{x}) + \mathbf{x} &= \mathbf{x} + (-\mathbf{x}) && [\text{axiom A}n_1] \\
&= \mathbf{0} && [\text{axiom A}n_2]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 1
**Input:** $n_2 =$
**Answer:** 4

**Solution:**
**Step:** The definition of the negative in A4 is stated in one order, $\mathbf{x} + (-\mathbf{x}) = \mathbf{0}$. Our sum has the vectors in the opposite order, $(-\mathbf{x}) + \mathbf{x}$, so the first thing to do is to swap them.
**Step:** Swapping two vectors in a sum is A1, commutativity, so $n_1 = 1$. Then $\mathbf{x} + (-\mathbf{x}) = \mathbf{0}$ is A4 itself, so $n_2 = 4$.
**Step:** So $-\mathbf{x}$ has $\mathbf{x}$ as its negative. By the uniqueness of negatives, $-(-\mathbf{x}) = \mathbf{x}$.

---

:: id=axiom-proofs-08 kp=axiom-proofs d=4 section=axiom-proofs-sec3
? You may use the fact that $\alpha\mathbf{0} = \mathbf{0}$ for every number $\alpha$. Suppose $\alpha \ne 0$ and $\alpha\mathbf{x} = \mathbf{0}$. Fill in the axioms in the proof that $\mathbf{x} = \mathbf{0}$.

$$\begin{aligned}
\mathbf{x} &= 1\mathbf{x} && [\text{axiom A}n_1] \\
&= \left(\tfrac{1}{\alpha}\cdot\alpha\right)\mathbf{x} && [\tfrac{1}{\alpha}\cdot\alpha = 1 \text{ for numbers}] \\
&= \tfrac{1}{\alpha}(\alpha\mathbf{x}) && [\text{axiom A}n_2] \\
&= \tfrac{1}{\alpha}\mathbf{0} && [\text{given}] \\
&= \mathbf{0} && [\alpha\mathbf{0} = \mathbf{0}]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 5
**Input:** $n_2 =$
**Answer:** 6

**Solution:**
**Step:** The idea is to multiply $\alpha\mathbf{x} = \mathbf{0}$ by $\tfrac1\alpha$, which is allowed because $\alpha \ne 0$. The proof does it by rewriting $\mathbf{x}$ so that the product $\alpha\mathbf{x}$ appears.
**Step:** The first line wrote $\mathbf{x}$ as $1\mathbf{x}$. This uses the fact that multiplying by $1$ changes nothing, which is A5, so $n_1 = 5$. The second line replaced $1$ by $\tfrac1\alpha\cdot\alpha$, which is arithmetic with numbers and needs $\alpha \ne 0$.
**Step:** The third line changed $\left(\tfrac1\alpha\cdot\alpha\right)\mathbf{x}$ into $\tfrac1\alpha(\alpha\mathbf{x})$. Here two scalars multiply one vector, and the grouping of the scalars moved. That is A6, $\alpha(\beta\mathbf{x}) = (\alpha\beta)\mathbf{x}$, so $n_2 = 6$.
**Step:** Then we substituted $\alpha\mathbf{x} = \mathbf{0}$ and used $\tfrac1\alpha\mathbf{0} = \mathbf{0}$. If $\alpha$ were $0$, the second line would break, and the statement is false: $0\mathbf{x} = \mathbf{0}$ for every $\mathbf{x}$.

---

:: id=axiom-proofs-09 kp=axiom-proofs d=2 section=axiom-proofs-sec3
? Fill in the axioms in the proof that $2\mathbf{x} = \mathbf{x} + \mathbf{x}$.

$$\begin{aligned}
2\mathbf{x} &= (1 + 1)\mathbf{x} && [2 = 1 + 1 \text{ for numbers}] \\
&= 1\mathbf{x} + 1\mathbf{x} && [\text{axiom A}n_1] \\
&= \mathbf{x} + \mathbf{x} && [\text{axiom A}n_2]
\end{aligned}$$

Enter the number $n_1$ and then $n_2$.

**Input:** $n_1 =$
**Answer:** 7
**Input:** $n_2 =$
**Answer:** 5

**Solution:**
**Step:** The proof turns a multiple of $\mathbf{x}$ by the number $2$ into a sum of two vectors. The first step wrote $2$ as $1 + 1$, which is a fact about numbers, not an axiom.
**Step:** The step from $(1 + 1)\mathbf{x}$ to $1\mathbf{x} + 1\mathbf{x}$ splits a sum of scalars into a sum of vectors. That is the distributive law A7, so $n_1 = 7$.
**Step:** The last step replaced each $1\mathbf{x}$ by $\mathbf{x}$, which is A5, so $n_2 = 5$.

---

:: id=axiom-proofs-10 kp=axiom-proofs d=5 section=axiom-proofs-sec3
? You may use the fact that $\alpha\mathbf{0} = \mathbf{0}$ for every number $\alpha$. Suppose $\mathbf{x} + \mathbf{x} = \mathbf{0}$. Fill in the axioms in the proof that $\mathbf{x} = \mathbf{0}$.

$$\begin{aligned}
\mathbf{x} + \mathbf{x} &= 1\mathbf{x} + 1\mathbf{x} && [\text{axiom A}n_1] \\
&= (1 + 1)\mathbf{x} && [\text{axiom A}n_2] \\
&= 2\mathbf{x} && [1 + 1 = 2 \text{ for numbers}]
\end{aligned}$$

Since $\mathbf{x} + \mathbf{x} = \mathbf{0}$, this gives $2\mathbf{x} = \mathbf{0}$. Then

$$\begin{aligned}
\mathbf{x} &= 1\mathbf{x} && [\text{axiom A5}] \\
&= \left(\tfrac12\cdot 2\right)\mathbf{x} && [\tfrac12\cdot 2 = 1 \text{ for numbers}] \\
&= \tfrac12(2\mathbf{x}) && [\text{axiom A}n_3] \\
&= \tfrac12\mathbf{0} && [2\mathbf{x} = \mathbf{0}] \\
&= \mathbf{0} && [\alpha\mathbf{0} = \mathbf{0}]
\end{aligned}$$

Enter the numbers $n_1$, $n_2$ and $n_3$, in this order.

**Input:** $n_1 =$
**Answer:** 5
**Input:** $n_2 =$
**Answer:** 7
**Input:** $n_3 =$
**Answer:** 6

**Solution:**
**Step:** The proof has two parts. Part one turns $\mathbf{x} + \mathbf{x}$ into the multiple $2\mathbf{x}$. Part two multiplies $2\mathbf{x} = \mathbf{0}$ by $\tfrac12$ to get $\mathbf{x} = \mathbf{0}$.
**Step:** In part one, the first line rewrote each $\mathbf{x}$ as $1\mathbf{x}$ (multiplying by $1$ does nothing, A5), so $n_1 = 5$. The second line combined $1\mathbf{x} + 1\mathbf{x}$ into one multiple, which is the distributive law A7, so $n_2 = 7$.
**Step:** In part two, the step from $\left(\tfrac12\cdot 2\right)\mathbf{x}$ to $\tfrac12(2\mathbf{x})$ regroups two scalars that multiply one vector. That is A6, so $n_3 = 6$.
**Step:** Then $2\mathbf{x}$ was replaced by $\mathbf{0}$ (the conclusion of part one) and $\tfrac12\mathbf{0}$ by $\mathbf{0}$ (the known fact). So $\mathbf{x} = \mathbf{0}$.
**Step:** Check with an example: in $\mathbb{R}^2$, $\mathbf{x} + \mathbf{x} = \mathbf{0}$ forces $2x_1 = 0$ and $2x_2 = 0$, so $\mathbf{x} = \mathbf{0}$. The proof shows that this is true in every vector space over the real numbers, whatever the vectors are.

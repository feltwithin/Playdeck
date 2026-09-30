## Welcome

This is the **exam solution set** for two versions of the sequences exam: **61CSE10201** and **61CSE10202**. Both versions ask the same three kinds of question, so working through them side by side shows you the pattern:

- **Question 1 (5 points):** decide whether an explicit sequence is **bounded** and **monotone**, then find its limit.
- **Question 2 (4 points):** prove a limit with the **Squeeze Theorem**.
- **Question 3 (1 point):** use **induction** and the **five-step recipe** on a recursively defined sequence.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once, and **Hide** folds it away again.

---

## Exam 61CSE10201

Three questions: a rational sequence, a Squeeze Theorem proof with $(-1)^n,$ and the recursion $a_{n+1} = \sqrt{2a_n + 3}.$

---

## 61CSE10201 — Question 1(a)

? Consider the sequence

$$
a_n = \frac{3n + 1}{n + 2}, \qquad n \ge 1.
$$

Determine whether the sequence is bounded and monotone. Justify your answer.

**Step:** **Simplify first.** Split off the whole part of the fraction, so that $n$ appears only once:

$$
a_n = \frac{3(n + 2) - 5}{n + 2} = 3 - \frac{5}{n + 2}.
$$

**Step:** **Monotone?** Replace $n$ with $n + 1$ to get $a_{n+1} = 3 - \dfrac{5}{n + 3},$ then look at the difference:

$$
a_{n+1} - a_n = \left(3 - \frac{5}{n + 3}\right) - \left(3 - \frac{5}{n + 2}\right) = \frac{5}{n + 2} - \frac{5}{n + 3} = \frac{5(n + 3) - 5(n + 2)}{(n + 2)(n + 3)} = \frac{5}{(n + 2)(n + 3)}.
$$

**Step:** The numerator is $5$ and both factors in the denominator are positive, so $a_{n+1} - a_n > 0,$ that is, $a_{n+1} > a_n$ for all $n \ge 1.$ So $\{a_n\}$ is **strictly increasing**, hence monotone.

(Quick intuition: as $n$ grows, the denominator $n + 2$ grows, so we subtract a **smaller** piece $\frac{5}{n + 2}$ from $3.$)

**Step:** **Bounded?** From the simplified form, $\frac{5}{n + 2} > 0,$ so every term satisfies $a_n < 3.$

**Step:** An increasing sequence is bounded below by its first term: $a_n \ge a_1 = \frac{3 + 1}{1 + 2} = \frac 4 3.$ Together,

$$
\frac 4 3 \le a_n < 3.
$$

**Answer:** $\{a_n\}$ is **strictly increasing** (so monotone) and **bounded**, with $\frac 4 3 \le a_n < 3$ for all $n \ge 1.$

---

## 61CSE10201 — Question 1(b)

? For $a_n = \dfrac{3n + 1}{n + 2},$ is $(a_n)$ convergent? If it is, find $\displaystyle\lim_{n\to\infty} a_n.$

**Step:** From part (a), $\{a_n\}$ is monotone and bounded. By the **Monotone Sequence Theorem**, it is **convergent**.

**Step:** To find the limit, divide the top and bottom by $n$:

$$
\lim_{n\to\infty} \frac{3n + 1}{n + 2} = \lim_{n\to\infty} \frac{3 + \frac 1 n}{1 + \frac 2 n} = \frac{3 + 0}{1 + 0} = 3.
$$

This matches part (a): the terms climb from $\frac 4 3$ toward the ceiling $3$ without reaching it.

**Answer:** Convergent, with $\displaystyle\lim_{n\to\infty} a_n = 3.$

---

## 61CSE10201 — Question 2

? Use the Squeeze Theorem to prove that

$$
\lim_{n\to\infty} \frac{2n + (-1)^n}{3n + 1} = \frac 2 3.
$$

**Step:** The wiggle comes from $(-1)^n,$ which is always $-1$ or $1$:

$$
-1 \le (-1)^n \le 1.
$$

**Step:** Add $2n$ to every part, then divide by $3n + 1,$ which is positive, so the inequalities keep their direction:

$$
\frac{2n - 1}{3n + 1} \le \frac{2n + (-1)^n}{3n + 1} \le \frac{2n + 1}{3n + 1}.
$$

**Step:** Find the limits of the two outer sequences by dividing top and bottom by $n$:

$$
\lim_{n\to\infty} \frac{2n - 1}{3n + 1} = \lim_{n\to\infty} \frac{2 - \frac 1 n}{3 + \frac 1 n} = \frac 2 3,
\qquad
\lim_{n\to\infty} \frac{2n + 1}{3n + 1} = \lim_{n\to\infty} \frac{2 + \frac 1 n}{3 + \frac 1 n} = \frac 2 3.
$$

**Step:** Both outer sequences tend to $\frac 2 3,$ and the middle one is trapped between them. By the **Squeeze Theorem**,

$$
\lim_{n\to\infty} \frac{2n + (-1)^n}{3n + 1} = \frac 2 3. \qquad \blacksquare
$$

---

## 61CSE10201 — Question 3(a)

? Let the sequence $(a_n)$ be defined recursively by

$$
a_1 = 1, \qquad a_{n+1} = \sqrt{2a_n + 3}, \quad n \ge 1.
$$

Use mathematical induction to prove that $(a_n)$ is bounded above by $3$ ($a_n < 3$ for all $n \ge 1$) and that $(a_n)$ is strictly increasing.

**Step:** **Step 1: Form a guess.**

$$
\begin{aligned}
a_1 &= 1, \\
a_2 &= \sqrt{2(1) + 3} = \sqrt 5 \approx 2.236, \\
a_3 &= \sqrt{2\sqrt 5 + 3} \approx 2.733, \\
a_4 &\approx 2.910, \\
a_5 &\approx 2.970.
\end{aligned}
$$

The terms are **increasing** and appear to be **approaching $3$** from below. Both claims look right.

**Step:** **Step 2: Prove monotonicity** ($a_{n+1} > a_n$ for all $n \ge 1$).

- _Base case:_ $a_2 = \sqrt 5 > \sqrt 1 = 1 = a_1.$ ✓
- _Hypothesis:_ assume $a_{k+1} > a_k$ for some arbitrary $k \ge 1.$
- _Step:_ rebuild the rule $\sqrt{2(\cdot) + 3}$ one operation at a time:

$$
a_{k+1} > a_k
\;\Longrightarrow\;
2a_{k+1} > 2a_k
\;\Longrightarrow\;
2a_{k+1} + 3 > 2a_k + 3
\;\Longrightarrow\;
\sqrt{2a_{k+1} + 3} > \sqrt{2a_k + 3},
$$

that is, $a_{k+2} > a_{k+1}.$ ✓

Multiplying by the positive number $2$ and adding $3$ keep the direction, and so does taking square roots, because $\sqrt x$ is increasing. (Every term is positive: $a_1 = 1,$ and each later term is a square root of a positive number. So both expressions under the roots are positive.)

By induction, $(a_n)$ is **strictly increasing**.

**Step:** **Step 3: Prove boundedness** ($a_n < 3$ for all $n \ge 1$).

- _Base case:_ $a_1 = 1 < 3.$ ✓
- _Hypothesis:_ assume $a_k < 3$ for some arbitrary $k \ge 1.$
- _Step:_ rebuild the rule again:

$$
a_k < 3
\;\Longrightarrow\;
2a_k < 6
\;\Longrightarrow\;
2a_k + 3 < 9
\;\Longrightarrow\;
\sqrt{2a_k + 3} < \sqrt 9 = 3,
$$

that is, $a_{k+1} < 3.$ ✓

By induction, $a_n < 3$ for all $n \ge 1,$ so $(a_n)$ is **bounded above by $3$**.

**Step:** Since the sequence is increasing, no term is smaller than the first, so $a_n \ge a_1 = 1.$ Together:

$$
1 \le a_n < 3.
$$

**Answer:** By induction, $(a_n)$ is strictly increasing and $a_n < 3$ for all $n \ge 1.$

---

## 61CSE10201 — Question 3(b)

? For $a_1 = 1,$ $a_{n+1} = \sqrt{2a_n + 3},$ show that $(a_n)$ is convergent and find $\displaystyle\lim_{n\to\infty} a_n.$

**Step:** **Step 4: Apply the MST.** From part (a), $(a_n)$ is strictly increasing (monotone) and satisfies $1 \le a_n < 3$ (bounded). By the **Monotone Sequence Theorem**, it converges to some limit $L.$

**Step:** **Step 5: Solve for $L$.** Since $a_n \to L,$ also $a_{n+1} \to L.$ Take limits of both sides of $a_{n+1} = \sqrt{2a_n + 3}$ (the square root is continuous, so the limit passes inside):

$$
L = \sqrt{2L + 3}
\;\Longrightarrow\;
L^2 = 2L + 3
\;\Longrightarrow\;
L^2 - 2L - 3 = 0
\;\Longrightarrow\;
(L - 3)(L + 1) = 0.
$$

**Step:** So $L = 3$ or $L = -1.$ Every term satisfies $a_n \ge 1,$ so the limit satisfies $L \ge 1,$ and we reject the extraneous root $L = -1.$ This matches the guess from Step 1: $2.236, 2.733, 2.910, 2.970, \ldots$ heading to $3.$

**Answer:** $(a_n)$ is convergent, with $\displaystyle\lim_{n\to\infty} a_n = 3.$

---

## Exam 61CSE10202

Same three question types with new numbers: a rational sequence, a Squeeze Theorem proof with $\cos n,$ and the recursion $a_{n+1} = \sqrt{3a_n + 4}.$

---

## 61CSE10202 — Question 1(a)

? Consider the sequence

$$
a_n = \frac{4n + 3}{2n + 5}, \qquad n \ge 1.
$$

Determine whether the sequence is bounded and monotone. Justify your answer.

**Step:** **Simplify first.** Split off the whole part of the fraction, so that $n$ appears only once:

$$
a_n = \frac{2(2n + 5) - 7}{2n + 5} = 2 - \frac{7}{2n + 5}.
$$

**Step:** **Monotone?** Replace $n$ with $n + 1$: since $2(n + 1) + 5 = 2n + 7,$ we get $a_{n+1} = 2 - \dfrac{7}{2n + 7}.$ Now look at the difference:

$$
a_{n+1} - a_n = \left(2 - \frac{7}{2n + 7}\right) - \left(2 - \frac{7}{2n + 5}\right) = \frac{7}{2n + 5} - \frac{7}{2n + 7} = \frac{7(2n + 7) - 7(2n + 5)}{(2n + 5)(2n + 7)} = \frac{14}{(2n + 5)(2n + 7)}.
$$

**Step:** The numerator is $14$ and both factors in the denominator are positive, so $a_{n+1} - a_n > 0,$ that is, $a_{n+1} > a_n$ for all $n \ge 1.$ So $\{a_n\}$ is **strictly increasing**, hence monotone.

(Quick intuition: as $n$ grows, the denominator $2n + 5$ grows, so we subtract a **smaller** piece $\frac{7}{2n + 5}$ from $2.$)

**Step:** **Bounded?** From the simplified form, $\frac{7}{2n + 5} > 0,$ so every term satisfies $a_n < 2.$

**Step:** An increasing sequence is bounded below by its first term: $a_n \ge a_1 = \frac{4 + 3}{2 + 5} = 1.$ Together,

$$
1 \le a_n < 2.
$$

**Answer:** $\{a_n\}$ is **strictly increasing** (so monotone) and **bounded**, with $1 \le a_n < 2$ for all $n \ge 1.$

---

## 61CSE10202 — Question 1(b)

? For $a_n = \dfrac{4n + 3}{2n + 5},$ is $(a_n)$ convergent? If it is, find $\displaystyle\lim_{n\to\infty} a_n.$

**Step:** From part (a), $\{a_n\}$ is monotone and bounded. By the **Monotone Sequence Theorem**, it is **convergent**.

**Step:** To find the limit, divide the top and bottom by $n$:

$$
\lim_{n\to\infty} \frac{4n + 3}{2n + 5} = \lim_{n\to\infty} \frac{4 + \frac 3 n}{2 + \frac 5 n} = \frac{4 + 0}{2 + 0} = 2.
$$

This matches part (a): the terms climb from $1$ toward the ceiling $2$ without reaching it.

**Answer:** Convergent, with $\displaystyle\lim_{n\to\infty} a_n = 2.$

---

## 61CSE10202 — Question 2

? Use the Squeeze Theorem to prove that

$$
\lim_{n\to\infty} \frac{3n + \cos n}{5n + 2} = \frac 3 5.
$$

**Step:** The wiggle comes from $\cos n,$ which always stays between $-1$ and $1$:

$$
-1 \le \cos n \le 1.
$$

**Step:** Add $3n$ to every part, then divide by $5n + 2,$ which is positive, so the inequalities keep their direction:

$$
\frac{3n - 1}{5n + 2} \le \frac{3n + \cos n}{5n + 2} \le \frac{3n + 1}{5n + 2}.
$$

**Step:** Find the limits of the two outer sequences by dividing top and bottom by $n$:

$$
\lim_{n\to\infty} \frac{3n - 1}{5n + 2} = \lim_{n\to\infty} \frac{3 - \frac 1 n}{5 + \frac 2 n} = \frac 3 5,
\qquad
\lim_{n\to\infty} \frac{3n + 1}{5n + 2} = \lim_{n\to\infty} \frac{3 + \frac 1 n}{5 + \frac 2 n} = \frac 3 5.
$$

**Step:** Both outer sequences tend to $\frac 3 5,$ and the middle one is trapped between them. By the **Squeeze Theorem**,

$$
\lim_{n\to\infty} \frac{3n + \cos n}{5n + 2} = \frac 3 5. \qquad \blacksquare
$$

---

## 61CSE10202 — Question 3(a)

? Let the sequence $(a_n)$ be defined recursively by

$$
a_1 = 2, \qquad a_{n+1} = \sqrt{3a_n + 4}, \quad n \ge 1.
$$

Use mathematical induction to prove that $(a_n)$ is bounded above by $4$ ($a_n < 4$ for all $n \ge 1$) and that $(a_n)$ is strictly increasing.

**Step:** **Step 1: Form a guess.**

$$
\begin{aligned}
a_1 &= 2, \\
a_2 &= \sqrt{3(2) + 4} = \sqrt{10} \approx 3.162, \\
a_3 &= \sqrt{3\sqrt{10} + 4} \approx 3.672, \\
a_4 &\approx 3.875, \\
a_5 &\approx 3.953.
\end{aligned}
$$

The terms are **increasing** and appear to be **approaching $4$** from below. Both claims look right.

**Step:** **Step 2: Prove monotonicity** ($a_{n+1} > a_n$ for all $n \ge 1$).

- _Base case:_ $a_2 = \sqrt{10} > \sqrt 4 = 2 = a_1.$ ✓
- _Hypothesis:_ assume $a_{k+1} > a_k$ for some arbitrary $k \ge 1.$
- _Step:_ rebuild the rule $\sqrt{3(\cdot) + 4}$ one operation at a time:

$$
a_{k+1} > a_k
\;\Longrightarrow\;
3a_{k+1} > 3a_k
\;\Longrightarrow\;
3a_{k+1} + 4 > 3a_k + 4
\;\Longrightarrow\;
\sqrt{3a_{k+1} + 4} > \sqrt{3a_k + 4},
$$

that is, $a_{k+2} > a_{k+1}.$ ✓

Multiplying by the positive number $3$ and adding $4$ keep the direction, and so does taking square roots, because $\sqrt x$ is increasing. (Every term is positive: $a_1 = 2,$ and each later term is a square root of a positive number. So both expressions under the roots are positive.)

By induction, $(a_n)$ is **strictly increasing**.

**Step:** **Step 3: Prove boundedness** ($a_n < 4$ for all $n \ge 1$).

- _Base case:_ $a_1 = 2 < 4.$ ✓
- _Hypothesis:_ assume $a_k < 4$ for some arbitrary $k \ge 1.$
- _Step:_ rebuild the rule again:

$$
a_k < 4
\;\Longrightarrow\;
3a_k < 12
\;\Longrightarrow\;
3a_k + 4 < 16
\;\Longrightarrow\;
\sqrt{3a_k + 4} < \sqrt{16} = 4,
$$

that is, $a_{k+1} < 4.$ ✓

By induction, $a_n < 4$ for all $n \ge 1,$ so $(a_n)$ is **bounded above by $4$**.

**Step:** Since the sequence is increasing, no term is smaller than the first, so $a_n \ge a_1 = 2.$ Together:

$$
2 \le a_n < 4.
$$

**Answer:** By induction, $(a_n)$ is strictly increasing and $a_n < 4$ for all $n \ge 1.$

---

## 61CSE10202 — Question 3(b)

? For $a_1 = 2,$ $a_{n+1} = \sqrt{3a_n + 4},$ show that $(a_n)$ is convergent and find $\displaystyle\lim_{n\to\infty} a_n.$

**Step:** **Step 4: Apply the MST.** From part (a), $(a_n)$ is strictly increasing (monotone) and satisfies $2 \le a_n < 4$ (bounded). By the **Monotone Sequence Theorem**, it converges to some limit $L.$

**Step:** **Step 5: Solve for $L$.** Since $a_n \to L,$ also $a_{n+1} \to L.$ Take limits of both sides of $a_{n+1} = \sqrt{3a_n + 4}$ (the square root is continuous, so the limit passes inside):

$$
L = \sqrt{3L + 4}
\;\Longrightarrow\;
L^2 = 3L + 4
\;\Longrightarrow\;
L^2 - 3L - 4 = 0
\;\Longrightarrow\;
(L - 4)(L + 1) = 0.
$$

**Step:** So $L = 4$ or $L = -1.$ Every term satisfies $a_n \ge 2,$ so the limit satisfies $L \ge 2,$ and we reject the extraneous root $L = -1.$ This matches the guess from Step 1: $3.162, 3.672, 3.875, 3.953, \ldots$ heading to $4.$

**Answer:** $(a_n)$ is convergent, with $\displaystyle\lim_{n\to\infty} a_n = 4.$

---

## Wrap-Up

Both exam versions follow the same template. Once you see it, each question is a routine:

- **Question 1 (explicit sequence):** write $a_n$ as (constant) $-$ (positive fraction), show $a_{n+1} - a_n > 0$ for monotonicity, read off the upper bound from the same form and the lower bound from $a_1,$ then use the **Monotone Sequence Theorem** and divide by $n$ for the limit.
- **Question 2 (Squeeze):** trap the wiggle ($-1 \le (-1)^n \le 1$ or $-1 \le \cos n \le 1$), build the outer sequences, and show both tend to the same limit.
- **Question 3 (recursive sequence):** guess → prove monotonic by induction → prove bounded by induction → MST → solve for $L$ and reject the extraneous root.
- **Induction on a rule like $\sqrt{c\,a_n + d}$:** start from the hypothesis and rebuild the rule one operation at a time: multiply by $c > 0,$ add $d,$ take the square root. Each move keeps the inequality pointing the same way.

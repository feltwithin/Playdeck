## Welcome

In the first lesson you found limits by **computing** them. But some sequences, especially ones defined **recursively** (each term built from the one before), have no simple formula to compute with. For those we need a different strategy: prove that a limit **exists** first, then find its value.

In this second lesson of a two-part series, you will learn to:

- recognize **increasing**, **decreasing**, and **monotonic** sequences,
- decide whether a sequence is **bounded** above, below, or both,
- apply the **Monotone Sequence Theorem**,
- write proofs by **mathematical induction**,
- find the limit of a **recursively defined sequence** with a five-step recipe.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## Increasing and Decreasing Sequences

A sequence $\{a_n\}$ is

- **increasing** if $a_n < a_{n+1}$ for all $n \ge 1,$ that is, $a_1 < a_2 < a_3 < \cdots$
- **decreasing** if $a_n > a_{n+1}$ for all $n \ge 1,$ that is, $a_1 > a_2 > a_3 > \cdots$

A sequence is **monotonic** if it is either increasing or decreasing. In other words, it always moves in one direction.

**Example.** The sequence $\left\{\dfrac{3}{n + 5}\right\}$ is decreasing, because for every $n \ge 1,$

$$
a_n = \frac{3}{n + 5} > \frac{3}{n + 6} = \frac{3}{(n + 1) + 5} = a_{n+1}.
$$

The numerators are equal and the denominator on the right is bigger, so the fraction on the right is smaller.

**Method 1 (direct comparison):** write out $a_{n+1}$ by replacing $n$ with $n + 1,$ then compare it with $a_n.$

---

## Check: Increasing and Decreasing

? Which statement about $a_n = \dfrac{1}{2n + 3}$ is correct?

1. It is increasing, because $2n + 5 > 2n + 3.$
2. It is decreasing, because $a_{n+1} = \dfrac{1}{2n + 5} < \dfrac{1}{2n + 3} = a_n.$
3. It is decreasing, because $a_{n+1} = \dfrac{1}{2n + 4} < a_n.$
4. It is neither increasing nor decreasing.
5. It is constant.

**Correct:** 2
**Explain:** Replacing $n$ with $n + 1$ gives $2(n+1) + 3 = 2n + 5.$ A bigger denominator (with the same positive numerator) makes a smaller fraction, so $a_{n+1} < a_n.$ Option 3 forgets to multiply the $1$ by $2.$

---

## Monotonicity via the Derivative

Direct comparison gets messy for complicated formulas. **Method 2:** use the matching function $f(x)$ and its derivative.

- If $f'(x) < 0$ for $x \ge 1,$ then $f$ is decreasing, so $f(n) > f(n+1)$ and $\{a_n\}$ is **decreasing**.
- If $f'(x) > 0$ for $x \ge 1,$ then $\{a_n\}$ is **increasing**.

**Example.** Show that $a_n = \dfrac{n}{n^2 + 1}$ is decreasing.

Let $f(x) = \dfrac{x}{x^2 + 1}.$ By the quotient rule $\left(\frac u v\right)' = \frac{u'v - uv'}{v^2},$

$$
f'(x) = \frac{(1)(x^2 + 1) - x(2x)}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}.
$$

The denominator is always positive, and $1 - x^2 < 0$ whenever $x^2 > 1.$ So $f$ is decreasing on $(1, \infty),$ which gives $f(n) > f(n + 1)$ for $n \ge 1.$ The sequence is **decreasing**.

(At $n = 1$ we still get $a_1 = \frac 1 2 > \frac 2 5 = a_2,$ so the whole sequence decreases.)

---

## Worked Example: A Negative Derivative

**Question:** Is $a_n = \dfrac{1 - n}{2 + n}$ monotonic?

**Solution:** Consider $f(x) = \dfrac{1 - x}{2 + x}.$ By the quotient rule,

$$
f'(x) = \frac{(-1)(2 + x) - (1 - x)(1)}{(2 + x)^2}
= \frac{-2 - x - 1 + x}{(2 + x)^2}
= \frac{-3}{(2 + x)^2}.
$$

The numerator is $-3$ and the denominator is positive, so $f'(x) < 0$ for all $x \ge 1.$ Therefore $f(n + 1) < f(n),$ and $\{a_n\}$ is **monotonically decreasing**.

---

## Check: Monotonicity via the Derivative

? Consider $a_n = \dfrac{n}{n + 1}.$ If $f(x) = \dfrac{x}{x + 1},$ then $f'(x) = \dfrac{1}{(x+1)^2}.$ What does this tell us?

1. $\{a_n\}$ is decreasing, because $f'(x) \to 0.$
2. $\{a_n\}$ is not monotonic.
3. $\{a_n\}$ is increasing, because $f'(x) > 0$ for all $x \ge 1.$
4. $\{a_n\}$ is decreasing, because the denominator of $f'$ is squared.
5. Nothing, because the derivative method only works for decreasing sequences.

**Correct:** 3
**Explain:** A positive derivative means $f$ is increasing, so $f(n) < f(n+1),$ which means $a_n < a_{n+1}.$ The size of $f'$ doesn't matter, only its sign. Check: $a_1 = \frac 1 2,$ $a_2 = \frac 2 3,$ $a_3 = \frac 3 4,$ which are increasing.

---

## Check: Monotonicity via the Derivative

? Consider $a_n = n e^{-n}.$ With $f(x) = x e^{-x},$ we get $f'(x) = e^{-x}(1 - x).$ Which conclusion is correct?

1. $\{a_n\}$ is increasing, because $e^{-x} > 0.$
2. $\{a_n\}$ is increasing, because $x e^{-x} > 0.$
3. $\{a_n\}$ is not monotonic, because $f'(1) = 0.$
4. $\{a_n\}$ is increasing for $n > 1.$
5. $\{a_n\}$ is decreasing, because $1 - x \le 0$ for $x \ge 1,$ with equality only at $x = 1.$

**Correct:** 5
**Explain:** $e^{-x}$ is always positive, so the sign of $f'$ is the sign of $1 - x,$ which is negative for $x > 1.$ Thus $f$ is decreasing on $[1, \infty)$ and $a_1 > a_2 > a_3 > \cdots$ Numerically, $a_1 = \frac 1 e \approx 0.37$ and $a_2 = \frac{2}{e^2} \approx 0.27.$ A single zero of $f'$ at the endpoint does not break monotonicity.

---

## Not Every Sequence Is Monotonic

Consider again $a_n = 2 + \dfrac{(-1)^n}{n}.$ Its first few terms are

$$
a_1 = 1, \qquad a_2 = \frac 5 2, \qquad a_3 = \frac 5 3, \qquad a_4 = \frac 9 4.
$$

From $a_1$ to $a_2$ the sequence goes **up**, but from $a_2$ to $a_3$ it goes **down**. It keeps switching direction, so it is **not monotonic**.

To show a sequence is **not** monotonic, one up-step and one down-step are enough.

---

## Check: Not Every Sequence Is Monotonic

? Which of the following sequences is **not** monotonic?

1. $a_n = \dfrac{3}{n + 5}$
2. $a_n = n^2$
3. $a_n = \dfrac{(-1)^n}{n}$
4. $a_n = \dfrac{1 - n}{2 + n}$
5. $a_n = \dfrac{n}{n + 1}$

**Correct:** 3
**Explain:** The terms of $\frac{(-1)^n}{n}$ are $-1, \frac 1 2, -\frac 1 3, \frac 1 4, \ldots,$ going up, then down, then up. The others move in one direction: options 1 and 4 decrease, and options 2 and 5 increase.

---

## Bounded Sequences

- A sequence $\{a_n\}$ is **bounded above** if there is a number $M$ such that $a_n \le M$ for all $n \ge 1.$
- A sequence is **bounded below** if there is a number $m$ such that $m \le a_n$ for all $n \ge 1.$

If a sequence is bounded above **and** below, it is called a **bounded sequence**: all of its terms fit inside a fixed band $m \le a_n \le M.$

**Example 1.** $a_n = n^2.$ It is bounded below, since $a_n \ge 1$ (take $m = 1$). But $\lim_{n\to\infty} n^2 = \infty,$ so there is no $M$: it is **not bounded above**. Therefore $\{n^2\}$ is **not bounded**.

**Example 2.** $a_n = \cos n.$ Since $-1 \le \cos n \le 1,$ take $m = -1$ and $M = 1.$ It is **bounded**.

**Example 3.** $a_n = \dfrac 1 n.$ The sequence is decreasing, so its largest term is the first one: $M = a_1 = 1.$ Every term is positive, so $m = 0$ works. It is **bounded**.

**Useful shortcuts:**

- a **decreasing** sequence is bounded above by its first term $a_1,$
- an **increasing** sequence is bounded below by its first term $a_1.$

---

## Check: Bounded Sequences

? Which of the following sequences is **bounded**?

1. $a_n = n^3 - 3n + 3$
2. $a_n = (-1)^n n$
3. $a_n = \sqrt n$
4. $a_n = \ln n$
5. $a_n = \sin(n) + 2$

**Correct:** 5
**Explain:** Since $-1 \le \sin n \le 1,$ we get $1 \le \sin(n) + 2 \le 3.$ Options 1, 3, and 4 grow without bound, so they have no upper bound. Option 2 swings to both $+\infty$ and $-\infty,$ so it has neither bound.

---

## Check: Bounded Sequences

? For $a_n = \dfrac{1 - n}{2 + n},$ which is decreasing with $\lim_{n\to\infty} a_n = -1,$ which inequality describes the tightest bounds?

1. $-1 < a_n \le 0$
2. $0 \le a_n < 1$
3. $-1 \le a_n \le 1$
4. $-2 < a_n \le -1$
5. $a_n \le 0,$ with no lower bound

**Correct:** 1
**Explain:** A decreasing sequence starts at its largest value: $M = a_1 = \frac{1 - 1}{2 + 1} = 0.$ It then drops toward its limit $-1$ without ever reaching it, so $m = -1.$ Option 3 is true but not tight.

---

## Splitting into Even and Odd Terms

A non-monotonic sequence can still be bounded. When $(-1)^n$ causes the bouncing, split the sequence into its **even** and **odd** terms, which are each monotonic.

Take $a_n = 2 + \dfrac{(-1)^n}{n}.$

**Even terms** ($n \to 2n$): $(-1)^{2n} = 1,$ so

$$
a_{2n} = 2 + \frac{1}{2n}.
$$

The function $f(x) = 2 + (2x)^{-1}$ has $f'(x) = -\frac{2}{(2x)^2} < 0,$ so the even terms **decrease**. Their largest value is the first even term, $a_2 = \frac 5 2,$ and they fall toward $\lim (2 + \frac{1}{2n}) = 2.$ So $2 < a_{2n} \le \frac 5 2.$

**Odd terms** ($n \to 2n - 1$): $(-1)^{2n-1} = -1,$ so

$$
a_{2n-1} = 2 - \frac{1}{2n - 1}.
$$

The function $f(x) = 2 - (2x - 1)^{-1}$ has $f'(x) = \frac{2}{(2x-1)^2} > 0,$ so the odd terms **increase**. Their smallest value is $a_1 = 1,$ and they rise toward $2.$ So $1 \le a_{2n-1} < 2.$

**Combine** the two ranges: the smallest value anywhere is $1$ and the largest is $\frac 5 2,$ so

$$
1 \le a_n \le \frac 5 2.
$$

---

## Check: Splitting into Even and Odd Terms

? Using the even/odd split, what are the tightest bounds for $a_n = 3 + \dfrac{(-1)^n}{n}$?

1. $3 \le a_n \le \dfrac 7 2$
2. $2 \le a_n \le 3$
3. $2 \le a_n \le 4$
4. $2 \le a_n \le \dfrac 7 2$
5. $\dfrac 5 2 \le a_n \le \dfrac 7 2$

**Correct:** 4
**Explain:** Odd terms $3 - \frac{1}{2n-1}$ increase from $a_1 = 2$ toward $3.$ Even terms $3 + \frac{1}{2n}$ decrease from $a_2 = \frac 7 2$ toward $3.$ Combined, $2 \le a_n \le \frac 7 2.$ Option 3 uses $a_1 = 4,$ forgetting that $(-1)^1 = -1.$

---

## The Monotone Sequence Theorem

Here is the payoff of the last few cards:

**Monotone Sequence Theorem (MST).** Every bounded, monotonic sequence is convergent.

Picture it: an **increasing** sequence climbs toward a ceiling $M$ it can never pass. Since it can never go down and can never break through, it has to pile up at some value at or below $M.$ Likewise, a **decreasing** sequence sinks toward a floor $m$ and must settle somewhere at or above it.

The power of the MST is that it proves a limit **exists** without computing it.

**Both conditions matter.**

- $a_n = n^3 - 3n + 3$ is monotonic: $f'(x) = 3(x^2 - 1) > 0$ for $x > 1,$ so it is increasing. It is bounded below by $a_1 = 1.$ But $\lim (n^3 - 3n + 3) = \infty,$ so it has **no upper bound**. The MST does not apply, and indeed the sequence diverges.
- $a_n = (-1)^n$ is bounded but **not monotonic**. The MST does not apply, and it diverges.

---

## Worked Example: Applying the MST

**Question:** Use the Monotone Sequence Theorem to show that $a_n = \dfrac{1}{2n + 3}$ converges.

**Solution.**

_Monotonic?_ We have $a_{n+1} = \dfrac{1}{2(n+1) + 3} = \dfrac{1}{2n + 5}.$ Since $2n + 5 > 2n + 3,$

$$
a_{n+1} = \frac{1}{2n + 5} < \frac{1}{2n + 3} = a_n,
$$

so $\{a_n\}$ is **decreasing**, and therefore monotonic.

_Bounded?_ A decreasing sequence is bounded above by its first term: $M = a_1 = \frac{1}{2 + 3} = \frac 1 5.$ Every term is positive, so $m = 0$ is a lower bound. The sequence is **bounded**.

_Conclusion:_ By the Monotone Sequence Theorem, $\{a_n\}$ is **convergent**.

---

## Check: The Monotone Sequence Theorem

? For which sequence does the Monotone Sequence Theorem guarantee convergence?

1. $a_n = (-1)^n$
2. $a_n = \dfrac{n}{n + 1}$
3. $a_n = n^3 - 3n + 3$
4. $a_n = \cos n$
5. $a_n = n^2$

**Correct:** 2
**Explain:** $\frac{n}{n+1}$ is increasing (we showed $f'(x) > 0$) and bounded, since $\frac 1 2 \le a_n < 1.$ Both conditions hold, so it converges. Options 1 and 4 are bounded but not monotonic; options 3 and 5 are monotonic but unbounded.

---

## Check: The Monotone Sequence Theorem

? A student says: "$a_n = 2 + \dfrac{(-1)^n}{n}$ is not monotonic, so by the Monotone Sequence Theorem it must diverge." What is wrong?

1. Nothing; the reasoning is correct.
2. The sequence is actually monotonic.
3. The sequence is not bounded, so the theorem is irrelevant.
4. The MST works only for decreasing sequences.
5. The MST only says bounded + monotonic implies convergent; it says nothing about sequences that fail a condition, and this one converges to $2.$

**Correct:** 5
**Explain:** The theorem works in one direction only. Failing its conditions does **not** mean the sequence diverges; it just means the MST can't help. Here $\frac{(-1)^n}{n} \to 0,$ so the sequence converges to $2$ even though it bounces.

---

## Mathematical Induction

For recursive sequences we will need to prove statements like "$a_n < 6$ for **all** $n \ge 1$." We can't check infinitely many cases one at a time. Instead we use **induction**.

Think of climbing an infinite staircase. You can reach every step if you can answer "yes" to two questions:

1. **Can I take the first step?**
2. **If I am standing on some step $k,$ can I always take the next step $k + 1$?**

Those two questions become the three parts of an induction proof:

- **Base case:** show the statement is true for $n = 1.$
- **Inductive hypothesis:** assume the statement is true for some arbitrary $n = k.$
- **Inductive step:** using that assumption, show the statement is true for $n = k + 1.$

Then the statement is true for $n = 1,$ hence for $n = 2,$ hence for $n = 3,$ and so on forever.

---

## Check: Mathematical Induction

? We want to prove that $a_{n+1} > a_n$ for all $n \ge 1.$ What is the correct **inductive hypothesis**?

1. Assume $a_{k+1} > a_k$ for some arbitrary $k \ge 1.$
2. Assume $a_{k+2} > a_{k+1}.$
3. Assume $a_2 > a_1.$
4. Assume $a_{k+1} > a_k$ for every $k \ge 1.$
5. Assume the sequence converges.

**Correct:** 1
**Explain:** The hypothesis assumes the statement for **one arbitrary** $k.$ Option 2 is what we must **prove** in the inductive step. Option 3 is the base case. Option 4 assumes exactly what we are trying to prove, which is circular.

---

## Recursively Defined Sequences

A sequence is **recursively defined** when we are given a starting term and a rule that builds each term from the one before. For example:

$$
a_1 = 2, \qquad a_{n+1} = \frac 1 2 (a_n + 6) \quad \text{for } n \ge 1.
$$

There is no formula for $a_n$ in terms of $n$ here, so we cannot compute $\lim a_n$ directly. Instead, we follow a **five-step recipe**:

1. **Form a guess.** Compute a few terms. Is the sequence going up or down? What is it approaching?
2. **Prove monotonicity** by induction.
3. **Prove boundedness** by induction.
4. **Apply the Monotone Sequence Theorem** to conclude that a limit $L$ exists.
5. **Solve for $L$** by taking the limit of both sides of the recursive rule.

Over the next few cards we work through this example one step at a time.

---

## Recursive Example, Step 1: Form a Guess

Compute the first few terms of $a_1 = 2,$ $a_{n+1} = \frac 1 2 (a_n + 6)$:

$$
\begin{aligned}
a_1 &= 2, \\
a_2 &= \tfrac 1 2 (2 + 6) = 4, \\
a_3 &= \tfrac 1 2 (4 + 6) = 5, \\
a_4 &= \tfrac 1 2 (5 + 6) = 5.5, \\
a_5 &= \tfrac 1 2 (5.5 + 6) = 5.75.
\end{aligned}
$$

Two things stand out:

- the terms are **getting bigger**,
- they appear to be **approaching $6$**: the gap to $6$ halves each time ($4, 2, 1, 0.5, 0.25$).

**Guess:** the sequence is monotonically increasing and bounded above by $6$ ($a_n < 6$).

---

## Check: Forming a Guess

? For the recursive sequence $a_1 = 1,$ $a_{n+1} = \dfrac 1 3 (a_n + 4),$ what is $a_3$?

1. $\dfrac{5}{3}$
2. $\dfrac{17}{9}$
3. $\dfrac{17}{3}$
4. $\dfrac{19}{9}$
5. $2$

**Correct:** 2
**Explain:** $a_2 = \frac 1 3 (1 + 4) = \frac 5 3.$ Then $a_3 = \frac 1 3 \left(\frac 5 3 + 4\right) = \frac 1 3 \cdot \frac{17}{3} = \frac{17}{9}.$ Option 1 is $a_2.$ The terms $1, \frac 5 3, \frac{17}{9}, \ldots$ are increasing toward $2.$

---

## Recursive Example, Step 2: Prove Monotonicity

**Goal:** prove $a_{n+1} > a_n$ for all $n \ge 1.$

**Base case** ($n = 1$): is $a_2 > a_1$? We have $a_2 = 4$ and $a_1 = 2,$ and $4 > 2.$ ✓

**Inductive hypothesis:** assume $a_{k+1} > a_k$ for some arbitrary $k \ge 1.$

**Inductive step:** show $a_{k+2} > a_{k+1}.$ Start from the hypothesis and **rebuild the recursive rule** one operation at a time:

$$
a_{k+1} > a_k
\;\Longrightarrow\;
a_{k+1} + 6 > a_k + 6
\;\Longrightarrow\;
\tfrac 1 2 (a_{k+1} + 6) > \tfrac 1 2 (a_k + 6).
$$

By the recursive rule, the left side is $a_{k+2}$ and the right side is $a_{k+1}.$ So $a_{k+2} > a_{k+1}.$ ✓

By induction, the sequence is **strictly increasing**.

**Key idea:** adding a constant and multiplying by a positive number both keep an inequality pointing the same way.

---

## Check: Proving Monotonicity

? For $a_1 = \sqrt 2,$ $a_{n+1} = \sqrt{2 + a_n},$ the inductive step starts from $a_{k+1} > a_k.$ Which chain correctly reaches $a_{k+2} > a_{k+1}$?

1. $a_{k+1} > a_k \Rightarrow a_{k+1}^2 > a_k^2 \Rightarrow a_{k+2} > a_{k+1}$
2. $a_{k+1} > a_k \Rightarrow 2 - a_{k+1} > 2 - a_k \Rightarrow a_{k+2} > a_{k+1}$
3. $a_{k+1} > a_k \Rightarrow 2 + a_{k+1} > 2 + a_k \Rightarrow \sqrt{2 + a_{k+1}} > \sqrt{2 + a_k} \Rightarrow a_{k+2} > a_{k+1}$
4. $a_{k+1} > a_k \Rightarrow \sqrt{a_{k+1}} > \sqrt{a_k} \Rightarrow a_{k+2} > a_{k+1}$
5. $a_{k+2} > a_{k+1} \Rightarrow a_{k+1} > a_k$

**Correct:** 3
**Explain:** Rebuild the rule $\sqrt{2 + (\cdot)}$ step by step: add $2$ to both sides, then take square roots (the square root function is increasing, so the inequality keeps its direction). Option 2 flips the inequality when subtracting, and option 5 runs the logic backwards.

---

## Recursive Example, Step 3: Prove Boundedness

**Goal:** prove $a_n < 6$ for all $n \ge 1.$

**Base case** ($n = 1$): $a_1 = 2 < 6.$ ✓

**Inductive hypothesis:** assume $a_k < 6$ for some arbitrary $k \ge 1.$

**Inductive step:** show $a_{k+1} < 6.$ Rebuild the rule again:

$$
a_k < 6
\;\Longrightarrow\;
a_k + 6 < 12
\;\Longrightarrow\;
\tfrac 1 2 (a_k + 6) < \tfrac 1 2 (12) = 6
\;\Longrightarrow\;
a_{k+1} < 6. \; ✓
$$

By induction, $a_n < 6$ for all $n,$ so the sequence is **bounded above**.

What about a lower bound? We already proved the sequence is **increasing**, so no term is smaller than the first one: $a_n \ge a_1 = 2.$ Together:

$$
2 \le a_n < 6.
$$

---

## Check: Proving Boundedness

? To prove $a_n < 2$ for $a_1 = \sqrt 2,$ $a_{n+1} = \sqrt{2 + a_n},$ which inductive step is correct?

1. $a_k < 2 \Rightarrow 2 + a_k < 4 \Rightarrow \sqrt{2 + a_k} < 2 \Rightarrow a_{k+1} < 2$
2. $a_k < 2 \Rightarrow 2 + a_k < 2 \Rightarrow a_{k+1} < 2$
3. $a_k < 2 \Rightarrow \sqrt{a_k} < \sqrt 2 \Rightarrow a_{k+1} < 2$
4. $a_1 = \sqrt 2 < 2,$ so $a_k < 2$ for all $k$
5. $a_{k+1} < 2 \Rightarrow 2 + a_k < 4 \Rightarrow a_k < 2$

**Correct:** 1
**Explain:** Add $2$ to both sides to get $2 + a_k < 4,$ then take square roots: $\sqrt{2 + a_k} < \sqrt 4 = 2.$ The left side is exactly $a_{k+1}.$ Option 4 is only the base case, and option 5 assumes what it is trying to prove.

---

## Recursive Example, Step 4: Apply the MST

We now know the sequence $a_1 = 2,$ $a_{n+1} = \frac 1 2 (a_n + 6)$ is

- **monotonic** (strictly increasing, from Step 2), and
- **bounded** ($2 \le a_n < 6,$ from Step 3).

By the **Monotone Sequence Theorem**, a bounded monotonic sequence must converge to a finite real limit. So there is some number $L$ with

$$
\lim_{n\to\infty} a_n = L.
$$

We don't know $L$ yet, but we have **earned the right** to give it a name. That is what makes Step 5 legitimate.

---

## Recursive Example, Step 5: Solve for $L$

As $n \to \infty,$ both $a_n$ and $a_{n+1}$ approach $L$: $\{a_{n+1}\}$ is the same list of terms, just shifted one place. So take the limit of both sides of the recursive rule:

$$
\lim_{n\to\infty} a_{n+1} = \lim_{n\to\infty} \tfrac 1 2 (a_n + 6).
$$

Replace every limit with $L$:

$$
L = \frac 1 2 (L + 6)
\;\Longrightarrow\;
2L = L + 6
\;\Longrightarrow\;
\boxed{L = 6}.
$$

This matches our guess from Step 1.

**Why Step 4 matters:** if we skipped it, we might "solve" for a limit that doesn't exist. For example, $a_{n+1} = 2a_n$ with $a_1 = 1$ gives $L = 2L,$ so $L = 0,$ yet the sequence $1, 2, 4, 8, \ldots$ clearly diverges.

---

## Check: Solving for the Limit

? The sequence $a_1 = 1,$ $a_{n+1} = \dfrac 1 3 (a_n + 4)$ is increasing and bounded above, so it converges to some $L.$ What is $L$?

1. $\dfrac{4}{3}$
2. $4$
3. $1$
4. $3$
5. $2$

**Correct:** 5
**Explain:** Take limits of both sides: $L = \frac 1 3 (L + 4).$ Multiply by $3$: $3L = L + 4,$ so $2L = 4$ and $L = 2.$ This matches the terms $1, \frac 5 3, \frac{17}{9}, \ldots$ creeping up toward $2.$

---

## Worked Example: A Square-Root Recursion

Let's run the full recipe on

$$
a_1 = \sqrt 2, \qquad a_{n+1} = \sqrt{2 + a_n} \quad \text{for } n \ge 1.
$$

**Step 1: Form a guess.**

$$
\begin{aligned}
a_1 &= \sqrt 2 \approx 1.414, \\
a_2 &= \sqrt{2 + \sqrt 2} \approx 1.848, \\
a_3 &= \sqrt{2 + \sqrt{2 + \sqrt 2}} \approx 1.962.
\end{aligned}
$$

The terms are **strictly increasing** and appear to be **approaching $2$**. Guess: increasing, with $a_n < 2.$

**Step 2: Prove monotonicity** ($a_{n+1} > a_n$).

- _Base case:_ $a_2 = \sqrt{2 + \sqrt 2} > \sqrt 2 = a_1,$ since $2 + \sqrt 2 > 2.$ ✓
- _Hypothesis:_ assume $a_{k+1} > a_k$ for some $k \ge 1.$
- _Step:_ $a_{k+1} > a_k \Rightarrow 2 + a_{k+1} > 2 + a_k \Rightarrow \sqrt{2 + a_{k+1}} > \sqrt{2 + a_k},$ that is, $a_{k+2} > a_{k+1}.$ ✓

By induction, the sequence is strictly increasing.

---

## Worked Example: A Square-Root Recursion (continued)

**Step 3: Prove boundedness** ($a_n < 2$).

- _Base case:_ $a_1 = \sqrt 2 \approx 1.414 < 2.$ ✓
- _Hypothesis:_ assume $a_k < 2$ for some $k \ge 1.$
- _Step:_ $a_k < 2 \Rightarrow 2 + a_k < 4 \Rightarrow \sqrt{2 + a_k} < 2,$ that is, $a_{k+1} < 2.$ ✓

Since the sequence is increasing, $a_n \ge a_1 = \sqrt 2 > 1.$ So $1 < a_n < 2.$

**Step 4: Apply the MST.** $\{a_n\}$ is monotonic and bounded, so it converges to some limit $L.$

**Step 5: Solve for $L$.** Take limits of both sides of $a_{n+1} = \sqrt{2 + a_n}$:

$$
L = \sqrt{2 + L}
\;\Longrightarrow\;
L^2 = 2 + L
\;\Longrightarrow\;
L^2 - L - 2 = 0
\;\Longrightarrow\;
(L - 2)(L + 1) = 0.
$$

So $L = 2$ or $L = -1.$ But every term satisfies $a_n > 0,$ so the limit can't be negative. We reject $L = -1,$ and

$$
\boxed{L = 2}.
$$

**Watch out:** squaring both sides can introduce an **extraneous root**. Always use what you know about the terms (their sign, their bounds) to pick the right one.

---

## Check: Extraneous Roots

? The sequence $a_1 = 1,$ $a_{n+1} = \sqrt{6 + a_n}$ is increasing and bounded, so it converges to $L.$ Solving gives $L^2 - L - 6 = 0.$ What is $L$?

1. $-2$
2. $3$
3. $2$
4. $6$
5. Both $3$ and $-2$

**Correct:** 2
**Explain:** $L^2 - L - 6 = (L - 3)(L + 2) = 0,$ so $L = 3$ or $L = -2.$ A sequence can have only one limit, and every term is positive (it's a square root), so $L = 3.$ Check: $a_2 = \sqrt 7 \approx 2.65,$ $a_3 \approx 2.94,$ heading to $3.$

---

## Extra Practice: Monotonic, Bounded & Recursive Sequences

Time to mix everything together. Keep the five-step recipe in mind:

1. guess,
2. monotonic (induction),
3. bounded (induction),
4. MST,
5. solve for $L$ and reject extraneous roots.

---

## Check: Extra Practice

? Consider $a_1 = 10,$ $a_{n+1} = \dfrac 1 2 (a_n + 6).$ Compute a few terms. Which guess is correct?

1. Increasing, approaching $10$
2. Increasing, approaching $6$
3. Decreasing, approaching $6$
4. Decreasing, approaching $0$
5. Not monotonic

**Correct:** 3
**Explain:** $a_2 = \frac 1 2 (16) = 8,$ $a_3 = 7,$ $a_4 = 6.5.$ The terms go down, and the gap to $6$ halves each time. The rule is the same as in our worked example, and so is the limit ($L = 6$), but starting **above** $6$ makes the sequence decrease toward it.

---

## Check: Extra Practice

? For $a_1 = 10,$ $a_{n+1} = \dfrac 1 2 (a_n + 6),$ which statement should be proven by induction to show the sequence is bounded **below**?

1. $a_n > 10$ for all $n$
2. $a_n < 6$ for all $n$
3. $a_n > 7$ for all $n$
4. $a_{n+1} < a_n$ for all $n$
5. $a_n > 6$ for all $n,$ using $a_k > 6 \Rightarrow a_k + 6 > 12 \Rightarrow a_{k+1} > 6$

**Correct:** 5
**Explain:** The terms decrease toward $6,$ so $6$ is the natural lower bound, and the inductive step rebuilds the rule just as before. Option 4 is the monotonicity statement, not a bound. Options 1, 2, and 3 are false: $a_2 = 8 < 10,$ $a_1 = 10 > 6,$ and $a_4 = 6.5 < 7.$

---

## Check: Extra Practice

? The sequence $a_1 = 1,$ $a_{n+1} = 3 - \dfrac{1}{a_n}$ has terms $1, 2, 2.5, 2.6, \ldots$ It is increasing and bounded, so it converges to $L.$ Solving $L = 3 - \frac 1 L$ gives $L^2 - 3L + 1 = 0.$ What is $L$?

1. $\dfrac{3 - \sqrt 5}{2}$
2. $3$
3. $\dfrac{3 + \sqrt 5}{2}$
4. $\dfrac{-3 + \sqrt 5}{2}$
5. $1$

**Correct:** 3
**Explain:** The quadratic formula gives $L = \frac{3 \pm \sqrt 5}{2} \approx 2.618$ or $0.382.$ An increasing sequence stays at or above each of its terms in the limit, so $L \ge a_2 = 2.$ That rules out $0.382,$ leaving $L = \frac{3 + \sqrt 5}{2}.$

---

## Check: Extra Practice

? Which sequence is monotonic but does **not** converge?

1. $a_n = \dfrac{1}{2n + 3}$
2. $a_n = n^3 - 3n + 3$
3. $a_n = 2 + \dfrac{(-1)^n}{n}$
4. $a_n = \cos n$
5. $a_n = \dfrac{n}{n^2 + 1}$

**Correct:** 2
**Explain:** $f(x) = x^3 - 3x + 3$ has $f'(x) = 3(x^2 - 1) > 0$ for $x > 1,$ so the sequence is increasing, but it is unbounded above and diverges to $\infty.$ Options 1 and 5 are monotonic and converge to $0.$ Options 3 and 4 are not monotonic.

---

## Check: Extra Practice

? In the five-step recipe, why must we prove the sequence converges (Steps 2–4) **before** solving $L = \frac 1 2 (L + 6)$?

1. Solving for $L$ assumes a limit exists; without that, we could "find" a limit for a divergent sequence.
2. Induction is required to solve linear equations.
3. The equation for $L$ has no solution unless the sequence is increasing.
4. It isn't necessary; Step 5 alone proves convergence.
5. The MST tells us the value of $L.$

**Correct:** 1
**Explain:** Step 5 replaces $a_n$ and $a_{n+1}$ with $L,$ which only makes sense if $L$ exists. For $a_{n+1} = 2a_n,$ $a_1 = 1,$ the equation $L = 2L$ gives $L = 0,$ even though $1, 2, 4, 8, \ldots$ diverges. The MST guarantees existence but does not give the value; that is Step 5's job.

---

## Wrap-Up

You can now handle sequences that have no closed formula:

- A sequence is **monotonic** if it only increases or only decreases. Check with direct comparison or with the sign of $f'(x).$
- A sequence is **bounded** if $m \le a_n \le M$ for all $n.$ Monotonic sequences give you one bound for free: $a_1.$
- **Monotone Sequence Theorem:** bounded + monotonic ⟹ convergent. It works in one direction only.
- **Induction:** base case, inductive hypothesis, inductive step.
- **Recursive sequences:** guess → prove monotonic → prove bounded → MST → solve for $L$ (and reject extraneous roots).

Next up: **infinite series**, where we add up the terms of a sequence.

---

## Check: Final

? The sequence $a_1 = 2,$ $a_{n+1} = \dfrac 1 2 (a_n + 6)$ is increasing and bounded above by $6.$ Which theorem guarantees that it converges, and to what value?

1. The Squeeze Theorem; it converges to $2.$
2. The Monotone Sequence Theorem; it converges to $5.75.$
3. L'Hôpital's Rule; it converges to $6.$
4. The Absolute Value Theorem; it converges to $0.$
5. The Monotone Sequence Theorem; it converges to $6.$

**Correct:** 5
**Explain:** Bounded and monotonic, so the MST gives a limit $L.$ Then $L = \frac 1 2 (L + 6)$ gives $L = 6.$ Option 2 gives $a_5,$ a single term rather than the limit.

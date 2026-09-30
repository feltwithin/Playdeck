## Welcome

A **sequence** is an infinite list of numbers, and the central question about any sequence is: _where is it heading?_ This lesson gives you a toolbox for answering that question.

In this first lesson of a two-part series, you will learn to:

- write out the terms of a sequence $\{a_n\}$,
- decide whether a sequence **converges** or **diverges**,
- use the **limit laws** and the "divide by the dominant term" trick,
- handle **geometric sequences** $r^n,$
- apply the **Squeeze Theorem** and the **Absolute Value Theorem**,
- borrow tools from functions: **L'Hôpital's Rule** and **continuity**.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## What Is a Sequence?

A **sequence** $\{a_n\}$ is a list of numbers written in a definite order:

$$
a_1, \; a_2, \; a_3, \; a_4, \; \ldots
$$

The number $a_n$ is the **$n$th term**. Usually we are given a formula for $a_n$ in terms of $n,$ and we find a term by plugging in a positive integer.

For example, if $a_n = 2 + \dfrac{(-1)^n}{n},$ then

$$
\begin{aligned}
a_1 &= 2 + \frac{(-1)^1}{1} = 2 - 1 = 1, \\[4pt]
a_2 &= 2 + \frac{(-1)^2}{2} = 2 + \frac 1 2 = \frac 5 2, \\[4pt]
a_3 &= 2 + \frac{(-1)^3}{3} = 2 - \frac 1 3 = \frac 5 3, \\[4pt]
a_4 &= 2 + \frac{(-1)^4}{4} = 2 + \frac 1 4 = \frac 9 4.
\end{aligned}
$$

Notice how $(-1)^n$ flips sign: it is $-1$ when $n$ is odd and $+1$ when $n$ is even. The terms bounce above and below $2,$ getting closer each time.

---

## Check: Computing Terms

? If $a_n = 2 + \dfrac{(-1)^n}{n},$ what is $a_5$?

1. $\dfrac{11}{5}$
2. $\dfrac{1}{5}$
3. $\dfrac{9}{5}$
4. $-\dfrac{9}{5}$
5. $\dfrac{7}{5}$

**Correct:** 3
**Explain:** Since $5$ is odd, $(-1)^5 = -1.$ So $a_5 = 2 - \frac 1 5 = \frac{10}{5} - \frac 1 5 = \frac 9 5.$ Option 1 forgets that the sign is negative for odd $n.$

---

## Check: Computing Terms

? If $a_n = \dfrac{n + 1}{2n},$ what is $a_3$?

1. $\dfrac{1}{2}$
2. $\dfrac{2}{3}$
3. $\dfrac{3}{4}$
4. $\dfrac{4}{3}$
5. $\dfrac{3}{2}$

**Correct:** 2
**Explain:** Substitute $n = 3$: $a_3 = \frac{3 + 1}{2 \cdot 3} = \frac 4 6 = \frac 2 3.$

---

## Convergence and Divergence

If the terms $a_n$ get as close as we like to a single number $L$ as $n$ grows, we say the sequence has **limit** $L$ and write

$$
\lim_{n \to \infty} a_n = L.
$$

- If $\displaystyle\lim_{n\to\infty} a_n$ **exists** (and is a finite number), the sequence **converges**.
- If it does **not** exist, the sequence **diverges**.

A sequence can diverge in two main ways:

- it grows without bound, like $a_n = n^2$: $\;1, 4, 9, 16, \ldots \to \infty,$
- it never settles down, like $a_n = (-1)^n$: $\;-1, 1, -1, 1, \ldots$

For the sequence $a_n = 2 + \frac{(-1)^n}{n}$ from the last card, the bounces shrink toward $2,$ so it converges and $\displaystyle\lim_{n\to\infty} a_n = 2.$

---

## Check: Convergence and Divergence

? The sequence $a_n = (-1)^n$ has terms $-1, 1, -1, 1, \ldots$ Which statement is true?

1. It converges to $0,$ the average of $-1$ and $1.$
2. It converges to $1.$
3. It converges to $-1.$
4. It diverges to $\infty.$
5. It diverges, because the terms never settle on a single value.

**Correct:** 5
**Explain:** A limit must be one single number that the terms approach. These terms keep jumping between $-1$ and $1,$ so there is no such number and the sequence diverges. It does not diverge to $\infty$ because the terms stay between $-1$ and $1.$

---

## Borrowing Limits from Functions

Often a sequence formula also makes sense for **any** real number $x,$ not just integers. That lets us borrow what we already know about limits of functions.

**Theorem.** If $\displaystyle\lim_{x\to\infty} f(x) = L$ and $f(n) = a_n$ whenever $n$ is a positive integer, then

$$
\lim_{n\to\infty} a_n = L.
$$

For example, $a_n = \frac 1 n$ comes from $f(x) = \frac 1 x,$ and since $\frac 1 x \to 0$ as $x \to \infty,$ we get $\frac 1 n \to 0.$

The idea: if the whole function settles down to $L,$ then the sequence, which only samples the function at $x = 1, 2, 3, \ldots,$ must settle down to $L$ too.

**Careful:** the converse is false. The sequence $a_n = \sin(\pi n)$ is $0, 0, 0, \ldots,$ so it converges to $0,$ even though $f(x) = \sin(\pi x)$ oscillates forever and has no limit.

---

## Limit Laws

If $\{a_n\}$ and $\{b_n\}$ are convergent sequences and $c$ is a constant, then:

$$
\begin{aligned}
&\textbf{3.1}\quad \lim_{n\to\infty} (a_n + b_n) = \lim_{n\to\infty} a_n + \lim_{n\to\infty} b_n \\[4pt]
&\textbf{3.2}\quad \lim_{n\to\infty} (a_n - b_n) = \lim_{n\to\infty} a_n - \lim_{n\to\infty} b_n \\[4pt]
&\textbf{3.3}\quad \lim_{n\to\infty} c\,a_n = c \lim_{n\to\infty} a_n \\[4pt]
&\textbf{3.4}\quad \lim_{n\to\infty} (a_n b_n) = \lim_{n\to\infty} a_n \cdot \lim_{n\to\infty} b_n \\[4pt]
&\textbf{3.5}\quad \lim_{n\to\infty} \frac{a_n}{b_n} = \frac{\lim_{n\to\infty} a_n}{\lim_{n\to\infty} b_n} \quad \text{if } \lim_{n\to\infty} b_n \neq 0
\end{aligned}
$$

These let us break a complicated limit into simple pieces, as long as each piece has a limit. The two pieces we use again and again are

$$
\lim_{n\to\infty} c = c \qquad \text{and} \qquad \lim_{n\to\infty} \frac{1}{n^p} = 0 \;\; \text{for any } p > 0.
$$

---

## Worked Example: Divide by the Highest Power

**Question:** Find $\displaystyle\lim_{n\to\infty} \frac{4n^2 - 3n}{2n^2 + 1}.$

**Solution:** Both the top and the bottom go to $\infty,$ so we cannot use Law 3.5 right away. The trick is to divide the numerator and the denominator by the **highest power of $n$ in the denominator**, here $n^2$:

$$
\frac{4n^2 - 3n}{2n^2 + 1}
= \frac{(4n^2 - 3n)/n^2}{(2n^2 + 1)/n^2}
= \frac{4 - \frac{3}{n}}{2 + \frac{1}{n^2}}.
$$

Now every piece has a limit: $\frac 3 n \to 0$ and $\frac{1}{n^2} \to 0.$ By the limit laws,

$$
\lim_{n\to\infty} \frac{4 - \frac{3}{n}}{2 + \frac{1}{n^2}} = \frac{4 - 0}{2 + 0} = 2.
$$

The sequence converges to $2.$ Notice that the answer is just the ratio of the leading coefficients, $\frac 4 2.$ That happens whenever the top and bottom have the same degree.

---

## Check: Divide by the Highest Power

? Find $\displaystyle\lim_{n\to\infty} \frac{3n}{1 + 6n}.$

1. $3$
2. $0$
3. $\dfrac{1}{2}$
4. $2$
5. The limit does not exist.

**Correct:** 3
**Explain:** Divide top and bottom by $n$: $\frac{3n}{1 + 6n} = \frac{3}{\frac 1 n + 6} \to \frac{3}{0 + 6} = \frac 1 2.$

---

## Check: Divide by the Highest Power

? Find $\displaystyle\lim_{n\to\infty} \frac{5}{n + 2}.$

1. $5$
2. $0$
3. $\dfrac{5}{2}$
4. $\infty$
5. $1$

**Correct:** 2
**Explain:** Divide top and bottom by $n$: $\frac{5}{n + 2} = \frac{5/n}{1 + 2/n} \to \frac{0}{1 + 0} = 0.$ A fixed numerator divided by something that grows without bound goes to $0.$

---

## When the Top Wins

Dividing by the highest power in the denominator also tells us when a sequence **diverges**.

**Example 1.** $a_n = \dfrac{4n^2 - 3n}{2n + 1}.$ Divide by $n$:

$$
\frac{4n^2 - 3n}{2n + 1} = \frac{4n - 3}{2 + \frac 1 n}.
$$

The denominator tends to $2,$ but the numerator $4n - 3 \to \infty.$ So $a_n \to \infty$ and the sequence **diverges**.

**Example 2.** $a_n = \dfrac{n^4}{n^3 - 2n}.$ Divide by $n^3$:

$$
\frac{n^4}{n^3 - 2n} = \frac{n}{1 - \frac{2}{n^2}} \to \frac{\infty}{1} = \infty.
$$

This one **diverges** too.

**Rule of thumb** for a ratio of polynomials in $n$:

- degree on top **<** degree on bottom: the limit is $0,$
- degrees **equal**: the limit is the ratio of leading coefficients,
- degree on top **>** degree on bottom: the sequence diverges.

---

## Worked Example: Square Roots

The same trick works with square roots. Treat $\sqrt n$ as "$n$ to the power $\frac 1 2$."

**Question:** Find $\displaystyle\lim_{n\to\infty} \frac{3\sqrt n}{\sqrt n + 2}.$

**Solution:** Divide top and bottom by $\sqrt n$:

$$
\frac{3\sqrt n}{\sqrt n + 2} = \frac{3}{1 + \frac{2}{\sqrt n}} \to \frac{3}{1 + 0} = 3.
$$

**Question:** Find $\displaystyle\lim_{n\to\infty} \sqrt{\frac{1 + 4n^2}{1 + n^2}}.$

**Solution:** Work on the fraction inside the root first, dividing by $n^2$:

$$
\frac{1 + 4n^2}{1 + n^2} = \frac{\frac{1}{n^2} + 4}{\frac{1}{n^2} + 1} \to \frac{0 + 4}{0 + 1} = 4.
$$

So the whole expression tends to $\sqrt 4 = 2.$ (We are allowed to pass the limit through the square root because $\sqrt{x}$ is continuous. We will make that precise later in this lesson.)

---

## Check: When the Top Wins

? Which of the following sequences **diverges**?

1. $a_n = \dfrac{2n^3 + 1}{n^3 - 4n}$
2. $a_n = \dfrac{n^2}{n^3 + 1}$
3. $a_n = \dfrac{7n}{3n - 2}$
4. $a_n = 5\sqrt{n + 2}$
5. $a_n = \dfrac{3\sqrt n}{\sqrt n + 2}$

**Correct:** 4
**Explain:** As $n \to \infty,$ $\sqrt{n + 2} \to \infty,$ so $5\sqrt{n+2} \to \infty$ and the sequence diverges. The others converge: option 1 to $2$ (equal degrees), option 2 to $0$ (bottom degree larger), option 3 to $\frac 7 3,$ and option 5 to $3.$

---

## Check: When the Top Wins

? Find $\displaystyle\lim_{n\to\infty} \frac{2n^3 + 1}{n^3 - 4n}.$

1. $0$
2. $-\dfrac{1}{4}$
3. $\infty$
4. $\dfrac{1}{2}$
5. $2$

**Correct:** 5
**Explain:** Divide by $n^3$: $\frac{2 + \frac{1}{n^3}}{1 - \frac{4}{n^2}} \to \frac{2 + 0}{1 - 0} = 2.$ The degrees are equal, so the limit is the ratio of leading coefficients.

---

## Geometric Sequences

A sequence of the form $a_n = r^n$ is called **geometric**. Its behavior depends only on $r$:

$$
\lim_{n\to\infty} r^n =
\begin{cases}
0 & \text{if } -1 < r < 1, \\
1 & \text{if } r = 1, \\
\text{does not exist} & \text{if } r > 1 \text{ or } r \le -1.
\end{cases}
$$

So **$\{r^n\}$ converges exactly when $-1 < r \le 1.$**

Why? If $|r| < 1,$ each multiplication by $r$ shrinks the size, so the terms collapse to $0.$ If $r > 1,$ they blow up. If $r = -1,$ the terms bounce between $-1$ and $1$ forever, and if $r < -1$ they bounce with growing size.

**Example 1.** $a_n = 3^n \cdot 7^{-n} = \dfrac{3^n}{7^n} = \left(\dfrac{3}{7}\right)^n.$ Since $0 < \frac 3 7 < 1,$ the sequence converges to $0.$

**Example 2.** $a_n = 1 + \dfrac{10^n}{9^n} = 1 + \left(\dfrac{10}{9}\right)^n.$ Since $\frac{10}{9} > 1,$ the term $\left(\frac{10}{9}\right)^n \to \infty,$ so the sequence **diverges**.

The key move in both examples is to rewrite the expression as a single power $r^n.$

---

## Check: Geometric Sequences

? For what values of $r$ is the sequence $\{r^n\}$ convergent?

1. $-1 < r < 1$ only
2. $-1 < r \le 1$
3. $-1 \le r \le 1$
4. $r > 0$
5. $0 \le r \le 1$

**Correct:** 2
**Explain:** If $|r| < 1$ the terms go to $0.$ If $r = 1$ the terms are all $1,$ which also converges. But $r = -1$ gives $-1, 1, -1, 1, \ldots,$ which diverges, so $-1$ is excluded. Values with $|r| > 1$ blow up.

---

## Check: Geometric Sequences

? Find $\displaystyle\lim_{n\to\infty} \left(1 + \left(-\frac{1}{2}\right)^n\right).$

1. $1$
2. $\dfrac{1}{2}$
3. $0$
4. $\dfrac{3}{2}$
5. The limit does not exist, because the terms alternate in sign.

**Correct:** 1
**Explain:** Here $r = -\frac 1 2$ and $-1 < r < 1,$ so $\left(-\frac 1 2\right)^n \to 0.$ The alternating sign does not matter because the size shrinks to $0.$ So the limit is $1 + 0 = 1.$

---

## Check: Geometric Sequences

? Find $\displaystyle\lim_{n\to\infty} \frac{4^n}{1 + 9^n}.$

1. $\dfrac{4}{9}$
2. $4$
3. $\infty$
4. $0$
5. $1$

**Correct:** 4
**Explain:** Divide top and bottom by the dominant term $9^n$: $\frac{4^n / 9^n}{1/9^n + 1} = \frac{\left(\frac 4 9\right)^n}{\left(\frac 1 9\right)^n + 1} \to \frac{0}{0 + 1} = 0.$ Both $\frac 4 9$ and $\frac 1 9$ lie between $-1$ and $1.$

---

## The Squeeze Theorem

Some sequences wiggle too much for the limit laws. For those we trap them between two simpler sequences.

**Squeeze Theorem.** If $a_n \le b_n \le c_n$ for all $n$ beyond some point, and

$$
\lim_{n\to\infty} a_n = \lim_{n\to\infty} c_n = L,
$$

then $\displaystyle\lim_{n\to\infty} b_n = L$ as well.

Picture $b_n$ as a wiggly path caught between a floor $a_n$ and a ceiling $c_n.$ If the floor and ceiling close in on the same value $L,$ the middle has nowhere else to go.

**Remember:** the two outer limits **must be the same**. If they are different, there is still wiggle room for the middle sequence, and the theorem tells you nothing.

The same theorem works for functions, and in practice it almost always shows up with sine or cosine, because we always know

$$
-1 \le \sin\theta \le 1 \qquad \text{and} \qquad -1 \le \cos\theta \le 1.
$$

---

## Worked Example: Squeezing a Wiggle

**Question:** Find $\displaystyle\lim_{x\to 0} x^4 \cos\left(\frac 2 x\right).$

**Solution:** As $x \to 0,$ the factor $x^4 \to 0,$ but $\cos\left(\frac 2 x\right)$ wiggles faster and faster and has no limit. So we cannot use the product law. Instead, start from what we know:

$$
-1 \le \cos\left(\frac 2 x\right) \le 1.
$$

Multiply through by $x^4,$ which is never negative, so the inequalities keep their direction:

$$
-x^4 \le x^4 \cos\left(\frac 2 x\right) \le x^4.
$$

Both outer functions tend to $0$ as $x \to 0.$ By the Squeeze Theorem,

$$
\lim_{x\to 0} x^4 \cos\left(\frac 2 x\right) = 0.
$$

**Pattern:** (something going to $0$) $\times$ (something bounded) goes to $0.$

---

## Worked Example: $\frac{\sin x}{x}$ at Infinity

**Question:** Find $\displaystyle\lim_{x\to\infty} \frac{\sin x}{x}.$

**Solution:** The numerator wiggles between $-1$ and $1$ while the denominator grows without bound. Start from $-1 \le \sin x \le 1$ and divide by $x > 0$:

$$
-\frac 1 x \le \frac{\sin x}{x} \le \frac 1 x.
$$

Both $-\frac 1 x$ and $\frac 1 x$ tend to $0$ as $x \to \infty,$ so by the Squeeze Theorem the limit is $0.$

The same argument works for the sequence $\frac{\sin n}{n}$ or $\frac{\cos n}{n}$: they both converge to $0.$

---

## Check: The Squeeze Theorem

? Find $\displaystyle\lim_{x\to\pi} (x - \pi)^2 \sin\left(\frac{1}{x - \pi}\right).$

1. $1$
2. $\pi^2$
3. $-1$
4. The limit does not exist, because $\sin\left(\frac{1}{x-\pi}\right)$ oscillates.
5. $0$

**Correct:** 5
**Explain:** Since $-1 \le \sin\left(\frac{1}{x-\pi}\right) \le 1$ and $(x - \pi)^2 \ge 0,$ we get $-(x-\pi)^2 \le (x-\pi)^2 \sin\left(\frac{1}{x-\pi}\right) \le (x-\pi)^2.$ Both bounds go to $0$ as $x \to \pi,$ so the limit is $0.$ The sine factor oscillates, but it is multiplied by something shrinking to $0.$

---

## Check: The Squeeze Theorem

? To find $\displaystyle\lim_{x\to 0^+} \sqrt{x}\, e^{\sin(\pi/x)},$ which pair of bounds should we squeeze between?

1. $0 \le \sqrt x\, e^{\sin(\pi/x)} \le 1$
2. $\sqrt x\, e^{-1} \le \sqrt x\, e^{\sin(\pi/x)} \le \sqrt x\, e$
3. $-\sqrt x \le \sqrt x\, e^{\sin(\pi/x)} \le \sqrt x$
4. $e^{-1} \le \sqrt x\, e^{\sin(\pi/x)} \le e$
5. $-e \le \sqrt x\, e^{\sin(\pi/x)} \le e$

**Correct:** 2
**Explain:** From $-1 \le \sin(\pi/x) \le 1$ and the fact that $e^t$ is increasing, $e^{-1} \le e^{\sin(\pi/x)} \le e.$ Multiplying by $\sqrt x \ge 0$ gives option 2, and both bounds tend to $0$ as $x \to 0^+,$ so the limit is $0.$ Options 1 and 5 hold near $0,$ but their outer limits do not agree, so they leave wiggle room. Options 3 and 4 are false: $e^{\sin(\pi/x)}$ can be as large as $e > 1,$ and $\sqrt x \, e^{\sin(\pi/x)}$ shrinks well below $e^{-1}$ as $x \to 0^+.$

---

## The Absolute Value Theorem

A handy special case of the Squeeze Theorem handles sequences whose signs flip.

**Theorem 3.6.** If $\displaystyle\lim_{n\to\infty} |a_n| = 0,$ then $\displaystyle\lim_{n\to\infty} a_n = 0.$

Why it works: $-|a_n| \le a_n \le |a_n|,$ and both outer sequences go to $0.$

**Example.** Evaluate $\displaystyle\lim_{n\to\infty} \frac{(-1)^n}{n}.$ Taking the absolute value removes the sign flip:

$$
\lim_{n\to\infty} \left| \frac{(-1)^n}{n} \right| = \lim_{n\to\infty} \frac{1}{n} = 0.
$$

Therefore $\displaystyle\lim_{n\to\infty} \frac{(-1)^n}{n} = 0.$

**Careful:** this only works when the limit is $0.$ For $a_n = (-1)^n$ we have $|a_n| = 1 \to 1,$ but $a_n$ itself diverges.

---

## Check: The Absolute Value Theorem

? Find $\displaystyle\lim_{n\to\infty} \left(2 + \frac{(-1)^n}{n}\right).$

1. $3$
2. $1$
3. $2$
4. $0$
5. The limit does not exist, because $(-1)^n$ alternates.

**Correct:** 3
**Explain:** Since $\left|\frac{(-1)^n}{n}\right| = \frac 1 n \to 0,$ the Absolute Value Theorem gives $\frac{(-1)^n}{n} \to 0.$ By the sum law, the limit is $2 + 0 = 2.$

---

## Check: The Absolute Value Theorem

? Consider $a_n = (-1)^n \dfrac{n}{n + 1}.$ We have $|a_n| = \dfrac{n}{n+1} \to 1.$ What can we conclude?

1. $a_n \to 1$
2. $a_n \to -1$
3. $a_n \to 0$
4. $a_n$ diverges: the even terms approach $1$ and the odd terms approach $-1.$
5. Nothing, because $|a_n|$ has no limit.

**Correct:** 4
**Explain:** The Absolute Value Theorem only applies when $|a_n| \to 0.$ Here $|a_n| \to 1,$ so look at the terms directly: even terms $\frac{n}{n+1} \to 1$ while odd terms $-\frac{n}{n+1} \to -1.$ Two different targets means no limit, so the sequence diverges.

---

## L'Hôpital's Rule for Sequences

**Question:** Calculate $\displaystyle\lim_{n\to\infty} \frac{\ln n}{n}.$

Both the top and bottom go to $\infty,$ so this is an $\frac{\infty}{\infty}$ form, which is exactly what L'Hôpital's Rule handles. But we **cannot** apply it to the sequence directly: L'Hôpital's Rule uses derivatives, and a sequence is only defined at whole numbers, so it has no derivative.

**The fix:** pass to the corresponding function of a real variable, $f(x) = \frac{\ln x}{x}.$ Now L'Hôpital applies:

$$
\lim_{x\to\infty} \frac{\ln x}{x} = \lim_{x\to\infty} \frac{\frac 1 x}{1} = 0.
$$

Then, by the "borrowing from functions" theorem,

$$
\lim_{n\to\infty} \frac{\ln n}{n} = 0.
$$

**Recipe:** replace $n$ with $x,$ use L'Hôpital on $f(x),$ then bring the answer back to the sequence.

**Warning:** this only works when there **is** a corresponding function. For $\frac{n!}{n^n},$ the factorial $x!$ is not defined when $x$ is not an integer, so L'Hôpital is off the table. We will handle that one with the Squeeze Theorem shortly.

---

## Check: L'Hôpital's Rule for Sequences

? Find $\displaystyle\lim_{n\to\infty} \frac{n}{e^n}.$

1. $0$
2. $1$
3. $\infty$
4. $\dfrac{1}{e}$
5. The limit cannot be found, because L'Hôpital's Rule does not apply to sequences.

**Correct:** 1
**Explain:** Use $f(x) = \frac{x}{e^x},$ which is an $\frac{\infty}{\infty}$ form. By L'Hôpital, $\lim_{x\to\infty} \frac{x}{e^x} = \lim_{x\to\infty} \frac{1}{e^x} = 0.$ So the sequence also tends to $0.$ Option 5 is wrong: we just pass to the function first.

---

## Check: L'Hôpital's Rule for Sequences

? Find $\displaystyle\lim_{n\to\infty} \frac{\ln(n^2)}{n}.$

1. $2$
2. $\infty$
3. $0$
4. $\dfrac{1}{2}$
5. $1$

**Correct:** 3
**Explain:** First simplify: $\ln(n^2) = 2\ln n,$ so $\frac{\ln(n^2)}{n} = 2 \cdot \frac{\ln n}{n} \to 2 \cdot 0 = 0.$ (Or apply L'Hôpital to $\frac{2\ln x}{x}$ to get $\frac{2/x}{1} \to 0.$)

---

## Limits Pass Through Continuous Functions

**Theorem.** If $\displaystyle\lim_{n\to\infty} a_n = L$ and the function $f$ is continuous at $L,$ then

$$
\lim_{n\to\infty} f(a_n) = f\left(\lim_{n\to\infty} a_n\right) = f(L).
$$

In words: you may move the limit **inside** a continuous function.

**Example 1.** Find $\displaystyle\lim_{n\to\infty} \sin\left(\frac{\pi}{n}\right).$ Since $\frac{\pi}{n} \to 0$ and sine is continuous at $0,$

$$
\lim_{n\to\infty} \sin\left(\frac{\pi}{n}\right) = \sin\left(\lim_{n\to\infty} \frac{\pi}{n}\right) = \sin(0) = 0.
$$

**Example 2.** Find $\displaystyle\lim_{n\to\infty} e^{-1/\sqrt n}.$ The exponent $-\frac{1}{\sqrt n} \to 0,$ and $e^x$ is continuous, so

$$
\lim_{n\to\infty} e^{-1/\sqrt n} = e^{\lim_{n\to\infty} (-1/\sqrt n)} = e^0 = 1.
$$

**Strategy:** find the limit of the **inside** first, then apply the outer function.

---

## Check: Limits Pass Through Continuous Functions

? Find $\displaystyle\lim_{n\to\infty} \cos\left(\frac{n\pi}{n + 1}\right).$

1. $1$
2. $0$
3. $-1$
4. $\cos(1)$
5. The limit does not exist, because cosine oscillates.

**Correct:** 3
**Explain:** First the inside: divide by $n$ to get $\frac{n\pi}{n+1} = \frac{\pi}{1 + \frac 1 n} \to \pi.$ Cosine is continuous, so the limit is $\cos(\pi) = -1.$ Cosine only oscillates when its input grows without bound; here the input settles at $\pi.$

---

## Check: Limits Pass Through Continuous Functions

? Find $\displaystyle\lim_{n\to\infty} \ln\left(\frac{2n + 1}{n + 3}\right).$

1. $0$
2. $\ln 2$
3. $\ln\left(\dfrac{1}{3}\right)$
4. $2$
5. $\infty$

**Correct:** 2
**Explain:** The inside tends to $\frac 2 1 = 2$ (equal degrees, ratio of leading coefficients). Since $\ln$ is continuous at $2,$ the limit is $\ln 2.$ Option 3 plugs in $n = 0$ instead of letting $n \to \infty.$

---

## Worked Example: $\dfrac{n!}{n^n}$

**Question:** Discuss the convergence of $a_n = \dfrac{n!}{n^n}.$

It's $\frac{\infty}{\infty},$ so we can use L'Hôpital, right? **No.** There is no matching function, because $x!$ is not defined when $x$ is not an integer. We need a different idea, so let's write out some terms:

$$
a_1 = \frac{1}{1}, \qquad
a_2 = \frac{1 \cdot 2}{2 \cdot 2}, \qquad
a_3 = \frac{1 \cdot 2 \cdot 3}{3 \cdot 3 \cdot 3}, \qquad
a_n = \frac{1 \cdot 2 \cdot 3 \cdots n}{n \cdot n \cdot n \cdots n}.
$$

Pull out the first factor:

$$
a_n = \frac{1}{n} \left( \frac{2 \cdot 3 \cdots n}{n \cdot n \cdots n} \right).
$$

Inside the parentheses, each factor on top ($2, 3, \ldots, n$) is **at most** the matching $n$ on the bottom. So the parenthesized part is at most $1,$ and it is positive. Therefore

$$
0 < a_n \le \frac{1}{n}.
$$

Since $0 \to 0$ and $\frac 1 n \to 0,$ the Squeeze Theorem gives

$$
\lim_{n\to\infty} \frac{n!}{n^n} = 0.
$$

---

## Check: Worked Example $\dfrac{n!}{n^n}$

? In the argument that $\frac{n!}{n^n} \to 0,$ which fact justifies the bound $\frac{2 \cdot 3 \cdots n}{n \cdot n \cdots n} \le 1$?

1. $n! \ge n^n$ for all $n$
2. Each factor $2, 3, \ldots, n$ on top is at most $n$
3. L'Hôpital's Rule
4. $\frac 1 n \to 0$
5. $n^n$ grows slower than $n!$

**Correct:** 2
**Explain:** Compare the product factor by factor: $2 \le n,$ $3 \le n,$ and so on up to $n \le n.$ A product of fractions each at most $1$ is at most $1.$ Options 1 and 5 have the comparison backwards, and L'Hôpital does not apply to factorials.

---

## Back to Basics: A Diverging Ratio

**Question:** Is $a_n = \dfrac{n}{\sqrt{10 + n}}$ convergent or divergent?

**Solution:** The denominator behaves like $\sqrt n,$ which grows more slowly than $n.$ To see this cleanly, divide top and bottom by $n$ (and write $n = \sqrt{n^2}$ inside the root):

$$
\frac{n}{\sqrt{10 + n}}
= \frac{1}{\frac{\sqrt{10 + n}}{n}}
= \frac{1}{\sqrt{\frac{10 + n}{n^2}}}
= \frac{1}{\sqrt{\frac{10}{n^2} + \frac 1 n}}.
$$

The numerator stays at $1$ while the (positive) denominator shrinks to $0.$ A fixed positive number divided by something shrinking to $0^+$ blows up, so

$$
\lim_{n\to\infty} \frac{n}{\sqrt{10 + n}} = \infty.
$$

The sequence is **divergent**.

---

## Check: Back to Basics

? Find $\displaystyle\lim_{n\to\infty} \frac{n}{\sqrt{n^2 + 4}}.$

1. $\infty$
2. $0$
3. $\dfrac{1}{2}$
4. $2$
5. $1$

**Correct:** 5
**Explain:** This time the denominator grows like $\sqrt{n^2} = n,$ the same rate as the top. Divide by $n = \sqrt{n^2}$: $\frac{1}{\sqrt{1 + \frac{4}{n^2}}} \to \frac{1}{\sqrt 1} = 1.$ Compare with the previous card, where the bottom only grew like $\sqrt n.$

---

## Extra Practice: Limits of Sequences

Time to mix everything together. For each question, first decide **which tool** fits:

- a ratio of powers: divide by the dominant term,
- a power $r^n$: check whether $-1 < r \le 1,$
- a bounded wiggle times something shrinking: Squeeze,
- a function of something with a limit: move the limit inside,
- an $\frac{\infty}{\infty}$ form with $\ln$ or $e^n$: L'Hôpital on $f(x).$

---

## Check: Extra Practice

? Find $\displaystyle\lim_{n\to\infty} \left(4 + \left(-\frac{2}{3}\right)^n\right).$

1. $4$
2. $\dfrac{10}{3}$
3. $0$
4. $\infty$
5. The limit does not exist.

**Correct:** 1
**Explain:** Since $-1 < -\frac 2 3 < 1,$ the geometric part $\left(-\frac 2 3\right)^n \to 0.$ So the limit is $4 + 0 = 4.$

---

## Check: Extra Practice

? Find $\displaystyle\lim_{n\to\infty} \frac{2^n + 5^n}{5^n}.$

1. $0$
2. $\infty$
3. $\dfrac{7}{5}$
4. $1$
5. $\dfrac{2}{5}$

**Correct:** 4
**Explain:** Split the fraction: $\frac{2^n}{5^n} + \frac{5^n}{5^n} = \left(\frac 2 5\right)^n + 1 \to 0 + 1 = 1.$

---

## Check: Extra Practice

? Find $\displaystyle\lim_{n\to\infty} \frac{\sin n}{n^2}.$

1. $1$
2. $0$
3. The limit does not exist, because $\sin n$ oscillates.
4. $\infty$
5. $-1$

**Correct:** 2
**Explain:** Since $-1 \le \sin n \le 1,$ we have $-\frac{1}{n^2} \le \frac{\sin n}{n^2} \le \frac{1}{n^2}.$ Both bounds go to $0,$ so by the Squeeze Theorem the limit is $0.$

---

## Check: Extra Practice

? Which of the following sequences **converges**?

1. $a_n = (1.1)^n$
2. $a_n = (-1)^n$
3. $a_n = \dfrac{n^4}{n^3 - 2n}$
4. $a_n = 1 + \left(\dfrac{10}{9}\right)^n$
5. $a_n = 2 + (0.86)^n$

**Correct:** 5
**Explain:** $(0.86)^n \to 0$ because $0.86$ lies between $-1$ and $1,$ so $a_n \to 2.$ Options 1 and 4 are geometric with $r > 1,$ option 2 oscillates, and option 3 has a higher degree on top.

---

## Check: Extra Practice

? Find $\displaystyle\lim_{n\to\infty} \frac{4n^2 - 3n}{2n^2 + 1}.$

1. $4$
2. $-3$
3. $\infty$
4. $0$
5. $2$

**Correct:** 5
**Explain:** Divide by $n^2$: $\frac{4 - \frac 3 n}{2 + \frac{1}{n^2}} \to \frac 4 2 = 2.$

---

## Check: Extra Practice

? Find $\displaystyle\lim_{n\to\infty} \cos\left(\frac{\pi}{n}\right).$

1. $0$
2. $-1$
3. $1$
4. $\pi$
5. The limit does not exist.

**Correct:** 3
**Explain:** The inside $\frac{\pi}{n} \to 0,$ and cosine is continuous at $0,$ so the limit is $\cos 0 = 1.$ Be careful not to mix this up with $\sin\left(\frac{\pi}{n}\right),$ which tends to $\sin 0 = 0.$

---

## Check: Extra Practice

? Find $\displaystyle\lim_{n\to\infty} \frac{\ln n}{\sqrt n}.$

1. $\infty$
2. $0$
3. $1$
4. $2$
5. $\dfrac{1}{2}$

**Correct:** 2
**Explain:** Use $f(x) = \frac{\ln x}{\sqrt x}$ with L'Hôpital: $\frac{1/x}{\frac{1}{2\sqrt x}} = \frac{2\sqrt x}{x} = \frac{2}{\sqrt x} \to 0.$ Logarithms grow more slowly than any positive power of $n.$

---

## Wrap-Up

You now have a full toolkit for limits of sequences:

- A sequence **converges** if $\lim a_n$ exists and is finite; otherwise it **diverges**.
- If $f(x) \to L$ and $f(n) = a_n,$ then $a_n \to L$, so you can borrow function limits, including **L'Hôpital's Rule**.
- **Limit laws** plus **dividing by the dominant term** handle ratios of polynomials and roots.
- $\{r^n\}$ converges exactly when $-1 < r \le 1.$
- The **Squeeze Theorem** tames wiggles, and $|a_n| \to 0$ forces $a_n \to 0.$
- Limits pass through **continuous functions**.

Next up: **monotonic and bounded sequences**, the **Monotone Sequence Theorem**, and **recursively defined sequences** proven with **induction**.

---

## Check: Final

? Find $\displaystyle\lim_{n\to\infty} \frac{n^2 - 1}{3n^2 + n}.$

1. $-1$
2. $0$
3. $\infty$
4. $\dfrac{1}{3}$
5. $3$

**Correct:** 4
**Explain:** The degrees are equal. Dividing by $n^2$ gives $\frac{1 - \frac{1}{n^2}}{3 + \frac 1 n} \to \frac 1 3.$

## Welcome

This is the **practice set** for Section 11.1: every exercise from the textbook with a full worked solution. It pulls together the tools from both sequence lessons, organized into four parts:

- **Part 1: Finding Limits** — a warm-up on spotting the dominant term and reading off the limit directly.
- **Part 2: Converge or Diverge?** — the bulk of the set: pick the right tool (dominant term, geometric sequence, Squeeze/Absolute Value Theorem, L'Hôpital, or continuity) and evaluate.
- **Part 3: Convergent or Divergent?** — trickier cases that need a **trap** (Squeeze/Absolute Value) to prove convergence, or a **contradiction** to prove divergence.
- **Part 4: Applications and Recursive Sequences** — word problems, monotonicity and boundedness, and the **five-step recipe** for recursive sequences.

**How the cards work.** Try each exercise on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once, and **Hide** folds it away again.

---

## Part 1: Finding Limits

For Exercises 23–26, **find the limit, if it exists.**

The quickest route is almost always the same: spot the **dominant term**, divide it out, and use the facts

$$
\lim_{n\to\infty} \frac{1}{n^p} = 0 \;\; (p > 0) \qquad \text{and} \qquad \lim_{n\to\infty} r^n = 0 \;\; (|r| < 1).
$$

---

## Exercise 23

? Find the limit, if it exists.

$$
a_n = \frac{3n}{1 + 6n}
$$

**Step:** The highest power of $n$ in the denominator is $n.$ Divide the top and bottom by $n$:

$$
a_n = \frac{3n / n}{(1 + 6n)/n} = \frac{3}{\frac 1 n + 6}.
$$

**Step:** As $n \to \infty,$ $\frac 1 n \to 0,$ so

$$
\lim_{n\to\infty} a_n = \frac{3}{0 + 6} = \frac 1 2.
$$

**Answer:** $\displaystyle\lim_{n\to\infty} a_n = \frac 1 2.$

---

## Exercise 24

? Find the limit, if it exists.

$$
a_n = 2 + \frac{(-1)^n}{n}
$$

**Step:** Split the limit with the sum law:

$$
\lim_{n\to\infty}\left(2 + \frac{(-1)^n}{n}\right) = \lim_{n\to\infty} 2 + \lim_{n\to\infty} \frac{(-1)^n}{n}.
$$

**Step:** For the second piece, use the **Absolute Value Theorem**: $\left|\frac{(-1)^n}{n}\right| = \frac 1 n \to 0,$ so $\frac{(-1)^n}{n} \to 0.$

**Step:** Therefore $\displaystyle\lim_{n\to\infty} a_n = 2 + 0 = 2.$ The terms bounce above and below $2,$ closing in each time.

**Answer:** $\displaystyle\lim_{n\to\infty} a_n = 2.$

---

## Exercise 25

? Find the limit, if it exists.

$$
a_n = 1 + \left(-\frac 1 2\right)^n
$$

**Step:** Split the limit with the sum law:

$$
\lim_{n\to\infty} a_n = \lim_{n\to\infty} 1 + \lim_{n\to\infty}\left(-\frac 1 2\right)^n.
$$

**Step:** The second piece is a **geometric sequence** with $r = -\frac 1 2.$ Since $|r| = \frac 1 2 < 1,$ we get $\left(-\frac 1 2\right)^n \to 0.$

**Step:** Therefore $\displaystyle\lim_{n\to\infty} a_n = 1 + 0 = 1.$

**Answer:** $\displaystyle\lim_{n\to\infty} a_n = 1.$

---

## Exercise 26

? Find the limit, if it exists.

$$
a_n = 1 + \frac{10^n}{9^n}
$$

**Step:** Combine the powers into one geometric sequence:

$$
\frac{10^n}{9^n} = \left(\frac{10}{9}\right)^n.
$$

**Step:** Here $r = \frac{10}{9} > 1,$ so $\left(\frac{10}{9}\right)^n \to \infty.$

**Step:** Adding $1$ doesn't change that, so $a_n \to \infty.$

**Answer:** The limit does **not** exist; the sequence diverges to $\infty.$

---

## Part 2: Converge or Diverge?

For Exercises 27–62, **determine whether the sequence converges or diverges. If it converges, find the limit.**

Before you calculate, ask which tool fits:

- a **rational** expression → divide by the highest power,
- a **power** $r^n$ → geometric sequence rule,
- a **bounded wiggle** ($\sin,$ $\cos,$ $(-1)^n$) → Squeeze or Absolute Value Theorem,
- **$\ln,$ $e^x,$ or an indeterminate form** → switch to $f(x)$ and use L'Hôpital,
- a **continuous function of something** → pass the limit inside.

---

## Exercise 27

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{5}{n + 2}
$$

**Step:** Divide the top and bottom by $n$:

$$
a_n = \frac{5/n}{1 + 2/n}.
$$

**Step:** As $n \to \infty,$ $\frac 5 n \to 0$ and $\frac 2 n \to 0,$ so

$$
a_n \to \frac{0}{1 + 0} = 0.
$$

**Answer:** Converges to $0.$

---

## Exercise 28

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = 5\sqrt{n + 2}
$$

**Step:** As $n \to \infty,$ $n + 2 \to \infty,$ so $\sqrt{n + 2} \to \infty.$

**Step:** Multiplying by $5$ keeps it unbounded: $a_n = 5\sqrt{n+2} \to \infty.$

**Answer:** Diverges (to $\infty$).

---

## Exercise 29

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{4n^2 - 3n}{2n^2 + 1}
$$

**Step:** The highest power in the denominator is $n^2.$ Divide the top and bottom by $n^2$:

$$
a_n = \frac{4 - \frac 3 n}{2 + \frac{1}{n^2}}.
$$

**Step:** Both $\frac 3 n$ and $\frac{1}{n^2}$ go to $0,$ so

$$
a_n \to \frac{4 - 0}{2 + 0} = 2.
$$

**Answer:** Converges to $2.$

---

## Exercise 30

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{4n^2 - 3n}{2n + 1}
$$

**Step:** The highest power in the denominator is $n.$ Divide the top and bottom by $n$:

$$
a_n = \frac{4n - 3}{2 + \frac 1 n}.
$$

**Step:** The denominator goes to $2,$ but the numerator $4n - 3 \to \infty.$ So $a_n \to \infty.$ (The top has the higher degree, so the top wins.)

**Answer:** Diverges (to $\infty$).

---

## Exercise 31

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{n^4}{n^3 - 2n}
$$

**Step:** Divide the top and bottom by $n^3$:

$$
a_n = \frac{n}{1 - \frac{2}{n^2}}.
$$

**Step:** The denominator goes to $1$ while the numerator $n \to \infty,$ so $a_n \to \infty.$

**Answer:** Diverges (to $\infty$).

---

## Exercise 32

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = 2 + (0.86)^n
$$

**Step:** $(0.86)^n$ is a geometric sequence with $r = 0.86.$ Since $|r| < 1,$ $(0.86)^n \to 0.$

**Step:** So $a_n \to 2 + 0 = 2.$

**Answer:** Converges to $2.$

---

## Exercise 33

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = 3^n 7^{-n}
$$

**Step:** Rewrite as a single power:

$$
a_n = \frac{3^n}{7^n} = \left(\frac 3 7\right)^n.
$$

**Step:** This is geometric with $r = \frac 3 7,$ and $|r| < 1,$ so $a_n \to 0.$

**Answer:** Converges to $0.$

---

## Exercise 34

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{3\sqrt n}{\sqrt n + 2}
$$

**Step:** The dominant term in the denominator is $\sqrt n.$ Divide the top and bottom by $\sqrt n$:

$$
a_n = \frac{3}{1 + \frac{2}{\sqrt n}}.
$$

**Step:** Since $\frac{2}{\sqrt n} \to 0,$

$$
a_n \to \frac{3}{1 + 0} = 3.
$$

**Answer:** Converges to $3.$

---

## Exercise 35

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = e^{-1/\sqrt n}
$$

**Step:** Find the limit of the exponent first: $-\frac{1}{\sqrt n} \to 0.$

**Step:** The function $e^x$ is continuous at $0,$ so the limit passes inside:

$$
\lim_{n\to\infty} e^{-1/\sqrt n} = e^{\lim_{n\to\infty}(-1/\sqrt n)} = e^0 = 1.
$$

**Answer:** Converges to $1.$

---

## Exercise 36

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{4^n}{1 + 9^n}
$$

**Step:** The dominant term is $9^n.$ Divide the top and bottom by $9^n$:

$$
a_n = \frac{(4/9)^n}{(1/9)^n + 1}.
$$

**Step:** Both $\left(\frac 4 9\right)^n$ and $\left(\frac 1 9\right)^n$ are geometric with $|r| < 1,$ so both go to $0$:

$$
a_n \to \frac{0}{0 + 1} = 0.
$$

**Answer:** Converges to $0.$

---

## Exercise 37

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \sqrt{\frac{1 + 4n^2}{1 + n^2}}
$$

**Step:** Work on the fraction inside the root. Divide its top and bottom by $n^2$:

$$
a_n = \sqrt{\frac{\frac{1}{n^2} + 4}{\frac{1}{n^2} + 1}}.
$$

**Step:** The inside goes to $\frac{0 + 4}{0 + 1} = 4,$ and $\sqrt x$ is continuous at $4,$ so

$$
a_n \to \sqrt 4 = 2.
$$

**Answer:** Converges to $2.$

---

## Exercise 38

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \cos\left(\frac{n\pi}{n + 1}\right)
$$

**Step:** Find the limit of the inside. Divide by $n$:

$$
\frac{n\pi}{n + 1} = \frac{\pi}{1 + \frac 1 n} \to \pi.
$$

**Step:** Cosine is continuous, so the limit passes inside:

$$
a_n \to \cos \pi = -1.
$$

**Answer:** Converges to $-1.$

---

## Exercise 39

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{n^2}{\sqrt{n^3 + 4n}}
$$

**Step:** The dominant term in the denominator is $\sqrt{n^3}.$ Divide the top and bottom by $\sqrt{n^3} = n^{3/2}$:

$$
a_n = \frac{n^2 / n^{3/2}}{\sqrt{(n^3 + 4n)/n^3}} = \frac{\sqrt n}{\sqrt{1 + \frac{4}{n^2}}}.
$$

**Step:** The denominator goes to $1$ while $\sqrt n \to \infty,$ so $a_n \to \infty.$

**Answer:** Diverges (to $\infty$).

---

## Exercise 40

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = e^{2n/(n + 2)}
$$

**Step:** Find the limit of the exponent. Let $b_n = \frac{2n}{n + 2}$ and divide by $n$:

$$
b_n = \frac{2}{1 + \frac 2 n} \to \frac 2 1 = 2.
$$

**Step:** Since $e^x$ is continuous at $2,$

$$
\lim_{n\to\infty} e^{2n/(n+2)} = e^{\lim_{n\to\infty} b_n} = e^2.
$$

**Answer:** Converges to $e^2.$

---

## Exercise 41

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{(-1)^n}{2\sqrt n}
$$

**Step:** The $(-1)^n$ makes the sign flip, so look at the absolute value:

$$
|a_n| = \frac{1}{2\sqrt n} = \frac 1 2 \cdot \frac{1}{n^{1/2}} \to \frac 1 2 \cdot 0 = 0.
$$

**Step:** By the **Absolute Value Theorem**, $|a_n| \to 0$ implies $a_n \to 0.$

**Answer:** Converges to $0.$

---

## Exercise 42

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{(-1)^{n+1}\, n}{n + \sqrt n}
$$

**Step:** Ignore the sign for a moment and find the limit of the size:

$$
\frac{n}{n + \sqrt n} = \frac{1}{1 + \frac{1}{\sqrt n}} \to \frac{1}{1 + 0} = 1.
$$

**Step:** Now bring the sign back. For odd $n,$ $(-1)^{n+1} = 1,$ so those terms approach $1.$ For even $n,$ $(-1)^{n+1} = -1,$ so those terms approach $-1.$

**Step:** The terms keep jumping between values near $1$ and near $-1,$ so they can't settle on a single limit. (The Absolute Value Theorem does **not** help here: it only works when $|a_n| \to 0.$)

**Answer:** Diverges.

---

## Exercise 43

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
\left\{\frac{(2n - 1)!}{(2n + 1)!}\right\}
$$

**Step:** Expand the larger factorial until it contains the smaller one:

$$
(2n + 1)! = (2n + 1)(2n)(2n - 1)!.
$$

**Step:** Cancel $(2n - 1)!$:

$$
a_n = \frac{(2n - 1)!}{(2n + 1)(2n)(2n - 1)!} = \frac{1}{(2n + 1)(2n)}.
$$

**Step:** The denominator goes to $\infty,$ so $a_n \to 0.$

**Answer:** Converges to $0.$

---

## Exercise 44

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
\left\{\frac{\ln n}{\ln(2n)}\right\}
$$

**Step:** Use $\ln(2n) = \ln 2 + \ln n$:

$$
a_n = \frac{\ln n}{\ln 2 + \ln n}.
$$

**Step:** The dominant term is $\ln n.$ Divide the top and bottom by $\ln n$:

$$
a_n = \frac{1}{\frac{\ln 2}{\ln n} + 1}.
$$

**Step:** Since $\ln n \to \infty,$ $\frac{\ln 2}{\ln n} \to 0,$ so

$$
a_n \to \frac{1}{0 + 1} = 1.
$$

**Answer:** Converges to $1.$

---

## Exercise 45

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
\{\sin n\}
$$

**Step:** The terms $\sin 1,$ $\sin 2,$ $\sin 3,$ $\ldots$ stay between $-1$ and $1,$ so the sequence is bounded.

**Step:** But being bounded is not enough. The terms keep wandering around the whole interval $[-1, 1]$ and never approach any particular number.

**Answer:** Diverges.

---

## Exercise 46

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{\tan^{-1} n}{n}
$$

**Step:** The numerator has a limit: $\displaystyle\lim_{x\to\infty} \tan^{-1} x = \frac \pi 2,$ so $\tan^{-1} n \to \frac \pi 2.$

**Step:** The top approaches a finite number while the bottom $n \to \infty,$ so the fraction goes to $0.$

**Answer:** Converges to $0.$

---

## Exercise 47

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
\{n^2 e^{-n}\}
$$

**Step:** Rewrite as $a_n = \dfrac{n^2}{e^n}.$ This is $\frac \infty \infty,$ so switch to the function $f(x) = \dfrac{x^2}{e^x}.$

**Step:** Apply L'Hôpital's Rule twice:

$$
\lim_{x\to\infty} \frac{x^2}{e^x} \overset{H}{=} \lim_{x\to\infty} \frac{2x}{e^x} \overset{H}{=} \lim_{x\to\infty} \frac{2}{e^x} = 0.
$$

**Step:** Since $f(n) = a_n$ and $f(x) \to 0,$ the sequence also goes to $0.$

**Answer:** Converges to $0.$

---

## Exercise 48

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \ln(n + 1) - \ln n
$$

**Step:** This is $\infty - \infty.$ Combine the logs:

$$
a_n = \ln\left(\frac{n + 1}{n}\right) = \ln\left(1 + \frac 1 n\right).
$$

**Step:** The inside goes to $1,$ and $\ln$ is continuous at $1,$ so

$$
a_n \to \ln 1 = 0.
$$

**Answer:** Converges to $0.$

---

## Exercise 49

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{\cos^2 n}{2^n}
$$

**Step:** The numerator wiggles but is trapped: $0 \le \cos^2 n \le 1.$ Divide by $2^n > 0$:

$$
0 \le \frac{\cos^2 n}{2^n} \le \frac{1}{2^n}.
$$

**Step:** Both outer sequences go to $0$ (the right one is geometric with $r = \frac 1 2$). By the **Squeeze Theorem**, $a_n \to 0.$

**Answer:** Converges to $0.$

---

## Exercise 50

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \sqrt[n]{2^{1 + 3n}}
$$

**Step:** Simplify with exponent rules:

$$
a_n = \left(2^{1 + 3n}\right)^{1/n} = \left(2 \cdot 2^{3n}\right)^{1/n} = 2^{1/n} \cdot 2^3 = 8 \cdot 2^{1/n}.
$$

**Step:** The exponent $\frac 1 n \to 0,$ and $2^x$ is continuous at $0,$ so $2^{1/n} \to 2^0 = 1.$

**Step:** Therefore $a_n \to 8 \cdot 1 = 8.$

**Answer:** Converges to $8.$

---

## Exercise 51

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = n \sin\left(\frac 1 n\right)
$$

**Step:** This is $\infty \cdot 0.$ Rewrite it as a fraction:

$$
a_n = \frac{\sin(1/n)}{1/n}.
$$

**Step:** Switch to $f(x) = \dfrac{\sin(1/x)}{1/x}$ and substitute $t = \frac 1 x.$ As $x \to \infty,$ $t \to 0^+$:

$$
\lim_{x\to\infty} \frac{\sin(1/x)}{1/x} = \lim_{t\to 0^+} \frac{\sin t}{t} = 1.
$$

**Step:** Since $f(n) = a_n,$ the sequence also goes to $1.$

**Answer:** Converges to $1.$

---

## Exercise 52

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = 2^{-n} \cos n\pi
$$

**Step:** Note $\cos n\pi = (-1)^n,$ so the sign flips. Look at the absolute value:

$$
|a_n| = \left|\frac{\cos n\pi}{2^n}\right| \le \frac{1}{2^n} = \left(\frac 1 2\right)^n.
$$

**Step:** Since $\left(\frac 1 2\right)^n \to 0,$ squeezing gives $|a_n| \to 0.$

**Step:** By the **Absolute Value Theorem**, $a_n \to 0.$

**Answer:** Converges to $0.$

---

## Exercise 53

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \left(1 + \frac 2 n\right)^n
$$

**Step:** This is the indeterminate form $1^\infty.$ Switch to $y = \left(1 + \frac 2 x\right)^x$ and take logs to bring the exponent down:

$$
\ln y = x \ln\left(1 + \frac 2 x\right) = \frac{\ln(1 + 2/x)}{1/x}.
$$

**Step:** This is $\frac 0 0,$ so apply L'Hôpital's Rule:

$$
\lim_{x\to\infty} \ln y \overset{H}{=} \lim_{x\to\infty} \frac{\left(\frac{1}{1 + 2/x}\right)\left(-\frac{2}{x^2}\right)}{-\frac{1}{x^2}} = \lim_{x\to\infty} \frac{2}{1 + 2/x} = 2.
$$

**Step:** Undo the log: $y = e^{\ln y} \to e^2.$ Since the function goes to $e^2,$ so does the sequence.

**Answer:** Converges to $e^2.$

---

## Exercise 54

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = n^{1/n}
$$

**Step:** This is the indeterminate form $\infty^0.$ Switch to $y = x^{1/x}$ and take logs:

$$
\ln y = \frac{\ln x}{x}.
$$

**Step:** This is $\frac \infty \infty,$ so apply L'Hôpital's Rule:

$$
\lim_{x\to\infty} \frac{\ln x}{x} \overset{H}{=} \lim_{x\to\infty} \frac{1/x}{1} = 0.
$$

**Step:** Undo the log: $y = e^{\ln y} \to e^0 = 1.$ So $n^{1/n} \to 1.$

**Answer:** Converges to $1.$

---

## Exercise 55

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \ln(2n^2 + 1) - \ln(n^2 + 1)
$$

**Step:** Combine the logs into one:

$$
a_n = \ln\left(\frac{2n^2 + 1}{n^2 + 1}\right).
$$

**Step:** Divide the inside by $n^2$:

$$
a_n = \ln\left(\frac{2 + 1/n^2}{1 + 1/n^2}\right).
$$

**Step:** The inside goes to $\frac 2 1 = 2,$ and $\ln$ is continuous at $2,$ so $a_n \to \ln 2.$

**Answer:** Converges to $\ln 2.$

---

## Exercise 56

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{(\ln n)^2}{n}
$$

**Step:** This is $\frac \infty \infty.$ Switch to $f(x) = \dfrac{(\ln x)^2}{x}$ and apply L'Hôpital's Rule:

$$
\lim_{x\to\infty} \frac{(\ln x)^2}{x} \overset{H}{=} \lim_{x\to\infty} \frac{2 (\ln x)(1/x)}{1} = 2 \lim_{x\to\infty} \frac{\ln x}{x}.
$$

**Step:** That is still $\frac \infty \infty.$ Apply L'Hôpital once more:

$$
2 \lim_{x\to\infty} \frac{\ln x}{x} \overset{H}{=} 2 \lim_{x\to\infty} \frac{1/x}{1} = 0.
$$

**Step:** Since $f(n) = a_n,$ the sequence goes to $0.$

**Answer:** Converges to $0.$

---

## Exercise 57

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \arctan(\ln n)
$$

**Step:** Work from the inside out: $\ln n \to \infty.$

**Step:** As its input grows without bound, $\arctan$ approaches its horizontal asymptote $\frac \pi 2.$ So

$$
a_n = \arctan(\ln n) \to \frac \pi 2.
$$

**Answer:** Converges to $\dfrac \pi 2.$

---

## Exercise 58

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = n - \sqrt{n + 1}\,\sqrt{n + 3}
$$

**Step:** Combine the roots: $\sqrt{n+1}\sqrt{n+3} = \sqrt{n^2 + 4n + 3}.$ So $a_n = n - \sqrt{n^2 + 4n + 3},$ which is $\infty - \infty.$

**Step:** Multiply by the **conjugate** over itself:

$$
a_n = \frac{\left(n - \sqrt{n^2 + 4n + 3}\right)\left(n + \sqrt{n^2 + 4n + 3}\right)}{n + \sqrt{n^2 + 4n + 3}} = \frac{n^2 - (n^2 + 4n + 3)}{n + \sqrt{n^2 + 4n + 3}} = \frac{-4n - 3}{n + \sqrt{n^2 + 4n + 3}}.
$$

**Step:** Divide the top and bottom by $n$ (inside the root, that means dividing by $n^2$):

$$
a_n = \frac{-4 - \frac 3 n}{1 + \sqrt{1 + \frac 4 n + \frac{3}{n^2}}}.
$$

**Step:** Take the limit:

$$
a_n \to \frac{-4 - 0}{1 + \sqrt{1 + 0 + 0}} = \frac{-4}{2} = -2.
$$

**Answer:** Converges to $-2.$

---

## Exercise 59

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
\{0, 1, 0, 0, 1, 0, 0, 0, 1, \ldots\}
$$

**Step:** The pattern puts more and more $0$s between the $1$s, but a $1$ **always** shows up again, no matter how far out you go.

**Step:** So the terms can't stay close to $0$ (a $1$ keeps appearing), and they can't stay close to $1$ (most terms are $0$). They don't stay close to any single number.

**Answer:** Diverges.

---

## Exercise 60

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
\left\{\frac 1 1, \frac 1 3, \frac 1 2, \frac 1 4, \frac 1 3, \frac 1 5, \frac 1 4, \frac 1 6, \ldots\right\}
$$

**Step:** Split into odd-numbered and even-numbered terms:

$$
a_{2n-1} = \frac 1 n \qquad \text{and} \qquad a_{2n} = \frac{1}{n + 2}.
$$

**Step:** Both subsequences go to $0$: $\frac 1 n \to 0$ and $\frac{1}{n + 2} \to 0.$

**Step:** Since the odd terms and the even terms both approach the **same** number, the whole sequence approaches it.

**Answer:** Converges to $0.$

---

## Exercise 61

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{n!}{2^n}
$$

**Step:** Write $n!$ and $2^n$ as $n$ factors each and pair them up:

$$
a_n = \frac 1 2 \cdot \frac 2 2 \cdot \frac 3 2 \cdots \frac{n - 1}{2} \cdot \frac n 2.
$$

**Step:** Every middle factor $\frac 2 2,$ $\frac 3 2,$ $\ldots,$ $\frac{n-1}{2}$ is at least $1,$ so dropping them can only make the product smaller. For $n > 1$:

$$
a_n \ge \frac 1 2 \cdot \frac n 2 = \frac n 4.
$$

**Step:** Since $\frac n 4 \to \infty$ and $a_n$ is at least that big, $a_n \to \infty.$

**Answer:** Diverges (to $\infty$).

---

## Exercise 62

? Determine whether the sequence converges or diverges. If it converges, find the limit.

$$
a_n = \frac{(-3)^n}{n!}
$$

**Step:** The sign alternates, so look at the absolute value and pair up factors:

$$
|a_n| = \frac{3^n}{n!} = \frac 3 1 \cdot \frac 3 2 \cdot \frac 3 3 \cdots \frac{3}{n - 1} \cdot \frac 3 n.
$$

**Step:** Every factor from $\frac 3 3$ to $\frac{3}{n - 1}$ is at most $1,$ so dropping them can only make the product bigger. For $n > 2$:

$$
0 < |a_n| \le \frac 3 1 \cdot \frac 3 2 \cdot \frac 3 n = \frac{27}{2n}.
$$

**Step:** Since $\frac{27}{2n} \to 0,$ the **Squeeze Theorem** gives $|a_n| \to 0.$

**Step:** By the **Absolute Value Theorem**, $a_n \to 0.$

**Answer:** Converges to $0.$

---

## Part 3: Convergent or Divergent?

For Exercises 63–69, **decide whether the sequence is convergent or divergent.**

These need a bit more than a single limit law. Two strategies show up:

- To show convergence, **trap** the sequence (Squeeze or Absolute Value Theorem).
- To show divergence, **assume it converges** and derive a contradiction, or show the terms are at least as big as something that blows up.

---

## Exercise 63

? Decide whether the sequence is convergent or divergent.

$$
a_n = (-1)^n \frac{n}{n + 1}
$$

**Step:** The factor $\frac{n}{n+1}$ goes to $1,$ and $(-1)^n$ flips the sign. So the terms look like they alternate between values near $1$ and near $-1.$ Guess: **divergent.** Now prove it.

**Step:** Suppose, for contradiction, that $a_n \to L.$ Let $b_n = \frac{n}{n + 1},$ which converges to $1.$ By the quotient law,

$$
\lim_{n\to\infty} \frac{a_n}{b_n} = \frac L 1 = L.
$$

**Step:** But $\dfrac{a_n}{b_n} = (-1)^n,$ which has **no** limit. That contradicts the previous step, so $\{a_n\}$ can't converge.

**Answer:** Divergent.

---

## Exercise 64

? Decide whether the sequence is convergent or divergent.

$$
a_n = \frac{\sin n}{n}
$$

**Step:** The top wiggles between $-1$ and $1$ while the bottom grows. Guess: **convergent to $0$.**

**Step:** Bound the absolute value using $|\sin n| \le 1$:

$$
0 \le |a_n| = \frac{|\sin n|}{n} \le \frac 1 n.
$$

**Step:** Since $\frac 1 n \to 0,$ the **Squeeze Theorem** gives $|a_n| \to 0,$ and the **Absolute Value Theorem** gives $a_n \to 0.$

**Answer:** Convergent, with limit $0.$

---

## Exercise 65

? Decide whether the sequence is convergent or divergent.

$$
a_n = \arctan\left(\frac{n^2}{n^2 + 4}\right)
$$

**Step:** Find the limit of the inside. Divide by $n^2$:

$$
\frac{n^2}{n^2 + 4} = \frac{1}{1 + \frac{4}{n^2}} \to 1.
$$

**Step:** $\arctan$ is continuous, so the limit passes inside:

$$
a_n \to \arctan 1 = \frac \pi 4 \approx 0.785.
$$

**Answer:** Convergent, with limit $\dfrac \pi 4.$

---

## Exercise 66

? Decide whether the sequence is convergent or divergent.

$$
a_n = \sqrt[n]{3^n + 5^n}
$$

**Step:** Inside the root, $5^n$ dominates $3^n.$ Guess: $a_n \approx \sqrt[n]{5^n} = 5.$ Let's trap it.

**Step:** **Lower bound:** $3^n + 5^n \ge 5^n,$ so $a_n \ge \sqrt[n]{5^n} = 5.$

**Step:** **Upper bound:** $3^n \le 5^n,$ so $3^n + 5^n \le 2 \cdot 5^n$ and

$$
a_n \le \sqrt[n]{2 \cdot 5^n} = 2^{1/n} \cdot 5.
$$

**Step:** Since $2^{1/n} \to 2^0 = 1,$ the upper bound goes to $5.$ So

$$
5 \le a_n \le 5 \cdot 2^{1/n} \to 5,
$$

and the **Squeeze Theorem** gives $a_n \to 5.$

**Answer:** Convergent, with limit $5.$

---

## Exercise 67

? Decide whether the sequence is convergent or divergent.

$$
a_n = \frac{n^2 \cos n}{1 + n^2}
$$

**Step:** The factor $\frac{n^2}{1 + n^2}$ goes to $1,$ so $a_n$ behaves like $\cos n,$ which never settles. Guess: **divergent.** Now prove it.

**Step:** Suppose, for contradiction, that $a_n \to L.$ Let $b_n = \frac{n^2}{1 + n^2},$ which converges to $1.$ By the quotient law,

$$
\lim_{n\to\infty} \frac{a_n}{b_n} = \frac L 1 = L.
$$

**Step:** But $\dfrac{a_n}{b_n} = \cos n,$ which has **no** limit. That is a contradiction, so $\{a_n\}$ diverges.

**Answer:** Divergent.

---

## Exercise 68

? Decide whether the sequence is convergent or divergent.

$$
a_n = \frac{1 \cdot 3 \cdot 5 \cdots (2n - 1)}{n!}
$$

**Step:** Compare consecutive terms. Going from $a_n$ to $a_{n+1}$ adds one factor $(2n + 1)$ on top and one factor $(n + 1)$ on the bottom:

$$
a_{n+1} = a_n \cdot \frac{2n + 1}{n + 1}.
$$

Each ratio $\frac{2n+1}{n+1}$ is close to $2,$ so the terms keep multiplying by more than $1.$ Guess: **divergent.**

**Step:** We'll show $a_n \ge \left(\frac 3 2\right)^{n-1}$ for all $n \ge 1$ by induction. First, a fact we need: $\dfrac{2n + 1}{n + 1} \ge \dfrac 3 2,$ because

$$
2(2n + 1) \ge 3(n + 1) \iff 4n + 2 \ge 3n + 3 \iff n \ge 1.
$$

**Step:** Induction:

- _Base case:_ $a_1 = \frac 1 1 = 1 = \left(\frac 3 2\right)^0.$ ✓
- _Hypothesis:_ assume $a_k \ge \left(\frac 3 2\right)^{k-1}$ for some $k \ge 1.$
- _Step:_ $a_{k+1} = a_k \cdot \dfrac{2k + 1}{k + 1} \ge \left(\dfrac 3 2\right)^{k-1} \cdot \dfrac 3 2 = \left(\dfrac 3 2\right)^k.$ ✓

**Step:** $\left(\frac 3 2\right)^{n-1}$ is geometric with $r = \frac 3 2 > 1,$ so it goes to $\infty.$ Since $a_n$ is at least that big, $a_n \to \infty$ too.

**Answer:** Divergent.

---

## Exercise 69

? Decide whether the sequence is convergent or divergent.

$$
a_n = \frac{1 \cdot 3 \cdot 5 \cdots (2n - 1)}{(2n)^n}
$$

**Step:** There are $n$ odd factors on top and $n$ copies of $2n$ on the bottom. Pair them up:

$$
a_n = \frac{1}{2n} \cdot \frac{3}{2n} \cdot \frac{5}{2n} \cdots \frac{2n - 1}{2n}.
$$

**Step:** Every factor after the first is less than $1,$ so dropping them can only make the product bigger:

$$
0 < a_n \le \frac{1}{2n}.
$$

**Step:** Since $\frac{1}{2n} \to 0,$ the **Squeeze Theorem** gives $a_n \to 0.$

**Answer:** Convergent, with limit $0.$

---

## Part 4: Applications and Recursive Sequences

The rest of the set mixes word problems, monotonicity and boundedness, and recursive sequences.

For the recursive proofs, use the **five-step recipe**:

1. **Form a guess.** Compute a few terms.
2. **Prove monotonicity** by induction.
3. **Prove boundedness** by induction.
4. **Apply the Monotone Sequence Theorem** to conclude that a limit $L$ exists.
5. **Solve for $L$** by taking the limit of both sides of the recursive rule, and reject any extraneous root.

---

## Exercise 70(a)

? Determine whether the sequence is convergent or divergent:

$$
a_1 = 1, \qquad a_{n+1} = 4 - a_n \quad \text{for } n \ge 1.
$$

**Step:** Compute terms:

$$
a_2 = 4 - 1 = 3, \quad a_3 = 4 - 3 = 1, \quad a_4 = 4 - 1 = 3, \quad a_5 = 1, \ldots
$$

**Step:** The terms alternate $1, 3, 1, 3, \ldots$ forever, so they never settle on one value.

**Answer:** Divergent.

---

## Exercise 70(b)

? For the sequence $a_{n+1} = 4 - a_n,$ what happens if the first term is $a_1 = 2$?

**Step:** Compute terms:

$$
a_2 = 4 - 2 = 2, \quad a_3 = 4 - 2 = 2, \quad \ldots
$$

**Step:** Every term is $2,$ so the sequence is constant and $\displaystyle\lim_{n\to\infty} a_n = 2.$ (Notice $2$ is the solution of $L = 4 - L,$ so starting there, the sequence never moves.)

**Answer:** Convergent, with limit $2.$

---

## Exercise 71(a)

? If $\$1000$ is invested at $6\%$ interest, compounded annually, then after $n$ years the investment is worth $a_n = 1000(1.06)^n$ dollars. Find the first five terms of $\{a_n\}.$

**Step:** Substitute $n = 1, 2, 3, 4, 5$ and round to the nearest cent:

$$
\begin{aligned}
a_1 &= 1000(1.06) = 1060.00, \\
a_2 &= 1000(1.06)^2 = 1123.60, \\
a_3 &= 1000(1.06)^3 \approx 1191.02, \\
a_4 &= 1000(1.06)^4 \approx 1262.48, \\
a_5 &= 1000(1.06)^5 \approx 1338.23.
\end{aligned}
$$

**Answer:** $\$1060.00,$ $\$1123.60,$ $\$1191.02,$ $\$1262.48,$ $\$1338.23.$

---

## Exercise 71(b)

? For the investment $a_n = 1000(1.06)^n,$ is the sequence convergent or divergent? Explain.

**Step:** Pull out the constant: $\displaystyle\lim_{n\to\infty} a_n = 1000 \lim_{n\to\infty} (1.06)^n.$

**Step:** $(1.06)^n$ is geometric with $r = 1.06 > 1,$ so it goes to $\infty.$ The investment grows without bound.

**Answer:** Divergent.

---

## Exercise 73(a)

? A fish farmer has $5000$ catfish in a pond. The number of catfish increases by $8\%$ per month and the farmer harvests $300$ catfish per month. Show that the population $P_n$ after $n$ months is given recursively by

$$
P_n = 1.08 P_{n-1} - 300, \qquad P_0 = 5000.
$$

**Step:** At the start there are $5000$ fish, so $P_0 = 5000.$

**Step:** Each month the population grows by $8\%$: $P_{n-1} + 0.08 P_{n-1} = 1.08 P_{n-1}.$ Then $300$ are harvested.

**Step:** So $P_n = 1.08 P_{n-1} - 300.$ For example, $P_1 = 1.08 P_0 - 300,$ $P_2 = 1.08 P_1 - 300,$ and so on.

---

## Exercise 73(b)

? Using $P_n = 1.08 P_{n-1} - 300$ with $P_0 = 5000,$ find the number of catfish in the pond after six months.

**Step:** Apply the rule six times (keep full precision, round only at the end):

$$
\begin{aligned}
P_1 &= 1.08(5000) - 300 = 5100, \\
P_2 &= 1.08(5100) - 300 = 5208, \\
P_3 &= 1.08(5208) - 300 \approx 5324.6, \\
P_4 &\approx 5450.6, \\
P_5 &\approx 5586.7, \\
P_6 &\approx 5733.6.
\end{aligned}
$$

**Answer:** About $5734$ catfish.

---

## Exercise 78

? Determine whether the sequence is increasing, decreasing, or not monotonic. Is the sequence bounded?

$$
a_n = \cos n
$$

**Step:** List a few terms: $\{\cos n\} \approx \{0.54, -0.42, -0.99, -0.65, 0.28, \ldots\}.$ They go down, then up, so the sequence is **not monotonic**.

**Step:** For every $n,$ $-1 \le \cos n \le 1,$ so the sequence is **bounded**.

**Answer:** Not monotonic; bounded.

---

## Exercise 79

? Determine whether the sequence is increasing, decreasing, or not monotonic. Is the sequence bounded?

$$
a_n = \frac{1}{2n + 3}
$$

**Step:** Compare consecutive terms:

$$
a_{n+1} = \frac{1}{2(n+1) + 3} = \frac{1}{2n + 5} < \frac{1}{2n + 3} = a_n,
$$

since a bigger denominator makes a smaller fraction. So the sequence is **decreasing**.

**Step:** All terms are positive, and the largest is the first, $a_1 = \frac 1 5.$ So $0 < a_n \le \frac 1 5$ and the sequence is **bounded**.

**Answer:** Decreasing; bounded.

---

## Exercise 80

? Determine whether the sequence is increasing, decreasing, or not monotonic. Is the sequence bounded?

$$
a_n = \frac{1 - n}{2 + n}
$$

**Step:** Test $a_n > a_{n+1}$ and simplify (both denominators are positive, so cross-multiplying is safe):

$$
\frac{1 - n}{2 + n} > \frac{-n}{n + 3} \iff (1 - n)(n + 3) > -n(2 + n) \iff -n^2 - 2n + 3 > -n^2 - 2n \iff 3 > 0.
$$

That's always true, so the sequence is **decreasing**.

**Step:** The upper bound is the first term, $a_1 = 0.$ For a lower bound, the limit is

$$
\lim_{n\to\infty} \frac{1 - n}{2 + n} = \lim_{n\to\infty} \frac{\frac 1 n - 1}{\frac 2 n + 1} = -1,
$$

and a decreasing sequence stays above its limit. So $-1 < a_n \le 0,$ and the sequence is **bounded**.

**Answer:** Decreasing; bounded.

---

## Exercise 81

? Determine whether the sequence is increasing, decreasing, or not monotonic. Is the sequence bounded?

$$
a_n = n(-1)^n
$$

**Step:** The first terms are $-1, 2, -3, 4, -5, \ldots$ The sign keeps flipping, so the sequence is **not monotonic**.

**Step:** The sizes $|a_n| = n$ grow without bound, so the sequence is **not bounded**.

**Answer:** Not monotonic; not bounded.

---

## Exercise 82

? Determine whether the sequence is increasing, decreasing, or not monotonic. Is the sequence bounded?

$$
a_n = 2 + \frac{(-1)^n}{n}
$$

**Step:** The first terms are $1, \; 2\tfrac 1 2, \; 1\tfrac 2 3, \; 2\tfrac 1 4, \ldots$ They go up, then down, so the sequence is **not monotonic**.

**Step:** The smallest term is $a_1 = 1$ and the largest is $a_2 = \frac 5 2.$ So $1 \le a_n \le \frac 5 2$ and the sequence is **bounded**.

**Answer:** Not monotonic; bounded.

---

## Exercise 83

? Determine whether the sequence is increasing, decreasing, or not monotonic. Is the sequence bounded?

$$
a_n = 3 - 2ne^{-n}
$$

**Step:** Use the derivative. Let $f(x) = 3 - 2xe^{-x}.$ By the product rule,

$$
f'(x) = -2\left[x(-e^{-x}) + e^{-x}\right] = 2e^{-x}(x - 1).
$$

**Step:** For $x > 1,$ both $2e^{-x}$ and $x - 1$ are positive, so $f'(x) > 0$ and $f$ is increasing on $[1, \infty).$ Therefore $\{a_n\} = \{f(n)\}$ is **increasing**.

**Step:** Since the sequence increases, it is bounded below by $a_1 = 3 - \frac 2 e \approx 2.26.$ And $2ne^{-n} > 0,$ so $a_n < 3.$ So the sequence is **bounded**.

**Answer:** Increasing; bounded.

---

## Exercise 84

? Determine whether the sequence is increasing, decreasing, or not monotonic. Is the sequence bounded?

$$
a_n = n^3 - 3n + 3
$$

**Step:** Use the derivative. Let $f(x) = x^3 - 3x + 3.$ Then

$$
f'(x) = 3x^2 - 3 = 3(x^2 - 1),
$$

which is positive for $x > 1.$ So $f$ is increasing on $[1, \infty),$ and the sequence is **increasing**.

**Step:** It is bounded below by $a_1 = 1 - 3 + 3 = 1.$ But $n^3$ dominates, so $a_n \to \infty$: there is no upper bound. The sequence is **not bounded**.

**Answer:** Increasing; not bounded (bounded below by $1,$ but not above).

---

## Exercise 85

? Find the limit of the sequence

$$
\left\{\sqrt 2, \; \sqrt{2\sqrt 2}, \; \sqrt{2\sqrt{2\sqrt 2}}, \; \ldots\right\}.
$$

**Step:** Write each term as a power of $2$:

$$
a_1 = 2^{1/2}, \qquad a_2 = \left(2 \cdot 2^{1/2}\right)^{1/2} = 2^{3/4}, \qquad a_3 = \left(2 \cdot 2^{3/4}\right)^{1/2} = 2^{7/8}.
$$

**Step:** The exponents are $\frac 1 2, \frac 3 4, \frac 7 8, \ldots,$ that is, $\frac{2^n - 1}{2^n}.$ So

$$
a_n = 2^{(2^n - 1)/2^n} = 2^{1 - 1/2^n}.
$$

(Check: if $a_n = 2^{1 - 1/2^n},$ then $a_{n+1} = \sqrt{2a_n} = 2^{\frac 1 2 (2 - 1/2^n)} = 2^{1 - 1/2^{n+1}}.$ ✓)

**Step:** The exponent $1 - \frac{1}{2^n} \to 1,$ and $2^x$ is continuous, so

$$
\lim_{n\to\infty} a_n = 2^1 = 2.
$$

**Answer:** $\displaystyle\lim_{n\to\infty} a_n = 2.$

---

## Exercise 86

? A sequence $\{a_n\}$ is given by

$$
a_1 = \sqrt 2, \qquad a_{n+1} = \sqrt{2 + a_n}.
$$

Show that $\{a_n\}$ is increasing and bounded above by $3,$ use the Monotone Sequence Theorem to show that $\displaystyle\lim_{n\to\infty} a_n$ exists, and then find the limit.

**Step:** **Step 1: Form a guess.**

$$
\begin{aligned}
a_1 &= \sqrt 2 \approx 1.414, \\
a_2 &= \sqrt{2 + \sqrt 2} \approx 1.848, \\
a_3 &= \sqrt{2 + 1.848} \approx 1.962.
\end{aligned}
$$

The terms are **increasing** and seem to approach $2,$ comfortably below $3.$

**Step:** **Step 2: Prove monotonicity** ($a_{n+1} > a_n$ for all $n \ge 1$).

- _Base case:_ $a_2 = \sqrt{2 + \sqrt 2} > \sqrt 2 = a_1,$ since $2 + \sqrt 2 > 2.$ ✓
- _Hypothesis:_ assume $a_{k+1} > a_k$ for some $k \ge 1.$
- _Step:_ rebuild the rule $\sqrt{2 + (\cdot)}$:

$$
a_{k+1} > a_k \;\Rightarrow\; 2 + a_{k+1} > 2 + a_k \;\Rightarrow\; \sqrt{2 + a_{k+1}} > \sqrt{2 + a_k},
$$

that is, $a_{k+2} > a_{k+1}.$ ✓ (Square roots keep the direction because $\sqrt x$ is increasing.)

By induction, the sequence is increasing.

**Step:** **Step 3: Prove boundedness** ($a_n \le 3$ for all $n \ge 1$).

- _Base case:_ $a_1 = \sqrt 2 \approx 1.414 \le 3.$ ✓
- _Hypothesis:_ assume $a_k \le 3$ for some $k \ge 1.$
- _Step:_ rebuild the rule:

$$
a_k \le 3 \;\Rightarrow\; 2 + a_k \le 5 \;\Rightarrow\; \sqrt{2 + a_k} \le \sqrt 5 < 3,
$$

that is, $a_{k+1} \le 3.$ ✓

Since the sequence is increasing, $a_n \ge a_1 = \sqrt 2.$ So $\sqrt 2 \le a_n \le 3.$

**Step:** **Step 4: Apply the MST.** $\{a_n\}$ is increasing (Step 2) and bounded (Step 3), so by the Monotone Sequence Theorem it converges to some limit $L.$

**Step:** **Step 5: Solve for $L$.** Since $a_n \to L,$ also $a_{n+1} \to L.$ Take limits of both sides of $a_{n+1} = \sqrt{2 + a_n}$:

$$
L = \sqrt{2 + L} \;\Longrightarrow\; L^2 = 2 + L \;\Longrightarrow\; L^2 - L - 2 = 0 \;\Longrightarrow\; (L - 2)(L + 1) = 0.
$$

So $L = 2$ or $L = -1.$ Every term satisfies $a_n \ge \sqrt 2 > 0,$ so we reject $L = -1.$

**Answer:** The limit exists and $\displaystyle\lim_{n\to\infty} a_n = 2.$

---

## Exercise 87

? Show that the sequence defined by

$$
a_1 = 1, \qquad a_{n+1} = 3 - \frac{1}{a_n}
$$

is increasing and $a_n < 3$ for all $n.$ Deduce that $\{a_n\}$ is convergent and find its limit.

**Step:** **Step 1: Form a guess.**

$$
a_1 = 1, \quad a_2 = 3 - 1 = 2, \quad a_3 = 3 - \tfrac 1 2 = 2.5, \quad a_4 = 3 - \tfrac{1}{2.5} = 2.6, \quad a_5 \approx 2.615.
$$

The terms are **increasing** and level off a little above $2.6,$ below $3.$

**Step:** **Step 2: Prove monotonicity.** Taking reciprocals reverses an inequality only when both sides are **positive**, so we carry positivity along. Prove $1 \le a_n < a_{n+1}$ for all $n \ge 1.$

- _Base case:_ $1 \le a_1 = 1 < 2 = a_2.$ ✓
- _Hypothesis:_ assume $1 \le a_k < a_{k+1}$ for some $k \ge 1.$
- _Step:_ First, $a_{k+1} > a_k \ge 1,$ so $a_{k+1} \ge 1.$ Now rebuild the rule $3 - \frac{1}{(\cdot)}$. Both terms are positive, so taking reciprocals flips the inequality, and negating flips it back:

$$
a_{k+1} > a_k \;\Rightarrow\; \frac{1}{a_{k+1}} < \frac{1}{a_k} \;\Rightarrow\; 3 - \frac{1}{a_{k+1}} > 3 - \frac{1}{a_k},
$$

that is, $a_{k+2} > a_{k+1}.$ Together: $1 \le a_{k+1} < a_{k+2}.$ ✓

By induction, the sequence is increasing (and every term is at least $1$).

**Step:** **Step 3: Prove boundedness** ($a_n < 3$ for all $n \ge 1$).

- _Base case:_ $a_1 = 1 < 3.$ ✓
- _Hypothesis:_ assume $a_k < 3$ for some $k \ge 1.$
- _Step:_ From Step 2, $a_k \ge 1 > 0,$ so $\frac{1}{a_k} > 0$ and

$$
a_{k+1} = 3 - \frac{1}{a_k} < 3.
$$

✓

Together with Step 2: $1 \le a_n < 3.$

**Step:** **Step 4: Apply the MST.** $\{a_n\}$ is increasing (Step 2) and bounded (Step 3), so by the Monotone Sequence Theorem it converges to some limit $L.$

**Step:** **Step 5: Solve for $L$.** Take limits of both sides of $a_{n+1} = 3 - \frac{1}{a_n}$:

$$
L = 3 - \frac 1 L \;\Longrightarrow\; L^2 = 3L - 1 \;\Longrightarrow\; L^2 - 3L + 1 = 0 \;\Longrightarrow\; L = \frac{3 \pm \sqrt 5}{2}.
$$

The two roots are $\frac{3 + \sqrt 5}{2} \approx 2.618$ and $\frac{3 - \sqrt 5}{2} \approx 0.382.$ Every term satisfies $a_n \ge 1,$ so $L \ge 1,$ and we reject $\frac{3 - \sqrt 5}{2}.$ This matches the guess: the terms were creeping up past $2.6.$

**Answer:** Convergent, with $\displaystyle\lim_{n\to\infty} a_n = \frac{3 + \sqrt 5}{2}.$

---

## Exercise 88

? Show that the sequence defined by

$$
a_1 = 2, \qquad a_{n+1} = \frac{1}{3 - a_n}
$$

satisfies $0 < a_n \le 2$ and is decreasing. Deduce that the sequence is convergent and find its limit.

**Step:** **Step 1: Form a guess.**

$$
a_1 = 2, \quad a_2 = \frac{1}{3 - 2} = 1, \quad a_3 = \frac{1}{3 - 1} = 0.5, \quad a_4 = \frac{1}{2.5} = 0.4, \quad a_5 = \frac{1}{2.6} \approx 0.385.
$$

The terms are **decreasing**, stay positive, and level off a bit below $0.4.$

**Step:** **Step 2: Prove monotonicity.** To flip a reciprocal safely we need $3 - a_n > 0,$ so we carry the bound $a_n \le 2$ along. Prove $a_{n+1} < a_n \le 2$ for all $n \ge 1.$

- _Base case:_ $a_2 = 1 < 2 = a_1 \le 2.$ ✓
- _Hypothesis:_ assume $a_{k+1} < a_k \le 2$ for some $k \ge 1.$
- _Step:_ First, $a_{k+1} < a_k \le 2,$ so $a_{k+1} \le 2.$ Now rebuild the rule $\frac{1}{3 - (\cdot)}$:

$$
a_{k+1} < a_k \;\Rightarrow\; -a_{k+1} > -a_k \;\Rightarrow\; 3 - a_{k+1} > 3 - a_k \ge 1.
$$

Both sides are positive, so taking reciprocals flips the inequality:

$$
\frac{1}{3 - a_{k+1}} < \frac{1}{3 - a_k},
$$

that is, $a_{k+2} < a_{k+1}.$ Together: $a_{k+2} < a_{k+1} \le 2.$ ✓

By induction, the sequence is decreasing (and every term is at most $2$).

**Step:** **Step 3: Prove boundedness** ($0 < a_n \le 2$ for all $n \ge 1$). The upper bound comes free from Step 2: a decreasing sequence never exceeds its first term, $a_1 = 2.$ For the lower bound:

- _Base case:_ $a_1 = 2 > 0.$ ✓
- _Hypothesis:_ assume $0 < a_k \le 2$ for some $k \ge 1.$
- _Step:_ $a_k \le 2 \Rightarrow 3 - a_k \ge 1 > 0,$ so

$$
a_{k+1} = \frac{1}{3 - a_k} > 0.
$$

✓

So $0 < a_n \le 2.$

**Step:** **Step 4: Apply the MST.** $\{a_n\}$ is decreasing (Step 2) and bounded (Step 3), so by the Monotone Sequence Theorem it converges to some limit $L.$

**Step:** **Step 5: Solve for $L$.** Take limits of both sides of $a_{n+1} = \frac{1}{3 - a_n}$:

$$
L = \frac{1}{3 - L} \;\Longrightarrow\; L(3 - L) = 1 \;\Longrightarrow\; L^2 - 3L + 1 = 0 \;\Longrightarrow\; L = \frac{3 \pm \sqrt 5}{2}.
$$

The two roots are $\frac{3 + \sqrt 5}{2} \approx 2.618$ and $\frac{3 - \sqrt 5}{2} \approx 0.382.$ Every term satisfies $a_n \le 2,$ so $L \le 2,$ and we reject $\frac{3 + \sqrt 5}{2}.$ This matches the guess of a limit a bit below $0.4.$

**Answer:** Convergent, with $\displaystyle\lim_{n\to\infty} a_n = \frac{3 - \sqrt 5}{2}.$

---

## Exercise 89(a)

? Fibonacci posed the following problem: suppose that rabbits live forever and that every month each pair produces a new pair, which becomes productive at age $2$ months. If we start with one newborn pair, how many pairs of rabbits will we have in the $n$th month? Show that the answer is $f_n,$ where $\{f_n\}$ is the Fibonacci sequence $f_1 = f_2 = 1,$ $f_n = f_{n-1} + f_{n-2}.$

**Step:** Let $a_n$ be the number of pairs in month $n.$ In month $1$ there is one newborn pair, and in month $2$ it is still too young to breed. So $a_1 = a_2 = 1.$

**Step:** In month $n,$ every pair from last month is still alive: that's $a_{n-1}$ pairs. On top of that, every pair that is at least $2$ months old produces one new pair. Those are exactly the pairs that were already alive two months ago: $a_{n-2}$ of them.

**Step:** So $a_n = a_{n-1} + a_{n-2}$ with $a_1 = a_2 = 1.$ That is the same starting values and the same rule as the Fibonacci sequence, so $a_n = f_n.$

---

## Exercise 89(b)

? Let $a_n = \dfrac{f_{n+1}}{f_n}$ and show that $a_{n-1} = 1 + \dfrac{1}{a_{n-2}}.$ Assuming that $\{a_n\}$ is convergent, find its limit.

**Step:** Start from the definition and use the Fibonacci rule $f_n = f_{n-1} + f_{n-2}$ on the top:

$$
a_{n-1} = \frac{f_n}{f_{n-1}} = \frac{f_{n-1} + f_{n-2}}{f_{n-1}} = 1 + \frac{f_{n-2}}{f_{n-1}}.
$$

**Step:** The last fraction is the reciprocal of $a_{n-2} = \frac{f_{n-1}}{f_{n-2}}$:

$$
a_{n-1} = 1 + \frac{1}{f_{n-1}/f_{n-2}} = 1 + \frac{1}{a_{n-2}}.
$$

**Step:** We're told the sequence converges, so let $L = \lim a_n.$ Then $a_{n-1} \to L$ and $a_{n-2} \to L$ too. Take limits of both sides:

$$
L = 1 + \frac 1 L \;\Longrightarrow\; L^2 = L + 1 \;\Longrightarrow\; L^2 - L - 1 = 0 \;\Longrightarrow\; L = \frac{1 \pm \sqrt 5}{2}.
$$

**Step:** Every $a_n$ is a ratio of positive numbers, so $L \ge 0.$ Reject the negative root $\frac{1 - \sqrt 5}{2}.$

**Answer:** $\displaystyle\lim_{n\to\infty} a_n = \frac{1 + \sqrt 5}{2}$ (the golden ratio).

---

## Exercise 91

? Find the limit

$$
\lim_{n\to\infty} \frac{n^5}{n!}.
$$

**Step:** A factorial eventually beats any power. To make that precise, for $n \ge 6$ split off the first six factors of $n!$:

$$
n! = n(n-1)(n-2)(n-3)(n-4)(n-5) \cdot (n - 6)!.
$$

**Step:** Since $(n - 6)! \ge 1,$ dropping it can only make the fraction bigger. Cancel one $n$:

$$
0 < \frac{n^5}{n!} \le \frac{n^5}{n(n-1)(n-2)(n-3)(n-4)(n-5)} = \frac{n^4}{(n-1)(n-2)(n-3)(n-4)(n-5)}.
$$

**Step:** The right side has degree $4$ on top and degree $5$ on the bottom, so it goes to $0.$ By the **Squeeze Theorem**, $\frac{n^5}{n!} \to 0.$

**Answer:** $\displaystyle\lim_{n\to\infty} \frac{n^5}{n!} = 0.$

---

## Wrap-Up

You've worked through every Section 11.1 exercise. The patterns to take away:

- **Rational expressions:** divide by the highest power in the denominator.
- **Powers:** $r^n \to 0$ when $|r| < 1$ and blows up when $r > 1.$
- **Wiggles and alternating signs:** trap them with the **Squeeze Theorem** or the **Absolute Value Theorem**.
- **$\ln,$ $e^x,$ and forms like $1^\infty$ or $\infty^0$:** switch to $f(x),$ take logs if needed, and use **L'Hôpital**.
- **Divergence:** assume a limit $L$ and reach a contradiction, or bound the terms below by something that goes to $\infty.$
- **Recursive sequences:** guess → prove monotonic → prove bounded → MST → solve for $L$ (and reject extraneous roots).

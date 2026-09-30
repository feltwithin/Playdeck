# Sequences Showdown

Section 11.1 — **Converge or diverge?** and **Monotonic and bounded?**

30 rapid-fire questions from Exercises 39–62 and 78–83. Spot the tool, trust your instincts, answer fast.

---

# Exercise 39

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{n^2}{\sqrt{n^3 + 4n}}
$$

1. Converges to $0$
2. Converges to $1$
3. Diverges (to $\infty$) {correct}
4. Converges to $4$

**Explain:** Divide top and bottom by $n^{3/2}$: $a_n = \dfrac{\sqrt n}{\sqrt{1 + 4/n^2}}.$ The bottom goes to $1$ while $\sqrt n \to \infty.$

---

# Exercise 40

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = e^{2n/(n + 2)}
$$

1. Converges to $e$
2. Converges to $e^2$ {correct}
3. Converges to $1$
4. Diverges (to $\infty$)

**Explain:** The exponent $\dfrac{2n}{n+2} = \dfrac{2}{1 + 2/n} \to 2,$ and $e^x$ is continuous, so $a_n \to e^2.$

---

# Exercise 41

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{(-1)^n}{2\sqrt n}
$$

1. Converges to $0$ {correct}
2. Converges to $\frac 1 2$
3. Diverges (the sign keeps flipping)
4. Converges to $-\frac 1 2$

**Explain:** $|a_n| = \dfrac{1}{2\sqrt n} \to 0,$ so by the **Absolute Value Theorem**, $a_n \to 0.$ A flipping sign doesn't matter when the size shrinks to $0.$

---

# Exercise 42

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{(-1)^{n+1}\, n}{n + \sqrt n}
$$

1. Converges to $0$
2. Converges to $1$
3. Converges to $-1$
4. Diverges {correct}

**Explain:** The size $\dfrac{n}{n + \sqrt n} \to 1,$ so odd terms approach $1$ and even terms approach $-1.$ No single limit. (The Absolute Value Theorem only helps when $|a_n| \to 0.$)

---

# Exercise 43

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{(2n - 1)!}{(2n + 1)!}
$$

1. Converges to $1$
2. Converges to $0$ {correct}
3. Converges to $\frac 1 4$
4. Diverges (to $\infty$)

**Explain:** $(2n+1)! = (2n+1)(2n)(2n-1)!,$ so $a_n = \dfrac{1}{(2n+1)(2n)} \to 0.$

---

# Exercise 44

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{\ln n}{\ln(2n)}
$$

1. Converges to $\frac 1 2$
2. Converges to $\ln 2$
3. Converges to $1$ {correct}
4. Converges to $0$

**Explain:** $\ln(2n) = \ln 2 + \ln n,$ so $a_n = \dfrac{1}{\frac{\ln 2}{\ln n} + 1} \to \dfrac{1}{0 + 1} = 1.$

---

# Exercise 45

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \sin n
$$

1. Converges to $0$
2. Converges, since it is bounded
3. Converges to $1$
4. Diverges {correct}

**Explain:** The terms stay in $[-1, 1],$ but bounded is **not** enough: they keep wandering over the whole interval and never settle on one number.

---

# Exercise 46

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{\tan^{-1} n}{n}
$$

1. Converges to $\frac \pi 2$
2. Diverges
3. Converges to $0$ {correct}
4. Converges to $1$

**Explain:** The top approaches $\frac \pi 2$ (a finite number) while the bottom $n \to \infty,$ so the fraction goes to $0.$

---

# Exercise 47

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = n^2 e^{-n}
$$

1. Converges to $0$ {correct}
2. Converges to $2$
3. Diverges (to $\infty$)
4. Converges to $1$

**Explain:** Write it as $\dfrac{x^2}{e^x}$ and apply L'Hôpital twice: $\dfrac{2x}{e^x} \to \dfrac{2}{e^x} \to 0.$ Exponentials beat powers.

---

# Exercise 48

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \ln(n + 1) - \ln n
$$

1. Diverges ($\infty - \infty$)
2. Converges to $1$
3. Converges to $\ln 2$
4. Converges to $0$ {correct}

**Explain:** Combine the logs: $a_n = \ln\left(1 + \frac 1 n\right) \to \ln 1 = 0.$

---

# Exercise 49

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{\cos^2 n}{2^n}
$$

1. Diverges (cosine oscillates)
2. Converges to $0$ {correct}
3. Converges to $\frac 1 2$
4. Converges to $1$

**Explain:** $0 \le \dfrac{\cos^2 n}{2^n} \le \dfrac{1}{2^n} \to 0,$ so the **Squeeze Theorem** gives $a_n \to 0.$

---

# Exercise 50

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \sqrt[n]{2^{1 + 3n}}
$$

1. Converges to $2$
2. Converges to $6$
3. Converges to $8$ {correct}
4. Diverges (to $\infty$)

**Explain:** $a_n = \left(2 \cdot 2^{3n}\right)^{1/n} = 8 \cdot 2^{1/n},$ and $2^{1/n} \to 2^0 = 1.$ So $a_n \to 8.$

---

# Exercise 51

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = n \sin\left(\frac 1 n\right)
$$

1. Converges to $1$ {correct}
2. Converges to $0$
3. Diverges (to $\infty$)
4. Diverges (it oscillates)

**Explain:** Rewrite as $\dfrac{\sin(1/n)}{1/n}$ and let $t = \frac 1 n \to 0^+$: $\dfrac{\sin t}{t} \to 1.$

---

# Exercise 52

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = 2^{-n} \cos n\pi
$$

1. Diverges (the sign keeps flipping)
2. Converges to $-1$
3. Converges to $\frac 1 2$
4. Converges to $0$ {correct}

**Explain:** $\cos n\pi = (-1)^n,$ so $|a_n| = \left(\frac 1 2\right)^n \to 0.$ By the **Absolute Value Theorem**, $a_n \to 0.$

---

# Exercise 53

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \left(1 + \frac 2 n\right)^n
$$

1. Converges to $1$
2. Converges to $e$
3. Converges to $e^2$ {correct}
4. Diverges (to $\infty$)

**Explain:** A $1^\infty$ form. Take logs: $\ln y = \dfrac{\ln(1 + 2/x)}{1/x} \overset{H}{\to} 2,$ so $y \to e^2.$ (Not $1$: the exponent grows as fast as the base shrinks toward $1.$)

---

# Exercise 54

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = n^{1/n}
$$

1. Converges to $0$
2. Converges to $1$ {correct}
3. Converges to $e$
4. Diverges (to $\infty$)

**Explain:** An $\infty^0$ form. Take logs: $\ln y = \dfrac{\ln x}{x} \overset{H}{\to} 0,$ so $y \to e^0 = 1.$

---

# Exercise 55

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \ln(2n^2 + 1) - \ln(n^2 + 1)
$$

1. Converges to $\ln 2$ {correct}
2. Converges to $0$
3. Converges to $2$
4. Diverges ($\infty - \infty$)

**Explain:** Combine: $a_n = \ln\left(\dfrac{2 + 1/n^2}{1 + 1/n^2}\right).$ The inside goes to $2,$ so $a_n \to \ln 2.$

---

# Exercise 56

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{(\ln n)^2}{n}
$$

1. Diverges (to $\infty$)
2. Converges to $1$
3. Converges to $2$
4. Converges to $0$ {correct}

**Explain:** L'Hôpital twice: $\dfrac{(\ln x)^2}{x} \to \dfrac{2\ln x}{x} \to \dfrac{2}{x} \to 0.$ Any power of $\ln n$ loses to $n.$

---

# Exercise 57

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \arctan(\ln n)
$$

1. Converges to $0$
2. Converges to $\frac \pi 4$
3. Converges to $\frac \pi 2$ {correct}
4. Diverges (to $\infty$)

**Explain:** $\ln n \to \infty,$ and $\arctan$ approaches its horizontal asymptote $\frac \pi 2$ as its input grows.

---

# Exercise 58

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = n - \sqrt{n + 1}\,\sqrt{n + 3}
$$

1. Converges to $0$
2. Converges to $-2$ {correct}
3. Converges to $-4$
4. Diverges ($\infty - \infty$)

**Explain:** Multiply by the conjugate: $a_n = \dfrac{-4n - 3}{n + \sqrt{n^2 + 4n + 3}}.$ Divide by $n$: $a_n \to \dfrac{-4}{1 + 1} = -2.$

---

# Exercise 59

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
\{0, 1, 0, 0, 1, 0, 0, 0, 1, \ldots\}
$$

1. Converges to $0$
2. Converges to $1$
3. Diverges {correct}
4. Converges to $\frac 1 2$

**Explain:** The $0$s get longer, but a $1$ **always** shows up again. The terms never stay close to $0$ (or to anything else).

---

# Exercise 60

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
\left\{\frac 1 1, \frac 1 3, \frac 1 2, \frac 1 4, \frac 1 3, \frac 1 5, \frac 1 4, \frac 1 6, \ldots\right\}
$$

1. Converges to $0$ {correct}
2. Diverges (it isn't monotonic)
3. Converges to $1$
4. Converges to $\frac 1 2$

**Explain:** Odd terms are $\frac 1 n$ and even terms are $\frac{1}{n+2}.$ Both go to $0,$ so the whole sequence does. Converging doesn't require being monotonic.

---

# Exercise 61

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{n!}{2^n}
$$

1. Converges to $0$
2. Converges to $\frac 1 2$
3. Converges to $1$
4. Diverges (to $\infty$) {correct}

**Explain:** $a_n = \frac 1 2 \cdot \frac 2 2 \cdot \frac 3 2 \cdots \frac n 2 \ge \frac 1 2 \cdot \frac n 2 = \frac n 4 \to \infty.$ Factorials beat exponentials.

---

# Exercise 62

## Converge or diverge?

? Does the sequence converge or diverge? If it converges, to what?

$$
a_n = \frac{(-3)^n}{n!}
$$

1. Diverges (the sign keeps flipping)
2. Converges to $0$ {correct}
3. Diverges ($|a_n| \to \infty$)
4. Converges to $-3$

**Explain:** $|a_n| = \dfrac{3^n}{n!} \le \dfrac 3 1 \cdot \dfrac 3 2 \cdot \dfrac 3 n = \dfrac{27}{2n} \to 0.$ Squeeze, then the **Absolute Value Theorem**: $a_n \to 0.$

---

# Exercise 78

## Monotonic and bounded?

? Increasing, decreasing, or not monotonic? Bounded?

$$
a_n = \cos n
$$

1. Increasing; bounded
2. Decreasing; bounded
3. Not monotonic; bounded {correct}
4. Not monotonic; not bounded

**Explain:** $\cos n \approx 0.54, -0.42, -0.99, -0.65, 0.28, \ldots$ goes down then up, and $-1 \le \cos n \le 1$ always.

---

# Exercise 79

## Monotonic and bounded?

? Increasing, decreasing, or not monotonic? Bounded?

$$
a_n = \frac{1}{2n + 3}
$$

1. Decreasing; bounded {correct}
2. Increasing; bounded
3. Decreasing; not bounded
4. Not monotonic; bounded

**Explain:** $a_{n+1} = \dfrac{1}{2n + 5} < \dfrac{1}{2n + 3} = a_n,$ so it decreases. And $0 < a_n \le a_1 = \frac 1 5.$

---

# Exercise 80

## Monotonic and bounded?

? Increasing, decreasing, or not monotonic? Bounded?

$$
a_n = \frac{1 - n}{2 + n}
$$

1. Increasing; bounded
2. Decreasing; not bounded
3. Not monotonic; bounded
4. Decreasing; bounded {correct}

**Explain:** $a_n > a_{n+1}$ simplifies to $3 > 0,$ always true, so it decreases. It starts at $a_1 = 0$ and stays above its limit $-1$: $-1 < a_n \le 0.$

---

# Exercise 81

## Monotonic and bounded?

? Increasing, decreasing, or not monotonic? Bounded?

$$
a_n = n(-1)^n
$$

1. Increasing; not bounded
2. Not monotonic; not bounded {correct}
3. Not monotonic; bounded
4. Decreasing; not bounded

**Explain:** The terms $-1, 2, -3, 4, -5, \ldots$ flip sign, and their sizes $|a_n| = n$ grow without bound.

---

# Exercise 82

## Monotonic and bounded?

? Increasing, decreasing, or not monotonic? Bounded?

$$
a_n = 2 + \frac{(-1)^n}{n}
$$

1. Decreasing; bounded
2. Not monotonic; not bounded
3. Not monotonic; bounded {correct}
4. Increasing; bounded

**Explain:** The terms $1, \; 2\tfrac 1 2, \; 1\tfrac 2 3, \; 2\tfrac 1 4, \ldots$ go up then down, and they stay between $a_1 = 1$ and $a_2 = \frac 5 2.$

---

# Exercise 83

## Monotonic and bounded?

? Increasing, decreasing, or not monotonic? Bounded?

$$
a_n = 3 - 2ne^{-n}
$$

1. Increasing; bounded {correct}
2. Decreasing; bounded
3. Increasing; not bounded
4. Not monotonic; bounded

**Explain:** With $f(x) = 3 - 2xe^{-x},$ $f'(x) = 2e^{-x}(x - 1) > 0$ for $x > 1,$ so it increases. And $3 - \frac 2 e \le a_n < 3.$

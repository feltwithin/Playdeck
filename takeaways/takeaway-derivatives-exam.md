## Welcome

This is the **exam practice** set for Chapter 3 (Differentiation), drawn from the Chapter 2 Review in Stewart's *Calculus* (8th ed.), pages 196–199. It mixes everything, the way an exam does, so the first job on each card is to **recognise** which tool applies.

- **True–False quiz** (Review TF #1–15): decide, then read why. One counterexample makes a statement false.
- **Exercises** (a selection of Review #1–91): the definition, every differentiation rule, implicit differentiation, tangent lines, motion, linear approximation, and limits that are secretly derivatives.

You need the whole Chapter 3 series, **Derivatives, Parts 1–5**.

**How the cards work.** Typed cards: enter the answer (any equivalent form), and the explanation appears after you submit. Cards with steps: try them on paper first, then reveal one step at a time. Bracket function arguments when typing: `\sin(x)\cos(y)`.

---

## True–False: How to Decide

Exam True–False questions on derivatives test whether you know **what each rule says, exactly**. Before deciding, ask:

1. **Which rule** is being quoted? Write the true rule next to the statement and compare.
2. Differentiable ⇒ continuous, **not** the other way round.
3. Watch the **chain rule**: is the outer derivative evaluated at the inner function, and is the inner derivative there?
4. Notation: $\frac{d^2y}{dx^2}$ is the derivative of $\frac{dy}{dx}$, not its square.

To show a statement is **false**, one counterexample is enough.

---

## Check: True–False (The Rules)

? **From Stewart Chapter 2 Review, True–False #1–4.** Decide each statement. ($f$ and $g$ are differentiable in #2–4.)

**Choose:**
| | Statement | |
|---|---|---|
| 1 | If $f$ is continuous at $a$, then $f$ is differentiable at $a$. | [[True / False {correct}]] |
| 2 | $\dfrac{d}{dx}[f(x) + g(x)] = f'(x) + g'(x)$ | [[True {correct} / False]] |
| 3 | $\dfrac{d}{dx}[f(x)g(x)] = f'(x)g'(x)$ | [[True / False {correct}]] |
| 4 | $\dfrac{d}{dx}[f(g(x))] = f'(g(x))\,g'(x)$ | [[True {correct} / False]] |

**Explain:** **#1 False:** $\lvert x\rvert$ is continuous at $0$ but has a corner. **#2 True:** the sum rule. **#3 False:** the product rule is $f'g + fg'$; e.g. $f = g = x$ gives $(x^2)' = 2x$, but $f'g' = 1$. **#4 True:** the chain rule.

---

## Check: True–False (Chains and Notation)

? **From Stewart Chapter 2 Review, True–False #5–8.** Decide each statement. ($f$ is differentiable in #5–6.)

**Choose:**
| | Statement | |
|---|---|---|
| 5 | $\dfrac{d}{dx}\sqrt{f(x)} = \dfrac{f'(x)}{2\sqrt{f(x)}}$ | [[True {correct} / False]] |
| 6 | $\dfrac{d}{dx}f(\sqrt x) = \dfrac{f'(x)}{2\sqrt x}$ | [[True / False {correct}]] |
| 7 | $\dfrac{d}{dx}\lvert x^2 + x\rvert = \lvert 2x + 1\rvert$ | [[True / False {correct}]] |
| 8 | If $f'(r)$ exists, then $\lim_{x\to r}f(x) = f(r)$. | [[True {correct} / False]] |

**Explain:** **#5 True:** outer $\sqrt{\cdot}$, inner $f$. **#6 False:** the outer derivative must be taken **at the inner function**: $\frac{f'(\sqrt x)}{2\sqrt x}$. **#7 False:** for $-1 < x < 0$, $x^2 + x < 0$, so $\lvert x^2 + x\rvert = -(x^2 + x)$ has derivative $-(2x + 1)$, which is negative for $-\frac12 < x < 0$, while $\lvert 2x + 1\rvert$ is never negative. **#8 True:** differentiable ⇒ continuous.

---

## Check: True–False (Values and Tangents)

? **From Stewart Chapter 2 Review, True–False #9–12.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 9 | If $g(x) = x^5$, then $\displaystyle\lim_{x\to2}\frac{g(x) - g(2)}{x - 2} = 80$. | [[True {correct} / False]] |
| 10 | $\dfrac{d^2y}{dx^2} = \left(\dfrac{dy}{dx}\right)^2$ | [[True / False {correct}]] |
| 11 | An equation of the tangent line to the parabola $y = x^2$ at $(-2, 4)$ is $y - 4 = 2x(x + 2)$. | [[True / False {correct}]] |
| 12 | $\dfrac{d}{dx}(\tan^2x) = \dfrac{d}{dx}(\sec^2x)$ | [[True {correct} / False]] |

**Explain:** **#9 True:** the limit is $g'(2) = 5\cdot2^4 = 80$. **#10 False:** for $y = x^2$, $y'' = 2$ but $(y')^2 = 4x^2$. **#11 False:** that is not even a line; the slope must be the **number** $f'(-2) = -4$: $y - 4 = -4(x + 2)$. **#12 True:** $\sec^2x = 1 + \tan^2x$, so the two functions differ by a constant and have the same derivative.

---

## Check: True–False (Polynomials)

? **From Stewart Chapter 2 Review, True–False #13–15.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 13 | The derivative of a polynomial is a polynomial. | [[True {correct} / False]] |
| 14 | The derivative of a rational function is a rational function. | [[True {correct} / False]] |
| 15 | If $f(x) = (x^6 - x^4)^5$, then $f^{(31)}(x) = 0$. | [[True {correct} / False]] |

**Explain:** **#13 True:** the power rule lowers each degree by one. **#14 True:** by the quotient rule, $\left(\frac pq\right)' = \frac{p'q - pq'}{q^2}$ is again polynomial over polynomial. **#15 True:** $f$ is a polynomial of degree $30$; each derivative lowers the degree by one, so $f^{(30)}$ is a constant and $f^{(31)} = 0$.

---

## Part 1: From the Definition

**From first principles** means: use $f'(x) = \lim_{h\to0}\frac{f(x + h) - f(x)}{h}$ (combine fractions, rationalise roots, cancel $h$). And a limit of the shape $\lim\frac{f(a + h) - f(a)}{h}$ or $\lim\frac{f(x) - f(a)}{x - a}$ **is** a derivative: name $f$ and $a$, then use the rules.

---

## Review Exercise 1

? **From Stewart Chapter 2 Review #1.** The displacement (in metres) of an object moving in a straight line is given by $s = 1 + 2t + \frac14t^2$, where $t$ is measured in seconds. (b) Find the instantaneous velocity when $t = 1$, in m/s.

**Answer:** $2.5$

**Explain:** $v = s' = 2 + \frac12t$, so $v(1) = 2.5$ m/s. Part (a), the average velocities on $[1, 3]$, $[1, 2]$, $[1, 1.5]$, $[1, 1.1]$, are $3$, $2.75$, $2.625$, $2.525$ m/s: they close in on $2.5$ as the interval shrinks.

---

## Review Exercise 6

? **From Stewart Chapter 2 Review #6.** Find a function $f$ and a number $a$ such that $\displaystyle\lim_{h\to0}\frac{(2 + h)^6 - 64}{h} = f'(a)$.

1. $f(x) = x^6$, $a = 2$
2. $f(x) = x^6 - 64$, $a = 0$
3. $f(x) = (2 + x)^6$, $a = 2$
4. $f(x) = x^6$, $a = 64$
5. $f(x) = 6x^5$, $a = 2$

**Correct:** 1
**Explain:** Match $\lim_{h\to0}\frac{f(a + h) - f(a)}{h}$: $a = 2$ and $f(2) = 64 = 2^6$, so $f(x) = x^6$. (Option 3 also works with $a = 0$, not with $a = 2$.) The value is $6\cdot2^5 = 192$.

---

## Review Exercise 10

? **From Stewart Chapter 2 Review #10.** Find $f'(x)$ from first principles for $f(x) = \dfrac{4 - x}{3 + x}$.

**Answer:** $-\frac{7}{(3 + x)^2}$

**Explain:** $\frac{4 - x - h}{3 + x + h} - \frac{4 - x}{3 + x} = \frac{(4 - x - h)(3 + x) - (4 - x)(3 + x + h)}{(3 + x + h)(3 + x)}$. The top simplifies to $-h(3 + x) - h(4 - x) = -7h$. Divide by $h$ and let $h \to 0$: $-\frac{7}{(3 + x)^2}$.

---

## Review Exercise 12

? **From Stewart Chapter 2 Review #12.** Find $f'(x)$ from first principles for $f(x) = \sqrt{3 - 5x}$.

**Answer:** $-\frac{5}{2\sqrt{3 - 5x}}$

**Explain:** $\frac{\sqrt{3 - 5x - 5h} - \sqrt{3 - 5x}}{h}$; multiply by the conjugate: the top becomes $-5h$. So the quotient is $\frac{-5}{\sqrt{3 - 5x - 5h} + \sqrt{3 - 5x}} \to -\frac{5}{2\sqrt{3 - 5x}}$. Domain of $f$: $x \le \frac35$; of $f'$: $x < \frac35$.

---

## Review Exercise 87

? **From Stewart Chapter 2 Review #87.** Evaluate $\displaystyle\lim_{h\to0}\frac{\sqrt[4]{16 + h} - 2}{h}$ by first recognising it as a derivative.

**Answer:** $\frac{1}{32}$

**Explain:** It is $f'(16)$ for $f(x) = x^{1/4}$, since $\sqrt[4]{16} = 2$. $f'(x) = \frac14x^{-3/4}$, so $f'(16) = \frac14\cdot\frac18 = \frac{1}{32}$.

---

## Review Exercise 88

? **From Stewart Chapter 2 Review #88.** Evaluate $\displaystyle\lim_{\theta\to\pi/3}\frac{\cos\theta - 0.5}{\theta - \pi/3}$ by first recognising it as a derivative.

**Answer:** $-\frac{\sqrt3}{2}$

**Explain:** It is $f'\!\left(\frac\pi3\right)$ for $f(\theta) = \cos\theta$, since $\cos\frac\pi3 = 0.5$. $f'(\theta) = -\sin\theta$, so the limit is $-\sin\frac\pi3 = -\frac{\sqrt3}{2}$.

---

## Part 2: Calculate $y'$

**Calculate $y'$.** Read the **outermost** operation first: sum → term by term; product or quotient → that rule; a function of something → chain rule. Then work inwards. Rewrite roots and $\frac{1}{x^k}$ as powers first.

---

## Review Exercise 13

? **From Stewart Chapter 2 Review #13.** Calculate $y'$ for $y = (x^2 + x^3)^4$.

**Answer:** $4(x^2 + x^3)^3(2x + 3x^2)$

**Explain:** Chain rule: outer 4th power, inner $x^2 + x^3$ with derivative $2x + 3x^2$.

---

## Review Exercise 16

? **From Stewart Chapter 2 Review #16.** Calculate $y'$ for $y = \dfrac{\tan x}{1 + \cos x}$.

**Answer:** $\frac{\sec^2(x)(1 + \cos(x)) + \tan(x)\sin(x)}{(1 + \cos(x))^2}$

**Explain:** Quotient rule: $\frac{\sec^2x(1 + \cos x) - \tan x(-\sin x)}{(1 + \cos x)^2}$.

---

## Review Exercise 17

? **From Stewart Chapter 2 Review #17.** Calculate $y'$ for $y = x^2\sin\pi x$.

**Answer:** $2x\sin(\pi x) + \pi x^2\cos(\pi x)$

**Explain:** Product rule, with the chain rule on $\sin\pi x$: $2x\sin\pi x + x^2\cdot\pi\cos\pi x$.

---

## Review Exercise 21

? **From Stewart Chapter 2 Review #21.** Calculate $y'$ for $y = \tan\sqrt{1 - x}$.

**Answer:** $-\frac{\sec^2(\sqrt{1 - x})}{2\sqrt{1 - x}}$

**Explain:** Layers: $\tan$, $\sqrt{\cdot}$, $1 - x$. Factors: $\sec^2\sqrt{1 - x}$, $\frac{1}{2\sqrt{1 - x}}$, $-1$.

---

## Review Exercise 27

? **From Stewart Chapter 2 Review #27.** Calculate $y'$ for $y = (1 - x^{-1})^{-1}$.

**Answer:** $-\frac{1}{(x - 1)^2}$

**Explain:** Simplify first: $1 - \frac1x = \frac{x - 1}{x}$, so $y = \frac{x}{x - 1}$. Quotient rule: $\frac{(x - 1) - x}{(x - 1)^2} = -\frac{1}{(x - 1)^2}$. (The chain rule directly gives $-(1 - x^{-1})^{-2}x^{-2}$, the same thing.)

---

## Review Exercise 30

? **From Stewart Chapter 2 Review #30.** Calculate $y'$ for $y = \sqrt{\sin\sqrt x}$.

**Answer:** $\frac{\cos(\sqrt{x})}{4\sqrt{x}\sqrt{\sin(\sqrt{x})}}$

**Explain:** Layers: $\sqrt{\cdot}$, $\sin$, $\sqrt{\cdot}$. Factors: $\frac{1}{2\sqrt{\sin\sqrt x}}$, $\cos\sqrt x$, $\frac{1}{2\sqrt x}$.

---

## Review Exercise 33

? **From Stewart Chapter 2 Review #33.** Calculate $y'$ for $y = \sqrt x\cos\sqrt x$.

**Answer:** $\frac{\cos(\sqrt{x})}{2\sqrt{x}} - \frac12\sin(\sqrt{x})$

**Explain:** Product rule: $\frac{1}{2\sqrt x}\cos\sqrt x + \sqrt x\cdot\left(-\sin\sqrt x\cdot\frac{1}{2\sqrt x}\right)$. The $\sqrt x$ cancels in the second term.

---

## Review Exercise 38

? **From Stewart Chapter 2 Review #38.** Calculate $y'$ for $y = \dfrac{(x - 1)(x - 4)}{(x - 2)(x - 3)}$.

**Answer:** $\frac{2(2x - 5)}{(x - 2)^2(x - 3)^2}$

**Explain:** Multiply out: $y = \frac{x^2 - 5x + 4}{x^2 - 5x + 6}$. Quotient rule with both derivatives $2x - 5$: $\frac{(2x - 5)(x^2 - 5x + 6) - (x^2 - 5x + 4)(2x - 5)}{(x^2 - 5x + 6)^2} = \frac{2(2x - 5)}{(x^2 - 5x + 6)^2}$.

---

## Review Exercise 39

? **From Stewart Chapter 2 Review #39.** Calculate $y'$ for $y = \sin\left(\tan\sqrt{1 + x^3}\right)$.

**Answer:** $\frac{3x^2\cos(\tan(\sqrt{1 + x^3}))\sec^2(\sqrt{1 + x^3})}{2\sqrt{1 + x^3}}$

**Explain:** Four layers: $\sin$, $\tan$, $\sqrt{\cdot}$, $1 + x^3$. Factors: $\cos(\tan\sqrt{1 + x^3})$, $\sec^2\sqrt{1 + x^3}$, $\frac{1}{2\sqrt{1 + x^3}}$, $3x^2$.

---

## Part 3: Implicit Curves

**Calculate $y'$** where $y$ is tangled in an equation: differentiate both sides, every $y$-term gets a $y'$, collect, divide.

---

## Review Exercise 23

? **From Stewart Chapter 2 Review #23.** Calculate $y'$ for $xy^4 + x^2y = x + 3y$.

**Answer:** $\frac{1 - y^4 - 2xy}{4xy^3 + x^2 - 3}$

**Explain:** $y^4 + 4xy^3y' + 2xy + x^2y' = 1 + 3y'$. Collect: $y'(4xy^3 + x^2 - 3) = 1 - y^4 - 2xy$.

---

## Review Exercise 26

? **From Stewart Chapter 2 Review #26.** Calculate $y'$ for $x^2\cos y + \sin2y = xy$.

**Answer:** $\frac{y - 2x\cos(y)}{2\cos(2y) - x^2\sin(y) - x}$

**Explain:** $2x\cos y - x^2\sin y\,y' + 2\cos2y\,y' = y + xy'$. Collect: $y'(2\cos2y - x^2\sin y - x) = y - 2x\cos y$.

---

## Review Exercise 29

? **From Stewart Chapter 2 Review #29.** Calculate $y'$ for $\sin(xy) = x^2 - y$.

**Answer:** $\frac{2x - y\cos(xy)}{x\cos(xy) + 1}$

**Explain:** $\cos(xy)(y + xy') = 2x - y'$. Collect: $y'(x\cos(xy) + 1) = 2x - y\cos(xy)$.

---

## Review Exercise 36

? **From Stewart Chapter 2 Review #36.** Calculate $y'$ for $x\tan y = y - 1$.

**Answer:** $\frac{\tan(y)}{1 - x\sec^2(y)}$

**Explain:** $\tan y + x\sec^2y\,y' = y'$. Collect: $y'(1 - x\sec^2y) = \tan y$.

---

## Review Exercise 43

? **From Stewart Chapter 2 Review #43.** Find $y''$ if $x^6 + y^6 = 1$.

**Answer:** $-\frac{5x^4(x^6 + y^6)}{y^{11}}$

**Answer:** $-\frac{5x^4}{y^{11}}$

**Explain:** $6x^5 + 6y^5y' = 0$ gives $y' = -\frac{x^5}{y^5}$. Then $y'' = -\frac{5x^4y^5 - x^5\cdot5y^4y'}{y^{10}} = -\frac{5x^4y + 5x^5\frac{x^5}{y^5}}{y^6} = -\frac{5x^4(y^6 + x^6)}{y^{11}}$. On the curve $x^6 + y^6 = 1$, so $y'' = -\frac{5x^4}{y^{11}}$.

---

## Part 4: Higher Derivatives and Values

---

## Review Exercise 41

? **From Stewart Chapter 2 Review #41.** If $f(t) = \sqrt{4t + 1}$, find $f''(2)$.

**Answer:** $-\frac{4}{27}$

**Explain:** $f' = 2(4t + 1)^{-1/2}$, $f'' = -4(4t + 1)^{-3/2}$. At $t = 2$: $-\frac{4}{9^{3/2}} = -\frac{4}{27}$.

---

## Review Exercise 44

? **From Stewart Chapter 2 Review #44.** Find $f^{(n)}(x)$ if $f(x) = \dfrac{1}{2 - x}$.

1. $\dfrac{(-1)^nn!}{(2 - x)^{n+1}}$
2. $\dfrac{n!}{(2 - x)^{n}}$
3. $\dfrac{(-1)^n}{(2 - x)^{n+1}}$
4. $\dfrac{n!}{(2 - x)^{n+1}}$
5. $\dfrac{n}{(2 - x)^{n+1}}$

**Correct:** 4
**Explain:** $f = (2 - x)^{-1}$; $f' = (2 - x)^{-2}$ (the chain-rule $-1$ cancels the power rule's $-1$); $f'' = 2(2 - x)^{-3}$; $f''' = 6(2 - x)^{-4}$. No sign changes, factorials build up: $f^{(n)} = \frac{n!}{(2 - x)^{n+1}}$. Option 1 is the pattern for $\frac{1}{2 + x}$.

---

## Review Exercise 59

? **From Stewart Chapter 2 Review #59.** Suppose that $f(1) = 2$, $f'(1) = 3$, $f(2) = 1$, $f'(2) = 2$, $g(1) = 3$, $g'(1) = 1$, $g(2) = 1$, $g'(2) = 4$. Fill in the derivatives.

**Choose:**
| | value |
|---|---|
| $S'(1)$ for $S = f + g$ | [[$3$ / $4$ {correct} / $5$ / $6$]] |
| $P'(2)$ for $P = fg$ | [[$6$ {correct} / $8$ / $4$ / $9$]] |
| $Q'(1)$ for $Q = f/g$ | [[$\frac79$ {correct} / $\frac{11}{9}$ / $3$ / $\frac73$]] |
| $C'(2)$ for $C = f(g(x))$ | [[$8$ / $12$ {correct} / $6$ / $3$]] |

**Explain:** $S'(1) = 3 + 1 = 4$. $P'(2) = f'(2)g(2) + f(2)g'(2) = 2 + 4 = 6$. $Q'(1) = \frac{f'(1)g(1) - f(1)g'(1)}{g(1)^2} = \frac{9 - 2}{9} = \frac79$. $C'(2) = f'(g(2))\,g'(2) = f'(1)\cdot4 = 12$; the trap is $f'(2)g'(2) = 8$.

---

## Review Exercises 61–68

? **From Stewart Chapter 2 Review #62, #65, #67.** Find $f'$ in terms of $g'$.

**Choose:**
| $f(x)$ | $f'(x)$ |
|---|---|
| $g(x^2)$ | [[$g'(x^2)$ / $2xg'(x^2)$ {correct} / $2x\,g'(x)$ / $g'(2x)$]] |
| $g(g(x))$ | [[$g'(g(x))\,g'(x)$ {correct} / $[g'(x)]^2$ / $g'(g'(x))$ / $2g(x)g'(x)$]] |
| $g(\sin x)$ | [[$g'(\cos x)$ / $g'(x)\cos x$ / $g'(\sin x)\cos x$ {correct} / $\cos(g(x))\,g'(x)$]] |

**Explain:** Each time: the outer derivative $g'$ **at the inner function**, times the inner derivative. $g(x^2)$: $g'(x^2)\cdot2x$. $g(g(x))$: $g'(g(x))\cdot g'(x)$. $g(\sin x)$: $g'(\sin x)\cdot\cos x$. The last wrong option is the derivative of $\sin(g(x))$ (#66).

---

## Review Exercise 91

? **From Stewart Chapter 2 Review #91.** Find $f'(x)$ if it is known that $\dfrac{d}{dx}[f(2x)] = x^2$.

**Answer:** $\frac{x^2}{8}$

**Explain:** Chain rule: $\frac{d}{dx}f(2x) = 2f'(2x) = x^2$, so $f'(2x) = \frac{x^2}{2}$. Put $u = 2x$, i.e. $x = \frac u2$: $f'(u) = \frac{u^2/4}{2} = \frac{u^2}{8}$.

---

## Part 5: Tangent Lines

Point $(x_0, y_0)$, slope $m = y'(x_0)$: $y = y_0 + m(x - x_0)$. The **normal line** is perpendicular to the tangent: slope $-\frac1m$. Enter lines as $y = mx + b$.

---

## Review Exercise 47

? **From Stewart Chapter 2 Review #47.** Find an equation of the tangent line to $y = 4\sin^2x$ at $\left(\frac\pi6, 1\right)$.

**Answer:** $y = 2\sqrt3x + 1 - \frac{\pi\sqrt3}{3}$

**Explain:** $y' = 8\sin x\cos x$; at $\frac\pi6$: $8\cdot\frac12\cdot\frac{\sqrt3}{2} = 2\sqrt3$. So $y = 1 + 2\sqrt3\left(x - \frac\pi6\right)$.

---

## Review Exercise 49

? **From Stewart Chapter 2 Review #49.** Find the tangent line to $y = \sqrt{1 + 4\sin x}$ at $(0, 1)$. (The book also asks for the normal line.)

**Answer:** $y = 2x + 1$

**Explain:** $y' = \frac{4\cos x}{2\sqrt{1 + 4\sin x}}$; at $0$: $\frac42 = 2$. Tangent: $y = 2x + 1$. Normal: slope $-\frac12$, so $y = -\frac12x + 1$.

---

## Review Exercise 50

? **From Stewart Chapter 2 Review #50.** Find the tangent line to $x^2 + 4xy + y^2 = 13$ at $(2, 1)$. (The book also asks for the normal line.)

**Answer:** $y = -\frac45x + \frac{13}{5}$

**Explain:** Implicitly: $2x + 4(y + xy') + 2yy' = 0$. At $(2, 1)$: $4 + 4 + 8y' + 2y' = 0$, so $y' = -\frac45$. Tangent: $y = 1 - \frac45(x - 2)$. Normal: slope $\frac54$, $y = \frac54x - \frac32$.

---

## Review Exercise 51

? **From Stewart Chapter 2 Review #51.** (a) If $f(x) = x\sqrt{5 - x}$, find $f'(x)$. (b) Find equations of the tangent lines to the curve $y = x\sqrt{5 - x}$ at the points $(1, 2)$ and $(4, 4)$.

**Step:** (a) Product rule: $f' = \sqrt{5 - x} + x\cdot\frac{-1}{2\sqrt{5 - x}} = \frac{2(5 - x) - x}{2\sqrt{5 - x}} = \frac{10 - 3x}{2\sqrt{5 - x}}$.

**Step:** (b) At $x = 1$: $f'(1) = \frac{7}{2\cdot2} = \frac74$, so $y = 2 + \frac74(x - 1) = \frac74x + \frac14$.

**Step:** At $x = 4$: $f'(4) = \frac{-2}{2\cdot1} = -1$, so $y = 4 - (x - 4) = -x + 8$.

**Answer:** $f'(x) = \frac{10 - 3x}{2\sqrt{5 - x}}$; tangents $y = \frac74x + \frac14$ and $y = -x + 8$.

---

## Review Exercise 53

? **From Stewart Chapter 2 Review #53.** At what points on the curve $y = \sin x + \cos x$, $0 \le x \le 2\pi$, is the tangent line horizontal?

1. $\left(\frac\pi2, 1\right)$ and $\left(\frac{3\pi}{2}, -1\right)$
2. $\left(\frac\pi4, \sqrt2\right)$ only
3. $\left(\frac{3\pi}{4}, 0\right)$ and $\left(\frac{7\pi}{4}, 0\right)$
4. $\left(\frac\pi4, \sqrt2\right)$ and $\left(\frac{5\pi}{4}, -\sqrt2\right)$
5. $(0, 1)$ and $(\pi, -1)$

**Correct:** 4
**Explain:** $y' = \cos x - \sin x = 0$ when $\tan x = 1$: $x = \frac\pi4$ or $\frac{5\pi}{4}$. Then $y = \frac{\sqrt2}2 + \frac{\sqrt2}2 = \sqrt2$ and $y = -\sqrt2$. Option 3 are the zeros of $y$, not of $y'$.

---

## Review Exercise 55

? **From Stewart Chapter 2 Review #55.** Find a parabola $y = ax^2 + bx + c$ that passes through the point $(1, 4)$ and whose tangent lines at $x = -1$ and $x = 5$ have slopes $6$ and $-2$, respectively.

**Answer:** $y = -\frac23x^2 + \frac{14}{3}x$

**Explain:** $y' = 2ax + b$. Slopes: $-2a + b = 6$ and $10a + b = -2$. Subtract: $12a = -8$, so $a = -\frac23$ and $b = 6 - \frac43 = \frac{14}{3}$. Through $(1, 4)$: $-\frac23 + \frac{14}{3} + c = 4$, so $c = 0$.

---

## Part 6: Motion, Rates and Approximation

---

## Review Exercise 72

? **From Stewart Chapter 2 Review #72.** A particle moves along a horizontal line so that its coordinate at time $t$ is $x = \sqrt{b^2 + c^2t^2}$, $t \ge 0$, where $b$ and $c$ are positive constants. Find the velocity function.

**Answer:** $\frac{c^2t}{\sqrt{b^2 + c^2t^2}}$

**Explain:** Chain rule: $v = \frac{2c^2t}{2\sqrt{b^2 + c^2t^2}} = \frac{c^2t}{\sqrt{b^2 + c^2t^2}}$, which is $\ge 0$: the particle always moves in the positive direction (part (b)). The acceleration is $a = \frac{b^2c^2}{(b^2 + c^2t^2)^{3/2}}$.

---

## Review Exercise 73

? **From Stewart Chapter 2 Review #73.** A particle moves on a vertical line so that its coordinate at time $t$ is $y = t^3 - 12t + 3$, $t \ge 0$. (c) Find the distance that the particle travels in the time interval $0 \le t \le 3$.

**Answer:** $23$

**Explain:** $v = 3t^2 - 12 = 3(t - 2)(t + 2)$: the particle moves **down** for $0 \le t < 2$ and **up** for $t > 2$. Positions: $y(0) = 3$, $y(2) = 8 - 24 + 3 = -13$, $y(3) = 27 - 36 + 3 = -6$. Distance $= \lvert -13 - 3\rvert + \lvert -6 - (-13)\rvert = 16 + 7 = 23$. Distance is not $\lvert y(3) - y(0)\rvert = 9$, because the particle turned round at $t = 2$.

---

## Review Exercise 76

? **From Stewart Chapter 2 Review #76.** The cost, in dollars, of producing $x$ units of a certain commodity is $C(x) = 920 + 2x - 0.02x^2 + 0.00007x^3$. (b) Find $C'(100)$.

**Answer:** $0.1$

**Explain:** The marginal cost is $C'(x) = 2 - 0.04x + 0.00021x^2$, so $C'(100) = 2 - 4 + 2.1 = 0.10$ dollars per unit: about the cost of producing the 101st unit. (c) The exact cost $C(101) - C(100) \approx 0.10107$ is very close.

---

## Review Exercise 83

? **From Stewart Chapter 2 Review #83.** (a) Find the linearization of $f(x) = \sqrt[3]{1 + 3x}$ at $a = 0$. (b) Use it to approximate $\sqrt[3]{1.03}$.

**Answer:** $1.01$

**Tolerance:** 0.0005

**Explain:** $f(0) = 1$, $f'(x) = (1 + 3x)^{-2/3}$, $f'(0) = 1$. So $L(x) = 1 + x$. $\sqrt[3]{1.03} = f(0.01) \approx 1.01$.

---

## Review Exercise 85

? **From Stewart Chapter 2 Review #85.** A window has the shape of a square surmounted by a semicircle. The base of the window is measured as having width $60$ cm with a possible error in measurement of $0.1$ cm. Use differentials to estimate the maximum error possible in computing the area of the window, in cm².

**Answer:** $12 + 1.5\pi$

**Explain:** Width $x$: the square has area $x^2$ and the semicircle, radius $\frac x2$, area $\frac12\pi\frac{x^2}{4}$. So $A = x^2 + \frac{\pi x^2}{8}$ and $dA = \left(2x + \frac{\pi x}{4}\right)dx = (120 + 15\pi)(0.1) = 12 + 1.5\pi \approx 16.7$ cm².

---

## Wrap-Up

What the exam tests, and the first move for each:

- **True–False:** write the real rule next to the statement; a counterexample kills it. Differentiable ⇒ continuous only.
- **By definition / limit = derivative:** $\lim\frac{f(a + h) - f(a)}{h}$; name $f$ and $a$.
- **Calculate $y'$:** outermost operation first; chain rule = outer at inner times inner.
- **Implicit:** every $y$-term gets $y'$; substitute the point early; simplify $y''$ with the curve.
- **Values:** $(f\circ g)'(a) = f'(g(a))\,g'(a)$; find $g(a)$ first.
- **Tangent / normal:** slopes $m$ and $-\frac1m$. **Motion:** distance needs the turning points.
- **Approximation:** $L(x) = f(a) + f'(a)(x - a)$; error $dy = f'(x)\,dx$.

Good luck in the exam!

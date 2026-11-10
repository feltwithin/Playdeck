## Welcome

This is the second of two **practice sets** for Chapter 2b (Limits and Continuity): every homework exercise Prof. Van assigned from Stewart's *Calculus* (8th ed.), with a full worked solution. Part 1 covered §1.6 #35–58.

- **This set: Stewart §1.8 #1–62**, pages 91–93: continuity at a point and on intervals, kinds of discontinuity, domains of continuity, finding constants, and the Intermediate Value Theorem. Tools from **Continuity**.

**How the cards work.** Try each exercise on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once. Exercises with a single numerical answer are typed: enter it, and the explanation appears after you submit.

---

## Part 2: Stewart §1.8 (#1–62)

Three tools do most of the work in this part:

1. **Continuity at $a$** means three things: $f(a)$ is defined, $\lim_{x\to a}f$ exists, and they are equal. To show a **discontinuity**, find the one that fails.
2. **Built from continuous pieces** ($+$, $-$, $\times$, $\div$, composition) means continuous wherever defined. So "where is it continuous?" becomes "what is the domain?", and limits are found by plugging in.
3. **IVT:** continuous on $[a, b]$ and a sign change of $f(a)$, $f(b)$ give a root in $(a, b)$.

---

## §1.8 Exercise 1

? **From Stewart §1.8 #1.** Write an equation that expresses the fact that a function $f$ is continuous at the number $4$.

**Step:** Continuity at $a$ means the limit equals the value. Put $a = 4$.

**Answer:** $\lim_{x\to4}f(x) = f(4)$.

---

## §1.8 Exercise 2

? **From Stewart §1.8 #2.** If $f$ is continuous on $(-\infty, \infty)$, what can you say about its graph?

**Step:** $f$ is defined at every real number and $\lim_{x\to a}f(x) = f(a)$ everywhere.

**Answer:** The graph has no holes, jumps or vertical asymptotes: it can be drawn without lifting the pen from the paper.

---

## §1.8 Exercises 3–8 (graphs)

Exercises **3–4** read discontinuities off the graphs printed in the book (page 91), and **5–8** ask you to sketch graphs. Open the book for 3–4 and use the tools from **Continuity**:

- at each break, compare $f(a)$ with the left and right limits;
- continuous **from the right** at $a$ when the right limit equals $f(a)$ (solid dot at the start of the right-hand piece), **from the left** likewise.

For **#3**: $f$ is discontinuous at $-4$ ($f(-4)$ is not defined), and at $-2$, $2$ and $4$ (the limit does not exist). It is continuous from the left at $-2$, from the right at $2$ and $4$, and from neither side at $-4$.

The next cards give one possible formula for each sketch in 5–8. Yours may look different and still be right.

---

## §1.8 Exercise 5

? **From Stewart §1.8 #5.** Sketch the graph of a function $f$ that is continuous except for a discontinuity at $2$, but continuous from the right there.

**Step:** Make a jump at $2$ and put the solid dot on the **right** piece, so the right limit equals $f(2)$.

**Step:** For example $f(x) = x$ for $x < 2$ and $f(x) = x + 1$ for $x \ge 2$.

**Answer:** Left limit $2$, right limit $3 = f(2)$: discontinuous at $2$, continuous from the right. Graph: the line $y = x$ ending with an open dot at $(2, 2)$, then $y = x + 1$ from a solid dot at $(2, 3)$.

---

## §1.8 Exercise 6

? **From Stewart §1.8 #6.** Sketch the graph of a function that is continuous except for discontinuities at $-1$ and $4$, but continuous from the left at $-1$ and from the right at $4$.

**Step:** Use a step function with steps at $-1$ and $4$. Solid dot on the **left** piece at $-1$, on the **right** piece at $4$.

**Step:** For example $f(x) = 0$ for $x \le -1$, $f(x) = 1$ for $-1 < x < 4$, $f(x) = 2$ for $x \ge 4$.

**Answer:** At $-1$: left limit $0 = f(-1)$, right limit $1$. At $4$: left limit $1$, right limit $2 = f(4)$.

---

## §1.8 Exercise 7

? **From Stewart §1.8 #7.** Sketch the graph of a function that is continuous except for a removable discontinuity at $3$ and a jump discontinuity at $5$.

**Step:** Removable at $3$: keep the curve, but move the point. Jump at $5$: shift the curve after $5$.

**Step:** For example $f(x) = x$ for $x < 5$, $x \neq 3$; $f(3) = 0$; $f(x) = x + 2$ for $x \ge 5$.

**Answer:** At $3$: limit $3 \neq 0 = f(3)$, removable. At $5$: left $5$, right $7$, a jump. Graph: the line $y = x$ with a hole at $(3, 3)$ and a dot at $(3, 0)$, open dot at $(5, 5)$, then $y = x + 2$ from $(5, 7)$.

---

## §1.8 Exercise 8

? **From Stewart §1.8 #8.** Sketch the graph of a function that is neither left nor right continuous at $-2$, and continuous only from the left at $2$.

**Step:** At $-2$: a jump with $f(-2)$ on **neither** piece. At $2$: a jump with the solid dot on the left piece.

**Step:** For example $f(x) = 0$ for $x < -2$, $f(-2) = 1$, $f(x) = 2$ for $-2 < x \le 2$, $f(x) = 3$ for $x > 2$.

**Answer:** At $-2$: left $0$, right $2$, value $1$, so neither side matches. At $2$: left $2 = f(2)$, right $3$.

---

## §1.8 Exercise 9

? **From Stewart §1.8 #9.** The toll $T$ charged for driving on a stretch of toll road is $\$5$ except during rush hours (between 7 am and 10 am and between 4 pm and 7 pm), when it is $\$7$. (a) Sketch $T$ as a function of the time $t$ in hours past midnight. (b) Discuss the discontinuities and their significance to someone who uses the road.

**Step:** (a) A step graph on $0 \le t \le 24$: height $5$, rising to $7$ on $7 \le t \le 10$ and on $16 \le t \le 19$ (4 pm $= 16$, 7 pm $= 19$), then back to $5$.

**Step:** (b) $T$ jumps by $\$2$ at $t = 7$ and $t = 16$, and drops by $\$2$ at $t = 10$ and $t = 19$. Everywhere else it is constant, hence continuous.

**Step:** Significance: a driver near one of these times saves $\$2$ by entering just before 7 am or 4 pm, or just after 10 am or 7 pm.

**Answer:** Jump discontinuities at $t = 7, 10, 16, 19$.

---

## §1.8 Exercise 10

? **From Stewart §1.8 #10.** Explain why each function is continuous or discontinuous. (a) The temperature at a specific location as a function of time. (b) The temperature at a specific time as a function of the distance due west from New York City. (c) The altitude above sea level as a function of the distance due west from New York City. (d) The cost of a taxi ride as a function of the distance travelled. (e) The current in the circuit for the lights in a room as a function of time.

**Step:** (a) Continuous: temperature changes smoothly over time; it never jumps instantly.

**Step:** (b) Continuous: temperature varies smoothly from place to place.

**Step:** (c) Discontinuous: at a sheer cliff the altitude jumps as you move west.

**Step:** (d) Discontinuous: the fare increases in jumps (per fraction of a kilometre or mile).

**Step:** (e) Discontinuous: the current jumps when the lights are switched on or off.

**Answer:** (a), (b) continuous; (c), (d), (e) discontinuous.

---

## §1.8 Exercise 11

? **From Stewart §1.8 #11.** Use the definition of continuity and the properties of limits to show that $f(x) = (x + 2x^3)^4$ is continuous at $a = -1$.

**Step:** $f(-1) = (-1 + 2(-1)^3)^4 = (-3)^4 = 81$, so $f(-1)$ is defined.

**Step:** By the sum, constant-multiple and power laws, $\lim_{x\to-1}(x + 2x^3)^4 = \left(\lim_{x\to-1}x + 2\lim_{x\to-1}x^3\right)^4 = (-1 - 2)^4 = 81$.

**Answer:** $\lim_{x\to-1}f(x) = 81 = f(-1)$, so $f$ is continuous at $-1$.

---

## §1.8 Exercise 12

? **From Stewart §1.8 #12.** Use the definition of continuity and the properties of limits to show that $g(t) = \dfrac{t^2 + 5t}{2t + 1}$ is continuous at $a = 2$.

**Step:** $g(2) = \frac{4 + 10}{5} = \frac{14}{5}$.

**Step:** The denominator's limit is $2(2) + 1 = 5 \neq 0$, so the quotient law applies: $\lim_{t\to2}g(t) = \frac{\lim(t^2 + 5t)}{\lim(2t + 1)} = \frac{14}{5}$.

**Answer:** $\lim_{t\to2}g(t) = \frac{14}{5} = g(2)$: continuous at $2$.

---

## §1.8 Exercise 13

? **From Stewart §1.8 #13.** Use the definition of continuity and the properties of limits to show that $p(v) = 2\sqrt{3v^2 + 1}$ is continuous at $a = 1$.

**Step:** $p(1) = 2\sqrt{4} = 4$.

**Step:** $\lim_{v\to1}(3v^2 + 1) = 4 > 0$, so the root law gives $\lim_{v\to1}2\sqrt{3v^2 + 1} = 2\sqrt{4} = 4$.

**Answer:** $\lim_{v\to1}p(v) = 4 = p(1)$: continuous at $1$.

---

## §1.8 Exercise 14

? **From Stewart §1.8 #14.** Use the definition of continuity and the properties of limits to show that $f(x) = 3x^4 - 5x + \sqrt[3]{x^2 + 4}$ is continuous at $a = 2$.

**Step:** $f(2) = 3(16) - 10 + \sqrt[3]{8} = 48 - 10 + 2 = 40$.

**Step:** Sum law: $\lim_{x\to2}(3x^4 - 5x) = 38$, and by the root law $\lim_{x\to2}\sqrt[3]{x^2 + 4} = \sqrt[3]{8} = 2$.

**Answer:** $\lim_{x\to2}f(x) = 40 = f(2)$: continuous at $2$.

---

## §1.8 Exercise 15

? **From Stewart §1.8 #15.** Use the definition of continuity and the properties of limits to show that $f(x) = x + \sqrt{x - 4}$ is continuous on $[4, \infty)$.

**Step:** For $a > 4$: $\lim_{x\to a}(x - 4) = a - 4 > 0$, so by the sum and root laws $\lim_{x\to a}f(x) = a + \sqrt{a - 4} = f(a)$.

**Step:** At the closed endpoint $a = 4$ we only need the right-hand limit: $\lim_{x\to4^+}\left(x + \sqrt{x - 4}\right) = 4 + 0 = 4 = f(4)$.

**Answer:** $f$ is continuous at every $a > 4$ and continuous from the right at $4$, so it is continuous on $[4, \infty)$.

---

## §1.8 Exercise 16

? **From Stewart §1.8 #16.** Use the definition of continuity and the properties of limits to show that $g(x) = \dfrac{x - 1}{3x + 6}$ is continuous on $(-\infty, -2)$.

**Step:** Take any $a < -2$. Then $3a + 6 < 0$, in particular $\neq 0$.

**Step:** By the quotient law, $\lim_{x\to a}\frac{x - 1}{3x + 6} = \frac{a - 1}{3a + 6} = g(a)$.

**Answer:** $g$ is continuous at every $a$ in $(-\infty, -2)$, hence on the interval.

---

## §1.8 Exercise 17

? **From Stewart §1.8 #17.** Explain why $f(x) = \dfrac{1}{x + 2}$ is discontinuous at $a = -2$. Sketch its graph.

**Step:** At $x = -2$ the denominator is $0$, so $f(-2)$ is **not defined**: condition 1 fails.

**Step:** Graph: the hyperbola $y = \frac1x$ shifted $2$ left, with vertical asymptote $x = -2$ and horizontal asymptote $y = 0$.

**Answer:** Discontinuous because $f(-2)$ is undefined (an infinite discontinuity).

---

## §1.8 Exercise 18

? **From Stewart §1.8 #18.** Explain why $f(x) = \begin{cases} \dfrac{1}{x + 2}, & x \neq -2, \\ 1, & x = -2 \end{cases}$ is discontinuous at $a = -2$.

**Step:** Now $f(-2) = 1$ is defined.

**Step:** But $\lim_{x\to-2^+}\frac{1}{x + 2} = \infty$ and $\lim_{x\to-2^-}\frac{1}{x + 2} = -\infty$, so $\lim_{x\to-2}f(x)$ does not exist: condition 2 fails.

**Answer:** Discontinuous because the limit at $-2$ does not exist. Defining a value cannot repair an infinite discontinuity.

---

## §1.8 Exercise 19

? **From Stewart §1.8 #19.** Explain why $f(x) = \begin{cases} 1 - x^2, & x < 1, \\ 1/x, & x \ge 1 \end{cases}$ is discontinuous at $a = 1$.

**Step:** Left: $1 - x^2 \to 0$. Right: $\frac1x \to 1$.

**Step:** The one-sided limits differ, so $\lim_{x\to1}f(x)$ does not exist.

**Answer:** Discontinuous at $1$: a jump from $0$ to $1$ (continuous from the right, since $f(1) = 1$).

---

## §1.8 Exercise 20

? **From Stewart §1.8 #20.** Explain why $f(x) = \begin{cases} \dfrac{x^2 - x}{x^2 - 1}, & x \neq 1, \\ 1, & x = 1 \end{cases}$ is discontinuous at $a = 1$.

**Step:** For $x \neq 1$: $\frac{x(x - 1)}{(x - 1)(x + 1)} = \frac{x}{x + 1}$, so $\lim_{x\to1}f(x) = \frac12$.

**Step:** But $f(1) = 1 \neq \frac12$: condition 3 fails.

**Answer:** Discontinuous at $1$: a removable discontinuity (a hole at $(1, \frac12)$, with the point moved to $(1, 1)$).

---

## §1.8 Exercise 21

? **From Stewart §1.8 #21.** Explain why $f(x) = \begin{cases} \cos x, & x < 0, \\ 0, & x = 0, \\ 1 - x^2, & x > 0 \end{cases}$ is discontinuous at $a = 0$.

**Step:** Left: $\cos x \to 1$. Right: $1 - x^2 \to 1$. So $\lim_{x\to0}f(x) = 1$.

**Step:** But $f(0) = 0 \neq 1$.

**Answer:** Discontinuous at $0$: removable, since the limit exists but differs from the value.

---

## §1.8 Exercise 22

? **From Stewart §1.8 #22.** Explain why $f(x) = \begin{cases} \dfrac{2x^2 - 5x - 3}{x - 3}, & x \neq 3, \\ 6, & x = 3 \end{cases}$ is discontinuous at $a = 3$.

**Step:** Factor: $2x^2 - 5x - 3 = (2x + 1)(x - 3)$. For $x \neq 3$, $f(x) = 2x + 1 \to 7$.

**Step:** But $f(3) = 6 \neq 7$.

**Answer:** Discontinuous at $3$: removable (it would be continuous with $f(3) = 7$).

---

## §1.8 Exercise 23

? **From Stewart §1.8 #23.** How would you "remove the discontinuity" of $f(x) = \dfrac{x^2 - x - 2}{x - 2}$? In other words, how would you define $f(2)$ to make $f$ continuous at $2$? Enter the value of $f(2)$.

**Answer:** $3$

**Explain:** $x^2 - x - 2 = (x - 2)(x + 1)$, so for $x \neq 2$, $f(x) = x + 1 \to 3$. Defining $f(2) = 3$ makes $f$ continuous at $2$.

---

## §1.8 Exercise 24

? **From Stewart §1.8 #24.** How would you define $f(2)$ to make $f(x) = \dfrac{x^3 - 8}{x^2 - 4}$ continuous at $2$? Enter the value of $f(2)$.

**Answer:** $3$

**Explain:** Difference of cubes over difference of squares: $\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \frac{x^2 + 2x + 4}{x + 2} \to \frac{4 + 4 + 4}{4} = 3$.

---

## §1.8 Exercises 25–32 (domains)

Instructions for the next eight: explain, using the properties of continuous functions, why the function is continuous at every number in its domain, and state the domain.

The explanation is the same each time: the function is built from polynomials, roots, trig functions and quotients, all continuous on their domains, by $+$, $-$, $\times$, $\div$ and composition. So the real work is the **domain**.

---

## §1.8 Exercise 25

? **From Stewart §1.8 #25.** $F(x) = \dfrac{2x^2 - x - 1}{x^2 + 1}$

**Step:** A rational function is continuous wherever its denominator is non-zero.

**Step:** $x^2 + 1 \ge 1$ is never $0$.

**Answer:** Domain $(-\infty, \infty)$; $F$ is continuous everywhere.

---

## §1.8 Exercise 26

? **From Stewart §1.8 #26.** $G(x) = \dfrac{x^2 + 1}{2x^2 - x - 1}$

**Step:** Rational, so continuous where $2x^2 - x - 1 \neq 0$.

**Step:** $2x^2 - x - 1 = (2x + 1)(x - 1) = 0$ at $x = -\frac12$ and $x = 1$.

**Answer:** Domain $\left\{x \mid x \neq -\frac12, 1\right\} = (-\infty, -\frac12)\cup(-\frac12, 1)\cup(1, \infty)$.

---

## §1.8 Exercise 27

? **From Stewart §1.8 #27.** $Q(x) = \dfrac{\sqrt[3]{x - 2}}{x^3 - 2}$

**Step:** The cube root is defined and continuous for **all** $x$ (odd root), and $x^3 - 2$ is a polynomial.

**Step:** The quotient is continuous where $x^3 - 2 \neq 0$, that is $x \neq \sqrt[3]{2}$.

**Answer:** Domain $(-\infty, \sqrt[3]2)\cup(\sqrt[3]2, \infty)$.

---

## §1.8 Exercise 28

? **From Stewart §1.8 #28.** $h(x) = \dfrac{\sin x}{x + 1}$

**Step:** $\sin x$ and $x + 1$ are continuous everywhere.

**Step:** The quotient is continuous where $x + 1 \neq 0$.

**Answer:** Domain $(-\infty, -1)\cup(-1, \infty)$.

---

## §1.8 Exercise 29

? **From Stewart §1.8 #29.** $h(x) = \cos(1 - x^2)$

**Step:** $1 - x^2$ is a polynomial and $\cos$ is continuous on $\mathbb{R}$.

**Answer:** A composition of continuous functions: domain $(-\infty, \infty)$, continuous everywhere.

---

## §1.8 Exercise 30

? **From Stewart §1.8 #30.** $B(x) = \dfrac{\tan x}{\sqrt{4 - x^2}}$

**Step:** The root in the denominator needs $4 - x^2 > 0$ (strictly, since it can't be $0$): $-2 < x < 2$.

**Step:** $\tan x$ is undefined at $x = \pm\frac\pi2 \approx \pm1.57$, which lie inside $(-2, 2)$.

**Answer:** Domain $\left(-2, -\frac\pi2\right)\cup\left(-\frac\pi2, \frac\pi2\right)\cup\left(\frac\pi2, 2\right)$.

---

## §1.8 Exercise 31

? **From Stewart §1.8 #31.** $M(x) = \sqrt{1 + \dfrac1x}$

**Step:** Need $x \neq 0$ and $1 + \frac1x = \frac{x + 1}{x} \ge 0$.

**Step:** The fraction is $\ge 0$ when top and bottom have the same sign (top may be $0$): $x \le -1$ or $x > 0$.

**Answer:** Domain $(-\infty, -1]\cup(0, \infty)$.

---

## §1.8 Exercise 32

? **From Stewart §1.8 #32.** $F(x) = \sin(\cos(\sin x))$

**Step:** $\sin$ and $\cos$ are continuous on $\mathbb{R}$, and so are their compositions.

**Answer:** Domain $(-\infty, \infty)$; $F$ is continuous everywhere.

---

## §1.8 Exercise 33

? **From Stewart §1.8 #33.** Locate the discontinuities of $y = \dfrac{1}{1 + \sin x}$.

**Step:** $y$ is continuous wherever it is defined, so look for zeros of the denominator: $1 + \sin x = 0$, i.e. $\sin x = -1$.

**Step:** $\sin x = -1$ at $x = -\frac\pi2$, and every $2\pi$ from there.

**Answer:** Discontinuous at $x = -\frac\pi2 + 2n\pi$ ($n$ an integer), equivalently $\frac{3\pi}{2} + 2n\pi$.

---

## §1.8 Exercise 34

? **From Stewart §1.8 #34.** Locate the discontinuities of $y = \tan\sqrt{x}$.

**Step:** The domain needs $x \ge 0$ (for $\sqrt x$). That's a domain boundary, not a discontinuity inside the domain.

**Step:** $\tan u$ is undefined at $u = \frac\pi2 + n\pi$. With $u = \sqrt x \ge 0$: $\sqrt x = \frac\pi2 + n\pi$, $n = 0, 1, 2, \dots$

**Answer:** Discontinuous at $x = \left(\frac\pi2 + n\pi\right)^2$, $n = 0, 1, 2, \dots$ (that is $\frac{\pi^2}{4}, \frac{9\pi^2}{4}, \dots$).

---

## §1.8 Exercise 35

? **From Stewart §1.8 #35.** Use continuity to evaluate $\lim_{x\to2}x\sqrt{20 - x^2}$.

**Answer:** $8$

**Explain:** The function is continuous on its domain $[-\sqrt{20}, \sqrt{20}]$, which contains $2$. Plug in: $2\sqrt{20 - 4} = 2\cdot4 = 8$.

---

## §1.8 Exercise 36

? **From Stewart §1.8 #36.** Use continuity to evaluate $\lim_{x\to\pi}\sin(x + \sin x)$.

**Answer:** $0$

**Explain:** A composition of continuous functions, so plug in: $\sin(\pi + \sin\pi) = \sin(\pi + 0) = 0$.

---

## §1.8 Exercise 37

? **From Stewart §1.8 #37.** Use continuity to evaluate $\lim_{x\to\pi/4}x^2\tan x$.

**Answer:** $\frac{\pi^2}{16}$

**Explain:** $\tan$ is continuous at $\frac\pi4$, so plug in: $\left(\frac\pi4\right)^2\tan\frac\pi4 = \frac{\pi^2}{16}\cdot1 = \frac{\pi^2}{16}$.

---

## §1.8 Exercise 38

? **From Stewart §1.8 #38.** Use continuity to evaluate $\lim_{x\to2}\dfrac{x^3}{\sqrt{x^2 + x - 2}}$.

**Answer:** $4$

**Explain:** At $x = 2$, $x^2 + x - 2 = 4 > 0$, so the function is continuous there. Plug in: $\frac{8}{\sqrt4} = \frac82 = 4$.

---

## §1.8 Exercise 39

? **From Stewart §1.8 #39.** Show that $f(x) = \begin{cases} 1 - x^2, & x \le 1, \\ \sqrt{x - 1}, & x > 1 \end{cases}$ is continuous on $(-\infty, \infty)$.

**Step:** On $(-\infty, 1)$, $f = 1 - x^2$ is a polynomial. On $(1, \infty)$, $f = \sqrt{x - 1}$ is a root of a positive quantity. Both continuous.

**Step:** At $x = 1$: $f(1) = 1 - 1 = 0$; left limit $1 - 1 = 0$; right limit $\sqrt{0} = 0$.

**Answer:** All three agree, so $f$ is continuous at $1$ too, hence on $(-\infty, \infty)$.

---

## §1.8 Exercise 40

? **From Stewart §1.8 #40.** Show that $f(x) = \begin{cases} \sin x, & x < \pi/4, \\ \cos x, & x \ge \pi/4 \end{cases}$ is continuous on $(-\infty, \infty)$.

**Step:** $\sin$ and $\cos$ are continuous everywhere, so only $x = \frac\pi4$ needs checking.

**Step:** Left: $\sin\frac\pi4 = \frac{\sqrt2}{2}$. Right and $f(\frac\pi4)$: $\cos\frac\pi4 = \frac{\sqrt2}{2}$.

**Answer:** They agree, so $f$ is continuous at $\frac\pi4$ and on all of $\mathbb{R}$.

---

## §1.8 Exercise 41

? **From Stewart §1.8 #41.** Find the numbers at which $f(x) = \begin{cases} x^2, & x < -1, \\ x, & -1 \le x < 1, \\ 1/x, & x \ge 1 \end{cases}$ is discontinuous. At which of these numbers is $f$ continuous from the right, from the left, or neither? Sketch $f$.

**Step:** Each piece is continuous on its interval, so check only $x = -1$ and $x = 1$.

**Step:** At $-1$: left $(-1)^2 = 1$, right $-1$, $f(-1) = -1$. A jump; $f(-1)$ matches the right side.

**Step:** At $1$: left $1$, right $\frac11 = 1$, $f(1) = 1$. All agree: continuous.

**Step:** Sketch: the parabola $y = x^2$ to an open dot at $(-1, 1)$; the line $y = x$ from $(-1, -1)$ to $(1, 1)$; then $y = \frac1x$ decreasing towards $0$.

**Answer:** Discontinuous only at $x = -1$, where it is continuous from the right. (Compare the slides' version with $\frac1x + 1$, which also jumps at $1$.)

---

## §1.8 Exercise 42

? **From Stewart §1.8 #42.** Find the numbers at which $f(x) = \begin{cases} x^2 + 1, & x \le 1, \\ 3 - x, & 1 < x \le 4, \\ \sqrt{x}, & x > 4 \end{cases}$ is discontinuous, and say from which side (if any) it is continuous there.

**Step:** At $1$: left and $f(1)$: $1 + 1 = 2$; right: $3 - 1 = 2$. Continuous.

**Step:** At $4$: left and $f(4)$: $3 - 4 = -1$; right: $\sqrt4 = 2$. A jump; $f(4)$ matches the left side.

**Answer:** Discontinuous only at $x = 4$, where it is continuous from the left.

---

## §1.8 Exercise 43

? **From Stewart §1.8 #43.** Find the numbers at which $f(x) = \begin{cases} x + 2, & x < 0, \\ 2x^2, & 0 \le x \le 1, \\ 2 - x, & x > 1 \end{cases}$ is discontinuous, and say from which side (if any) it is continuous there.

**Step:** At $0$: left $2$; right and $f(0)$: $0$. A jump; continuous from the right.

**Step:** At $1$: left and $f(1)$: $2$; right: $2 - 1 = 1$. A jump; continuous from the left.

**Answer:** Discontinuous at $x = 0$ (continuous from the right) and $x = 1$ (continuous from the left).

---

## §1.8 Exercise 44

? **From Stewart §1.8 #44.** The gravitational force exerted by the Earth on a unit mass at distance $r$ from its centre is $F(r) = \dfrac{GMr}{R^3}$ if $r < R$ and $F(r) = \dfrac{GM}{r^2}$ if $r \ge R$, where $M$ is the Earth's mass, $R$ its radius and $G$ the gravitational constant. Is $F$ a continuous function of $r$?

**Step:** Each piece is continuous on its interval ($r > 0$), so check $r = R$.

**Step:** Left: $\frac{GMR}{R^3} = \frac{GM}{R^2}$. Right and $F(R)$: $\frac{GM}{R^2}$.

**Answer:** Yes: the pieces meet at $\frac{GM}{R^2}$, so $F$ is continuous. The force grows linearly inside the Earth and decreases like $\frac{1}{r^2}$ outside.

---

## §1.8 Exercise 45

? **From Stewart §1.8 #45.** For what value of the constant $c$ is $f(x) = \begin{cases} cx^2 + 2x, & x < 2, \\ x^3 - cx, & x \ge 2 \end{cases}$ continuous on $(-\infty, \infty)$?

**Answer:** $\frac23$

**Explain:** Only $x = 2$ needs checking. Left: $4c + 4$. Right and $f(2)$: $8 - 2c$. Set equal: $4c + 4 = 8 - 2c$, so $6c = 4$ and $c = \frac23$.

---

## §1.8 Exercise 46

? **From Stewart §1.8 #46.** Find the values of $a$ and $b$ that make $f$ continuous everywhere:
$$f(x) = \begin{cases} \dfrac{x^2 - 4}{x - 2}, & x < 2, \\ ax^2 - bx + 3, & 2 \le x < 3, \\ 2x - a + b, & x \ge 3. \end{cases}$$

**Step:** At $x = 2$: left $\frac{(x - 2)(x + 2)}{x - 2} = x + 2 \to 4$; right and $f(2)$: $4a - 2b + 3$. So $4a - 2b = 1$.

**Step:** At $x = 3$: left $9a - 3b + 3$; right and $f(3)$: $6 - a + b$. So $10a - 4b = 3$.

**Step:** Double the first equation: $8a - 4b = 2$. Subtract from the second: $2a = 1$, so $a = \frac12$.

**Step:** Then $4\cdot\frac12 - 2b = 1$ gives $b = \frac12$.

**Answer:** $a = b = \frac12$. Check: at $2$ both sides give $4$; at $3$ both give $6$.

---

## §1.8 Exercise 47

? **From Stewart §1.8 #47.** Suppose $f$ and $g$ are continuous functions such that $g(2) = 6$ and $\lim_{x\to2}\left[3f(x) + f(x)g(x)\right] = 36$. Find $f(2)$.

**Answer:** $4$

**Explain:** Both functions are continuous at $2$, so the limit is the value: $3f(2) + f(2)g(2) = 3f(2) + 6f(2) = 9f(2) = 36$. Hence $f(2) = 4$.

---

## §1.8 Exercise 48

? **From Stewart §1.8 #48.** Let $f(x) = 1/x$ and $g(x) = 1/x^2$. (a) Find $(f\circ g)(x)$. (b) Is $f\circ g$ continuous everywhere? Explain.

**Step:** (a) $f(g(x)) = \frac{1}{1/x^2} = x^2$, but only where $g$ is defined: $x \neq 0$.

**Step:** (b) The formula $x^2$ looks continuous everywhere, but $f\circ g$ is **not defined** at $0$ (since $g(0)$ isn't).

**Answer:** (a) $(f\circ g)(x) = x^2$ for $x \neq 0$. (b) No: it is discontinuous at $0$, where it is undefined (a removable discontinuity). It is continuous on its domain.

---

## §1.8 Exercise 49

? **From Stewart §1.8 #49.** Which of these functions has a removable discontinuity at $a$? If removable, find a function $g$ that agrees with $f$ for $x \neq a$ and is continuous at $a$. (a) $f(x) = \dfrac{x^4 - 1}{x - 1}$, $a = 1$. (b) $f(x) = \dfrac{x^3 - x^2 - 2x}{x - 2}$, $a = 2$. (c) $f(x) = \lfloor\sin x\rfloor$, $a = \pi$.

**Step:** (a) $x^4 - 1 = (x - 1)(x + 1)(x^2 + 1) = (x - 1)(x^3 + x^2 + x + 1)$. So for $x \neq 1$, $f(x) = x^3 + x^2 + x + 1$, a polynomial. Removable.

**Step:** (b) $x^3 - x^2 - 2x = x(x - 2)(x + 1)$. For $x \neq 2$, $f(x) = x(x + 1) = x^2 + x$. Removable.

**Step:** (c) Just left of $\pi$, $0 < \sin x < 1$, so $\lfloor\sin x\rfloor = 0$. Just right, $-1 < \sin x < 0$, so $\lfloor\sin x\rfloor = -1$. A jump: not removable.

**Answer:** (a) Removable, $g(x) = x^3 + x^2 + x + 1$. (b) Removable, $g(x) = x^2 + x$. (c) Not removable (jump).

---

## §1.8 Exercise 51

? **From Stewart §1.8 #51.** If $f(x) = x^2 + 10\sin x$, show that there is a number $c$ such that $f(c) = 1000$. (Exercise 50 is a sketch: see the note before Exercise 5.)

**Step:** $f$ is continuous on $\mathbb{R}$ (a polynomial plus a sine). Use the general IVT with $N = 1000$.

**Step:** Find inputs on either side of $1000$. Since $\lvert10\sin x\rvert \le 10$, $f(x)$ is close to $x^2$, and $31^2 = 961$, $32^2 = 1024$.

**Step:** $f(31) = 961 + 10\sin31 \approx 961 - 4.04 = 956.96 < 1000$ and $f(32) = 1024 + 10\sin32 \approx 1024 + 5.51 = 1029.51 > 1000$. (In fact any $10\sin$ value lies in $[-10, 10]$, so $f(31) \le 971$ and $f(32) \ge 1014$ without a calculator.)

**Answer:** By the IVT on $[31, 32]$, there is $c$ in $(31, 32)$ with $f(c) = 1000$.

---

## §1.8 Exercise 52

? **From Stewart §1.8 #52.** Suppose $f$ is continuous on $[1, 5]$ and the only solutions of $f(x) = 6$ are $x = 1$ and $x = 4$. If $f(2) = 8$, explain why $f(3) > 6$.

**Step:** Suppose instead $f(3) < 6$. Then $6$ lies between $f(2) = 8$ and $f(3)$, so the IVT gives a $c$ in $(2, 3)$ with $f(c) = 6$.

**Step:** That $c$ is neither $1$ nor $4$: a third solution, which is impossible.

**Step:** And $f(3) = 6$ is impossible directly, since $3$ is not a solution.

**Answer:** The only possibility left is $f(3) > 6$.

---

## §1.8 Exercise 53

? **From Stewart §1.8 #53.** Use the IVT to show that $x^4 + x - 3 = 0$ has a root in $(1, 2)$.

**Step:** $f(x) = x^4 + x - 3$ is a polynomial, so it is continuous on $[1, 2]$.

**Step:** $f(1) = 1 + 1 - 3 = -1 < 0$ and $f(2) = 16 + 2 - 3 = 15 > 0$.

**Answer:** $f(1) < 0 < f(2)$, so by the IVT there is a root $c$ in $(1, 2)$.

---

## §1.8 Exercise 54

? **From Stewart §1.8 #54.** Use the IVT to show that $\dfrac2x = x - \sqrt{x}$ has a root in $(2, 3)$.

**Step:** Move everything to one side: $f(x) = \frac2x - x + \sqrt x$. It is continuous on $[2, 3]$ ($x > 0$ there).

**Step:** $f(2) = 1 - 2 + \sqrt2 \approx 0.414 > 0$.

**Step:** $f(3) = \frac23 - 3 + \sqrt3 \approx 0.667 - 3 + 1.732 = -0.601 < 0$.

**Answer:** A sign change on $[2, 3]$: by the IVT, $f(c) = 0$ for some $c$ in $(2, 3)$, i.e. $\frac2c = c - \sqrt c$.

---

## §1.8 Exercise 55

? **From Stewart §1.8 #55.** Use the IVT to show that $\cos x = x$ has a root in $(0, 1)$.

**Step:** $f(x) = \cos x - x$ is continuous on $\mathbb{R}$.

**Step:** $f(0) = 1 - 0 = 1 > 0$ and $f(1) = \cos1 - 1 \approx 0.540 - 1 = -0.460 < 0$.

**Answer:** By the IVT, there is $c$ in $(0, 1)$ with $\cos c = c$.

---

## §1.8 Exercise 56

? **From Stewart §1.8 #56.** Use the IVT to show that $\sin x = x^2 - x$ has a root in $(1, 2)$.

**Step:** $f(x) = \sin x - x^2 + x$ is continuous on $\mathbb{R}$.

**Step:** $f(1) = \sin1 - 1 + 1 = \sin1 \approx 0.841 > 0$.

**Step:** $f(2) = \sin2 - 4 + 2 \approx 0.909 - 2 = -1.091 < 0$.

**Answer:** By the IVT, there is a root in $(1, 2)$.

---

## §1.8 Exercise 57

? **From Stewart §1.8 #57.** (a) Prove that $\cos x = x^3$ has at least one real root. (b) Use a calculator to find an interval of length $0.01$ that contains a root.

**Step:** (a) $f(x) = \cos x - x^3$ is continuous. $f(0) = 1 > 0$ and $f(1) = \cos1 - 1 \approx -0.460 < 0$, so there is a root in $(0, 1)$.

**Step:** (b) Narrow down by evaluating: $f(0.86) = \cos0.86 - 0.86^3 \approx 0.6524 - 0.6361 = 0.0164 > 0$.

**Step:** $f(0.87) = \cos0.87 - 0.87^3 \approx 0.6448 - 0.6585 = -0.0137 < 0$.

**Answer:** (a) A root in $(0, 1)$. (b) A root in $(0.86, 0.87)$.

---

## §1.8 Exercise 58

? **From Stewart §1.8 #58.** (a) Prove that $x^5 - x^2 + 2x + 3 = 0$ has at least one real root. (b) Use a calculator to find an interval of length $0.01$ that contains a root.

**Step:** (a) $f(x) = x^5 - x^2 + 2x + 3$ is a polynomial. $f(-1) = -1 - 1 - 2 + 3 = -1 < 0$ and $f(0) = 3 > 0$: a root in $(-1, 0)$.

**Step:** (b) $f(-0.88) \approx -0.5277 - 0.7744 - 1.76 + 3 = -0.0621 < 0$.

**Step:** $f(-0.87) \approx -0.4984 - 0.7569 - 1.74 + 3 = 0.0047 > 0$.

**Answer:** (a) A root in $(-1, 0)$. (b) A root in $(-0.88, -0.87)$ (it is about $-0.8707$).

---

## §1.8 Exercise 59

? **From Stewart §1.8 #59.** (a) Prove that $x^5 - x^2 - 4 = 0$ has at least one real root. (b) The root, correct to three decimal places (the book uses a graphing device).

**Step:** (a) $f(x) = x^5 - x^2 - 4$ is a polynomial. $f(1) = 1 - 1 - 4 = -4 < 0$ and $f(2) = 32 - 4 - 4 = 24 > 0$.

**Step:** By the IVT there is a root in $(1, 2)$.

**Step:** (b) Narrowing down (calculator or graph): $f(1.434) < 0 < f(1.435)$.

**Answer:** (a) A root in $(1, 2)$. (b) $x \approx 1.434$.

---

## §1.8 Exercise 60

? **From Stewart §1.8 #60.** (a) Prove that $\sqrt{x - 5} = \dfrac{1}{x + 3}$ has at least one real root. (b) The root, correct to three decimal places (the book uses a graphing device).

**Step:** (a) $f(x) = \sqrt{x - 5} - \frac{1}{x + 3}$ is continuous on $[5, \infty)$.

**Step:** $f(5) = 0 - \frac18 < 0$ and $f(6) = 1 - \frac19 > 0$. By the IVT there is a root in $(5, 6)$.

**Step:** (b) The root is very close to $5$: $\sqrt{x - 5} \approx \frac18$ gives $x \approx 5 + \frac{1}{64} \approx 5.016$.

**Answer:** (a) A root in $(5, 6)$. (b) $x \approx 5.016$.

---

## §1.8 Exercise 61

? **From Stewart §1.8 #61.** Prove, without graphing, that the graph of $y = \sin x^3$ has at least two $x$-intercepts in $(1, 2)$.

**Step:** $f(x) = \sin x^3$ is continuous. As $x$ runs over $[1, 2]$, $x^3$ runs over $[1, 8]$, which contains $\pi \approx 3.14$ and $2\pi \approx 6.28$.

**Step:** Pick points between: $f(1) = \sin1 > 0$; $f(1.6) = \sin4.096 < 0$ (since $\pi < 4.096 < 2\pi$); $f(2) = \sin8 > 0$ (since $2\pi < 8 < 3\pi$).

**Step:** Sign changes on $[1, 1.6]$ and on $[1.6, 2]$: the IVT gives a zero in each.

**Answer:** At least two $x$-intercepts in $(1, 2)$. (They are exactly $\sqrt[3]{\pi}$ and $\sqrt[3]{2\pi}$.)

---

## §1.8 Exercise 62

? **From Stewart §1.8 #62.** Prove, without graphing, that the graph of $y = x^2 - 3 + 1/x$ has at least two $x$-intercepts in $(0, 2)$.

**Step:** $f(x) = x^2 - 3 + \frac1x$ is continuous on $(0, 2]$. We can't use $x = 0$ (undefined), so start just to its right.

**Step:** $f(0.1) = 0.01 - 3 + 10 = 7.01 > 0$; $f(1) = 1 - 3 + 1 = -1 < 0$; $f(2) = 4 - 3 + 0.5 = 1.5 > 0$.

**Step:** The IVT on $[0.1, 1]$ and on $[1, 2]$ gives one zero in each.

**Answer:** At least two $x$-intercepts in $(0, 2)$. (Choose the first point carefully: $f(0.5) = -0.75$ is negative, so $0.5$ would not work.)

---

## Wrap-Up

What this exercise set practised:

- **§1.8:** the three conditions of continuity and which one fails; removable, jump and infinite discontinuities; continuity from one side and on intervals; domains of continuity; evaluating limits by continuity; finding constants at break points; the IVT for one root, two roots and a given value.

Next up: **Limits: Exam Practice**, a mixed set from Stewart's Chapter 1 Review: True–False questions and exercises across functions, limits and continuity.

---

## Check: Final

? Let $f(x) = \begin{cases} \dfrac{x^2 - 2x}{\lvert x - 2\rvert}, & x \neq 2, \\ 2, & x = 2. \end{cases}$ Which statement is true at $x = 2$?

1. $f$ is continuous at $2$.
2. $f$ has a removable discontinuity at $2$.
3. $f$ has an infinite discontinuity at $2$.
4. $f$ has a jump at $2$ and is continuous from the left.
5. $f$ has a jump at $2$ and is continuous from the right.

**Correct:** 5
**Explain:** $x^2 - 2x = x(x - 2)$. For $x > 2$ the fraction is $x \to 2$; for $x < 2$ it is $-x \to -2$. The sides differ: a jump. Since $f(2) = 2$ equals the right-hand limit, $f$ is continuous from the right.

## Welcome

This is the **practice set** for Chapter 2a (Functions): every homework exercise Prof. Van assigned from Stewart's *Calculus* (8th ed.), with a full worked solution.

- **Part 1: Stewart §1.1 #23–54**, page 21: reading data, evaluating functions, difference quotients, domains, piecewise functions and absolute values, and formulas for curves. Tools from **Functions, Part 1** (and Part 2 for the line segments).
- **Part 2: Stewart §1.3 #31–66**, pages 44–45: combinations, compositions and their domains, decompositions, and composition in applications. Tools from **Functions, Part 4** (and Part 2 for even and odd).

**How the cards work.** Try each exercise on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once. A few exercises have a single answer: type it in, and the explanation appears after you submit.

---

## Part 1: Stewart §1.1 (#23–54)

Three tools do most of the work in this part:

1. **Evaluate** by replacing every $x$ with the input, in brackets. For a **piecewise** function, first pick the piece whose condition the input satisfies.
2. **Domain:** no zero denominators, nothing negative under an even root. Odd roots accept everything.
3. **Absolute value:** split $\lvert u \rvert$ where the inside $u$ changes sign.

---

## §1.1 Exercise 23

? **From Stewart §1.1 #23.** Temperature readings $T$ (in °F) were recorded every two hours from midnight to 2:00 pm in Atlanta on June 4, 2013. The time $t$ was measured in hours from midnight.

| $t$ | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ | $14$ |
|---|---|---|---|---|---|---|---|---|
| $T$ | $74$ | $69$ | $68$ | $66$ | $70$ | $78$ | $82$ | $86$ |

(a) Use the readings to sketch a rough graph of $T$ as a function of $t$. (b) Use your graph to estimate the temperature at 9:00 am.

**Step:** (a) Plot the eight points $(0, 74), (2, 69), \dots, (14, 86)$ and join them with a smooth curve. The temperature falls during the night to a low of about $66\,°$F around $t = 6$ (6:00 am), then rises steadily through the morning.

**Step:** (b) 9:00 am is $t = 9$, halfway between the readings at $t = 8$ ($70\,°$F) and $t = 10$ ($78\,°$F).

**Step:** On a smooth curve through those points, the value halfway between is about the average: $\frac{70 + 78}{2} = 74\,°$F.

**Answer:** (b) About $74\,°$F at 9:00 am.

---

## §1.1 Exercise 24

? **From Stewart §1.1 #24.** Researchers measured the blood alcohol concentration (BAC, in g/dL) of eight adult men after rapid consumption of $30$ mL of ethanol, and averaged the results.

| $t$ (hours) | $0$ | $0.2$ | $0.5$ | $0.75$ | $1.0$ | $1.25$ | $1.5$ |
|---|---|---|---|---|---|---|---|
| BAC | $0$ | $0.025$ | $0.041$ | $0.040$ | $0.033$ | $0.029$ | $0.024$ |

| $t$ (hours) | $1.75$ | $2.0$ | $2.25$ | $2.5$ | $3.0$ | $3.5$ | $4.0$ |
|---|---|---|---|---|---|---|---|
| BAC | $0.022$ | $0.018$ | $0.015$ | $0.012$ | $0.007$ | $0.003$ | $0.001$ |

(a) Sketch the graph of the BAC as a function of $t$. (b) Use your graph to describe how the effect of alcohol varies with time.

**Step:** (a) Plot the $14$ points and join them smoothly. The curve shoots up from $0$, peaks near $(0.5, 0.041)$, then comes down slowly, almost reaching $0$ at $t = 4$.

**Step:** (b) Read the shape in words. In the first half hour the BAC rises **quickly**: the alcohol is absorbed into the blood.

**Step:** The maximum, about $0.041$ g/dL, comes after roughly $30$–$45$ minutes.

**Step:** After that the BAC decreases **gradually**, as the body removes the alcohol. It takes about $4$ hours to return to almost $0$.

**Answer:** The effect rises fast, peaks after about half an hour, then fades slowly over about $4$ hours.

---

## §1.1 Exercise 25

? **From Stewart §1.1 #25.** If $f(x) = 3x^2 - x + 2$, find $f(2)$, $f(-2)$, $f(a)$, $f(-a)$, $f(a + 1)$, $2f(a)$, $f(2a)$, $f(a^2)$, $[f(a)]^2$ and $f(a + h)$.

**Step:** Numbers: $f(2) = 3(4) - 2 + 2 = 12$ and $f(-2) = 3(4) + 2 + 2 = 16$.

**Step:** $f(a) = 3a^2 - a + 2$. For $f(-a)$, replace $x$ by $(-a)$: $3(-a)^2 - (-a) + 2 = 3a^2 + a + 2$.

**Step:** $f(a + 1) = 3(a + 1)^2 - (a + 1) + 2 = 3a^2 + 6a + 3 - a - 1 + 2 = 3a^2 + 5a + 4$.

**Step:** Doubling **outside** versus **inside** $f$: $2f(a) = 6a^2 - 2a + 4$, while $f(2a) = 3(2a)^2 - 2a + 2 = 12a^2 - 2a + 2$. They are different.

**Step:** $f(a^2) = 3a^4 - a^2 + 2$, while $[f(a)]^2 = (3a^2 - a + 2)^2$: squaring the input is not squaring the output.

**Step:** $f(a + h) = 3(a^2 + 2ah + h^2) - (a + h) + 2 = 3a^2 + 6ah + 3h^2 - a - h + 2$.

**Answer:** $12$; $16$; $3a^2 - a + 2$; $3a^2 + a + 2$; $3a^2 + 5a + 4$; $6a^2 - 2a + 4$; $12a^2 - 2a + 2$; $3a^4 - a^2 + 2$; $(3a^2 - a + 2)^2$; $3a^2 + 6ah + 3h^2 - a - h + 2$.

---

## §1.1 Exercise 26

? **From Stewart §1.1 #26.** A spherical balloon with radius $r$ inches has volume $V(r) = \frac43\pi r^3$. Find a function that represents the amount of air required to inflate the balloon from a radius of $r$ inches to a radius of $r + 1$ inches.

**Step:** The air needed is the **difference** of the two volumes: $V(r + 1) - V(r)$.

**Step:** Expand the cube: $(r + 1)^3 = r^3 + 3r^2 + 3r + 1$.

**Step:** So $V(r + 1) - V(r) = \frac43\pi\left(r^3 + 3r^2 + 3r + 1 - r^3\right) = \frac43\pi\left(3r^2 + 3r + 1\right)$.

**Answer:** $\frac43\pi\left(3r^2 + 3r + 1\right)$ cubic inches.

---

## §1.1 Exercise 27

? **From Stewart §1.1 #27.** Let $f(x) = 4 + 3x - x^2$. Evaluate and simplify the difference quotient $\dfrac{f(3 + h) - f(3)}{h}$.

**Answer:** $-3 - h$

**Explain:** $f(3) = 4 + 9 - 9 = 4$. $f(3 + h) = 4 + 9 + 3h - (9 + 6h + h^2) = 4 - 3h - h^2$. So the top is $(4 - 3h - h^2) - 4 = -3h - h^2 = h(-3 - h)$, and dividing by $h$ gives $-3 - h$.

---

## §1.1 Exercise 28

? **From Stewart §1.1 #28.** Let $f(x) = x^3$. Evaluate and simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** $3a^2 + 3ah + h^2$

**Explain:** $(a + h)^3 = a^3 + 3a^2h + 3ah^2 + h^3$. Subtracting $a^3$ leaves $3a^2h + 3ah^2 + h^3 = h(3a^2 + 3ah + h^2)$. Cancel $h$.

---

## §1.1 Exercise 29

? **From Stewart §1.1 #29.** Let $f(x) = \dfrac1x$. Evaluate and simplify $\dfrac{f(x) - f(a)}{x - a}$.

**Answer:** $-\frac{1}{ax}$

**Explain:** Combine the top: $\frac1x - \frac1a = \frac{a - x}{ax} = \frac{-(x - a)}{ax}$. Dividing by $x - a$ cancels that factor and leaves $-\frac{1}{ax}$.

---

## §1.1 Exercise 30

? **From Stewart §1.1 #30.** Let $f(x) = \dfrac{x + 3}{x + 1}$. Evaluate and simplify $\dfrac{f(x) - f(1)}{x - 1}$.

**Answer:** $-\frac{1}{x + 1}$

**Explain:** $f(1) = \frac42 = 2$. Then $f(x) - 2 = \frac{x + 3 - 2(x + 1)}{x + 1} = \frac{1 - x}{x + 1} = \frac{-(x - 1)}{x + 1}$. Dividing by $x - 1$ leaves $-\frac{1}{x + 1}$.

---

## §1.1 Exercise 31

? **From Stewart §1.1 #31.** Find the domain of $f(x) = \dfrac{x + 4}{x^2 - 9}$.

**Step:** The only danger is the denominator: $x^2 - 9 = 0$ when $x = 3$ or $x = -3$.

**Step:** Remove both.

**Answer:** $\{x \mid x \neq \pm 3\} = (-\infty, -3) \cup (-3, 3) \cup (3, \infty)$.

---

## §1.1 Exercise 32

? **From Stewart §1.1 #32.** Find the domain of $f(x) = \dfrac{2x^3 - 5}{x^2 + x - 6}$.

**Step:** Factor the denominator: $x^2 + x - 6 = (x + 3)(x - 2)$.

**Step:** It is $0$ at $x = -3$ and $x = 2$. Remove both.

**Answer:** $(-\infty, -3) \cup (-3, 2) \cup (2, \infty)$.

---

## §1.1 Exercise 33

? **From Stewart §1.1 #33.** Find the domain of $f(t) = \sqrt[3]{2t - 1}$.

**Step:** A **cube** root is defined for every real number, negative ones included ($\sqrt[3]{-8} = -2$).

**Step:** There is no denominator, so nothing can fail.

**Answer:** $\mathbb{R}$.

---

## §1.1 Exercise 34

? **From Stewart §1.1 #34.** Find the domain of $g(t) = \sqrt{3 - t} - \sqrt{2 + t}$.

**Step:** First root: $3 - t \ge 0$, so $t \le 3$.

**Step:** Second root: $2 + t \ge 0$, so $t \ge -2$.

**Step:** Both must hold.

**Answer:** $[-2, 3]$.

---

## §1.1 Exercise 35

? **From Stewart §1.1 #35.** Find the domain of $h(x) = \dfrac{1}{\sqrt[4]{x^2 - 5x}}$.

**Step:** An even ($4$th) root needs $x^2 - 5x \ge 0$, and it sits in a denominator, so it must also be non-zero. Together: $x^2 - 5x > 0$.

**Step:** Factor: $x(x - 5) > 0$. A product is positive when both factors have the same sign.

**Step:** Both positive: $x > 5$. Both negative: $x < 0$.

**Answer:** $(-\infty, 0) \cup (5, \infty)$.

---

## §1.1 Exercise 36

? **From Stewart §1.1 #36.** Find the domain of $f(u) = \dfrac{u + 1}{1 + \dfrac{1}{u + 1}}$.

**Step:** The inner fraction $\frac{1}{u + 1}$ needs $u \neq -1$.

**Step:** The main denominator must be non-zero: $1 + \frac{1}{u + 1} = 0 \iff \frac{1}{u + 1} = -1 \iff u + 1 = -1 \iff u = -2$.

**Step:** Remove both values. (Simplifying first to $\frac{(u + 1)^2}{u + 2}$ would lose the condition $u \neq -1$.)

**Answer:** $\{u \mid u \neq -2,\ u \neq -1\}$.

---

## §1.1 Exercise 37

? **From Stewart §1.1 #37.** Find the domain of $F(p) = \sqrt{2 - \sqrt{p}}$.

**Step:** The inner root needs $p \ge 0$.

**Step:** The outer root needs $2 - \sqrt p \ge 0$, so $\sqrt p \le 2$, that is $p \le 4$.

**Answer:** $[0, 4]$.

---

## §1.1 Exercise 38

? **From Stewart §1.1 #38.** Find the domain and range and sketch the graph of $h(x) = \sqrt{4 - x^2}$.

**Step:** Domain: $4 - x^2 \ge 0 \iff x^2 \le 4 \iff -2 \le x \le 2$.

**Step:** Range: $4 - x^2$ runs from $0$ (at $x = \pm 2$) up to $4$ (at $x = 0$), so $h(x)$ runs from $0$ to $2$.

**Step:** Graph: $y = \sqrt{4 - x^2}$ means $y \ge 0$ and $x^2 + y^2 = 4$. It is the **top half of the circle** of radius $2$ centred at the origin.

**Answer:** Domain $[-2, 2]$, range $[0, 2]$; the graph is the upper semicircle of radius $2$.

---

## §1.1 Exercise 39

? **From Stewart §1.1 #39.** Find the domain and sketch the graph of $f(x) = 1.6x - 2.4$.

**Step:** A polynomial is defined for every $x$, so the domain is $\mathbb{R}$.

**Step:** The graph is a line with slope $1.6$ and $y$-intercept $-2.4$.

**Step:** Its $x$-intercept: $1.6x = 2.4$, so $x = 1.5$. Draw the line through $(0, -2.4)$ and $(1.5, 0)$.

**Answer:** Domain $\mathbb{R}$; a rising line through $(0, -2.4)$ and $(1.5, 0)$.

---

## §1.1 Exercise 40

? **From Stewart §1.1 #40.** Find the domain and sketch the graph of $g(t) = \dfrac{t^2 - 1}{t + 1}$.

**Step:** Domain: $t + 1 \neq 0$, so $t \neq -1$.

**Step:** Simplify for $t \neq -1$: $\frac{(t - 1)(t + 1)}{t + 1} = t - 1$.

**Step:** So the graph is the line $y = t - 1$ with **one point missing**: at $t = -1$ the line would be at $y = -2$, so draw an open circle at $(-1, -2)$.

**Answer:** Domain $\{t \mid t \neq -1\}$; the line $y = t - 1$ with a hole at $(-1, -2)$.

---

## §1.1 Exercise 41

? **From Stewart §1.1 #41.** Evaluate $f(-3)$, $f(0)$ and $f(2)$, then sketch the graph, for
$$f(x) = \begin{cases} x + 2 & \text{if } x < 0, \\ 1 - x & \text{if } x \ge 0. \end{cases}$$

**Step:** $-3 < 0$: first piece, $f(-3) = -3 + 2 = -1$.

**Step:** $0 \ge 0$: second piece, $f(0) = 1 - 0 = 1$. And $f(2) = 1 - 2 = -1$.

**Step:** Graph: for $x < 0$ the line $y = x + 2$, ending with an open circle at $(0, 2)$; for $x \ge 0$ the line $y = 1 - x$, starting with a solid dot at $(0, 1)$. The graph jumps down at $x = 0$.

**Answer:** $f(-3) = -1$, $f(0) = 1$, $f(2) = -1$.

---

## §1.1 Exercise 42

? **From Stewart §1.1 #42.** Evaluate $f(-3)$, $f(0)$ and $f(2)$, then sketch the graph, for
$$f(x) = \begin{cases} 3 - \frac12 x & \text{if } x < 2, \\ 2x - 5 & \text{if } x \ge 2. \end{cases}$$

**Step:** $-3 < 2$: $f(-3) = 3 + \frac32 = \frac92$. $0 < 2$: $f(0) = 3$.

**Step:** $2 \ge 2$: second piece, $f(2) = 4 - 5 = -1$.

**Step:** Graph: a falling line ending with an open circle at $(2, 2)$, then a rising line starting with a solid dot at $(2, -1)$.

**Answer:** $f(-3) = \frac92$, $f(0) = 3$, $f(2) = -1$.

---

## §1.1 Exercise 43

? **From Stewart §1.1 #43.** Evaluate $f(-3)$, $f(0)$ and $f(2)$, then sketch the graph, for
$$f(x) = \begin{cases} x + 1 & \text{if } x \le -1, \\ x^2 & \text{if } x > -1. \end{cases}$$

**Step:** $-3 \le -1$: $f(-3) = -3 + 1 = -2$.

**Step:** $0 > -1$: $f(0) = 0^2 = 0$. And $f(2) = 4$.

**Step:** Graph: the line $y = x + 1$ up to a solid dot at $(-1, 0)$; then the parabola $y = x^2$ starting with an open circle at $(-1, 1)$.

**Answer:** $f(-3) = -2$, $f(0) = 0$, $f(2) = 4$.

---

## §1.1 Exercise 44

? **From Stewart §1.1 #44.** Evaluate $f(-3)$, $f(0)$ and $f(2)$, then sketch the graph, for
$$f(x) = \begin{cases} -1 & \text{if } x \le 1, \\ 7 - 2x & \text{if } x > 1. \end{cases}$$

**Step:** $-3 \le 1$ and $0 \le 1$: both use the constant piece, $f(-3) = f(0) = -1$.

**Step:** $2 > 1$: $f(2) = 7 - 4 = 3$.

**Step:** Graph: the horizontal ray $y = -1$ ending with a solid dot at $(1, -1)$; then a falling line starting with an open circle at $(1, 5)$.

**Answer:** $f(-3) = -1$, $f(0) = -1$, $f(2) = 3$.

---

## §1.1 Exercise 45

? **From Stewart §1.1 #45.** Sketch the graph of $f(x) = x + \lvert x \rvert$.

**Step:** Split where the inside of $\lvert x \rvert$ changes sign, at $x = 0$.

**Step:** For $x \ge 0$: $\lvert x \rvert = x$, so $f(x) = 2x$.

**Step:** For $x < 0$: $\lvert x \rvert = -x$, so $f(x) = x - x = 0$.

**Answer:** $f(x) = 0$ for $x < 0$ and $2x$ for $x \ge 0$: the negative $x$-axis, then a ray of slope $2$ from the origin.

---

## §1.1 Exercise 46

? **From Stewart §1.1 #46.** Sketch the graph of $f(x) = \lvert x + 2 \rvert$.

**Step:** The inside $x + 2$ changes sign at $x = -2$.

**Step:** For $x \ge -2$: $f(x) = x + 2$. For $x < -2$: $f(x) = -x - 2$.

**Step:** This is the V of $\lvert x \rvert$ shifted $2$ units **left**.

**Answer:** A V with its corner at $(-2, 0)$, slopes $-1$ and $+1$.

---

## §1.1 Exercise 47

? **From Stewart §1.1 #47.** Sketch the graph of $g(t) = \lvert 1 - 3t \rvert$.

**Step:** The inside $1 - 3t$ is $0$ at $t = \frac13$, positive for $t < \frac13$ and negative for $t > \frac13$.

**Step:** For $t \le \frac13$: $g(t) = 1 - 3t$. For $t > \frac13$: $g(t) = -(1 - 3t) = 3t - 1$.

**Step:** Check a point: $g(0) = 1$.

**Answer:** A V with its corner at $\left(\frac13, 0\right)$, slopes $-3$ and $+3$, crossing the vertical axis at $1$.

---

## §1.1 Exercise 48

? **From Stewart §1.1 #48.** Sketch the graph of $h(t) = \lvert t \rvert + \lvert t + 1 \rvert$.

**Step:** The insides change sign at $t = 0$ and $t = -1$. These split the line into three intervals.

**Step:** $t < -1$: both insides are negative, $h(t) = -t - (t + 1) = -2t - 1$.

**Step:** $-1 \le t \le 0$: $\lvert t \rvert = -t$ and $\lvert t + 1 \rvert = t + 1$, so $h(t) = -t + t + 1 = 1$.

**Step:** $t > 0$: both positive, $h(t) = t + t + 1 = 2t + 1$.

**Answer:** $h(t) = -2t - 1$ for $t < -1$, $1$ for $-1 \le t \le 0$, $2t + 1$ for $t > 0$: a flat bottom at height $1$ between $-1$ and $0$, with slopes $-2$ and $2$ outside.

---

## §1.1 Exercise 49

? **From Stewart §1.1 #49.** Sketch the graph of
$$f(x) = \begin{cases} \lvert x \rvert & \text{if } \lvert x \rvert \le 1, \\ 1 & \text{if } \lvert x \rvert > 1. \end{cases}$$

**Step:** $\lvert x \rvert \le 1$ means $-1 \le x \le 1$. There $f(x) = \lvert x \rvert$: a small V from $(-1, 1)$ down to $(0, 0)$ and up to $(1, 1)$.

**Step:** $\lvert x \rvert > 1$ means $x < -1$ or $x > 1$. There $f(x) = 1$: two horizontal rays at height $1$.

**Step:** At $x = \pm 1$ both pieces give height $1$, so the graph has no jumps.

**Answer:** A horizontal line at height $1$ with a V-shaped dip down to the origin between $x = -1$ and $x = 1$.

---

## §1.1 Exercise 50

? **From Stewart §1.1 #50.** Sketch the graph of $g(x) = \big\lvert \lvert x \rvert - 1 \big\rvert$.

**Step:** Start from $\lvert x \rvert$: a V with corner at the origin.

**Step:** $\lvert x \rvert - 1$ shifts it down $1$: corner at $(0, -1)$, crossing the axis at $x = \pm 1$.

**Step:** The outer bars flip every negative part up: between $-1$ and $1$ the piece below the axis becomes $1 - \lvert x \rvert$, a peak at $(0, 1)$.

**Answer:** A W shape: zeros at $x = \pm 1$, a peak of height $1$ at $x = 0$, and slopes $\pm 1$ outside.

---

## §1.1 Exercise 51

? **From Stewart §1.1 #51.** Find an expression for the function whose graph is the line segment joining $(1, -3)$ and $(5, 7)$.

**Step:** Slope: $m = \frac{7 - (-3)}{5 - 1} = \frac{10}{4} = \frac52$.

**Step:** Point-slope form through $(1, -3)$: $y = \frac52(x - 1) - 3 = \frac52 x - \frac{11}{2}$.

**Step:** A **segment**, not a whole line: restrict $x$ to the interval between the endpoints.

**Answer:** $f(x) = \frac52 x - \frac{11}{2}$, $1 \le x \le 5$.

---

## §1.1 Exercise 52

? **From Stewart §1.1 #52.** Find an expression for the function whose graph is the line segment joining $(-5, 10)$ and $(7, -10)$.

**Step:** Slope: $m = \frac{-10 - 10}{7 - (-5)} = \frac{-20}{12} = -\frac53$.

**Step:** Point-slope through $(-5, 10)$: $y = -\frac53(x + 5) + 10 = -\frac53 x - \frac{25}{3} + \frac{30}{3} = -\frac53 x + \frac53$.

**Step:** Check $(7, -10)$: $-\frac{35}{3} + \frac53 = -10$ ✓.

**Answer:** $f(x) = -\frac53 x + \frac53$, $-5 \le x \le 7$.

---

## §1.1 Exercise 53

? **From Stewart §1.1 #53.** Find an expression for the function whose graph is the bottom half of the parabola $x + (y - 1)^2 = 0$.

**Step:** Solve for $y$: $(y - 1)^2 = -x$, so $y - 1 = \pm\sqrt{-x}$ (this needs $x \le 0$).

**Step:** The **bottom** half has the smaller $y$-values: take the minus sign.

**Answer:** $f(x) = 1 - \sqrt{-x}$, $x \le 0$.

---

## §1.1 Exercise 54

? **From Stewart §1.1 #54.** Find an expression for the function whose graph is the top half of the circle $x^2 + (y - 2)^2 = 4$.

**Step:** Solve for $y$: $(y - 2)^2 = 4 - x^2$, so $y = 2 \pm \sqrt{4 - x^2}$.

**Step:** The **top** half takes the plus sign. The root needs $4 - x^2 \ge 0$, so $-2 \le x \le 2$.

**Answer:** $f(x) = 2 + \sqrt{4 - x^2}$, $-2 \le x \le 2$.

---

## Part 2: Stewart §1.3 (#31–66)

The tools for this part:

1. **Combinations:** domain $D(f) \cap D(g)$, and for $\frac fg$ also remove the zeros of $g$.
2. **Composition** $(f \circ g)(x) = f(g(x))$: put the whole of $g(x)$, in brackets, wherever $f$ has an $x$.
3. **Domain of $f \circ g$:** $x \in D(g)$ and $g(x) \in D(f)$. Work it out **before** simplifying.
4. **Decomposition:** read from the inside out; the last operation is the outer function.

---

## §1.3 Exercise 31

? **From Stewart §1.3 #31.** Let $f(x) = x^3 + 2x^2$ and $g(x) = 3x^2 - 1$. Find (a) $f + g$, (b) $f - g$, (c) $fg$, (d) $\frac fg$, and state their domains.

**Step:** (a) $f + g = x^3 + 5x^2 - 1$. (b) $f - g = x^3 + 2x^2 - 3x^2 + 1 = x^3 - x^2 + 1$.

**Step:** (c) $fg = (x^3 + 2x^2)(3x^2 - 1) = 3x^5 - x^3 + 6x^4 - 2x^2 = 3x^5 + 6x^4 - x^3 - 2x^2$.

**Step:** Polynomials are defined everywhere, so (a), (b), (c) have domain $\mathbb{R}$.

**Step:** (d) $\frac fg = \frac{x^3 + 2x^2}{3x^2 - 1}$, which needs $3x^2 - 1 \neq 0$, that is $x \neq \pm\frac{1}{\sqrt3}$.

**Answer:** (a) $x^3 + 5x^2 - 1$, (b) $x^3 - x^2 + 1$, (c) $3x^5 + 6x^4 - x^3 - 2x^2$, all on $\mathbb{R}$; (d) $\frac{x^3 + 2x^2}{3x^2 - 1}$, $x \neq \pm\frac{1}{\sqrt3}$.

---

## §1.3 Exercise 32

? **From Stewart §1.3 #32.** Let $f(x) = \sqrt{3 - x}$ and $g(x) = \sqrt{x^2 - 1}$. Find $f + g$, $f - g$, $fg$, $\frac fg$ and their domains.

**Step:** $D(f)$: $3 - x \ge 0$, so $x \le 3$. $D(g)$: $x^2 \ge 1$, so $x \le -1$ or $x \ge 1$.

**Step:** Intersection: $(-\infty, -1] \cup [1, 3]$. This is the domain of $f + g = \sqrt{3 - x} + \sqrt{x^2 - 1}$, of $f - g = \sqrt{3 - x} - \sqrt{x^2 - 1}$, and of $fg = \sqrt{(3 - x)(x^2 - 1)}$.

**Step:** For $\frac fg = \frac{\sqrt{3 - x}}{\sqrt{x^2 - 1}}$, also remove the zeros of $g$: $x = \pm 1$.

**Answer:** $f \pm g$ and $fg$: $(-\infty, -1] \cup [1, 3]$. $\frac fg$: $(-\infty, -1) \cup (1, 3]$.

---

## §1.3 Exercise 33

? **From Stewart §1.3 #33.** Let $f(x) = 3x + 5$ and $g(x) = x^2 + x$. Find (a) $f \circ g$, (b) $g \circ f$, (c) $f \circ f$, (d) $g \circ g$ and their domains.

**Step:** (a) $f(g(x)) = 3(x^2 + x) + 5 = 3x^2 + 3x + 5$.

**Step:** (b) $g(f(x)) = (3x + 5)^2 + (3x + 5) = 9x^2 + 30x + 25 + 3x + 5 = 9x^2 + 33x + 30$.

**Step:** (c) $f(f(x)) = 3(3x + 5) + 5 = 9x + 20$.

**Step:** (d) $g(g(x)) = (x^2 + x)^2 + (x^2 + x) = x^4 + 2x^3 + x^2 + x^2 + x = x^4 + 2x^3 + 2x^2 + x$.

**Answer:** $3x^2 + 3x + 5$; $9x^2 + 33x + 30$; $9x + 20$; $x^4 + 2x^3 + 2x^2 + x$. All domains are $\mathbb{R}$ (polynomials into polynomials).

---

## §1.3 Exercise 34

? **From Stewart §1.3 #34.** Let $f(x) = x^3 - 2$ and $g(x) = 1 - 4x$. Find $f \circ g$, $g \circ f$, $f \circ f$, $g \circ g$ and their domains.

**Step:** $f(g(x)) = (1 - 4x)^3 - 2$.

**Step:** $g(f(x)) = 1 - 4(x^3 - 2) = 9 - 4x^3$.

**Step:** $f(f(x)) = (x^3 - 2)^3 - 2$.

**Step:** $g(g(x)) = 1 - 4(1 - 4x) = 16x - 3$.

**Answer:** $(1 - 4x)^3 - 2$; $9 - 4x^3$; $(x^3 - 2)^3 - 2$; $16x - 3$. All domains $\mathbb{R}$.

---

## §1.3 Exercise 35

? **From Stewart §1.3 #35.** Let $f(x) = \sqrt{x + 1}$ and $g(x) = 4x - 3$. Find $f \circ g$, $g \circ f$, $f \circ f$, $g \circ g$ and their domains.

**Step:** (a) $f(g(x)) = \sqrt{4x - 2}$. Domain: $g(x) \ge -1$, so $4x - 3 \ge -1$, $x \ge \frac12$. (This is the slides' Example 1.)

**Step:** (b) $g(f(x)) = 4\sqrt{x + 1} - 3$. Domain: $x \in D(f) = [-1, \infty)$; $g$ accepts anything.

**Step:** (c) $f(f(x)) = \sqrt{\sqrt{x + 1} + 1}$. Domain: $x \ge -1$ for the inner root; then $\sqrt{x + 1} + 1 \ge 1 > -1$ always, so nothing more.

**Step:** (d) $g(g(x)) = 4(4x - 3) - 3 = 16x - 15$, domain $\mathbb{R}$.

**Answer:** $\sqrt{4x - 2}$ on $\left[\frac12, \infty\right)$; $4\sqrt{x + 1} - 3$ on $[-1, \infty)$; $\sqrt{\sqrt{x + 1} + 1}$ on $[-1, \infty)$; $16x - 15$ on $\mathbb{R}$.

---

## §1.3 Exercise 36

? **From Stewart §1.3 #36.** Let $f(x) = \sin x$ and $g(x) = x^2 + 1$. Find $f \circ g$, $g \circ f$, $f \circ f$, $g \circ g$ and their domains.

**Step:** $f(g(x)) = \sin(x^2 + 1)$: square, add $1$, then take the sine.

**Step:** $g(f(x)) = \sin^2 x + 1$: take the sine, then square and add $1$.

**Step:** $f(f(x)) = \sin(\sin x)$ and $g(g(x)) = (x^2 + 1)^2 + 1 = x^4 + 2x^2 + 2$.

**Answer:** $\sin(x^2 + 1)$; $\sin^2 x + 1$; $\sin(\sin x)$; $x^4 + 2x^2 + 2$. All domains $\mathbb{R}$, because $\sin$ and polynomials accept every real number.

---

## §1.3 Exercise 37

? **From Stewart §1.3 #37.** Let $f(x) = x + \dfrac1x$ and $g(x) = \dfrac{x + 1}{x + 2}$. Find $f \circ g$, $g \circ f$, $f \circ f$, $g \circ g$ and their domains.

**Step:** (a) $f(g(x)) = \frac{x + 1}{x + 2} + \frac{x + 2}{x + 1}$. Domain: $x \neq -2$ (for $g$), and $g(x) \neq 0$ (for $f$), that is $x \neq -1$.

**Step:** (b) $g(f(x)) = \dfrac{x + \frac1x + 1}{x + \frac1x + 2}$. Multiply top and bottom by $x$: $\dfrac{x^2 + x + 1}{x^2 + 2x + 1} = \dfrac{x^2 + x + 1}{(x + 1)^2}$. Domain: $x \neq 0$, and $f(x) \neq -2$; $x + \frac1x = -2 \iff (x + 1)^2 = 0 \iff x = -1$. So $x \neq 0, -1$.

**Step:** (c) $f(f(x)) = \left(x + \frac1x\right) + \dfrac{1}{x + \frac1x} = x + \frac1x + \frac{x}{x^2 + 1}$. Domain: $x \neq 0$; $f(x) = 0$ never happens for real $x$.

**Step:** (d) $g(g(x)) = \dfrac{\frac{x + 1}{x + 2} + 1}{\frac{x + 1}{x + 2} + 2} = \dfrac{(x + 1) + (x + 2)}{(x + 1) + 2(x + 2)} = \dfrac{2x + 3}{3x + 5}$. Domain: $x \neq -2$, and $g(x) \neq -2$: $x + 1 = -2x - 4 \iff x = -\frac53$.

**Answer:** (a) $x \neq -2, -1$; (b) $\frac{x^2 + x + 1}{(x + 1)^2}$, $x \neq 0, -1$; (c) $x + \frac1x + \frac{x}{x^2 + 1}$, $x \neq 0$; (d) $\frac{2x + 3}{3x + 5}$, $x \neq -2, -\frac53$.

---

## §1.3 Exercise 38

? **From Stewart §1.3 #38.** Let $f(x) = \dfrac{x}{1 + x}$ and $g(x) = \sin 2x$. Find $f \circ g$, $g \circ f$, $f \circ f$, $g \circ g$ and their domains.

**Step:** (a) $f(g(x)) = \frac{\sin 2x}{1 + \sin 2x}$. Needs $\sin 2x \neq -1$, that is $2x \neq -\frac\pi2 + 2n\pi$, so $x \neq -\frac\pi4 + n\pi$ ($n$ an integer).

**Step:** (b) $g(f(x)) = \sin\frac{2x}{1 + x}$. Needs $x \in D(f)$: $x \neq -1$.

**Step:** (c) $f(f(x)) = \dfrac{\frac{x}{1 + x}}{1 + \frac{x}{1 + x}} = \dfrac{x}{(1 + x) + x} = \dfrac{x}{2x + 1}$. Needs $x \neq -1$ and $f(x) \neq -1$: $x = -1 - x \iff x = -\frac12$.

**Step:** (d) $g(g(x)) = \sin(2\sin 2x)$, domain $\mathbb{R}$.

**Answer:** (a) $x \neq -\frac\pi4 + n\pi$; (b) $x \neq -1$; (c) $\frac{x}{2x + 1}$, $x \neq -1, -\frac12$; (d) $\sin(2\sin 2x)$ on $\mathbb{R}$.

---

## §1.3 Exercise 39

? **From Stewart §1.3 #39.** Let $f(x) = 3x - 2$, $g(x) = \sin x$ and $h(x) = x^2$. Find $f \circ g \circ h$.

**Answer:** $3\sin(x^2) - 2$

**Explain:** Work from the inside: $h(x) = x^2$, then $g(x^2) = \sin(x^2)$, then $f(\sin(x^2)) = 3\sin(x^2) - 2$. Note $\sin(x^2)$, not $\sin^2 x$: the square acts first.

---

## §1.3 Exercise 40

? **From Stewart §1.3 #40.** Let $f(x) = \lvert x - 4 \rvert$, $g(x) = 2^x$ and $h(x) = \sqrt x$. Find $f \circ g \circ h$.

**Step:** Innermost: $h(x) = \sqrt x$.

**Step:** Then $g(\sqrt x) = 2^{\sqrt x}$.

**Step:** Then $f\left(2^{\sqrt x}\right) = \left\lvert 2^{\sqrt x} - 4 \right\rvert$.

**Answer:** $(f \circ g \circ h)(x) = \left\lvert 2^{\sqrt x} - 4 \right\rvert$, for $x \ge 0$.

---

## §1.3 Exercise 41

? **From Stewart §1.3 #41.** Let $f(x) = \sqrt{x - 3}$, $g(x) = x^2$ and $h(x) = x^3 + 2$. Find $f \circ g \circ h$.

**Step:** $h(x) = x^3 + 2$, then $g(x^3 + 2) = (x^3 + 2)^2 = x^6 + 4x^3 + 4$.

**Step:** Then $f$ subtracts $3$ and takes the root: $\sqrt{x^6 + 4x^3 + 4 - 3}$.

**Answer:** $\sqrt{x^6 + 4x^3 + 1}$.

---

## §1.3 Exercise 42

? **From Stewart §1.3 #42.** Let $f(x) = \tan x$, $g(x) = \dfrac{x}{x - 1}$ and $h(x) = \sqrt[3]{x}$. Find $f \circ g \circ h$.

**Step:** $h(x) = \sqrt[3]x$.

**Step:** $g\left(\sqrt[3]x\right) = \dfrac{\sqrt[3]x}{\sqrt[3]x - 1}$.

**Step:** Apply $\tan$ to the whole thing.

**Answer:** $\tan\left(\dfrac{\sqrt[3]x}{\sqrt[3]x - 1}\right)$.

---

## §1.3 Exercise 43

? **From Stewart §1.3 #43.** Express $F(x) = (2x + x^2)^4$ in the form $f \circ g$.

**Step:** Inside out: first compute $2x + x^2$, then raise it to the $4$th power.

**Step:** Check: $f(g(x)) = (2x + x^2)^4$ ✓.

**Answer:** $g(x) = 2x + x^2$, $f(x) = x^4$.

---

## §1.3 Exercise 44

? **From Stewart §1.3 #44.** Express $F(x) = \cos^2 x$ in the form $f \circ g$.

**Step:** $\cos^2 x$ means $(\cos x)^2$: first the cosine, then the square.

**Answer:** $g(x) = \cos x$, $f(x) = x^2$.

---

## §1.3 Exercise 45

? **From Stewart §1.3 #45.** Express $F(x) = \dfrac{\sqrt[3]x}{1 + \sqrt[3]x}$ in the form $f \circ g$.

**Step:** The cube root $\sqrt[3]x$ appears twice. Call it the inner function.

**Step:** With $u = \sqrt[3]x$, $F = \frac{u}{1 + u}$.

**Answer:** $g(x) = \sqrt[3]x$, $f(x) = \dfrac{x}{1 + x}$.

---

## §1.3 Exercise 46

? **From Stewart §1.3 #46.** Express $G(x) = \sqrt[3]{\dfrac{x}{1 + x}}$ in the form $f \circ g$.

**Step:** Inside out: first compute $\frac{x}{1 + x}$, then take the cube root.

**Step:** This is #45 with the two layers swapped: composition order matters.

**Answer:** $g(x) = \dfrac{x}{1 + x}$, $f(x) = \sqrt[3]x$.

---

## §1.3 Exercise 47

? **From Stewart §1.3 #47.** Express $v(t) = \sec(t^2)\tan(t^2)$ in the form $f \circ g$.

**Step:** The expression $t^2$ appears in both factors: it is the inner function.

**Step:** With $u = t^2$, $v = \sec u \tan u$.

**Answer:** $g(t) = t^2$, $f(t) = \sec t \tan t$.

---

## §1.3 Exercise 48

? **From Stewart §1.3 #48.** Express $u(t) = \dfrac{\tan t}{1 + \tan t}$ in the form $f \circ g$.

**Step:** $\tan t$ appears twice: it is the inner function.

**Answer:** $g(t) = \tan t$, $f(t) = \dfrac{t}{1 + t}$.

---

## §1.3 Exercise 49

? **From Stewart §1.3 #49.** Express $R(x) = \sqrt{\sqrt x - 1}$ in the form $f \circ g \circ h$.

**Step:** Three operations, from the inside: take the square root, subtract $1$, take the square root again.

**Step:** Check: $f(g(h(x))) = f(g(\sqrt x)) = f(\sqrt x - 1) = \sqrt{\sqrt x - 1}$ ✓.

**Answer:** $h(x) = \sqrt x$, $g(x) = x - 1$, $f(x) = \sqrt x$.

---

## §1.3 Exercise 50

? **From Stewart §1.3 #50.** Express $H(x) = \sqrt[8]{2 + \lvert x \rvert}$ in the form $f \circ g \circ h$.

**Step:** From the inside: absolute value, add $2$, take the $8$th root.

**Answer:** $h(x) = \lvert x \rvert$, $g(x) = 2 + x$, $f(x) = \sqrt[8]x$.

---

## §1.3 Exercise 51

? **From Stewart §1.3 #51.** Express $S(t) = \sin^2(\cos t)$ in the form $f \circ g \circ h$.

**Step:** $\sin^2(\cos t) = \big(\sin(\cos t)\big)^2$.

**Step:** From the inside: cosine, then sine, then square.

**Answer:** $h(t) = \cos t$, $g(t) = \sin t$, $f(t) = t^2$.

---

## §1.3 Exercise 52

? **From Stewart §1.3 #52.** Use the table to evaluate (a) $f(g(1))$, (b) $g(f(1))$, (c) $f(f(1))$, (d) $g(g(1))$, (e) $(g \circ f)(3)$, (f) $(f \circ g)(6)$.

| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $f(x)$ | $3$ | $1$ | $4$ | $2$ | $2$ | $5$ |
| $g(x)$ | $6$ | $3$ | $2$ | $1$ | $2$ | $3$ |

**Step:** Always look up the **inner** value first, then feed it to the outer function.

**Step:** (a) $g(1) = 6$, $f(6) = 5$. (b) $f(1) = 3$, $g(3) = 2$.

**Step:** (c) $f(1) = 3$, $f(3) = 4$. (d) $g(1) = 6$, $g(6) = 3$.

**Step:** (e) $f(3) = 4$, $g(4) = 1$. (f) $g(6) = 3$, $f(3) = 4$.

**Answer:** (a) $5$, (b) $2$, (c) $4$, (d) $3$, (e) $1$, (f) $4$.

---

## §1.3 Exercise 53

? **From Stewart §1.3 #53.** Use the graphs of $f$ and $g$ (Stewart p. 44) to evaluate (a) $f(g(2))$, (b) $g(f(0))$, (c) $(f \circ g)(0)$, (d) $(g \circ f)(6)$, (e) $(g \circ g)(-2)$, (f) $(f \circ f)(4)$, or explain why it is undefined. The graphs, read off the grid:

- $f$ is defined on $[0, 6]$: a line from $(0, 0)$ down to $(2, -2)$, then a line up through $(3, 0)$, $(4, 2)$, $(5, 4)$ to $(6, 6)$.
- $g$ is defined on $[-4, 4]$: $g(-4) = 3$, a low point $g(-2) = 1$, $g(0) = 3$, $g(1) = 4$, a high point $g(2) = 5$, and $g(4) = 3$.

**Step:** (a) $g(2) = 5$, and $f(5) = 4$. (b) $f(0) = 0$, and $g(0) = 3$.

**Step:** (c) $g(0) = 3$, and $f(3) = 0$.

**Step:** (d) $f(6) = 6$, but $6$ is not in the domain $[-4, 4]$ of $g$, so $g(f(6))$ is **undefined**.

**Step:** (e) $g(-2) = 1$, and $g(1) = 4$. (f) $f(4) = 2$, and $f(2) = -2$.

**Answer:** (a) $4$, (b) $3$, (c) $0$, (d) undefined, (e) $4$, (f) $-2$.

---

## §1.3 Exercise 54

? **From Stewart §1.3 #54.** Use the graphs of $f$ and $g$ (Stewart p. 44) to estimate $f(g(x))$ for $x = -5, -4, \dots, 5$, and sketch a rough graph of $f \circ g$. Readings from the grid (estimates):

| $x$ | $-5$ | $-4$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $g(x)$ | $-0.2$ | $1.2$ | $2$ | $2.4$ | $2.6$ | $2.5$ | $2.1$ | $1.2$ | $0$ | $-1.3$ | $-4$ |

and $f$ is a U-shaped curve with $f(0) = -4$, $f(\pm1) \approx -3.5$, $f(\pm2) = -2$, $f(\pm3) = 0$, $f(\pm4) \approx 2$.

**Step:** Method: for each $x$, read $g(x)$, then read $f$ at **that** value. Since every $g(x)$ lies in $[-4, 2.6]$, we only need $f$ on that interval.

**Step:** Near the ends: $g(-5) \approx -0.2$ and $g(3) = 0$, so $f(g(x)) \approx f(0) = -4$ there.

**Step:** In the middle, $g(x)$ is between $2$ and $2.6$, where $f$ is between $-2$ and about $-0.8$: $f(g(-3)) = f(2) = -2$, $f(g(-1)) \approx f(2.6) \approx -0.8$, $f(g(0)) \approx f(2.5) \approx -1$, $f(g(1)) \approx f(2.1) \approx -1.8$.

**Step:** The rest: $f(g(-4)) \approx f(1.2) \approx -3.3$, $f(g(-2)) \approx f(2.4) \approx -1.2$, $f(g(2)) \approx f(1.2) \approx -3.3$, $f(g(4)) \approx f(-1.3) \approx -3.1$, and $f(g(5)) = f(-4) \approx 2$.

**Answer:** Approximately $-4, -3.3, -2, -1.2, -0.8, -1, -1.8, -3.3, -4, -3.1, 2$. The graph of $f \circ g$ is a hump peaking near $x = -1$ at about $-0.8$, low ($-4$) at $x = -5$ and $x = 3$, then rising steeply to about $2$ at $x = 5$. (Readings from a graph are estimates; answers within a few tenths are fine.)

---

## §1.3 Exercise 55

? **From Stewart §1.3 #55.** A stone is dropped into a lake, creating a circular ripple that travels outward at a speed of $60$ cm/s. (a) Express the radius $r$ of this circle as a function of the time $t$ (in seconds). (b) If $A$ is the area of this circle as a function of the radius, find $A \circ r$ and interpret it.

**Step:** (a) Constant speed: distance $=$ speed $\times$ time, so $r(t) = 60t$.

**Step:** (b) $A(r) = \pi r^2$. Compose: $(A \circ r)(t) = A(60t) = \pi(60t)^2 = 3600\pi t^2$.

**Step:** Interpret: $A \circ r$ takes a **time** and gives the **area** enclosed by the ripple at that time.

**Answer:** $r(t) = 60t$; $(A \circ r)(t) = 3600\pi t^2$ cm², the area inside the ripple after $t$ seconds.

---

## §1.3 Exercise 56

? **From Stewart §1.3 #56.** A spherical balloon is being inflated and its radius increases at a rate of $2$ cm/s. (a) Express the radius $r$ as a function of the time $t$ (in seconds). (b) If $V$ is the volume as a function of the radius, find $V \circ r$ and interpret it.

**Step:** (a) Starting from radius $0$: $r(t) = 2t$.

**Step:** (b) $V(r) = \frac43\pi r^3$, so $(V \circ r)(t) = \frac43\pi(2t)^3 = \frac43\pi \cdot 8t^3 = \frac{32}{3}\pi t^3$.

**Answer:** $r(t) = 2t$; $(V \circ r)(t) = \frac{32}{3}\pi t^3$ cm³, the volume of the balloon after $t$ seconds.

---

## §1.3 Exercise 57

? **From Stewart §1.3 #57.** A ship moves at $30$ km/h parallel to a straight shoreline. The ship is $6$ km from shore and passes a lighthouse at noon. (a) Express the distance $s$ between the lighthouse and the ship as a function of $d$, the distance the ship has travelled since noon. (b) Express $d$ as a function of $t$, the time in hours since noon. (c) Find $f \circ g$. What does it represent?

**Step:** (a) Picture a right triangle: one leg is the $6$ km to the shore, the other leg is the distance $d$ along the shore line, and $s$ is the hypotenuse. Pythagoras: $s = f(d) = \sqrt{d^2 + 36}$.

**Step:** (b) $d = g(t) = 30t$.

**Step:** (c) $(f \circ g)(t) = \sqrt{(30t)^2 + 36} = \sqrt{900t^2 + 36}$.

**Answer:** $f(d) = \sqrt{d^2 + 36}$, $g(t) = 30t$, $(f \circ g)(t) = \sqrt{900t^2 + 36}$: the distance from the lighthouse to the ship $t$ hours after noon.

---

## §1.3 Exercise 58

? **From Stewart §1.3 #58.** An airplane flies at $350$ mi/h at an altitude of one mile and passes directly over a radar station at time $t = 0$. (a) Express the horizontal distance $d$ (in miles) as a function of $t$. (b) Express the distance $s$ between the plane and the radar station as a function of $d$. (c) Use composition to express $s$ as a function of $t$.

**Step:** (a) $d = 350t$.

**Step:** (b) Right triangle with legs $1$ (altitude) and $d$: $s = \sqrt{d^2 + 1}$.

**Step:** (c) $s = \sqrt{(350t)^2 + 1} = \sqrt{122500t^2 + 1}$.

**Answer:** $d = 350t$; $s = \sqrt{d^2 + 1}$; $s(t) = \sqrt{122500t^2 + 1}$.

---

## §1.3 Exercise 59

? **From Stewart §1.3 #59.** The **Heaviside function** is $H(t) = 0$ for $t < 0$ and $H(t) = 1$ for $t \ge 0$. It models a switch being turned on. (a) Sketch $H$. (b) A switch is turned on at $t = 0$ and $120$ volts are applied instantaneously. Write $V(t)$ in terms of $H$. (c) The switch is turned on at $t = 5$ s with $240$ volts. Write $V(t)$ in terms of $H$.

**Step:** (a) A step: the negative $t$-axis (open circle at $(0, 0)$), then the horizontal ray $y = 1$ from a solid dot at $(0, 1)$.

**Step:** (b) Multiplying by $120$ stretches the step to height $120$: $V(t) = 120H(t)$.

**Step:** (c) Switching on at $t = 5$ is a shift **right** by $5$: replace $t$ by $t - 5$. Height $240$: $V(t) = 240H(t - 5)$.

**Answer:** (b) $V(t) = 120H(t)$; (c) $V(t) = 240H(t - 5)$.

---

## §1.3 Exercise 60

? **From Stewart §1.3 #60.** The **ramp function** $y = ctH(t)$ represents a gradually increasing voltage. (a) Sketch $y = tH(t)$. (b) The switch is turned on at $t = 0$ and the voltage increases gradually to $120$ V over $60$ s. Write $V(t)$ in terms of $H$, for $t \le 60$. (c) The switch is turned on at $t = 7$ s and the voltage increases gradually to $100$ V over $25$ s. Write $V(t)$ in terms of $H$, for $t \le 32$.

**Step:** (a) $tH(t)$ is $0$ for $t < 0$ and $t$ for $t \ge 0$: flat, then the line $y = t$.

**Step:** (b) The voltage rises at $\frac{120}{60} = 2$ V/s, so $V(t) = 2tH(t)$ for $t \le 60$.

**Step:** (c) Rate $\frac{100}{25} = 4$ V/s, starting at $t = 7$: shift right $7$. $V(t) = 4(t - 7)H(t - 7)$ for $t \le 32$. Check: $V(32) = 4 \cdot 25 = 100$ ✓.

**Answer:** (b) $V(t) = 2tH(t)$; (c) $V(t) = 4(t - 7)H(t - 7)$.

---

## §1.3 Exercise 61

? **From Stewart §1.3 #61.** Let $f(x) = m_1x + b_1$ and $g(x) = m_2x + b_2$ be linear functions. Is $f \circ g$ also linear? If so, what is its slope?

**Step:** Compose: $f(g(x)) = m_1(m_2x + b_2) + b_1 = m_1m_2\,x + (m_1b_2 + b_1)$.

**Step:** This has the form $mx + b$ with constants $m = m_1m_2$ and $b = m_1b_2 + b_1$.

**Answer:** Yes; $f \circ g$ is linear with slope $m_1m_2$, the product of the slopes.

---

## §1.3 Exercise 62

? **From Stewart §1.3 #62.** If you invest $x$ dollars at $4\%$ interest compounded annually, the amount after one year is $A(x) = 1.04x$. Find $A \circ A$, $A \circ A \circ A$ and $A \circ A \circ A \circ A$. What do they represent? Find a formula for the composition of $n$ copies of $A$.

**Step:** $(A \circ A)(x) = 1.04(1.04x) = 1.04^2x = 1.0816x$: the amount after **two** years.

**Step:** $(A \circ A \circ A)(x) = 1.04^3x \approx 1.1249x$ (three years); $(A \circ A \circ A \circ A)(x) = 1.04^4x \approx 1.1699x$ (four years).

**Step:** Each copy of $A$ is one more year of interest, multiplying by $1.04$ again.

**Answer:** $n$ copies give $1.04^n x$, the value after $n$ years: exponential growth.

---

## §1.3 Exercise 63

? **From Stewart §1.3 #63.** (a) If $g(x) = 2x + 1$ and $h(x) = 4x^2 + 4x + 7$, find $f$ such that $f \circ g = h$. (b) If $f(x) = 3x + 5$ and $h(x) = 3x^2 + 3x + 2$, find $g$ such that $f \circ g = h$.

**Step:** (a) Try to write $h$ using $2x + 1$: $(2x + 1)^2 = 4x^2 + 4x + 1$, so $h(x) = (2x + 1)^2 + 6$.

**Step:** So $f$ must square its input and add $6$: $f(x) = x^2 + 6$. Check: $f(g(x)) = (2x + 1)^2 + 6 = 4x^2 + 4x + 7$ ✓.

**Step:** (b) $f(g(x)) = 3g(x) + 5$ must equal $3x^2 + 3x + 2$. So $3g(x) = 3x^2 + 3x - 3$.

**Step:** Divide by $3$: $g(x) = x^2 + x - 1$.

**Answer:** (a) $f(x) = x^2 + 6$; (b) $g(x) = x^2 + x - 1$.

---

## §1.3 Exercise 64

? **From Stewart §1.3 #64.** If $f(x) = x + 4$ and $h(x) = 4x - 1$, find a function $g$ such that $g \circ f = h$.

**Answer:** $4x - 17$

**Explain:** We need $g(x + 4) = 4x - 1$. Put $u = x + 4$, so $x = u - 4$: $g(u) = 4(u - 4) - 1 = 4u - 17$. Check: $g(f(x)) = 4(x + 4) - 17 = 4x - 1$ ✓.

---

## §1.3 Exercise 65

? **From Stewart §1.3 #65.** Suppose $g$ is an even function and let $h = f \circ g$. Is $h$ always an even function?

**Step:** Compute $h(-x) = f(g(-x))$.

**Step:** $g$ is even, so $g(-x) = g(x)$. Hence $h(-x) = f(g(x)) = h(x)$.

**Step:** This used nothing about $f$.

**Answer:** Yes: $h$ is always even, whatever $f$ is.

---

## §1.3 Exercise 66

? **From Stewart §1.3 #66.** Suppose $g$ is an odd function and let $h = f \circ g$. Is $h$ always an odd function? What if $f$ is odd? What if $f$ is even?

**Step:** $h(-x) = f(g(-x)) = f(-g(x))$, since $g$ is odd.

**Step:** In general this need not be $\pm h(x)$. Example: $g(x) = x$ (odd) and $f(x) = x + 1$ give $h(x) = x + 1$, which is not odd. So $h$ is **not always** odd.

**Step:** If $f$ is odd: $f(-g(x)) = -f(g(x)) = -h(x)$, so $h$ is **odd**.

**Step:** If $f$ is even: $f(-g(x)) = f(g(x)) = h(x)$, so $h$ is **even**.

**Answer:** Not always odd; odd if $f$ is odd; even if $f$ is even.

---

## Wrap-Up

What this exercise set practised:

- **§1.1:** reading a function from data; evaluating at expressions ($2f(a) \neq f(2a)$, $f(a^2) \neq [f(a)]^2$); difference quotients (expand, cancel, divide by $h$); domains from denominators and even roots; piecewise evaluation and graphs with open and closed dots; removing absolute values by splitting where the inside changes sign; formulas for segments and half-curves.
- **§1.3:** combining functions and intersecting domains; composing in both orders and finding the domain **before** simplifying; decomposing inside out; reading compositions from tables and graphs; composition in applications (ripples, balloons, distances, interest, voltages); symmetry of compositions.

Next up: **Limits, Part 1** (Chapter 2b). The difference quotient you simplified here becomes a limit, and the hole in the graph of $\frac{t^2 - 1}{t + 1}$ is exactly what limits are designed to handle.

---

## Check: Final

? Let $f(x) = \sqrt{x}$ and $g(x) = \dfrac{1}{x - 2}$. What is the domain of $f \circ g$?

1. $[0, \infty)$
2. $(2, \infty)$
3. $[0, 2) \cup (2, \infty)$
4. $\mathbb{R}$ except $2$
5. $[2, \infty)$

**Correct:** 2
**Explain:** $f(g(x)) = \sqrt{\frac{1}{x - 2}}$. We need $x \in D(g)$ ($x \neq 2$) and $g(x) \in D(f)$ ($\frac{1}{x - 2} \ge 0$). A fraction with numerator $1$ is never $0$, and it is positive exactly when $x - 2 > 0$. So the domain is $(2, \infty)$. Option 3 combines $D(f)$ and $D(g)$ instead of asking which $x$ make $g(x) \ge 0$.

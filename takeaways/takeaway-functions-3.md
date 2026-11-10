## Welcome

Money on a credit card, bacteria in a dish, a new technology spreading through households: all of these grow by a **fixed percentage** per unit of time, not a fixed amount. That kind of growth is modelled by **exponential functions**, and the question "how long until it reaches a target?" is answered by their inverses, the **logarithms**.

This is Part 3 of a five-part series on Chapter 2a (Functions). You need **Parts 1 and 2**: domain and range, and the catalog of basic functions.

You will learn to:

- describe the graph of $a^x$ for $a > 1$ and for $0 < a < 1$,
- use the number $e$ and evaluate exponential models such as $y = 100 - 95e^{-0.15t}$,
- convert between $y = a^x$ and $x = \log_a y$,
- expand and combine logarithms with the **log laws**,
- solve exponential and logarithmic equations, including "how long until…" questions.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| exponential function | hàm số mũ |
| logarithmic function | hàm số logarit |
| base, exponent | cơ số, số mũ |
| natural logarithm $\ln$ | logarit tự nhiên |
| exponential growth / decay | tăng trưởng mũ / suy giảm mũ |
| horizontal asymptote | tiệm cận ngang |
| half-life, doubling time | chu kỳ bán rã, thời gian nhân đôi |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Exponential function.** $f(x) = a^x$ with $0 < a \neq 1$. Domain $\mathbb{R}$, range $(0, \infty)$, passes through $(0, 1)$. Increasing if $a > 1$, decreasing if $0 < a < 1$.
2. **The number $e$.** $e \approx 2.71828$. Models are usually written $Ce^{kt}$: growth if $k > 0$, decay if $k < 0$.
3. **Logarithm.** $\log_a x$ is the exponent that turns $a$ into $x$: $y = a^x \iff x = \log_a y$. Domain $(0, \infty)$. $\ln = \log_e$.
4. **Log laws.** $\log_a(xy) = \log_a x + \log_a y$, $\log_a\frac{x}{y} = \log_a x - \log_a y$, $\log_a x^r = r\log_a x$.
5. **Solving.** An unknown in an exponent: isolate the power, then take a logarithm. An unknown inside a log: rewrite as an exponential, then check the domain.

---

## Exponential Functions

An **exponential function** has the form

$$f(x) = a^x, \qquad 0 < a \neq 1.$$

The base $a$ is a constant and the **variable is in the exponent**. (We exclude $a = 1$ because $1^x = 1$ is just a constant, and negative bases because $(-2)^{1/2}$ is not real.)

The shape depends only on whether $a$ is above or below $1$:

- **$a > 1$** (like $2^x$, $3^x$): increasing, rising faster and faster to the right, and approaching $0$ on the left.
- **$0 < a < 1$** (like $\left(\frac12\right)^x$, $\left(\frac13\right)^x$): decreasing, the mirror image in the $y$-axis, because $\left(\frac1a\right)^x = a^{-x}$.

Every exponential graph:

- passes through $(0, 1)$, because $a^0 = 1$,
- has **domain** $\mathbb{R}$ and **range** $(0, \infty)$: $a^x$ is **never zero or negative**,
- has the $x$-axis as a **horizontal asymptote** on one side.

The **laws of exponents** let us simplify:

$$a^{x+y} = a^x a^y, \qquad a^{x-y} = \frac{a^x}{a^y}, \qquad (a^x)^y = a^{xy}, \qquad (ab)^x = a^x b^x.$$

---

## Check: Exponential Functions

? Which statement about $f(x) = \left(\frac13\right)^x$ is true?

1. It is increasing and passes through $(0, 1)$.
2. It is decreasing and passes through $(1, 0)$.
3. Its range is $\mathbb{R}$.
4. It is decreasing, passes through $(0, 1)$, and $f(x) \to 0$ as $x \to \infty$.
5. It takes negative values for $x < 0$.

**Correct:** 4
**Explain:** The base $\frac13$ is between $0$ and $1$, so $f$ is decreasing; $f(0) = 1$; and $\left(\frac13\right)^x = 3^{-x}$ shrinks to $0$ as $x$ grows. The range is $(0, \infty)$: an exponential is never negative (option 5), and $(1, 0)$ is a point of the **logarithm** (option 2).

---

## Check: Exponential Functions

? Simplify $\dfrac{8^{2/3} \cdot 2^{5}}{4^{3}}$ to a single number.

**Answer:** $2$

**Explain:** Write everything as a power of $2$: $8^{2/3} = (2^3)^{2/3} = 2^2$ and $4^3 = (2^2)^3 = 2^6$. So the expression is $\frac{2^2 \cdot 2^5}{2^6} = 2^{2 + 5 - 6} = 2^1 = 2$.

---

## The Number $e$ and Exponential Models

Among all bases, one is special: the number

$$e \approx 2.71828.$$

It is the base whose graph $y = e^x$ crosses the $y$-axis with a tangent of slope exactly $1$. You will meet it again as a limit, $e = \lim_{n\to\infty}\left(1 + \frac1n\right)^n$, and in Chapter 3 as the base for which $\frac{d}{dx}e^x = e^x$. The function $e^x$, also written $\exp(x)$, is called the **natural exponential function**.

Most exponential models are written with base $e$:

$$y = Ce^{kt}.$$

- $C$ is the value at $t = 0$, since $e^0 = 1$.
- $k > 0$: **exponential growth**. $k < 0$: **exponential decay** towards $0$.

A related shape is the **limited growth** model $y = M - Ae^{-kt}$ with $k > 0$. As $t$ grows, $e^{-kt} \to 0$, so $y$ climbs towards the ceiling $M$, which is a horizontal asymptote. The next card is an example.

---

## Worked Example: Households with Refrigerators

? The percentage $y$ of households owning a refrigerator, $t$ years after refrigerators were introduced in a developed country, is modelled by $y = 100 - 95e^{-0.15t}$. Find the percentage at launch, after $1$ year, after $10$ years and after $20$ years, and sketch $y$ against $t$.

**Step:** **At launch**, $t = 0$: $y = 100 - 95e^{0} = 100 - 95 = 5\%$.

**Step:** **After 1 year:** $y = 100 - 95e^{-0.15} \approx 100 - 95(0.8607) \approx 18.2\%$.

**Step:** **After 10 years:** $y = 100 - 95e^{-1.5} \approx 100 - 95(0.2231) \approx 78.8\%$.

**Step:** **After 20 years:** $y = 100 - 95e^{-3} \approx 100 - 95(0.0498) \approx 95.3\%$.

**Step:** **Sketch.** The curve starts at $(0, 5)$ and rises steeply at first, then more and more slowly. Since $e^{-0.15t} \to 0$, it approaches the horizontal line $y = 100$ but never reaches it: ownership approaches $100\%$ of households.

**Answer:** $5\%$, about $18.2\%$, $78.8\%$ and $95.3\%$; a rising curve levelling off towards the asymptote $y = 100$.

---

## Check: Exponential Models

? For the refrigerator model $y = 100 - 95e^{-0.15t}$, find the percentage of households with a refrigerator after $5$ years, to one decimal place.

**Answer:** $55.1$

**Tolerance:** 0.05

**Explain:** $y = 100 - 95e^{-0.75} \approx 100 - 95(0.4724) \approx 100 - 44.9 = 55.1\%$. Forgetting the minus sign in the exponent gives a hugely negative number, which no percentage can be.

---

## Check: Exponential Models

? A culture starts with $500$ bacteria and grows as $N(t) = 500e^{0.4t}$, with $t$ in hours. Which statement is true?

1. $N$ grows by $0.4$ bacteria every hour.
2. $N$ approaches $500$ as $t \to \infty$.
3. $N(0) = 500$, and $N$ is a decay model because $0.4 < 1$.
4. $N(0) = 0.4$ and $N$ grows without bound.
5. $N(0) = 500$, and $N$ grows without bound because $k = 0.4 > 0$.

**Correct:** 5
**Explain:** At $t = 0$, $e^0 = 1$ so $N(0) = 500$. The sign of $k$ decides growth or decay, and $k = 0.4 > 0$ means growth. Option 3 confuses the **rate** $k$ with a **base** below $1$: $e^{0.4t} = (e^{0.4})^t \approx 1.49^t$, a base larger than $1$. Option 1 describes linear, not exponential, growth.

---

## Worked Example: An Exponential Through Two Points

? Find the exponential function $f(x) = Cb^x$ whose graph passes through $(0, 3)$ and $(2, 12)$.

**Step:** The point $(0, 3)$ gives $Cb^0 = 3$, and $b^0 = 1$, so $C = 3$.

**Step:** The point $(2, 12)$ gives $3b^2 = 12$, so $b^2 = 4$.

**Step:** An exponential base must be positive, so $b = 2$ (not $-2$).

**Step:** Check: $f(2) = 3 \cdot 2^2 = 12$ ✓.

**Answer:** $f(x) = 3 \cdot 2^x$.

When neither point has $x = 0$, **divide** the two equations: $C$ cancels and leaves a power of $b$.

---

## Check: An Exponential Through Two Points

? The function $f(x) = Cb^x$ passes through $(0, 5)$ and $(2, 45)$. Find $b$.

**Answer:** $3$

**Explain:** $f(0) = C = 5$. Then $5b^2 = 45$, so $b^2 = 9$ and $b = 3$, the positive root. A **linear** guess through the points would add $20$ per step; an exponential **multiplies** by $3$ per step: $5, 15, 45$.

---

## Logarithmic Functions

A **logarithmic function** is

$$f(x) = \log_a x, \qquad x > 0,\ a > 0,\ a \neq 1.$$

$\log_a x$ answers the question: **"to what power must I raise $a$ to get $x$?"** So exponentials and logarithms are **inverses** of each other:

$$y = a^x \iff x = \log_a y.$$

**Examples.** $\log_2 8 = 3$ because $2^3 = 8$. $\log_{10} 0.01 = -2$ because $10^{-2} = 0.01$. $\log_5 1 = 0$ because $5^0 = 1$.

Undoing each other gives two cancellation rules:

$$a^{\log_a x} = x \ \ (x > 0), \qquad \log_a(a^x) = x \ \ (\text{all } x).$$

Properties of the graph of $\log_a x$ with $a > 1$: domain $(0, \infty)$, range $\mathbb{R}$, it passes through $(1, 0)$ and $(a, 1)$, it rises slowly, and it plunges to $-\infty$ as $x \to 0^+$ (the $y$-axis is a vertical asymptote). A larger base gives a flatter curve.

Two bases have their own names: the **natural logarithm** $\ln x = \log_e x$, and the **common logarithm** $\log x = \log_{10} x$.

---

## Check: Logarithmic Functions

? Find $\log_9 27$.

**Answer:** $\frac{3}{2}$

**Explain:** We need $9^y = 27$. Both are powers of $3$: $(3^2)^y = 3^3$, so $2y = 3$ and $y = \frac32$. Check: $9^{3/2} = (\sqrt9)^3 = 27$ ✓. Answering $3$ divides $27$ by $9$ instead of asking for an exponent.

---

## Check: Logarithmic Functions

? Find $e^{2\ln 5}$.

**Answer:** $25$

**Explain:** Move the $2$ inside first: $2\ln 5 = \ln 5^2 = \ln 25$. Then $e^{\ln 25} = 25$, because $e^x$ and $\ln x$ undo each other. Answering $10$ treats $e^{2\ln5}$ as $2 \cdot 5$.

---

## The Laws of Logarithms

Because logarithms are exponents, the laws of exponents become **laws of logarithms**. For $x, y > 0$ and any real $r$:

$$
\begin{aligned}
\log_a(xy) &= \log_a x + \log_a y, \\[4pt]
\log_a\frac{x}{y} &= \log_a x - \log_a y, \\[4pt]
\log_a(x^r) &= r\log_a x.
\end{aligned}
$$

**Change of base**, to compute any logarithm with the $\ln$ key of a calculator:

$$\log_a x = \frac{\ln x}{\ln a}.$$

There is **no** law for $\log_a(x + y)$. In particular $\ln(x + y) \neq \ln x + \ln y$, and $\frac{\ln x}{\ln y} \neq \ln\frac{x}{y}$.

**Example.** $\log_2 80 - \log_2 5 = \log_2 \frac{80}{5} = \log_2 16 = 4$. Neither $\log_2 80$ nor $\log_2 5$ is a nice number, but their difference is.

---

## Worked Example: Expanding and Combining Logarithms

? (a) Expand $\ln\dfrac{x^3\sqrt{y}}{z^2}$. (b) Write $2\ln x - \ln(x + 1) + 3\ln y$ as a single logarithm.

**Step:** (a) Quotient law first: $\ln(x^3\sqrt y) - \ln(z^2)$.

**Step:** Product law on the first term: $\ln x^3 + \ln\sqrt y - \ln z^2$.

**Step:** Power law on each term, with $\sqrt y = y^{1/2}$: $3\ln x + \frac12\ln y - 2\ln z$.

**Step:** (b) Run the laws backwards. Power law: $2\ln x = \ln x^2$ and $3\ln y = \ln y^3$.

**Step:** Plus signs multiply, minus signs divide: $\ln x^2 + \ln y^3 - \ln(x + 1) = \ln\dfrac{x^2y^3}{x + 1}$.

**Answer:** (a) $3\ln x + \frac12\ln y - 2\ln z$. (b) $\ln\dfrac{x^2y^3}{x + 1}$.

---

## Check: The Laws of Logarithms

? Find $\log_6 9 + \log_6 4$.

**Answer:** $2$

**Explain:** Product law: $\log_6 9 + \log_6 4 = \log_6 36 = 2$, since $6^2 = 36$. The trap is $\log_6 13$: logs of a product add, not logs of a sum.

---

## Check: The Laws of Logarithms

? Which is the expansion of $\ln\dfrac{x^2}{y\sqrt z}$?

1. $2\ln x - \ln y + \frac12\ln z$
2. $2\ln x - \ln y - \frac12\ln z$
3. $\ln 2x - \ln y - \ln\frac{z}{2}$
4. $\dfrac{2\ln x}{\ln y + \frac12\ln z}$
5. $2\ln x - \ln y\cdot\frac12\ln z$

**Correct:** 2
**Explain:** The whole denominator $y\sqrt z$ is subtracted: $\ln x^2 - \ln(y z^{1/2}) = 2\ln x - (\ln y + \frac12\ln z) = 2\ln x - \ln y - \frac12\ln z$. Option 1 forgets to distribute the minus over the second term; option 4 turns the quotient law into a quotient of logs.

---

## Check: The Laws of Logarithms

? Use the change-of-base formula to find $\log_5 20$, to three decimal places.

**Answer:** $1.861$

**Tolerance:** 0.0005

**Explain:** $\log_5 20 = \frac{\ln 20}{\ln 5} \approx \frac{2.9957}{1.6094} \approx 1.861$. Sanity check: $5^1 = 5$ and $5^2 = 25$, so the answer must lie between $1$ and $2$, closer to $2$. Computing $\ln\frac{20}{5} = \ln 4 \approx 1.386$ is the trap.

---

## Solving Exponential Equations

When the unknown is **in an exponent**:

1. **Isolate** the power: get it alone on one side, as $a^{(\dots)} = \text{number}$.
2. **Take a logarithm** of both sides: $\log_a$ to undo $a^{(\dots)}$, or $\ln$ for any base.
3. Solve the equation that is left.

**Example.** $e^{2x - 1} = 5$. Take $\ln$: $2x - 1 = \ln 5$, so $x = \frac{1 + \ln 5}{2} \approx 1.305$.

**Example.** $3 \cdot 2^x + 1 = 49$. Isolate: $3 \cdot 2^x = 48$, so $2^x = 16$, and $x = \log_2 16 = 4$.

If the base is not $e$, either use $\log_a$ directly or take $\ln$ and bring the exponent down: $a^x = b \Rightarrow x\ln a = \ln b \Rightarrow x = \frac{\ln b}{\ln a}$.

---

## Worked Example: Credit Card Debt

? A bank charges $1.21\%$ monthly interest on credit-card debt. If a person owes $\$5000$, the debt after $t$ months is $D = 5000(1.0121)^t$. Find $t$ when $D = 6250$.

**Step:** Set the model equal to the target: $6250 = 5000(1.0121)^t$.

**Step:** Isolate the power: divide by $5000$ to get $(1.0121)^t = 1.25$.

**Step:** Take the logarithm with base $1.0121$: $t = \log_{1.0121} 1.25$.

**Step:** Change of base: $t = \dfrac{\ln 1.25}{\ln 1.0121} \approx \dfrac{0.22314}{0.012027} \approx 18.55$.

**Step:** Interpret: after $18$ months the debt is $5000(1.0121)^{18} \approx \$6209$, still below $\$6250$; after $19$ months it is about $\$6284$. So the debt passes $\$6250$ during the $19$th month. (The slides write $t \approx 18$; rounding $18.55$ to the nearest month gives $19$.)

**Answer:** $t = \log_{1.0121} 1.25 \approx 18.55$ months.

---

## Check: Solving Exponential Equations

? Solve $e^{3x + 2} = 10$. Enter the exact value.

**Answer:** $\frac{\ln 10 - 2}{3}$

**Explain:** Take $\ln$ of both sides: $3x + 2 = \ln 10$, so $x = \frac{\ln 10 - 2}{3} \approx 0.101$. Taking $\ln$ of only the exponent but forgetting the $+2$ gives $\frac{\ln 10}{3}$.

---

## Check: Solving Exponential Equations

? A sum of $\$2000$ grows to $2000(1.05)^t$ dollars after $t$ years. After how many years does it double? Give $t$ to two decimal places.

**Answer:** $14.21$

**Tolerance:** 0.005

**Explain:** $2000(1.05)^t = 4000 \Rightarrow 1.05^t = 2 \Rightarrow t = \frac{\ln 2}{\ln 1.05} \approx \frac{0.69315}{0.04879} \approx 14.21$ years. The starting amount cancels: the doubling time does not depend on how much you start with.

---

## Check: Solving Exponential Equations

? A drug leaves the bloodstream so that the amount left after $t$ hours is $A = A_0e^{-0.2t}$. After how many hours is half of it gone? Enter the exact value.

**Answer:** $5\ln 2$

**Explain:** Half is left when $A_0e^{-0.2t} = \frac12A_0$, so $e^{-0.2t} = \frac12$ and $-0.2t = \ln\frac12 = -\ln 2$. So $t = \frac{\ln 2}{0.2} = 5\ln 2 \approx 3.47$ hours. This is the **half-life**; for any model $Ce^{-kt}$ it is $\frac{\ln 2}{k}$.

---

## Solving Logarithmic Equations

When the unknown is **inside a logarithm**:

1. Combine the logarithms into **one** logarithm with the log laws.
2. **Exponentiate**: $\log_a(\text{stuff}) = c \iff \text{stuff} = a^c$.
3. Solve, then **check** each answer in the original equation. A logarithm needs a positive input, so some algebraic solutions must be rejected.

An equation **quadratic in $e^x$**, like $e^{2x} - 5e^x + 6 = 0$, is solved by the substitution $u = e^x$: then $e^{2x} = u^2$, so $u^2 - 5u + 6 = 0$, giving $u = 2$ or $u = 3$, and $x = \ln 2$ or $x = \ln 3$. Any root with $u \le 0$ is rejected, since $e^x > 0$.

---

## Worked Example: A Logarithmic Equation

? Solve $\log_2 x + \log_2(x - 2) = 3$.

**Step:** Combine with the product law: $\log_2\big(x(x - 2)\big) = 3$.

**Step:** Exponentiate with base $2$: $x(x - 2) = 2^3 = 8$.

**Step:** Solve the quadratic: $x^2 - 2x - 8 = 0$, so $(x - 4)(x + 2) = 0$ and $x = 4$ or $x = -2$.

**Step:** Check the domain: the original equation needs $x > 0$ **and** $x - 2 > 0$. $x = -2$ fails ($\log_2(-2)$ is undefined), so reject it. $x = 4$ gives $\log_2 4 + \log_2 2 = 2 + 1 = 3$ ✓.

**Answer:** $x = 4$.

---

## Check: Solving Logarithmic Equations

? Solve $\ln(2x + 1) = 3$. Enter the exact value.

**Answer:** $\frac{e^3 - 1}{2}$

**Explain:** Exponentiate: $2x + 1 = e^3$, so $x = \frac{e^3 - 1}{2} \approx 9.54$. Check: $2x + 1 = e^3 > 0$, so the logarithm is defined ✓.

---

## Check: Solving Logarithmic Equations

? What are all the solutions of $\log_3(x + 1) + \log_3(x - 1) = 1$?

1. $x = 2$ only
2. $x = -2$ and $x = 2$
3. $x = \sqrt 3$ only
4. $x = 2$ and $x = \sqrt 2$
5. No solution

**Correct:** 1
**Explain:** Combine: $\log_3\big((x + 1)(x - 1)\big) = 1$, so $x^2 - 1 = 3$ and $x = \pm 2$. But the logarithms need $x - 1 > 0$, so $x = -2$ is rejected. Check $x = 2$: $\log_3 3 + \log_3 1 = 1 + 0 = 1$ ✓. Option 2 skips the domain check.

---

## Check: Last Questions

? What is the domain of $f(x) = \ln(x^2 - 4x)$?

1. $(0, 4)$
2. $(4, \infty)$
3. $(-\infty, 0) \cup (4, \infty)$
4. $[0, 4]$
5. $\mathbb{R}$ except $0$ and $4$

**Correct:** 3
**Explain:** We need $x^2 - 4x = x(x - 4) > 0$. The product is positive when both factors have the same sign: $x < 0$ or $x > 4$. Option 1 is where the product is **negative**; option 5 only removes the zeros.

---

## Check: Last Questions

? Solve $e^{2x} - 4e^x + 3 = 0$. Which set gives all solutions?

1. $\{1, 3\}$
2. $\{\ln 3\}$
3. $\{0, \ln 3\}$
4. $\{-1, -3\}$
5. $\{e, e^3\}$

**Correct:** 3
**Explain:** Let $u = e^x$: $u^2 - 4u + 3 = (u - 1)(u - 3) = 0$, so $u = 1$ or $u = 3$. Then $e^x = 1$ gives $x = 0$, and $e^x = 3$ gives $x = \ln 3$. Option 1 stops at the values of $u$; option 2 forgets that $u = 1$ gives the valid solution $x = 0$.

---

## Check: Last Questions

? A town's population is $P(t) = 8000e^{0.03t}$, with $t$ in years. After how many years does it reach $12\,000$? Enter the exact value.

**Answer:** $\frac{\ln 1.5}{0.03}$

**Explain:** $8000e^{0.03t} = 12000 \Rightarrow e^{0.03t} = 1.5 \Rightarrow 0.03t = \ln 1.5 \Rightarrow t = \frac{\ln 1.5}{0.03} \approx 13.5$ years.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §6.2 and §6.3. Before each one, ask:

1. Is the unknown **in an exponent**? Isolate the power, then take a logarithm.
2. Is it **inside a log**? Combine the logs, exponentiate, then check the domain.
3. Is it a log expression to **evaluate or simplify**? Use the laws, and look for powers of the base.

---

## Check: Stewart Warm-up

? **From Stewart §6.3 #7(a).** Find the exact value of $\log_{10} 40 + \log_{10} 2.5$.

**Answer:** $2$

**Explain:** Product law: $\log_{10}(40 \cdot 2.5) = \log_{10} 100 = 2$.

---

## Check: Stewart Warm-up

? **From Stewart §6.3 #17.** Write $\frac13\ln(x + 2)^3 + \frac12\left[\ln x - \ln(x^2 + 3x + 2)^2\right]$ as a single logarithm.

1. $\ln\dfrac{\sqrt x}{x + 1}$
2. $\ln\dfrac{(x + 2)\sqrt x}{x^2 + 3x + 2}$, which cannot be simplified further
3. $\ln\dfrac{x + 2}{\sqrt x\,(x + 1)}$
4. $\ln\big((x + 2) + \sqrt x - (x^2 + 3x + 2)\big)$
5. $\ln\dfrac{\sqrt x}{(x + 1)^2}$

**Correct:** 1
**Explain:** $\frac13\ln(x + 2)^3 = \ln(x + 2)$, and $\frac12\left[\ln x - 2\ln(x^2 + 3x + 2)\right] = \ln\sqrt x - \ln(x^2 + 3x + 2)$. Together: $\ln\frac{(x + 2)\sqrt x}{(x + 1)(x + 2)} = \ln\frac{\sqrt x}{x + 1}$, after factoring $x^2 + 3x + 2 = (x + 1)(x + 2)$. Option 2 stops before factoring.

---

## Check: Stewart Warm-up

? **From Stewart §6.3 #27(a).** Solve $e^{7 - 4x} = 6$. Enter the exact value.

**Answer:** $\frac{7 - \ln 6}{4}$

**Explain:** Take $\ln$: $7 - 4x = \ln 6$, so $4x = 7 - \ln 6$ and $x = \frac{7 - \ln 6}{4} \approx 1.302$.

---

## Check: Stewart Warm-up

? **From Stewart §6.3 #35.** Solve $e^{2x} - e^x - 6 = 0$. Enter the exact value.

**Answer:** $\ln 3$

**Explain:** Let $u = e^x$: $u^2 - u - 6 = (u - 3)(u + 2) = 0$. So $u = 3$ or $u = -2$. Since $e^x > 0$, reject $u = -2$. Then $e^x = 3$ gives $x = \ln 3$.

---

## Check: Stewart Warm-up

? **From Stewart §6.2 #17.** Find the exponential function $f(x) = Cb^x$ whose graph passes through $(1, 6)$ and $(3, 24)$.

**Answer:** $3 \cdot 2^x$

**Explain:** Divide the two equations: $\frac{Cb^3}{Cb^1} = \frac{24}{6}$, so $b^2 = 4$ and $b = 2$. Then $C \cdot 2 = 6$ gives $C = 3$. So $f(x) = 3 \cdot 2^x$. Check: $f(3) = 24$ ✓.

---

## Check: Stewart Warm-up

? **From Stewart §6.3 #43.** Richter defined the magnitude of an earthquake to be $\log_{10}\frac{I}{S}$, where $I$ is its intensity and $S$ the intensity of a "standard" earthquake. The 1989 Loma Prieta earthquake that shook San Francisco had magnitude $7.1$. The 1906 San Francisco earthquake was $16$ times as intense. What was its magnitude, to one decimal place?

**Answer:** $8.3$

**Tolerance:** 0.05

**Explain:** The 1906 intensity is $16I$, so its magnitude is $\log_{10}\frac{16I}{S} = \log_{10}16 + \log_{10}\frac{I}{S} = 1.204 + 7.1 \approx 8.3$. Multiplying the intensity by $16$ **adds** $\log_{10}16$ to the magnitude. Multiplying the magnitude by $16$ is the trap: a log turns products into sums.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **$a^x$**, $0 < a \neq 1$: domain $\mathbb{R}$, range $(0, \infty)$, through $(0, 1)$; increasing if $a > 1$, decreasing if $a < 1$.
- **Models:** $Ce^{kt}$ grows if $k > 0$, decays if $k < 0$; $M - Ae^{-kt}$ levels off at $M$. $C$ is the value at $t = 0$.
- **Two points:** $(0, C)$ gives $C$ directly; otherwise divide the equations.
- **Logarithm:** $y = a^x \iff x = \log_a y$; domain $(0, \infty)$; $a^{\log_a x} = x$, $\log_a a^x = x$.
- **Laws:** product → sum, quotient → difference, power → coefficient. No law for $\log(x + y)$.
- **Change of base:** $\log_a x = \frac{\ln x}{\ln a}$.
- **Exponential equation:** isolate the power, take a log. **Quadratic in $e^x$:** substitute $u = e^x$, reject $u \le 0$.
- **Log equation:** combine, exponentiate, check the domain.
- **Half-life / doubling time** of $Ce^{\pm kt}$: $\frac{\ln 2}{k}$.

Next up: **Functions, Part 4: New Functions from Old.** You will add, multiply and compose functions, find the domain of a composition, and shift, stretch and reflect graphs.

---

## Check: Final

? A new phone model reaches $p(t) = 100 - 80e^{-0.2t}$ percent of a market after $t$ months. After how many months does it reach $60\%$? Enter the exact value.

**Answer:** $5\ln 2$

**Explain:** Isolate the exponential: $100 - 80e^{-0.2t} = 60 \Rightarrow 80e^{-0.2t} = 40 \Rightarrow e^{-0.2t} = \frac12$. Take $\ln$: $-0.2t = -\ln 2$, so $t = \frac{\ln 2}{0.2} = 5\ln 2 \approx 3.47$ months. Taking $\ln$ before isolating the exponential is the classic slip: $\ln(100 - 80e^{-0.2t})$ does not split into pieces.

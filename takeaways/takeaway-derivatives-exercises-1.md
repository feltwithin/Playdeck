## Welcome

This is the first of two **practice sets** for Chapter 3 (Differentiation): every homework exercise Prof. Van assigned from Stewart's *Calculus* (8th ed.), with a full worked solution.

- **This set: Stewart §2.5 #1–55**, page 158: the chain rule, alone and inside the product and quotient rules, then second derivatives and tangent lines. Tools from **Derivatives, Parts 2 and 3**.
- **Next set: Stewart §2.6 #1–48** (implicit differentiation) plus linear approximation from §2.9, in **Derivatives: Exercises, Part 2**.

**How the cards work.** Try each exercise on paper first. Typed exercises: enter your derivative (any equivalent form is accepted), and the solution appears after you submit. Exercises with several outputs reveal one step at a time: press **Reveal answer** for the first step, **Next step** for more, **Show all** for the full solution.

**Typing tip.** Put brackets around function arguments when you type: `\sin(x)\ln(x)`, not `\sin x\ln x`, which the grader may read as $\sin(x\ln x)$.

---

## Part 1: Inner and Outer Functions (#1–6)

For each composite $y = f(g(x))$:

1. Name the **inner** function $u = g(x)$ (what sits inside the brackets, under the root, in the exponent) and the **outer** function $y = f(u)$.
2. Then $\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx} = f'(u)\cdot g'(x)$, and write $u$ back in terms of $x$.

---

## §2.5 Exercise 1

? **From Stewart §2.5 #1.** Write the composite function $y = \sqrt[3]{1 + 4x}$ in the form $f(g(x))$, identifying the inner function $u = g(x)$ and the outer function $y = f(u)$. Then find $\dfrac{dy}{dx}$.

**Answer:** $\frac{4}{3(1 + 4x)^{2/3}}$

**Explain:** Inner $u = 1 + 4x$, outer $y = \sqrt[3]{u} = u^{1/3}$. Then $\frac{dy}{du} = \frac13u^{-2/3}$ and $\frac{du}{dx} = 4$. Multiply: $\frac{dy}{dx} = \frac13(1 + 4x)^{-2/3}\cdot4 = \frac{4}{3\sqrt[3]{(1 + 4x)^2}}$.

---

## §2.5 Exercise 2

? **From Stewart §2.5 #2.** Write $y = (2x^3 + 5)^4$ in the form $f(g(x))$ and find $\dfrac{dy}{dx}$.

**Answer:** $24x^2(2x^3 + 5)^3$

**Explain:** Inner $u = 2x^3 + 5$, outer $y = u^4$. $\frac{dy}{du} = 4u^3$, $\frac{du}{dx} = 6x^2$. So $\frac{dy}{dx} = 4(2x^3 + 5)^3\cdot6x^2 = 24x^2(2x^3 + 5)^3$.

---

## §2.5 Exercise 3

? **From Stewart §2.5 #3.** Write $y = \tan\pi x$ in the form $f(g(x))$ and find $\dfrac{dy}{dx}$.

**Answer:** $\pi\sec^2(\pi x)$

**Explain:** Inner $u = \pi x$, outer $y = \tan u$. $\frac{dy}{du} = \sec^2u$, $\frac{du}{dx} = \pi$. So $\frac{dy}{dx} = \pi\sec^2(\pi x)$.

---

## §2.5 Exercise 4

? **From Stewart §2.5 #4.** Write $y = \sin(\cot x)$ in the form $f(g(x))$ and find $\dfrac{dy}{dx}$.

**Answer:** $-\csc^2(x)\cos(\cot(x))$

**Explain:** Inner $u = \cot x$, outer $y = \sin u$. $\frac{dy}{du} = \cos u$, $\frac{du}{dx} = -\csc^2x$. So $\frac{dy}{dx} = -\csc^2x\,\cos(\cot x)$.

---

## §2.5 Exercise 5

? **From Stewart §2.5 #5.** Write $y = \sqrt{\sin x}$ in the form $f(g(x))$ and find $\dfrac{dy}{dx}$.

**Answer:** $\frac{\cos(x)}{2\sqrt{\sin(x)}}$

**Explain:** Inner $u = \sin x$, outer $y = \sqrt u$. $\frac{dy}{du} = \frac{1}{2\sqrt u}$, $\frac{du}{dx} = \cos x$. So $\frac{dy}{dx} = \frac{\cos x}{2\sqrt{\sin x}}$.

---

## §2.5 Exercise 6

? **From Stewart §2.5 #6.** Write $y = \sin\sqrt{x}$ in the form $f(g(x))$ and find $\dfrac{dy}{dx}$.

**Answer:** $\frac{\cos(\sqrt{x})}{2\sqrt{x}}$

**Explain:** Now the order is swapped compared with #5: inner $u = \sqrt x$, outer $y = \sin u$. $\frac{dy}{du} = \cos u$, $\frac{du}{dx} = \frac{1}{2\sqrt x}$. So $\frac{dy}{dx} = \frac{\cos\sqrt x}{2\sqrt x}$.

---

## Part 2: One Chain (#7–16)

**Find the derivative of the function.** Each of these has one chain, sometimes next to a product.

- A power of a bracket: $\left([g]^n\right)' = n[g]^{n-1}g'$.
- A root: rewrite as a power, $\sqrt{g} = g^{1/2}$, $\frac{1}{\sqrt[3]{g}} = g^{-1/3}$.
- A trig function of something: $(\sin g)' = g'\cos g$, $(\cos g)' = -g'\sin g$.
- $\cos^2\theta$ means $(\cos\theta)^2$.

---

## §2.5 Exercise 7

? **From Stewart §2.5 #7.** Find the derivative of $F(x) = (5x^6 + 2x^3)^4$.

**Answer:** $4(5x^6 + 2x^3)^3(30x^5 + 6x^2)$

**Explain:** Outer: the 4th power, $4(\ldots)^3$. Inner: $5x^6 + 2x^3$, derivative $30x^5 + 6x^2$. So $F'(x) = 4(5x^6 + 2x^3)^3(30x^5 + 6x^2)$. (Factored: $24x^{11}(5x^3 + 2)^3(5x^3 + 1)$.)

---

## §2.5 Exercise 8

? **From Stewart §2.5 #8.** Find the derivative of $F(x) = (1 + x + x^2)^{99}$.

**Answer:** $99(1 + x + x^2)^{98}(1 + 2x)$

**Explain:** Outer: the 99th power, $99(\ldots)^{98}$. Inner derivative: $(1 + x + x^2)' = 1 + 2x$. Expanding the power first would be hopeless; the chain rule takes one line.

---

## §2.5 Exercise 9

? **From Stewart §2.5 #9.** Find the derivative of $f(x) = \sqrt{5x + 1}$.

**Answer:** $\frac{5}{2\sqrt{5x + 1}}$

**Explain:** $f = (5x + 1)^{1/2}$. Outer: $\frac12(5x + 1)^{-1/2}$. Inner derivative: $5$. So $f'(x) = \frac{5}{2\sqrt{5x + 1}}$.

---

## §2.5 Exercise 10

? **From Stewart §2.5 #10.** Find the derivative of $g(x) = (2 - \sin x)^{3/2}$.

**Answer:** $-\frac32\cos(x)\sqrt{2 - \sin(x)}$

**Explain:** Outer: $\frac32(2 - \sin x)^{1/2}$. Inner derivative: $(2 - \sin x)' = -\cos x$. So $g'(x) = -\frac32\cos x\sqrt{2 - \sin x}$.

---

## §2.5 Exercise 11

? **From Stewart §2.5 #11.** Find the derivative of $A(t) = \dfrac{1}{(\cos t + \tan t)^2}$.

**Answer:** $\frac{2(\sin(t) - \sec^2(t))}{(\cos(t) + \tan(t))^3}$

**Explain:** Rewrite as a power: $A = (\cos t + \tan t)^{-2}$. Outer: $-2(\cos t + \tan t)^{-3}$. Inner derivative: $-\sin t + \sec^2t$. Multiply: $A'(t) = -2(\cos t + \tan t)^{-3}(\sec^2t - \sin t) = \frac{2(\sin t - \sec^2t)}{(\cos t + \tan t)^3}$.

---

## §2.5 Exercise 12

? **From Stewart §2.5 #12.** Find the derivative of $f(x) = \dfrac{1}{\sqrt[3]{x^2 - 1}}$.

**Answer:** $-\frac{2x}{3(x^2 - 1)^{4/3}}$

**Explain:** Rewrite: $f = (x^2 - 1)^{-1/3}$. Outer: $-\frac13(x^2 - 1)^{-4/3}$. Inner derivative: $2x$. So $f'(x) = -\frac{2x}{3(x^2 - 1)^{4/3}}$.

---

## §2.5 Exercise 13

? **From Stewart §2.5 #13.** Find the derivative of $f(\theta) = \cos(\theta^2)$.

**Answer:** $-2\theta\sin(\theta^2)$

**Explain:** Inner $\theta^2$, outer $\cos$. $(\cos u)' = -\sin u$, and $(\theta^2)' = 2\theta$. So $f'(\theta) = -2\theta\sin(\theta^2)$.

---

## §2.5 Exercise 14

? **From Stewart §2.5 #14.** Find the derivative of $g(\theta) = \cos^2\theta$.

**Answer:** $-2\cos(\theta)\sin(\theta)$

**Explain:** Compare with #13: here $\cos^2\theta = (\cos\theta)^2$, so the outer function is the **square** and the inner is $\cos\theta$. $g'(\theta) = 2\cos\theta\cdot(-\sin\theta) = -2\sin\theta\cos\theta = -\sin2\theta$.

---

## §2.5 Exercise 15

? **From Stewart §2.5 #15.** Find the derivative of $h(v) = v\sqrt[3]{1 + v^2}$.

**Answer:** $\frac{5v^2 + 3}{3(1 + v^2)^{2/3}}$

**Explain:** Product rule with $v$ and $(1 + v^2)^{1/3}$. The second factor needs the chain rule: $\frac13(1 + v^2)^{-2/3}\cdot2v$. So $h' = (1 + v^2)^{1/3} + \frac{2v^2}{3(1 + v^2)^{2/3}}$. Over the common denominator $3(1 + v^2)^{2/3}$: $\frac{3(1 + v^2) + 2v^2}{3(1 + v^2)^{2/3}} = \frac{5v^2 + 3}{3(1 + v^2)^{2/3}}$.

---

## §2.5 Exercise 16

? **From Stewart §2.5 #16.** Find the derivative of $f(t) = t\sin\pi t$.

**Answer:** $\sin(\pi t) + \pi t\cos(\pi t)$

**Explain:** Product rule: $(t)'\sin\pi t + t(\sin\pi t)'$. The chain rule gives $(\sin\pi t)' = \pi\cos\pi t$. So $f'(t) = \sin\pi t + \pi t\cos\pi t$.

---

## Part 3: Products and Quotients of Powers (#17–30)

These combine the **product or quotient rule** (outside) with the **chain rule** (on each factor). To tidy the answer:

1. Factor out the **lowest power** of each repeated bracket.
2. Simplify what is left inside.

For example, $4(2x - 3)^3\cdot2\cdot(x^2 + x + 1)^5 + (2x - 3)^4\cdot5(x^2 + x + 1)^4(2x + 1)$ has the common factor $(2x - 3)^3(x^2 + x + 1)^4$.

Any equivalent form of the derivative is accepted, so tidy as far as you like.

---

## §2.5 Exercise 17

? **From Stewart §2.5 #17.** Find the derivative of $f(x) = (2x - 3)^4(x^2 + x + 1)^5$.

**Answer:** $(2x - 3)^3(x^2 + x + 1)^4(28x^2 - 12x - 7)$

**Explain:** Product rule, with the chain rule on each factor: $f' = 8(2x - 3)^3(x^2 + x + 1)^5 + (2x - 3)^4\cdot5(x^2 + x + 1)^4(2x + 1)$. Factor out $(2x - 3)^3(x^2 + x + 1)^4$: what remains is $8(x^2 + x + 1) + 5(2x - 3)(2x + 1) = 8x^2 + 8x + 8 + 20x^2 - 20x - 15 = 28x^2 - 12x - 7$.

---

## §2.5 Exercise 18

? **From Stewart §2.5 #18.** Find the derivative of $g(x) = (x^2 + 1)^3(x^2 + 2)^6$.

**Answer:** $6x(x^2 + 1)^2(x^2 + 2)^5(3x^2 + 4)$

**Explain:** $g' = 3(x^2 + 1)^2(2x)(x^2 + 2)^6 + (x^2 + 1)^3\cdot6(x^2 + 2)^5(2x)$. Factor out $6x(x^2 + 1)^2(x^2 + 2)^5$: the rest is $(x^2 + 2) + 2(x^2 + 1) = 3x^2 + 4$.

---

## §2.5 Exercise 19

? **From Stewart §2.5 #19.** Find the derivative of $h(t) = (t + 1)^{2/3}(2t^2 - 1)^3$.

**Answer:** $\frac{2(2t^2 - 1)^2(20t^2 + 18t - 1)}{3(t + 1)^{1/3}}$

**Explain:** $h' = \frac23(t + 1)^{-1/3}(2t^2 - 1)^3 + (t + 1)^{2/3}\cdot3(2t^2 - 1)^2\cdot4t$. Factor out $\frac23(t + 1)^{-1/3}(2t^2 - 1)^2$: the rest is $(2t^2 - 1) + 18t(t + 1) = 20t^2 + 18t - 1$.

---

## §2.5 Exercise 20

? **From Stewart §2.5 #20.** Find the derivative of $F(t) = (3t - 1)^4(2t + 1)^{-3}$.

**Answer:** $\frac{6(3t - 1)^3(t + 3)}{(2t + 1)^4}$

**Explain:** $F' = 12(3t - 1)^3(2t + 1)^{-3} + (3t - 1)^4\cdot(-3)(2t + 1)^{-4}\cdot2$. Factor out $6(3t - 1)^3(2t + 1)^{-4}$: the rest is $2(2t + 1) - (3t - 1) = t + 3$.

---

## §2.5 Exercise 21

? **From Stewart §2.5 #21.** Find the derivative of $g(u) = \left(\dfrac{u^3 - 1}{u^3 + 1}\right)^8$.

**Answer:** $\frac{48u^2(u^3 - 1)^7}{(u^3 + 1)^9}$

**Explain:** Outer: $8\left(\frac{u^3 - 1}{u^3 + 1}\right)^7$. Inner, by the quotient rule: $\frac{3u^2(u^3 + 1) - (u^3 - 1)3u^2}{(u^3 + 1)^2} = \frac{6u^2}{(u^3 + 1)^2}$. Multiply: $\frac{8(u^3 - 1)^7}{(u^3 + 1)^7}\cdot\frac{6u^2}{(u^3 + 1)^2} = \frac{48u^2(u^3 - 1)^7}{(u^3 + 1)^9}$.

---

## §2.5 Exercise 22

? **From Stewart §2.5 #22.** Find the derivative of $y = \left(x + \dfrac1x\right)^5$.

**Answer:** $5\left(x + \frac1x\right)^4\left(1 - \frac{1}{x^2}\right)$

**Explain:** Outer: $5\left(x + \frac1x\right)^4$. Inner derivative: $1 - \frac{1}{x^2}$. Multiply.

---

## §2.5 Exercise 23

? **From Stewart §2.5 #23.** Find the derivative of $y = \sqrt{\dfrac{x}{x + 1}}$.

**Answer:** $\frac{1}{2\sqrt{x}(x + 1)^{3/2}}$

**Explain:** Outer: $\frac12\left(\frac{x}{x + 1}\right)^{-1/2} = \frac12\sqrt{\frac{x + 1}{x}}$. Inner: $\left(\frac{x}{x + 1}\right)' = \frac{(x + 1) - x}{(x + 1)^2} = \frac{1}{(x + 1)^2}$. Multiply: $\frac{\sqrt{x + 1}}{2\sqrt x(x + 1)^2} = \frac{1}{2\sqrt x(x + 1)^{3/2}}$.

---

## §2.5 Exercise 24

? **From Stewart §2.5 #24.** Find the derivative of $U(y) = \left(\dfrac{y^4 + 1}{y^2 + 1}\right)^5$.

**Answer:** $\frac{10y(y^4 + 1)^4(y^4 + 2y^2 - 1)}{(y^2 + 1)^6}$

**Explain:** Outer: $5\left(\frac{y^4 + 1}{y^2 + 1}\right)^4$. Inner, quotient rule: $\frac{4y^3(y^2 + 1) - (y^4 + 1)2y}{(y^2 + 1)^2} = \frac{2y^5 + 4y^3 - 2y}{(y^2 + 1)^2} = \frac{2y(y^4 + 2y^2 - 1)}{(y^2 + 1)^2}$. Multiply: $\frac{5(y^4 + 1)^4}{(y^2 + 1)^4}\cdot\frac{2y(y^4 + 2y^2 - 1)}{(y^2 + 1)^2}$.

---

## §2.5 Exercise 25

? **From Stewart §2.5 #25.** Find the derivative of $h(\theta) = \tan(\theta^2\sin\theta)$.

**Answer:** $\sec^2(\theta^2\sin(\theta))(2\theta\sin(\theta) + \theta^2\cos(\theta))$

**Explain:** Outer $\tan$: $\sec^2(\theta^2\sin\theta)$. Inner, product rule: $(\theta^2\sin\theta)' = 2\theta\sin\theta + \theta^2\cos\theta$. Multiply.

---

## §2.5 Exercise 26

? **From Stewart §2.5 #26.** Find the derivative of $f(t) = \sqrt{\dfrac{t}{t^2 + 4}}$.

**Answer:** $\frac{4 - t^2}{2\sqrt{t}(t^2 + 4)^{3/2}}$

**Explain:** Outer: $\frac12\sqrt{\frac{t^2 + 4}{t}}$. Inner: $\left(\frac{t}{t^2 + 4}\right)' = \frac{(t^2 + 4) - t\cdot2t}{(t^2 + 4)^2} = \frac{4 - t^2}{(t^2 + 4)^2}$. Multiply: $\frac{\sqrt{t^2 + 4}(4 - t^2)}{2\sqrt t(t^2 + 4)^2} = \frac{4 - t^2}{2\sqrt t(t^2 + 4)^{3/2}}$.

---

## §2.5 Exercise 27

? **From Stewart §2.5 #27.** Find the derivative of $y = \dfrac{\cos x}{\sqrt{1 + \sin x}}$.

**Answer:** $-\frac12\sqrt{1 + \sin(x)}$

**Explain:** Quotient rule, with $\left(\sqrt{1 + \sin x}\right)' = \frac{\cos x}{2\sqrt{1 + \sin x}}$. Multiply top and bottom by $2\sqrt{1 + \sin x}$: $y' = \frac{-2\sin x(1 + \sin x) - \cos^2x}{2(1 + \sin x)^{3/2}}$. Use $\cos^2x = (1 - \sin x)(1 + \sin x)$: the top is $-(1 + \sin x)(2\sin x + 1 - \sin x) = -(1 + \sin x)^2$. So $y' = -\frac{(1 + \sin x)^2}{2(1 + \sin x)^{3/2}} = -\frac12\sqrt{1 + \sin x}$.

---

## §2.5 Exercise 28

? **From Stewart §2.5 #28.** Find the derivative of $F(t) = \dfrac{t^2}{\sqrt{t^3 + 1}}$.

**Answer:** $\frac{t^4 + 4t}{2(t^3 + 1)^{3/2}}$

**Explain:** Quotient rule with $\left(\sqrt{t^3 + 1}\right)' = \frac{3t^2}{2\sqrt{t^3 + 1}}$: $F' = \frac{2t\sqrt{t^3 + 1} - t^2\cdot\frac{3t^2}{2\sqrt{t^3 + 1}}}{t^3 + 1}$. Multiply top and bottom by $2\sqrt{t^3 + 1}$: $\frac{4t(t^3 + 1) - 3t^4}{2(t^3 + 1)^{3/2}} = \frac{t^4 + 4t}{2(t^3 + 1)^{3/2}}$.

---

## §2.5 Exercise 29

? **From Stewart §2.5 #29.** Find the derivative of $y = \dfrac{(r^2 - 1)^3}{(2r + 1)^5}$.

**Answer:** $\frac{2(r^2 - 1)^2(r^2 + 3r + 5)}{(2r + 1)^6}$

**Explain:** Quotient rule: $y' = \frac{3(r^2 - 1)^2(2r)(2r + 1)^5 - (r^2 - 1)^3\cdot5(2r + 1)^4\cdot2}{(2r + 1)^{10}}$. Factor $2(r^2 - 1)^2(2r + 1)^4$ out of the top: the rest is $3r(2r + 1) - 5(r^2 - 1) = r^2 + 3r + 5$. Cancel $(2r + 1)^4$.

---

## §2.5 Exercise 30

? **From Stewart §2.5 #30.** Find the derivative of $y = \sqrt{\dfrac{1 + \sin t}{1 + \cos t}}$.

**Answer:** $\frac{1 + \sin(t) + \cos(t)}{2\sqrt{1 + \sin(t)}(1 + \cos(t))^{3/2}}$

**Explain:** Outer: $\frac12\sqrt{\frac{1 + \cos t}{1 + \sin t}}$. Inner, quotient rule: $\frac{\cos t(1 + \cos t) + \sin t(1 + \sin t)}{(1 + \cos t)^2} = \frac{\cos t + \sin t + 1}{(1 + \cos t)^2}$, using $\cos^2t + \sin^2t = 1$. Multiply and combine the roots of $1 + \cos t$.

---

## Part 4: Long Chains (#31–46)

Peel the layers from the **outside in**: write one derivative factor per layer, each **evaluated at everything inside it**, and multiply. It helps to list the layers first. For #39, $f(t) = \tan(\sec(\cos t))$: the layers are $\tan(\cdot)$, $\sec(\cdot)$, $\cos t$.

Remember $(\sec u)' = \sec u\tan u$, $(\cot u)' = -\csc^2u$, $(\tan u)' = \sec^2u$.

---

## §2.5 Exercise 31

? **From Stewart §2.5 #31.** Find the derivative of $y = \cos(\sec 4x)$.

**Answer:** $-4\sin(\sec(4x))\sec(4x)\tan(4x)$

**Explain:** Layers: $\cos(\cdot)$, $\sec(\cdot)$, $4x$. Factors: $-\sin(\sec4x)$, then $\sec4x\tan4x$, then $4$. Multiply.

---

## §2.5 Exercise 32

? **From Stewart §2.5 #32.** Find the derivative of $J(\theta) = \tan^2(n\theta)$.

**Answer:** $2n\tan(n\theta)\sec^2(n\theta)$

**Explain:** Layers: the square, $\tan(\cdot)$, $n\theta$ ($n$ a constant). Factors: $2\tan(n\theta)$, $\sec^2(n\theta)$, $n$.

---

## §2.5 Exercise 33

? **From Stewart §2.5 #33.** Find the derivative of $y = \sin\sqrt{1 + x^2}$.

**Answer:** $\frac{x\cos(\sqrt{1 + x^2})}{\sqrt{1 + x^2}}$

**Explain:** Layers: $\sin(\cdot)$, $\sqrt{\cdot}$, $1 + x^2$. Factors: $\cos\sqrt{1 + x^2}$, $\frac{1}{2\sqrt{1 + x^2}}$, $2x$. The $2$s cancel.

---

## §2.5 Exercise 34

? **From Stewart §2.5 #34.** Find the derivative of $y = \sqrt{\sin(1 + x^2)}$.

**Answer:** $\frac{x\cos(1 + x^2)}{\sqrt{\sin(1 + x^2)}}$

**Explain:** The same three pieces as #33 in a different order. Layers: $\sqrt{\cdot}$, $\sin(\cdot)$, $1 + x^2$. Factors: $\frac{1}{2\sqrt{\sin(1 + x^2)}}$, $\cos(1 + x^2)$, $2x$.

---

## §2.5 Exercise 35

? **From Stewart §2.5 #35.** Find the derivative of $y = \left(\dfrac{1 - \cos2x}{1 + \cos2x}\right)^4$.

**Answer:** $8\tan^7(x)\sec^2(x)$

**Explain:** Simplify first: $1 - \cos2x = 2\sin^2x$ and $1 + \cos2x = 2\cos^2x$, so the fraction is $\tan^2x$ and $y = \tan^8x$. Then $y' = 8\tan^7x\sec^2x$. (The direct route, chain + quotient rule, gives the same thing after a page of algebra.)

---

## §2.5 Exercise 36

? **From Stewart §2.5 #36.** Find the derivative of $y = x\sin\dfrac1x$.

**Answer:** $\sin(\frac1x) - \frac1x\cos(\frac1x)$

**Explain:** Product rule: $1\cdot\sin\frac1x + x\cdot\cos\frac1x\cdot\left(-\frac1{x^2}\right) = \sin\frac1x - \frac1x\cos\frac1x$.

---

## §2.5 Exercise 37

? **From Stewart §2.5 #37.** Find the derivative of $y = \cot^2(\sin\theta)$.

**Answer:** $-2\cos(\theta)\cot(\sin(\theta))\csc^2(\sin(\theta))$

**Explain:** Layers: the square, $\cot(\cdot)$, $\sin\theta$. Factors: $2\cot(\sin\theta)$, $-\csc^2(\sin\theta)$, $\cos\theta$.

---

## §2.5 Exercise 38

? **From Stewart §2.5 #38.** Find the derivative of $y = \sin\left(t + \cos\sqrt t\right)$.

**Answer:** $\cos(t + \cos(\sqrt{t}))\left(1 - \frac{\sin(\sqrt{t})}{2\sqrt{t}}\right)$

**Explain:** Outer $\sin$: $\cos(t + \cos\sqrt t)$. Inner: $t + \cos\sqrt t$, whose derivative is $1 - \sin\sqrt t\cdot\frac{1}{2\sqrt t}$ (another chain inside).

---

## §2.5 Exercise 39

? **From Stewart §2.5 #39.** Find the derivative of $f(t) = \tan(\sec(\cos t))$.

**Answer:** $-\sin(t)\sec^2(\sec(\cos(t)))\sec(\cos(t))\tan(\cos(t))$

**Explain:** Layers: $\tan$, $\sec$, $\cos t$. Factors: $\sec^2(\sec(\cos t))$, then $\sec(\cos t)\tan(\cos t)$, then $-\sin t$.

---

## §2.5 Exercise 40

? **From Stewart §2.5 #40.** Find the derivative of $g(u) = \left[(u^2 - 1)^6 - 3u\right]^4$.

**Answer:** $4\left((u^2 - 1)^6 - 3u\right)^3\left(12u(u^2 - 1)^5 - 3\right)$

**Explain:** Outer: $4[\ldots]^3$. Inner: $\left((u^2 - 1)^6 - 3u\right)' = 6(u^2 - 1)^5\cdot2u - 3 = 12u(u^2 - 1)^5 - 3$.

---

## §2.5 Exercise 41

? **From Stewart §2.5 #41.** Find the derivative of $y = \sqrt{x + \sqrt x}$.

**Answer:** $\frac{1 + \frac{1}{2\sqrt{x}}}{2\sqrt{x + \sqrt{x}}}$

**Explain:** Outer root: $\frac{1}{2\sqrt{x + \sqrt x}}$. Inner: $(x + \sqrt x)' = 1 + \frac{1}{2\sqrt x}$. Multiply. (Tidied: $\frac{2\sqrt x + 1}{4\sqrt x\sqrt{x + \sqrt x}}$.)

---

## §2.5 Exercise 42

? **From Stewart §2.5 #42.** Find the derivative of $y = \sqrt{x + \sqrt{x + \sqrt x}}$.

**Answer:** $\frac{1 + \frac{1 + \frac{1}{2\sqrt{x}}}{2\sqrt{x + \sqrt{x}}}}{2\sqrt{x + \sqrt{x + \sqrt{x}}}}$

**Explain:** Outer root: $\frac{1}{2\sqrt{x + \sqrt{x + \sqrt x}}}$ times the derivative of $x + \sqrt{x + \sqrt x}$, which is $1$ plus the answer to #41. Nesting one more root adds one more layer of the same pattern.

---

## §2.5 Exercise 43

? **From Stewart §2.5 #43.** Find the derivative of $g(x) = (2r\sin rx + n)^p$, where $r$, $n$, $p$ are constants.

**Answer:** $2pr^2\cos(rx)(2r\sin(rx) + n)^{p - 1}$

**Explain:** Outer: $p(2r\sin rx + n)^{p - 1}$. Inner: $(2r\sin rx + n)' = 2r\cos(rx)\cdot r = 2r^2\cos rx$; the constant $n$ disappears. Multiply.

---

## §2.5 Exercise 44

? **From Stewart §2.5 #44.** Find the derivative of $y = \cos^4(\sin^3x)$.

**Answer:** $-12\cos^3(\sin^3(x))\sin(\sin^3(x))\sin^2(x)\cos(x)$

**Explain:** Four layers: the 4th power, $\cos(\cdot)$, the cube, $\sin x$. Factors: $4\cos^3(\sin^3x)$, $-\sin(\sin^3x)$, $3\sin^2x$, $\cos x$. Multiply: $4\cdot3 = 12$ with a minus sign.

---

## §2.5 Exercise 45

? **From Stewart §2.5 #45.** Find the derivative of $y = \cos\sqrt{\sin(\tan\pi x)}$.

**Answer:** $-\frac{\pi\sin(\sqrt{\sin(\tan(\pi x))})\cos(\tan(\pi x))\sec^2(\pi x)}{2\sqrt{\sin(\tan(\pi x))}}$

**Explain:** Five layers: $\cos$, $\sqrt{\cdot}$, $\sin$, $\tan$, $\pi x$. Factors: $-\sin\sqrt{\sin(\tan\pi x)}$, $\frac{1}{2\sqrt{\sin(\tan\pi x)}}$, $\cos(\tan\pi x)$, $\sec^2(\pi x)$, $\pi$.

---

## §2.5 Exercise 46

? **From Stewart §2.5 #46.** Find the derivative of $y = \left[x + (x + \sin^2x)^3\right]^4$.

**Answer:** $4\left(x + (x + \sin^2(x))^3\right)^3\left(1 + 3(x + \sin^2(x))^2(1 + 2\sin(x)\cos(x))\right)$

**Explain:** Outer: $4[\ldots]^3$. Inner: $\left(x + (x + \sin^2x)^3\right)' = 1 + 3(x + \sin^2x)^2\cdot(x + \sin^2x)'$, and $(x + \sin^2x)' = 1 + 2\sin x\cos x$.

---

## Part 5: Second Derivatives (#47–50)

**Find $y'$ and $y''$.** Get $y'$ by the chain rule, then differentiate $y'$ again. The second round usually needs the **product rule**, because $y'$ is a product of chain-rule factors.

---

## §2.5 Exercise 47

? **From Stewart §2.5 #47.** Find $y'$ and $y''$ for $y = \cos(\sin3\theta)$.

**Step:** $y'$: layers $\cos$, $\sin$, $3\theta$. So $y' = -\sin(\sin3\theta)\cdot\cos3\theta\cdot3 = -3\cos3\theta\,\sin(\sin3\theta)$.

**Step:** $y''$: product rule on $-3\cos3\theta\cdot\sin(\sin3\theta)$. First factor: $(-3\cos3\theta)' = 9\sin3\theta$.

**Step:** Second factor: $(\sin(\sin3\theta))' = \cos(\sin3\theta)\cdot3\cos3\theta$.

**Answer:** $y'' = 9\sin3\theta\,\sin(\sin3\theta) - 9\cos^23\theta\,\cos(\sin3\theta)$.

---

## §2.5 Exercise 48

? **From Stewart §2.5 #48.** Find $y'$ and $y''$ for $y = \dfrac{1}{(1 + \tan x)^2}$.

**Step:** Write $y = (1 + \tan x)^{-2}$. Then $y' = -2(1 + \tan x)^{-3}\sec^2x$.

**Step:** $y''$: product rule on $-2(1 + \tan x)^{-3}\cdot\sec^2x$. First factor: $\left(-2(1 + \tan x)^{-3}\right)' = 6(1 + \tan x)^{-4}\sec^2x$.

**Step:** Second factor: $(\sec^2x)' = 2\sec x\cdot\sec x\tan x = 2\sec^2x\tan x$.

**Answer:** $y'' = \dfrac{6\sec^4x}{(1 + \tan x)^4} - \dfrac{4\sec^2x\tan x}{(1 + \tan x)^3}$.

---

## §2.5 Exercise 49

? **From Stewart §2.5 #49.** Find $y'$ and $y''$ for $y = \sqrt{1 - \sec t}$.

**Step:** Let $u = 1 - \sec t$, so $y = u^{1/2}$, $u' = -\sec t\tan t$. Then $y' = \frac{u'}{2\sqrt u} = -\frac{\sec t\tan t}{2\sqrt{1 - \sec t}}$.

**Step:** For $y''$, differentiate $y' = \frac12u'u^{-1/2}$ by the product rule: $y'' = \frac12u''u^{-1/2} - \frac14(u')^2u^{-3/2}$.

**Step:** $u'' = -(\sec t\tan t)' = -(\sec t\tan^2t + \sec^3t)$, using $(\sec t\tan t)' = \sec t\tan t\cdot\tan t + \sec t\cdot\sec^2t$.

**Answer:** $y'' = -\dfrac{\sec t\tan^2t + \sec^3t}{2\sqrt{1 - \sec t}} - \dfrac{\sec^2t\tan^2t}{4(1 - \sec t)^{3/2}}$.

---

## §2.5 Exercise 50

? **From Stewart §2.5 #50.** Find $y'$ and $y''$ for $y = \dfrac{4x}{\sqrt{x + 1}}$.

**Step:** Quotient rule with $(\sqrt{x + 1})' = \frac{1}{2\sqrt{x + 1}}$: $y' = \frac{4\sqrt{x + 1} - \frac{4x}{2\sqrt{x + 1}}}{x + 1} = \frac{4(x + 1) - 2x}{(x + 1)^{3/2}} = \frac{2x + 4}{(x + 1)^{3/2}}$.

**Step:** Differentiate $y' = (2x + 4)(x + 1)^{-3/2}$ by the product rule: $y'' = 2(x + 1)^{-3/2} - \frac32(2x + 4)(x + 1)^{-5/2}$.

**Step:** Factor $(x + 1)^{-5/2}$: $2(x + 1) - 3(x + 2) = -x - 4$.

**Answer:** $y' = \dfrac{2x + 4}{(x + 1)^{3/2}}$ and $y'' = -\dfrac{x + 4}{(x + 1)^{5/2}}$.

---

## Part 6: Tangent Lines (#51–55)

**Find an equation of the tangent line to the curve at the given point.** Recipe from Part 1: slope $m = y'(x_0)$, then $y = y_0 + m(x - x_0)$. Enter each answer as $y = mx + b$.

---

## §2.5 Exercise 51

? **From Stewart §2.5 #51.** Find an equation of the tangent line to $y = (3x - 1)^{-6}$ at $(0, 1)$.

**Answer:** $y = 18x + 1$

**Explain:** $y' = -6(3x - 1)^{-7}\cdot3 = -18(3x - 1)^{-7}$. At $x = 0$: $-18\cdot(-1)^{-7} = -18\cdot(-1) = 18$. So $y = 1 + 18x$.

---

## §2.5 Exercise 52

? **From Stewart §2.5 #52.** Find an equation of the tangent line to $y = \sqrt{1 + x^3}$ at $(2, 3)$.

**Answer:** $y = 2x - 1$

**Explain:** $y' = \frac{3x^2}{2\sqrt{1 + x^3}}$, so the slope at $2$ is $\frac{12}{2\cdot3} = 2$. Then $y = 3 + 2(x - 2) = 2x - 1$.

---

## §2.5 Exercise 53

? **From Stewart §2.5 #53.** Find an equation of the tangent line to $y = \sin(\sin x)$ at $(\pi, 0)$.

**Answer:** $y = -x + \pi$

**Explain:** $y' = \cos(\sin x)\cos x$. At $\pi$: $\cos(0)\cdot\cos\pi = 1\cdot(-1) = -1$. So $y = 0 - (x - \pi) = -x + \pi$.

---

## §2.5 Exercise 54

? **From Stewart §2.5 #54.** Find an equation of the tangent line to $y = \sin^2x\cos x$ at $\left(\frac\pi2, 0\right)$.

**Answer:** $y = -x + \frac{\pi}{2}$

**Explain:** Product rule with a chain: $y' = 2\sin x\cos x\cdot\cos x + \sin^2x\cdot(-\sin x) = 2\sin x\cos^2x - \sin^3x$. At $\frac\pi2$: $0 - 1 = -1$. So $y = -\left(x - \frac\pi2\right)$.

---

## §2.5 Exercise 55

? **From Stewart §2.5 #55.** (a) Find an equation of the tangent line to the curve $y = \tan(\pi x^2/4)$ at the point $(1, 1)$. (Part (b), graphing, is skipped.)

**Answer:** $y = \pi x - \pi + 1$

**Explain:** $y' = \sec^2\left(\frac{\pi x^2}{4}\right)\cdot\frac{\pi x}{2}$. At $x = 1$: $\sec^2\frac\pi4 = \frac{1}{(\sqrt2/2)^2} = 2$, times $\frac\pi2$, gives $\pi$. So $y = 1 + \pi(x - 1) = \pi x - \pi + 1$.

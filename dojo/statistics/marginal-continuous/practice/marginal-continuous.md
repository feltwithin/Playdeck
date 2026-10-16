:: id=marginal-continuous-01 kp=marginal-continuous d=1 section=marginal-continuous-sec1
? $X$ and $Y$ have constant joint pdf $f(x, y) = \tfrac16$ for $0 \le x \le 3$ and $0 \le y \le 2$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 3$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The marginal pdf of $X$ is $f_X(x) = \int f(x, y)\,dy$: fix $x$ and integrate out $y$ over the values of $y$ that the support allows.

**Step:** For every $x$ in $[0, 3]$ the support allows $0 \le y \le 2$, so those are the limits of the integral.

**Step:** $f_X(x) = \displaystyle\int_0^2 \tfrac16\,dy = \tfrac16\cdot 2 = \tfrac13$ for $0 \le x \le 3$.

**Step:** Check: a constant $\tfrac13$ over a range of length $3$ integrates to $1$, so this is a valid pdf. $X$ is uniform on $[0, 3]$.

---

:: id=marginal-continuous-02 kp=marginal-continuous d=1 section=marginal-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14\,x\,y$ for $0 \le x \le 2$ and $0 \le y \le 2$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 2$.

**Answer:** \frac{x}{2}

**Solution:**
**Step:** The marginal of $X$ is $f_X(x) = \int f(x, y)\,dy$. Fix $x$ and integrate in $y$ over the support, which is $0 \le y \le 2$ for every $x$.

**Step:** The factor $\tfrac14 x$ does not depend on $y$, so it comes out of the integral: $f_X(x) = \tfrac14 x\displaystyle\int_0^2 y\,dy$.

**Step:** $\displaystyle\int_0^2 y\,dy = \tfrac{y^2}{2}\Big|_0^2 = 2$, so $f_X(x) = \tfrac14 x\cdot 2 = \tfrac{x}{2}$ for $0 \le x \le 2$.

**Step:** Check: $\displaystyle\int_0^2 \tfrac{x}{2}\,dx = \tfrac{x^2}{4}\Big|_0^2 = 1$, so the margin is a valid pdf.

---

:: id=marginal-continuous-03 kp=marginal-continuous d=2 section=marginal-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = 2\,x\,y^2$ for $1 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. Find $f_Y(y)$ for $0 \le y \le 1$.

**Answer:** 3y^2

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \int f(x, y)\,dx$. Fix $y$ and integrate out $x$ over the values the support allows, which are $1 \le x \le 2$ (not $0$ to $2$).

**Step:** The factor $2y^2$ does not depend on $x$, so $f_Y(y) = 2y^2\displaystyle\int_1^2 x\,dx$.

**Step:** $\displaystyle\int_1^2 x\,dx = \tfrac{x^2}{2}\Big|_1^2 = 2 - \tfrac12 = \tfrac32$, so $f_Y(y) = 2y^2\cdot\tfrac32 = 3y^2$.

**Step:** Check: $\displaystyle\int_0^1 3y^2\,dy = 1$, so the margin is a valid pdf.

---

:: id=marginal-continuous-04 kp=marginal-continuous d=2 section=marginal-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14(2x + y)$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere. Find $f_Y(y)$ for $0 \le y \le 2$.

**Answer:** \frac{1+y}{4}

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \int f(x, y)\,dx$. Fix $y$ and integrate in $x$ over the support's range for $x$, which is $0 \le x \le 1$.

**Step:** Treat $y$ as a constant: $f_Y(y) = \tfrac14\displaystyle\int_0^1 (2x + y)\,dx = \tfrac14\big[x^2 + xy\big]_0^1$.

**Step:** Evaluating gives $\tfrac14(1 + y)$, so $f_Y(y) = \tfrac{1 + y}{4}$ for $0 \le y \le 2$.

**Step:** Check: $\displaystyle\int_0^2 \tfrac{1 + y}{4}\,dy = \tfrac14\big[y + \tfrac{y^2}{2}\big]_0^2 = \tfrac14\cdot 4 = 1$.

---

:: id=marginal-continuous-05 kp=marginal-continuous d=3 section=marginal-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac65\,(x + y^2)$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 1$.

**Answer:** \frac{6x+2}{5}

**Solution:**
**Step:** The marginal of $X$ is $f_X(x) = \int f(x, y)\,dy$. Fix $x$ and integrate over $0 \le y \le 1$. Here $x$ appears inside the density, so it stays in the answer.

**Step:** Treat $x$ as a constant: $f_X(x) = \tfrac65\displaystyle\int_0^1 (x + y^2)\,dy = \tfrac65\Big[xy + \tfrac{y^3}{3}\Big]_0^1$.

**Step:** Evaluating gives $\tfrac65\big(x + \tfrac13\big) = \tfrac{6x}{5} + \tfrac25 = \tfrac{6x + 2}{5}$.

**Step:** Check: $\displaystyle\int_0^1 \tfrac{6x + 2}{5}\,dx = \tfrac15\big[3x^2 + 2x\big]_0^1 = 1$.

---

:: id=marginal-continuous-06 kp=marginal-continuous d=3 section=marginal-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac{1}{12}(x + y)$ for $1 \le x \le 3$ and $0 \le y \le 2$, and $0$ elsewhere. Find $f_Y(y)$ for $0 \le y \le 2$.

**Answer:** \frac{2+y}{6}

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \int f(x, y)\,dx$. Fix $y$ and integrate over the support's range for $x$, which is $1 \le x \le 3$.

**Step:** Treat $y$ as a constant: $f_Y(y) = \tfrac{1}{12}\displaystyle\int_1^3 (x + y)\,dx = \tfrac{1}{12}\Big[\tfrac{x^2}{2} + xy\Big]_1^3$.

**Step:** At $x = 3$ the bracket is $\tfrac92 + 3y$, and at $x = 1$ it is $\tfrac12 + y$, so the difference is $4 + 2y$.

**Step:** $f_Y(y) = \tfrac{4 + 2y}{12} = \tfrac{2 + y}{6}$. Check: $\displaystyle\int_0^2 \tfrac{2 + y}{6}\,dy = \tfrac16(4 + 2) = 1$.

---

:: id=marginal-continuous-07 kp=marginal-continuous d=3 section=marginal-continuous-sec1
? Two stage times $X$ and $Y$ have joint pdf $f(x, y) = 6\,e^{-(2x + 3y)}$ for $x \ge 0$ and $y \ge 0$, and $0$ elsewhere. Find $f_X(x)$ for $x \ge 0$.

**Answer:** 2e^{-2x}

**Solution:**
**Step:** The marginal of $X$ is $f_X(x) = \int f(x, y)\,dy$. Fix $x$ and integrate out $y$ over its whole range, $0 \le y < \infty$.

**Step:** The exponent separates, $e^{-(2x + 3y)} = e^{-2x}e^{-3y}$, so $f_X(x) = 6e^{-2x}\displaystyle\int_0^\infty e^{-3y}\,dy$.

**Step:** $\displaystyle\int_0^\infty e^{-3y}\,dy = \tfrac13$, because the antiderivative is $-\tfrac13 e^{-3y}$, which is $0$ at infinity and $-\tfrac13$ at $0$.

**Step:** $f_X(x) = 6e^{-2x}\cdot\tfrac13 = 2e^{-2x}$ for $x \ge 0$. This is an exponential density with rate $2$, as expected for a pdf.

---

:: id=marginal-continuous-08 kp=marginal-continuous d=1 section=marginal-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac23(x + 2y)$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $P(X < 0.5)$.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** The event is about $X$ only, so find the marginal $f_X(x) = \int f(x, y)\,dy$ and then integrate it over $0 \le x < 0.5$.

**Step:** $f_X(x) = \tfrac23\displaystyle\int_0^1 (x + 2y)\,dy = \tfrac23\big[xy + y^2\big]_0^1 = \tfrac23(x + 1)$ for $0 \le x \le 1$.

**Step:** $P(X < 0.5) = \displaystyle\int_0^{0.5}\tfrac23(x + 1)\,dx = \tfrac23\Big[\tfrac{x^2}{2} + x\Big]_0^{0.5}$.

**Step:** The bracket is $0.125 + 0.5 = 0.625$, so $P = \tfrac23\cdot 0.625 = \tfrac{5}{12}$.

---

:: id=marginal-continuous-09 kp=marginal-continuous d=1 section=marginal-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 3x^2$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $P(X > 0.5)$.

**Answer:** \frac{7}{8}

**Solution:**
**Step:** The event is about $X$ only, so find the marginal $f_X(x) = \int f(x, y)\,dy$, then integrate it over $0.5 < x \le 1$.

**Step:** The density does not depend on $y$, and $y$ ranges over a length-$1$ interval, so $f_X(x) = 3x^2\cdot 1 = 3x^2$ for $0 \le x \le 1$.

**Step:** $P(X > 0.5) = \displaystyle\int_{0.5}^1 3x^2\,dx = \big[x^3\big]_{0.5}^{1} = 1 - 0.125$.

**Step:** So $P(X > 0.5) = 0.875 = \tfrac78$. Check: $P(X \le 0.5) = 0.125$, and $0.125 + 0.875 = 1$.

---

:: id=marginal-continuous-10 kp=marginal-continuous d=2 section=marginal-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac18(x + y)$ for $0 \le x \le 2$ and $0 \le y \le 2$, and $0$ elsewhere. Find $P(Y \le 1)$.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** The event is about $Y$ only, so find $f_Y(y) = \int f(x, y)\,dx$ over $0 \le x \le 2$, then integrate it over $0 \le y \le 1$.

**Step:** $f_Y(y) = \tfrac18\displaystyle\int_0^2 (x + y)\,dx = \tfrac18\Big[\tfrac{x^2}{2} + xy\Big]_0^2 = \tfrac18(2 + 2y) = \tfrac{1 + y}{4}$.

**Step:** $P(Y \le 1) = \displaystyle\int_0^1 \tfrac{1 + y}{4}\,dy = \tfrac14\Big[y + \tfrac{y^2}{2}\Big]_0^1 = \tfrac14\cdot\tfrac32$.

**Step:** So $P(Y \le 1) = \tfrac38$. Check: $\tfrac38 < \tfrac12$ makes sense, since the density grows with $y$ and the interval $[0, 1]$ is the lower half of the range.

---

:: id=marginal-continuous-11 kp=marginal-continuous d=2 section=marginal-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac29\,y$ for $0 \le x \le 1$ and $0 \le y \le 3$, and $0$ elsewhere. Find $P(Y > 2)$.

**Answer:** \frac{5}{9}

**Solution:**
**Step:** The event is about $Y$ only, so first find $f_Y(y) = \int f(x, y)\,dx$ over the support's $x$-range $0 \le x \le 1$, then integrate it over $2 < y \le 3$.

**Step:** The density does not depend on $x$ and $x$ ranges over a length-$1$ interval, so $f_Y(y) = \tfrac29 y$ for $0 \le y \le 3$.

**Step:** $P(Y > 2) = \displaystyle\int_2^3 \tfrac29 y\,dy = \tfrac19\big[y^2\big]_2^3 = \tfrac19(9 - 4)$.

**Step:** So $P(Y > 2) = \tfrac59$. Check: $\displaystyle\int_0^3 \tfrac29 y\,dy = 1$, so $f_Y$ is a valid pdf.

---

:: id=marginal-continuous-12 kp=marginal-continuous d=3 section=marginal-continuous-sec2
? Two lifetimes $X$ and $Y$ have joint pdf $f(x, y) = 4\,e^{-(x + 4y)}$ for $x \ge 0$ and $y \ge 0$, and $0$ elsewhere. Find $P(X \le 2)$, rounded to $4$ decimal places.

**Answer:** 0.8647

**Tolerance:** 0.0005

**Solution:**
**Step:** The event is about $X$ only, so find $f_X(x) = \int f(x, y)\,dy$ over $y \ge 0$, then integrate it from $0$ to $2$.

**Step:** The exponent separates: $f_X(x) = 4e^{-x}\displaystyle\int_0^\infty e^{-4y}\,dy = 4e^{-x}\cdot\tfrac14 = e^{-x}$ for $x \ge 0$.

**Step:** $P(X \le 2) = \displaystyle\int_0^2 e^{-x}\,dx = \big[-e^{-x}\big]_0^2 = 1 - e^{-2}$.

**Step:** Numerically, $e^{-2} \approx 0.1353$, so $P(X \le 2) \approx 0.8647$.

---

:: id=marginal-continuous-13 kp=marginal-continuous d=3 section=marginal-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14(x + 3y^2)$ for $0 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. Find $P(X > 1)$.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** The event is about $X$ only, so find $f_X(x) = \int f(x, y)\,dy$ over $0 \le y \le 1$, then integrate it over $1 < x \le 2$.

**Step:** $f_X(x) = \tfrac14\displaystyle\int_0^1 (x + 3y^2)\,dy = \tfrac14\big[xy + y^3\big]_0^1 = \tfrac{x + 1}{4}$ for $0 \le x \le 2$.

**Step:** $P(X > 1) = \displaystyle\int_1^2 \tfrac{x + 1}{4}\,dx = \tfrac14\Big[\tfrac{x^2}{2} + x\Big]_1^2$.

**Step:** The bracket is $(2 + 2) - (\tfrac12 + 1) = \tfrac52$, so $P(X > 1) = \tfrac14\cdot\tfrac52 = \tfrac58$.

---

:: id=marginal-continuous-14 kp=marginal-continuous d=2 section=marginal-continuous-sec3
? $X$ and $Y$ have constant joint pdf $f(x, y) = 2$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 1$.

**Answer:** 2(1-x)

**Solution:**
**Step:** The support is the triangle above the line $y = x$ and below $y = 1$. To get $f_X(x)$, fix $x$ and integrate in $y$ over the part of the support at that $x$.

**Step:** For a fixed $x$, the conditions $x \le y \le 1$ give the limits: $y$ runs from $x$ up to $1$. The lower limit contains $x$.

**Step:** $f_X(x) = \displaystyle\int_x^1 2\,dy = 2(1 - x)$ for $0 \le x \le 1$.

**Step:** Check: $\displaystyle\int_0^1 2(1 - x)\,dx = 2\big(1 - \tfrac12\big) = 1$. The density is largest at $x = 0$, where the triangle is tallest.

---

:: id=marginal-continuous-15 kp=marginal-continuous d=2 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac38\,y$ for $0 \le x \le y \le 2$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 2$.

**Answer:** \frac{3}{16}(4-x^2)

**Solution:**
**Step:** The support is the triangle $0 \le x \le y \le 2$. To get $f_X(x)$, fix $x$ and integrate in $y$. For a fixed $x$, $y$ runs from $x$ up to $2$.

**Step:** $f_X(x) = \displaystyle\int_x^2 \tfrac38 y\,dy = \tfrac{3}{16}\big[y^2\big]_x^2 = \tfrac{3}{16}(4 - x^2)$.

**Step:** So $f_X(x) = \tfrac{3}{16}(4 - x^2)$ for $0 \le x \le 2$.

**Step:** Check: $\displaystyle\int_0^2 \tfrac{3}{16}(4 - x^2)\,dx = \tfrac{3}{16}\big(8 - \tfrac83\big) = \tfrac{3}{16}\cdot\tfrac{16}{3} = 1$.

---

:: id=marginal-continuous-16 kp=marginal-continuous d=3 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 3x$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $f_Y(y)$ for $0 \le y \le 1$.

**Answer:** \frac{3}{2}(1-y^2)

**Solution:**
**Step:** The support is the triangle below the line $y = x$ with $x \le 1$. To get $f_Y(y)$, fix $y$ and integrate out $x$ over the part of the support at that height.

**Step:** At a height $y$, the conditions $y \le x \le 1$ say $x$ runs from $y$ to $1$. The lower limit contains $y$.

**Step:** $f_Y(y) = \displaystyle\int_y^1 3x\,dx = \tfrac32\big[x^2\big]_y^1 = \tfrac32(1 - y^2)$.

**Step:** So $f_Y(y) = \tfrac32(1 - y^2)$ for $0 \le y \le 1$. Check: $\displaystyle\int_0^1 \tfrac32(1 - y^2)\,dy = \tfrac32\cdot\tfrac23 = 1$.

---

:: id=marginal-continuous-17 kp=marginal-continuous d=3 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 10\,x\,y^2$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Find $f_Y(y)$ for $0 \le y \le 1$.

**Answer:** 5y^4

**Solution:**
**Step:** The support is the triangle above the line $y = x$. To get $f_Y(y)$, fix $y$ and integrate out $x$ over the part of the support at that height.

**Step:** At a height $y$, the conditions $0 \le x \le y$ say $x$ runs from $0$ to $y$. The upper limit contains $y$.

**Step:** $f_Y(y) = 10y^2\displaystyle\int_0^y x\,dx = 10y^2\cdot\tfrac{y^2}{2} = 5y^4$.

**Step:** So $f_Y(y) = 5y^4$ for $0 \le y \le 1$. Check: $\displaystyle\int_0^1 5y^4\,dy = 1$.

---

:: id=marginal-continuous-18 kp=marginal-continuous d=3 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 6x$ for $x \ge 0$, $y \ge 0$ and $x + y \le 1$, and $0$ elsewhere. Find $f_Y(y)$ for $0 \le y \le 1$.

**Answer:** 3(1-y)^2

**Solution:**
**Step:** The support is the triangle with corners $(0, 0)$, $(1, 0)$ and $(0, 1)$. To get $f_Y(y)$, fix $y$ and integrate out $x$ across the triangle at that height.

**Step:** At a height $y$, the conditions $x \ge 0$ and $x + y \le 1$ say $x$ runs from $0$ to $1 - y$. The upper limit contains $y$.

**Step:** $f_Y(y) = \displaystyle\int_0^{1-y} 6x\,dx = 3\big[x^2\big]_0^{1-y} = 3(1 - y)^2$.

**Step:** So $f_Y(y) = 3(1 - y)^2$ for $0 \le y \le 1$. Check: $\displaystyle\int_0^1 3(1 - y)^2\,dy = \big[-(1 - y)^3\big]_0^1 = 1$.

---

:: id=marginal-continuous-19 kp=marginal-continuous d=4 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 10\,x\,y^2$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 1$.

**Answer:** \frac{10x(1-x^3)}{3}

**Solution:**
**Step:** The support is the triangle above the line $y = x$. To get $f_X(x)$, fix $x$ and integrate in $y$. This is the other margin from the same density: the order of integration changes the limits.

**Step:** For a fixed $x$, the conditions $x \le y \le 1$ say $y$ runs from $x$ to $1$. The lower limit contains $x$.

**Step:** $f_X(x) = 10x\displaystyle\int_x^1 y^2\,dy = 10x\Big[\tfrac{y^3}{3}\Big]_x^1 = \tfrac{10x}{3}(1 - x^3)$.

**Step:** So $f_X(x) = \tfrac{10x(1 - x^3)}{3}$ for $0 \le x \le 1$. Check: $\displaystyle\int_0^1 \tfrac{10}{3}(x - x^4)\,dx = \tfrac{10}{3}\big(\tfrac12 - \tfrac15\big) = 1$.

---

:: id=marginal-continuous-20 kp=marginal-continuous d=4 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 3\,e^{-x - 2y}$ for $0 \le y \le x < \infty$, and $0$ elsewhere. Find $f_Y(y)$ for $y \ge 0$.

**Answer:** 3e^{-3y}

**Solution:**
**Step:** To get $f_Y(y)$, fix $y$ and integrate out $x$. The support says $x \ge y$, and $x$ has no upper bound, so $x$ runs from $y$ to infinity.

**Step:** The exponent separates, so $f_Y(y) = 3e^{-2y}\displaystyle\int_y^\infty e^{-x}\,dx$.

**Step:** $\displaystyle\int_y^\infty e^{-x}\,dx = \big[-e^{-x}\big]_y^\infty = e^{-y}$, because the term at infinity is $0$.

**Step:** $f_Y(y) = 3e^{-2y}e^{-y} = 3e^{-3y}$ for $y \ge 0$. Check: $\displaystyle\int_0^\infty 3e^{-3y}\,dy = 1$.

---

:: id=marginal-continuous-21 kp=marginal-continuous d=4 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac54\,y$ for $-1 \le x \le 1$ and $x^2 \le y \le 1$, and $0$ elsewhere. Find $f_X(x)$ for $-1 \le x \le 1$.

**Answer:** \frac{5}{8}(1-x^4)

**Solution:**
**Step:** The support lies between the parabola $y = x^2$ below and the line $y = 1$ above. To get $f_X(x)$, fix $x$ and integrate in $y$.

**Step:** For a fixed $x$, $y$ runs from $x^2$ to $1$, so $f_X(x) = \displaystyle\int_{x^2}^1 \tfrac54 y\,dy$.

**Step:** The antiderivative is $\tfrac58 y^2$, so $f_X(x) = \tfrac58\big[y^2\big]_{x^2}^{1} = \tfrac58\,(1 - x^4)$.

**Step:** Check: $\displaystyle\int_{-1}^{1}\tfrac58(1 - x^4)\,dx = \tfrac58\big(2 - \tfrac25\big) = \tfrac58\cdot\tfrac85 = 1$.

---

:: id=marginal-continuous-22 kp=marginal-continuous d=5 section=marginal-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac54\,y$ for $-1 \le x \le 1$ and $x^2 \le y \le 1$, and $0$ elsewhere. Find $f_Y(y)$ for $0 \le y \le 1$.

**Answer:** \frac{5}{2}y^{3/2}

**Solution:**
**Step:** To get $f_Y(y)$, fix $y$ and integrate out $x$. This is the harder margin: the support is given as limits on $y$ in terms of $x$, so we have to reverse them.

**Step:** The condition $x^2 \le y$ means $-\sqrt{y} \le x \le \sqrt{y}$. For $0 \le y \le 1$ this lies inside $-1 \le x \le 1$, so these are the limits for $x$ at height $y$.

**Step:** The density $\tfrac54 y$ does not depend on $x$, so it comes out of the integral: $f_Y(y) = \tfrac54 y\displaystyle\int_{-\sqrt y}^{\sqrt y} dx$.

**Step:** The integral of $1$ is the length of the interval, $\sqrt{y} - (-\sqrt{y}) = 2\sqrt{y}$, so $f_Y(y) = \tfrac54 y\cdot 2\sqrt{y}$.

**Step:** $f_Y(y) = \tfrac52\,y^{3/2}$ for $0 \le y \le 1$. Check: $\displaystyle\int_0^1 \tfrac52 y^{3/2}\,dy = \tfrac52\cdot\tfrac25 = 1$.

---

:: id=marginal-continuous-23 kp=marginal-continuous d=3 section=marginal-continuous-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac38\,x^2$ for $0 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. The marginal cdf of $X$ is $0$ for $x < 0$, $g(x)$ for $0 \le x \le 2$ and $1$ for $x > 2$. Find $g(x)$.

**Answer:** \frac{x^3}{8}

**Solution:**
**Step:** The marginal cdf is built from the marginal pdf, so first find $f_X(x) = \int f(x, y)\,dy$ over $0 \le y \le 1$.

**Step:** The density does not depend on $y$ and $y$ ranges over a length-$1$ interval, so $f_X(x) = \tfrac38 x^2$ for $0 \le x \le 2$.

**Step:** The cdf is the area collected so far: $g(x) = \displaystyle\int_0^x \tfrac38 t^2\,dt = \tfrac18\big[t^3\big]_0^x = \tfrac{x^3}{8}$.

**Step:** Check: $g(2) = \tfrac88 = 1$, so the cdf reaches $1$ at the right end of the support.

---

:: id=marginal-continuous-24 kp=marginal-continuous d=3 section=marginal-continuous-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = x + y$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. The marginal cdf of $X$ is $0$ for $x < 0$, $g(x)$ for $0 \le x \le 1$ and $1$ for $x > 1$. Find $g(x)$.

**Answer:** \frac{x^2+x}{2}

**Solution:**
**Step:** The marginal cdf comes from the marginal pdf, so first integrate out $y$ over $0 \le y \le 1$: $f_X(x) = \displaystyle\int_0^1 (x + y)\,dy = x + \tfrac12$.

**Step:** The cdf collects area from the left end of the support: $g(x) = \displaystyle\int_0^x \Big(t + \tfrac12\Big)\,dt$, with the dummy variable $t$ inside.

**Step:** $g(x) = \Big[\tfrac{t^2}{2} + \tfrac{t}{2}\Big]_0^x = \tfrac{x^2}{2} + \tfrac{x}{2} = \tfrac{x^2 + x}{2}$.

**Step:** Check: $g(1) = \tfrac{1 + 1}{2} = 1$, so the cdf reaches $1$ at the right end.

---

:: id=marginal-continuous-25 kp=marginal-continuous d=4 section=marginal-continuous-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = \dfrac{3y^2}{(x + 1)^2}$ for $x \ge 0$ and $0 \le y \le 1$, and $0$ elsewhere. The marginal cdf of $Y$ is $0$ for $y < 0$, $g(y)$ for $0 \le y \le 1$ and $1$ for $y > 1$. Find $g(y)$.

**Answer:** y^3

**Solution:**
**Step:** First find the marginal pdf of $Y$: fix $y$ and integrate out $x$ over its whole range $x \ge 0$.

**Step:** $f_Y(y) = 3y^2\displaystyle\int_0^\infty (x + 1)^{-2}\,dx = 3y^2\big[-(x + 1)^{-1}\big]_0^\infty = 3y^2\,(0 + 1) = 3y^2$ for $0 \le y \le 1$.

**Step:** The cdf collects area from the left end of the support: $g(y) = \displaystyle\int_0^y 3t^2\,dt = \big[t^3\big]_0^y = y^3$.

**Step:** Check: $g(1) = 1$, so the cdf reaches $1$ at the right end of the support.

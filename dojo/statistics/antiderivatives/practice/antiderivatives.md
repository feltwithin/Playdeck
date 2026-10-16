:: id=antiderivatives-01 kp=antiderivatives d=1 section=antiderivatives-sec1
? Calculate $\displaystyle \int x^6 \, dx$. Include the constant $C$.

**Answer:** \frac{x^7}{7}+C

**Solution:**
**Step:** The power rule for integration says $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ for $n \ne -1$: raise the power by $1$ and divide by the new power. The constant $C$ stands for every constant whose derivative is $0$.
**Step:** The integrand is $x^6$, so $n = 6$ and $n + 1 = 7$.
**Step:** Substituting gives $\int x^6\,dx = \dfrac{x^7}{7} + C$. Check: $\dfrac{d}{dx}\dfrac{x^7}{7} = \dfrac{7x^6}{7} = x^6$.

---

:: id=antiderivatives-02 kp=antiderivatives d=1 section=antiderivatives-sec1
? Calculate $\displaystyle \int x^9 \, dx$. Include the constant $C$.

**Answer:** \frac{x^{10}}{10}+C

**Solution:**
**Step:** Recall $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ when $n \ne -1$. The integrand is a single power of $x$, which is exactly the case this rule covers.
**Step:** Here $n = 9$, so the new exponent, and the divisor, is $n + 1 = 10$.
**Step:** $\int x^9\,dx = \dfrac{x^{10}}{10} + C$. Check: the derivative of $\dfrac{x^{10}}{10}$ is $\dfrac{10x^9}{10} = x^9$.

---

:: id=antiderivatives-03 kp=antiderivatives d=1 section=antiderivatives-sec1
? Calculate $\displaystyle \int t^8 \, dt$. Include the constant $C$.

**Answer:** \frac{t^9}{9}+C

**Solution:**
**Step:** The letter does not matter: the "$dt$" says the variable is $t$, and the power rule reads $\int t^n\,dt = \dfrac{t^{n+1}}{n+1} + C$ for $n \ne -1$.
**Step:** The integrand is $t^8$, so $n = 8$ and $n + 1 = 9$.
**Step:** Then $\int t^8\,dt = \dfrac{t^9}{9} + C$. Check by differentiating with respect to $t$: $\dfrac{9t^8}{9} = t^8$.

---

:: id=antiderivatives-04 kp=antiderivatives d=2 section=antiderivatives-sec1
? Which of these are antiderivatives of $x^3$?

I. $\dfrac{x^4}{4}$

II. $\dfrac{x^4}{4} + 9$

III. $x^4$

1. I only
2. I and II only
3. II only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** $F$ is an antiderivative of $f$ exactly when $F'(x) = f(x)$. So test each statement by differentiating it and comparing with $x^3$.
**Step:** Statement I: $\dfrac{d}{dx}\dfrac{x^4}{4} = \dfrac{4x^3}{4} = x^3$. This is an antiderivative, so I is true.
**Step:** Statement II: the constant $9$ has derivative $0$, so $\dfrac{d}{dx}\left(\dfrac{x^4}{4} + 9\right) = x^3$ too. Any constant may be added, so II is true.
**Step:** Statement III: $\dfrac{d}{dx}x^4 = 4x^3 \ne x^3$. It forgot to divide by the new power $4$, so III is false. Only I and II are true: option 2.

---

:: id=antiderivatives-05 kp=antiderivatives d=2 section=antiderivatives-sec1
? Which expression equals $\displaystyle \int x^7 \, dx$?

1. $\dfrac{x^8}{8}$
2. $7x^6 + C$
3. $\dfrac{x^6}{6} + C$
4. $x^8 + C$
5. $\dfrac{x^8}{8} + C$

**Correct:** 5

**Solution:**
**Step:** The power rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$: raise the power by $1$, divide by the new power, and keep the constant $C$.
**Step:** With $n = 7$ the result is $\dfrac{x^8}{8} + C$, which is option 5.
**Step:** Why the others fail. Option 1 is missing the constant $C$. Option 2 is the derivative of $x^7$, not the integral. Option 3 raises the power the wrong way, by taking away $1$. Option 4 does not divide by the new power $8$: its derivative is $8x^7$.

---

:: id=antiderivatives-06 kp=antiderivatives d=2 section=antiderivatives-sec1
? Which statements about $\displaystyle \int 2x \, dx$ are true?

I. Every antiderivative of $2x$ has the form $x^2 + C$.

II. Both $x^2 + 5$ and $x^2 - 3$ are antiderivatives of $2x$.

III. The $+C$ may be left out, because the derivative of $x^2$ is already $2x$.

1. I only
2. I and II only
3. II only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The derivative of any constant is $0$, so adding a constant to an antiderivative gives another antiderivative. All of them together are written $F(x) + C$.
**Step:** Statement I: $x^2$ is one antiderivative of $2x$, and every other one differs from it by a constant. So the general form is $x^2 + C$, and I is true.
**Step:** Statement II: $\dfrac{d}{dx}(x^2 + 5) = 2x$ and $\dfrac{d}{dx}(x^2 - 3) = 2x$, so both are antiderivatives. II is true.
**Step:** Statement III: the answer to an indefinite integral is the whole family of antiderivatives. Leaving out $+C$ gives only one member of the family, so III is false. The answer is option 2.

---

:: id=antiderivatives-07 kp=antiderivatives d=1 section=antiderivatives-sec2
? Find the antiderivative of $x^{1/4}$. Include the constant $C$.

**Answer:** \frac{4x^{5/4}}{5}+C

**Solution:**
**Step:** The power rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ for $n \ne -1$, and it holds for fractional $n$ as well. The integrand is already a power, with $n = \dfrac14$.
**Step:** Then $n + 1 = \dfrac14 + 1 = \dfrac54$, so the new power is $x^{5/4}$ and we divide by $\dfrac54$.
**Step:** Dividing by $\dfrac54$ is multiplying by $\dfrac45$: $\int x^{1/4}\,dx = \dfrac{4x^{5/4}}{5} + C$. Check: $\dfrac45\cdot\dfrac54 x^{1/4} = x^{1/4}$.

---

:: id=antiderivatives-08 kp=antiderivatives d=2 section=antiderivatives-sec2
? Find the antiderivative of $x^{3/2}$. Include the constant $C$.

**Answer:** \frac{2x^{5/2}}{5}+C

**Solution:**
**Step:** Recall $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ for $n \ne -1$. Here the exponent is $n = \dfrac32$.
**Step:** $n + 1 = \dfrac32 + 1 = \dfrac52$, so the antiderivative has the power $x^{5/2}$, divided by $\dfrac52$.
**Step:** Dividing by $\dfrac52$ is multiplying by $\dfrac25$, so $\int x^{3/2}\,dx = \dfrac{2x^{5/2}}{5} + C$. Check: $\dfrac25\cdot\dfrac52\,x^{3/2} = x^{3/2}$.

---

:: id=antiderivatives-09 kp=antiderivatives d=3 section=antiderivatives-sec2
? Find the antiderivative of $\sqrt[4]{x^3}$. Include the constant $C$.

**Answer:** \frac{4x^{7/4}}{7}+C

**Solution:**
**Step:** The power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ needs the integrand as a power of $x$. The integrand is a root, so rewrite it first: $\sqrt[m]{x^k} = x^{k/m}$.
**Step:** $\sqrt[4]{x^3} = x^{3/4}$, so $n = \dfrac34$.
**Step:** $n + 1 = \dfrac34 + 1 = \dfrac74$. Raise the power to $\dfrac74$ and divide by $\dfrac74$, which means multiplying by $\dfrac47$.
**Step:** The result is $\dfrac{4x^{7/4}}{7} + C$. Check: $\dfrac47\cdot\dfrac74 x^{3/4} = x^{3/4}$, which is the integrand. A common slip is to forget the new power in the denominator; the check catches it.

---

:: id=antiderivatives-10 kp=antiderivatives d=3 section=antiderivatives-sec2
? Find the antiderivative of $\sqrt{x^5}$. Include the constant $C$.

**Answer:** \frac{2x^{7/2}}{7}+C

**Solution:**
**Step:** Roots must become powers before integrating: $\sqrt{x^5} = x^{5/2}$, so in the rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ we have $n = \dfrac52$.
**Step:** The new exponent is $n + 1 = \dfrac52 + 1 = \dfrac72$.
**Step:** Dividing by $\dfrac72$ is multiplying by $\dfrac27$, so $\int x^{5/2}\,dx = \dfrac{2x^{7/2}}{7} + C$.
**Step:** Check by differentiating: $\dfrac27\cdot\dfrac72\,x^{5/2} = x^{5/2}$. The exponent comes back down to the original $\dfrac52$, as it should.

---

:: id=antiderivatives-11 kp=antiderivatives d=3 section=antiderivatives-sec2
? Find the antiderivative of $\sqrt[3]{x^4}$. Include the constant $C$.

**Answer:** \frac{3x^{7/3}}{7}+C

**Solution:**
**Step:** The integrand is a root, so write it as a power, $\sqrt[3]{x^4} = x^{4/3}$, and then use $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ with $n = \dfrac43$.
**Step:** $n + 1 = \dfrac43 + \dfrac33 = \dfrac73$. So the antiderivative contains $x^{7/3}$, divided by $\dfrac73$.
**Step:** Dividing by $\dfrac73$ means multiplying by $\dfrac37$: $\int x^{4/3}\,dx = \dfrac{3x^{7/3}}{7} + C$.
**Step:** Check: $\dfrac37\cdot\dfrac73\,x^{4/3} = x^{4/3}$, and $x^{4/3} = \sqrt[3]{x^4}$, the original integrand.

---

:: id=antiderivatives-12 kp=antiderivatives d=4 section=antiderivatives-sec2
? Find the antiderivative of $x^3\sqrt{x}$. Include the constant $C$.

**Answer:** \frac{2x^{9/2}}{9}+C

**Solution:**
**Step:** The power rule applies to one power of $x$, and this integrand is a product of two. Combine them with the law $x^a\cdot x^b = x^{a+b}$, after writing $\sqrt{x} = x^{1/2}$.
**Step:** $x^3\sqrt{x} = x^3\cdot x^{1/2} = x^{7/2}$, so $n = \dfrac72$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** The new exponent is $n + 1 = \dfrac72 + 1 = \dfrac92$.
**Step:** Dividing by $\dfrac92$ means multiplying by $\dfrac29$, so $\int x^{7/2}\,dx = \dfrac{2x^{9/2}}{9} + C$.
**Step:** Check: $\dfrac29\cdot\dfrac92\,x^{7/2} = x^{7/2} = x^3\sqrt{x}$. The most common slip here is to integrate $x^3$ and $\sqrt{x}$ separately and multiply, which is not allowed.

---

:: id=antiderivatives-13 kp=antiderivatives d=4 section=antiderivatives-sec2
? Find the antiderivative of $x^2\sqrt[3]{x}$. Include the constant $C$.

**Answer:** \frac{3x^{10/3}}{10}+C

**Solution:**
**Step:** The integrand is a product of powers of $x$, so merge them with $x^a\cdot x^b = x^{a+b}$ before using $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$. First write the root as a power: $\sqrt[3]{x} = x^{1/3}$.
**Step:** $x^2\cdot x^{1/3} = x^{2 + 1/3} = x^{7/3}$, so $n = \dfrac73$.
**Step:** $n + 1 = \dfrac73 + \dfrac33 = \dfrac{10}{3}$.
**Step:** Dividing by $\dfrac{10}{3}$ means multiplying by $\dfrac{3}{10}$, so $\int x^{7/3}\,dx = \dfrac{3x^{10/3}}{10} + C$.
**Step:** Check: $\dfrac{3}{10}\cdot\dfrac{10}{3}\,x^{7/3} = x^{7/3}$. The exponent $\dfrac{10}{3}$ falls back to $\dfrac73$ after differentiating.

---

:: id=antiderivatives-14 kp=antiderivatives d=5 section=antiderivatives-sec2
? Find the antiderivative of $\sqrt{x\sqrt[3]{x}}$. Include the constant $C$.

**Answer:** \frac{3x^{5/3}}{5}+C

**Solution:**
**Step:** Work from the inside out and turn every root into a power. The inner root is $\sqrt[3]{x} = x^{1/3}$, and the outer one is a square root, which is the power $\tfrac12$.
**Step:** Inside the square root, $x\cdot x^{1/3} = x^{4/3}$, using $x^a\cdot x^b = x^{a+b}$.
**Step:** The outer root gives $\left(x^{4/3}\right)^{1/2} = x^{(4/3)\cdot(1/2)} = x^{2/3}$, so $n = \dfrac23$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = \dfrac23 + \dfrac33 = \dfrac53$. Dividing by $\dfrac53$ means multiplying by $\dfrac35$.
**Step:** $\int x^{2/3}\,dx = \dfrac{3x^{5/3}}{5} + C$. Check: $\dfrac35\cdot\dfrac53\,x^{2/3} = x^{2/3}$, which equals the simplified integrand.

---

:: id=antiderivatives-15 kp=antiderivatives d=1 section=antiderivatives-sec3
? Given $f(x) = x^{-1/3}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** \frac{3x^{2/3}}{2}+C

**Solution:**
**Step:** $F'(x) = f(x)$ says $F$ is an antiderivative of $f$, so $F(x) = \int f(x)\,dx$. The integrand is already a power, $n = -\dfrac13$, and $n \ne -1$, so $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ applies.
**Step:** $n + 1 = -\dfrac13 + 1 = \dfrac23$. The new power is $x^{2/3}$, divided by $\dfrac23$.
**Step:** Dividing by $\dfrac23$ means multiplying by $\dfrac32$, so $F(x) = \dfrac{3x^{2/3}}{2} + C$. Check: $\dfrac32\cdot\dfrac23\,x^{-1/3} = x^{-1/3}$.

---

:: id=antiderivatives-16 kp=antiderivatives d=2 section=antiderivatives-sec3
? Given $f(x) = \dfrac{1}{x^2}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** -\frac{1}{x}+C

**Solution:**
**Step:** Since $F'(x) = f(x)$, $F(x) = \int f(x)\,dx$. A reciprocal is a negative power: $\dfrac{1}{x^2} = x^{-2}$, so $n = -2$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -1$. The new power is $x^{-1}$, and we divide by $-1$, which just flips the sign.
**Step:** $F(x) = \dfrac{x^{-1}}{-1} + C = -\dfrac1x + C$. Check: $\dfrac{d}{dx}\left(-x^{-1}\right) = x^{-2}$.

---

:: id=antiderivatives-17 kp=antiderivatives d=2 section=antiderivatives-sec3
? Given $f(x) = \dfrac{1}{x^4}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** -\frac{1}{3x^3}+C

**Solution:**
**Step:** $F(x) = \int f(x)\,dx$ because $F'(x) = f(x)$. Rewrite the reciprocal as a negative power, $\dfrac{1}{x^4} = x^{-4}$, so $n = -4$ in the rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -3$, so the power becomes $x^{-3}$ and the divisor is $-3$.
**Step:** $F(x) = \dfrac{x^{-3}}{-3} + C = -\dfrac{1}{3x^3} + C$. Check: $-\dfrac13\cdot(-3)x^{-4} = x^{-4}$.

---

:: id=antiderivatives-18 kp=antiderivatives d=2 section=antiderivatives-sec3
? Given $f(x) = \dfrac{1}{x^{3/4}}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** 4x^{1/4}+C

**Solution:**
**Step:** $F$ is an antiderivative of $f$, so $F(x) = \int f(x)\,dx$. Write the reciprocal as a negative power: $\dfrac{1}{x^{3/4}} = x^{-3/4}$, so $n = -\dfrac34$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -\dfrac34 + 1 = \dfrac14$. The new power is $x^{1/4}$, divided by $\dfrac14$.
**Step:** Dividing by $\dfrac14$ means multiplying by $4$, so $F(x) = 4x^{1/4} + C$. Check: $4\cdot\dfrac14\,x^{-3/4} = x^{-3/4}$.

---

:: id=antiderivatives-19 kp=antiderivatives d=3 section=antiderivatives-sec3
? Given $f(x) = \dfrac{1}{x^{2/5}}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** \frac{5x^{3/5}}{3}+C

**Solution:**
**Step:** Because $F'(x) = f(x)$, we have $F(x) = \int f(x)\,dx$. The denominator makes the exponent negative: $\dfrac{1}{x^{2/5}} = x^{-2/5}$, so $n = -\dfrac25$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -\dfrac25 + \dfrac55 = \dfrac35$. The antiderivative contains $x^{3/5}$, divided by $\dfrac35$.
**Step:** Dividing by $\dfrac35$ is multiplying by $\dfrac53$, so $F(x) = \dfrac{5x^{3/5}}{3} + C$.
**Step:** Check: $\dfrac53\cdot\dfrac35\,x^{-2/5} = x^{-2/5} = \dfrac{1}{x^{2/5}}$, which is $f(x)$. Note the exponent went up, from $-\tfrac25$ to $\tfrac35$: with negative powers the exponent still rises by $1$.

---

:: id=antiderivatives-20 kp=antiderivatives d=3 section=antiderivatives-sec3
? Find the antiderivative of $\dfrac{1}{\sqrt{x}}$. Include the constant $C$.

**Answer:** 2\sqrt{x}+C

**Solution:**
**Step:** The integrand is a reciprocal and a root together. Rewrite both as one power: $\dfrac{1}{\sqrt{x}} = \dfrac{1}{x^{1/2}} = x^{-1/2}$, so $n = -\dfrac12$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -\dfrac12 + 1 = \dfrac12$, so the new power is $x^{1/2}$, divided by $\dfrac12$.
**Step:** Dividing by $\dfrac12$ is multiplying by $2$, so $\int x^{-1/2}\,dx = 2x^{1/2} + C = 2\sqrt{x} + C$.
**Step:** Check: $\dfrac{d}{dx}\left(2x^{1/2}\right) = 2\cdot\dfrac12\,x^{-1/2} = x^{-1/2}$. The integrand is back.

---

:: id=antiderivatives-21 kp=antiderivatives d=3 section=antiderivatives-sec3
? Which of these integrals **cannot** be found with the power rule for integration?

1. $\displaystyle \int x^{-2}\,dx$
2. $\displaystyle \int \dfrac{1}{\sqrt{x}}\,dx$
3. $\displaystyle \int \dfrac{1}{x}\,dx$
4. $\displaystyle \int \dfrac{1}{x^3}\,dx$
5. $\displaystyle \int x^{0}\,dx$

**Correct:** 3

**Solution:**
**Step:** The power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ works for every exponent except $n = -1$, because then $n + 1 = 0$ and the formula would divide by zero.
**Step:** So rewrite each integrand as $x^n$ and read off $n$. Option 1 is $x^{-2}$, with $n = -2$. Option 2 is $x^{-1/2}$, with $n = -\tfrac12$. Option 4 is $x^{-3}$, with $n = -3$. Option 5 is $x^0$, with $n = 0$. None of them is $-1$.
**Step:** Option 3 is $\dfrac1x = x^{-1}$, so $n = -1$ and the rule fails. It needs a different method, so the answer is option 3.
**Step:** Be careful not to be fooled by "negative" or "fraction" exponents: those are fine. Only the single value $n = -1$ is excluded.

---

:: id=antiderivatives-22 kp=antiderivatives d=4 section=antiderivatives-sec3
? Given $f(x) = \dfrac{1}{x^{7/4}}$ and $F'(x) = f(x)$, find $F(x)$. Include the constant $C$.

**Answer:** -\frac{4}{3x^{3/4}}+C

**Solution:**
**Step:** From $F'(x) = f(x)$ we get $F(x) = \int f(x)\,dx$. Write the reciprocal as a negative power: $\dfrac{1}{x^{7/4}} = x^{-7/4}$, so $n = -\dfrac74$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -\dfrac74 + \dfrac44 = -\dfrac34$. The new exponent is still negative, so the answer will have a minus sign and stay in the denominator.
**Step:** Dividing by $-\dfrac34$ is multiplying by $-\dfrac43$, so $F(x) = -\dfrac43\,x^{-3/4} + C$.
**Step:** Write the negative exponent as a fraction: $F(x) = -\dfrac{4}{3x^{3/4}} + C$.
**Step:** Check: $-\dfrac43\cdot\left(-\dfrac34\right)x^{-7/4} = x^{-7/4}$, which is $f(x)$.

---

:: id=antiderivatives-23 kp=antiderivatives d=4 section=antiderivatives-sec3
? Find the antiderivative of $\dfrac{1}{\sqrt[3]{x^4}}$. Include the constant $C$.

**Answer:** -\frac{3}{x^{1/3}}+C

**Solution:**
**Step:** Write the integrand as one power of $x$: the root gives $\sqrt[3]{x^4} = x^{4/3}$, and the reciprocal makes the exponent negative, so $\dfrac{1}{\sqrt[3]{x^4}} = x^{-4/3}$. Then $n = -\dfrac43$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.
**Step:** $n + 1 = -\dfrac43 + \dfrac33 = -\dfrac13$. The new power is $x^{-1/3}$, and the divisor is $-\dfrac13$.
**Step:** Dividing by $-\dfrac13$ is multiplying by $-3$, so the antiderivative is $-3x^{-1/3} + C$.
**Step:** Move the negative exponent down: $-3x^{-1/3} = -\dfrac{3}{x^{1/3}}$.
**Step:** Check: $-3\cdot\left(-\dfrac13\right)x^{-4/3} = x^{-4/3}$, matching the integrand.

---

:: id=antiderivatives-24 kp=antiderivatives d=5 section=antiderivatives-sec3
? Find the antiderivative of $\dfrac{1}{x^2\sqrt{x}}$. Include the constant $C$.

**Answer:** -\frac{2}{3x^{3/2}}+C

**Solution:**
**Step:** The power rule needs a single power of $x$. Combine the denominator with $x^a\cdot x^b = x^{a+b}$ after writing $\sqrt{x} = x^{1/2}$: $x^2\sqrt{x} = x^{2 + 1/2} = x^{5/2}$.
**Step:** So the integrand is $\dfrac{1}{x^{5/2}} = x^{-5/2}$, and $n = -\dfrac52$ in $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$. This is not $-1$, so the rule applies.
**Step:** $n + 1 = -\dfrac52 + \dfrac22 = -\dfrac32$. The new power is $x^{-3/2}$, divided by $-\dfrac32$.
**Step:** Dividing by $-\dfrac32$ means multiplying by $-\dfrac23$, so the antiderivative is $-\dfrac23\,x^{-3/2} + C = -\dfrac{2}{3x^{3/2}} + C$.
**Step:** Check: $-\dfrac23\cdot\left(-\dfrac32\right)x^{-5/2} = x^{-5/2}$, which equals the integrand $\dfrac{1}{x^2\sqrt{x}}$.

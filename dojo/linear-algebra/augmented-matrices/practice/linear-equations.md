:: id=linear-equations-01 kp=linear-equations d=1 section=linear-equations-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #1(a) (also "Linear Algebra" #1(a)).** Is $x_1 + 5x_2 - \sqrt{x_3} = 1$ a linear equation in $x_1, x_2, x_3$?

1. Yes, because every coefficient is a number
2. Yes, because the right-hand side is $1$
3. No, because $x_3$ is under a square root, so it is not to the first power
4. No, because the coefficient of $x_1$ is not written
5. No, because $x_2$ has the coefficient $5$

**Correct:** 3

**Solution:**
**Step:** A linear equation has the form $a_1x_1 + \dots + a_nx_n = b$: each variable to the first power, multiplied only by a number, and never inside a root, function or denominator.
**Step:** Go through the terms. $x_1$ and $5x_2$ are fine. The term $\sqrt{x_3} = x_3^{1/2}$ puts the variable $x_3$ under a root, which breaks the first-power rule.
**Step:** So the equation is **not linear**. The other options pick on things that are allowed: an unwritten coefficient means $1$, and any coefficient such as $5$ is fine.

---

:: id=linear-equations-02 kp=linear-equations d=1 section=linear-equations-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #1(b) (also "Linear Algebra" #1(b)).** Is $x_1^{-2} + x_2 + 8x_3 = 5$ a linear equation in $x_1, x_2, x_3$?

1. Yes, because $8x_3$ is a number times a variable
2. No, because $x_1$ appears with the exponent $-2$, not $1$
3. No, because the equation has a negative exponent on the right-hand side
4. Yes, because a negative exponent is the same as a fraction
5. No, because the coefficient of $x_2$ is $1$

**Correct:** 2

**Solution:**
**Step:** Recall the first rule: every variable appears to the first power only. A linear equation has no $x^2$, no $\sqrt{x}$ and no negative powers.
**Step:** The term $x_1^{-2} = \dfrac{1}{x_1^2}$ has $x_1$ in a denominator, raised to the second power. That breaks the rule, and a single bad term is enough.
**Step:** So the equation is **not linear**. The terms $x_2$ and $8x_3$ are fine, but they cannot repair the first one.

---

:: id=linear-equations-03 kp=linear-equations d=2 section=linear-equations-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #1(c) (also "Linear Algebra" #1(c)).** Is $\pi x_1 - \sqrt2\,x_2 + \tfrac13 x_3 = 7^{1/3}$ a linear equation in $x_1, x_2, x_3$?

1. No, because $\pi$ and $\sqrt2$ are irrational
2. No, because the right-hand side has an exponent
3. No, because the coefficient $\tfrac13$ is a fraction
4. Yes, because the coefficients and the right-hand side are fixed numbers, and each variable is to the first power
5. Yes, but only if $\pi$ is replaced by $3.14$

**Correct:** 4

**Solution:**
**Step:** In $a_1x_1 + a_2x_2 + a_3x_3 = b$ the numbers $a_i$ and $b$ can be any real numbers. Only the **variables** are restricted.
**Step:** Here the coefficients are $\pi$, $-\sqrt2$ and $\tfrac13$, and $b = 7^{1/3}$. Every one of them is a fixed number, even if it is irrational or comes from a root. The variables $x_1, x_2, x_3$ each appear once, to the first power.
**Step:** So the equation is **linear**. The root and the exponent are on numbers, not on variables, so they are harmless.

---

:: id=linear-equations-04 kp=linear-equations d=2 section=linear-equations-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #1(d) (also "Linear Algebra" #1(d)).** Is $x_1 - 3x_2 + \dfrac{\sqrt4 - \sqrt[3]{2}}{\sqrt5}\,x_3 = 2$ a linear equation in $x_1, x_2, x_3$?

1. No, because the coefficient of $x_3$ is a complicated fraction
2. Yes, because the coefficient of $x_3$ simplifies to a number and no variable is in a root or denominator
3. No, because roots appear in the equation
4. No, because the coefficient of $x_3$ is not an integer
5. Yes, but only if the roots are evaluated to decimals first

**Correct:** 2

**Solution:**
**Step:** Look only at the variables. $x_1$, $-3x_2$ and the last term each have a variable to the first power.
**Step:** The last coefficient $\dfrac{\sqrt4 - \sqrt[3]{2}}{\sqrt5}$ looks heavy, but it contains no variable, so it is just one real number (about $0.32$). It makes no difference to linearity how complicated a coefficient is.
**Step:** So the equation is **linear**. There is no need to evaluate the roots as decimals either.

---

:: id=linear-equations-05 kp=linear-equations d=1 section=linear-equations-sec1
? Is $x_1x_2 + x_3 = 4$ a linear equation in $x_1, x_2, x_3$?

1. Yes, because every term is a product
2. Yes, because the right-hand side is a number
3. No, because $x_3$ has no coefficient
4. No, because the equation has three variables
5. No, because the variables $x_1$ and $x_2$ are multiplied together

**Correct:** 5

**Solution:**
**Step:** A linear equation never multiplies two variables together: each term is a number times **one** variable.
**Step:** The term $x_1x_2$ multiplies $x_1$ by $x_2$, so the equation is **not linear**, even though each variable is only to the first power.
**Step:** Having three variables and an unwritten coefficient (which is $1$) are both allowed, so those options are not the reason.

---

:: id=linear-equations-06 kp=linear-equations d=2 section=linear-equations-sec2
? Is $\dfrac{x_1}{2} + \dfrac{x_2}{3} = 1$ a linear equation in $x_1, x_2$?

1. Yes, because $\dfrac{x_1}{2} = \tfrac12x_1$ and $\dfrac{x_2}{3} = \tfrac13x_2$ are numbers times variables
2. No, because the variables are inside fractions
3. No, because the right-hand side is $1$
4. Yes, but only after multiplying by $6$
5. No, because the coefficients $2$ and $3$ are different

**Correct:** 1

**Solution:**
**Step:** The rule about denominators is about variables in the **denominator**. A variable divided by a number is the same as the variable times a fraction.
**Step:** Here $\dfrac{x_1}{2} = \tfrac12x_1$ and $\dfrac{x_2}{3} = \tfrac13x_2$. Both are a number times one variable to the first power, so the equation is linear, with coefficients $\tfrac12$ and $\tfrac13$.
**Step:** Multiplying by $6$ would give $3x_1 + 2x_2 = 6$, a nicer-looking equation, but it was linear all along.

---

:: id=linear-equations-07 kp=linear-equations d=3 section=linear-equations-sec2
? Is $2(x_1 - x_2) + 3 = x_3 + 7$ a linear equation in $x_1, x_2, x_3$?

1. No, because there are brackets
2. No, because $x_3$ is on the right-hand side
3. Yes, because after expanding and collecting terms it becomes $2x_1 - 2x_2 - x_3 = 4$
4. No, because there is a constant on both sides
5. Yes, but only after dividing by $2$

**Correct:** 3

**Solution:**
**Step:** The rules are tested on the **tidied-up** equation, so expand the bracket first: $2x_1 - 2x_2 + 3 = x_3 + 7$.
**Step:** Move the variable $x_3$ to the left and the constant $3$ to the right: $2x_1 - 2x_2 - x_3 = 7 - 3 = 4$.
**Step:** This has the form $a_1x_1 + a_2x_2 + a_3x_3 = b$ with $a = (2, -2, -1)$ and $b = 4$, so the equation is **linear**.
**Step:** Brackets and variables on both sides do not matter; only the tidy form does. Option 1 and option 2 judge the equation before tidying it, which is the trap.

---

:: id=linear-equations-08 kp=linear-equations d=4 section=linear-equations-sec2
? Is $x_1 + \sin\!\left(\dfrac{\pi}{6}\right)x_2 = 3$ a linear equation in $x_1, x_2$?

1. No, because it contains the sine function
2. Yes, because $\sin\dfrac{\pi}{6} = \dfrac12$ is just a number, so the coefficient of $x_2$ is $\tfrac12$
3. No, because $\pi$ is irrational
4. Yes, but only if $x_2$ is an angle
5. No, because a coefficient cannot be a function value

**Correct:** 2

**Solution:**
**Step:** Functions are forbidden only when a **variable** is inside them, as in $\sin x_2$. Here the sine is applied to the fixed number $\pi/6$.
**Step:** Evaluate it: $\sin\dfrac{\pi}{6} = \dfrac12$. The equation reads $x_1 + \tfrac12x_2 = 3$, which has each variable to the first power with a numerical coefficient.
**Step:** So the equation is **linear**, with coefficients $1$ and $\tfrac12$ and constant $3$.
**Step:** The trap is to react to the word "sine" before asking what the sine is applied to. Check: if the equation had $\sin x_2$ instead, the variable would be inside a function and the answer would flip.

---

:: id=linear-equations-09 kp=linear-equations d=5 section=linear-equations-sec2
? Is $x_1^2 - (x_1 + 1)(x_1 - 1) + x_2 = 3$ a linear equation in $x_1, x_2$?

1. No, because it contains $x_1^2$
2. No, because two brackets are multiplied
3. No, because $x_1$ appears in three places
4. Yes, because after expanding, the $x_1^2$ terms cancel and it becomes $x_2 + 1 = 3$
5. Yes, because $x_1 + 1$ and $x_1 - 1$ are both linear

**Correct:** 4

**Solution:**
**Step:** Always tidy up before testing. Expand the product of the brackets using the difference of squares: $(x_1 + 1)(x_1 - 1) = x_1^2 - 1$.
**Step:** Substitute it in: $x_1^2 - (x_1^2 - 1) + x_2 = 3$. The brackets are preceded by a minus sign, so $-(x_1^2 - 1) = -x_1^2 + 1$. The two $x_1^2$ terms cancel, leaving $1 + x_2 = 3$, which is $0x_1 + x_2 = 2$.
**Step:** This is of the form $a_1x_1 + a_2x_2 = b$ with $a = (0, 1)$ and $b = 2$, so the equation is **linear**.
**Step:** Option 5 reaches the right verdict for the wrong reason, since a product of two linear expressions is normally not linear (here only the cancellation saves it).
**Step:** Option 1 is the trap: seeing $x_1^2$ and stopping. Always finish expanding before you look for squares.

---

:: id=linear-equations-10 kp=linear-equations d=3 section=linear-equations-sec1
? Which of the following equations are linear in $x, y$?

I. $3x - 2y = 7$

II. $xy = 5$

III. $\dfrac{x}{4} + 6y = -1$

IV. $x + y^2 = 3$

1. I only
2. I and III
3. I, III and IV
4. II and IV
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Test each equation against the three rules: first power only, no product of variables, no variable in a root, function or denominator.
**Step:** I: $3x - 2y = 7$ is a number times $x$ plus a number times $y$, so it is linear. II: $xy$ multiplies the two variables, so it is not linear.
**Step:** III: $\dfrac x4 = \tfrac14x$ is a number times a variable, so it is linear. IV: $y^2$ is a square, so it is not linear.
**Step:** The linear equations are I and III, which is option 2.

---

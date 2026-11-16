---
topic: limits-by-conjugates
title: Limits by multiplying by the conjugate
order: 350
kps:
  - key: limits-by-conjugates
    title: "Evaluating 0/0 limits with square roots by multiplying by the conjugate"
    prerequisites: [limits-by-factoring/limits-by-factoring]
---

# Lesson: full
:: id=conjugates-lesson minutes=12 title="Limits by multiplying by the conjugate"

## Rationalising
:: role=tutorial kp=limits-by-conjugates

When a $\frac00$ quotient contains a **square root in a difference**, such as $\sqrt{x + 9} - 3$, factoring does not work directly. Multiply the top and the bottom by the **conjugate**, the same expression with the opposite sign:

$$\left(\sqrt{A} - B\right)\left(\sqrt{A} + B\right) = A - B^2.$$

The root disappears from that part, the factor causing $\frac00$ appears, and it cancels. Leave the other part **factored**: you want to cancel, not expand.

---

## Example: a root in the numerator
:: role=example kp=limits-by-conjugates id=conjugates-sec1

Find $\lim_{h \to 0} \dfrac{\sqrt{9 + h} - 3}{h}$.

**Step 1: substitute.** $\frac{3 - 3}{0} = \frac00$, and the top is a root minus a number: use the conjugate $\sqrt{9 + h} + 3$.

**Step 2: multiply.** The top becomes $(\sqrt{9 + h})^2 - 3^2 = 9 + h - 9 = h$. The bottom becomes $h(\sqrt{9 + h} + 3)$, left factored.

**Step 3: cancel.** For $h \ne 0$ the quotient is $\dfrac{1}{\sqrt{9 + h} + 3}$.

**Step 4: substitute.** $\dfrac{1}{3 + 3} = \dfrac16$.

---

:: role=check kp=limits-by-conjugates id=conjugates-check-1a
? Find $\lim_{x \to 4} \dfrac{\sqrt{x} - 2}{x - 4}$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Multiply by $\sqrt x + 2$: the top becomes $x - 4$, which cancels with the bottom, leaving $\frac{1}{\sqrt x + 2} \to \frac14$.

---

:: role=check kp=limits-by-conjugates id=conjugates-check-1b
? **From Stewart §1.6 #22.** Find $\lim_{u \to 2} \dfrac{\sqrt{4u + 1} - 3}{u - 2}$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Multiplying by $\sqrt{4u + 1} + 3$ turns the top into $4u + 1 - 9 = 4(u - 2)$. Cancel $u - 2$: $\frac{4}{\sqrt{4u + 1} + 3} \to \frac46 = \frac23$.

---

## Roots in the denominator, or on both sides
:: role=tutorial kp=limits-by-conjugates

If the root difference is in the **denominator**, multiply top and bottom by the denominator's conjugate in the same way. If there are two roots, as in $\sqrt{1 + t} - \sqrt{1 - t}$, the conjugate is $\sqrt{1 + t} + \sqrt{1 - t}$, and the product is $(1 + t) - (1 - t)$.

After cancelling, always substitute into the simplified form. If a factor does not cancel, check your conjugate's sign.

---

## Example: a root in the denominator
:: role=example kp=limits-by-conjugates id=conjugates-sec2

Find $\lim_{x \to 0} \dfrac{x}{\sqrt{1 + 3x} - 1}$.

**Step 1: substitute.** $\frac{0}{1 - 1} = \frac00$, with the root difference at the bottom.

**Step 2: multiply by the bottom's conjugate.** $\sqrt{1 + 3x} + 1$. The bottom becomes $(1 + 3x) - 1 = 3x$; the top becomes $x(\sqrt{1 + 3x} + 1)$.

**Step 3: cancel.** For $x \ne 0$: $\dfrac{x(\sqrt{1 + 3x} + 1)}{3x} = \dfrac{\sqrt{1 + 3x} + 1}{3}$.

**Step 4: substitute.** $\dfrac{1 + 1}{3} = \dfrac23$.

---

:: role=check kp=limits-by-conjugates id=conjugates-check-2a
? **From Stewart §1.6 #25.** Find $\lim_{t \to 0} \dfrac{\sqrt{1 + t} - \sqrt{1 - t}}{t}$.

**Answer:** 1

**Solution:**
**Step:** Multiply by $\sqrt{1 + t} + \sqrt{1 - t}$: the top becomes $(1 + t) - (1 - t) = 2t$. Cancel $t$: $\frac{2}{\sqrt{1 + t} + \sqrt{1 - t}} \to \frac22 = 1$.

---

:: role=check kp=limits-by-conjugates id=conjugates-check-2b
? Find $\lim_{x \to 9} \dfrac{x - 9}{\sqrt{x} - 3}$.

**Answer:** 6

**Solution:**
**Step:** Multiply by $\sqrt x + 3$: the bottom becomes $x - 9$, which cancels with the top, leaving $\sqrt x + 3 \to 6$.

---

# Lesson: recap
:: id=conjugates-recap minutes=2

## Method
:: role=tutorial kp=limits-by-conjugates

$\frac00$ with a root difference: multiply top and bottom by the conjugate, $(\sqrt A - B)(\sqrt A + B) = A - B^2$. Keep the other part factored, cancel, substitute.

Example: $\lim_{s \to 16} \frac{4 - \sqrt s}{s - 16} = \lim \frac{16 - s}{(s - 16)(4 + \sqrt s)} = -\frac18$.

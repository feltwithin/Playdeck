## Welcome

Parts 1 and 2 stored whole numbers, positive and negative. This lesson finishes Lecture 2 (pages 39–53). It covers numbers with a fractional part (**fixed point** and **floating point**), and **codes**: ways to store decimal digits and characters, and to catch transmission errors.

This is Part 3 of a three-part series on number systems. It assumes Parts 1 and 2.

You will learn to:

- read a **fixed-point** 2s-complement number,
- **normalise** a binary number as $0.1\ldots \times 2^{e}$,
- pack a number into the lecture's **floating-point format** (sign, mantissa, exponent),
- write a decimal number in **BCD**, and read BCD back,
- look up characters in **ASCII**,
- add a **parity bit**, and tell which errors parity can and cannot detect.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| fixed point / floating point | dấu chấm tĩnh / dấu chấm động |
| mantissa, exponent | phần định trị, số mũ |
| normalised | chuẩn hóa |
| BCD (binary-coded decimal) | mã BCD (thập phân mã hóa nhị phân) |
| character code | mã ký tự |
| parity bit, even / odd parity | bit chẵn lẻ, chẵn / lẻ |
| error detection | phát hiện lỗi |

---

## The Big Picture

1. **Fixed point:** the binary point sits at a fixed place; the bits are read as usual (2s complement for signed numbers).
2. **Floating point:** a number is $\pm$ mantissa $\times 2^{\text{exponent}}$. The mantissa is **normalised** to $0.1\ldots$, so its first bit after the point is $1$. The lecture's format stores **sign | mantissa | exponent**.
3. **BCD:** each **decimal digit** gets its own 4 bits. It is not the same as converting the whole number to binary.
4. **ASCII:** each character is a 7-bit code.
5. **Parity:** one extra bit makes the number of 1s even (even parity) or odd (odd parity). It detects any single-bit error.

---

## Fixed-Point Numbers

In a **fixed-point** number, the binary point is at an agreed place, for example 6 bits before it and 2 after (Lec 2 pp.39–40). A signed fixed-point number uses 2s complement over all its bits.

**Example 1.** $(011010.11)_{2s}$: the sign bit is $0$, so read it directly: $16 + 8 + 2 + 0.5 + 0.25 = 26.75$.

**Example 2.** $(111110.11)_{2s}$: the sign bit is $1$, so it is negative. Take the 2s complement (invert, then add 1 to the last bit): $000001.00 + 0.01 = 000001.01 = 1.25$. So the value is $-1.25$.

---

## Check: Fixed Point

? What is the 2s-complement fixed-point number $(111011.10)_{2s}$ in decimal?

**Answer:** -4.5

**Explain:** The sign bit says negative, so take the 2s complement to find the magnitude.

1. Sign bit: $1$, so the number is negative.
2. Invert every bit: $111011.10 \to 000100.01$.
3. Add 1 to the last bit (worth $0.01$): $000100.01 + 0.01 = 000100.10$.
4. Read the magnitude: $4 + 0.5 = 4.5$.

So $(111011.10)_{2s} = -4.5$.

---

## Normalised Floating Point

Large and tiny numbers are written as a **mantissa** times a power of 2:

$$\text{value} = \pm\, \text{mantissa} \times 2^{\text{exponent}}.$$

The same number has many such forms: $0.01101 \times 2^4 = 0.1101 \times 2^3 = 110.1 \times 2^0$. To make the form unique, the mantissa is **normalised** (Lec 2 p.42): it starts with $0.1$, so the first bit after the point is $1$.

**To normalise:** move the point to just before the first $1$. Each place you move the point **left** adds $1$ to the exponent; each place **right** subtracts $1$.

**Example (p.42).** $0.01101 \times 2^4$: the point moves 1 place right to get $0.1101$, so the exponent drops by 1: $0.1101 \times 2^3$.

---

## Check: Normalising

? From Lec 2 p.42: normalise $101011.0110 \times 2^{-4}$ as $0.1\ldots \times 2^{e}$. What is $e$?

**Answer:** 2

**Explain:** Move the point to just before the first 1, and count the places.

1. The first $1$ is the leftmost bit of $101011$, which is 6 places left of the point.
2. Move the point 6 places left: $0.1010110110$.
3. Each place left adds 1 to the exponent: $-4 + 6 = 2$.

So the number is $0.1010110110 \times 2^{2}$, and $e = 2$.

---

## The Lecture's Floating-Point Format

Lec 2 pp.43–44 store a number in **10 bits**:

| sign | mantissa | exponent |
|---|---|---|
| 1 bit | 5 bits | 4 bits |

- **sign:** $0$ for positive, $1$ for negative;
- **mantissa:** the 5 bits after the point of the normalised mantissa (pad with 0s on the right);
- **exponent:** a 4-bit signed number. The slides use 1s or 2s complement for negative exponents.

**Example (p.43).** $-6.5$:

1. $6.5 = (110.1)_2$.
2. Normalise: $110.1 = 0.1101 \times 2^3$.
3. sign $1$; mantissa $11010$ (pad to 5 bits); exponent $3 = 0011$.

So $-6.5$ is stored as $1 \mid 11010 \mid 0011$.

---

## Worked Example: A Negative Exponent

? From Lec 2 p.44: store $0.1875$ in the 10-bit format, with the exponent in 2s complement.

**Step:** Convert to binary. $0.1875 = \frac{3}{16} = \frac18 + \frac{1}{16}$, so $0.1875 = (0.0011)_2$.

**Step:** Normalise. The first 1 is 2 places to the right of the point. Moving the point 2 places right gives $0.11$, and the exponent becomes $-2$: $0.1875 = 0.11 \times 2^{-2}$.

**Step:** The sign is $0$ (positive). The mantissa is $11$, padded to 5 bits: $11000$.

**Step:** The exponent is $-2$ in 4-bit 2s complement. $+2 = 0010$; invert to $1101$ and add 1 to get $1110$.

**Answer:** $0 \mid 11000 \mid 1110$. (With a 1s-complement exponent it would be $0 \mid 11000 \mid 1101$.)

---

## Check: Pack a Number

? Store $+5.25$ in the 10-bit format (1 sign bit, 5-bit mantissa, 4-bit exponent).

**Input:** sign $=$
**Answer:** 0
**Input:** mantissa $=$
**Answer:** 10101
**Input:** exponent $=$
**Answer:** 0011

**Explain:** Convert to binary, normalise, then fill the three fields.

1. Binary: $5 = 101$ and $0.25 = .01$, so $5.25 = (101.01)_2$.
2. Normalise: move the point 3 places left: $0.10101 \times 2^3$.
3. Sign: positive, so $0$.
4. Mantissa: the bits after the point, $10101$. That is exactly 5 bits.
5. Exponent: $3$ in 4 bits is $0011$.

So $+5.25$ is stored as $0 \mid 10101 \mid 0011$.

---

## Check: Unpack a Number

? A number is stored as $1 \mid 10000 \mid 0010$ (sign, 5-bit mantissa, 4-bit exponent). What is it in decimal?

**Answer:** -2

**Explain:** Read the three fields, then compute $\pm$ mantissa $\times 2^{\text{exponent}}$.

1. Sign: $1$, so negative.
2. Mantissa: $0.10000 = \frac12 = 0.5$.
3. Exponent: $0010 = 2$.
4. Value: $-0.5 \times 2^2 = -0.5 \times 4 = -2$.

So the stored number is $-2$.

---

## BCD: Binary-Coded Decimal

**BCD** writes each **decimal digit** as its own 4-bit binary group (Lec 2 pp.45–47):

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| BCD | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 |

**Examples.**

- $234 = 0010\ 0011\ 0100$ in BCD.
- $7093 = 0111\ 0000\ 1001\ 0011$ in BCD.
- BCD $1000\ 0110$ reads as $86$.

BCD is **not** binary conversion. In plain binary, $234 = (11101010)_2$, which uses 8 bits instead of 12. The six patterns $1010$–$1111$ are never used in BCD.

---

## Check: Decimal to BCD

? Write $905$ in BCD (12 bits, no spaces).

**Answer:** 100100000101

**Explain:** Write each decimal digit as its own 4-bit group.

1. $9 = 1001$.
2. $0 = 0000$.
3. $5 = 0101$.

So $905 = 1001\,0000\,0101$ in BCD. Don't convert the whole number: $905$ in plain binary is $1110001001$, a different pattern.

---

## Check: BCD to Decimal

? From Lec 2 p.47: what decimal number is the BCD code $1001\ 0100\ 0111\ 0010$?

**Answer:** 9472

**Explain:** Read the code 4 bits at a time; each group is one decimal digit.

1. $1001 = 9$.
2. $0100 = 4$.
3. $0111 = 7$.
4. $0010 = 2$.

So the number is $9472$.

---

## Check: BCD or Binary?

? Which of these is **not** a valid BCD code?

1. $0101\ 1001$
2. $0001\ 0000$
3. $1000\ 0111$
4. $0110\ 1100$
5. $0000\ 0000$

**Correct:** 4

**Explain:** Each BCD group must be a decimal digit, $0000$ to $1001$. Check every group.

1. $0101\ 1001 = 5, 9$. Valid ($59$).
2. $0001\ 0000 = 1, 0$. Valid ($10$).
3. $1000\ 0111 = 8, 7$. Valid ($87$).
4. $0110\ 1100 = 6, 12$. $12$ is not a digit. **Not valid.**
5. $0000\ 0000 = 0, 0$. Valid ($00$).

So option 4 is not a BCD code.

---

## ASCII

**ASCII** gives each character a **7-bit** code (Lec 2 pp.48–50). Digits, capital letters and small letters each sit in a run of consecutive codes:

| character | code (binary) | decimal |
|---|---|---|
| '0' | 0110000 | 48 |
| '1' | 0110001 | 49 |
| 'A' | 1000001 | 65 |
| 'B' | 1000010 | 66 |
| 'Z' | 1011010 | 90 |

Because the runs are consecutive, you can work out a code from its neighbours. For example, 'C' is two after 'A', so 'C' $= 65 + 2 = 67 = 1000011$.

The character '5' is **not** the number 5: its code is $48 + 5 = 53 = 0110101$. In BCD, the digit 5 is $0101$.

A 7-bit code is often sent in an 8-bit byte, with the extra bit used for **parity**.

---

## Check: ASCII

? What is the decimal ASCII code of 'G'?

**Answer:** 71

**Explain:** Count from 'A', because the capital letters have consecutive codes.

1. 'A' $= 65$.
2. A, B, C, D, E, F, G: 'G' is 6 letters after 'A'.
3. 'G' $= 65 + 6 = 71$.

So the code of 'G' is $71 = (1000111)_2$.

---

## Parity Bits

A **parity bit** is one extra bit added to a code to catch errors (Lec 2 pp.51–53).

- **Even parity:** choose the bit so the total number of 1s (including the parity bit) is **even**.
- **Odd parity:** choose the bit so the total number of 1s is **odd**.

**Example (odd parity).** '0' $= 0110000$ has two 1s, so its odd parity bit is $1$, making three 1s. '1' $= 0110001$ has three 1s, so its odd parity bit is $0$.

The receiver counts the 1s. If the count has the wrong parity, an error happened.

**What parity can detect.** One flipped bit always changes the count of 1s from even to odd (or back), so parity detects **any single-bit error**, and any odd number of errors. Two flipped bits leave the parity unchanged, so they are **not** detected.

**Example (p.53, odd parity).** $10011$ becomes $10001$: one bit flipped, the count of 1s changes, detected. $10011$ becomes $10101$: two bits flipped, the count stays odd, **not** detected.

---

## Check: Even Parity

? A 7-bit code is $1011010$. What is its **even** parity bit?

**Answer:** 0

**Explain:** Count the 1s, then choose the bit that makes the total even.

1. $1011010$ has 1s in positions 1, 3, 4, 6: four 1s.
2. Four is already even, so the parity bit must not add another 1.

So the even parity bit is $0$. (The odd parity bit would be $1$.)

---

## Check: Which Error Is Caught?

? A sender uses odd parity and sends the 8-bit word (with parity) $10110101$. Which received word does the receiver flag as an error?

1. $10110101$
2. $10111111$
3. $10100101$
4. $11110111$
5. $00110100$

**Correct:** 3

**Explain:** With odd parity, the receiver flags a word only when its count of 1s is **even**. Count each one.

1. $10110101$: five 1s, odd. Not flagged (it is the word that was sent).
2. $10111111$: seven 1s, odd. Not flagged, although two bits flipped.
3. $10100101$: four 1s, even. **Flagged.** One bit flipped.
4. $11110111$: seven 1s, odd. Not flagged, although two bits flipped.
5. $00110100$: three 1s, odd. Not flagged, although two bits flipped.

So only option 3 is flagged. Options 2, 4 and 5 show the limit of parity: two flipped bits leave the count odd, so the error slips through.

---

## Two-Dimensional Parity

One parity bit per word catches one error but cannot say **where** it is. **Two-dimensional parity** (Lec 2 p.53) arranges the words in a block and adds a parity bit to every **row** and every **column**.

A single flipped bit breaks the parity of exactly **one row and one column**. The broken row and the broken column cross at the wrong bit, so the receiver can find it and flip it back.

---

## Exam Warm-up

? Write $0.375$ in the 10-bit floating-point format (1 sign bit, 5-bit mantissa, 4-bit exponent in 2s complement).

**Input:** sign $=$
**Answer:** 0
**Input:** mantissa $=$
**Answer:** 11000
**Input:** exponent $=$
**Answer:** 1111

**Explain:** Convert to binary, normalise, then fill the three fields.

1. Binary: $0.375 = \frac14 + \frac18 = (0.011)_2$.
2. Normalise: move the point 1 place right: $0.11 \times 2^{-1}$.
3. Sign: positive, so $0$.
4. Mantissa: $11$, padded on the right to 5 bits: $11000$.
5. Exponent: $-1$ in 4-bit 2s complement. $+1 = 0001$; invert to $1110$, add 1: $1111$.

So $0.375$ is stored as $0 \mid 11000 \mid 1111$.

---

## Exam Warm-up

? How many bits does it take to write the decimal number $2026$ in BCD?

**Answer:** 16

**Explain:** BCD uses 4 bits for each decimal digit.

1. $2026$ has 4 digits.
2. $4 \text{ digits} \times 4 \text{ bits} = 16$ bits: $0010\,0000\,0010\,0110$.

So BCD needs $16$ bits. Plain binary needs only 11, since $2^{10} = 1024 \le 2026 < 2048 = 2^{11}$. BCD costs extra bits but is easy to turn back into decimal digits.

---

## Wrap-Up

| Topic | Key rule |
|---|---|
| fixed point | the point is fixed; signed numbers use 2s complement over all bits |
| normalise | mantissa $0.1\ldots$; point left $\Rightarrow$ exponent $+1$, point right $\Rightarrow$ exponent $-1$ |
| lecture format | sign (1) \| mantissa (5) \| exponent (4, signed) |
| BCD | 4 bits per decimal digit; $1010$–$1111$ unused |
| ASCII | 7 bits; '0' $= 48$, 'A' $= 65$, runs are consecutive |
| parity | even/odd count of 1s; detects 1 (or any odd number of) errors, not 2 |
| 2-D parity | row + column parity locate a single error |

This completes Lecture 2. Next up: **Boolean Algebra, Part 1**.

---

## Final Check

? What is the BCD code $0011\ 0110\ 1000$ in decimal?

**Answer:** 368

**Explain:** Read the code 4 bits at a time; each group is one decimal digit.

1. $0011 = 3$.
2. $0110 = 6$.
3. $1000 = 8$.

So the BCD code is $368$.

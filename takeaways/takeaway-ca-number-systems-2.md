## Welcome

Part 1 wrote positive numbers in binary. A computer also needs **negative** numbers, and it has only bits, with no minus sign. This lesson covers the three ways from Lecture 2, pages 21–38, to store a sign, and how to add and subtract in each.

This is Part 2 of a three-part series on number systems. It assumes Part 1 (binary conversion).

You will learn to:

- read and write numbers in **sign-and-magnitude**,
- form the **1s complement** and the **2s complement** of a number,
- give the **range** of each method for $n$ bits,
- add and subtract in 1s complement (with the **end-around carry**),
- add and subtract in 2s complement, and spot **overflow**.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| signed / unsigned number | số có dấu / không dấu |
| sign bit | bit dấu |
| sign-and-magnitude | dấu và độ lớn |
| 1s complement, 2s complement | bù 1, bù 2 |
| end-around carry | số nhớ vòng (cộng số nhớ vào cuối) |
| overflow | tràn số |
| range | phạm vi (miền giá trị) |

---

## The Big Picture

All three methods use a fixed number of bits $n$ and keep the **MSB as the sign bit**: $0$ for positive, $1$ for negative. Positive numbers look the same in all three. They differ only in how they write negative numbers.

1. **Sign-and-magnitude:** flip the sign bit. $-x$ = $1$ followed by the bits of $x$.
2. **1s complement:** invert every bit. $-x = 2^n - 1 - x$.
3. **2s complement:** invert every bit, then add 1. $-x = 2^n - x$.

2s complement is what real computers use. It has only one zero, and plain binary addition gives the right answer whenever the result fits.

---

## Sign-and-Magnitude

In **sign-and-magnitude** (Lec 2 pp.21–24), the MSB is the sign and the other $n - 1$ bits are the **magnitude** (the size of the number, in ordinary binary).

**Examples (8 bits).**

- $(00110100)_{sm}$: sign $0$, magnitude $0110100 = 52$. So it is $+52$.
- $(10010011)_{sm}$: sign $1$, magnitude $0010011 = 19$. So it is $-19$.

**Negating** a number only flips the sign bit: $(00100001)_{sm} = +33$ becomes $(10100001)_{sm} = -33$.

**Range.** The magnitude has $n - 1$ bits, so it goes from $0$ to $2^{n-1} - 1$. The range is

$$-(2^{n-1} - 1) \ \text{ to } \ +(2^{n-1} - 1).$$

For 8 bits that is $-127$ to $+127$. There are **two zeros**: $00000000 = +0$ and $10000000 = -0$.

---

## Check: Reading Sign-and-Magnitude

? What is the decimal value of the 8-bit sign-and-magnitude number $(10000101)_{sm}$?

**Answer:** -5

**Explain:** Split the number into the sign bit and the magnitude.

1. Sign bit: $1$, so the number is negative.
2. Magnitude: the other 7 bits, $0000101 = 4 + 1 = 5$.

So $(10000101)_{sm} = -5$. Flipping the sign bit gives $(00000101)_{sm} = +5$ (Lec 2 p.24).

---

## Check: Sign-and-Magnitude Range

? What is the largest number a 6-bit sign-and-magnitude number can hold?

**Answer:** 31

**Explain:** One bit is the sign; the rest hold the magnitude.

1. 6 bits minus 1 sign bit leaves 5 magnitude bits.
2. The largest 5-bit magnitude is $11111 = 2^5 - 1 = 31$.
3. A positive number has sign bit $0$: $011111 = +31$.

So the largest value is $31$, and the range is $-31$ to $+31$.

---

## 1s Complement

In **1s complement** (Lec 2 pp.25–27), a positive number is written in ordinary binary with a $0$ sign bit. To negate, **invert every bit** ($0 \to 1$, $1 \to 0$).

**Example (8 bits).** $+12 = 00001100$. Inverting every bit gives $-12 = 11110011$.

**Formula.** For $n$ bits, $-x$ is stored as the pattern for $2^n - 1 - x$. With $n = 8$: $255 - 12 = 243 = (11110011)_2$, the same pattern. ($2^n - 1$ is all 1s, and subtracting from all 1s inverts each bit.)

To **read** a negative 1s-complement number, invert it back to get the magnitude: $11110001 \to 00001110 = 14$, so $11110001 = -14$.

**Range:** $-(2^{n-1} - 1)$ to $+(2^{n-1} - 1)$, the same as sign-and-magnitude. Again there are **two zeros**: $00000000$ and $11111111$.

---

## Check: 1s Complement

? From Lec 2 p.27: write $-80$ as an 8-bit 1s-complement number.

**Answer:** 10101111

**Explain:** Write $+80$ in 8 bits, then invert every bit.

1. $80 = 64 + 16$, so $+80 = 01010000$.
2. Invert every bit: $10101111$.
3. Check with the formula: $255 - 80 = 175 = 128 + 32 + 8 + 4 + 2 + 1 = (10101111)_2$.

So $-80 = 10101111$ in 1s complement.

---

## 2s Complement

In **2s complement** (Lec 2 pp.28–30), negate by **inverting every bit, then adding 1**.

**Example (8 bits).** $+12 = 00001100$. Invert: $11110011$. Add 1: $11110100$. So $-12 = 11110100$.

**Formula.** For $n$ bits, $-x$ is stored as the pattern for $2^n - x$. With $n = 8$: $256 - 12 = 244 = (11110100)_2$.

**A shortcut.** Copy the bits from the right up to and including the first $1$; invert all the bits to the left of it. $00001100$: copy $100$, invert $00001 \to 11110$. Result $11110100$.

To **read** a negative 2s-complement number, take its 2s complement again: $11110010 \to 00001101 + 1 = 00001110 = 14$, so $11110010 = -14$.

**Range:** $-2^{n-1}$ to $+(2^{n-1} - 1)$. For 8 bits: $-128$ to $+127$. There is only **one zero**, so 2s complement fits one extra negative number, $10000000 = -128$.

---

## Worked Example: Reading a 2s-Complement Number

? What is the decimal value of the 8-bit 2s-complement number $10110110$?

**Step:** Look at the sign bit. It is $1$, so the number is negative.

**Step:** Find the magnitude by taking the 2s complement. Invert: $01001001$. Add 1: $01001010$.

**Step:** Convert the magnitude: $01001010 = 64 + 8 + 2 = 74$.

**Step:** Check with the formula: the pattern $10110110 = 182$ unsigned, and $182 - 256 = -74$.

**Answer:** $10110110 = -74$.

---

## Check: 2s Complement

? From Lec 2 p.30: write $-80$ as an 8-bit 2s-complement number.

**Answer:** 10110000

**Explain:** Write $+80$ in 8 bits, invert every bit, then add 1.

1. $+80 = 01010000$.
2. Invert: $10101111$. (This is the 1s complement.)
3. Add 1: $10101111 + 1 = 10110000$.
4. Check with the formula: $256 - 80 = 176 = 128 + 32 + 16 = (10110000)_2$.

So $-80 = 10110000$ in 2s complement. The shortcut gives it at once: copy $10000$ from the right, invert $010 \to 101$.

---

## Check: Reading 2s Complement

? What is the decimal value of the 8-bit 2s-complement number $11111011$?

**Answer:** -5

**Explain:** The sign bit says negative, so take the 2s complement to find the magnitude.

1. Sign bit: $1$, so the number is negative.
2. Invert: $00000100$.
3. Add 1: $00000101 = 5$. That is the magnitude.
4. Check with the formula: $11111011 = 251$ unsigned, and $251 - 256 = -5$.

So $11111011 = -5$.

---

## Check: 2s-Complement Range

? What is the smallest (most negative) number a 6-bit 2s-complement number can hold?

**Answer:** -32

**Explain:** Use the 2s-complement range, $-2^{n-1}$ to $2^{n-1} - 1$.

1. $n = 6$, so $2^{n-1} = 2^5 = 32$.
2. The range is $-32$ to $+31$.
3. The most negative pattern is $100000$: $32 - 64 = -32$.

So the smallest value is $-32$. Sign-and-magnitude would stop at $-31$; 2s complement fits one more because it has only one zero.

---

## The Three Methods Side by Side

Lec 2 p.31 compares all three for 4 bits:

| bits | unsigned | sign-and-magnitude | 1s complement | 2s complement |
|---|---|---|---|---|
| 0111 | 7 | +7 | +7 | +7 |
| 0001 | 1 | +1 | +1 | +1 |
| 0000 | 0 | +0 | +0 | 0 |
| 1111 | 15 | −7 | −0 | −1 |
| 1110 | 14 | −6 | −1 | −2 |
| 1001 | 9 | −1 | −6 | −7 |
| 1000 | 8 | −0 | −7 | −8 |

The positive rows agree. In the negative rows, the same bits mean different numbers, so you must always know which method is in use.

---

## Check: Same Bits, Different Values

? The 4-bit pattern $1010$ is read in each method. Which line is correct?

1. sign-and-magnitude $-2$, 1s complement $-5$, 2s complement $-6$
2. sign-and-magnitude $-2$, 1s complement $-6$, 2s complement $-5$
3. sign-and-magnitude $-5$, 1s complement $-2$, 2s complement $-6$
4. sign-and-magnitude $-6$, 1s complement $-5$, 2s complement $-2$
5. sign-and-magnitude $+10$, 1s complement $-5$, 2s complement $-6$

**Correct:** 1

**Explain:** Read $1010$ with each method's rule.

1. Sign-and-magnitude: sign $1$, magnitude $010 = 2$. So $-2$.
2. 1s complement: sign $1$; invert to get the magnitude: $0101 = 5$. So $-5$.
3. 2s complement: $1010 = 10$ unsigned, and $10 - 2^4 = 10 - 16 = -6$.

So the line is $-2$, $-5$, $-6$: option 1. Option 5's $+10$ is the unsigned reading, not sign-and-magnitude.

---

## Complements of Fractions

Complements also work on numbers with a binary point (Lec 2 p.32).

- **1s complement:** invert every bit, on both sides of the point. $0101.01 \to 1010.10$, and $111000.101 \to 000111.010$.
- **2s complement:** invert every bit, then add 1 to the **last** (rightmost) bit. $0101.01 \to 1010.10 + 0.01 = 1010.11$.

The copy-then-invert shortcut works here too: copy up to the first 1 from the right ($01$), invert the rest ($0101.0 \to 1010.1$), giving $1010.11$.

---

## Check: 2s Complement of a Fraction

? Find the 2s complement of $0110.10$.

**Answer:** 1001.1

**Explain:** Invert every bit, then add 1 to the last bit.

1. Invert every bit, on both sides of the point: $0110.10 \to 1001.01$.
2. The last bit is worth $0.01$. Add it: $1001.01 + 0.01 = 1001.10$.
3. Drop the trailing zero: $1001.1$.

So the 2s complement is $1001.1$. The shortcut agrees: copy $10$ from the right, invert $0110. \to 1001.$

---

## Addition in 1s Complement

To add in 1s complement (Lec 2 pp.33–34), add the bit patterns as ordinary binary. If a **carry comes out of the MSB**, add it back to the LSB. This is the **end-around carry**.

Subtraction is addition of the negative: $A - B = A + (-B)$.

**Examples (4 bits, from p.34).**

- $3 + 4$: $0011 + 0100 = 0111 = +7$. No carry out.
- $5 + (-5)$: $0101 + 1010 = 1111 = -0$. This shows the second zero.
- $-2 + (-5)$: $1101 + 1010 = 1\,0111$. A carry comes out, so add it back: $0111 + 1 = 1000 = -7$. Correct.

---

## Worked Example: 1s-Complement Overflow

? From Lec 2 p.34: add $-3 + (-7)$ in 4-bit 1s complement. Is there an overflow?

**Step:** Write the operands. $-3$: invert $0011$ to $1100$. $-7$: invert $0111$ to $1000$.

**Step:** Add: $1100 + 1000 = 1\,0100$. A carry comes out of the MSB.

**Step:** End-around carry: $0100 + 1 = 0101$.

**Step:** Read the result: $0101 = +5$. Two negative numbers gave a positive sum, which is impossible.

**Answer:** Overflow. The true sum $-10$ is outside the 4-bit range $-7$ to $+7$.

---

## Addition in 2s Complement

To add in 2s complement (Lec 2 pp.35–38), add the bit patterns as ordinary binary and **throw away** any carry out of the MSB. There is no end-around step.

**Examples (4 bits, from p.37).**

- $3 + 4$: $0011 + 0100 = 0111 = +7$.
- $-2 + (-6)$: $1110 + 1010 = 1\,1000$. Discard the carry: $1000 = -8$. Correct.
- $6 + (-3)$: $0110 + 1101 = 1\,0011$. Discard the carry: $0011 = +3$. Correct.
- $4 + (-7)$: $0100 + 1001 = 1101 = -3$. Correct.

A carry out of the MSB is **not** an overflow in 2s complement.

---

## Overflow in 2s Complement

**Overflow** means the true answer does not fit in $n$ bits. You can spot it in two equal ways (Lec 2 p.36):

1. **Sign rule.** Two numbers with the **same sign** give a sum with the **opposite sign**. (Adding numbers of different signs can never overflow.)
2. **Carry rule.** The carry **into** the MSB is different from the carry **out of** the MSB.

**Examples (p.36).**

- $5 + 6$: $0101 + 0110 = 1011$. Two positives gave a negative ($-5$). Overflow: $11 > 7$.
- $-7 + (-3)$: $1001 + 1101 = 1\,0110$. Discard the carry: $0110 = +6$. Two negatives gave a positive. Overflow: $-10 < -8$.

---

## Check: Spot the Overflow

? From Lec 2 pp.37–38: which 4-bit 2s-complement addition overflows?

1. $3 + 4$
2. $-2 + (-6)$
3. $6 + (-3)$
4. $-3 + (-6)$
5. $4 + (-7)$

**Correct:** 4

**Explain:** 4-bit 2s complement holds $-8$ to $+7$. Find the true sum of each option.

1. $3 + 4 = 7$. Fits.
2. $-2 + (-6) = -8$. Fits (just).
3. $6 + (-3) = 3$. Fits.
4. $-3 + (-6) = -9$. Below $-8$: **overflow**.
5. $4 + (-7) = -3$. Fits.

So option 4 overflows. In bits: $1101 + 1010 = 1\,0111$; drop the carry and you get $0111 = +7$. Two negatives gave a positive, which is the sign rule for overflow.

---

## Worked Example: Subtraction in 2s Complement

? Compute $5 - 7$ in 4-bit 2s complement.

**Step:** Turn the subtraction into an addition: $5 - 7 = 5 + (-7)$.

**Step:** Write the operands. $5 = 0101$. $-7$: invert $0111$ to $1000$ and add 1, giving $1001$.

**Step:** Add: $0101 + 1001 = 1110$. No carry out.

**Step:** Check for overflow. The operands have different signs, so there can be no overflow.

**Step:** Read the result: $1110$ is negative. Its 2s complement is $0001 + 1 = 0010 = 2$, so $1110 = -2$.

**Answer:** $5 - 7 = (1110)_2 = -2$.

---

## Check: 2s-Complement Sum

? Add $0110 + 0011$ in 4-bit 2s complement. What decimal value does the 4-bit result represent?

**Answer:** -7

**Explain:** Add the bits, then read the 4-bit result as 2s complement.

1. $0110 + 0011 = 1001$. There is no carry out.
2. The sign bit of $1001$ is $1$, so read it as negative: $1001 = 9 - 16 = -7$.
3. But $0110 = 6$ and $0011 = 3$ are both positive. Two positives gave a negative.

So the 4-bit result represents $-7$, and the addition has overflowed: the true sum $6 + 3 = 9$ is above $+7$.

---

## Check: 8-bit Subtraction

? Compute $20 - 45$ in 8-bit 2s complement. Give the 8-bit result.

**Answer:** 11100111

**Explain:** Turn the subtraction into an addition: $20 - 45 = 20 + (-45)$.

1. $20 = 16 + 4 = 00010100$.
2. $45 = 32 + 8 + 4 + 1 = 00101101$.
3. $-45$: invert to $11010010$, add 1: $11010011$.
4. Add: $00010100 + 11010011 = 11100111$. No carry out.
5. Check: $11100111 = 231$ unsigned, and $231 - 256 = -25$.

So the result is $11100111$, which is $-25 = 20 - 45$.

---

## Check: The Carry Rule

? An 8-bit 2s-complement addition has a carry **into** the MSB of $1$ and a carry **out of** the MSB of $1$. What can you say?

1. There is no overflow; discard the carry out.
2. There is an overflow.
3. Add the carry out back to the LSB.
4. The result is always negative.
5. The result is always $0$.

**Correct:** 1

**Explain:** Apply the carry rule: overflow only when the carry into the MSB differs from the carry out.

1. Carry into the MSB: $1$. Carry out of the MSB: $1$.
2. They are equal, so there is no overflow.
3. In 2s complement, the carry out is simply dropped.

So option 1 is right. Option 3 is the 1s-complement end-around carry, which 2s complement never uses. Option 2 is the usual trap: a carry out alone is not an overflow.

---

## Exam Warm-up

? Write $-37$ as an 8-bit 2s-complement number.

**Answer:** 11011011

**Explain:** Write $+37$ in 8 bits, invert every bit, then add 1.

1. $37 = 32 + 4 + 1 = 00100101$.
2. Invert: $11011010$.
3. Add 1: $11011011$.
4. Check with the formula: $256 - 37 = 219 = 128 + 64 + 16 + 8 + 2 + 1 = (11011011)_2$.

So $-37 = 11011011$.

---

## Exam Warm-up

? In 8-bit 1s complement, add $-20 + (-10)$. Give the 8-bit result.

**Answer:** 11100001

**Explain:** Write both operands in 1s complement, add, then do the end-around carry.

1. $20 = 00010100$. Invert: $-20 = 11101011$.
2. $10 = 00001010$. Invert: $-10 = 11110101$.
3. Add: $11101011 + 11110101 = 1\,11100000$. A carry comes out of the MSB.
4. End-around carry: $11100000 + 1 = 11100001$.
5. Check: invert $11100001$ to get $00011110 = 30$, so the result is $-30$.

So the result is $11100001$, which is $-30$, as it should be.

---

## Exam Warm-up

? Which statement about 8-bit numbers is **true**?

1. 2s complement has two representations of zero.
2. 1s complement can store $-128$.
3. 2s complement ranges from $-128$ to $+127$.
4. Sign-and-magnitude ranges from $-128$ to $+127$.
5. A carry out of the MSB always means overflow in 2s complement.

**Correct:** 3

**Explain:** Test each statement against the comparison table.

1. 2s complement has only **one** zero. False.
2. 1s complement stops at $-127$. False.
3. 2s complement: $-2^7 = -128$ to $2^7 - 1 = 127$. **True.**
4. Sign-and-magnitude stops at $-127$. False.
5. In 2s complement a carry out is dropped; it is not an overflow by itself. False.

So option 3 is true.

---

## Wrap-Up

| | negate $x$ | $n$-bit range | zeros |
|---|---|---|---|
| sign-and-magnitude | flip the sign bit | $-(2^{n-1}-1)$ … $2^{n-1}-1$ | two |
| 1s complement | invert all bits ($2^n - 1 - x$) | $-(2^{n-1}-1)$ … $2^{n-1}-1$ | two |
| 2s complement | invert, add 1 ($2^n - x$) | $-2^{n-1}$ … $2^{n-1}-1$ | one |

- **Subtract** by adding the negative: $A - B = A + (-B)$.
- **1s complement:** add a carry out of the MSB back to the LSB (end-around carry).
- **2s complement:** discard the carry out.
- **Overflow:** same-sign operands give an opposite-sign sum, or the carry into the MSB ≠ the carry out.

Next up: **Number Systems, Part 3**, on fixed point, floating point and codes.

---

## Final Check

? What is the 8-bit 2s-complement number $10000001$ in decimal?

**Answer:** -127

**Explain:** The sign bit says negative, so take the 2s complement to find the magnitude.

1. Sign bit: $1$, so the number is negative.
2. Invert: $01111110$.
3. Add 1: $01111111 = 127$.
4. Check with the formula: $10000001 = 129$ unsigned, and $129 - 256 = -127$.

So $10000001 = -127$. (In sign-and-magnitude the same bits would mean $-1$.)

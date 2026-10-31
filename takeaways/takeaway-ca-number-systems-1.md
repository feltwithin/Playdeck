## Welcome

A computer stores everything as **bits**: 0s and 1s. This lesson shows how numbers are written in base 2, 8 and 16, and how to move between these bases and ordinary decimal. It follows Lecture 2 (Number Systems and Codes), pages 4–20.

This is Part 1 of a three-part series on number systems. Part 2 covers negative numbers (complements). Part 3 covers fixed point, floating point and codes (BCD, ASCII, parity).

You will learn to:

- count how many values $n$ bits can represent, and how many bits you need,
- read a number in any base $R$ with **positional notation**,
- convert from base $R$ to decimal,
- convert decimal to binary: whole numbers by **repeated division by 2**, fractions by **repeated multiplication by 2**,
- convert quickly between binary, octal and hexadecimal by grouping bits,
- count words and address bits in a memory.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| bit, byte, word | bit, byte (8 bit), từ (word) |
| base, radix | cơ số |
| binary / octal / decimal / hexadecimal | nhị phân / bát phân / thập phân / thập lục phân |
| positional notation, weight | biểu diễn theo vị trí, trọng số |
| most / least significant bit (MSB / LSB) | bit có trọng số cao nhất / thấp nhất |
| radix point | dấu chấm cơ số (dấu phẩy) |

Read each card, then test yourself on the checks. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

1. **Bits.** $n$ bits give $2^n$ different patterns, so they can represent $2^n$ different values.
2. **Positional notation.** In base $R$, each digit is worth (digit) $\times R^{\text{position}}$. Positions count $0, 1, 2, \dots$ to the left of the point and $-1, -2, \dots$ to the right.
3. **Base $R$ → decimal.** Multiply each digit by its weight and add.
4. **Decimal → binary.** Whole part: divide by 2 again and again and read the remainders upwards. Fraction part: multiply by 2 again and again and read the whole parts downwards.
5. **Binary ↔ octal ↔ hex.** $8 = 2^3$ and $16 = 2^4$, so one octal digit is 3 bits and one hex digit is 4 bits. Group the bits from the point outwards.

---

## Bits and Values

One **bit** has 2 values: 0 or 1. Each extra bit doubles the number of patterns:

| bits | patterns | count |
|---|---|---|
| 1 | 0, 1 | $2$ |
| 2 | 00, 01, 10, 11 | $4$ |
| 3 | 000, …, 111 | $8$ |
| $n$ | | $2^n$ |

So $n$ bits can represent $2^n$ different values. Going the other way, to represent $M$ different values you need the smallest $n$ with $2^n \ge M$.

**Example (Lec 2 p.6).** $32 = 2^5$ values need $5$ bits. $64 = 2^6$ values need $6$ bits. $1024 = 2^{10}$ values need $10$ bits.

A **byte** is $8$ bits, so one byte has $2^8 = 256$ patterns.

---

## Check: How Many Bits?

? A shop gives each of its $200$ products a different binary code. What is the smallest number of bits a code can have?

**Answer:** 8

**Explain:** Find the smallest $n$ with $2^n \ge 200$.

1. $2^7 = 128$. That is fewer than 200 codes, so 7 bits are too few.
2. $2^8 = 256$. That is at least 200 codes, so 8 bits are enough.

So the smallest code has $8$ bits. 56 of the 256 patterns stay unused, and that's fine.

---

## Check: How Many Values?

? How many different values can $12$ bits represent?

**Answer:** 4096

**Explain:** $n$ bits give $2^n$ patterns.

1. $2^{10} = 1024$.
2. $2^{12} = 2^{10} \times 2^2 = 1024 \times 4 = 4096$.

So 12 bits represent $4096$ values.

---

## Positional Notation

Our decimal numbers are **positional**: a digit's value depends on its position. In $(7594)_{10}$ (Lec 2 p.7):

$$7594 = 7 \times 10^3 + 5 \times 10^2 + 9 \times 10^1 + 4 \times 10^0.$$

Each position has a **weight**, a power of the base. Positions to the right of the point have negative powers. For $593.68$ (p.8):

$$593.68 = 5 \times 10^2 + 9 \times 10^1 + 3 \times 10^0 + 6 \times 10^{-1} + 8 \times 10^{-2}.$$

The same idea works for any **base** (or **radix**) $R$. A base-$R$ number uses the digits $0, 1, \dots, R - 1$, and the digit in position $i$ has weight $R^i$:

$$(a_n \dots a_1 a_0 . a_{-1} a_{-2} \dots)_R = \sum a_i \times R^i.$$

We write the base as a subscript: $(1101)_2$, $(572)_8$, $(2A)_{16}$.

---

## Binary, Octal and Hexadecimal

Four bases matter in this course:

| base | name | digits |
|---|---|---|
| 2 | binary | 0, 1 |
| 8 | octal | 0–7 |
| 10 | decimal | 0–9 |
| 16 | hexadecimal (hex) | 0–9, A, B, C, D, E, F |

In hex, the letters are digits: $A = 10$, $B = 11$, $C = 12$, $D = 13$, $E = 14$, $F = 15$.

In a binary number, the leftmost bit has the largest weight. It is the **most significant bit (MSB)**. The rightmost bit is the **least significant bit (LSB)**.

Memorise the powers of 2 up to $2^{10}$:

| $2^0$ | $2^1$ | $2^2$ | $2^3$ | $2^4$ | $2^5$ | $2^6$ | $2^7$ | $2^8$ | $2^9$ | $2^{10}$ |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 |

---

## Check: Digits of a Base

? Which of these is **not** a valid number?

1. $(1011)_2$
2. $(777)_8$
3. $(1F)_{16}$
4. $(482)_8$
5. $(4031)_5$

**Correct:** 4

**Explain:** Base $R$ uses only the digits $0$ to $R - 1$. Check each number.

1. $(1011)_2$: base 2 allows $0, 1$. Valid.
2. $(777)_8$: base 8 allows $0$–$7$. Valid.
3. $(1F)_{16}$: $F$ is the hex digit for $15$. Valid.
4. $(482)_8$: the digit $8$ is not allowed in base 8. **Not valid.**
5. $(4031)_5$: base 5 allows $0$–$4$. Valid.

So option 4 is not a valid number.

---

## Base R to Decimal

To convert a base-$R$ number to decimal, **multiply each digit by its weight and add**.

**Example (Lec 2 p.11).**

$$(1101.101)_2 = 1 \cdot 2^3 + 1 \cdot 2^2 + 0 \cdot 2^1 + 1 \cdot 2^0 + 1 \cdot 2^{-1} + 0 \cdot 2^{-2} + 1 \cdot 2^{-3}$$

$$= 8 + 4 + 0 + 1 + 0.5 + 0 + 0.125 = 13.625.$$

In binary every digit is 0 or 1, so you just **add the weights of the 1 bits**.

---

## Worked Example: Octal to Decimal

? From Lec 2 p.11: convert $(572.6)_8$ to decimal.

**Step:** Write the weights. Left of the point: $8^2 = 64$, $8^1 = 8$, $8^0 = 1$. Right of the point: $8^{-1} = \frac{1}{8}$.

**Step:** Multiply each digit by its weight: $5 \cdot 64 = 320$, $7 \cdot 8 = 56$, $2 \cdot 1 = 2$, $6 \cdot \frac{1}{8} = 0.75$.

**Step:** Add: $320 + 56 + 2 + 0.75 = 378.75$.

**Answer:** $(572.6)_8 = 378.75$.

---

## Check: Hex to Decimal

? From Lec 2 p.11: convert $(2A.8)_{16}$ to decimal.

**Answer:** 42.5

**Explain:** Multiply each digit by its weight and add.

1. Weights: $16^1 = 16$, $16^0 = 1$, and after the point $16^{-1} = \frac{1}{16}$.
2. $2 \cdot 16 = 32$.
3. $A = 10$, so $10 \cdot 1 = 10$.
4. $8 \cdot \frac{1}{16} = 0.5$.
5. Add: $32 + 10 + 0.5 = 42.5$.

So $(2A.8)_{16} = 42.5$.

---

## Check: Base 5 to Decimal

? From Lec 2 p.11: convert $(341.24)_5$ to decimal.

**Answer:** 96.56

**Explain:** Multiply each digit by its weight and add.

1. Weights: $5^2 = 25$, $5^1 = 5$, $5^0 = 1$, and after the point $5^{-1} = \frac15$, $5^{-2} = \frac{1}{25}$.
2. Whole part: $3 \cdot 25 + 4 \cdot 5 + 1 \cdot 1 = 75 + 20 + 1 = 96$.
3. Fraction part: $2 \cdot \frac15 + 4 \cdot \frac{1}{25} = 0.4 + 0.16 = 0.56$.
4. Add: $96 + 0.56 = 96.56$.

So $(341.24)_5 = 96.56$.

---

## Check: Binary to Decimal

? Convert $(101101.11)_2$ to decimal.

**Answer:** 45.75

**Explain:** In binary, add the weights of the 1 bits.

1. Left of the point, $101101$ has 1s at the weights $32, 8, 4, 1$. Sum: $45$.
2. Right of the point, $.11$ has 1s at the weights $\frac12, \frac14$. Sum: $0.75$.
3. Add: $45 + 0.75 = 45.75$.

So $(101101.11)_2 = 45.75$.

---

## Decimal to Binary: Sum of Weights

For a small number, you can find the powers of 2 that add up to it. Start from the largest power that fits, subtract, and repeat (Lec 2 p.13):

- $9 = 8 + 1 = 2^3 + 2^0$, so $9 = (1001)_2$.
- $18 = 16 + 2 = 2^4 + 2^1$, so $18 = (10010)_2$.
- $58 = 32 + 16 + 8 + 2$, so $58 = (111010)_2$.
- $0.625 = 0.5 + 0.125 = 2^{-1} + 2^{-3}$, so $0.625 = (0.101)_2$.

Write a 1 in each position whose power you used and a 0 in every other position.

---

## Decimal to Binary: Repeated Division by 2

For larger whole numbers, use **repeated division by 2** (Lec 2 p.14):

1. Divide by 2. Write down the **remainder** (0 or 1).
2. Divide the quotient by 2 again. Repeat until the quotient is 0.
3. Read the remainders **from the last one to the first one**. The first remainder is the LSB.

**Example: $43$.**

| division | quotient | remainder |
|---|---|---|
| $43 \div 2$ | 21 | 1 (LSB) |
| $21 \div 2$ | 10 | 1 |
| $10 \div 2$ | 5 | 0 |
| $5 \div 2$ | 2 | 1 |
| $2 \div 2$ | 1 | 0 |
| $1 \div 2$ | 0 | 1 (MSB) |

Reading upwards: $43 = (101011)_2$. Check: $32 + 8 + 2 + 1 = 43$.

The same method converts to any base $R$: divide by $R$ instead of 2.

---

## Check: Repeated Division

? Convert $77$ to binary.

**Answer:** 1001101

**Explain:** Divide by 2 until the quotient is 0, then read the remainders upwards.

1. $77 \div 2 = 38$, remainder $1$ (LSB).
2. $38 \div 2 = 19$, remainder $0$.
3. $19 \div 2 = 9$, remainder $1$.
4. $9 \div 2 = 4$, remainder $1$.
5. $4 \div 2 = 2$, remainder $0$.
6. $2 \div 2 = 1$, remainder $0$.
7. $1 \div 2 = 0$, remainder $1$ (MSB).

Read upwards: $77 = (1001101)_2$. Check: $64 + 8 + 4 + 1 = 77$.

---

## Check: Repeated Division

? Convert $200$ to binary.

**Answer:** 11001000

**Explain:** Divide by 2 until the quotient is 0, then read the remainders upwards.

1. $200 \div 2 = 100$, remainder $0$ (LSB).
2. $100 \div 2 = 50$, remainder $0$.
3. $50 \div 2 = 25$, remainder $0$.
4. $25 \div 2 = 12$, remainder $1$.
5. $12 \div 2 = 6$, remainder $0$.
6. $6 \div 2 = 3$, remainder $0$.
7. $3 \div 2 = 1$, remainder $1$.
8. $1 \div 2 = 0$, remainder $1$ (MSB).

Read upwards: $200 = (11001000)_2$. Check: $128 + 64 + 8 = 200$.

---

## Decimal Fractions to Binary: Repeated Multiplication by 2

For the part after the point, use **repeated multiplication by 2** (Lec 2 p.15):

1. Multiply the fraction by 2. The **whole part** (0 or 1) is the next bit.
2. Keep only the fraction part and multiply by 2 again.
3. Stop when the fraction part is 0 (or when you have enough bits).
4. Read the bits **from the first one to the last one**. The first bit is just after the point.

**Example: $0.3125$.**

| multiplication | result | bit |
|---|---|---|
| $0.3125 \times 2$ | 0.625 | 0 |
| $0.625 \times 2$ | 1.25 | 1 |
| $0.25 \times 2$ | 0.5 | 0 |
| $0.5 \times 2$ | 1.0 | 1 |

Reading downwards: $0.3125 = (0.0101)_2$.

Note the directions: whole parts read **up** (division), fractions read **down** (multiplication).

---

## Worked Example: A Number with Both Parts

? Convert $25.375$ to binary.

**Step:** Split the number: whole part $25$, fraction part $0.375$. Convert each part separately.

**Step:** Whole part by repeated division. The remainders of $25, 12, 6, 3, 1$ divided by 2 are $1, 0, 0, 1, 1$. Read upwards: $25 = (11001)_2$.

**Step:** Fraction part by repeated multiplication. $0.375 \times 2 = 0.75$ (bit 0), $0.75 \times 2 = 1.5$ (bit 1), $0.5 \times 2 = 1.0$ (bit 1). Read downwards: $0.375 = (0.011)_2$.

**Step:** Join the two parts at the point.

**Answer:** $25.375 = (11001.011)_2$.

---

## Check: Fraction to Binary

? Convert $0.6875$ to binary.

**Answer:** 0.1011

**Explain:** Multiply by 2 until the fraction part is 0, then read the whole parts downwards.

1. $0.6875 \times 2 = 1.375$. Bit $1$; keep $0.375$.
2. $0.375 \times 2 = 0.75$. Bit $0$; keep $0.75$.
3. $0.75 \times 2 = 1.5$. Bit $1$; keep $0.5$.
4. $0.5 \times 2 = 1.0$. Bit $1$; the fraction part is $0$, so stop.

Read downwards: $0.6875 = (0.1011)_2$. Check: $\frac12 + \frac18 + \frac{1}{16} = 0.6875$.

---

## Check: Both Parts

? Convert $13.75$ to binary.

**Answer:** 1101.11

**Explain:** Convert the whole part and the fraction part separately, then join them.

1. Whole part: $13 = 8 + 4 + 1$. Put 1s at the weights $8, 4, 1$: $(1101)_2$.
2. Fraction part: $0.75 = \frac12 + \frac14$. Put 1s at the weights $\frac12, \frac14$: $(0.11)_2$.
3. Join at the point.

So $13.75 = (1101.11)_2$.

---

## Binary to Octal and Hex: Grouping Bits

Since $8 = 2^3$, every octal digit is exactly **3 bits**. Since $16 = 2^4$, every hex digit is exactly **4 bits** (Lec 2 p.17).

To convert binary to octal or hex:

1. Start at the point. Group the bits into 3s (octal) or 4s (hex), going **left** from the point for the whole part and **right** from the point for the fraction.
2. Pad the outer groups with 0s if they are short.
3. Replace each group by its digit.

| bits | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| octal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |

| bits | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |
|---|---|---|---|---|---|---|---|---|
| hex | 8 | 9 | A | B | C | D | E | F |

Going back, replace each digit by its 3 or 4 bits.

---

## Worked Example: Binary to Octal

? From Lec 2 p.18: convert $(10\,111\,011\,001.101\,110)_2$ to octal.

**Step:** Group in 3s from the point. Left of the point: $10 \mid 111 \mid 011 \mid 001$. Right of the point: $101 \mid 110$.

**Step:** Pad the leftmost group to 3 bits: $10 \to 010$.

**Step:** Replace each group: $010 = 2$, $111 = 7$, $011 = 3$, $001 = 1$, and after the point $101 = 5$, $110 = 6$.

**Answer:** $(2731.56)_8$.

---

## Check: Octal to Binary

? From Lec 2 p.18: convert $(2731.56)_8$ to binary. (Drop any leading zeros.)

**Answer:** 10111011001.10111

**Explain:** Replace each octal digit by its 3 bits.

1. Whole part: $2 = 010$, $7 = 111$, $3 = 011$, $1 = 001$.
2. Fraction part: $5 = 101$, $6 = 110$.
3. Join: $010\,111\,011\,001.101\,110$.
4. Drop the leading $0$ and the trailing $0$.

So $(2731.56)_8 = (10111011001.10111)_2$. It is the previous example run backwards.

---

## Check: Binary to Hex

? From Lec 2 p.18: convert $(101\,1101\,1001.1011\,1000)_2$ to hexadecimal.

1. $(5D9.B8)_{16}$
2. $(5D9.B1)_{16}$
3. $(B39.B8)_{16}$
4. $(2731.56)_{16}$
5. $(5C9.B8)_{16}$

**Correct:** 1

**Explain:** Group the bits in 4s, starting at the point, then replace each group by its hex digit.

1. Left of the point: $101 \mid 1101 \mid 1001$. Pad the short group: $0101$.
2. Right of the point: $1011 \mid 1000$.
3. Replace: $0101 = 5$, $1101 = D$, $1001 = 9$, $1011 = B$, $1000 = 8$.

So the answer is $(5D9.B8)_{16}$, option 1. Option 2 reads the last group $1000$ as $1$, but it is $8$. Option 3 groups from the left end instead of from the point.

---

## Check: Hex to Binary

? Convert $(3F.4)_{16}$ to binary. (Drop any leading and trailing zeros.)

**Answer:** 111111.01

**Explain:** Replace each hex digit by its 4 bits.

1. $3 = 0011$, $F = 1111$, $4 = 0100$.
2. Join: $0011\,1111.0100$.
3. Drop the two leading zeros and the two trailing zeros: $111111.01$.

So $(3F.4)_{16} = (111111.01)_2$. Check: both are $63.25$, since $3 \cdot 16 + 15 = 63$ and $\frac{4}{16} = 0.25$.

---

## Check: Octal to Hex

? Convert $(157)_8$ to hexadecimal. (Hint: go through binary.)

1. $(D7)_{16}$
2. $(157)_{16}$
3. $(6F)_{16}$
4. $(6E)_{16}$
5. $(9D)_{16}$

**Correct:** 3

**Explain:** Go through binary: 3 bits per octal digit, then 4 bits per hex digit.

1. Octal to binary: $1 = 001$, $5 = 101$, $7 = 111$. So $001\,101\,111 = 1101111$.
2. Regroup in 4s from the right: $110 \mid 1111$. Pad: $0110 \mid 1111$.
3. Replace: $0110 = 6$, $1111 = F$.

So $(157)_8 = (6F)_{16}$, option 3. Check: $(157)_8 = 64 + 40 + 7 = 111$ and $(6F)_{16} = 96 + 15 = 111$. Option 2 just copies the digits; a digit string means a different value in each base.

---

## Memory, Words and Addresses

Lec 2 pp.19–20 peeks ahead at **memory**. Memory is a long list of cells, each with a number called its **address**. The same counting rule as before applies:

- With $k$ address bits, there are $2^k$ addresses.
- To give $N$ cells different addresses, you need $k$ bits with $2^k \ge N$.

Memory is often split into **words** of several bytes. If memory has $B$ bytes and each word is $w$ bytes, then it holds $B / w$ words.

**Example (Lec 2 p.20).** A memory of $2^{10}$ bytes with $4$-byte words holds

$$\frac{2^{10}}{4} = \frac{2^{10}}{2^2} = 2^8 = 256 \text{ words},$$

so addressing one word needs $8$ bits.

---

## Check: Memory Words

? A memory has $2^{16}$ bytes and words of $8$ bytes. How many address bits does it take to pick one word?

**Answer:** 13

**Explain:** Count the words first, then the bits needed to number them.

1. Words $=$ bytes $\div$ bytes per word $= 2^{16} \div 8$.
2. Write $8$ as $2^3$: $2^{16} \div 2^3 = 2^{13}$ words.
3. $k$ address bits give $2^k$ addresses. $2^{13}$ words need $k = 13$.

So it takes $13$ address bits.

---

## Exam Warm-up

? Convert $(110.011)_2$ to decimal, and give the decimal value.

**Answer:** 6.375

**Explain:** Add the weights of the 1 bits.

1. Left of the point, $110$ has 1s at the weights $4, 2$. Sum: $6$.
2. Right of the point, $.011$ has 1s at the weights $\frac14, \frac18$. Sum: $0.375$.
3. Add: $6 + 0.375 = 6.375$.

So $(110.011)_2 = 6.375$.

---

## Exam Warm-up

? Convert $156$ to octal by repeated division by 8.

**Answer:** 234

**Explain:** Divide by 8 until the quotient is 0, then read the remainders upwards.

1. $156 \div 8 = 19$, remainder $4$.
2. $19 \div 8 = 2$, remainder $3$.
3. $2 \div 8 = 0$, remainder $2$.

Read upwards: $156 = (234)_8$. Check: $2 \cdot 64 + 3 \cdot 8 + 4 = 128 + 24 + 4 = 156$.

---

## Exam Warm-up

? What is $(B6)_{16}$ in decimal?

**Answer:** 182

**Explain:** Multiply each digit by its weight and add.

1. $B = 11$, and its weight is $16$: $11 \cdot 16 = 176$.
2. $6$ has weight $1$: $6$.
3. Add: $176 + 6 = 182$.

So $(B6)_{16} = 182$.

---

## Exam Warm-up

? Which conversion is **wrong**?

1. $(100)_2 = 4$
2. $(17)_8 = 15$
3. $(FF)_{16} = 255$
4. $(0.1)_2 = 0.5$
5. $(10)_{16} = 10$

**Correct:** 5

**Explain:** Convert each one to decimal and compare.

1. $(100)_2 = 4$. Right.
2. $(17)_8 = 1 \cdot 8 + 7 = 15$. Right.
3. $(FF)_{16} = 15 \cdot 16 + 15 = 255$. Right.
4. $(0.1)_2 = 2^{-1} = 0.5$. Right.
5. $(10)_{16} = 1 \cdot 16 + 0 = 16$, not $10$. **Wrong.**

So option 5 is the wrong conversion. "10" in any base $R$ means $R$, not ten.

---

## Wrap-Up

| Task | Method |
|---|---|
| values from $n$ bits | $2^n$ |
| bits for $M$ values | smallest $n$ with $2^n \ge M$ |
| base $R$ → decimal | add digit $\times R^{i}$; positions $\dots, 2, 1, 0 . -1, -2, \dots$ |
| decimal whole part → base $R$ | divide by $R$ repeatedly; read remainders **upwards** |
| decimal fraction → base $R$ | multiply by $R$ repeatedly; read whole parts **downwards** |
| binary ↔ octal | 3 bits per digit, grouped from the point |
| binary ↔ hex | 4 bits per digit, grouped from the point |
| words in memory | bytes ÷ bytes per word; address bits $= \log_2(\text{words})$ |

Next up: **Number Systems, Part 2**, which shows how computers store negative numbers.

---

## Final Check

? Convert $(2E.C)_{16}$ to decimal.

**Answer:** 46.75

**Explain:** Multiply each digit by its weight and add.

1. Whole part: $E = 14$, so $2 \cdot 16 + 14 \cdot 1 = 32 + 14 = 46$.
2. Fraction part: $C = 12$, with weight $\frac{1}{16}$: $\frac{12}{16} = 0.75$.
3. Add: $46 + 0.75 = 46.75$.

So $(2E.C)_{16} = 46.75$.

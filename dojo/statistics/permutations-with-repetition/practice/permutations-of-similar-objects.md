:: id=permutations-of-similar-objects-01 kp=permutations-of-similar-objects d=1 section=permutations-of-similar-objects-sec1
? How many distinct permutations can be formed using all the letters of the word MODEM?

**Answer:** 60

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** We rearrange all $5$ letters, but a repeated letter makes some arrangements look the same, so we divide $5!$ by the factorial of each repeat count.
**Step:** Tally the letters: M appears $2$ times, and O, D, E appear once each. The counts $2 + 1 + 1 + 1$ add up to $5$.
**Step:** Apply the formula:

$$\frac{5!}{2!} = \frac{120}{2} = 60.$$
**Step:** There are $60$ distinct permutations. We divide by $2!$ because swapping the two M's changes nothing.

---

:: id=permutations-of-similar-objects-02 kp=permutations-of-similar-objects d=1 section=permutations-of-similar-objects-sec1
? How many distinct permutations can be formed using all the letters of the word LOOP?

**Answer:** 12

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** The word has $N = 4$ letters, and the letter O is repeated, so some arrangements are identical.
**Step:** Tally: O appears twice, L once, P once. Check that $2 + 1 + 1 = 4$.
**Step:** Divide the total orderings by the ways to swap the O's:

$$\frac{4!}{2!} = \frac{24}{2} = 12.$$
**Step:** There are $12$ distinct permutations.

---

:: id=permutations-of-similar-objects-03 kp=permutations-of-similar-objects d=1 section=permutations-of-similar-objects-sec1
? How many distinct permutations can be formed using all the letters of the word BATTERY?

**Answer:** 2520

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** BATTERY has $N = 7$ letters. We check for repeats so we know what to divide by.
**Step:** The letter T appears twice. B, A, E, R, Y appear once each. The counts add up: $2 + 5 \cdot 1 = 7$.
**Step:** The number of distinct permutations is

$$\frac{7!}{2!} = \frac{5040}{2} = 2520.$$
**Step:** So there are $2520$ distinct permutations.

---

:: id=permutations-of-similar-objects-04 kp=permutations-of-similar-objects d=1 section=permutations-of-similar-objects-sec1
? How many distinct permutations can be formed using all the letters of the word BUFFER?

**Answer:** 360

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** The word BUFFER has $N = 6$ letters, so $6!$ would count every ordering if all letters were different. They are not all different.
**Step:** F appears twice, and B, U, E, R each appear once. Swapping the two F's gives an identical word, so we divide by $2!$.
**Step:** Compute:

$$\frac{6!}{2!} = \frac{720}{2} = 360.$$
**Step:** There are $360$ distinct permutations.

---

:: id=permutations-of-similar-objects-05 kp=permutations-of-similar-objects d=1 section=permutations-of-similar-objects-sec2
? How many distinct permutations can be formed using the following characters?

$$8,\quad k,\quad 8,\quad 5,\quad k,\quad k$$

**Answer:** 60

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** There are $N = 6$ characters, and two of them repeat, so the denominator will have two factorials.
**Step:** Tally: the digit $8$ appears $2$ times, the letter $k$ appears $3$ times, and the digit $5$ appears once. Check: $2 + 3 + 1 = 6$.
**Step:** Divide $6!$ by the factorial of each count:

$$\frac{6!}{2!\,3!\,1!} = \frac{720}{2 \cdot 6 \cdot 1} = \frac{720}{12} = 60.$$
**Step:** There are $60$ distinct permutations.

---

:: id=permutations-of-similar-objects-06 kp=permutations-of-similar-objects d=1 section=permutations-of-similar-objects-sec2
? How many distinct 5-digit numbers can be formed using all of the digits $4, 4, 4, 2, 2$?

**Answer:** 10

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** Each number is an arrangement of the five given digits, with two kinds of digit repeated. So we use the formula with $N = 5$.
**Step:** The digit $4$ appears $3$ times and the digit $2$ appears $2$ times. Check: $3 + 2 = 5$.
**Step:** Compute:

$$\frac{5!}{3!\,2!} = \frac{120}{6 \cdot 2} = \frac{120}{12} = 10.$$
**Step:** There are $10$ distinct numbers. (This is the same as choosing which $2$ of the $5$ positions hold the digit $2$.)

---

:: id=permutations-of-similar-objects-07 kp=permutations-of-similar-objects d=2 section=permutations-of-similar-objects-sec2
? How many distinct 9-digit numbers can be formed using all of the digits $5, 2, 5, 8, 2, 5, 0, 0, 8$?

**Answer:** 7560

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** There are $N = 9$ digits, and several of them repeat. Start by tallying each digit.
**Step:** The digit $5$ appears $3$ times, and each of $2$, $8$ and $0$ appears $2$ times. Check: $3 + 2 + 2 + 2 = 9$.
**Step:** Put $9!$ on top and the factorial of each count on the bottom:

$$\frac{9!}{3!\,2!\,2!\,2!} = \frac{362\,880}{6 \cdot 2 \cdot 2 \cdot 2} = \frac{362\,880}{48}.$$
**Step:** Dividing, $362\,880 / 48 = 7560$. There are $7560$ distinct numbers.

---

:: id=permutations-of-similar-objects-08 kp=permutations-of-similar-objects d=2 section=permutations-of-similar-objects-sec3
? A shipping crate must be loaded with $5$ sensors, $3$ cables and $2$ chargers, one item at a time. Items of the same kind are identical. In how many different sequences can the $10$ items be loaded?

**Answer:** 2520

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** A loading sequence is an arrangement of all $N = 10$ items. Items of one kind are interchangeable, so swapping two sensors gives the same sequence.
**Step:** The repeat counts are $5$, $3$ and $2$, and $5 + 3 + 2 = 10$, so there are no other items.
**Step:** Apply the formula and cancel the $5!$:

$$\frac{10!}{5!\,3!\,2!} = \frac{10 \cdot 9 \cdot 8 \cdot 7 \cdot 6}{3! \cdot 2!} = \frac{30\,240}{12}.$$
**Step:** Dividing, $30\,240 / 12 = 2520$ different sequences.

---

:: id=permutations-of-similar-objects-09 kp=permutations-of-similar-objects d=2 section=permutations-of-similar-objects-sec1
? How many distinct permutations can be formed using all the letters of the word ANTENNA?

**Answer:** 420

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** ANTENNA has $N = 7$ letters, and two letters repeat. Tally them first.
**Step:** N appears $3$ times, A appears $2$ times, and T and E appear once each. Check: $3 + 2 + 1 + 1 = 7$.
**Step:** The formula gives

$$\frac{7!}{3!\,2!} = \frac{5040}{6 \cdot 2} = \frac{5040}{12}.$$
**Step:** So there are $420$ distinct permutations.

---

:: id=permutations-of-similar-objects-10 kp=permutations-of-similar-objects d=2 section=permutations-of-similar-objects-sec2
? How many distinct permutations can be formed using the following characters?

$$7,\quad B,\quad 7,\quad B,\quad 7,\quad B,\quad 2$$

**Answer:** 140

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** There are $N = 7$ characters with two repeated kinds, so we need the count of each kind.
**Step:** The digit $7$ appears $3$ times, the letter $B$ appears $3$ times, and the digit $2$ appears once. Check: $3 + 3 + 1 = 7$.
**Step:** Compute:

$$\frac{7!}{3!\,3!\,1!} = \frac{5040}{36} = 140.$$
**Step:** There are $140$ distinct permutations. We can check by listing: place the $2$ in one of $7$ positions, then choose which $3$ of the other $6$ slots hold the 7s, which is $7 \times 20 = 140$.

---

:: id=permutations-of-similar-objects-11 kp=permutations-of-similar-objects d=3 section=permutations-of-similar-objects-sec2
? A 9-digit code uses the digit $1$ four times, the digit $2$ three times and the digit $3$ twice. Fill in the setup for the number of distinct codes.

**Template:** $\dfrac{\blank{9}!}{\blank{4}!\,\blank{3}!\,\blank{2}!}$

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** A code is an arrangement of all the digits, with identical digits interchangeable. So we divide $N!$ by the factorial of each repeat count.
**Step:** The total number of digits is $N = 4 + 3 + 2 = 9$, which goes in the numerator.
**Step:** The denominator has one factorial per kind of digit: $4!$ for the 1s, $3!$ for the 2s and $2!$ for the 3s.
**Step:** Evaluate to see the count:

$$\frac{9!}{4!\,3!\,2!} = \frac{362\,880}{24 \cdot 6 \cdot 2} = \frac{362\,880}{288} = 1260.$$
**Step:** There are $1260$ distinct codes.

---

:: id=permutations-of-similar-objects-12 kp=permutations-of-similar-objects d=3 section=permutations-of-similar-objects-sec3
? A signal tower shows $8$ flags in a row: $4$ red, $3$ blue and $1$ yellow. Flags of the same colour are identical. Fill in the setup for the number of distinct flag rows, listing the repeat counts from largest to smallest.

**Template:** $\dfrac{\blank{8}!}{\blank{4}!\,\blank{3}!\,\blank{1}!}$

**Solution:**
**Step:** A row of flags is an arrangement of all $N = 8$ flags, where flags of one colour are interchangeable. That gives the formula $\dfrac{N!}{m_1!\,m_2!\,m_3!}$.
**Step:** The numerator is $8!$. In the denominator we write one factorial for each colour: red $4!$, blue $3!$ and yellow $1!$.
**Step:** The counts add up to the total: $4 + 3 + 1 = 8$, which confirms we have not missed a flag.
**Step:** The number of rows is

$$\frac{8!}{4!\,3!\,1!} = \frac{40\,320}{24 \cdot 6} = \frac{40\,320}{144} = 280.$$

---

:: id=permutations-of-similar-objects-13 kp=permutations-of-similar-objects d=3 section=permutations-of-similar-objects-sec1
? How many distinct permutations can be formed using all the letters of the word TOLERANCE?

**Answer:** 181440

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** TOLERANCE has $N = 9$ letters. We look for repeats before choosing the formula.
**Step:** E appears twice, and T, O, L, R, A, N, C appear once each. Check: $2 + 7 = 9$.
**Step:** Dividing $9!$ by $2!$ for the repeated E:

$$\frac{9!}{2!} = \frac{362\,880}{2}.$$
**Step:** So there are $181\,440$ distinct permutations. The answer is half of $9!$, because swapping the two E's pairs the arrangements up.

---

:: id=permutations-of-similar-objects-14 kp=permutations-of-similar-objects d=3 section=permutations-of-similar-objects-sec2
? A 10-bit string has exactly $4$ ones and $6$ zeros. How many different bit strings are there?

**Answer:** 210

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** A bit string is an arrangement of $N = 10$ symbols, of which $4$ are identical ones and $6$ are identical zeros. Swapping two ones, or two zeros, gives the same string.
**Step:** Divide $10!$ by the factorials of the two counts:

$$\frac{10!}{4!\,6!}.$$
**Step:** Write $10! = 10 \cdot 9 \cdot 8 \cdot 7 \cdot 6!$ and cancel the $6!$. Then

$$\frac{10 \cdot 9 \cdot 8 \cdot 7}{4!} = \frac{5040}{24} = 210.$$
**Step:** There are $210$ strings. Two kinds of object are a special case of the multinomial formula, and it matches choosing which $4$ of the $10$ positions hold ones.

---

:: id=permutations-of-similar-objects-15 kp=permutations-of-similar-objects d=4 section=permutations-of-similar-objects-sec2
? How many distinct permutations can be formed using all the letters of the word MISSISSIPPI?

**Answer:** 34650

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** MISSISSIPPI has $N = 11$ letters, with several repeated, so we tally every letter carefully.
**Step:** I appears $4$ times, S appears $4$ times, P appears $2$ times and M appears once. Check: $4 + 4 + 2 + 1 = 11$.
**Step:** Put the factorials in the denominator:

$$\frac{11!}{4!\,4!\,2!\,1!} = \frac{39\,916\,800}{24 \cdot 24 \cdot 2}.$$
**Step:** The denominator is $24 \cdot 24 \cdot 2 = 1152$.
**Step:** Dividing, $39\,916\,800 / 1152 = 34\,650$ distinct permutations.

---

:: id=permutations-of-similar-objects-16 kp=permutations-of-similar-objects d=4 section=permutations-of-similar-objects-sec3
? A warehouse shelf will hold $15$ boxes in a row: $6$ boxes of type X, $4$ of type Y, $3$ of type Z and $2$ of type W. Boxes of the same type are identical. How many different rows are possible?

**Answer:** 6306300

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** A row is an arrangement of all $N = 15$ boxes, and boxes of one type are interchangeable. So we need $\dfrac{N!}{m_1!\,m_2!\,m_3!\,m_4!}$.
**Step:** The counts are $6$, $4$, $3$ and $2$, and $6 + 4 + 3 + 2 = 15$.
**Step:** Cancel the largest factorial first, $6!$, to keep the numbers small:

$$\frac{15!}{6!\,4!\,3!\,2!} = \frac{15 \cdot 14 \cdot 13 \cdot 12 \cdot 11 \cdot 10 \cdot 9 \cdot 8 \cdot 7}{4!\,3!\,2!}.$$
**Step:** Multiplying the nine factors on top gives $1\,816\,214\,400$, and the denominator is $4!\,3!\,2! = 24 \cdot 6 \cdot 2 = 288$.
**Step:** Dividing, $1\,816\,214\,400 / 288 = 6\,306\,300$ rows.

---

:: id=permutations-of-similar-objects-17 kp=permutations-of-similar-objects d=5 section=permutations-of-similar-objects-sec3
? A log of $12$ events contains $5$ warnings, $4$ errors, $2$ alerts and $1$ crash. Events of the same kind are identical. In how many different orders can the log read?

**Answer:** 83160

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** The log is an arrangement of all $N = 12$ events, and events of one kind cannot be told apart. This is the multinomial formula with four kinds.
**Step:** The counts are $5$, $4$, $2$ and $1$. Check: $5 + 4 + 2 + 1 = 12$, so every event is accounted for.
**Step:** Set up the fraction:

$$\frac{12!}{5!\,4!\,2!\,1!}.$$
**Step:** The denominator is $120 \cdot 24 \cdot 2 \cdot 1 = 5760$, and $12! = 479\,001\,600$.
**Step:** Divide: $479\,001\,600 / 5760 = 83\,160$. There are $83\,160$ different orders. A sanity check on size: it must be far below $12!$ because so many events are interchangeable.

---

:: id=permutations-of-similar-objects-18 kp=permutations-of-similar-objects d=4 section=permutations-of-similar-objects-sec2
? How many distinct permutations can be formed using all the letters of the word STATISTICS?

**Answer:** 50400

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** STATISTICS has $N = 10$ letters. Tally each letter before using the formula.
**Step:** S appears $3$ times, T appears $3$ times, I appears $2$ times, and A and C appear once each. Check: $3 + 3 + 2 + 1 + 1 = 10$.
**Step:** The number of distinct permutations is

$$\frac{10!}{3!\,3!\,2!\,1!\,1!} = \frac{3\,628\,800}{6 \cdot 6 \cdot 2}.$$
**Step:** The denominator is $72$, and $3\,628\,800 / 72 = 50\,400$.
**Step:** There are $50\,400$ distinct permutations.

---

:: id=permutations-of-similar-objects-19 kp=permutations-of-similar-objects d=3 section=permutations-of-similar-objects-sec3
? A string of $9$ indicator beads has $4$ red, $3$ blue and $2$ green beads. Beads of the same colour are identical. How many different strings can be made?

**Answer:** 1260

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** We arrange all $N = 9$ beads, and swapping two beads of the same colour changes nothing, so plain $9!$ would overcount.
**Step:** The counts are $4$, $3$ and $2$, and $4 + 3 + 2 = 9$, so every bead is accounted for. The fraction is $\dfrac{9!}{4!\,3!\,2!}$.
**Step:** The denominator is $24 \cdot 6 \cdot 2 = 288$, and $9! = 362\,880$. Dividing, $362\,880 / 288 = 1260$ different strings.

---

:: id=permutations-of-similar-objects-20 kp=permutations-of-similar-objects d=4 section=permutations-of-similar-objects-sec3
? A signal mast shows $10$ flags in a column: $3$ of type A, $3$ of type B, $2$ of type C and $2$ of type D. Flags of the same type are identical. How many different signals can be shown?

**Answer:** 25200

**Solution:**
**Step:** Recall the count of distinguishable arrangements when some objects are identical. If there are $N$ objects in total, with $m_1$ of one kind, $m_2$ of another, and so on, then
$$\frac{N!}{m_1!\,m_2!\,m_3!\cdots}.$$
**Step:** A signal is an arrangement of all $N = 10$ flags, with four kinds of identical flags. Check the counts first: $3 + 3 + 2 + 2 = 10$.
**Step:** Every repeated kind gets its own factorial in the denominator, so the count is $\dfrac{10!}{3!\,3!\,2!\,2!}$.
**Step:** The denominator is $6 \cdot 6 \cdot 2 \cdot 2 = 144$, and $10! = 3\,628\,800$.
**Step:** Dividing, $3\,628\,800 / 144 = 25\,200$ signals. Using only one $3!$ and one $2!$ would be a common slip: each kind of flag needs its own factor.

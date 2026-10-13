:: id=permutations-01 kp=ordering-objects d=1 section=ordering-objects-sec1
? Three different test signals are applied to a sensor one after another. In how many different orders can the three signals be applied?

**Answer:** 6

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** All $3$ different signals are used, and a different order is a different arrangement, so the answer is $3!$. The first signal can be any of $3$, the second any of the $2$ left, and the last is the $1$ left.
**Step:** Multiply the choices:

$$3! = 3 \times 2 \times 1 = 6.$$
**Step:** There are $6$ orders. For this few signals we can also list them to confirm: ABC, ACB, BAC, BCA, CAB, CBA.

---

:: id=permutations-02 kp=ordering-objects d=2 section=ordering-objects-sec1
? Ten circuit boards are queued for testing, and they are tested one at a time. In how many different orders can the ten boards be tested?

**Answer:** 3628800

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** All $10$ different boards are used and order matters, so we want the number of arrangements of $n = 10$ different objects: $n!$.
**Step:** The first test can be any of $10$ boards, the second any of the $9$ left, and so on down to $1$:

$$10! = 10 \times 9 \times 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1.$$
**Step:** Multiplying out gives $10! = 3\,628\,800$. Factorials grow very fast, which is why listing the orders by hand is hopeless.

---

:: id=permutations-03 kp=ordering-objects d=1 section=ordering-objects-sec2
? How many permutations are there of all the letters in the word MICROWAVE?

**Answer:** 362880

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** We rearrange all the letters, and order matters. First check for repeats: M, I, C, R, O, W, A, V, E are all different, so every rearrangement is a different permutation.
**Step:** The word has $n = 9$ letters, so the number of permutations is $9!$.
**Step:** Computing, $9! = 9 \times 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 362\,880$.

---

:: id=permutations-12 kp=ordering-objects d=3 section=ordering-objects-sec1
? A rack has $5$ pairs of connectors. Each pair always stays together, and the order of the two connectors inside a pair is fixed. In how many different ways can the $5$ pairs be arranged along the rack?

**Answer:** 120

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways, and that objects forced to stay together can be treated as a single object.
**Step:** Because each pair stays together and its inside order is fixed, we can treat each pair as one object. The question becomes: in how many orders can $5$ different objects be arranged?
**Step:** Arranging $n = 5$ different objects in a row gives $n!$: the first position can hold any of $5$ pairs, the next any of $4$, and so on.
**Step:** Multiply:

$$5! = 5 \times 4 \times 3 \times 2 \times 1 = 120.$$
**Step:** There are $120$ arrangements. The inside order of each pair does not add anything, because it is fixed.

---

:: id=permutations-17 kp=ordering-objects d=5 section=ordering-objects-sec1
? A technician must inspect all $4$ stations on line A and all $5$ stations on line B. The technician finishes line A completely before starting line B, and may visit the stations within each line in any order. How many different inspection routes are there?

**Answer:** 2880

**Solution:**
**Step:** Recall the rule of product for stages done one after another, and the count of orderings of $n$ different objects:
$$\text{total} = m_1 \times m_2, \qquad n! = n(n-1)\cdots 2 \cdot 1.$$
**Step:** The route has two stages: first an order of the $4$ stations of line A, and *then* an order of the $5$ stations of line B. The stages are independent, so we count each stage and multiply (rule of product).
**Step:** Line A: all $4$ different stations are arranged in order, so there are $4! = 24$ orders.
**Step:** Line B: all $5$ different stations are arranged in order, so there are $5! = 120$ orders.
**Step:** Every order for line A can be followed by every order for line B, so

$$4! \times 5! = 24 \times 120 = 2880.$$
**Step:** There are $2880$ routes. Note that it is not $9!$: that would also count routes that mix the two lines, which the technician does not do.

---

:: id=ordering-objects-01 kp=ordering-objects d=1 section=ordering-objects-sec1
? Four different trays are stacked one on top of another. In how many different orders can they be stacked?

**Answer:** 24

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** All $4$ trays are used and a different order gives a different stack, so the answer is $4!$.
**Step:** The bottom position can take any of $4$ trays, the next any of the $3$ left, then $2$, then $1$: $4! = 4 \times 3 \times 2 \times 1 = 24$.

---

:: id=ordering-objects-02 kp=ordering-objects d=1 section=ordering-objects-sec1
? Five runners finish a race, and no two finish at the same time. In how many different orders can they finish?

**Answer:** 120

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** A finishing order is an arrangement of all $5$ different runners, so we want $5!$.
**Step:** First place can be any of $5$ runners, second any of the $4$ left, and so on: $5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$.

---

:: id=ordering-objects-03 kp=ordering-objects d=2 section=ordering-objects-sec1
? Eight speakers are due to talk at a conference, one after another. The organiser draws their names at random to set the order. In how many possible orders can the speakers be called?

**Answer:** 40320

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** Every speaker talks exactly once, and a different order is a different programme. So we are arranging all $n = 8$ different speakers: the answer is $8!$.
**Step:** The first slot can go to any of $8$ speakers, the second to any of the $7$ left, and so on down to $1$.
**Step:** $8! = 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 40\,320$. Drawing names at random does not change the count: it just picks one of these $40\,320$ orders.

---

:: id=ordering-objects-04 kp=ordering-objects d=2 section=ordering-objects-sec1
? A drawer holds $6$ pairs of gloves. Each pair always stays together, and the order of the two gloves inside a pair is fixed. In how many different ways can the $6$ pairs be lined up?

**Answer:** 720

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways, and that objects forced to stay together can be treated as a single object.
**Step:** Each pair moves as one block and its inside order never changes, so each pair counts as one object. We are arranging $6$ different objects.
**Step:** $6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720$, so there are $720$ ways to line up the pairs.

---

:: id=ordering-objects-05 kp=ordering-objects d=3 section=ordering-objects-sec1
? A playlist contains $9$ different songs, and each song plays exactly once. In how many different orders can the playlist play?

**Answer:** 362880

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** Every song is used once and order matters, so this is an arrangement of all $n = 9$ different songs.
**Step:** The first song can be any of $9$, the second any of the $8$ left, and so on: $9! = 9 \times 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1$.
**Step:** Multiply in steps to keep the arithmetic safe: $9 \times 8 = 72$, $72 \times 7 = 504$, $504 \times 6 = 3024$, $3024 \times 5 = 15\,120$, $15\,120 \times 4 = 60\,480$, and $60\,480 \times 3 \times 2 = 362\,880$.

---

:: id=ordering-objects-06 kp=ordering-objects d=3 section=ordering-objects-sec1
? A stand holds $7$ pairs of wheels. Each pair always stays together, and the order of the two wheels inside a pair is fixed. In how many different ways can the $7$ pairs be arranged on the stand?

**Answer:** 5040

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways, and that objects forced to stay together can be treated as a single object.
**Step:** A pair never splits and its inside order is fixed, so each pair behaves like one object. There are $7$ such objects, not $14$ wheels.
**Step:** The number of arrangements of $7$ different objects is $7!$.
**Step:** $7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040$. Counting the $14$ wheels separately would give $14!$, which counts orders that split the pairs.

---

:: id=ordering-objects-07 kp=ordering-objects d=4 section=ordering-objects-sec1
? A manager reviews $3$ different reports from team Red and $4$ different reports from team Blue. All of Red's reports are read before any of Blue's, but within each team the reports may be read in any order. In how many different orders can the $7$ reports be read?

**Answer:** 144

**Solution:**
**Step:** Recall the rule of product for stages done one after another, and the count of orderings of $n$ different objects:
$$\text{total} = m_1 \times m_2, \qquad n! = n(n-1)\cdots 2 \cdot 1.$$
**Step:** The reading has two stages: first an order of Red's $3$ reports, then an order of Blue's $4$. Every Red order can be followed by every Blue order, so we count each stage and multiply.
**Step:** Red's reports can be ordered in $3! = 6$ ways.
**Step:** Blue's reports can be ordered in $4! = 24$ ways.
**Step:** The total is $3! \times 4! = 6 \times 24 = 144$. It is much smaller than $7! = 5040$, because $7!$ also counts orders that mix the two teams.

---

:: id=ordering-objects-08 kp=ordering-objects d=4 section=ordering-objects-sec1
? A shelf holds $4$ sets of manuals and $2$ single loose manuals. Each set always stays together, and the order of the manuals inside a set is fixed. The two loose manuals are different from each other and from the sets. In how many different ways can the shelf be arranged?

**Answer:** 720

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways, and that objects forced to stay together can be treated as a single object.
**Step:** Each set moves as one block with a fixed inside order, so each set counts as one object. The loose manuals are objects too.
**Step:** That gives $4 + 2 = 6$ different objects to arrange along the shelf.
**Step:** The number of arrangements is $6! = 720$. The trap is to count each manual inside a set separately; that would let a set split up, which the problem forbids.

---

:: id=ordering-objects-09 kp=ordering-objects d=1 section=ordering-objects-sec2
? How many permutations are there of all the letters in the word CABLE?

**Answer:** 120

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** The letters C, A, B, L, E are all different, so every rearrangement is a different permutation.
**Step:** The word has $5$ letters, so there are $5! = 120$ permutations.

---

:: id=ordering-objects-10 kp=ordering-objects d=2 section=ordering-objects-sec2
? How many permutations are there of all the letters in the word PLANET?

**Answer:** 720

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** Check for repeated letters first: P, L, A, N, E, T are all different, so we can use $n!$.
**Step:** With $n = 6$ letters, the number of permutations is $6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720$.

---

:: id=ordering-objects-11 kp=ordering-objects d=2 section=ordering-objects-sec2
? How many permutations are there of all the letters in the word MONARCH?

**Answer:** 5040

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** The letters M, O, N, A, R, C, H are all different, so every rearrangement counts once.
**Step:** The word has $n = 7$ letters, so there are $7! = 5040$ permutations.

---

:: id=ordering-objects-12 kp=ordering-objects d=3 section=ordering-objects-sec2
? How many permutations are there of all the letters in the word COMPUTER?

**Answer:** 40320

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** Check every letter for a repeat before using $n!$: C, O, M, P, U, T, E, R. No letter appears twice.
**Step:** The word has $n = 8$ letters, so the number of permutations is $8!$.
**Step:** $8! = 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 40\,320$.

---

:: id=ordering-objects-13 kp=ordering-objects d=3 section=ordering-objects-sec2
? How many permutations are there of all the letters in the word BLACKSMITH?

**Answer:** 3628800

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** Check for repeats letter by letter: B, L, A, C, K, S, M, I, T, H. All ten letters are different.
**Step:** So the number of permutations is $10!$, with $10$ choices for the first letter, $9$ for the second, and so on.
**Step:** $10! = 10 \times 9! = 10 \times 362\,880 = 3\,628\,800$.

---

:: id=ordering-objects-14 kp=ordering-objects d=3 section=ordering-objects-sec2
? How many permutations are there of all the letters in the word ALGORITHM?

**Answer:** 362880

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** List the letters to check for repeats: A, L, G, O, R, I, T, H, M. There are $9$ letters and none appears twice.
**Step:** So every rearrangement is different, and the count is $9!$.
**Step:** $9! = 9 \times 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 362\,880$.

---

:: id=ordering-objects-15 kp=ordering-objects d=4 section=ordering-objects-sec1
? Seven different sensors are mounted in a row, but the reference sensor must go at the right-hand end. In how many different ways can the row be mounted?

**Answer:** 720

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways: $n$ choices for the first position, $n - 1$ for the second, and so on down to $1$ for the last.
**Step:** The reference sensor has only one allowed position, so there is just $1$ way to place it. Place it first.
**Step:** That leaves $6$ different sensors for the $6$ remaining positions, and they can go in any order.
**Step:** By the rule of product the count is $1 \times 6! = 720$. It is not $7! = 5040$, because most of those orders put the reference sensor somewhere other than the end.

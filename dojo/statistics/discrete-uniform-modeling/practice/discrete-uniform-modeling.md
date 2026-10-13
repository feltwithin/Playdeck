:: id=discrete-uniform-21 kp=discrete-uniform-modeling d=1 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. The number shown by a fair $20$-sided die labelled $1$ to $20$.

II. The weight, in grams, of a randomly chosen chip.

III. The number of cars that pass a junction in one hour.

1. II only
2. III only
3. I only
4. I and II only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the definition. $X$ is **discrete uniform** on a set $S$ when $S$ has finitely many values and each is equally likely, so
$$P(X = x) = \frac{1}{|S|} \quad\text{for every } x \in S.$$
**Step:** A discrete uniform model needs two things: finitely many values, and every value equally likely.
**Step:** Statement I: there are $20$ faces and the die is fair, so both conditions hold. It is uniform.
**Step:** Statement II: a weight can be any real number in an interval, so its values cannot be listed. It is not uniform.
**Step:** Statement III: a count of cars has no fixed upper limit, and small counts are far more likely than very large ones. It is not uniform. So only I qualifies: option 3.

---

:: id=discrete-uniform-22 kp=discrete-uniform-modeling d=2 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. The colour of a ball drawn at random from a bag with $5$ red balls and $1$ blue ball.

II. The number printed on a card drawn at random from a deck numbered $1$ to $52$.

III. The number of heads in $10$ flips of a fair coin.

1. I only
2. III only
3. I and III only
4. II only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the definition. $X$ is **discrete uniform** on a set $S$ when $S$ has finitely many values and each is equally likely, so
$$P(X = x) = \frac{1}{|S|} \quad\text{for every } x \in S.$$
**Step:** For each statement we ask whether the values are finite and equally likely.
**Step:** Statement I: there are only two colours, but red is $5$ times as likely as blue, so they are not equally likely. Not uniform.
**Step:** Statement II: the $52$ cards are equally likely to be drawn, so each number has probability $\tfrac{1}{52}$. Uniform.
**Step:** Statement III: the number of heads is finite, but $5$ heads is much more likely than $0$ heads. Not uniform. Only II qualifies: option 4.

---

:: id=discrete-uniform-23 kp=discrete-uniform-modeling d=3 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. The sector number obtained when a spinner stops on one of $12$ equal sectors numbered $1$ to $12$.

II. The number of the first flip of a fair coin that shows heads.

III. The reading of a $6$-bit counter that is equally likely to hold any value from $0$ to $63$.

1. I only
2. II only
3. III only
4. II and III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Recall the definition. $X$ is **discrete uniform** on a set $S$ when $S$ has finitely many values and each is equally likely, so
$$P(X = x) = \frac{1}{|S|} \quad\text{for every } x \in S.$$
**Step:** We test each statement for a finite set of values with equal probabilities.
**Step:** Statement I: $12$ equal sectors give $12$ equally likely values. Uniform.
**Step:** Statement II: the first head could come on flip $1, 2, 3, \dots$ with no upper limit, and flip $1$ (probability $\tfrac12$) is far more likely than flip $10$. Not uniform.
**Step:** Statement III: $64$ values, each equally likely by assumption. Uniform.
**Step:** The statements that qualify are I and III, which is option 5. Statement II fails both tests, which is the usual trap with "number of the first success".

---

:: id=discrete-uniform-24 kp=discrete-uniform-modeling d=4 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. The larger of the two numbers shown by two fair dice.

II. The number of the stored record, from $1$ to $500$, that a fair random pick selects.

III. The number of defective units in a lot of $100$ when each unit is defective with probability $0.02$.

1. II only and III only
2. II only
3. I only
4. I and II only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** Recall the definition. $X$ is **discrete uniform** on a set $S$ when $S$ has finitely many values and each is equally likely, so
$$P(X = x) = \frac{1}{|S|} \quad\text{for every } x \in S.$$
**Step:** The test for each statement is: finitely many values, all equally likely.
**Step:** Statement I: the larger of two dice takes values $1$ to $6$, but the value $6$ can happen in $11$ of the $36$ outcomes and the value $1$ in only $1$. The values are not equally likely. Not uniform.
**Step:** Statement II: $500$ records and a fair pick, so each has probability $\tfrac{1}{500}$. Uniform.
**Step:** Statement III: with a $2\%$ defect rate, $0$ or $1$ defective unit is far more likely than $30$. Not uniform.
**Step:** Only II qualifies, so the answer is "II only", option 2.

---

:: id=discrete-uniform-25 kp=discrete-uniform-modeling d=2 section=discrete-uniform-modeling-sec2
? A contestant picks a box at random from boxes numbered $1$ to $30$. What is the probability that the number is at least $22$?

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** Let $X$ be the box number. All boxes are equally likely, so $X \sim U\{1, 2, \dots, 30\}$ and $|S| = 30$.
**Step:** "At least $22$" is $X \ge 22$, and $22$ is included. The boxes that fit are $22, 23, \dots, 30$, which is $30 - 22 + 1 = 9$ boxes.
**Step:** $P(X \ge 22) = \dfrac{9}{30} = \dfrac{3}{10}$.

---

:: id=discrete-uniform-26 kp=discrete-uniform-modeling d=2 section=discrete-uniform-modeling-sec2
? A stress test generates between $40$ and $95$ requests per second, inclusive, and every whole number in that range is equally likely. What is the probability of fewer than $60$ requests per second?

**Answer:** \frac{5}{14}

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** Let $X$ be the number of requests. Then $X \sim U\{40, 41, \dots, 95\}$, with $|S| = 95 - 40 + 1 = 56$.
**Step:** "Fewer than $60$" is $X < 60$, which leaves out $60$. The values are $40, 41, \dots, 59$, which is $59 - 40 + 1 = 20$ values.
**Step:** $P(X < 60) = \dfrac{20}{56} = \dfrac{5}{14}$. We reduced the fraction by dividing top and bottom by $4$.

---

:: id=discrete-uniform-27 kp=discrete-uniform-modeling d=3 section=discrete-uniform-modeling-sec2
? Wafers in a lot are numbered $101$ to $160$ and one is chosen at random. What is the probability that its number is at least $145$?

**Answer:** \frac{4}{15}

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** Let $X$ be the wafer number, so $X \sim U\{101, 102, \dots, 160\}$. Each wafer is equally likely.
**Step:** The number of wafers is $|S| = 160 - 101 + 1 = 60$. The labels start at $101$, but the count is only $60$.
**Step:** The wafers with $X \ge 145$ are $145, \dots, 160$, which is $160 - 145 + 1 = 16$ wafers.
**Step:** $P(X \ge 145) = \dfrac{16}{60} = \dfrac{4}{15}$.

---

:: id=discrete-uniform-28 kp=discrete-uniform-modeling d=4 section=discrete-uniform-modeling-sec2
? A retry delay, in whole milliseconds, is chosen so that every value from $150$ to $349$ inclusive is equally likely. What is the probability that the delay is between $200$ ms and $250$ ms, inclusive? Give a decimal.

**Answer:** 0.255

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** Let $X$ be the delay, so $X \sim U\{150, 151, \dots, 349\}$ with $|S| = 349 - 150 + 1 = 200$.
**Step:** "Between $200$ and $250$, inclusive" means $200 \le X \le 250$, so both ends count.
**Step:** The values are $200, 201, \dots, 250$, which is $250 - 200 + 1 = 51$ values. The $+1$ matters here: using $250 - 200 = 50$ gives the wrong answer.
**Step:** $P(200 \le X \le 250) = \dfrac{51}{200} = 0.255$.

---

:: id=discrete-uniform-29 kp=discrete-uniform-modeling d=4 section=discrete-uniform-modeling-sec2
? A signed $7$-bit offset is equally likely to be any integer from $-64$ to $63$. What is the probability that the offset is less than $-20$?

**Answer:** \frac{11}{32}

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** Let $X$ be the offset, so $X \sim U\{-64, -63, \dots, 63\}$.
**Step:** The count is $|S| = 63 - (-64) + 1 = 128$, which is $2^7$ as expected for $7$ bits.
**Step:** "Less than $-20$" leaves out $-20$, so the values run from $-64$ up to $-21$. That is $-21 - (-64) + 1 = 44$ values.
**Step:** $P(X < -20) = \dfrac{44}{128} = \dfrac{11}{32}$.

---

:: id=discrete-uniform-30 kp=discrete-uniform-modeling d=4 section=discrete-uniform-modeling-sec2
? Each day of a $365$-day year is equally likely to be picked for a maintenance test, numbered $1$ to $365$. What is the probability that the day number is from $60$ to $151$, inclusive?

**Answer:** \frac{92}{365}

**Solution:**
**Step:** Recall how to find a probability for a discrete uniform variable on a set $S$:
$$P(X \in A) = \frac{|A|}{|S|}, \qquad |S| = b - a + 1 \text{ for the consecutive integers } a, \dots, b.$$
**Step:** Let $X$ be the day number, so $X \sim U\{1, 2, \dots, 365\}$ with $|S| = 365$.
**Step:** "From $60$ to $151$, inclusive" means $60 \le X \le 151$, and both ends count.
**Step:** The number of days is $151 - 60 + 1 = 92$.
**Step:** $P = \dfrac{92}{365}$. The fraction does not reduce, since $365 = 5 \cdot 73$ and $92 = 4 \cdot 23$ share no factor.

---

:: id=discrete-uniform-31 kp=discrete-uniform-modeling d=3 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. A digit drawn at random from $0, 1, \dots, 9$, each digit equally likely.

II. The time between two arrivals at a router.

III. The lane number, from $1$ to $4$, assigned by a fair draw.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the definition. $X$ is **discrete uniform** on a set $S$ when $S$ has finitely many values and each is equally likely, so
$$P(X = x) = \frac{1}{|S|} \quad\text{for every } x \in S.$$
**Step:** For each statement we check that the values are finite and equally likely.
**Step:** Statement I: ten digits, each equally likely. Uniform.
**Step:** Statement II: a time between arrivals can be any positive real number, so it has no finite list of values. Not uniform.
**Step:** Statement III: four lanes and a fair draw, so each has probability $\tfrac14$. Uniform. The qualifying statements are I and III: option 3.

---

:: id=discrete-uniform-modeling-01 kp=discrete-uniform-modeling d=1 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. The number shown when a fair $8$-sided die is rolled.

II. The height of a randomly chosen student.

III. The number of heads in $5$ tosses of a fair coin.

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** A discrete uniform variable has a finite list of values, and every value on the list is equally likely.
**Step:** Statement I: a fair $8$-sided die shows each of $1, 2, \dots, 8$ with probability $\tfrac18$. That is uniform.
**Step:** Statement II: a height is a measurement on a continuous scale, not one of a finite list of values. It is not discrete uniform.
**Step:** Statement III: the values $0$ to $5$ are finite, but they are not equally likely. Getting $2$ or $3$ heads is far more common than $0$ or $5$. So only I qualifies, option 1.

---

:: id=discrete-uniform-modeling-02 kp=discrete-uniform-modeling d=2 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. The last digit of a ticket drawn at random from tickets numbered $1000$ to $1999$.

II. The number of customers who arrive at a shop in an hour.

III. The total when two fair dice are rolled.

1. II only
2. I only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** We need a finite set of values with every value equally likely. Check each statement for both conditions.
**Step:** Statement I: the last digit is one of $0, 1, \dots, 9$, and each digit ends exactly $100$ of the $1000$ tickets. So each digit has probability $\tfrac{1}{10}$, which is uniform.
**Step:** Statement II: the number of customers has no fixed upper limit, so the values are not a finite equally likely list. It is not uniform.
**Step:** Statement III: the totals $2$ to $12$ are finite but not equally likely. A total of $7$ can happen in $6$ ways and a total of $2$ in only $1$. So only I qualifies, option 2.

---

:: id=discrete-uniform-modeling-03 kp=discrete-uniform-modeling d=3 section=discrete-uniform-modeling-sec1
? Which of these can be modeled by a discrete uniform distribution?

I. An even number chosen at random from $2, 4, 6, \dots, 20$, with every value equally likely.

II. The number of rolls of a fair die needed to get the first $6$.

III. The position, from $1$ to $52$, of the ace of spades in a well-shuffled deck.

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** A uniform variable needs a finite set of values that are all equally likely. The values do not have to be consecutive integers.
**Step:** Statement I: the set $\{2, 4, \dots, 20\}$ has $10$ values, each equally likely by the description. That is uniform with $|S| = 10$, even though the values go up in steps of $2$.
**Step:** Statement II: the number of rolls could be $1, 2, 3, \dots$ with no upper limit, and small values are more likely. That is geometric, not uniform.
**Step:** Statement III: a fair shuffle puts the ace of spades in any of the $52$ positions with probability $\tfrac{1}{52}$ each. That is uniform. So I and III qualify, option 4.

---

:: id=discrete-uniform-modeling-04 kp=discrete-uniform-modeling d=1 section=discrete-uniform-modeling-sec2
? A fair $12$-sided die has faces numbered $1$ to $12$. It is rolled once. What is the probability that the number shown is at most $4$?

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Let $X$ be the number shown. The die is fair, so every face is equally likely and $X \sim U\{1, 2, \dots, 12\}$, with $|S| = 12$.
**Step:** "At most $4$" means $X \le 4$, so the values that fit are $1, 2, 3, 4$. That is $4$ values.
**Step:** $P(X \le 4) = \dfrac{4}{12} = \dfrac{1}{3}$.

---

:: id=discrete-uniform-modeling-05 kp=discrete-uniform-modeling d=2 section=discrete-uniform-modeling-sec2
? A lottery machine picks one ball at random from balls numbered $1$ to $49$. What is the probability that the number is greater than $40$?

**Answer:** \frac{9}{49}

**Solution:**
**Step:** Let $X$ be the number on the ball. Each ball is equally likely, so $X \sim U\{1, 2, \dots, 49\}$ and $|S| = 49$.
**Step:** "Greater than $40$" is strict, so $40$ itself is left out. The values that fit are $41, 42, \dots, 49$, which is $49 - 41 + 1 = 9$ values.
**Step:** $P(X > 40) = \dfrac{9}{49}$. A common slip is to count $40$ as well and get $\tfrac{10}{49}$.

---

:: id=discrete-uniform-modeling-06 kp=discrete-uniform-modeling d=2 section=discrete-uniform-modeling-sec2
? A concert hall gives out a free upgrade to one seat chosen at random from seats numbered $1$ to $250$. What is the probability that the winning seat is between $51$ and $100$, inclusive?

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Let $X$ be the winning seat number. Every seat is equally likely, so $X \sim U\{1, 2, \dots, 250\}$ and $|S| = 250$.
**Step:** "Between $51$ and $100$, inclusive" keeps both ends. The count is $100 - 51 + 1 = 50$ seats.
**Step:** $P(51 \le X \le 100) = \dfrac{50}{250} = \dfrac{1}{5}$.

---

:: id=discrete-uniform-modeling-07 kp=discrete-uniform-modeling d=3 section=discrete-uniform-modeling-sec2
? A game picks a whole number at random from $-10$ to $10$, inclusive, with every value equally likely. What is the probability that the number is greater than $3$?

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Let $X$ be the number picked, so $X \sim U\{-10, -9, \dots, 10\}$. The size of the set is $|S| = 10 - (-10) + 1 = 21$, because $0$ is a value too.
**Step:** "Greater than $3$" is strict, so the values that fit are $4, 5, \dots, 10$. That is $10 - 4 + 1 = 7$ values.
**Step:** $P(X > 3) = \dfrac{7}{21} = \dfrac{1}{3}$.
**Step:** Check: forgetting $0$ would give $|S| = 20$ and the wrong answer $\tfrac{7}{20}$. Counting with $b - a + 1$ avoids that.

---

:: id=discrete-uniform-modeling-08 kp=discrete-uniform-modeling d=3 section=discrete-uniform-modeling-sec2
? A smart thermostat sets itself to a whole number of degrees chosen at random from $16$ to $30$, inclusive, with every setting equally likely. What is the probability that the setting is strictly between $18$ and $25$ degrees?

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Let $X$ be the setting, so $X \sim U\{16, 17, \dots, 30\}$ and $|S| = 30 - 16 + 1 = 15$.
**Step:** "Strictly between $18$ and $25$" leaves out both ends, so $18 < X < 25$. The values that fit are $19, 20, \dots, 24$.
**Step:** That is $24 - 19 + 1 = 6$ values, so $P(18 < X < 25) = \dfrac{6}{15}$.
**Step:** Simplifying, $\dfrac{6}{15} = \dfrac{2}{5}$.

---

:: id=discrete-uniform-modeling-09 kp=discrete-uniform-modeling d=2 section=discrete-uniform-modeling-sec2
? A book has pages numbered $1$ to $320$. It falls open at a page chosen at random, with every page equally likely. What is the probability that the page number is at most $80$?

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Let $X$ be the page number. Every page is equally likely, so $X \sim U\{1, 2, \dots, 320\}$ and $|S| = 320$.
**Step:** "At most $80$" means $X \le 80$, which keeps $80$. The values that fit are $1$ to $80$, which is $80$ pages.
**Step:** $P(X \le 80) = \dfrac{80}{320} = \dfrac{1}{4}$.

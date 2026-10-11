:: id=repeating-decimals-01 kp=repeating-decimals d=1
? The decimal $0.\overline{43}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 43

**Solution:**
**Step:** Write the first few pieces of the decimal as fractions to see the pattern: $0.\overline{43} = \dfrac{43}{100} + \dfrac{43}{10000} + \dfrac{43}{1000000} + \cdots$
**Step:** The block $43$ occupies two decimal places, so moving to the next repeat multiplies by $\dfrac{1}{100}$; the series is geometric with $r = \dfrac{1}{100}$.
**Step:** Every term has the same numerator, namely the integer formed by the repeating block: here that is $43$.
**Step:** So the series is $\displaystyle\sum_{n=1}^{\infty} 43\left(\frac{1}{100}\right)^{n}$, and $N = 43$.
**Step:** Check the value: the partial sums are $43\dfrac{1-\left(\frac1{100}\right)^n}{99/100}$, which tends to $\dfrac{43}{99} \approx 0.4343$, exactly $0.\overline{43}$.

---

:: id=repeating-decimals-02 kp=repeating-decimals d=1
? The decimal $0.\overline{82}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 82

**Solution:**
**Step:** A repeating decimal is a geometric series whose ratio is $10^{-d}$, where $d$ is the number of repeating digits; here $d = 2$, so $r = \dfrac{1}{100}$.
**Step:** The first repeat is $0.82 = \dfrac{82}{100}$, and the two-digit block is $82$.
**Step:** Each later repeat is the same block shifted two places, so every term is $82$ divided by a higher power of $100$.
**Step:** Therefore $0.\overline{82} = \displaystyle\sum_{n=1}^{\infty} 82\left(\frac{1}{100}\right)^{n}$ and $N = 82$.
**Step:** Check: the sum is $\dfrac{82}{99} \approx 0.8283$, agreeing with $0.828282\ldots$

---

:: id=repeating-decimals-03 kp=repeating-decimals d=1
? The decimal $0.\overline{7}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{10}\right)^{n}$. Find $N$.

**Answer:** 7

**Solution:**
**Step:** Split the decimal into its repeating pieces: $0.\overline{7} = 0.7 + 0.07 + 0.007 + \cdots$
**Step:** The repeating block has one digit, so each shift moves it one place, multiplying by $\dfrac{1}{10}$: the ratio is $\dfrac{1}{10}$.
**Step:** Writing the pieces as fractions gives $\dfrac{7}{10} + \dfrac{7}{100} + \dfrac{7}{1000} + \cdots$, all with numerator $7$.
**Step:** So the series is $\displaystyle\sum_{n=1}^{\infty} 7\left(\frac{1}{10}\right)^{n}$ and $N = 7$.
**Step:** Check: the sum is $\dfrac7{10}\cdot\dfrac{1}{1-\frac1{10}} = \dfrac{7}{9} \approx 0.777\ldots$, matching $0.\overline{7}$.

---

:: id=repeating-decimals-04 kp=repeating-decimals d=1
? The decimal $0.\overline{29}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 29

**Solution:**
**Step:** Identify the repeating block: the digits after the decimal point are $292929\ldots$, so the block is $29$.
**Step:** The block has two digits, which fixes the ratio at $\dfrac{1}{100}$: each repeat is the previous one divided by $100$.
**Step:** Write the first two terms as fractions: $\dfrac{29}{100}$ and $\dfrac{29}{10000}$.
**Step:** Every term has numerator $29$, so $N = 29$ and $0.\overline{29} = \displaystyle\sum_{n=1}^{\infty} 29\left(\frac{1}{100}\right)^{n}$.
**Step:** Check: the sum is $\dfrac{29}{99} \approx 0.2929$, which is indeed $0.292929\ldots$

---

:: id=repeating-decimals-05 kp=repeating-decimals d=2
? The decimal $5.\overline{13}$ equals $5 + \displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 13

**Solution:**
**Step:** Separate the part that does not repeat — the digit $5$ before the point — from the tail: $5.\overline{13} = 5 + 0.\overline{13}$.
**Step:** The tail is a pure repeating decimal whose block is $13$, so its first term is $\dfrac{13}{100}$.
**Step:** The block has two digits, so each repeat divides by $100$: the tail is $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$.
**Step:** Comparing the first term, $N$ must be the block itself, so $N = 13$.
**Step:** Check: the tail sums to $\dfrac{13}{99} \approx 0.1313$, and adding $5$ gives $5.131313\ldots$, which is $5.\overline{13}$.

---

:: id=repeating-decimals-06 kp=repeating-decimals d=2
? The decimal $0.6\overline{4}$ equals $\dfrac{6}{10} + \displaystyle\sum_{n=1}^{\infty} \frac{M}{100}\left(\frac{1}{10}\right)^{n-1}$. Find $M$.

**Answer:** 4

**Solution:**
**Step:** Only the $4$ repeats, so the non-repeating digit $6$ is written separately as $\dfrac{6}{10}$.
**Step:** What remains is $0.0\overline{4} = 0.0444\ldots$, whose first term is $\dfrac{4}{100}$ because the first $4$ sits in the hundredths place.
**Step:** Each later repeat shifts one place, so the ratio is $\dfrac{1}{10}$: the tail is $\displaystyle\sum_{n=1}^{\infty} \frac{4}{100}\left(\frac{1}{10}\right)^{n-1}$.
**Step:** Compare with the given form to read off $M = 4$.
**Step:** Check: the tail sums to $\dfrac{4/100}{1-\frac1{10}} = \dfrac{4}{90} = \dfrac{2}{45} \approx 0.0444$, and $0.6 + 0.0\overline{4} = 0.6444\ldots = 0.6\overline{4}$.

---

:: id=repeating-decimals-07 kp=repeating-decimals d=2
? The decimal $0.8\overline{3}$ equals $\dfrac{8}{10} + \displaystyle\sum_{n=1}^{\infty} \frac{M}{100}\left(\frac{1}{10}\right)^{n-1}$. Find $M$.

**Answer:** 3

**Solution:**
**Step:** Split off the leading digit: $0.8\overline{3} = \dfrac{8}{10} + 0.0\overline{3}$.
**Step:** The tail $0.0\overline{3} = 0.0333\ldots$ starts with a $3$ in the hundredths place, so its first term is $\dfrac{3}{100}$.
**Step:** Each repeat moves one place, so the tail is geometric with ratio $\dfrac{1}{10}$: $\displaystyle\sum_{n=1}^{\infty}\frac{3}{100}\left(\frac{1}{10}\right)^{n-1}$.
**Step:** Comparing with the given expression, $M = 3$.
**Step:** Check: the tail is $\dfrac{3}{90} = \dfrac{1}{30} \approx 0.0333$, and $0.8 + \dfrac{1}{30} = 0.8333\ldots = 0.8\overline{3}$.

---

:: id=repeating-decimals-08 kp=repeating-decimals d=2
? The decimal $0.\overline{05}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 5

**Solution:**
**Step:** Read the repeating block: the digits after the point are $0505\,0505\ldots$, so the block is the two digits $05$.
**Step:** As an integer the block $05$ is just $5$, and its first appearance begins in the hundredths place: the first term is $\dfrac{5}{100}$.
**Step:** The ratio is $\dfrac{1}{100}$ because the block is two digits long.
**Step:** Hence the series is $\displaystyle\sum_{n=1}^{\infty} 5\left(\frac{1}{100}\right)^{n}$ and $N = 5$.
**Step:** Check: the sum is $\dfrac{5}{99} \approx 0.0505$, matching $0.0505\,05\ldots$; note the leading zero of the block is not part of the numerator.

---

:: id=repeating-decimals-09 kp=repeating-decimals d=3
? The decimal $2.4\overline{81}$ equals $2.4 + \displaystyle\sum_{n=1}^{\infty} \frac{N}{1000}\left(\frac{1}{100}\right)^{n-1}$. Find $N$.

**Answer:** 81

**Solution:**
**Step:** Locate where the repetition begins: in $2.481\,81\,81\ldots$ the digit $4$ does not repeat, and the block $81$ starts right after it, so the $8$ is in the hundredths place and the $1$ in the thousandths place.
**Step:** So split off the non-repeating part: $2.4\overline{81} = 2.4 + 0.0\overline{81}$.
**Step:** The first term of $0.0\overline{81}$ is $0.081 = \dfrac{81}{1000}$, since the block ends in the thousandths place.
**Step:** The block is two digits long, so each repeat divides by $100$; the numerator is the block itself, $81$.
**Step:** Check: the tail sums to $\dfrac{81/1000}{1-\frac1{100}} = \dfrac{81}{990} = \dfrac{9}{110} \approx 0.0818$, and $2.4 + 0.0818 = 2.4818$, which matches $2.481\,81\,81\ldots$

---

:: id=repeating-decimals-10 kp=repeating-decimals d=3
? The decimal $1.7\overline{46}$ equals $1.7 + \displaystyle\sum_{n=1}^{\infty} \frac{N}{1000}\left(\frac{1}{100}\right)^{n-1}$. Find $N$.

**Answer:** 46

**Solution:**
**Step:** Identify the non-repeating part, the digit $7$, and split it off: $1.7\overline{46} = 1.7 + 0.0\overline{46}$.
**Step:** In $0.0\overline{46} = 0.04646\ldots$ the first $46$ occupies the hundredths and thousandths places, so the first term is $0.046 = \dfrac{46}{1000}$.
**Step:** The block has two digits, so the ratio is $\dfrac{1}{100}$: the tail is $\displaystyle\sum_{n=1}^{\infty}\frac{46}{1000}\left(\frac{1}{100}\right)^{n-1}$.
**Step:** Comparing the form of the tail with the one given in the question, the numerator of every term is the repeating block, so $N = 46$.
**Step:** Check the value: the tail is $\dfrac{46/1000}{99/100} = \dfrac{46}{990} \approx 0.0465$, and $1.7 + 0.0465 = 1.7465$, which matches $1.74646\ldots$

---

:: id=repeating-decimals-11 kp=repeating-decimals d=3
? The decimal $0.\overline{123}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{1000}\right)^{n}$. Find $N$.

**Answer:** 123

**Solution:**
**Step:** The digits after the point are $123\,123\,123\ldots$, so the repeating block is $123$, with three digits.
**Step:** A block of $d$ digits gives ratio $10^{-d}$; here $d = 3$, so $r = \dfrac{1}{1000}$.
**Step:** The first repeat is $0.123 = \dfrac{123}{1000}$, so the first term has numerator $123$.
**Step:** Each later repeat is the same block shifted three places, so all numerators are $123$ and $N = 123$.
**Step:** Check: the sum is $\dfrac{123}{999} = \dfrac{41}{333} \approx 0.123123$, which is exactly $0.\overline{123}$.

---

:: id=repeating-decimals-12 kp=repeating-decimals d=4
? The decimal $0.\overline{45}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 45

**Solution:**
**Step:** Write the decimal out: $0.\overline{45} = 0.4545\,4545\ldots$, so the repeating block is $45$.
**Step:** Turn the first repeat into a fraction: $0.45 = \dfrac{45}{100}$, giving the first term.
**Step:** Each further repeat moves two places, so the ratio is $\dfrac{1}{100}$ and the series is $\displaystyle\sum_{n=1}^{\infty} 45\left(\frac{1}{100}\right)^{n}$: thus $N = 45$.
**Step:** Since $|r| = \dfrac{1}{100} < 1$, the partial sums settle: $S_{\infty} = \dfrac{45/100}{1 - 1/100} = \dfrac{45}{99}$.
**Step:** Reduce the fraction: $\dfrac{45}{99} = \dfrac{5}{11} \approx 0.4545$, confirming the decimal.

---

:: id=repeating-decimals-13 kp=repeating-decimals d=4
? The decimal $6.\overline{7}$ equals $6 + \displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{10}\right)^{n}$. Find $N$.

**Answer:** 7

**Solution:**
**Step:** Split the decimal at the point: $6.\overline{7} = 6 + 0.\overline{7}$.
**Step:** The tail is a one-digit repeating block, so its first term is $\dfrac{7}{10}$ and its ratio is $\dfrac{1}{10}$.
**Step:** Therefore the tail is $\displaystyle\sum_{n=1}^{\infty} 7\left(\frac{1}{10}\right)^{n}$, and the numerator is $N = 7$.
**Step:** Check the tail with the geometric sum: $\dfrac{7/10}{1-\frac1{10}} = \dfrac{7}{9} \approx 0.777\ldots$
**Step:** Adding the whole part: $6 + \dfrac79 = \dfrac{63}{9} = 7$, so $6.\overline{7}$ equals exactly $7$ — a good reminder that one number can have two decimal names.

---

:: id=repeating-decimals-14 kp=repeating-decimals d=4
? The decimal $0.05\overline{6}$ equals $\dfrac{5}{100} + \displaystyle\sum_{n=1}^{\infty} \frac{M}{1000}\left(\frac{1}{10}\right)^{n-1}$. Find $M$.

**Answer:** 6

**Solution:**
**Step:** Split off the non-repeating part: $0.05\overline{6} = \dfrac{5}{100} + 0.00\overline{6}$.
**Step:** The tail $0.00\overline{6} = 0.00666\ldots$ starts with a $6$ in the thousandths place, so its first term is $\dfrac{6}{1000}$.
**Step:** The repeating block has one digit, so each repeat divides by $10$: the tail is $\displaystyle\sum_{n=1}^{\infty}\frac{6}{1000}\left(\frac{1}{10}\right)^{n-1}$.
**Step:** Comparing with the given form gives $M = 6$.
**Step:** Check: the tail sums to $\dfrac{6/1000}{9/10} = \dfrac{6}{900} = \dfrac{1}{150}$, and $0.05 + \dfrac{1}{150} = 0.05 + 0.00666\ldots = 0.05666\ldots$

---

:: id=repeating-decimals-15 kp=repeating-decimals d=5
? The decimal $0.1\overline{36}$ equals $\dfrac{1}{10} + \displaystyle\sum_{n=1}^{\infty} \frac{M}{1000}\left(\frac{1}{100}\right)^{n-1}$. Find $M$.

**Answer:** 36

**Solution:**
**Step:** Split off the non-repeating digit: $0.1\overline{36} = \dfrac{1}{10} + 0.0\overline{36}$.
**Step:** In $0.0\overline{36} = 0.03636\ldots$ the block $36$ first occupies the thousandths and ten-thousandths places, so the first term is $\dfrac{36}{1000}$.
**Step:** The block is two digits long, so each repeat divides by $100$, giving ratio $\dfrac{1}{100}$.
**Step:** Compare with the stated form to read off $M = 36$.
**Step:** Check: the tail sums to $\dfrac{36/1000}{99/100} = \dfrac{36}{990} = \dfrac{2}{55} \approx 0.03636$, and $0.1 + 0.03636 = 0.13636\ldots = 0.1\overline{36}$.

---

:: id=repeating-decimals-16 kp=repeating-decimals d=5
? The decimal $0.9\overline{09}$ equals $\dfrac{9}{10} + \displaystyle\sum_{n=1}^{\infty} \frac{M}{1000}\left(\frac{1}{100}\right)^{n-1}$. Find $M$.

**Answer:** 9

**Solution:**
**Step:** Write the decimal out to see the pattern: $0.9\overline{09} = 0.90909\,09\ldots$; the leading $9$ is not part of the repetition.
**Step:** Split off the non-repeating digit: $0.9\overline{09} = \dfrac{9}{10} + 0.0\overline{09}$.
**Step:** The block $09$ has two digits, so the tail has ratio $\dfrac{1}{100}$, and its first appearance starts in the thousandths place: first term $\dfrac{9}{1000}$.
**Step:** Recall that the block $09$ is the integer $9$, so the numerator is $M = 9$.
**Step:** Check: the tail is $\dfrac{9/1000}{99/100} = \dfrac{9}{990} = \dfrac{1}{110} \approx 0.00909$, and $0.9 + 0.00909 = 0.90909\ldots$, as required.

<!--END-->

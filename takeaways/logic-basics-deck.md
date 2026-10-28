# Logic Basics

1. Special sets
2. Statements and predicates
3. The "and" and "or" connectives
4. Truth tables
5. The "not" connective
6. Logical equivalence
7. De Morgan's laws
8. Associative and commutative laws
9. The distributive laws
10. The absorption laws
11. Conditional statements
12. Logical equivalence with conditionals
13. Converse, inverse and contrapositive
14. Biconditional statements
15. Tautologies and contradictions
---
# Back · Section 1 · Worked example 1

Special sets: worked example 1

Identifying Special Sets Containing a Given Element
---
# Question 1.1.1

? Consider the following sets:

$$
\mathbb N, \quad \mathbb Z, \quad \mathbb Q, \quad \mathbb R, \quad \mathbb C
$$

To which of these sets does the number $\sqrt{121}$ belong?

1. $\mathbb R$ only
2. $\mathbb N$ only
3. $\mathbb N$ and $\mathbb Z$ only
4. $\mathbb N, \mathbb Z, \mathbb Q, \mathbb R,$ and $\mathbb C$ {correct}
5. $\mathbb Z$ only

**Explain:** **Step 1.** Simplify the number: $\sqrt{121} = 11$, since $11^2 = 121$.
**Step 2.** $11$ is a positive whole number, so $11 \in \mathbb N$.
**Step 3.** Every natural number is an integer, so $11 \in \mathbb Z$.
**Step 4.** $11$ can be written as a ratio of two integers: $11 = \dfrac{11}{1}$, so $11 \in \mathbb Q$.
**Step 5.** Every rational number is a real number and a complex number, so $11 \in \mathbb R$ and $11 \in \mathbb C$.
**Step 6.** Therefore $\sqrt{121}$ belongs to all five sets. The correct answer is **d)** $\mathbb N, \mathbb Z, \mathbb Q, \mathbb R,$ and $\mathbb C$.
---
# Question 1.1.2

? Consider the following sets:

$$
\mathbb N, \quad \mathbb Z, \quad \mathbb Q, \quad \mathbb R, \quad \mathbb C
$$

To which of these sets does the number $-5$ belong?

1. $\mathbb Z, \mathbb Q, \mathbb R,$ and $\mathbb C$ only {correct}
2. $\mathbb Z$ and $\mathbb Q$ only
3. $\mathbb N, \mathbb Z, \mathbb Q, \mathbb R,$ and $\mathbb C$
4. $\mathbb Z$ only
5. $\mathbb R$ only

**Explain:** **Step 1.** $-5$ is negative, so it is not a natural number: $-5\notin\mathbb N$.
**Step 2.** $-5$ is a whole number with a negative sign, so it is an integer: $-5\in\mathbb Z$.
**Step 3.** It can be written as a ratio of two integers: $-5=-\dfrac{5}{1}$, so $-5\in\mathbb Q$.
**Step 4.** Every rational number is a real and a complex number, so $-5\in\mathbb R$ and $-5\in\mathbb C$.

Therefore, the answer is "$\mathbb Z, \mathbb Q, \mathbb R,$ and $\mathbb C$ only", which is option 1.
---
# Question 1.1.3

? Consider the following sets:

$$
\mathbb N, \quad \mathbb Z, \quad \mathbb Q, \quad \mathbb R, \quad \mathbb C
$$

To which of these sets does the number $\dfrac{\sqrt{50}}{\sqrt{2}}$ belong?

1. $\mathbb R$ only
2. $\mathbb Q, \mathbb R,$ and $\mathbb C$ only
3. $\mathbb N$ and $\mathbb Z$ only
4. $\mathbb N, \mathbb Z, \mathbb Q, \mathbb R,$ and $\mathbb C$ {correct}
5. $\mathbb R$ and $\mathbb C$ only

**Explain:** Recall the chain of special sets: every natural number is an integer, every integer is rational, every rational is real, and every real is complex, so $\mathbb N \subset \mathbb Z \subset \mathbb Q \subset \mathbb R \subset \mathbb C.$ A number belongs to every set from the first one it lands in onward.

**Step 1.** Simplify before deciding. Since $\dfrac{\sqrt a}{\sqrt b} = \sqrt{\dfrac ab},$ we get $\dfrac{\sqrt{50}}{\sqrt{2}} = \sqrt{\dfrac{50}{2}} = \sqrt{25} = 5.$
**Step 2.** $5$ is a positive whole number, so $5 \in \mathbb N.$
**Step 3.** By the chain, $5$ is then also in $\mathbb Z, \mathbb Q, \mathbb R$ and $\mathbb C.$

The number looks irrational because of the square roots, but it is the natural number $5,$ so it belongs to all five sets.
---
# Question 1.1.4

? Consider the following sets:

$$
\mathbb N, \quad \mathbb Z, \quad \mathbb Q, \quad \mathbb R, \quad \mathbb C
$$

To which of these sets does the number $-\dfrac{3}{4}$ belong?

1. $\mathbb Q, \mathbb R,$ and $\mathbb C$ only {correct}
2. $\mathbb Z$ and $\mathbb Q$ only
3. $\mathbb N, \mathbb Z, \mathbb Q, \mathbb R,$ and $\mathbb C$
4. $\mathbb Q$ only
5. $\mathbb R$ only

**Explain:** Recall: $\mathbb N$ holds the positive whole numbers, $\mathbb Z$ all whole numbers, $\mathbb Q$ every ratio of two integers, and $\mathbb Q \subset \mathbb R \subset \mathbb C.$

**Step 1.** $-\dfrac34$ is not a whole number, so $-\dfrac34 \notin \mathbb Z$ and $-\dfrac34 \notin \mathbb N.$
**Step 2.** It is the ratio of the integers $-3$ and $4,$ so $-\dfrac34 \in \mathbb Q.$
**Step 3.** Every rational is real and complex, so it is also in $\mathbb R$ and $\mathbb C.$

So $-\dfrac34$ belongs to $\mathbb Q, \mathbb R$ and $\mathbb C$ only.
---
# Back · Section 1 · Worked example 2

Special sets: worked example 2

Identifying Elements Belonging to Scripted Special Sets
---
# Question 1.2.1

? Which of the numbers below belong to $\mathbb{Z}_0^+?$

- **I.** $-5$
- **II.** $0$
- **III.** $\sqrt3$
- **IV.** $\dfrac{1}{3}$

1. II only {correct}
2. II and IV only
3. IV only
4. I and III only
5. I and II only

**Explain:** **Step 1.** $\mathbb{Z}_0^+ = \{0, 1, 2, 3, \ldots\}$ is the set of positive integers and zero.

**Step 2.** $-5$ is an integer but negative, so it does not belong to $\mathbb{Z}_0^+$. ✗

**Step 3.** $0$ is an integer and is included in $\mathbb{Z}_0^+$. ✓

**Step 4.** $\sqrt{3}$ is not an integer (it is irrational), so it does not belong. ✗

**Step 5.** $\dfrac{1}{3}$ is not an integer, so it does not belong. ✗

**Step 6.** Only $0$ belongs to $\mathbb{Z}_0^+$, so the correct answer is option 1 II only.

So, the correct answer is "II only".
---
# Question 1.2.2

? Which of the numbers below belong to $\mathbb{Q}^-?$

- **I.** $1$
- **II.** $-\sqrt{18}$
- **III.** $\sqrt{6}$
- **IV.** $0$

1. I and II only
2. II only
3. None of those listed {correct}
4. III and IV only
5. I, II and IV only

**Explain:** **Step 1.** $\mathbb{Q}^-$ is the set of all negative rational numbers.
**Step 2.** I: $1$ is rational but positive, so $1\notin\mathbb{Q}^-$. ✗
**Step 3.** II: $-\sqrt{18} = -3\sqrt{2}$, which is negative and irrational (since $\sqrt{2}$ is irrational), so $-\sqrt{18}\notin\mathbb{Q}$ and therefore $-\sqrt{18}\notin\mathbb{Q}^-$. ✗
**Step 4.** III: $\sqrt{6}$ is positive and irrational, so $\sqrt{6}\notin\mathbb{Q}^-$. ✗
**Step 5.** IV: $0$ is rational but not negative, so $0\notin\mathbb{Q}^-$. ✗
**Step 6.** None of the listed numbers belongs to $\mathbb{Q}^-$. The answer is option 3 None of those listed.
---
# Question 1.2.3

? Which of the numbers below belong to $\mathbb{Z}^-?$

- **I.** $-3$
- **II.** $0$
- **III.** $-\sqrt{9}$
- **IV.** $-\dfrac{1}{2}$

1. I only
2. I and III only {correct}
3. I, II and III only
4. II and IV only
5. None of those listed

**Explain:** Recall: the superscript $-$ keeps only the negative members, so $\mathbb Z^-$ is the set of negative integers. $0$ is not negative, so it is never in a set marked $^-$ (it would need the subscript $_0$).

**Step 1.** I: $-3$ is a whole number below $0,$ so $-3 \in \mathbb Z^-.$ ✓
**Step 2.** II: $0$ is an integer but not negative, so $0 \notin \mathbb Z^-.$ ✗
**Step 3.** III: $-\sqrt9 = -3,$ a negative integer, so it belongs. ✓
**Step 4.** IV: $-\dfrac12$ is negative but not a whole number, so it is not in $\mathbb Z.$ ✗

So I and III only.

So, the correct answer is "I and III only".
---
# Question 1.2.4

? Which of the numbers below belong to $\mathbb{Q}_0^+?$

- **I.** $0$
- **II.** $\sqrt{9}$
- **III.** $-\dfrac{2}{5}$
- **IV.** $\sqrt{5}$

1. II only
2. I and IV only
3. I and II only {correct}
4. II and IV only
5. I, II and IV only

**Explain:** Recall: $\mathbb Q_0^+$ is the set of rational numbers that are positive **or zero** (the subscript $_0$ puts $0$ back in).

**Step 1.** I: $0 = \dfrac01$ is rational, and the subscript $_0$ includes it. ✓
**Step 2.** II: $\sqrt9 = 3 = \dfrac31,$ positive and rational. ✓
**Step 3.** III: $-\dfrac25$ is rational but negative. ✗
**Step 4.** IV: $\sqrt5$ is positive but irrational ($5$ is not a perfect square). ✗

So I and II only.

So, the correct answer is "I and II only".
---
# Back · Section 1 · Worked example 3

Special sets: worked example 3

Identifying Sets Containing a Given Element
---
# Question 1.3.1

? To which of the following sets do all the natural numbers belong?

- **I.** $\mathbb{Q}^-$
- **II.** $\mathbb{Q}$
- **III.** $\mathbb{R}$
- **IV.** $\mathbb{Z}^-$

1. I and III only
2. II and IV only
3. III only
4. I and IV only
5. II and III only {correct}

**Explain:** The natural numbers are $\mathbb{N} = \{1, 2, 3, \ldots\}$. Check each set in turn:

**Step 1.** $\mathbb{Q}^-$ is the set of negative rational numbers. The natural numbers are positive, so they do not belong to $\mathbb{Q}^-$. ✗
**Step 2.** $\mathbb{Q}$ is the set of rational numbers. Every natural number can be written as a ratio of two integers, for example $3 = \dfrac{3}{1}$. So all natural numbers belong to $\mathbb{Q}$. ✓
**Step 3.** $\mathbb{R}$ is the set of real numbers. Every rational number is real, so all natural numbers belong to $\mathbb{R}$. ✓
**Step 4.** $\mathbb{Z}^-$ is the set of negative integers. The natural numbers are positive, so they do not belong to $\mathbb{Z}^-$. ✗

Only II and III hold, so the correct answer is "II and III only.

So, the correct answer is "II and III only".
---
# Question 1.3.2

? To which of the following sets does the number $1.4142$ belong?

- **I.** $\mathbb{Q_{0}^{+}}$
- **II.** $\mathbb{Q}$
- **III.** $\mathbb{Z}$
- **IV.** $\mathbb{Q^-}$

1. I and II only {correct}
2. I only
3. I and IV only
4. III only
5. III and IV only

**Explain:** **Step 1.** $1.4142$ is a terminating decimal, so it can be written as a ratio of two integers: $1.4142=\dfrac{14142}{10000}$. Hence $1.4142\in\mathbb{Q}$ (II is true).
**Step 2.** It is positive and rational, so $1.4142\in\mathbb{Q}_0^+$ (I is true).
**Step 3.** It is not a whole number, so $1.4142\notin\mathbb{Z}$ (III is false).
**Step 4.** It is positive, not negative, so $1.4142\notin\mathbb{Q}^-$ (IV is false).
**Step 5.** Only I and II are true, so the answer is "I and II only.

So, the correct answer is "I and II only".
---
# Question 1.3.3

? To which of the following sets do all the negative rational numbers belong?

- **I.** $\mathbb{Q}^-$
- **II.** $\mathbb{Z}$
- **III.** $\mathbb{R}_0^-$
- **IV.** $\mathbb{Q}_0^+$

1. I only
2. I and III only {correct}
3. II and IV only
4. I, II and III only
5. III only

**Explain:** Recall: a set contains **all** negative rationals only if every one of them, including fractions like $-\dfrac12,$ is in it.

**Step 1.** I: $\mathbb Q^-$ is by definition the set of negative rationals. ✓
**Step 2.** II: $\mathbb Z$ misses $-\dfrac12,$ which is not a whole number. ✗
**Step 3.** III: $\mathbb R_0^-$ holds every real number that is negative or zero. Every negative rational is a negative real. ✓
**Step 4.** IV: $\mathbb Q_0^+$ holds only rationals that are $\ge 0.$ ✗

So I and III only.

So, the correct answer is "I and III only".
---
# Question 1.3.4

? To which of the following sets does the number $-0.75$ belong?

- **I.** $\mathbb{Z}^-$
- **II.** $\mathbb{Q}^-$
- **III.** $\mathbb{R}$
- **IV.** $\mathbb{Q}_0^+$

1. II and III only {correct}
2. I and II only
3. III only
4. I, II and III only
5. II only

**Explain:** Recall: $-0.75 = -\dfrac{3}{4},$ so it is a ratio of two integers.

**Step 1.** I: $-0.75$ is not a whole number, so it is not in $\mathbb Z^-.$ ✗
**Step 2.** II: it is rational and negative, so $-0.75 \in \mathbb Q^-.$ ✓
**Step 3.** III: every rational is real, so $-0.75 \in \mathbb R.$ ✓
**Step 4.** IV: $\mathbb Q_0^+$ holds only numbers $\ge 0.$ ✗

So II and III only.

So, the correct answer is "II and III only".
---
# Back · Section 2 · Worked example 1

Statements and predicates: worked example 1

Determining the Truth Value of a Statement
---
# Question 2.1.1

? What is the truth value of the following mathematical statement?

$\qquad$ $6$ is $2$ more than $4.$

1. False
2. True {correct}
3. Maybe
4. Sometimes
5. Possible

**Explain:** **Step 1.** The sentence "$6$ is $2$ more than $4$" is a mathematical statement, since it is either true or false.
**Step 2.** "$2$ more than $4$" means $4 + 2 = 6$.
**Step 3.** So the statement says $6 = 6$, which is true.
**Step 4.** So the statement is true: option 2 True.
---
# Question 2.1.2

? What is the truth value of the following mathematical statement?

$\qquad$ $3$ fewer than $9$ is $5.$

1. True
2. Maybe
3. Possible
4. Sometimes
5. False {correct}

**Explain:** **Step 1.** The sentence is a mathematical statement, since it is either true or false.
**Step 2.** "3 fewer than 9" means $9 - 3 = 6$.
**Step 3.** The statement claims this equals $5$, but $6 \neq 5$.
**Step 4.** So the statement is false.
---
# Question 2.1.3

? What is the truth value of the following mathematical statement?

$\qquad$ $7$ is $3$ less than $10.$

1. True {correct}
2. Maybe
3. False
4. Sometimes
5. Possible

**Explain:** Recall: a statement is a sentence that is either true or false, never both. "Maybe", "Sometimes" and "Possible" are never truth values of a statement.

**Step 1.** "$3$ less than $10$" means $10 - 3.$
**Step 2.** $10 - 3 = 7.$
**Step 3.** So the sentence says $7 = 7,$ which is true.
---
# Question 2.1.4

? What is the truth value of the following mathematical statement?

$\qquad$ Twice $6$ is $14.$

1. True
2. Possible
3. Sometimes
4. False {correct}
5. Maybe

**Explain:** Recall: a statement has exactly one truth value, true or false.

**Step 1.** "Twice $6$" means $2 \cdot 6.$
**Step 2.** $2 \cdot 6 = 12.$
**Step 3.** The sentence claims $12 = 14,$ which is not so. The statement is false.

A false sentence is still a statement: it has a truth value.
---
# Back · Section 2 · Worked example 2

Statements and predicates: worked example 2

Identifying Mathematical Statements
---
# Question 2.2.1

? Which of the following is a mathematical statement?

1. The number $0.$
2. Why is $5$ odd?
3. Add $2$ to $3.$
4. The number $2$ is even. {correct}
5. Take the square root of $4.$

**Explain:** **Step 1.** A mathematical statement is a sentence or expression that is either true or false.
**Step 2.** option 1 "The number $0.$" is only a noun phrase. It is neither true nor false, so it is not a statement.
**Step 3.** option 2 "Why is $5$ odd?" is a question. It is neither true nor false, so it is not a statement.
**Step 4.** option 3 "Add $2$ to $3.$" is an instruction. It is neither true nor false, so it is not a statement.
**Step 5.** option 4 "The number $2$ is even" is a statement. It is true because $2 = 2\cdot 1$ is divisible by $2.$
**Step 6.** option 5 "Take the square root of $4.$" is an instruction. It is neither true nor false, so it is not a statement.
**Step 7.** Therefore, the correct answer is option 4.
---
# Question 2.2.2

? Which of the following is a mathematical statement?

1. The number $3.$
2. $8$ is a negative number. {correct}
3. The set of all prime numbers.
4. Compute the sum of the first $3$ even numbers.
5. The square root of $4.$

**Explain:** **Step 1.** A mathematical statement is a sentence or expression that is either true or false.
**Step 2.** option 1 "The number $3$" is just a noun phrase, so it is neither true nor false. Not a statement.
**Step 3.** option 2 "$8$ is a negative number" is a sentence that is *false* because $8>0$. It is a statement.
**Step 4.** option 3 "The set of all prime numbers" is a noun phrase naming a set, so it is neither true nor false. Not a statement.
**Step 5.** option 4 "Compute the sum of the first $3$ even numbers" is an instruction. Not a statement.
**Step 6.** option 5 "The square root of $4$" is a noun phrase naming a value, so it is neither true nor false. Not a statement.

Therefore, the correct answer is option 2.
---
# Question 2.2.3

? Which of the following is a mathematical statement?

1. Find the sum of $4$ and $9.$
2. The number $7.$
3. The number $9$ is prime. {correct}
4. Is $12$ divisible by $5?$
5. The set of all odd numbers.

**Explain:** Recall: a mathematical statement is a declarative sentence that is either true or false. Commands, questions and bare noun phrases have no truth value.

**Step 1.** option 1 is a command. ✗
**Step 2.** option 2 names a number but claims nothing. ✗
**Step 3.** option 3 claims something that can be checked: $9 = 3 \cdot 3,$ so it is false. A false claim is still a statement. ✓
**Step 4.** option 4 is a question. ✗
**Step 5.** option 5 names a set but claims nothing. ✗
---
# Question 2.2.4

? Which of the following is a mathematical statement?

1. Divide $20$ by $4.$
2. Why is $1$ not prime?
3. The square of $3.$
4. The product of two even numbers.
5. $15$ is a multiple of $4.$ {correct}

**Explain:** Recall: a statement must be true or false. Instructions, questions and descriptions of objects are not statements.

**Step 1.** option 1 is an instruction. ✗
**Step 2.** option 2 is a question. ✗
**Step 3.** option 3 and option 4 describe a number but assert nothing about it. ✗
**Step 4.** option 5 asserts a fact we can check: $15 = 4 \cdot 3.75,$ and $3.75$ is not an integer, so it is false. Being false doesn't stop it from being a statement. ✓
---
# Back · Section 2 · Worked example 3

Statements and predicates: worked example 3

Identifying Statements Expressed Using Symbols
---
# Question 2.3.1

? Which of the following are mathematical statements?

- $P: \{1,2,3\}\cap \{4,5,6\}= \emptyset$

- $Q: \sqrt{3^2-4^2}$

- $R: 4$ is a prime number.

1. $R$ only
2. $Q$ only
3. $P$ only
4. $P$ and $R$ only {correct}
5. $P$ and $Q$ only

**Explain:** **Step 1.** A mathematical statement is either true or false.
**Step 2.** $P$: $\{1,2,3\}\cap\{4,5,6\}=\emptyset$ is a statement. It is *true* because the sets share no elements.
**Step 3.** $Q$: $\sqrt{3^2-4^2}$ is only an expression, so it is neither true nor false. It is *not* a statement. (Also $3^2-4^2=9-16=-7<0$, so it isn't even a real number.)
**Step 4.** $R$: "$4$ is a prime number" is a statement. It is *false* because $4$ is divisible by $2$.
**Step 5.** So $P$ and $R$ are statements, and $Q$ is not. The answer is option 4 $P$ and $R$ only.
---
# Question 2.3.2

? Which of the following are mathematical statements?

- $P: 2 \,|\, 4$

- $Q: \sqrt 2 \in \mathbb{N}$

- $R: 2+2$

1. $P$ and $R$ only
2. $P$ and $Q$ only {correct}
3. $R$ only
4. $P$ only
5. $Q$ only

**Explain:** **Step 1.** A mathematical statement is a sentence or expression that is either true or false.
**Step 2.** $P: 2 \mid 4$ is a statement. It is true because $4 \div 2 = 2$ is an integer.
**Step 3.** $Q: \sqrt 2 \in \mathbb{N}$ is a statement. It is false because $\sqrt 2 \approx 1.414$ is not a natural number.
**Step 4.** $R: 2+2$ is not a statement. It is only an expression, and it is neither true nor false.
**Step 5.** Therefore, the correct answer is "$P$ and $Q$ only", which is option 2.
---
# Question 2.3.3

? Which of the following are mathematical statements?

-   $P: \{2,4\}\cup \{4,6\}= \{2,4,6\}$
-   $Q: 3 \mid 12$
-   $R: (\sqrt 5)^2 - 1$

1. $P$ only
2. $P$ and $Q$ only {correct}
3. $Q$ and $R$ only
4. $R$ only
5. $P, Q,$ and $R$

**Explain:** Recall: a symbolic expression is a statement only if it contains a relation that can be true or false (such as $=,$ $<,$ $\in$ or $\mid$). An expression that only names a value, like $2+2,$ is not a statement.

**Step 1.** $P$ uses $=,$ so it claims two sets are equal. (It is true, since the union is $\{2,4,6\}.$) Statement. ✓
**Step 2.** $Q$: $3 \mid 12$ reads "$3$ divides $12$." That is a claim, and it is true because $12 = 3 \cdot 4.$ Statement. ✓
**Step 3.** $R$ is a calculation that equals $4,$ but it claims nothing. ✗

So $P$ and $Q$ only.
---
# Question 2.3.4

? Which of the following are mathematical statements?

-   $P: \{1,3\}\cap \{2,4\}$
-   $Q: 7 \mid 3$
-   $R: \sqrt{16} \in \mathbb{Z}$

1. $P$ and $Q$ only
2. $Q$ only
3. $Q$ and $R$ only {correct}
4. $P$ and $R$ only
5. $R$ only

**Explain:** Recall: a symbolic expression is a statement only when it asserts a relation that is true or false.

**Step 1.** $P$ only names a set, $\{1,3\} \cap \{2,4\} = \emptyset,$ but no relation is claimed. ✗
**Step 2.** $Q$: "$7$ divides $3$" is a claim. It is false, since $3 = 7 \cdot \tfrac37$ and $\tfrac37$ is not an integer. Still a statement. ✓
**Step 3.** $R$: "$\sqrt{16}$ is an integer" is a claim. It is true, since $\sqrt{16} = 4.$ Statement. ✓

So $Q$ and $R$ only.
---
# Back · Section 2 · Worked example 4

Statements and predicates: worked example 4

Identifying Predicates
---
# Question 2.4.1

? Which of the following are mathematical predicates of one variable?

- **I.** Is $x^2$ even?
- **II.** $y$ is prime.
- **III.** $z+1$

1. III only
2. II and III only
3. II only {correct}
4. I and II only
5. I only

**Explain:** **Step 1.** A predicate of one variable is a sentence with a variable that becomes a true-or-false statement when a concrete value is substituted.

**Step 2.** Option I, "Is $x^2$ even?", is *not* a predicate. Substituting a value for $x$ gives a question, which is neither true nor false.

**Step 3.** Option II, "$y$ is prime", is a predicate. Substituting a value gives a statement that is true or false. For example, $y=3$ gives "3 is prime" (true), and $y=4$ gives "4 is prime" (false).

**Step 4.** Option III, $z+1$, is *not* a predicate. It is only an expression, so substituting a value, such as $z=2$ giving $3$, is neither true nor false.

**Step 5.** Therefore, the correct answer is "II only.

So, the correct answer is "II only".
---
# Question 2.4.2

? Which of the following are mathematical predicates of one variable?

- **I.** $P(n):$ $n$ is even.
- **II.** $Q(x):$ $x^2-x \geq 1$
- **III.** $R(y):$ Draw a line of width $y \, \textrm{cm}.$

1. I and III only
2. III only
3. I and II only {correct}
4. II only
5. I only

**Explain:** **Step 1.** $P(n)$: "$n$ is even." Substituting a concrete integer, e.g. $n=4$ (true) or $n=3$ (false), gives a statement that is true or false. So $P$ is a predicate.
**Step 2.** $Q(x)$: $x^2-x \geq 1$. This is an inequality, and any equation or inequality is a predicate. For example, $x=2$ gives $2 \geq 1$ (true) and $x=0$ gives $0 \geq 1$ (false). So $Q$ is a predicate.
**Step 3.** $R(y)$: "Draw a line of width $y\,\textrm{cm}$." Substituting a value for $y$ gives an instruction, which is neither true nor false. So $R$ is not a predicate.
**Step 4.** Therefore $P$ and $Q$ are predicates, i.e. the answer is "I and II only".

So, the correct answer is "I and II only".
---
# Question 2.4.3

? Which of the following are mathematical predicates of one variable?

- **I.** $x + 3 = 7$
- **II.** Find $y$ such that $y^2 = 9.$
- **III.** $5$ is odd.

1. I only {correct}
2. II only
3. I and III only
4. I and II only
5. III only

**Explain:** Recall: a predicate of one variable is a sentence containing one variable that becomes a statement (true or false) once a value is substituted.

**Step 1.** I: $x + 3 = 7$ is true when $x = 4$ and false otherwise. Predicate. ✓
**Step 2.** II: is an instruction. Even with a value for $y$ it is not true or false. ✗
**Step 3.** III: has no variable. It is already a statement (true), not a predicate. ✗

So I only.

So, the correct answer is "I only".
---
# Question 2.4.4

? Which of the following are mathematical predicates of one variable?

- **I.** $P(n):$ $n$ is divisible by $3.$
- **II.** $Q(x):$ $x^2+1$
- **III.** $R(t):$ $t - 2 < 0$

1. I and II only
2. III only
3. I and III only {correct}
4. II only
5. I, II and III

**Explain:** Recall: a predicate becomes true or false once its variable is given a value. An expression with a variable but no relation is not a predicate.

**Step 1.** I: for $n = 6$ it is true and for $n = 7$ it is false. Predicate. ✓
**Step 2.** II: $x^2 + 1$ evaluates to a number (for $x = 2$ it is $5$) but claims nothing. ✗
**Step 3.** III: for $t = 1$ it is true ($-1 < 0$), for $t = 5$ false. Predicate. ✓

So I and III only.

So, the correct answer is "I and III only".
---
# Back · Section 3 · Worked example 1

The "and" and "or" connectives: worked example 1

Expressing Compound Statements in Symbolic Form
---
# Question 3.1.1

? Express the statement "$5$ is prime and $5$ is odd" in symbolic form, where $C =$ "$5$ is prime" and $D=$ "$5$ is odd."

1. $C \land D$ {correct}
2. $C \lor D$
3. $D \lor (C\land D)$
4. $C \land (C\lor D)$
5. $D \land D$

**Explain:** **Step 1.** The word "and" is represented by the symbol $\land$.
**Step 2.** The sentence reads
$$\underbrace{5 \textrm{ is prime}}_{C} \quad \underbrace{\textbf{and}}_{\land} \quad \underbrace{5 \textrm{ is odd}}_{D}$$
**Step 3.** That is, $C \land D$, which is option 1.
---
# Question 3.1.2

? $\sqrt 2$ is real **or** $3$ is negative.

Consider the compound statement above and the following notations:

- $P:$ $\sqrt 2$ is real

- $Q:$ $3$ is negative

**Choose:**
Expressed in symbolic form, our statement can be written as [[$P$ {correct} / $\lor$ / $\land$]] [[$P$ / $\lor$ {correct} / $Q$ / $\land$]] [[$P$ / $\lor$ / $Q$ {correct} / $\land$]].

**Explain:** **Step 1.** The statement has two parts: "$\sqrt 2$ is real" is $P$, and "$3$ is negative" is $Q$.
**Step 2.** The word "or" is represented by the symbol $\lor$.
**Step 3.** Reading the sentence in order gives
$$\underbrace{\sqrt 2 \text{ is real}}_P \ \underbrace{\textbf{or}}_{\lor}\ \underbrace{3 \text{ is negative}}_Q,$$
that is, $P \lor Q$.
---
# Question 3.1.3

? Express the statement "$9$ is odd or $9$ is prime" in symbolic form, where $C =$ "$9$ is odd" and $D=$ "$9$ is prime."

1. $C \land D$
2. $C \lor D$ {correct}
3. $D \lor (C\land D)$
4. $C \land (C\lor D)$
5. $D \lor D$

**Explain:** Recall: the connective "or" is written $\lor$ (disjunction) and "and" is written $\land$ (conjunction).

**Step 1.** The sentence joins $C$ ("$9$ is odd") and $D$ ("$9$ is prime").
**Step 2.** The joining word is "or," so we use $\lor.$
**Step 3.** The symbolic form is $C \lor D.$
---
# Question 3.1.4

? $\pi$ is irrational **and** $4$ is odd.

Consider the compound statement above and the following notations:

-   $P:$ $\pi$ is irrational
-   $Q:$ $4$ is odd

**Choose:**
Expressed in symbolic form, our statement can be written as [[$Q$ / $\lor$ / $P$ {correct} / $\land$]] [[$\land$ {correct} / $\lor$ / $P$ / $Q$]] [[$P$ / $\land$ / $Q$ {correct} / $\lor$]].

**Explain:** Recall: "and" is the conjunction $\land.$ We keep the order of the sentence: first statement, connective, second statement.

**Step 1.** The first part, "$\pi$ is irrational," is $P.$
**Step 2.** The connective is "and," which is $\land.$
**Step 3.** The second part, "$4$ is odd," is $Q.$

So the statement is $P \land Q.$
---
# Back · Section 3 · Worked example 2

The "and" and "or" connectives: worked example 2

Expressing Nested Compound Statements in Symbolic Form
---
# Question 3.2.1

? $2$ is prime, **or** $14$ is a multiple of $7$ **and** $5.$

Express the compound statement above in symbolic form given the following notations:

- $R:$ $2$ is prime

- $S:$ $14$ is a multiple of $7$

- $T:$ $14$ is a multiple of $5$

1. $R \land (S \land T)$
2. $(R \lor S) \lor T$
3. $R \lor (S \land T)$ {correct}
4. $(R \land S) \lor T$
5. $R \lor (S \lor T)$

**Explain:** **Step 1.** "or" is $\lor$ and "and" is $\land$.
**Step 2.** The sentence has two parts separated by the comma: "$2$ is prime" and "$14$ is a multiple of $7$ and $5$".
**Step 3.** Part 1 is $R$.
**Step 4.** Part 2 reads "$14$ is a multiple of $7$ **and** $14$ is a multiple of $5$", which is $S \land T$.
**Step 5.** The two parts are joined by "or", so the statement is
$$R \lor (S \land T).$$
The answer is option c.
---
# Question 3.2.2

? $7$ is prime **or** divisible by $10,$ **and** $5$ is rational **or** less than $100.$

Express the compound statement above in symbolic form given the following notations:

- $P:$ $7$ is prime

- $D:$ $7$ is divisible by $10$

- $Q:$ $5$ is rational

- $L:$ $5$ is less than $100$

1. $(P \lor D) \lor (Q \lor L)$
2. $((P  \land D) \land Q) \land  L$
3. $(P \lor D) \land (Q \lor L)$ {correct}
4. $(P \land D) \land (Q \land L)$
5. $((P \lor D) \land Q) \lor L$

**Explain:** **Step 1.** "and" is $\land$ and "or" is $\lor$.
**Step 2.** The sentence has two parts joined by "and":
   - **Part 1:** "$7$ is prime or divisible by $10$" is $P \lor D$.
   - **Part 2:** "$5$ is rational or less than $100$" is $Q \lor L$.
**Step 3.** Joining the two parts with "and" gives
$$(P \lor D) \land (Q \lor L).$$
**Step 4.** This is option c.
---
# Question 3.2.3

? $6$ is even **and** a multiple of $3$, **or** $6$ is prime.

Express the compound statement above in symbolic form given the following notations:

-   $P:$ $6$ is even
-   $Q:$ $6$ is a multiple of $3$
-   $R:$ $6$ is prime

1. $P \land (Q \lor R)$
2. $(P \land Q) \lor R$ {correct}
3. $(P \lor Q) \land R$
4. $P \lor (Q \land R)$
5. $(P \land Q) \land R$

**Explain:** Recall: commas group the parts of a nested sentence, and each group becomes a pair of brackets.

**Step 1.** Before the comma: "$6$ is even and a multiple of $3$" is $P \land Q.$ That is one group, so it goes in brackets: $(P \land Q).$
**Step 2.** After the comma: "or $6$ is prime" joins $R$ with "or."
**Step 3.** Together: $(P \land Q) \lor R.$

Option option 1 groups the "or" first, which would be read "$6$ is even, and it is a multiple of $3$ or prime," a different sentence.
---
# Question 3.2.4

? $4$ is even **or** prime, **and** $9$ is a perfect square **or** divisible by $2.$

Express the compound statement above in symbolic form given the following notations:

-   $E:$ $4$ is even
-   $P:$ $4$ is prime
-   $S:$ $9$ is a perfect square
-   $D:$ $9$ is divisible by $2$

1. $(E \land P) \lor (S \land D)$
2. $((E \lor P) \land S) \lor D$
3. $(E \lor P) \lor (S \lor D)$
4. $(E \lor P) \land (S \lor D)$ {correct}
5. $((E \land P) \land S) \land D$

**Explain:** Recall: the comma splits the sentence into two groups. Each group gets its own brackets, and the word after the comma joins them.

**Step 1.** First group: "$4$ is even or prime" is $E \lor P.$
**Step 2.** Second group: "$9$ is a perfect square or divisible by $2$" is $S \lor D.$
**Step 3.** The word joining the groups is "and," so we get $(E \lor P) \land (S \lor D).$

Option option 2 attaches "or divisible by $2$" to the whole sentence, which breaks the second group apart.
---
# Back · Section 3 · Worked example 3

The "and" and "or" connectives: worked example 3

Finding Truth Values of Compound Statements
---
# Question 3.3.1

? $$
\underbrace{2 \vphantom{p}\textrm{ is negative} }_A \quad \underbrace{\vphantom{p}\textbf{or}}_{\lor} \quad \underbrace{0.5 \vphantom{p}\textrm{ is rational} }_B
$$

**Choose:**
For the compound statement above, we have that

$\qquad$ $A$ is  [[false {correct} / true]],
$\quad$ $B$ is  [[true {correct} / false]],
$\quad$ $A \lor B$ is  [[true {correct} / false]].

**Explain:** **Step 1.** $A$: "$2$ is negative" is false, since $2>0$.
**Step 2.** $B$: "$0.5$ is rational" is true, since $0.5=\dfrac{1}{2}$ is a ratio of integers.
**Step 3.** An "or" statement is true when at least one part is true. Here:
$$A \lor B \equiv \text{false} \lor \text{true} \equiv \text{true}$$
---
# Question 3.3.2

? $$
\underbrace{2\,|\,8}_A \quad \underbrace{\vphantom{p}\textbf{and}}_{\land} \quad \underbrace{2 \vphantom{p}\textrm{ is prime} }_B
$$

**Choose:**
For the compound statement above, we have that

$\qquad$ $A$ is  [[true {correct} / false]],
$\quad$ $B$ is  [[true {correct} / false]],
$\quad$ $A \land B$ is  [[true {correct} / false]].

**Explain:** **Step 1.** $A$ is "$2\,|\,8$". Since $8 = 2\cdot 4$, $2$ divides $8$, so $A$ is true.
**Step 2.** $B$ is "$2$ is prime". The only positive divisors of $2$ are $1$ and $2$, so $B$ is true.
**Step 3.** $A\land B$ is true when both $A$ and $B$ are true:
$$A\land B \equiv \text{true}\land\text{true}\equiv\text{true}$$
---
# Question 3.3.3

? $$
\underbrace{-1 \in \mathbb N}_A \quad \underbrace{\vphantom{p}\textbf{and}}_{\land} \quad \underbrace{3 \vphantom{p}\textrm{ is odd} }_B
$$

**Choose:**
For the compound statement above, we have that

$\qquad$ $A$ is  [[true / false {correct}]],

$\quad$ $B$ is  [[false / true {correct}]],

$\quad$ $A \land B$ is  [[false {correct} / true]].

**Explain:** Recall: $A \land B$ is true only when **both** $A$ and $B$ are true. If either part is false, the conjunction is false.

**Step 1.** $A$: $\mathbb N$ holds the positive whole numbers. $-1$ is negative, so $A$ is false.
**Step 2.** $B$: $3 = 2 \cdot 1 + 1,$ so $3$ is odd and $B$ is true.
**Step 3.** $A \land B$: one part is false, so the conjunction is false.
---
# Question 3.3.4

? $$
\underbrace{5\,|\,12}_A \quad \underbrace{\vphantom{p}\textbf{or}}_{\lor} \quad \underbrace{9 \vphantom{p}\textrm{ is even} }_B
$$

**Choose:**
For the compound statement above, we have that

$\qquad$ $A$ is  [[true / false {correct}]],

$\quad$ $B$ is  [[false {correct} / true]],

$\quad$ $A \lor B$ is  [[true / false {correct}]].

**Explain:** Recall: $A \lor B$ is true when **at least one** part is true. It is false only when both parts are false.

**Step 1.** $A$: $12 \div 5 = 2.4,$ which is not an integer, so $5$ does not divide $12.$ $A$ is false.
**Step 2.** $B$: $9 = 2 \cdot 4 + 1$ is odd, so "$9$ is even" is false.
**Step 3.** $A \lor B$: both parts are false, so the disjunction is false.
---
# Back · Section 3 · Worked example 4

The "and" and "or" connectives: worked example 4

Finding Truth Values of Complex Statements
---
# Question 3.4.1

? $$
\underbrace{2 \vphantom{|}\textrm{ is prime} }_R
\quad \underbrace{\vphantom{|}\textbf{or}}_{\lor} \quad
\underbrace{\overbrace{7 \, | \, 14}^S
\quad \overbrace{\vphantom{|}\textbf{and}}^{\land} \quad
\overbrace{5 \, | \, 14}^T }_{S \, \land \, T}
$$

**Choose:**
For the compound statement above, we have that

$\qquad$ $R$ is  [[false / true {correct}]],
$\quad$ $S \land T$ is  [[true / false {correct}]],
$\quad$ $R \lor (S \land T)$ is  [[true {correct} / false]].

**Explain:** **Step 1.** $R$: "2 is prime" is true, since 2's only positive divisors are 1 and 2.
**Step 2.** $S$: $7 \mid 14$ is true, since $14 = 7\cdot 2$. $T$: $5 \mid 14$ is false, since $14 = 5\cdot 2 + 4$, so there is a remainder.
**Step 3.** $S \land T$ needs both parts true: $$S\land T \equiv \text{true}\land\text{false}\equiv\text{false}$$
**Step 4.** $R \lor (S\land T)$ is true if at least one part is true: $$R\lor(S\land T)\equiv \text{true}\lor\text{false}\equiv\text{true}$$
---
# Question 3.4.2

? $$
\underbrace{\overbrace{3^2=9}^P
\quad \overbrace{\vphantom{|}\textbf{and}}^{\land} \quad
\overbrace{2 \vphantom{|}\textrm{ is rational}}^Q }_{P \, \land \, Q}
\quad \underbrace{\vphantom{|}\textbf{and}}_{\land} \quad
\underbrace{\sqrt5 \vphantom{|}\textrm{ is irrational} }_R
$$

**Choose:**
For the compound statement above, we have that

$\quad$ $P \land Q$ is  [[false / true {correct}]],
$\qquad$ $R$ is  [[false / true {correct}]],
$\quad$ $(P \land Q)\land R$ is  [[false / true {correct}]].

**Explain:** **Step 1.** $P$: $3^2 = 9$ is true.
**Step 2.** $Q$: $2$ is rational (since $2 = \tfrac{2}{1}$), so $Q$ is true.
**Step 3.** $P \land Q \equiv \text{true} \land \text{true} \equiv \text{true}$.
**Step 4.** $R$: $\sqrt5$ is irrational, since $5$ is not a perfect square, so $R$ is true.
**Step 5.** $(P \land Q) \land R \equiv \text{true} \land \text{true} \equiv \text{true}$.
---
# Question 3.4.3

? $$
\underbrace{2+3=5}_P
\quad \underbrace{\vphantom{|}\textbf{and}}_{\land} \quad \underbrace{\overbrace{4 \,|\, 10}^Q
\quad \overbrace{\vphantom{|}\textbf{or}}^{\lor} \quad
\overbrace{3 \,|\, 10}^R }_{Q \, \lor \, R}
$$

**Choose:**
For the compound statement above, we have that

$\qquad$ $P$ is  [[false / true {correct}]],

$\quad$ $Q \lor R$ is  [[true / false {correct}]],

$\quad$ $P \land (Q \lor R)$ is  [[true / false {correct}]].

**Explain:** Recall: work from the inside out. Find the truth values of the simple statements, then the bracketed part, then the whole.

**Step 1.** $P$: $2 + 3 = 5$ is true.
**Step 2.** $Q$: $10 \div 4 = 2.5,$ not an integer, so $Q$ is false.
**Step 3.** $R$: $10 \div 3 = 3.\overline{3},$ not an integer, so $R$ is false.
**Step 4.** $Q \lor R$: both parts are false, so it is false.
**Step 5.** $P \land (Q \lor R)$: true $\land$ false is false.
---
# Question 3.4.4

? $$
\underbrace{\overbrace{4 \vphantom{|}\textrm{ is prime}}^P
\quad \overbrace{\vphantom{|}\textbf{or}}^{\lor} \quad
\overbrace{9 \vphantom{|}\textrm{ is odd}}^Q }_{P \, \lor \, Q}
\quad \underbrace{\vphantom{|}\textbf{and}}_{\land} \quad
\underbrace{\sqrt2 \vphantom{|}\textrm{ is rational} }_R
$$

**Choose:**
For the compound statement above, we have that

$\quad$ $P \lor Q$ is  [[false / true {correct}]],

$\qquad$ $R$ is  [[true / false {correct}]],

$\quad$ $(P \lor Q)\land R$ is  [[false {correct} / true]].

**Explain:** Recall: $\lor$ needs at least one true part, and $\land$ needs both parts true.

**Step 1.** $P$: $4 = 2 \cdot 2,$ so $4$ is not prime. $P$ is false.
**Step 2.** $Q$: $9$ is odd, so $Q$ is true.
**Step 3.** $P \lor Q$: false $\lor$ true is true.
**Step 4.** $R$: $\sqrt2$ is irrational, so $R$ is false.
**Step 5.** $(P \lor Q) \land R$: true $\land$ false is false.
---
# Back · Section 4 · Worked example 1

Truth tables: worked example 1

Completing a Truth Table
---
# Question 4.1.1

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \land B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | $\textrm F$ |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ |

**Explain:** **Step 1.** $A \land B$ is true only when both $A$ and $B$ are true.
**Step 2.** Row 1: $A$ is T and $B$ is T, so $A \land B$ is $\textrm{T}$.
**Step 3.** Row 3: $A$ is F and $B$ is T. Since $A$ is false, $A \land B$ is $\textrm{F}$.
---
# Question 4.1.2

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \lor B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |

**Explain:** **Step 1.** $A \lor B$ is true if $A$ is true, $B$ is true, or both are true. Otherwise it is false.
**Step 2.** Row 2: $A = \textrm T$, $B = \textrm F$. Since $A$ is true, $A \lor B$ is $\textrm T$.
**Step 3.** Row 3: $A = \textrm F$, $B = \textrm T$. Since $B$ is true, $A \lor B$ is $\textrm T$.
**Step 4.** Row 4: $A = \textrm F$, $B = \textrm F$. Neither is true, so $A \lor B$ is $\textrm F$.

Missing values, in order: $\textrm T$, $\textrm T$, $\textrm F$.
---
# Question 4.1.3

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \lor B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ |
| $\textrm F$ | $\textrm T$ | $\textrm T$ |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |

**Explain:** Recall: $A \lor B$ is true when at least one of $A, B$ is true, and false only when both are false.

**Step 1.** Row 1: $A$ and $B$ are both true, so at least one is true. $A \lor B$ is $\textrm T.$
**Step 2.** Row 4: both are false, so $A \lor B$ is $\textrm F.$
---
# Question 4.1.4

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \land B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ |

**Explain:** Recall: $A \land B$ is true only when both $A$ and $B$ are true.

**Step 1.** Row 1 ($\textrm T,\textrm T$): both true, so $\textrm T.$
**Step 2.** Row 2 ($\textrm T,\textrm F$): $B$ is false, so $\textrm F.$
**Step 3.** Row 3 ($\textrm F,\textrm T$): $A$ is false, so $\textrm F.$
---
# Back · Section 4 · Worked example 2

Truth tables: worked example 2

Completing a Truth Table for a Compound Statement
---
# Question 4.2.1

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \lor (B \land A)\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |

**Explain:** **Step 1.** First compute $B \land A$, which is true only when both $B$ and $A$ are true: rows give T, F, F, F.

**Step 2.** Row 1: $A=\mathrm T$, $B\land A=\mathrm T$, so $A \lor (B\land A)=\mathrm T$.

**Step 3.** Row 2: $A=\mathrm T$, $B\land A=\mathrm F$, so the disjunction is $\mathrm T$ (A is true).

**Step 4.** Row 3: $A=\mathrm F$, $B\land A=\mathrm F$, so the disjunction is $\mathrm F$.

**Step 5.** Row 4: $A=\mathrm F$, $B\land A=\mathrm F$, so the disjunction is $\mathrm F$.

| $A$ | $B$ | $B\land A$ | $A \lor (B \land A)$ |
| --- | --- | --- | --- |
| T | T | T | T |
| T | F | F | T |
| F | T | F | F |
| F | F | F | F |
---
# Question 4.2.2

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \land (B \lor (A \land B)) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |

**Explain:** **Step 1.** Compute $A \land B$ for each row: T, F, F, F.
**Step 2.** Compute $B \lor (A \land B)$: row 1: $T \lor T = T$; row 2: $F \lor F = F$; row 3: $T \lor F = T$; row 4: $F \lor F = F$.
**Step 3.** Compute $A \land (B \lor (A \land B))$:
   - Row 1: $A=T$, inner $=T$, so T.
   - Row 2: $A=T$, inner $=F$, so F.
   - Row 3: $A=F$, inner $=T$, so F.
   - Row 4: $A=F$, inner $=F$, so F.

| $A$ | $B$ | $A\land B$ | $B \lor (A\land B)$ | $A \land (B \lor (A \land B))$ |
| --- | --- | --- | --- | --- |
| T | T | T | T | T |
| T | F | F | F | F |
| F | T | F | T | F |
| F | F | F | F | F |
---
# Question 4.2.3

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,B \land (A \lor B)\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |

**Explain:** Recall: evaluate the inner bracket first. $A \lor B$ is true when at least one is true. Then $B \land (\ldots)$ is true only when $B$ and the bracket are both true.

| $A$ | $B$ | $A \lor B$ | $B \land (A \lor B)$ |
| --- | --- | --- | --- |
| T | T | T | T $\land$ T = T |
| T | F | T | F $\land$ T = F |
| F | T | T | T $\land$ T = T |
| F | F | F | F $\land$ F = F |

The column is T, F, T, F, the same as the $B$ column.
---
# Question 4.2.4

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \lor (B \land (A \lor B)) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |

**Explain:** Recall: work from the innermost bracket out. $\lor$ is true if at least one side is true, and $\land$ only if both are.

| $A$ | $B$ | $A \lor B$ | $B \land (A \lor B)$ | $A \lor (B \land (A \lor B))$ |
| --- | --- | --- | --- | --- |
| T | T | T | T | T $\lor$ T = T |
| T | F | T | F | T $\lor$ F = T |
| F | T | T | T | F $\lor$ T = T |
| F | F | F | F | F $\lor$ F = F |

So the missing values are T, T, T, F.
---
# Back · Section 4 · Worked example 3

Truth tables: worked example 3

Simplifying a Compound Statement
---
# Question 4.3.1

? Simplify the statement $A \lor (B \land B).$

1. $A \land B$
2. $A \lor (A \land B)$
3. $B$
4. $A \lor B$ {correct}
5. $A$

**Explain:** **Step 1.** By the idempotent law $P \land P \equiv P$, the part in parentheses simplifies: $B \land B \equiv B$.
**Step 2.** Substituting this into the statement gives
$$A \lor (B \land B) \equiv A \lor B.$$
**Step 3.** The answer is option 4 $A \lor B$.
---
# Question 4.3.2

? Simplify the statement $(A \land A) \lor (B \lor B).$

1. $A \land B$
2. $A \lor B$ {correct}
3. $A \lor (A \land B)$
4. $(A \lor B) \land A$
5. $A \land (B \lor A)$

**Explain:** **Step 1.** By the idempotent law $P \land P \equiv P$, we have $A \land A \equiv A$.
**Step 2.** By the idempotent law $P \lor P \equiv P$, we have $B \lor B \equiv B$.
**Step 3.** Substituting these into the statement gives
$$(A \land A) \lor (B \lor B) \equiv A \lor B.$$
**Step 4.** The answer is option 2 $A \lor B$.
---
# Question 4.3.3

? Simplify the statement $(A \land A) \land B.$

1. $A$
2. $A \lor B$
3. $A \land B$ {correct}
4. $B$
5. $A \land (A \lor B)$

**Explain:** Recall: a statement joined to itself by "and" (or by "or") says nothing new: $A \land A \equiv A$ and $A \lor A \equiv A.$

**Step 1.** Replace $A \land A$ with $A.$
**Step 2.** $(A \land A) \land B \equiv A \land B.$
---
# Question 4.3.4

? Simplify the statement $(B \lor B) \land (A \land A).$

1. $B \lor A$
2. $B \land A$ {correct}
3. $B$
4. $A$
5. $B \lor (B \land A)$

**Explain:** Recall: $P \lor P \equiv P$ and $P \land P \equiv P.$

**Step 1.** $B \lor B \equiv B.$
**Step 2.** $A \land A \equiv A.$
**Step 3.** Substitute both: $(B \lor B) \land (A \land A) \equiv B \land A.$

Note the connective in the middle stays $\land.$ Only the repeated parts collapse.
---
# Back · Section 5 · Worked example 1

The "not" connective: worked example 1

Negating a Plain English Statement
---
# Question 5.1.1

? Consider the following statement.

$3$ is prime

What is the negation of this statement?

1. $3$ is not prime. {correct}
2. $-3$ is not prime.
3. $-3$ is prime.
4. $3$ is prime.
5. $3$ is not integer.

**Explain:** **Step 1.** The negation of a statement has the opposite truth value, and we form it by saying "It is not true that" the statement holds.
**Step 2.** The statement "$3$ is prime" is **true**, so its negation must be **false**.
**Step 3.** "It is not true that $3$ is prime" means "$3$ is not prime."
**Step 4.** Check the other options: "$-3$ is not prime" and "$-3$ is prime" are about a different number, "$3$ is prime" is the original statement, and "$3$ is not integer" is unrelated to primality.
**Step 5.** So the negation is "$3$ is not prime." (option 1
---
# Question 5.1.2

? Given the statement

$$
P: \textrm{$3$ does } \textbf{not} \textrm{ divide $10$}
$$

which of the following represents the statement $\neg P?$

1. $10$ does not divide $3.$
2. $3$ does not divide $10.$
3. $10$ divides $3.$
4. not $3$ divides $10.$
5. $3$ divides $10.$ {correct}

**Explain:** **Step 1.** $P$ is "$3$ does **not** divide $10$."
**Step 2.** To negate, write "It is not true that $3$ does not divide $10$."
**Step 3.** Two negations cancel ($\neg(\neg A) \equiv A$), so this means "$3$ divides $10$."
**Step 4.** Check: $P$ is true (since $10 \div 3$ is not a whole number), so $\neg P$ must be false. "$3$ divides $10$" is false, which matches.
**Step 5.** Answer: option 5 $3$ divides $10.$
---
# Question 5.1.3

? Consider the following statement.

$7$ is odd

What is the negation of this statement?

1. $-7$ is not odd.
2. $7$ is odd.
3. $7$ is not odd. {correct}
4. $-7$ is odd.
5. $7$ is not an integer.

**Explain:** Recall: the negation $\neg P$ has the opposite truth value of $P.$ To form it, keep the subject and deny the claim with "not."

**Step 1.** $P$: "$7$ is odd."
**Step 2.** $\neg P$: "$7$ is **not** odd."

Changing $7$ to $-7$ changes what the sentence is about, so option 1 and option 4 are not negations.
---
# Question 5.1.4

? Given the statement

$$
P: \textrm{$12$ is } \textbf{not} \textrm{ a multiple of $5$}
$$

which of the following represents the statement $\neg P?$

1. $5$ is not a multiple of $12.$
2. $12$ is not a multiple of $5.$
3. $5$ is a multiple of $12.$
4. not $12$ is a multiple of $5.$
5. $12$ is a multiple of $5.$ {correct}

**Explain:** Recall: negating a statement that already contains "not" removes the "not," because $\neg(\neg Q) \equiv Q.$

**Step 1.** $P$ says "$12$ is not a multiple of $5$." Write $Q$ for "$12$ is a multiple of $5,$" so $P$ is $\neg Q.$
**Step 2.** $\neg P = \neg(\neg Q) \equiv Q.$
**Step 3.** So $\neg P$ is "$12$ is a multiple of $5.$"

Swapping $12$ and $5$ (options a and option 3 changes the claim instead of negating it.
---
# Back · Section 5 · Worked example 2

The "not" connective: worked example 2

Expressing a Negated Sentence in Symbolic Form
---
# Question 5.2.1

? $1$ is **not** both even and odd.

Express the compound statement above in symbolic form given the following:

- $P:$ $1$ is even

- $Q:$ $1$ is odd

1. $\neg P \land \neg Q$
2. $\neg (P \land Q)$ {correct}
3. $\neg P \land Q$
4. $\neg P \lor Q$
5. $\neg (P \lor Q)$

**Explain:** **Step 1.** The statement "$1$ is both even and odd" is written symbolically as $P \land Q$.
**Step 2.** The statement says $1$ is **not** both even and odd, so we negate the whole conjunction: $\neg (P \land Q)$.
**Step 3.** Check against the other options: $\neg P \land \neg Q$ means "not even and not odd", and $\neg (P \lor Q)$ means "neither even nor odd". Neither of these matches "not both". The negation must apply to the entire "both" statement.
**Step 4.** The answer is option 2 $\neg (P \land Q)$.
---
# Question 5.2.2

? $5$ is **not** an irrational number, and $\pi$ is **not** a rational number.

Express the compound statement above in symbolic form given the following:

- $P:$ $5$ is an irrational number

- $Q:$ $\pi$ is a rational number

1. $\neg(\neg P \land \neg Q)$
2. $P \land \neg Q$
3. $\neg P \land Q$
4. $\neg (P\land Q)$
5. $\neg P \land \neg Q$ {correct}

**Explain:** **Step 1.** "$5$ is **not** an irrational number" is the negation of $P$, so it is $\neg P.$
**Step 2.** "$\pi$ is **not** a rational number" is the negation of $Q$, so it is $\neg Q.$
**Step 3.** The word "and" is the symbol $\land$, so the whole statement is $$\neg P \land \neg Q.$$
**Step 4.** This matches option e.
---
# Question 5.2.3

? $4$ is **not** both prime and even.

Express the compound statement above in symbolic form given the following:

-   $P:$ $4$ is prime
-   $Q:$ $4$ is even

1. $\neg P \land \neg Q$
2. $\neg P \lor Q$
3. $\neg (P \land Q)$ {correct}
4. $\neg (P \lor Q)$
5. $\neg P \land Q$

**Explain:** Recall: "not both $P$ and $Q$" denies the whole conjunction, so the $\neg$ goes outside the bracket: $\neg(P \land Q).$

**Step 1.** "both prime and even" is $P \land Q.$
**Step 2.** "not both" negates that whole claim: $\neg(P \land Q).$

Option option 1 would say "$4$ is not prime and not even," which is a stronger claim than "not both.
---
# Question 5.2.4

? $\sqrt 9$ is **not** irrational, or $0$ is **not** positive.

Express the compound statement above in symbolic form given the following:

-   $P:$ $\sqrt 9$ is irrational
-   $Q:$ $0$ is positive

1. $\neg (P \lor Q)$
2. $\neg P \lor Q$
3. $\neg P \lor \neg Q$ {correct}
4. $P \lor \neg Q$
5. $\neg(\neg P \lor \neg Q)$

**Explain:** Recall: each "not" here sits inside its own part of the sentence, so each part gets its own $\neg.$

**Step 1.** "$\sqrt9$ is not irrational" is $\neg P.$
**Step 2.** "$0$ is not positive" is $\neg Q.$
**Step 3.** They are joined by "or": $\neg P \lor \neg Q.$
---
# Back · Section 5 · Worked example 3

The "not" connective: worked example 3

Completing a Truth Table for a Compound Statement
---
# Question 5.3.1

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,\neg A \land B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |

**Explain:** **Step 1.** Add a column for $\neg A$, with truth values opposite those of $A$: F, F, T, T.
**Step 2.** $\neg A \land B$ is true only when both $\neg A$ and $B$ are true.
**Step 3.** Row 1: $\neg A = \text{F}$, $B = \text{T}$, so F.
**Step 4.** Row 2: $\neg A = \text{F}$, $B = \text{F}$, so F.
**Step 5.** Row 3: $\neg A = \text{T}$, $B = \text{T}$, so T.
**Step 6.** Row 4: $\neg A = \text{T}$, $B = \text{F}$, so F.

| $A$ | $B$ | $\neg A$ | $\neg A \land B$ |
| --- | --- | --- | --- |
| T | T | F | F |
| T | F | F | F |
| F | T | T | T |
| F | F | T | F |
---
# Question 5.3.2

? Find the missing values in the following truth table:

**Choose:**
| $\,P\,$ | $\,Q\,$ | $\, \neg (P \lor Q)\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |

**Explain:** **Step 1.** First find $P \lor Q$, which is true when at least one of $P$, $Q$ is true.
   - $P=T, Q=T$: $P\lor Q = T$
   - $P=T, Q=F$: $P\lor Q = T$
   - $P=F, Q=T$: $P\lor Q = T$
   - $P=F, Q=F$: $P\lor Q = F$
**Step 2.** Negate each value to get $\neg(P\lor Q)$:
   - Row 1: $\neg T = F$
   - Row 2: $\neg T = F$
   - Row 3: $\neg T = F$
   - Row 4: $\neg F = T$
**Step 3.** Missing values, top to bottom: F, F, F, T.
---
# Question 5.3.3

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \land \neg B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |

**Explain:** Recall: $\neg B$ flips $B.$ Then $A \land \neg B$ is true only when $A$ is true and $\neg B$ is true.

| $A$ | $B$ | $\neg B$ | $A \land \neg B$ |
| --- | --- | --- | --- |
| T | T | F | F |
| T | F | T | T |
| F | T | F | F |
| F | F | T | F |
---
# Question 5.3.4

? Find the missing values in the following truth table:

**Choose:**
| $\,P\,$ | $\,Q\,$ | $\, \neg (\neg P \lor Q)\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |

**Explain:** Recall: work inside out. Flip $P$ first, then form the "or," then flip the result.

| $P$ | $Q$ | $\neg P$ | $\neg P \lor Q$ | $\neg(\neg P \lor Q)$ |
| --- | --- | --- | --- | --- |
| T | T | F | T | F |
| T | F | F | F | T |
| F | T | T | T | F |
| F | F | T | T | F |
---
# Back · Section 5 · Worked example 4

The "not" connective: worked example 4

Simplifying a Double Negation
---
# Question 5.4.1

? Simplify the statement $\neg (\neg A) \lor \neg B.$

1. $A \lor \neg B$ {correct}
2. $\neg A \lor \neg B$
3. $A \land \neg B$
4. $A \lor B$
5. $\neg A \lor B$

**Explain:** **Step 1.** Two negations in a row cancel, so $\neg(\neg A)$ simplifies to $A.$
**Step 2.** The term $\neg B$ has only one negation, so it stays as $\neg B.$
**Step 3.** Therefore the statement simplifies to $$A \lor \neg B.$$
This is option a.
---
# Question 5.4.2

? Simplify the statement $\neg(\neg(A \lor B)) \land  \neg(\neg B).$

1. $\neg(A \lor B) \land B$
2. $(A \lor B) \land B$ {correct}
3. $(A \lor B) \land \neg B$
4. $(\neg A \lor B) \land B$
5. $(A \lor \neg B) \land \neg B$

**Explain:** **Step 1.** Two negations in a row cancel, so $\neg(\neg(A \lor B))$ simplifies to $A \lor B.$
**Step 2.** Likewise, $\neg(\neg B)$ simplifies to $B.$
**Step 3.** Combining these gives
$$(A \lor B) \land B.$$
This is option b.
---
# Question 5.4.3

? Simplify the statement $\neg A \land \neg (\neg B).$

1. $\neg A \land B$ {correct}
2. $A \land B$
3. $\neg A \lor B$
4. $\neg A \land \neg B$
5. $A \land \neg B$

**Explain:** Recall the double negation law: $\neg(\neg P) \equiv P.$ Two "nots" cancel.

**Step 1.** Only $B$ has two negations: $\neg(\neg B) \equiv B.$
**Step 2.** $\neg A$ has one negation, so it stays.
**Step 3.** $\neg A \land \neg(\neg B) \equiv \neg A \land B.$
---
# Question 5.4.4

? Simplify the statement $\neg(\neg A) \lor \neg(\neg(A \land \neg B)).$

1. $\neg A \lor (A \land \neg B)$
2. $A \lor (A \land \neg B)$ {correct}
3. $A \lor (\neg A \land B)$
4. $A \land (A \lor \neg B)$
5. $\neg A \lor (\neg A \land B)$

**Explain:** Recall the double negation law: $\neg(\neg P) \equiv P,$ even when $P$ is a whole bracket.

**Step 1.** $\neg(\neg A) \equiv A.$
**Step 2.** $\neg(\neg(A \land \neg B)) \equiv A \land \neg B.$ The single $\neg$ on $B$ inside the bracket is untouched.
**Step 3.** The connective between them is still $\lor$: $A \lor (A \land \neg B).$
---
# Back · Section 6 · Worked example 1

Logical equivalence: worked example 1

Completing a Truth Table
---
# Question 6.1.1

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\, \neg((A \land B) \land A)   \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |

**Explain:** **Step 1.** Row $A\equiv \textrm T, B\equiv \textrm T$: $A\land B\equiv \textrm T$, then $(A\land B)\land A\equiv \textrm T\land \textrm T\equiv \textrm T$, so $\neg \textrm T\equiv \textrm F$.
**Step 2.** Row $A\equiv \textrm T, B\equiv \textrm F$: $A\land B\equiv \textrm F$, then $\textrm F\land \textrm T\equiv \textrm F$, so $\neg \textrm F\equiv \textrm T$.
**Step 3.** Row $A\equiv \textrm F, B\equiv \textrm T$: $A\land B\equiv \textrm F$, then $\textrm F\land \textrm F\equiv \textrm F$, so $\neg \textrm F\equiv \textrm T$.
**Step 4.** Row $A\equiv \textrm F, B\equiv \textrm F$: $A\land B\equiv \textrm F$, then $\textrm F\land \textrm F\equiv \textrm F$, so $\neg \textrm F\equiv \textrm T$.

The missing values are F, T, T, T in order.
---
# Question 6.1.2

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\, \neg (A \land (\neg B \lor A)) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** **Step 1.** Row $A\equiv\textrm T,\ B\equiv\textrm T$:
$$\neg(\textrm T\land(\neg\textrm T\lor\textrm T))\equiv\neg(\textrm T\land(\textrm F\lor\textrm T))\equiv\neg(\textrm T\land\textrm T)\equiv\neg\textrm T\equiv\textrm F$$
**Step 2.** Row $A\equiv\textrm T,\ B\equiv\textrm F$:
$$\neg(\textrm T\land(\neg\textrm F\lor\textrm T))\equiv\neg(\textrm T\land(\textrm T\lor\textrm T))\equiv\neg(\textrm T\land\textrm T)\equiv\neg\textrm T\equiv\textrm F$$
**Step 3.** Row $A\equiv\textrm F,\ B\equiv\textrm T$:
$$\neg(\textrm F\land(\neg\textrm T\lor\textrm F))\equiv\neg(\textrm F\land(\textrm F\lor\textrm F))\equiv\neg(\textrm F\land\textrm F)\equiv\neg\textrm F\equiv\textrm T$$
**Step 4.** Row $A\equiv\textrm F,\ B\equiv\textrm F$:
$$\neg(\textrm F\land(\neg\textrm F\lor\textrm F))\equiv\neg(\textrm F\land(\textrm T\lor\textrm F))\equiv\neg(\textrm F\land\textrm T)\equiv\neg\textrm F\equiv\textrm T$$
**Step 5.** The missing values are F, F, T, T. These match $\neg A$, as expected, since $A\land(\neg B\lor A)\equiv A$.
---
# Question 6.1.3

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\, \neg((A \lor B) \lor A)   \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |

**Explain:** Recall: work from the innermost bracket out, and flip the result at the end because of the outer $\neg.$

| $A$ | $B$ | $A \lor B$ | $(A \lor B) \lor A$ | $\neg((A \lor B) \lor A)$ |
| --- | --- | --- | --- | --- |
| T | T | T | T | F |
| T | F | T | T | F |
| F | T | T | T | F |
| F | F | F | F | T |
---
# Question 6.1.4

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\, \neg (B \land (\neg A \lor B)) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** Recall: work inside out. Flip $A,$ form the "or," form the "and" with $B,$ then flip.

| $A$ | $B$ | $\neg A$ | $\neg A \lor B$ | $B \land (\neg A \lor B)$ | $\neg(\ldots)$ |
| --- | --- | --- | --- | --- | --- |
| T | T | F | T | T | F |
| T | F | F | F | F | T |
| F | T | T | T | T | F |
| F | F | T | T | F | T |
---
# Back · Section 6 · Worked example 2

Logical equivalence: worked example 2

Identifying Equivalent Statements Using Partially Completed Truth Tables
---
# Question 6.2.1

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,\neg (A \land B) \,$ | $\,\neg A \lor \neg B \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] | $\textrm T$ |
| $\textrm F$ | $\textrm F$ | $\textrm T$ | $\textrm T$ |

Using your results, complete the following statement:

$\neg (A \land B)$ [[$\equiv$ {correct} / $\not\equiv$]] $\neg A \lor \neg B$

**Explain:** **Step 1.** Row 1 ($A\equiv \textrm T$, $B\equiv \textrm T$): $$\neg A \lor \neg B \equiv \textrm F \lor \textrm F \equiv \textrm F$$
**Step 2.** Row 2 ($A\equiv \textrm T$, $B\equiv \textrm F$): $$\neg A \lor \neg B \equiv \textrm F \lor \textrm T \equiv \textrm T$$
**Step 3.** Row 3 ($A\equiv \textrm F$, $B\equiv \textrm T$): $$\neg (A \land B) \equiv \neg(\textrm F \land \textrm T) \equiv \neg \textrm F \equiv \textrm T$$
**Step 4.** Completed columns: $\neg(A\land B)$ is $(\textrm F,\textrm T,\textrm T,\textrm T)$ and $\neg A\lor\neg B$ is $(\textrm F,\textrm T,\textrm T,\textrm T)$. They match, so $\neg (A \land B) \equiv \neg A \lor \neg B$.
---
# Question 6.2.2

? Find the missing values in the following truth table:

**Choose:**
| $\,P\,$ | $\,Q\,$ | $\, \neg P \lor \neg (Q \lor P) \,$ | $\, \neg (P \land Q) \lor \neg P \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] | $\textrm T$ |
| $\textrm F$ | $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm T$ | $\textrm T$ |

Using your results, complete the following statement:

$\neg P \lor \neg (Q \lor P)$ [[$\equiv$ / $\not\equiv$ {correct}]] $\neg (P \land Q) \lor \neg P$

**Explain:** **Step 1.** Row $P\equiv T, Q\equiv T$, second statement: $\neg(T\land T)\lor\neg T \equiv \neg T\lor F \equiv F\lor F \equiv F$.
**Step 2.** Row $P\equiv T, Q\equiv F$, first statement: $\neg T\lor\neg(F\lor T)\equiv F\lor\neg T\equiv F\lor F\equiv F$.
**Step 3.** Row $P\equiv F, Q\equiv T$, second statement: $\neg(F\land T)\lor\neg F\equiv \neg F\lor T\equiv T\lor T\equiv T$.
**Step 4.** Completed columns: $\neg P\lor\neg(Q\lor P)$ is $(F,F,T,T)$ and $\neg(P\land Q)\lor\neg P$ is $(F,T,T,T)$.
**Step 5.** The columns differ in row 2 ($P\equiv T, Q\equiv F$), so the statements are not logically equivalent:
$$\neg P\lor\neg(Q\lor P)\not\equiv\neg(P\land Q)\lor\neg P$$
---
# Question 6.2.3

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,\neg (A \lor B) \,$ | $\,\neg A \land \neg B \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] | $\textrm F$ |
| $\textrm F$ | $\textrm F$ | $\textrm T$ | $\textrm T$ |

Using your results, complete the following statement:

$\neg (A \lor B)$ [[$\not\equiv$ / $\equiv$ {correct}]] $\neg A \land \neg B$

**Explain:** Recall: two statements are logically equivalent ($\equiv$) when their truth-table columns match in every row.

**Step 1.** Row 1, $\neg A \land \neg B$: $\neg A$ is F, so the "and" is F.
**Step 2.** Row 2, $\neg A \land \neg B$: $\neg A$ is F, so F.
**Step 3.** Row 3, $\neg(A \lor B)$: $A \lor B$ is F $\lor$ T = T, so its negation is F.
**Step 4.** Full columns: $\neg(A \lor B)$ is F, F, F, T and $\neg A \land \neg B$ is F, F, F, T. They match in every row, so $\neg(A \lor B) \equiv \neg A \land \neg B.$
---
# Question 6.2.4

? Find the missing values in the following truth table:

**Choose:**
| $\,P\,$ | $\,Q\,$ | $\, \neg P \land \neg (Q \land P) \,$ | $\, \neg (P \lor Q) \lor \neg P \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] | $\textrm F$ |
| $\textrm F$ | $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm T$ | $\textrm T$ |

Using your results, complete the following statement:

$\neg P \land \neg (Q \land P)$ [[$\equiv$ {correct} / $\not\equiv$]] $\neg (P \lor Q) \lor \neg P$

**Explain:** Recall: compare the two finished columns row by row. They are equivalent only if every row matches.

**Step 1.** Row 1, right column ($P,Q$ both T): $\neg(P \lor Q)$ is $\neg$T = F, and $\neg P$ is F. F $\lor$ F = **F**.
**Step 2.** Row 2, left column ($P$ T, $Q$ F): $\neg P$ is F, so the "and" is **F** whatever the other part is.
**Step 3.** Row 3, right column ($P$ F, $Q$ T): $\neg(P \lor Q)$ is $\neg$T = F, but $\neg P$ is T. F $\lor$ T = **T**.
**Step 4.** Full columns: left F, F, T, T and right F, F, T, T. Every row matches, so the statements are equivalent: $\equiv.$
---
# Back · Section 6 · Worked example 3

Logical equivalence: worked example 3

Identifying Logically Equivalent Statements
---
# Question 6.3.1

? Which of the following statements are logically equivalent?

- **I.** $\neg A \land B$
- **II.** $\neg (A \lor \neg B)$
- **III.** $A \lor \neg B$

1. I and II only {correct}
2. II and III only
3. I, II, and III
4. I and III only
5. None of those listed

**Explain:** **Step 1.** Label the statements: I. $\neg A \land B$, II. $\neg (A \lor \neg B)$, III. $A \lor \neg B$. Build a truth table with helper columns $\neg A$, $\neg B$ and $A \lor \neg B$.

| $A$ | $B$ | $\neg A$ | $\neg B$ | I: $\neg A \land B$ | $A \lor \neg B$ (III) | II: $\neg(A \lor \neg B)$ |
| --- | --- | --- | --- | --- | --- | --- |
| T | T | F | F | F | T | F |
| T | F | F | T | F | T | F |
| F | T | T | F | T | F | T |
| F | F | T | T | F | T | F |

**Step 2.** Example row, $A \equiv \textrm F,\ B \equiv \textrm T$: $\neg A \land B \equiv \textrm T \land \textrm T \equiv \textrm T$, and $\neg(A \lor \neg B) \equiv \neg(\textrm F \lor \textrm F) \equiv \neg \textrm F \equiv \textrm T$.

**Step 3.** The truth columns are I: (F, F, T, F), II: (F, F, T, F), III: (T, T, F, T).

**Step 4.** I and II have identical truth tables, so they are logically equivalent. III is the opposite of II, so it is not equivalent to either.

So, the correct answer is "I and II only".
---
# Question 6.3.2

? Which of the following statements are logically equivalent?

- **I.** $X \land \neg Y$
- **II.** $\neg (Y \lor \neg X)$
- **III.** $\neg Y \land (X \lor X)$

1. I and III only
2. I, II, and III {correct}
3. None of those listed
4. I and II only
5. II and III only

**Explain:** **Step 1.** Label the statements: I is $X \land \neg Y$, II is $\neg(Y \lor \neg X)$, III is $\neg Y \land (X \lor X)$.

**Step 2.** Build a truth table, evaluating each row.

- $X=\text{T},Y=\text{T}$:
  - I: $\text{T}\land\text{F}\equiv\text{F}$.
  - II: $\neg(\text{T}\lor\text{F})\equiv\neg\text{T}\equiv\text{F}$.
  - III: $\text{F}\land(\text{T}\lor\text{T})\equiv\text{F}\land\text{T}\equiv\text{F}$.
- $X=\text{T},Y=\text{F}$:
  - I: $\text{T}\land\text{T}\equiv\text{T}$.
  - II: $\neg(\text{F}\lor\text{F})\equiv\neg\text{F}\equiv\text{T}$.
  - III: $\text{T}\land(\text{T}\lor\text{T})\equiv\text{T}$.
- $X=\text{F},Y=\text{T}$:
  - I: $\text{F}\land\text{F}\equiv\text{F}$.
  - II: $\neg(\text{T}\lor\text{T})\equiv\neg\text{T}\equiv\text{F}$.
  - III: $\text{F}\land(\text{F}\lor\text{F})\equiv\text{F}$.
- $X=\text{F},Y=\text{F}$:
  - I: $\text{F}\land\text{T}\equiv\text{F}$.
  - II: $\neg(\text{F}\lor\text{T})\equiv\neg\text{T}\equiv\text{F}$.
  - III: $\text{T}\land(\text{F}\lor\text{F})\equiv\text{T}\land\text{F}\equiv\text{F}$.

**Step 3.** All three columns are $(\text{F},\text{T},\text{F},\text{F})$, so the three statements have the same truth table.

**Step 4.** Therefore all three are logically equivalent: **I, II, and III**.

So, the correct answer is "I, II, and III".
---
# Question 6.3.3

? Which of the following statements are logically equivalent?

- **I.** $A \land \neg B$
- **II.** $\neg (\neg A \lor B)$
- **III.** $\neg A \lor B$

1. I and II only {correct}
2. II and III only
3. I, II, and III
4. I and III only
5. None of those listed

**Explain:** Recall: statements are equivalent when their truth-table columns are identical.

| $A$ | $B$ | I: $A \land \neg B$ | III: $\neg A \lor B$ | II: $\neg(\neg A \lor B)$ |
| --- | --- | --- | --- | --- |
| T | T | F | T | F |
| T | F | T | F | T |
| F | T | F | T | F |
| F | F | F | T | F |

Column II is column III flipped. Columns I and II are identical (F, T, F, F), and III is different. So I and II only.

So, the correct answer is "I and II only".
---
# Question 6.3.4

? Which of the following statements are logically equivalent?

- **I.** $\neg X \lor Y$
- **II.** $\neg (X \land \neg Y)$
- **III.** $(Y \lor Y) \lor \neg X$

1. I and III only
2. I, II, and III {correct}
3. None of those listed
4. I and II only
5. II and III only

**Explain:** Recall: build each column and compare row by row.

| $X$ | $Y$ | I: $\neg X \lor Y$ | $X \land \neg Y$ | II: $\neg(X \land \neg Y)$ | III: $(Y \lor Y) \lor \neg X$ |
| --- | --- | --- | --- | --- | --- |
| T | T | T | F | T | T $\lor$ F = T |
| T | F | F | T | F | F $\lor$ F = F |
| F | T | T | F | T | T $\lor$ T = T |
| F | F | T | F | T | F $\lor$ T = T |

All three columns are T, F, T, T, so I, II, and III are all equivalent.

So, the correct answer is "I, II, and III".
---
# Back · Section 7 · Worked example 1

De Morgan's laws: worked example 1

Negating a Sentence Containing a Conjunction
---
# Question 7.1.1

? $\qquad$ $5 > 3$ and $7$ is even.

What is the negation of the compound statement above?

1. $5 <  3$ and $7$ is odd
2. $5 \leq 3$ or $7$ is even
3. $5 > 3$ or $7$ is even
4. $5 \leq 3$ or $7$ is odd {correct}
5. $5 \leq 3$ and $7$ is odd

**Explain:** **Step 1.** Write the statement as a conjunction $A \land B$, where $A$ is "$5 > 3$" and $B$ is "$7$ is even".
**Step 2.** Apply De Morgan's law for conjunctions: $$\neg(A \land B) \equiv \neg A \lor \neg B.$$
**Step 3.** Negate each part: $\neg(5 > 3)$ is $5 \leq 3$, and $\neg(7 \text{ is even})$ is "$7$ is odd".
**Step 4.** The "and" flips to "or", so the negation is $$5 \leq 3 \text{ or } 7 \text{ is odd}.$$
**Step 5.** This matches option d.
---
# Question 7.1.2

? $\qquad$ $5$ is prime and $\big\{ 5 \big\}$ is not empty.

What is the negation of the compound statement above?

1. $5$ is not prime and $\big\{ 5 \big\}$ is not empty
2. $5$ is not prime or $\big\{ 5 \big\}$ is not empty
3. $5$ is not prime and $\big\{ 5 \big\}$ is empty
4. $5$ is prime or $\big\{ 5 \big\}$ is not empty
5. $5$ is not prime or $\big\{ 5 \big\}$ is empty {correct}

**Explain:** **Step 1.** Let $A$ = "$5$ is prime" and $B$ = "$\{5\}$ is not empty". The statement is $A \land B$.
**Step 2.** By De Morgan's law for conjunctions: $$\neg(A \land B) \equiv \neg A \lor \neg B.$$
**Step 3.** $\neg A$ = "$5$ is not prime".
**Step 4.** $\neg B$ = "$\{5\}$ is empty" (the negation of "not empty").
**Step 5.** So the negation is "$5$ is not prime or $\{5\}$ is empty", which is option 5.
---
# Question 7.1.3

? $\qquad$ $4 < 9$ and $15$ is prime.

What is the negation of the compound statement above?

1. $4 > 9$ and $15$ is not prime
2. $4 \geq 9$ or $15$ is prime
3. $4 < 9$ or $15$ is prime
4. $4 \geq 9$ or $15$ is not prime {correct}
5. $4 \geq 9$ and $15$ is not prime

**Explain:** Recall De Morgan's law: $\neg(P \land Q) \equiv \neg P \lor \neg Q.$ Negate each part **and** change "and" to "or."

**Step 1.** $\neg(4 < 9)$ is $4 \geq 9.$ The opposite of "less than" is "greater than or equal to."
**Step 2.** $\neg$("$15$ is prime") is "$15$ is not prime."
**Step 3.** Change "and" to "or": "$4 \geq 9$ or $15$ is not prime."

Option option 5 keeps "and," and option 1 uses $>$ instead of $\geq.$
---
# Question 7.1.4

? $\qquad$ $8$ is even and $\{2\} \cap \{3\}$ is empty.

What is the negation of the compound statement above?

1. $8$ is not even and $\{2\} \cap \{3\}$ is not empty
2. $8$ is not even or $\{2\} \cap \{3\}$ is empty
3. $8$ is even or $\{2\} \cap \{3\}$ is not empty
4. $8$ is not even or $\{2\} \cap \{3\}$ is not empty {correct}
5. $8$ is not even and $\{2\} \cap \{3\}$ is empty

**Explain:** Recall De Morgan's law: $\neg(P \land Q) \equiv \neg P \lor \neg Q.$

**Step 1.** $P$: "$8$ is even," so $\neg P$: "$8$ is not even."
**Step 2.** $Q$: "$\{2\} \cap \{3\}$ is empty," so $\neg Q$: "$\{2\} \cap \{3\}$ is not empty."
**Step 3.** Join with "or": "$8$ is not even or $\{2\} \cap \{3\}$ is not empty.
---
# Back · Section 7 · Worked example 2

De Morgan's laws: worked example 2

Negating a Sentence Containing a Disjunction
---
# Question 7.2.1

? $\qquad$ $7 = 5$ or $-3 \geq 0.$

What is the negation of the compound statement above?

1. $7 \neq 5$ and $-3 < 0$ {correct}
2. $7 = 5$ and $-3 < 0$
3. $7 \neq 5$ or $-3 > 0$
4. $7 \neq 5$ or $-3 \leq 0$
5. $7 \neq 5$ and $-3 > 0$

**Explain:** **Step 1.** Write the statement as $A \lor B$, where $A$ is "$7 = 5$" and $B$ is "$-3 \geq 0$".
**Step 2.** De Morgan's law for disjunctions: $$\neg(A \lor B) \equiv \neg A \land \neg B.$$
**Step 3.** Negate each part: $\neg(7 = 5)$ is $7 \neq 5$, and $\neg(-3 \geq 0)$ is $-3 < 0$.
**Step 4.** The "or" becomes "and", so the negation is $$7 \neq 5 \textrm{ and } -3 < 0.$$
**Step 5.** This matches option 1.
---
# Question 7.2.2

? $\qquad$ $3 \, | \, 18$ or $11$ is not prime.

What is the negation of the compound statement above?

1. $3 \, | \, 18$ and $11$ is not prime
2. $3 \, | \, 18$ and $11$ is prime
3. $3 \!\not{|} \, 18$ and $11$ is prime {correct}
4. $3 \, | \, 18$ or $11$ is prime
5. $3 \!\not{|} \, 18$ or $11$ is prime

**Explain:** **Step 1.** Let $A$ = "$3 \mid 18$" and $B$ = "$11$ is not prime". The statement is $A \lor B$.
**Step 2.** De Morgan's law for disjunctions: $\neg(A \lor B) \equiv \neg A \land \neg B$.
**Step 3.** Negate each part: $\neg A$ = "$3 \!\not{|}\, 18$", and $\neg B$ = "$11$ is prime".
**Step 4.** Combine with "and":
$$\neg(3 \mid 18 \lor 11\text{ is not prime}) \equiv 3 \!\not{|}\, 18 \land 11\text{ is prime}.$$
**Step 5.** This matches option 3.
---
# Question 7.2.3

? $\qquad$ $2 > 6$ or $-1 \leq 0.$

What is the negation of the compound statement above?

1. $2 \leq 6$ and $-1 > 0$ {correct}
2. $2 > 6$ and $-1 > 0$
3. $2 \leq 6$ or $-1 > 0$
4. $2 < 6$ and $-1 \geq 0$
5. $2 \leq 6$ or $-1 \leq 0$

**Explain:** Recall De Morgan's law: $\neg(P \lor Q) \equiv \neg P \land \neg Q.$ Negate each part and change "or" to "and."

**Step 1.** $\neg(2 > 6)$ is $2 \leq 6.$
**Step 2.** $\neg(-1 \leq 0)$ is $-1 > 0.$
**Step 3.** Change "or" to "and": "$2 \leq 6$ and $-1 > 0.$"

Option option 4 uses $<$ and $\geq,$ which are not the exact opposites of $>$ and $\leq.$
---
# Question 7.2.4

? $\qquad$ $5 \, | \, 20$ or $9$ is not odd.

What is the negation of the compound statement above?

1. $5 \, | \, 20$ and $9$ is not odd
2. $5 \, | \, 20$ and $9$ is odd
3. $5 \!\not{|} \, 20$ and $9$ is odd {correct}
4. $5 \, | \, 20$ or $9$ is odd
5. $5 \!\not{|} \, 20$ or $9$ is odd

**Explain:** Recall: $\neg(P \lor Q) \equiv \neg P \land \neg Q,$ and $\neg(\neg Q) \equiv Q.$

**Step 1.** $\neg(5 \mid 20)$ is $5 \nmid 20.$
**Step 2.** $\neg$("$9$ is not odd") removes the "not": "$9$ is odd."
**Step 3.** Change "or" to "and": "$5 \nmid 20$ and $9$ is odd.
---
# Back · Section 7 · Worked example 3

De Morgan's laws: worked example 3

Simplifying a Statement Using De Morgan's Laws
---
# Question 7.3.1

? Simplify the statement $\neg ( \neg X \land \neg Y )$ using De Morgan's laws.

1. $X \lor \neg Y$
2. $\neg X \lor Y$
3. $X \lor Y$ {correct}
4. $X \land Y$
5. $\neg X \land Y$

**Explain:** **Step 1.** Apply De Morgan's law for conjunctions, $\neg(A \land B) \equiv \neg A \lor \neg B$, with $A = \neg X$ and $B = \neg Y$:
$$\neg(\neg X \land \neg Y) \equiv \neg(\neg X) \lor \neg(\neg Y)$$
**Step 2.** Use the double negation $\neg(\neg X) \equiv X$ and $\neg(\neg Y) \equiv Y$:
$$\neg(\neg X) \lor \neg(\neg Y) \equiv X \lor Y$$
**Step 3.** So the simplified statement is $X \lor Y$, which is option 3.
---
# Question 7.3.2

? Rewrite the statement $\neg ( \neg M \lor (M \land \neg N) )$ using De Morgan's laws.

1. $\neg M  \lor ( \neg M \lor N )$
2. $M  \land ( \neg M \land N )$
3. $M  \land ( \neg M \lor N )$ {correct}
4. $\neg M  \land ( M \land \neg N )$
5. $M  \lor ( \neg M \lor N )$

**Explain:** **Step 1.** Apply De Morgan's law for disjunctions, $\neg(A \lor B) \equiv \neg A \land \neg B$, with $A = \neg M$ and $B = (M \land \neg N)$:
$$\neg(\neg M \lor (M \land \neg N)) \equiv \neg(\neg M) \land \neg(M \land \neg N)$$
**Step 2.** Simplify the double negation: $\neg(\neg M) \equiv M$.
**Step 3.** Apply De Morgan's law for conjunctions, $\neg(A \land B) \equiv \neg A \lor \neg B$, to the second part:
$$\neg(M \land \neg N) \equiv \neg M \lor \neg(\neg N) \equiv \neg M \lor N$$
**Step 4.** Combine the results:
$$M \land (\neg M \lor N)$$
This is option c.
---
# Question 7.3.3

? Simplify the statement $\neg ( \neg A \lor \neg B )$ using De Morgan's laws.

1. $A \lor \neg B$
2. $\neg A \land B$
3. $A \land B$ {correct}
4. $A \lor B$
5. $\neg A \lor B$

**Explain:** Recall: $\neg(P \lor Q) \equiv \neg P \land \neg Q,$ and $\neg(\neg P) \equiv P.$

**Step 1.** De Morgan: $\neg(\neg A \lor \neg B) \equiv \neg(\neg A) \land \neg(\neg B).$
**Step 2.** Cancel the double negations: $A \land B.$
---
# Question 7.3.4

? Rewrite the statement $\neg ( \neg P \land (P \lor \neg Q) )$ using De Morgan's laws.

1. $P \lor ( \neg P \land Q )$ {correct}
2. $P \land ( \neg P \lor Q )$
3. $\neg P \lor ( P \land \neg Q )$
4. $P \lor ( \neg P \lor Q )$
5. $\neg P \land ( P \lor \neg Q )$

**Explain:** Recall: $\neg(X \land Y) \equiv \neg X \lor \neg Y$ and $\neg(X \lor Y) \equiv \neg X \land \neg Y.$ Apply them from the outside in.

**Step 1.** Outer bracket is an "and," with $X = \neg P$ and $Y = P \lor \neg Q$: $\neg(\neg P) \lor \neg(P \lor \neg Q).$
**Step 2.** $\neg(\neg P) \equiv P.$
**Step 3.** Inner bracket is an "or": $\neg(P \lor \neg Q) \equiv \neg P \land \neg(\neg Q) \equiv \neg P \land Q.$
**Step 4.** Together: $P \lor (\neg P \land Q).$
---
# Back · Section 8 · Worked example 1

Associative and commutative laws: worked example 1

Simplifying Sentences Using the Associative Law
---
# Question 8.1.1

? Simplify the sentence "The tree is tall, or it is tall or green."

1. The tree is tall and green.
2. The tree is green.
3. The tree is tall but not green.
4. The tree is tall.
5. The tree is tall or green. {correct}

**Explain:** **Step 1.** Let $T$ = "the tree is tall" and $G$ = "the tree is green". The sentence "The tree is tall, or it is tall or green" is $T \lor (T \lor G)$.
**Step 2.** Using the associative law, move the comma: $T \lor (T \lor G) \equiv (T \lor T) \lor G$. In words: "The tree is tall or it is tall, or it is green."
**Step 3.** Using the idempotent law, $T \lor T \equiv T$, so $(T \lor T) \lor G \equiv T \lor G$.
**Step 4.** In words, this is "The tree is tall or green."
---
# Question 8.1.2

? Simplify the following sentence: "The pen is blue and it is a blue pen, or the pen is blue or it is a red pen."

1. The pen is blue or red but not both.
2. The pen is blue.
3. The pen is blue or red. {correct}
4. The pen is red.
5. The pen is blue and red.

**Explain:** **Step 1.** Let $B$ = "the pen is blue" and $R$ = "the pen is red". "It is a blue pen" also means $B$. The comma groups the sentence as $(B \land B) \lor (B \lor R)$.

**Step 2.** Idempotent law: $B \land B \equiv B$, so the statement becomes $B \lor (B \lor R)$.

**Step 3.** Associative law (move the parentheses): $B \lor (B \lor R) \equiv (B \lor B) \lor R$.

**Step 4.** Idempotent law: $B \lor B \equiv B$, so the statement becomes $B \lor R$.

$$
(B \land B) \lor (B \lor R) \equiv B \lor (B \lor R) \equiv (B \lor B) \lor R \equiv B \lor R
$$

**Step 5.** In words: "The pen is blue or red." This is option 3.
---
# Question 8.1.3

? Simplify the sentence "The coat is warm, and it is warm and waterproof."

1. The coat is warm.
2. The coat is waterproof.
3. The coat is warm and waterproof. {correct}
4. The coat is warm or waterproof.
5. The coat is warm but not waterproof.

**Explain:** Recall the associative law $P \land (P \land Q) \equiv (P \land P) \land Q,$ and the idempotent law $P \land P \equiv P.$

**Step 1.** Let $W$: the coat is warm, and $R$: the coat is waterproof. The sentence is $W \land (W \land R).$
**Step 2.** Regroup: $(W \land W) \land R.$
**Step 3.** $W \land W \equiv W,$ so the sentence is $W \land R$: "The coat is warm and waterproof.
---
# Question 8.1.4

? Simplify the following sentence: "The cup is full and it is a full cup, and the cup is full and it is a hot cup."

1. The cup is full.
2. The cup is full or hot.
3. The cup is full and hot. {correct}
4. The cup is hot.
5. The cup is full or hot but not both.

**Explain:** Recall: with only "and" connectives, the associative law lets us drop the brackets, and $P \land P \equiv P$ removes repeats.

**Step 1.** Let $F$: the cup is full, and $H$: the cup is hot. The sentence is $(F \land F) \land (F \land H).$
**Step 2.** $F \land F \equiv F,$ giving $F \land (F \land H).$
**Step 3.** Regroup: $(F \land F) \land H \equiv F \land H.$

So it says "The cup is full and hot.
---
# Back · Section 8 · Worked example 2

Associative and commutative laws: worked example 2

Simplifying Symbolic Statements Using the Associative Law
---
# Question 8.2.1

? Which expression is equivalent to $Q \land (R \land S)?$

1. $(Q \land R) \land S$ {correct}
2. $(Q \land R) \lor S$
3. $(Q \lor R) \land S$
4. $R \land S$
5. $Q \lor (R \lor S)$

**Explain:** **Step 1.** The expression $Q \land (R \land S)$ is a conjunction of three statements, with parentheses grouping $R$ and $S$.
**Step 2.** The associative law for conjunctions says $A \land (B \land C) \equiv (A \land B) \land C$.
**Step 3.** Take $A = Q$, $B = R$, $C = S$. Then
$$Q \land (R \land S) \equiv (Q \land R) \land S.$$
**Step 4.** The other options change the connective ($\lor$) or drop a variable, so they are not equivalent. For example, with $Q = \text{F}$ and $R = S = \text{T}$, the original is F, but option 5 $Q \lor (R \lor S)$ is T, and option 2 $(Q \land R) \lor S$ is T.
---
# Question 8.2.2

? Simplify $(X \land X) \lor (X \lor Y).$

1. $X \lor (X \land Y)$
2. $X \lor Y$ {correct}
3. $Y$
4. $X$
5. $X\land Y$

**Explain:** **Step 1.** Apply the idempotent law to $X \land X$: $(X \land X) \lor (X \lor Y) \equiv X \lor (X \lor Y)$.
**Step 2.** Apply the associative law to regroup: $X \lor (X \lor Y) \equiv (X \lor X) \lor Y$.
**Step 3.** Apply the idempotent law to $X \lor X$: $(X \lor X) \lor Y \equiv X \lor Y$.

$$
\begin{align*}
(X \land X) \lor (X \lor Y) &\equiv X \lor (X \lor Y) \\[5pt]
&\equiv (X \lor X) \lor Y \\[5pt]
&\equiv X \lor Y.
\end{align*}
$$

The answer is option 2 $X \lor Y$.
---
# Question 8.2.3

? Which expression is equivalent to $(A \lor B) \lor C?$

1. $A \lor (B \lor C)$ {correct}
2. $A \land (B \lor C)$
3. $(A \lor B) \land C$
4. $A \lor (B \land C)$
5. $B \lor C$

**Explain:** Recall the associative law for disjunction: $(P \lor Q) \lor R \equiv P \lor (Q \lor R).$ When every connective is the same, the brackets can move.

**Step 1.** Every connective in $(A \lor B) \lor C$ is $\lor.$
**Step 2.** Moving the brackets gives $A \lor (B \lor C).$

The other options change a connective, which the associative law never allows.
---
# Question 8.2.4

? Simplify $(Y \lor Y) \land (Y \land Z).$

1. $Y$
2. $Y \land Z$ {correct}
3. $Y \lor Z$
4. $Z$
5. $Y \lor (Y \land Z)$

**Explain:** Recall: $P \lor P \equiv P,$ $P \land P \equiv P,$ and the associative law $P \land (Q \land R) \equiv (P \land Q) \land R.$

**Step 1.** $Y \lor Y \equiv Y,$ so the statement becomes $Y \land (Y \land Z).$
**Step 2.** Regroup: $(Y \land Y) \land Z.$
**Step 3.** $Y \land Y \equiv Y,$ so we get $Y \land Z.$
---
# Back · Section 8 · Worked example 3

Associative and commutative laws: worked example 3

Simplifying Sentences Using the Commutative Law
---
# Question 8.3.1

? Identify the sentence that is equivalent to the following: "The apple is green or it is red."

1. The apple is red or green but not both.
2. The apple is red.
3. The apple is green.
4. The apple is green and red.
5. The apple is red or green. {correct}

**Explain:** **Step 1.** Let $G$ = "The apple is green" and $R$ = "The apple is red". The sentence is $G \lor R$.
**Step 2.** By the commutative law for disjunctions, $G \lor R \equiv R \lor G$.
**Step 3.** $R \lor G$ reads "The apple is red or it is green", which is "The apple is red or green."
**Step 4.** The other options are not equivalent to $G \lor R$:
   - option 1 is exclusive or, which is false when both are true.
   - option 2 and option 3 each state only one disjunct.
   - option 4 is a conjunction.
**Step 5.** The answer is option 5.
---
# Question 8.3.2

? Simplify the following sentence: "The marker is black or it is purple, or it is black."

1. The marker is purple.
2. The marker is black but not purple.
3. The marker is purple and black.
4. The marker is black.
5. The marker is purple or black. {correct}

**Explain:** **Step 1.** Let $B$ = "the marker is black" and $P$ = "the marker is purple". The sentence "The marker is black or it is purple, or it is black" is $(B \lor P) \lor B$.

**Step 2.** Use the commutative law on the first group: $(B \lor P) \lor B \equiv (P \lor B) \lor B$.

**Step 3.** Use the associative law to move the parentheses: $(P \lor B) \lor B \equiv P \lor (B \lor B)$.

**Step 4.** Use the idempotent law: $B \lor B \equiv B$, so $P \lor (B \lor B) \equiv P \lor B$.

$$(B \lor P) \lor B \equiv (P \lor B) \lor B \equiv P \lor (B \lor B) \equiv P \lor B$$

**Step 5.** In words, the sentence is "The marker is purple or black." This is option 5.
---
# Question 8.3.3

? Identify the sentence that is equivalent to the following: "The road is wet and it is icy."

1. The road is icy and wet. {correct}
2. The road is icy.
3. The road is wet.
4. The road is icy or wet.
5. The road is wet or icy but not both.

**Explain:** Recall the commutative law: $P \land Q \equiv Q \land P.$ Swapping the two sides of an "and" doesn't change its meaning.

**Step 1.** Let $W$: the road is wet, and $I$: the road is icy. The sentence is $W \land I.$
**Step 2.** $W \land I \equiv I \land W$: "The road is icy and wet.
---
# Question 8.3.4

? Simplify the following sentence: "The song is long and it is loud, and it is long."

1. The song is long.
2. The song is loud.
3. The song is long or loud.
4. The song is long and loud. {correct}
5. The song is loud but not long.

**Explain:** Recall: the commutative and associative laws let us reorder and regroup an all-"and" statement, and $P \land P \equiv P.$

**Step 1.** Let $L$: the song is long, and $D$: the song is loud. The sentence is $(L \land D) \land L.$
**Step 2.** Commute the inner part: $(D \land L) \land L.$
**Step 3.** Regroup: $D \land (L \land L) \equiv D \land L.$
**Step 4.** Commute back: $L \land D,$ "The song is long and loud.
---
# Back · Section 8 · Worked example 4

Associative and commutative laws: worked example 4

Simplifying Symbolic Statements Using the Commutative Law
---
# Question 8.4.1

? Which expression is equivalent to $(Q \lor P) \land R?$

1. $(P \lor Q) \land R$ {correct}
2. $(R \lor Q) \land Q$
3. $(P \lor R) \land Q$
4. $(Q \land P) \lor R$
5. $(P \land Q) \lor R$

**Explain:** **Step 1.** Start with $(Q \lor P) \land R$.
**Step 2.** Apply the commutative law for disjunctions to the parenthesized part: $Q \lor P \equiv P \lor Q$.
**Step 3.** So $(Q \lor P) \land R \equiv (P \lor Q) \land R$.
**Step 4.** Check the other options: option 2, option 3 change which variables appear or are combined (for example, they put $Q$ or $R$ in the wrong place). option 4 and option 5 change the main connective from $\land$ to $\lor$, so they are not equivalent.

The answer is option 1 $(P \lor Q) \land R$.
---
# Question 8.4.2

? Simplify $A \land (B \land A).$

1. $A \lor B$
2. $A \lor (A \lor B)$
3. $A$
4. $B$
5. $A \land B$ {correct}

**Explain:** **Step 1.** Start with $A \land (B \land A)$.
**Step 2.** Commutative law on the inner conjunction: $B \land A \equiv A \land B$, so $A \land (B \land A) \equiv A \land (A \land B)$.
**Step 3.** Associative law: $A \land (A \land B) \equiv (A \land A) \land B$.
**Step 4.** Idempotent law: $A \land A \equiv A$, so $(A \land A) \land B \equiv A \land B$.

$$
\begin{align*}
A \land (B \land A) &\equiv A \land (A \land B) \\[5pt]
&\equiv (A \land A) \land B \\[5pt]
&\equiv A \land B.
\end{align*}
$$

The answer is option 5 $A \land B$.
---
# Question 8.4.3

? Which expression is equivalent to $(S \land T) \lor U?$

1. $(T \land S) \lor U$ {correct}
2. $(T \lor S) \land U$
3. $(S \lor U) \land T$
4. $(S \land U) \lor T$
5. $(T \lor U) \land S$

**Explain:** Recall the commutative law: $P \land Q \equiv Q \land P.$ It swaps the two sides of one connective and leaves everything else alone.

**Step 1.** Apply it inside the bracket: $S \land T \equiv T \land S.$
**Step 2.** So $(S \land T) \lor U \equiv (T \land S) \lor U.$

The other options move $U$ into a different group or change connectives, so they say different things.
---
# Question 8.4.4

? Simplify $(B \lor A) \lor (A \lor B).$

1. $A \land B$
2. $A \lor B$ {correct}
3. $A$
4. $B$
5. $A \lor (A \land B)$

**Explain:** Recall: in an all-"or" statement the commutative and associative laws let us reorder and regroup freely, and $P \lor P \equiv P.$

**Step 1.** Commute the first bracket: $B \lor A \equiv A \lor B.$
**Step 2.** The statement is $(A \lor B) \lor (A \lor B).$
**Step 3.** A statement "or" itself is itself: $(A \lor B) \lor (A \lor B) \equiv A \lor B.$
---
# Back · Section 9 · Worked example 1

The distributive laws: worked example 1

Expanding a Statement by Distributing a Conjunction
---
# Question 9.1.1

? Which statement is equivalent to $(P \lor Q) \land R?$

1. $(P \land R) \lor (R \land Q)$ {correct}
2. $(P \land R) \land (Q \land R)$
3. $P \land (R \lor Q)$
4. $(R \lor P) \land (Q \lor R)$
5. $P \lor (Q \land R)$

**Explain:** **Step 1.** Distribute the conjunction with $R$ over the disjunction: $(P \lor Q) \land R \equiv (P \land R) \lor (Q \land R)$.
**Step 2.** Conjunction is commutative, so $Q \land R \equiv R \land Q$.
**Step 3.** Therefore $(P \lor Q) \land R \equiv (P \land R) \lor (R \land Q)$, which is option a.
**Step 4.** Check the others: option 2 uses $\land$ between the two parts, which is not a distribution. option 3 and option 5 change the structure and are not equivalent. option 4 $(R \lor P) \land (Q \lor R) \equiv R \lor (P \land Q)$, which is not equivalent either.
---
# Question 9.1.2

? Which statement is equivalent to $A \land (C \lor B)?$

1. $(A \lor C) \lor (A \lor B)$
2. $(A \land C) \lor (A \land B)$ {correct}
3. $(A \land C) \land (A \land B)$
4. $A \lor (B \land C)$
5. $(A \lor C) \land (A \lor B)$

**Explain:** **Step 1.** The statement is $A \land (C \lor B)$, which is a conjunction distributed over a disjunction.

**Step 2.** Distribute the conjunction $A$ over each part of the disjunction:
$$
A \land (C \lor B) \equiv (A \land C) \lor (A \land B)
$$

**Step 3.** This matches option b. The other options use the wrong connectives or the wrong structure. For example, option 5 is $A \lor (C \land B)$ in factored form, which is not equivalent.
---
# Question 9.1.3

? Which statement is equivalent to $(X \lor Y) \land Z?$

1. $(X \land Z) \lor (Z \land Y)$ {correct}
2. $(X \land Z) \land (Y \land Z)$
3. $X \land (Z \lor Y)$
4. $(Z \lor X) \land (Y \lor Z)$
5. $X \lor (Y \land Z)$

**Explain:** Recall the distributive law: $(P \lor Q) \land R \equiv (P \land R) \lor (Q \land R).$ The "and" is shared out to each part of the "or."

**Step 1.** Distribute $\land Z$ over $X \lor Y$: $(X \land Z) \lor (Y \land Z).$
**Step 2.** By the commutative law, $Y \land Z \equiv Z \land Y.$
**Step 3.** So the answer is $(X \land Z) \lor (Z \land Y).$
---
# Question 9.1.4

? Which statement is equivalent to $P \land (R \lor Q)?$

1. $(P \lor R) \lor (P \lor Q)$
2. $(P \land R) \land (P \land Q)$
3. $(P \land R) \lor (P \land Q)$ {correct}
4. $P \lor (Q \land R)$
5. $(P \lor R) \land (P \lor Q)$

**Explain:** Recall the distributive law: $P \land (Q \lor R) \equiv (P \land Q) \lor (P \land R).$

**Step 1.** Pair $P \land$ with each part of the "or": $P \land R$ and $P \land Q.$
**Step 2.** Keep the inner connective $\lor$ between them: $(P \land R) \lor (P \land Q).$
---
# Back · Section 9 · Worked example 2

The distributive laws: worked example 2

Expanding a Statement by Distributing a Disjunction
---
# Question 9.2.1

? Which statement is equivalent to $(\neg P \land Q) \lor R?$

1. $(R \lor \neg P) \land Q$
2. $(R \lor \neg P) \land (R \lor Q)$ {correct}
3. $(R \lor P) \land (\neg Q \lor R)$
4. $\neg P \land (R \lor Q)$
5. $(R \lor \neg P) \lor (R \lor P)$

**Explain:** **Step 1.** The statement $(\neg P \land Q) \lor R$ is a disjunction of a conjunction with $R$, so we distribute the disjunction over the conjunction.
**Step 2.** Using $(X \land Y) \lor Z \equiv (X \lor Z) \land (Y \lor Z)$ with $X = \neg P$, $Y = Q$, $Z = R$:
$$
(\neg P \land Q) \lor R \equiv (\neg P \lor R) \land (Q \lor R)
$$
**Step 3.** Reordering the disjunctions (commutativity of $\lor$):
$$
(\neg P \lor R) \land (Q \lor R) \equiv (R \lor \neg P) \land (R \lor Q)
$$
**Step 4.** This matches option b.
---
# Question 9.2.2

? Which statement is equivalent to $Z \lor (X \land Y)?$

1. $Z \land (X \lor Y)$
2. $(Z \lor X) \land Y$
3. $(Z \lor X) \land (Z \lor Y)$ {correct}
4. $(Z \lor X) \lor (Z \lor Y)$
5. $(Z \land X) \lor (Z \land Y)$

**Explain:** **Step 1.** The statement is $Z \lor (X \land Y)$, a disjunction distributed over a conjunction.

**Step 2.** Use the distributive law $A \lor (B \land C) \equiv (A \lor B) \land (A \lor C)$ with $A = Z$, $B = X$, $C = Y$:

$$
Z \lor (X \land Y) \equiv (Z \lor X) \land (Z \lor Y)
$$

**Step 3.** This matches option 3. The other options don't match:
   - option 1 and option 5 distribute the wrong way, using $\land$ where the law needs $\lor$ (or the reverse).
   - option 2 leaves $Y$ undistributed.
   - option 4 joins the two parts with $\lor$ instead of $\land$.
---
# Question 9.2.3

? Which statement is equivalent to $(A \land \neg B) \lor C?$

1. $(C \lor A) \land \neg B$
2. $(C \lor A) \land (C \lor \neg B)$ {correct}
3. $(C \lor \neg A) \land (B \lor C)$
4. $A \land (C \lor \neg B)$
5. $(C \lor A) \lor (C \lor \neg B)$

**Explain:** Recall the distributive law for disjunction: $(P \land Q) \lor R \equiv (P \lor R) \land (Q \lor R).$ The "or" is shared out to each part of the "and."

**Step 1.** Here $P = A,$ $Q = \neg B,$ $R = C.$
**Step 2.** Distribute: $(A \lor C) \land (\neg B \lor C).$
**Step 3.** Commute each bracket: $(C \lor A) \land (C \lor \neg B).$

Option option 3 loses the negation on $B$ and adds one to $A.$
---
# Question 9.2.4

? Which statement is equivalent to $M \lor (N \land K)?$

1. $M \land (N \lor K)$
2. $(M \lor N) \land K$
3. $(M \lor N) \land (M \lor K)$ {correct}
4. $(M \lor N) \lor (M \lor K)$
5. $(M \land N) \lor (M \land K)$

**Explain:** Recall: $P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R).$

**Step 1.** Pair $M \lor$ with each part of the "and": $M \lor N$ and $M \lor K.$
**Step 2.** Join them with the inner connective $\land$: $(M \lor N) \land (M \lor K).$
---
# Back · Section 9 · Worked example 3

The distributive laws: worked example 3

Simplifying a Statement Using the Distributive Property for Conjunctions
---
# Question 9.3.1

? Which statement is equivalent to $(H \land K) \lor (L \land K)?$

1. $(H \lor L) \land K$ {correct}
2. $(H \lor K) \land L$
3. $(H \land L) \lor K$
4. $K \land (H \land L)$
5. $(H \lor L) \lor K$

**Explain:** **Step 1.** Both parts of $(H \land K) \lor (L \land K)$ share the conjunct $K$, so we can factor it out using the distributive property for conjunctions.
**Step 2.** Rewrite each part with $K$ first: $(H \land K) \lor (L \land K) \equiv (K \land H) \lor (K \land L)$.
**Step 3.** Factor out $K$: $$(K \land H) \lor (K \land L) \equiv K \land (H \lor L)$$
**Step 4.** Reorder the conjunction: $K \land (H \lor L) \equiv (H \lor L) \land K$.

The answer is option 1 $(H \lor L) \land K$.
---
# Question 9.3.2

? Which statement is equivalent to $(B \land A) \lor (B \land C)?$

1. $A \land (B \lor C)$
2. $B \land (A \land C)$
3. $(A \lor B) \land C$
4. $B \land (A \lor C)$ {correct}
5. $C \land (A \lor B)$

**Explain:** **Step 1.** Both parts of $(B \land A) \lor (B \land C)$ share the common conjunct $B$.
**Step 2.** Factor out $B$ using the distributive property for conjunctions:
$$(B \land A) \lor (B \land C) \equiv B \land (A \lor C)$$
**Step 3.** This matches option d.
---
# Question 9.3.3

? Which statement is equivalent to $(X \land Z) \lor (Y \land Z)?$

1. $(X \lor Y) \land Z$ {correct}
2. $(X \lor Z) \land Y$
3. $(X \land Y) \lor Z$
4. $Z \land (X \land Y)$
5. $(X \lor Y) \lor Z$

**Explain:** Recall the distributive law read backwards: $(P \land R) \lor (Q \land R) \equiv (P \lor Q) \land R.$ The shared part is factored out.

**Step 1.** Both brackets contain $\land Z.$
**Step 2.** Factor it out, keeping the outer $\lor$ between what's left: $(X \lor Y) \land Z.$
---
# Question 9.3.4

? Which statement is equivalent to $(Q \land P) \lor (Q \land R)?$

1. $P \land (Q \lor R)$
2. $Q \land (P \land R)$
3. $(P \lor Q) \land R$
4. $Q \land (P \lor R)$ {correct}
5. $R \land (P \lor Q)$

**Explain:** Recall: $(P \land Q) \lor (P \land R) \equiv P \land (Q \lor R).$

**Step 1.** The shared part of both brackets is $Q \land.$
**Step 2.** Factor it out. What's left is $P$ and $R,$ joined by the outer $\lor$: $Q \land (P \lor R).$
---
# Back · Section 9 · Worked example 4

The distributive laws: worked example 4

Simplifying a Statement Using the Distributive Property for Disjunctions
---
# Question 9.4.1

? Which statement is equivalent to $(A \lor B) \land (A \lor C)?$

1. $(B \land C) \lor A$ {correct}
2. $B \lor (A \land C)$
3. $(A \lor B) \land C$
4. $A \land (B \lor C)$
5. $(A \land C) \lor B$

**Explain:** **Step 1.** Both parts of $(A \lor B) \land (A \lor C)$ share the disjunct $A$, so factor it out using the distributive law for disjunctions:

$$
(A \lor B) \land (A \lor C) \equiv A \lor (B \land C)
$$

**Step 2.** Disjunction is commutative, so $A \lor (B \land C) \equiv (B \land C) \lor A$.

**Step 3.** This matches option 1.
---
# Question 9.4.2

? Which statement is equivalent to $(A \lor \neg C) \land (A \lor B)?$

1. $(\neg B \land C) \lor A$
2. $A \lor (\neg C \land B)$ {correct}
3. $A \land (\neg C \land B)$
4. $A \lor (\neg C \lor B)$
5. $A \land (\neg C \lor B)$

**Explain:** **Step 1.** Both parts of $(A \lor \neg C) \land (A \lor B)$ share the disjunct $A$, so we can factor it out using the distributive law for disjunctions.

**Step 2.** Apply $(P \lor Q) \land (P \lor R) \equiv P \lor (Q \land R)$ with $P = A$, $Q = \neg C$, $R = B$:

$$
(A \lor \neg C) \land (A \lor B) \equiv A \lor (\neg C \land B)
$$

**Step 3.** This matches option 2.
---
# Question 9.4.3

? Which statement is equivalent to $(Q \lor R) \land (Q \lor S)?$

1. $(R \land S) \lor Q$ {correct}
2. $R \lor (Q \land S)$
3. $(Q \lor R) \land S$
4. $Q \land (R \lor S)$
5. $(Q \land S) \lor R$

**Explain:** Recall the distributive law for disjunction, read backwards: $(P \lor Q) \land (P \lor R) \equiv P \lor (Q \land R).$

**Step 1.** The shared part of both brackets is $Q \lor.$
**Step 2.** Factor it out: $Q \lor (R \land S).$
**Step 3.** Commute: $(R \land S) \lor Q.$
---
# Question 9.4.4

? Which statement is equivalent to $(P \lor \neg Q) \land (P \lor R)?$

1. $(\neg R \land Q) \lor P$
2. $P \lor (\neg Q \land R)$ {correct}
3. $P \land (\neg Q \land R)$
4. $P \lor (\neg Q \lor R)$
5. $P \land (\neg Q \lor R)$

**Explain:** Recall: $(P \lor Q) \land (P \lor R) \equiv P \lor (Q \land R).$

**Step 1.** The shared part is $P \lor.$
**Step 2.** What's left is $\neg Q$ and $R,$ joined by the outer $\land$: $P \lor (\neg Q \land R).$

Option option 1 moves the negation from $Q$ to $R,$ which changes the statement.
---
# Back · Section 10 · Worked example 1

The absorption laws: worked example 1

Simplifying an Expression Using the Law that Conjunction Absorbs Disjunction
---
# Question 10.1.1

? Which of the following are logically equivalent to $A?$

- **I.** $A \land (B \lor A)$
- **II.** $(A \lor B) \land A$
- **III.** $(B \lor A) \land B$

1. I, II, and III
2. I only
3. I and II only {correct}
4. II only
5. I and III only

**Explain:** **Step 1.** The law that conjunction absorbs disjunction is $A \land (A \lor B) \equiv A$.

**Step 2.** Statement I: $A \land (B \lor A) \equiv A \land (A \lor B) \equiv A$. ✓

**Step 3.** Statement II: $(A \lor B) \land A \equiv A \land (A \lor B) \equiv A$. ✓

**Step 4.** Statement III: $(B \lor A) \land B \equiv B \land (B \lor A) \equiv B \not\equiv A$. ✗

Therefore, the correct answer is "I and II only.

So, the correct answer is "I and II only".
---
# Question 10.1.2

? Which of the following are logically equivalent to $C?$

- **I.** $B \lor (B \lor C)$
- **II.** $B \land (B \lor C)$
- **III.** $C \land (B \lor C)$

1. III only {correct}
2. II and III only
3. II only
4. I, II, and III
5. I and II only

**Explain:** **Step 1.** Statement I: $B \lor (B \lor C) \equiv B \lor C$ by associativity and idempotence. This cannot be simplified to $C$ with the absorption laws. Counterexample: $B=\text T, C=\text F$ gives $\text T$, but $C$ is $\text F$. Not equivalent.

**Step 2.** Statement II: $B \land (B \lor C) \equiv B$ by the law that conjunction absorbs disjunction. $B \not\equiv C$. Not equivalent.

**Step 3.** Statement III: $C \land (B \lor C) \equiv C \land (C \lor B) \equiv C$ by commutativity and the law that conjunction absorbs disjunction. Equivalent.

Therefore, the correct answer is "III only.

So, the correct answer is "III only".
---
# Question 10.1.3

? Which of the following are logically equivalent to $Q?$

- **I.** $Q \land (Q \lor R)$
- **II.** $(R \lor Q) \land Q$
- **III.** $(Q \lor R) \land R$

1. I, II, and III
2. I only
3. I and II only {correct}
4. II only
5. I and III only

**Explain:** Recall the absorption law: $P \land (P \lor Q) \equiv P.$ If $P$ is true, the "or" bracket is true too, so the whole thing has $P$'s truth value.

**Step 1.** I: $Q \land (Q \lor R)$ matches the law with $P = Q.$ It is $\equiv Q.$ ✓
**Step 2.** II: $(R \lor Q) \land Q \equiv Q \land (Q \lor R)$ by the commutative law, so $\equiv Q.$ ✓
**Step 3.** III: $(Q \lor R) \land R$ has $R$ on the outside, so it absorbs to $R,$ not $Q.$ ✗

So I and II only.

So, the correct answer is "I and II only".
---
# Question 10.1.4

? Which of the following are logically equivalent to $Y?$

- **I.** $X \land (X \lor Y)$
- **II.** $Y \land (X \lor Y)$
- **III.** $X \lor (Y \lor X)$

1. II only {correct}
2. I and II only
3. III only
4. I, II, and III
5. II and III only

**Explain:** Recall: $P \land (P \lor Q) \equiv P.$ The letter that survives is the one **outside** the bracket.

**Step 1.** I: $X \land (X \lor Y) \equiv X.$ ✗
**Step 2.** II: $Y \land (X \lor Y) \equiv Y$ (the bracket contains $Y$). ✓
**Step 3.** III: $X \lor (Y \lor X) \equiv X \lor Y,$ which is not $Y.$ ✗

So II only.

So, the correct answer is "II only".
---
# Back · Section 10 · Worked example 2

The absorption laws: worked example 2

Simplifying an Expression Using the Law that Disjunction Absorbs Conjunction
---
# Question 10.2.1

? Which of the following are logically equivalent to $X?$

- **I.** $X \lor (X \lor Y)$
- **II.** $(Y \land X) \lor X$
- **III.** $Y \lor (X \land Y)$

1. II only {correct}
2. I only
3. II and III only
4. I, II and III
5. I and II only

**Explain:** **Step 1.** The law that disjunction absorbs conjunction is $X \lor (X \land Y) \equiv X$. Check each statement against it.

**Step 2.** Statement I: $X \lor (X \lor Y) \equiv X \lor Y$ by associativity and idempotence. This is not an absorption pattern, since both operators are $\lor$. It is not equivalent to $X$ (for $X=\text{F}, Y=\text{T}$ it is T, but $X$ is F). ✗

**Step 3.** Statement II:
$$
\begin{align*}
(Y \land X) \lor X &\equiv X \lor (X \land Y) \\[3pt]
&\equiv X. \quad \checkmark
\end{align*}
$$

**Step 4.** Statement III:
$$
\begin{align*}
Y \lor (X \land Y) &\equiv Y \lor (Y \land X) \\[3pt]
&\equiv Y \not\equiv X. \quad \times
\end{align*}
$$

**Step 5.** Only statement II is equivalent to $X$, so the answer is "II only".

So, the correct answer is "II only".
---
# Question 10.2.2

? Which of the following are logically equivalent to $A?$

- **I.** $(B \land A) \lor A$
- **II.** $(A \land B) \land A$
- **III.** $B \lor (B \land A)$

1. II and III only
2. I only {correct}
3. I and II only
4. III only
5. I and III only

**Explain:** **Step 1.** Statement I: $(B \land A) \lor A \equiv A \lor (A \land B)$ by commutativity, and by the law that disjunction absorbs conjunction this is $\equiv A$. ✓

**Step 2.** Statement II: $(A \land B) \land A \equiv A \land B$ (associativity, commutativity and idempotence: $A \land A \land B$). This is not an absorption pattern, since there is no disjunction. A truth table check: when $A=\text{T}$ and $B=\text{F}$, the expression is F but $A$ is T. So it is not equivalent to $A$. ×

**Step 3.** Statement III: $B \lor (B \land A) \equiv B$ by the law that disjunction absorbs conjunction, and $B \not\equiv A$. ×

Therefore the correct answer is "I only.

So, the correct answer is "I only".
---
# Question 10.2.3

? Which of the following are logically equivalent to $B?$

- **I.** $B \lor (B \land C)$
- **II.** $(C \land B) \lor B$
- **III.** $C \lor (B \land C)$

1. I and II only {correct}
2. I only
3. II and III only
4. I, II, and III
5. III only

**Explain:** Recall the absorption law: $P \lor (P \land Q) \equiv P.$

**Step 1.** I: $B \lor (B \land C)$ matches with $P = B.$ $\equiv B.$ ✓
**Step 2.** II: $(C \land B) \lor B \equiv B \lor (B \land C)$ by commuting. $\equiv B.$ ✓
**Step 3.** III: $C \lor (B \land C)$ has $C$ outside, so it absorbs to $C.$ ✗

So I and II only.

So, the correct answer is "I and II only".
---
# Question 10.2.4

? Which of the following are logically equivalent to $P?$

- **I.** $(Q \land P) \lor Q$
- **II.** $P \lor (P \land Q)$
- **III.** $(P \lor Q) \lor P$

1. I only
2. II only {correct}
3. I and II only
4. II and III only
5. I, II and III

**Explain:** Recall: $P \lor (P \land Q) \equiv P.$ The survivor is the letter that stands alone outside the bracket.

**Step 1.** I: $(Q \land P) \lor Q \equiv Q.$ ✗
**Step 2.** II: $P \lor (P \land Q) \equiv P.$ ✓
**Step 3.** III: $(P \lor Q) \lor P \equiv P \lor Q,$ which is not $P.$ (Absorption needs one $\land$ and one $\lor.$) ✗

So II only.

So, the correct answer is "II only".
---
# Back · Section 11 · Worked example 1

Conditional statements: worked example 1

Identifying Truth Values of Implications
---
# Question 11.1.1

? Fill in the blank.

**Choose:**
If $A$ is true and $B$ is false, then $A \Rightarrow B$ is [[sometimes false / sometimes true / always false {correct} / always true]].

**Explain:** **Step 1.** $A \Rightarrow B$ is true unless $A$ is true and $B$ is false (the promise is broken).
**Step 2.** Here $A = \textrm T$ and $B = \textrm F$, so
$$
(A \Rightarrow B) \equiv (\textrm T \Rightarrow \textrm F) \equiv \textrm F.
$$
**Step 3.** This is the only case in this situation, so the value is $\textrm F$ every time.

Therefore, $A \Rightarrow B$ is always false.
---
# Question 11.1.2

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \Rightarrow B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** **Step 1.** $A \Rightarrow B$ is true unless $A$ is true and $B$ is false (the "promise" is broken).
**Step 2.** Row 2: $A=\textrm T,\ B=\textrm F$, so $(\textrm T \Rightarrow \textrm F)\equiv \textrm F$.
**Step 3.** Row 3: $A=\textrm F,\ B=\textrm T$. The antecedent is false, so the promise does not apply: $(\textrm F \Rightarrow \textrm T)\equiv \textrm T$.
**Step 4.** Row 4: $A=\textrm F,\ B=\textrm F$. The antecedent is false, so $(\textrm F \Rightarrow \textrm F)\equiv \textrm T$.

Missing values, in order: $\textrm F,\ \textrm T,\ \textrm T$.
---
# Question 11.1.3

? Fill in the blank.

**Choose:**
If $A$ is false, then $A \Rightarrow B$ is [[sometimes true / always true {correct} / always false / sometimes false]].

**Explain:** Recall: $A \Rightarrow B$ is false in exactly one case, when $A$ is true and $B$ is false. In every other case it is true.

**Step 1.** If $A$ is false, the one false case ($A$ true, $B$ false) can't happen.
**Step 2.** So whether $B$ is true or false, $A \Rightarrow B$ is true.

It is **always** true. A promise whose condition never happens can't be broken.
---
# Question 11.1.4

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \Rightarrow B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm T$ |

**Explain:** Recall: $A \Rightarrow B$ is false only when $A$ is true and $B$ is false.

**Step 1.** Row 1 ($\textrm T \Rightarrow \textrm T$): not the false case, so $\textrm T.$
**Step 2.** Row 2 ($\textrm T \Rightarrow \textrm F$): this **is** the false case, so $\textrm F.$
**Step 3.** Row 3 ($\textrm F \Rightarrow \textrm T$): the hypothesis is false, so $\textrm T.$
---
# Back · Section 11 · Worked example 2

Conditional statements: worked example 2

Completing a Truth Table With Compound Statements
---
# Question 11.2.1

? Find the missing values in the following truth table:

**Choose:**
| $\,B\,$ | $\,C\,$ | $\, C \Rightarrow (C \lor B) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |

**Explain:** **Step 1.** Add a column for $C \lor B$, which is true when at least one of $C$, $B$ is true:

| $B$ | $C$ | $C \lor B$ |
| --- | --- | --- |
| T | T | T |
| T | F | T |
| F | T | T |
| F | F | F |

**Step 2.** $C \Rightarrow (C \lor B)$ is false only when $C$ is true and $C \lor B$ is false.

**Step 3.** Row 1: $\textrm T \Rightarrow \textrm T \equiv \textrm T$.
**Step 4.** Row 2: $C$ is F, so the promise does not apply: $\textrm F \Rightarrow \textrm T \equiv \textrm T$.
**Step 5.** Row 3: $\textrm T \Rightarrow \textrm T \equiv \textrm T$.
**Step 6.** Row 4: $C$ is F, so the promise does not apply: $\textrm F \Rightarrow \textrm F \equiv \textrm T$.

The column is T, T, T, T, so the statement is always true.
---
# Question 11.2.2

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\, A \Rightarrow (A \land \neg B) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** **Step 1.** Add columns for $\neg B$ and $A \land \neg B$.

| $A$ | $B$ | $\neg B$ | $A \land \neg B$ |
| --- | --- | --- | --- |
| T | T | F | F |
| T | F | T | T |
| F | T | F | F |
| F | F | T | F |

**Step 2.** $A \Rightarrow (A \land \neg B)$ is false only when $A$ is true and $A \land \neg B$ is false.

**Step 3.** Row 1: $A=\text{T}$, $A \land \neg B=\text{F}$, so $\text{T} \Rightarrow \text{F} \equiv \text{F}$.
**Step 4.** Row 2: $A=\text{T}$, $A \land \neg B=\text{T}$, so $\text{T} \Rightarrow \text{T} \equiv \text{T}$.
**Step 5.** Row 3: $A=\text{F}$, so the promise does not apply and the result is $\text{T}$.
**Step 6.** Row 4: $A=\text{F}$, so the result is $\text{T}$.

Missing values, top to bottom: F, T, T, T.
---
# Question 11.2.3

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\, (A \land B) \Rightarrow B \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** Recall: find the hypothesis column first. An implication is false only when the hypothesis is T and the conclusion is F.

| $A$ | $B$ | $A \land B$ | $(A \land B) \Rightarrow B$ |
| --- | --- | --- | --- |
| T | T | T | T $\Rightarrow$ T = T |
| T | F | F | F $\Rightarrow$ F = T |
| F | T | F | F $\Rightarrow$ T = T |
| F | F | F | F $\Rightarrow$ F = T |

The only row where the hypothesis is true has $B$ true too, so the implication is never false.
---
# Question 11.2.4

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\, B \Rightarrow (\neg A \land B) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |

**Explain:** Recall: $P \Rightarrow Q$ is false only when $P$ is true and $Q$ is false. Here $P = B$ and $Q = \neg A \land B.$

| $A$ | $B$ | $\neg A$ | $\neg A \land B$ | $B \Rightarrow (\neg A \land B)$ |
| --- | --- | --- | --- | --- |
| T | T | F | F | T $\Rightarrow$ F = F |
| T | F | F | F | F $\Rightarrow$ F = T |
| F | T | T | T | T $\Rightarrow$ T = T |
| F | F | T | F | F $\Rightarrow$ F = T |
---
# Back · Section 11 · Worked example 3

Conditional statements: worked example 3

Identifying True Conditional Statements
---
# Question 11.3.1

? Which of the following statements are true?

- **I.** **If** $8 <   10,$ **then** $2 <   3.$
- **II.** **If** $8 > 10,$ **then** $2 <   3.$
- **III.** **If** $8 > 10,$ **then** $2 > 3.$

1. I and II only
2. I, II, and III {correct}
3. II and III only
4. I and III only
5. I only

**Explain:** **Step 1.** An implication $A \Rightarrow B$ is false only when $A$ is true and $B$ is false.

**Step 2.** Statement I: $8<10$ is true and $2<3$ is true. The promise is kept, so the statement is **true**.

**Step 3.** Statement II: $8>10$ is false. The promise does not apply, so the statement is **true**. (The consequent $2<3$ is also true.)

**Step 4.** Statement III: $8>10$ is false, so the antecedent is false. The promise is not broken, so the statement is **true**. (The consequent $2>3$ is false, but that doesn't matter here.)

**Step 5.** All three statements are true, so the answer is "I, II, and III.

So, the correct answer is "I, II, and III".
---
# Question 11.3.2

? Which of the following statements are true?

- **I.** **If** $5$ is a prime number, **then** $4$ is a composite number.
- **II.** **If** $4$ is a prime number, **then** $5$ is a composite number.
- **III.** **If** $5$ is a prime number, **then** $4$ is a prime number.

1. II only
2. I and II only {correct}
3. III only
4. I only
5. None

**Explain:** **Step 1.** An implication $A \Rightarrow B$ is false only when $A$ is true and $B$ is false.
**Step 2.** Statement I: "$5$ is prime" is true. "$4$ is composite" is true ($4 = 2 \cdot 2$). So T ⇒ T is true.
**Step 3.** Statement II: "$4$ is prime" is false. The promise doesn't apply, so F ⇒ (anything) is true. (Here the consequent "$5$ is composite" is also false, so this is F ⇒ F, which is true.)
**Step 4.** Statement III: "$5$ is prime" is true. "$4$ is prime" is false. So T ⇒ F is false.
**Step 5.** Statements I and II are true, and III is false. So the true statements are "I and II only".

So, the correct answer is "I and II only".
---
# Question 11.3.3

? Which of the following statements are true?

- **I.** **If** $3 > 5,$ **then** $1 > 2.$
- **II.** **If** $3 < 5,$ **then** $1 > 2.$
- **III.** **If** $3 > 5,$ **then** $1 < 2.$

1. I and II only
2. I and III only {correct}
3. II only
4. I, II, and III
5. III only

**Explain:** Recall: an implication is false only when its hypothesis is true and its conclusion is false. A false hypothesis makes it true automatically.

**Step 1.** I: $3 > 5$ is false, so the implication is true (F $\Rightarrow$ F). ✓
**Step 2.** II: $3 < 5$ is true and $1 > 2$ is false, so T $\Rightarrow$ F is false. ✗
**Step 3.** III: $3 > 5$ is false, so the implication is true (F $\Rightarrow$ T). ✓

So I and III only.

So, the correct answer is "I and III only".
---
# Question 11.3.4

? Which of the following statements are true?

- **I.** **If** $2$ is an even number, **then** $6$ is an even number.
- **II.** **If** $6$ is an odd number, **then** $2$ is an odd number.
- **III.** **If** $2$ is an even number, **then** $6$ is an odd number.

1. I only
2. I and II only {correct}
3. II and III only
4. III only
5. None

**Explain:** Recall: $A \Rightarrow B$ is false only when $A$ is true and $B$ is false.

**Step 1.** I: "$2$ is even" is true and "$6$ is even" is true. T $\Rightarrow$ T is true. ✓
**Step 2.** II: "$6$ is odd" is false, so the implication is true (F $\Rightarrow$ F). ✓
**Step 3.** III: "$2$ is even" is true but "$6$ is odd" is false. T $\Rightarrow$ F is false. ✗

So I and II only. Statement II is true even though both of its parts are false.

So, the correct answer is "I and II only".
---
# Back · Section 12 · Worked example 1

Logical equivalence with conditionals: worked example 1

Expressing Conditional Statements as Disjunctions
---
# Question 12.1.1

? $\qquad$ If you eat your vegetables, then you can have dessert.

Which statement is logically equivalent to the conditional statement above?

1. Eat your vegetables, and you cannot have dessert.
2. Don't eat your vegetables, or you cannot have dessert.
3. Either you don't eat your vegetables, or you can have dessert. {correct}
4. Either you eat your vegetables, or you cannot have dessert.
5. Either you eat your vegetables, or you can have dessert.

**Explain:** **Step 1.** Let $A$: You eat your vegetables. Let $B$: You can have dessert. The statement is $A \Rightarrow B$.

**Step 2.** Use the equivalence $A \Rightarrow B \equiv \neg A \lor B$.

**Step 3.** The negation is $\neg A$: You don't eat your vegetables.

**Step 4.** So the statement is equivalent to: "You don't eat your vegetables, or you can have dessert." In everyday language: "Either you don't eat your vegetables, or you can have dessert."

**Step 5.** This matches option 3.
---
# Question 12.1.2

? $\qquad$ If you don’t study, then you won't pass the exam.

Which statement is logically equivalent to the conditional statement above?

1. Study, and you won't pass the exam.
2. Study, and you will pass the exam.
3. Pass the exam, or study.
4. Don't study, and you won't pass the exam.
5. Study, or you won't pass the exam. {correct}

**Explain:** **Step 1.** Let $A$: You don't study. Let $B$: You won't pass the exam. The statement is $A \Rightarrow B$.

**Step 2.** Since $A \Rightarrow B \equiv \neg A \lor B$, the statement is equivalent to $\neg A \lor B$.

**Step 3.** The negation of $A$ is $\neg A$: You study.

**Step 4.** So the statement is equivalent to: "You study, or you won't pass the exam." In everyday language: "Study, or you won't pass the exam."

**Step 5.** This matches option 5.
---
# Question 12.1.3

? $\qquad$ If you practise, then you will improve.

Which statement is logically equivalent to the conditional statement above?

1. Practise, and you will not improve.
2. Either you practise, or you will improve.
3. Either you don't practise, or you will improve. {correct}
4. Either you practise, or you will not improve.
5. Don't practise, or you will not improve.

**Explain:** Recall: $P \Rightarrow Q \equiv \neg P \lor Q.$ Negate the hypothesis and join it to the conclusion with "or."

**Step 1.** $P$: you practise. $Q$: you will improve.
**Step 2.** $\neg P$: you don't practise.
**Step 3.** $\neg P \lor Q$: "Either you don't practise, or you will improve.
---
# Question 12.1.4

? $\qquad$ If you don't leave now, then you will miss the bus.

Which statement is logically equivalent to the conditional statement above?

1. Leave now, and you will miss the bus.
2. Don't leave now, or you won't miss the bus.
3. Leave now, or you will miss the bus. {correct}
4. Don't leave now, and you will miss the bus.
5. Miss the bus, and leave now.

**Explain:** Recall: $P \Rightarrow Q \equiv \neg P \lor Q.$

**Step 1.** $P$: you don't leave now. $Q$: you will miss the bus.
**Step 2.** $\neg P$ removes the "don't": you leave now.
**Step 3.** $\neg P \lor Q$: "Leave now, or you will miss the bus.
---
# Back · Section 12 · Worked example 2

Logical equivalence with conditionals: worked example 2

Expressing Disjunctive Statements as Conditionals
---
# Question 12.2.1

? $\qquad$ Either you do not water the plants, or they will grow.

Which conditional statement is logically equivalent to the disjunctive statement above?

1. If you don't water the plants, they will grow.
2. Water the plants, and they will grow.
3. If you don't water the plants, they won't grow.
4. If you water the plants, they won't grow.
5. If you water the plants, they will grow. {correct}

**Explain:** **Step 1.** Let $A$: You water the plants, and $B$: They will grow.
**Step 2.** The statement "You do not water the plants, or they will grow" has the form $\neg A \lor B$.
**Step 3.** Since $A \Rightarrow B \equiv \neg A \lor B$, the statement is equivalent to $A \Rightarrow B$.
**Step 4.** In words: if you water the plants, then they will grow. This is option e.
---
# Question 12.2.2

? $\qquad$ Pay the bill, or your power will be shut off.

Which conditional statement is logically equivalent to the disjunctive statement above?

1. If you pay the bill, then your power won't be shut off.
2. If you pay the bill, then your power will be shut off.
3. If you don’t pay the bill, then your power won't be shut off.
4. Pay the bill, and your power won't be shut off.
5. If you don’t pay the bill, then your power will be shut off. {correct}

**Explain:** **Step 1.** Let $A$: You pay the bill. Let $B$: Your power will be shut off.
**Step 2.** The statement "Pay the bill, or your power will be shut off" is $A \lor B$.
**Step 3.** Since $A \Rightarrow B \equiv \neg A \lor B$, we have $\neg A \Rightarrow B \equiv \neg(\neg A) \lor B \equiv A \lor B$.
**Step 4.** So $A \lor B \equiv \neg A \Rightarrow B$, where $\neg A$: You don't pay the bill.
**Step 5.** In words: If you don't pay the bill, then your power will be shut off. This is option e.
---
# Question 12.2.3

? $\qquad$ Either you do not charge your phone, or it will work.

Which conditional statement is logically equivalent to the disjunctive statement above?

1. If you don't charge your phone, it will work.
2. Charge your phone, and it will work.
3. If you don't charge your phone, it won't work.
4. If you charge your phone, it won't work.
5. If you charge your phone, it will work. {correct}

**Explain:** Recall: $\neg P \lor Q \equiv P \Rightarrow Q.$ The negated part, un-negated, becomes the hypothesis.

**Step 1.** The first part is $\neg P$ with $P$: you charge your phone.
**Step 2.** The second part is $Q$: it will work.
**Step 3.** $P \Rightarrow Q$: "If you charge your phone, it will work.
---
# Question 12.2.4

? $\qquad$ Wear a helmet, or you could get hurt.

Which conditional statement is logically equivalent to the disjunctive statement above?

1. If you wear a helmet, then you could get hurt.
2. If you don't wear a helmet, then you won't get hurt.
3. Wear a helmet, and you won't get hurt.
4. If you don't wear a helmet, then you could get hurt. {correct}
5. If you wear a helmet, then you won't get hurt.

**Explain:** Recall: $A \lor B \equiv \neg A \Rightarrow B.$ Negate the first part to get the hypothesis.

**Step 1.** $A$: you wear a helmet. $B$: you could get hurt.
**Step 2.** $\neg A$: you don't wear a helmet.
**Step 3.** $\neg A \Rightarrow B$: "If you don't wear a helmet, then you could get hurt.
---
# Back · Section 12 · Worked example 3

Logical equivalence with conditionals: worked example 3

Rewriting Symbolic Conditional Statements
---
# Question 12.3.1

? Simplify the statement $\neg \left(A \Rightarrow B\right).$

1. $A \lor B$
2. $\neg A \land B$
3. $A \land \neg B$ {correct}
4. $\mathbf t$ (tautology)
5. $\neg A \land \neg B$

**Explain:** **Step 1.** Rewrite the conditional as a disjunction: $A \Rightarrow B \equiv \neg A \lor B$.
**Step 2.** Negate both sides: $\neg(A \Rightarrow B) \equiv \neg(\neg A \lor B)$.
**Step 3.** Apply De Morgan's law: $\neg(\neg A \lor B) \equiv \neg(\neg A) \land \neg B$.
**Step 4.** Cancel the double negation: $\neg(\neg A) \land \neg B \equiv A \land \neg B$.

So $\neg(A \Rightarrow B) \equiv A \land \neg B$, which is option c.
---
# Question 12.3.2

? Which of the following statements are true?

- **I.** $P \Rightarrow Q\equiv \neg P \lor Q$
- **II.** $\neg \left(P \Rightarrow Q\right)\equiv P \land \neg Q$
- **III.** $\neg \left(P \Rightarrow Q\right)\equiv P \lor \neg Q$

1. I and II only {correct}
2. II only
3. I and III only
4. None of the statements are true.
5. I only

**Explain:** **Step 1.** Statement I: By the tutorial, $P \Rightarrow Q \equiv \neg P \lor Q$. **True.**
**Step 2.** Statement II: Negate both sides of I and apply De Morgan's law:
$$\neg(P \Rightarrow Q) \equiv \neg(\neg P \lor Q) \equiv \neg(\neg P) \land \neg Q \equiv P \land \neg Q.$$
**True.**
**Step 3.** Statement III: From step 2, $\neg(P \Rightarrow Q) \equiv P \land \neg Q$, not $P \lor \neg Q$. Check with $P=\text{F}$, $Q=\text{T}$. Then $P \Rightarrow Q$ is T, so $\neg(P\Rightarrow Q)$ is F. But $P \lor \neg Q = \text{F} \lor \text{F} = \text{F}$. This row agrees, so try $P=\text{F}$, $Q=\text{F}$. Then $P \Rightarrow Q$ is T, so $\neg(P\Rightarrow Q)$ is F. But $P \lor \neg Q = \text{F} \lor \text{T} = \text{T}$. These differ, so **False.**
**Step 4.** Only I and II are true.

So, the correct answer is "I and II only".
---
# Question 12.3.3

? Simplify the statement $\neg \left(\neg A \Rightarrow B\right).$

1. $A \land \neg B$
2. $\neg A \land \neg B$ {correct}
3. $\neg A \land B$
4. $A \lor B$
5. $\mathbf t$ (tautology)

**Explain:** Recall: $P \Rightarrow Q \equiv \neg P \lor Q,$ so $\neg(P \Rightarrow Q) \equiv P \land \neg Q.$ The hypothesis stays and the conclusion is negated.

**Step 1.** Here $P = \neg A$ and $Q = B.$
**Step 2.** $\neg(\neg A \Rightarrow B) \equiv \neg A \land \neg B.$

Check: $\neg A \Rightarrow B$ fails only when $\neg A$ is true and $B$ is false, which is exactly $\neg A \land \neg B.$
---
# Question 12.3.4

? Which of the following statements are true?

- **I.** $\neg P \Rightarrow Q\equiv P \lor Q$
- **II.** $\neg \left(\neg P \Rightarrow Q\right)\equiv \neg P \land \neg Q$
- **III.** $P \Rightarrow \neg Q\equiv \neg P \land \neg Q$

1. I and II only {correct}
2. II only
3. I and III only
4. None of the statements are true.
5. I only

**Explain:** Recall: $X \Rightarrow Y \equiv \neg X \lor Y$ and $\neg(X \Rightarrow Y) \equiv X \land \neg Y.$

**Step 1.** I: $\neg P \Rightarrow Q \equiv \neg(\neg P) \lor Q \equiv P \lor Q.$ True. ✓
**Step 2.** II: $\neg(\neg P \Rightarrow Q) \equiv \neg P \land \neg Q.$ True. ✓
**Step 3.** III: $P \Rightarrow \neg Q \equiv \neg P \lor \neg Q,$ an "or," not an "and." For example, with $P$ false and $Q$ true, $P \Rightarrow \neg Q$ is true but $\neg P \land \neg Q$ is false. ✗

So I and II only.

So, the correct answer is "I and II only".
---
# Back · Section 12 · Worked example 4

Logical equivalence with conditionals: worked example 4

Rewriting Conditional Statement Using the Associative, Commutative, and Absorption Laws
---
# Question 12.4.1

? Simplify the statement $Q \Rightarrow (\neg Q \land R) .$

1. $\lnot R \land Q$
2. $\lnot Q \lor \lnot R$
3. $\neg Q$ {correct}
4. $R \lor \lnot Q$
5. $\lnot Q \land \lnot R$

**Explain:** **Step 1.** Rewrite the conditional as a disjunction: $Q \Rightarrow (\neg Q \land R) \equiv \neg Q \lor (\neg Q \land R)$.
**Step 2.** Apply the absorption law, $A \lor (A \land B) \equiv A$, with $A = \neg Q$ and $B = R$:
$$
\neg Q \lor (\neg Q \land R) \equiv \neg Q.
$$
**Step 3.** So the statement simplifies to $\neg Q$, which is option 3.
---
# Question 12.4.2

? Simplify the statement $\neg (X \land Y) \Rightarrow Y.$

1. $Y$ {correct}
2. $X \lor Y$
3. $X \land \neg Y$
4. $\neg X \lor Y$
5. $X \land Y$

**Explain:** **Step 1.** Rewrite the conditional as a disjunction using $A \Rightarrow B \equiv \neg A \lor B$ with $A = \neg(X \land Y)$ and $B = Y$:
$$\neg(X \land Y) \Rightarrow Y \equiv \neg(\neg(X \land Y)) \lor Y$$
**Step 2.** Cancel the double negation:
$$\neg(\neg(X \land Y)) \lor Y \equiv (X \land Y) \lor Y$$
**Step 3.** Apply the absorption law, $(X \land Y) \lor Y \equiv Y$:
$$(X \land Y) \lor Y \equiv Y$$

So the statement simplifies to $Y$.

**Step 4.** Check with a truth table. If $Y$ is true, the conditional is true. If $Y$ is false, then $X \land Y$ is false, so $\neg(X \land Y)$ is true and the conditional is $T \Rightarrow F$, which is false. The conditional therefore has the same truth value as $Y$.

The answer is option 1 $Y$.
---
# Question 12.4.3

? Simplify the statement $\neg P \Rightarrow (P \land Q) .$

1. $P$ {correct}
2. $P \land Q$
3. $\neg P$
4. $P \lor Q$
5. $\neg P \lor \neg Q$

**Explain:** Recall: $X \Rightarrow Y \equiv \neg X \lor Y,$ and the absorption law $P \lor (P \land Q) \equiv P.$

**Step 1.** Rewrite as a disjunction: $\neg(\neg P) \lor (P \land Q).$
**Step 2.** Double negation: $P \lor (P \land Q).$
**Step 3.** Absorption: $P \lor (P \land Q) \equiv P.$
---
# Question 12.4.4

? Simplify the statement $\neg (A \lor \neg B) \Rightarrow \neg B.$

1. $\neg B$
2. $A \lor \neg B$ {correct}
3. $A \land \neg B$
4. $\neg A \lor B$
5. $\mathbf t$ (tautology)

**Explain:** Recall: $X \Rightarrow Y \equiv \neg X \lor Y,$ $\neg(\neg X) \equiv X,$ the associative law, and $P \lor P \equiv P.$

**Step 1.** Rewrite: $\neg(\neg(A \lor \neg B)) \lor \neg B.$
**Step 2.** Double negation: $(A \lor \neg B) \lor \neg B.$
**Step 3.** Regroup: $A \lor (\neg B \lor \neg B).$
**Step 4.** $\neg B \lor \neg B \equiv \neg B,$ giving $A \lor \neg B.$
---
# Back · Section 13 · Worked example 1

Converse, inverse and contrapositive: worked example 1

Finding the Converse of a Statement
---
# Question 13.1.1

? Find the converse of the following statement:

$\qquad$ **If** $5 > 0,$ **then** $4 \, | \, 2.$

1. If $5 \leq 0,$ then $4 \! \not{|} \, 2.$
2. If $4 \! \not{|} \, 2,$ then $5 \leq 0.$
3. If $4 \, | \, 2,$ then $5 > 0.$ {correct}
4. None of the listed.
5. If $5 > 0,$ then $4 \, | \, 2.$

**Explain:** **Step 1.** Identify the parts of the statement $A \Rightarrow B$:
   - Antecedent $A$: $5 > 0$.
   - Consequent $B$: $4 \mid 2$.

**Step 2.** The converse of $A \Rightarrow B$ is
$$B \Rightarrow A.$$

**Step 3.** Swap the two parts: if $4 \mid 2$, then $5 > 0$.

**Step 4.** Check the options:
   - option 1 negates both parts, so it is the inverse.
   - option 2 negates and swaps both parts, so it is the contrapositive of a different arrangement and not the converse.
   - option 5 is the original statement.
   - option 3 matches $B \Rightarrow A$.

The converse is: If $4 \mid 2$, then $5 > 0$.
---
# Question 13.1.2

? Find the converse of the following statement:

$\qquad$ **If** you can play in the garden, **then** it is not raining.

1. If it is not raining, then you cannot play in the garden.
2. If it is raining, then you cannot play in the garden.
3. If you cannot play in the garden, then it is raining.
4. If it is not raining, then you can play in the garden. {correct}
5. If you can play in the garden, then it is raining.

**Explain:** **Step 1.** Identify the parts of the statement:
   - Antecedent $A$: You can play in the garden.
   - Consequent $B$: It is not raining.

**Step 2.** The converse of $A \Rightarrow B$ is $B \Rightarrow A$.

**Step 3.** Swap the two parts, with no negations:
   - If it is not raining, then you can play in the garden.

**Step 4.** Check the other options:
   - option 1, option 2 and option 3 negate parts of the statement, so they are not the converse.
   - option 5 keeps the original order, and negates only $B$.

So the answer is option 4.
---
# Question 13.1.3

? Find the converse of the following statement:

$\qquad$ **If** $3 < 7,$ **then** $9 \in \mathbb{N}.$

1. If $3 \geq 7,$ then $9 \notin \mathbb{N}.$
2. If $9 \notin \mathbb{N},$ then $3 \geq 7.$
3. If $9 \in \mathbb{N},$ then $3 < 7.$ {correct}
4. None of the listed.
5. If $3 < 7,$ then $9 \in \mathbb{N}.$

**Explain:** Recall: the converse of $P \Rightarrow Q$ is $Q \Rightarrow P.$ Swap the hypothesis and conclusion, and negate nothing.

**Step 1.** $P$: $3 < 7.$ $Q$: $9 \in \mathbb N.$
**Step 2.** Converse $Q \Rightarrow P$: "If $9 \in \mathbb N,$ then $3 < 7.$"

Option option 1 is the inverse and option 2 is the contrapositive.
---
# Question 13.1.4

? Find the converse of the following statement:

$\qquad$ **If** the shop is open, **then** the lights are not off.

1. If the lights are not off, then the shop is not open.
2. If the lights are off, then the shop is not open.
3. If the shop is not open, then the lights are off.
4. If the lights are not off, then the shop is open. {correct}
5. If the shop is open, then the lights are off.

**Explain:** Recall: the converse swaps the two parts, $P \Rightarrow Q$ becomes $Q \Rightarrow P,$ and keeps every "not" exactly where it is.

**Step 1.** $P$: the shop is open. $Q$: the lights are not off. (The "not" belongs to $Q.$)
**Step 2.** $Q \Rightarrow P$: "If the lights are not off, then the shop is open.
---
# Back · Section 13 · Worked example 2

Converse, inverse and contrapositive: worked example 2

Finding the Inverse of a Statement
---
# Question 13.2.1

? Find the inverse of the following statement:

$\qquad$ **If** $5$ is prime, **then** $10 \in \mathbb{Z}.$

1. If $10 \in \mathbb{Z},$ then $5$ is prime.
2. If $5$ is prime, then $10 \in \mathbb{Z}.$
3. If $10 \not\in \mathbb{Z},$ then $5$ is not prime.
4. None of the listed.
5. If $5$ is not prime, then $10 \not\in \mathbb{Z}.$ {correct}

**Explain:** **Step 1.** Identify the parts of the statement:
   - Antecedent $A$: $5$ is prime.
   - Consequent $B$: $10 \in \mathbb{Z}$.

**Step 2.** The inverse of $A \Rightarrow B$ is
$$\neg A \Rightarrow \neg B.$$

**Step 3.** Negate each part:
   - $\neg A$: $5$ is not prime.
   - $\neg B$: $10 \not\in \mathbb{Z}$.

**Step 4.** The inverse is: If $5$ is not prime, then $10 \not\in \mathbb{Z}$.

**Step 5.** Check the other options:
   - option 1 is the converse ($B \Rightarrow A$).
   - option 2 is the original statement.
   - option 3 is the contrapositive ($\neg B \Rightarrow \neg A$).

   So the answer is option 5.
---
# Question 13.2.2

? Find the inverse of the following statement:

$\qquad$ **If** my pet is not a fish, **then** it needs a food bowl.

1. If my pet needs a food bowl, then it is not a fish.
2. If my pet is not a fish, then it does not need a food bowl.
3. If my pet is a fish, then it needs a food bowl.
4. If my pet does not need a food bowl, then it is a fish.
5. If my pet is a fish, then it does not need a food bowl. {correct}

**Explain:** **Step 1.** Identify the parts of the statement:
   - $A$: My pet is not a fish.
   - $B$: It needs a food bowl.

**Step 2.** The inverse of $A \Rightarrow B$ is $\neg A \Rightarrow \neg B$.

**Step 3.** Negate each part:
   - $\neg A$: My pet is a fish. (The negation of "not a fish" is "a fish.")
   - $\neg B$: It does not need a food bowl.

**Step 4.** The inverse is: If my pet is a fish, then it does not need a food bowl.

**Step 5.** Check against the options:
   - option 1 is the converse.
   - option 4 is the contrapositive.
   - option 5 matches the inverse.

The answer is **e)**.
---
# Question 13.2.3

? Find the inverse of the following statement:

$\qquad$ **If** $4 \mid 12,$ **then** $12$ is even.

1. If $12$ is even, then $4 \mid 12.$
2. If $4 \mid 12,$ then $12$ is even.
3. If $12$ is not even, then $4 \nmid 12.$
4. None of the listed.
5. If $4 \nmid 12,$ then $12$ is not even. {correct}

**Explain:** Recall: the inverse of $P \Rightarrow Q$ is $\neg P \Rightarrow \neg Q.$ Keep the order and negate both parts.

**Step 1.** $P$: $4 \mid 12.$ $\neg P$: $4 \nmid 12.$
**Step 2.** $Q$: $12$ is even. $\neg Q$: $12$ is not even.
**Step 3.** $\neg P \Rightarrow \neg Q$: "If $4 \nmid 12,$ then $12$ is not even.
---
# Question 13.2.4

? Find the inverse of the following statement:

$\qquad$ **If** the oven is not hot, **then** the bread will not bake.

1. If the bread will not bake, then the oven is not hot.
2. If the oven is hot, then the bread will bake. {correct}
3. If the oven is not hot, then the bread will bake.
4. If the bread will bake, then the oven is hot.
5. If the oven is hot, then the bread will not bake.

**Explain:** Recall: the inverse is $\neg P \Rightarrow \neg Q,$ and negating a part that already has "not" removes it.

**Step 1.** $P$: the oven is not hot, so $\neg P$: the oven is hot.
**Step 2.** $Q$: the bread will not bake, so $\neg Q$: the bread will bake.
**Step 3.** $\neg P \Rightarrow \neg Q$: "If the oven is hot, then the bread will bake."

Option option 4 is the contrapositive and option 1 is the converse.
---
# Back · Section 13 · Worked example 3

Converse, inverse and contrapositive: worked example 3

Finding the Contrapositive of a Statement
---
# Question 13.3.1

? Find the contrapositive of the following statement:

$\qquad$ **If** $\{ 1,2 \} \cap \{ 2,3 \} = \emptyset,$ **then** $6$ is prime.

1. If $\{ 1,2 \} \cap \{ 2, 3 \} \neq \emptyset,$ then $6$ is not prime.
2. None of the listed.
3. If $6$ is not prime, then $\{ 1,2 \} \cap \{ 2, 3 \} \neq \emptyset.$ {correct}
4. If $\{ 1,2 \} \cap \{ 2, 3 \} = \emptyset,$ then $6$ is prime.
5. If $6$ is prime, then $\{ 1,2 \} \cap \{ 2, 3 \} = \emptyset.$

**Explain:** **Step 1.** Identify the parts: $A$: $\{1,2\} \cap \{2,3\} = \emptyset$, and $B$: $6$ is prime.
**Step 2.** The contrapositive of $A \Rightarrow B$ is $\neg B \Rightarrow \neg A$.
**Step 3.** Negate each part: $\neg A$: $\{1,2\} \cap \{2,3\} \neq \emptyset$, and $\neg B$: $6$ is not prime.
**Step 4.** Write $\neg B \Rightarrow \neg A$: If $6$ is not prime, then $\{1,2\} \cap \{2,3\} \neq \emptyset$.
**Step 5.** This matches option 3. Option option 1 is the inverse, option 5 is the converse, and option 4 is the original statement.
---
# Question 13.3.2

? Find the contrapositive of the following statement:

$\qquad$ **If** it is not warm outside, **then** you need a jacket.

1. If you need a jacket, then it is not warm outside.
2. If it is warm outside, then you don't need a jacket.
3. If you don't need a jacket, then it is warm outside. {correct}
4. If you need a jacket, then it is warm outside.
5. If it is not warm outside, then you don't need a jacket.

**Explain:** **Step 1.** Identify the parts: $A$: It is not warm outside. $B$: You need a jacket.
**Step 2.** The contrapositive of $A \Rightarrow B$ is $\neg B \Rightarrow \neg A$.
**Step 3.** Negate each part: $\neg A$: It is warm outside. $\neg B$: You don't need a jacket.
**Step 4.** Write $\neg B \Rightarrow \neg A$: If you don't need a jacket, then it is warm outside.

This matches option 3.
---
# Question 13.3.3

? Find the contrapositive of the following statement:

$\qquad$ **If** $2 \in \{1, 3\},$ **then** $5$ is even.

1. If $2 \notin \{1, 3\},$ then $5$ is not even.
2. None of the listed.
3. If $5$ is not even, then $2 \notin \{1, 3\}.$ {correct}
4. If $2 \in \{1, 3\},$ then $5$ is even.
5. If $5$ is even, then $2 \in \{1, 3\}.$

**Explain:** Recall: the contrapositive of $P \Rightarrow Q$ is $\neg Q \Rightarrow \neg P.$ Swap the parts **and** negate both.

**Step 1.** $P$: $2 \in \{1,3\}.$ $\neg P$: $2 \notin \{1,3\}.$
**Step 2.** $Q$: $5$ is even. $\neg Q$: $5$ is not even.
**Step 3.** $\neg Q \Rightarrow \neg P$: "If $5$ is not even, then $2 \notin \{1, 3\}.$
---
# Question 13.3.4

? Find the contrapositive of the following statement:

$\qquad$ **If** you do not water the lawn, **then** the grass turns brown.

1. If the grass turns brown, then you do not water the lawn.
2. If you water the lawn, then the grass does not turn brown.
3. If the grass does not turn brown, then you water the lawn. {correct}
4. If the grass turns brown, then you water the lawn.
5. If you do not water the lawn, then the grass does not turn brown.

**Explain:** Recall: the contrapositive is $\neg Q \Rightarrow \neg P.$

**Step 1.** $P$: you do not water the lawn, so $\neg P$: you water the lawn.
**Step 2.** $Q$: the grass turns brown, so $\neg Q$: the grass does not turn brown.
**Step 3.** $\neg Q \Rightarrow \neg P$: "If the grass does not turn brown, then you water the lawn.
---
# Back · Section 13 · Worked example 4

Converse, inverse and contrapositive: worked example 4

Identifying Logically Equivalent Statements
---
# Question 13.4.1

? $\qquad$ **If** $10 \geq 1,$ **then** $3 \in \mathbb{R}.$

Which of the following statements are equivalent to the conditional statement above?

- **I.** If $10 <    1,$ then $3 \not\in \mathbb{R}.$
- **II.** If $3 \not\in \mathbb{R},$ then $10 <    1.$
- **III.** If $3 \in \mathbb{R},$ then $10 \geq 1.$

1. I and II only
2. III only
3. I and III only
4. II only {correct}
5. I only

**Explain:** **Step 1.** Identify the parts: $A$: $10 \geq 1$, and $B$: $3 \in \mathbb{R}$.
**Step 2.** Negations: $\neg A$: $10 < 1$, and $\neg B$: $3 \notin \mathbb{R}$.
**Step 3.** Only the contrapositive $\neg B \Rightarrow \neg A$ is equivalent to the original statement: "If $3 \notin \mathbb{R}$, then $10 < 1$."
**Step 4.** Check each statement:
   - I: "If $10 < 1$, then $3 \notin \mathbb{R}$" is $\neg A \Rightarrow \neg B$, the inverse. Not equivalent.
   - II: "If $3 \notin \mathbb{R}$, then $10 < 1$" is $\neg B \Rightarrow \neg A$, the contrapositive. Equivalent.
   - III: "If $3 \in \mathbb{R}$, then $10 \geq 1$" is $B \Rightarrow A$, the converse. Not equivalent.
**Step 5.** The correct answer is "II only.

So, the correct answer is "II only".
---
# Question 13.4.2

? $\qquad$ **If** my pet is not a fish, **then** it needs a food bowl.

Which of the following statements are equivalent to the conditional statement above?

- **I.** If my pet does not need a food bowl, then it is a fish.
- **II.** If my pet needs a food bowl, then it is not a fish.
- **III.** If my pet is a fish, then it does not need a food bowl.

1. III only
2. II only
3. I, II, and III
4. II and III only
5. I only {correct}

**Explain:** **Step 1.** Identify the parts: $A$: my pet is not a fish. $B$: it needs a food bowl.
**Step 2.** Negations: $\neg A$: my pet is a fish. $\neg B$: my pet does not need a food bowl.
**Step 3.** Only the contrapositive $\neg B \Rightarrow \neg A$ is equivalent to the original: "If my pet does not need a food bowl, then it is a fish."
**Step 4.** Check each statement:
   - Statement I: "If my pet does not need a food bowl, then it is a fish" is $\neg B \Rightarrow \neg A$, the contrapositive. ✓
   - Statement II: "If my pet needs a food bowl, then it is not a fish" is $B \Rightarrow A$, the converse. ✗
   - Statement III: "If my pet is a fish, then it does not need a food bowl" is $\neg A \Rightarrow \neg B$, the inverse. ✗

So only statement I is equivalent, which is option 5.

So, the correct answer is "I only".
---
# Question 13.4.3

? $\qquad$ **If** $7 > 2,$ **then** $\sqrt 4 \in \mathbb{Z}.$

Which of the following statements are equivalent to the conditional statement above?

- **I.** If $\sqrt 4 \in \mathbb{Z},$ then $7 > 2.$
- **II.** If $7 \leq 2,$ then $\sqrt 4 \notin \mathbb{Z}.$
- **III.** If $\sqrt 4 \notin \mathbb{Z},$ then $7 \leq 2.$

1. I and II only
2. III only {correct}
3. I and III only
4. II only
5. I only

**Explain:** Recall: a conditional is equivalent to its contrapositive ($\neg Q \Rightarrow \neg P$) and **not** to its converse ($Q \Rightarrow P$) or inverse ($\neg P \Rightarrow \neg Q$).

**Step 1.** $P$: $7 > 2.$ $Q$: $\sqrt4 \in \mathbb Z.$
**Step 2.** I swaps the parts: converse. ✗
**Step 3.** II negates both parts without swapping: inverse. ✗
**Step 4.** III swaps and negates: contrapositive. ✓

So III only.

So, the correct answer is "III only".
---
# Question 13.4.4

? $\qquad$ **If** the road is not wet, **then** we can cycle.

Which of the following statements are equivalent to the conditional statement above?

- **I.** If we can cycle, then the road is not wet.
- **II.** If we cannot cycle, then the road is wet.
- **III.** If the road is wet, then we cannot cycle.

1. II only {correct}
2. I and II only
3. III only
4. I, II, and III
5. II and III only

**Explain:** Recall: only the contrapositive $\neg Q \Rightarrow \neg P$ is equivalent to $P \Rightarrow Q.$

**Step 1.** $P$: the road is not wet, so $\neg P$: the road is wet.
**Step 2.** $Q$: we can cycle, so $\neg Q$: we cannot cycle.
**Step 3.** I is $Q \Rightarrow P,$ the converse. ✗
**Step 4.** II is $\neg Q \Rightarrow \neg P,$ the contrapositive. ✓
**Step 5.** III is $\neg P \Rightarrow \neg Q,$ the inverse. ✗

So II only.

So, the correct answer is "II only".
---
# Back · Section 14 · Worked example 1

Biconditional statements: worked example 1

Using the Equivalence Truth Table
---
# Question 14.1.1

? Fill in the blank.

**Choose:**
If $A$ is true and $B$ is false, then $A \Leftrightarrow B$ is [[always true / sometimes true / sometimes false / always false {correct}]].

**Explain:** **Step 1.** $A \Leftrightarrow B$ is true only when $A$ and $B$ have the same truth value. Otherwise it is false.

**Step 2.** Here $A = \textrm T$ and $B = \textrm F$, so the truth values differ.

**Step 3.** Check with the definition:
$$
(A \Rightarrow B) \land (B \Rightarrow A) = (\textrm T \Rightarrow \textrm F) \land (\textrm F \Rightarrow \textrm T) = \textrm F \land \textrm T = \textrm F.
$$

**Step 4.** Whenever $A$ is true and $B$ is false, $A \Leftrightarrow B$ is false. So it is always false.
---
# Question 14.1.2

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \Leftrightarrow B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |

**Explain:** **Step 1.** $A \Leftrightarrow B$ is true exactly when $A$ and $B$ have the same truth value. Otherwise, it is false.
**Step 2.** Row 2: $A=\textrm T$, $B=\textrm F$. The values differ, so $\textrm T \Leftrightarrow \textrm F = \textrm F$.
**Step 3.** Row 3: $A=\textrm F$, $B=\textrm T$. The values differ, so $\textrm F \Leftrightarrow \textrm T = \textrm F$.
**Step 4.** Row 4: $A=\textrm F$, $B=\textrm F$. The values are the same, so $\textrm F \Leftrightarrow \textrm F = \textrm T$.
---
# Question 14.1.3

? Fill in the blank.

**Choose:**
If $A$ is false and $B$ is false, then $A \Leftrightarrow B$ is [[sometimes false / always false / always true {correct} / sometimes true]].

**Explain:** Recall: $A \Leftrightarrow B$ is true exactly when $A$ and $B$ have the **same** truth value.

**Step 1.** $A$ is false and $B$ is false, so they have the same value.
**Step 2.** So $A \Leftrightarrow B$ is true, and nothing else can change it: always true.
---
# Question 14.1.4

? Find the missing values in the following truth table:

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \Leftrightarrow B\,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm T$ |

**Explain:** Recall: $A \Leftrightarrow B$ is true when $A$ and $B$ match, and false when they differ.

**Step 1.** Row 1: T and T match, so $\textrm T.$
**Step 2.** Row 2: T and F differ, so $\textrm F.$
**Step 3.** Row 3: F and T differ, so $\textrm F.$
---
# Back · Section 14 · Worked example 2

Biconditional statements: worked example 2

Completing a Truth Table for an Equivalence
---
# Question 14.2.1

? Find the missing values in the following truth table:

**Choose:**
| $\,P\,$ | $\,R\,$ | $\, \neg P \Leftrightarrow R \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm F$ |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |

**Explain:** **Step 1.** $A \Leftrightarrow B$ is true exactly when $A$ and $B$ have the same truth value; otherwise it is false.
**Step 2.** Add a column for $\neg P$, which flips each value of $P$:

| $P$ | $R$ | $\neg P$ | $\neg P \Leftrightarrow R$ |
| --- | --- | --- | --- |
| T | T | F | F |
| T | F | F | T |
| F | T | T | T |
| F | F | T | F |

**Step 3.** Row 1: $\neg P = \textrm F$ and $R = \textrm T$ differ, so the result is F. This matches the given entry.
**Step 4.** Row 2: $\neg P = \textrm F$ and $R = \textrm F$ match, so the result is T.
**Step 5.** Row 3: $\neg P = \textrm T$ and $R = \textrm T$ match, so the result is T.
**Step 6.** Row 4: $\neg P = \textrm T$ and $R = \textrm F$ differ, so the result is F.

The missing values, in order, are T, T, F.
---
# Question 14.2.2

? Find the missing values in the following truth table:

**Choose:**
| $\,B\,$ | $\,C\,$ | $\, C \Leftrightarrow (C \lor B) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** **Step 1.** $A \Leftrightarrow B$ is true exactly when $A$ and $B$ have the same truth value. Here $A = C$ and $B = C \lor B$.
**Step 2.** Add a column for $C \lor B$:
   - $B=\textrm T, C=\textrm T$: $C \lor B = \textrm T$
   - $B=\textrm T, C=\textrm F$: $C \lor B = \textrm T$
   - $B=\textrm F, C=\textrm T$: $C \lor B = \textrm T$
   - $B=\textrm F, C=\textrm F$: $C \lor B = \textrm F$
**Step 3.** Compare $C$ with $C \lor B$ in each row:
   - Row 1: $\textrm T \Leftrightarrow \textrm T = \textrm T$
   - Row 2: $\textrm F \Leftrightarrow \textrm T = \textrm F$
   - Row 3: $\textrm T \Leftrightarrow \textrm T = \textrm T$
   - Row 4: $\textrm F \Leftrightarrow \textrm F = \textrm T$
**Step 4.** The missing values, in order, are T, F, T, T.
---
# Question 14.2.3

? Find the missing values in the following truth table:

**Choose:**
| $\,Q\,$ | $\,R\,$ | $\, \neg Q \Leftrightarrow \neg R \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ |
| $\textrm T$ | $\textrm F$ | [[$\textrm{F}$ {correct} / $\textrm{T}$]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** Recall: flip each letter first, then the biconditional is true when the two flipped values match.

| $Q$ | $R$ | $\neg Q$ | $\neg R$ | $\neg Q \Leftrightarrow \neg R$ |
| --- | --- | --- | --- | --- |
| T | T | F | F | T |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |
---
# Question 14.2.4

? Find the missing values in the following truth table:

**Choose:**
| $\,B\,$ | $\,C\,$ | $\, B \Leftrightarrow (B \land C) \,$ |
| --- | --- | --- |
| $\textrm T$ | $\textrm T$ | [[$\textrm{T}$ {correct} / $\textrm{F}$]] |
| $\textrm T$ | $\textrm F$ | [[$\textrm{T}$ / $\textrm{F}$ {correct}]] |
| $\textrm F$ | $\textrm T$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |
| $\textrm F$ | $\textrm F$ | [[$\textrm{F}$ / $\textrm{T}$ {correct}]] |

**Explain:** Recall: find the bracket first, then compare it with $B.$ The biconditional is true when they match.

| $B$ | $C$ | $B \land C$ | $B \Leftrightarrow (B \land C)$ |
| --- | --- | --- | --- |
| T | T | T | T, T match: T |
| T | F | F | T, F differ: F |
| F | T | F | F, F match: T |
| F | F | F | F, F match: T |
---
# Back · Section 14 · Worked example 3

Biconditional statements: worked example 3

Writing Biconditionals as Conditionals
---
# Question 14.3.1

? $P \Leftrightarrow Q\equiv$

1. $Q \Rightarrow P$
2. $(P \Rightarrow Q) \lor (Q \Rightarrow P)$
3. $(\lnot P \Rightarrow \lnot Q) \land (Q \Rightarrow P)$
4. $(P \Rightarrow Q) \land (Q \Rightarrow P)$ {correct}
5. $P \Rightarrow Q$

**Explain:** **Step 1.** By the definition of the biconditional, $P \Leftrightarrow Q$ is true exactly when $P \Rightarrow Q$ **and** $Q \Rightarrow P$ are both true.

$$P \Leftrightarrow Q \equiv (P \Rightarrow Q) \land (Q \Rightarrow P)$$

**Step 2.** Check the other options:
   - option 1 and option 5 are only one direction of the implication, so they are not equivalent. For example, with $P=\textrm F, Q=\textrm T$, option 1 is F but $P\Leftrightarrow Q$ is F, while option 5 is T. So option 5 differs from the biconditional.
   - option 2 uses $\lor$. With $P=\textrm T, Q=\textrm F$, option 2 is $\textrm F \lor \textrm T = \textrm T$, but $P \Leftrightarrow Q$ is F.
   - option 3 has $\neg P \Rightarrow \neg Q \equiv Q \Rightarrow P$, so it is just $Q \Rightarrow P$. This is not equivalent.

**Step 3.** The correct choice is **d)**.
---
# Question 14.3.2

? $$
\lnot P \Leftrightarrow (P \lor Q) \, \equiv \, \big[\lnot P \Rightarrow (P \lor Q)\big] \land \bbox[3pt, white, border: 1pt solid black]{\phantom{AAAAAAAAAA}}
$$

What expression should be inserted into the blank space above to give logically equivalent statements?

1. $\neg P \Rightarrow Q$
2. $\neg P \Rightarrow (P \lor Q)$
3. $Q \Rightarrow \lnot P$
4. $(P \lor Q) \Leftrightarrow \lnot P$
5. $(P \lor Q) \Rightarrow \lnot P$ {correct}

**Explain:** **Step 1.** By the definition of the biconditional, $A \Leftrightarrow B \equiv (A \Rightarrow B) \land (B \Rightarrow A)$.
**Step 2.** Take $A = \lnot P$ and $B = P \lor Q$:
$$\lnot P \Leftrightarrow (P \lor Q) \equiv \big[\lnot P \Rightarrow (P \lor Q)\big] \land \big[(P \lor Q) \Rightarrow \lnot P\big].$$
**Step 3.** The first conjunct matches the one already given, so the blank is $(P \lor Q) \Rightarrow \lnot P$.
**Step 4.** This is option 5.
---
# Question 14.3.3

? $Q \Leftrightarrow \neg P\equiv$

1. $(Q \Rightarrow \neg P) \land (\neg P \Rightarrow Q)$ {correct}
2. $(Q \Rightarrow \neg P) \lor (\neg P \Rightarrow Q)$
3. $Q \Rightarrow \neg P$
4. $(\neg Q \Rightarrow \neg P) \land (P \Rightarrow Q)$
5. $\neg P \Rightarrow Q$

**Explain:** Recall: $X \Leftrightarrow Y \equiv (X \Rightarrow Y) \land (Y \Rightarrow X).$ A biconditional is an implication in **both** directions, joined by "and."

**Step 1.** Here $X = Q$ and $Y = \neg P.$
**Step 2.** $(Q \Rightarrow \neg P) \land (\neg P \Rightarrow Q).$

Options option 3 and option 5 give only one direction, and option 2 joins the two directions with "or.
---
# Question 14.3.4

? $$
Q \Leftrightarrow (P \land \lnot Q) \, \equiv \, \big[Q \Rightarrow (P \land \lnot Q)\big] \land \bbox[3pt, white, border: 1pt solid black]{\phantom{AAAAAAAAAA}}
$$

What expression should be inserted into the blank space above to give logically equivalent statements?

1. $Q \Rightarrow P$
2. $(P \land \lnot Q) \Rightarrow Q$ {correct}
3. $Q \Rightarrow (P \land \lnot Q)$
4. $(P \land \lnot Q) \Leftrightarrow Q$
5. $\lnot Q \Rightarrow P$

**Explain:** Recall: $X \Leftrightarrow Y \equiv (X \Rightarrow Y) \land (Y \Rightarrow X).$

**Step 1.** $X = Q$ and $Y = P \land \neg Q.$
**Step 2.** The first conjunct $X \Rightarrow Y$ is already written.
**Step 3.** The blank must be the other direction, $Y \Rightarrow X$: $(P \land \neg Q) \Rightarrow Q.$
---
# Back · Section 14 · Worked example 4

Biconditional statements: worked example 4

Simplifying Expressions Involving Equivalences
---
# Question 14.4.1

? $\neg A \Leftrightarrow \neg B\equiv$

1. $A \Rightarrow B$
2. $(A \lor B) \Leftrightarrow \neg (A \lor B)$
3. $(A \Rightarrow \neg B) \land (B \Rightarrow \neg A)$
4. $(A \land \neg B) \lor (B \land \neg A)$
5. $(A\lor \neg B) \land (B \lor \neg A)$ {correct}

**Explain:** **Step 1.** Write the biconditional as a conjunction of implications:
$$\neg A \Leftrightarrow \neg B \equiv (\neg A \Rightarrow \neg B) \land (\neg B \Rightarrow \neg A)$$

**Step 2.** Rewrite each implication using $P \Rightarrow Q \equiv \neg P \lor Q$:
$$(\neg A \Rightarrow \neg B) \equiv (\neg\neg A \lor \neg B), \qquad (\neg B \Rightarrow \neg A) \equiv (\neg\neg B \lor \neg A)$$

**Step 3.** Simplify the double negations:
$$\equiv (A \lor \neg B) \land (B \lor \neg A)$$

**Step 4.** Check with a truth table: $\neg A \Leftrightarrow \neg B$ is true exactly when $A$ and $B$ have the same truth value. Likewise, $(A \lor \neg B) \land (B \lor \neg A)$ is true when $A=B=\text{T}$ (T ∧ T) and when $A=B=\text{F}$ (T ∧ T). It is false when $A=\text{T},B=\text{F}$ (the factor $B \lor \neg A$ is F) and when $A=\text{F},B=\text{T}$ (the factor $A \lor \neg B$ is F). The two statements match.

The correct answer is option 5.
---
# Question 14.4.2

? $\lnot (P \Leftrightarrow Q) \equiv$

1. $\lnot Q \land P$
2. $(P \land \lnot Q) \lor (\lnot P \land Q)$ {correct}
3. $\lnot P \land Q$
4. $(P \land Q) \lor (\lnot P \land \lnot Q)$
5. $(P \lor \lnot Q) \land (\lnot P \lor Q)$

**Explain:** **Step 1.** Write the biconditional as a conjunction of implications:
$$\lnot(P\Leftrightarrow Q)\equiv \lnot\big[(P\Rightarrow Q)\land(Q\Rightarrow P)\big]$$
**Step 2.** Write the implications as disjunctions:
$$\equiv \lnot\big[(\lnot P\lor Q)\land(\lnot Q\lor P)\big]$$
**Step 3.** Apply De Morgan's laws:
$$\equiv \lnot(\lnot P\lor Q)\lor\lnot(\lnot Q\lor P)\equiv(\lnot\lnot P\land\lnot Q)\lor(\lnot\lnot Q\land\lnot P)$$
**Step 4.** Simplify the double negations:
$$\equiv (P\land\lnot Q)\lor(Q\land\lnot P)\equiv (P\land\lnot Q)\lor(\lnot P\land Q)$$
**Step 5.** This matches option b. Check with the truth table: $P\Leftrightarrow Q$ is true when $P$ and $Q$ match, so its negation is true exactly when they differ. Option b is true exactly in those cases.
---
# Question 14.4.3

? $\neg P \Leftrightarrow Q\equiv$

1. $P \Rightarrow Q$
2. $(P \lor Q) \land (\neg Q \lor \neg P)$ {correct}
3. $(P \land Q) \lor (\neg P \land \neg Q)$
4. $(\neg P \Rightarrow \neg Q) \land (Q \Rightarrow P)$
5. $(P \lor \neg Q) \land (Q \lor \neg P)$

**Explain:** Recall: $X \Leftrightarrow Y \equiv (X \Rightarrow Y) \land (Y \Rightarrow X),$ and $X \Rightarrow Y \equiv \neg X \lor Y.$

**Step 1.** Split: $(\neg P \Rightarrow Q) \land (Q \Rightarrow \neg P).$
**Step 2.** First part: $\neg P \Rightarrow Q \equiv \neg(\neg P) \lor Q \equiv P \lor Q.$
**Step 3.** Second part: $Q \Rightarrow \neg P \equiv \neg Q \lor \neg P.$
**Step 4.** Together: $(P \lor Q) \land (\neg Q \lor \neg P).$

Options option 3 and option 5 both describe $P \Leftrightarrow Q,$ the case where $P$ and $Q$ **match.** Here $\neg P \Leftrightarrow Q$ needs them to differ.
---
# Question 14.4.4

? $\lnot (\neg A \Leftrightarrow B) \equiv$

1. $\neg A \land B$
2. $(A \land B) \lor (\neg A \land \neg B)$ {correct}
3. $(A \land \neg B) \lor (\neg A \land B)$
4. $A \land \neg B$
5. $(A \lor B) \land (\neg A \lor \neg B)$

**Explain:** Recall: a biconditional is true exactly when both sides have the same truth value, so its negation is true exactly when they differ.

**Step 1.** $\neg A \Leftrightarrow B$ is true when $\neg A$ and $B$ match, which means $A$ and $B$ **differ.**
**Step 2.** Its negation is therefore true when $A$ and $B$ have the **same** value.
**Step 3.** "Same value" means both true or both false: $(A \land B) \lor (\neg A \land \neg B).$

Options option 3 and option 5 describe "$A$ and $B$ differ," which is $\neg A \Leftrightarrow B$ itself, not its negation.
---
# Back · Section 15 · Worked example 1

Tautologies and contradictions: worked example 1

Identifying Tautologies
---
# Question 15.1.1

? Select the correct options in the truth table below and use this to determine whether $A \Rightarrow (A \lor \neg B)$ is a tautology.

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \lor \neg B\,$ | $\, A \Rightarrow (A \lor \neg B) \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ | [[$\textrm T$ {correct} / $\textrm F$]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm F$ / $\textrm T$ {correct}]] |
| $\textrm F$ | $\textrm T$ | $\textrm F$ | [[$\textrm F$ / $\textrm T$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm T$ | [[$\textrm T$ {correct} / $\textrm F$]] |

According to the table, $A \Rightarrow (A \lor \neg B)$ [[isn't / is {correct}]] always true. Therefore, it [[is {correct} / isn't]] a tautology.

**Explain:** **Step 1.** An implication $X \Rightarrow Y$ is false only when $X$ is true and $Y$ is false; otherwise it is true.
**Step 2.** Row 1: $A=\text T$, $A \lor \neg B=\text T$, so $\text T \Rightarrow \text T = \text T$.
**Step 3.** Row 2: $A=\text T$, $A \lor \neg B=\text T$, so $\text T \Rightarrow \text T = \text T$.
**Step 4.** Row 3: $A=\text F$, so the implication is $\text F \Rightarrow \text F = \text T$.
**Step 5.** Row 4: $A=\text F$, so the implication is $\text F \Rightarrow \text T = \text T$.
**Step 6.** The final column is all T, so $A \Rightarrow (A \lor \neg B)$ is always true. Therefore, it is a tautology.
---
# Question 15.1.2

? Select the correct options in the truth table below and use this to determine whether $A \Rightarrow (A \land B)$ is a tautology.

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \land B\,$ | $\, A \Rightarrow (A \land B)  \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ | [[$\textrm F$ / $\textrm T$ {correct}]] |
| $\textrm T$ | $\textrm F$ | $\textrm F$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm F$ | $\textrm T$ | $\textrm F$ | [[$\textrm T$ {correct} / $\textrm F$]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ | [[$\textrm T$ {correct} / $\textrm F$]] |

According to the table, $A \Rightarrow (A \land B)$ [[isn't {correct} / is]] always true. Therefore, it [[is / isn't {correct}]] a tautology.

**Explain:** **Step 1.** An implication $X \Rightarrow Y$ is false only when $X$ is true and $Y$ is false; otherwise it is true.
**Step 2.** Row 1: $A=\text T$, $A\land B=\text T$, so $\text T \Rightarrow \text T = \text T$.
**Step 3.** Row 2: $A=\text T$, $A\land B=\text F$, so $\text T \Rightarrow \text F = \text F$.
**Step 4.** Row 3: $A=\text F$, so the implication is $\text T$ (false hypothesis).
**Step 5.** Row 4: $A=\text F$, so the implication is $\text T$.
**Step 6.** The column contains an $\text F$ (row 2), so $A \Rightarrow (A \land B)$ isn't always true. Therefore, it isn't a tautology.
---
# Question 15.1.3

? Select the correct options in the truth table below and use this to determine whether $B \Rightarrow (A \lor B)$ is a tautology.

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \lor B\,$ | $\, B \Rightarrow (A \lor B) \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ | [[$\textrm F$ / $\textrm T$ {correct}]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm T$ {correct} / $\textrm F$]] |
| $\textrm F$ | $\textrm T$ | $\textrm T$ | [[$\textrm F$ / $\textrm T$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ | [[$\textrm T$ {correct} / $\textrm F$]] |

According to the table, $B \Rightarrow (A \lor B)$ [[is {correct} / isn't]] always true. Therefore, it [[isn't / is {correct}]] a tautology.

**Explain:** Recall: a tautology is a statement that is true in **every** row of its truth table. An implication is false only when T $\Rightarrow$ F.

**Step 1.** Row 1: T $\Rightarrow$ T = T.
**Step 2.** Row 2: F $\Rightarrow$ T = T.
**Step 3.** Row 3: T $\Rightarrow$ T = T.
**Step 4.** Row 4: F $\Rightarrow$ F = T.

Every row is T, so the statement is always true, and it is a tautology.
---
# Question 15.1.4

? Select the correct options in the truth table below and use this to determine whether $(A \lor B) \Rightarrow A$ is a tautology.

**Choose:**
| $\,A\,$ | $\,B\,$ | $\,A \lor B\,$ | $\, (A \lor B) \Rightarrow A \,$ |
| --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ | [[$\textrm T$ {correct} / $\textrm F$]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm F$ / $\textrm T$ {correct}]] |
| $\textrm F$ | $\textrm T$ | $\textrm T$ | [[$\textrm T$ / $\textrm F$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ | [[$\textrm F$ / $\textrm T$ {correct}]] |

According to the table, $(A \lor B) \Rightarrow A$ [[is / isn't {correct}]] always true. Therefore, it [[is / isn't {correct}]] a tautology.

**Explain:** Recall: a tautology must be true in every row. One F row is enough to rule it out.

**Step 1.** Row 1: T $\Rightarrow$ T = T.
**Step 2.** Row 2: T $\Rightarrow$ T = T.
**Step 3.** Row 3: T $\Rightarrow$ F = **F**: $A \lor B$ is true (because of $B$) but $A$ is false.
**Step 4.** Row 4: F $\Rightarrow$ F = T.

Row 3 is false, so the statement isn't always true and isn't a tautology.
---
# Back · Section 15 · Worked example 2

Tautologies and contradictions: worked example 2

Identifying Contradictions
---
# Question 15.2.1

? Select the correct options in the truth table below and use this to determine whether $(X \land \neg Y) \land (X \Rightarrow Y)$ is a contradiction.

**Choose:**
| $\,X\,$ | $\,Y\,$ | $\, X \land \neg Y \,$ | $\, X \Rightarrow Y \,$ | $\, (X \land \neg Y) \land (X \Rightarrow Y) \,$ |
| --- | --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ | $\textrm F$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm F$ | $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm T$ / $\textrm F$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ | $\textrm T$ | [[$\textrm F$ {correct} / $\textrm T$]] |

According to the table, $(X \land \neg Y) \land (X \Rightarrow Y)$ [[isn't / is {correct}]] always false. Therefore, it [[is {correct} / isn't]] a contradiction.

**Explain:** **Step 1.** A conjunction is true only when both parts are true. Fill in the last column row by row.
**Step 2.** Row 1 ($X=\text T, Y=\text T$): $X\land\neg Y=\text F$ and $X\Rightarrow Y=\text T$, so $\text F\land\text T=\text F$.
**Step 3.** Row 2 ($X=\text T, Y=\text F$): $X\land\neg Y=\text T$ and $X\Rightarrow Y=\text F$, so $\text T\land\text F=\text F$.
**Step 4.** Row 3 ($X=\text F, Y=\text T$): $X\land\neg Y=\text F$ and $X\Rightarrow Y=\text T$, so $\text F\land\text T=\text F$.
**Step 5.** Row 4 ($X=\text F, Y=\text F$): $X\land\neg Y=\text F$ and $X\Rightarrow Y=\text T$, so $\text F\land\text T=\text F$.
**Step 6.** The final column is F in every row. So $(X\land\neg Y)\land(X\Rightarrow Y)$ is always false, and therefore it is a contradiction.
---
# Question 15.2.2

? Select the correct options in the truth table below and use this to determine whether $(X \land \neg Y) \land (X \lor Y)$ is a contradiction.

**Choose:**
| $\,X\,$ | $\,Y\,$ | $\, X \land \neg Y \,$ | $\, X \lor Y \,$ | $\, (X \land \neg Y) \land (X \lor Y) \,$ |
| --- | --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ | $\textrm T$ | [[$\textrm F$ / $\textrm T$ {correct}]] |
| $\textrm F$ | $\textrm T$ | $\textrm F$ | $\textrm T$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ | $\textrm F$ | [[$\textrm T$ / $\textrm F$ {correct}]] |

According to the table, $(X \land \neg Y) \land (X \lor Y)$ [[isn't {correct} / is]] always false. Therefore, it [[isn't {correct} / is]] a contradiction.

**Explain:** **Step 1.** Row $X=\text T, Y=\text T$: $X\land\neg Y=\text F$ and $X\lor Y=\text T$, so $\text F\land\text T=\text F$.
**Step 2.** Row $X=\text T, Y=\text F$: $X\land\neg Y=\text T$ and $X\lor Y=\text T$, so $\text T\land\text T=\text T$.
**Step 3.** Row $X=\text F, Y=\text T$: $X\land\neg Y=\text F$ and $X\lor Y=\text T$, so $\text F\land\text T=\text F$.
**Step 4.** Row $X=\text F, Y=\text F$: $X\land\neg Y=\text F$ and $X\lor Y=\text F$, so $\text F\land\text F=\text F$.
**Step 5.** The second row gives $\text T$, so the expression isn't always false. Therefore it isn't a contradiction.
---
# Question 15.2.3

? Select the correct options in the truth table below and use this to determine whether $(X \lor Y) \land (\neg X \land \neg Y)$ is a contradiction.

**Choose:**
| $\,X\,$ | $\,Y\,$ | $\, X \lor Y \,$ | $\, \neg X \land \neg Y \,$ | $\, (X \lor Y) \land (\neg X \land \neg Y) \,$ |
| --- | --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm T$ / $\textrm F$ {correct}]] |
| $\textrm T$ | $\textrm F$ | $\textrm T$ | $\textrm F$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm F$ | $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm T$ / $\textrm F$ {correct}]] |
| $\textrm F$ | $\textrm F$ | $\textrm F$ | $\textrm T$ | [[$\textrm F$ {correct} / $\textrm T$]] |

According to the table, $(X \lor Y) \land (\neg X \land \neg Y)$ [[is {correct} / isn't]] always false. Therefore, it [[isn't / is {correct}]] a contradiction.

**Explain:** Recall: a contradiction is false in **every** row. A conjunction is true only when both sides are true.

**Step 1.** Rows 1–3: $\neg X \land \neg Y$ is F, so the conjunction is F.
**Step 2.** Row 4: $X \lor Y$ is F, so the conjunction is F.

The two sides are never true together, so the statement is always false: a contradiction.
---
# Question 15.2.4

? Select the correct options in the truth table below and use this to determine whether $(X \Rightarrow Y) \land \neg Y$ is a contradiction.

**Choose:**
| $\,X\,$ | $\,Y\,$ | $\, X \Rightarrow Y \,$ | $\, \neg Y \,$ | $\, (X \Rightarrow Y) \land \neg Y \,$ |
| --- | --- | --- | --- | --- |
| $\textrm T$ | $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm T$ | $\textrm F$ | $\textrm F$ | $\textrm T$ | [[$\textrm T$ / $\textrm F$ {correct}]] |
| $\textrm F$ | $\textrm T$ | $\textrm T$ | $\textrm F$ | [[$\textrm F$ {correct} / $\textrm T$]] |
| $\textrm F$ | $\textrm F$ | $\textrm T$ | $\textrm T$ | [[$\textrm T$ {correct} / $\textrm F$]] |

According to the table, $(X \Rightarrow Y) \land \neg Y$ [[isn't {correct} / is]] always false. Therefore, it [[is / isn't {correct}]] a contradiction.

**Explain:** Recall: a contradiction must be false in every row. One T row rules it out.

**Step 1.** Row 1: T $\land$ F = F.
**Step 2.** Row 2: F $\land$ T = F.
**Step 3.** Row 3: T $\land$ F = F.
**Step 4.** Row 4: T $\land$ T = **T.**

Row 4 is true, so the statement isn't always false and isn't a contradiction.
---
# Back · Section 15 · Worked example 3

Tautologies and contradictions: worked example 3

Applying Properties of Tautologies and Contradictions
---
# Question 15.3.1

? If $P$ is a statement, $\textbf t$ is a tautology, and $\textbf c$ is a contradiction, complete the following table of logical equivalences.

**Choose:**
| Statement | Is Logically Equivalent To |
| --- | --- |
| $\textbf t \land \textbf  t$ | [[$P$ / $\textbf c$ / $\textbf t$ {correct} / $\neg P$]] |
| $\textbf c \land \textbf  c$ | [[$\textbf c$ {correct} / $P$ / $\textbf t$ / $\neg P$]] |
| $\textbf c \lor P$ | [[$\neg P$ / $\textbf t$ / $P$ {correct} / $\textbf c$]] |
| $\textbf t \land P$ | [[$\textbf t$ / $\neg P$ / $P$ {correct} / $\textbf c$]] |

**Explain:** **Step 1.** Recall the properties: $\textbf t \land \textbf t = \textbf t$, $\textbf c \land \textbf c = \textbf c$, $A \lor \textbf c = A$, $A \land \textbf t = A$.
**Step 2.** $\textbf t \land \textbf t \equiv \textbf t$.
**Step 3.** $\textbf c \land \textbf c \equiv \textbf c$.
**Step 4.** $\textbf c \lor P \equiv P \lor \textbf c \equiv P$ (a disjunction with a contradiction gives the initial expression).
**Step 5.** $\textbf t \land P \equiv P \land \textbf t \equiv P$ (a conjunction with a tautology gives the initial expression).
---
# Question 15.3.2

? If $P$ is a statement, $\textbf t$ is a tautology, and $\textbf c$ is a contradiction, complete the following table of logical equivalences.

**Choose:**
| Statement | Is Logically Equivalent To |
| --- | --- |
| $\textbf t \land \textbf  t$ | [[$\neg P$ / $P$ / $\textbf c$ / $\textbf t$ {correct}]] |
| $\textbf t \land \textbf  c$ | [[$\neg P$ / $\textbf c$ {correct} / $P$ / $\textbf t$]] |
| $\lnot  P  \land \textbf  t$ | [[$\textbf t$ / $\neg P$ {correct} / $P$ / $\textbf c$]] |
| $P \lor \textbf c$ | [[$\textbf t$ / $\neg P$ / $P$ {correct} / $\textbf c$]] |

**Explain:** **Step 1.** Recall the properties: $\textbf t \land \textbf t = \textbf t$, $\textbf t \land \textbf c = \textbf c$, $A \land \textbf t = A$, and $A \lor \textbf c = A$.
**Step 2.** $\textbf t \land \textbf t = \textbf t$.
**Step 3.** $\textbf t \land \textbf c = \textbf c$.
**Step 4.** Take $A = \neg P$ in $A \land \textbf t = A$. This gives $\neg P \land \textbf t = \neg P$.
**Step 5.** $P \lor \textbf c = P$, because the disjunction of an expression and a contradiction gives the initial expression.
---
# Question 15.3.3

? If $P$ is a statement, $\textbf t$ is a tautology, and $\textbf c$ is a contradiction, complete the following table of logical equivalences.

**Choose:**
| Statement | Is Logically Equivalent To |
| --- | --- |
| $\textbf c \lor \textbf  c$ | [[$\textbf t$ / $P$ / $\textbf c$ {correct} / $\neg P$]] |
| $\textbf t \lor \textbf  c$ | [[$\textbf c$ / $\textbf t$ {correct} / $\neg P$ / $P$]] |
| $P \land \textbf t$ | [[$\neg P$ / $\textbf c$ / $P$ {correct} / $\textbf t$]] |
| $\lnot P \lor \textbf c$ | [[$P$ / $\neg P$ {correct} / $\textbf t$ / $\textbf c$]] |

**Explain:** Recall: $\textbf t$ is always true and $\textbf c$ is always false. So "$\land\, \textbf t$" and "$\lor\, \textbf c$" change nothing, "$\land\, \textbf c$" makes everything false, and "$\lor\, \textbf t$" makes everything true.

**Step 1.** $\textbf c \lor \textbf c$: false or false is always false, so $\textbf c.$
**Step 2.** $\textbf t \lor \textbf c$: one side is always true, so $\textbf t.$
**Step 3.** $P \land \textbf t$: the $\textbf t$ side is always true, so the result has $P$'s value: $P.$
**Step 4.** $\neg P \lor \textbf c$: the $\textbf c$ side is always false, so the result has $\neg P$'s value: $\neg P.$
---
# Question 15.3.4

? If $P$ is a statement, $\textbf t$ is a tautology, and $\textbf c$ is a contradiction, complete the following table of logical equivalences.

**Choose:**
| Statement | Is Logically Equivalent To |
| --- | --- |
| $\textbf t \lor \textbf  t$ | [[$\neg P$ / $\textbf t$ {correct} / $\textbf c$ / $P$]] |
| $\textbf c \land P$ | [[$P$ / $\textbf c$ {correct} / $\textbf t$ / $\neg P$]] |
| $P \lor \textbf t$ | [[$\textbf c$ / $P$ / $\neg P$ / $\textbf t$ {correct}]] |
| $\lnot P \land \textbf t$ | [[$\textbf t$ / $\textbf c$ / $\neg P$ {correct} / $P$]] |

**Explain:** Recall: $\textbf t$ is always true and $\textbf c$ always false.

**Step 1.** $\textbf t \lor \textbf t$ is always true: $\textbf t.$
**Step 2.** $\textbf c \land P$: one side is always false, so the "and" is always false: $\textbf c.$
**Step 3.** $P \lor \textbf t$: one side is always true, so the "or" is always true: $\textbf t.$
**Step 4.** $\neg P \land \textbf t$: the $\textbf t$ side never blocks, so it has $\neg P$'s value: $\neg P.$
---
# Back · Section 15 · Worked example 4

Tautologies and contradictions: worked example 4

Simplifying Expressions Involving Tautologies and Contradictions
---
# Question 15.4.1

? Simplify the expression $P \lor (P \Rightarrow Q).$

1. $Q$
2. $P \land Q$
3. $P \lor Q$
4. $\textbf{t}$ {correct}
5. $\lnot P \lor Q$

**Explain:** **Step 1.** Use $X \Rightarrow Y \equiv \neg X \lor Y$:
$$P \lor (P \Rightarrow Q) \equiv P \lor (\neg P \lor Q)$$
**Step 2.** Use the associative law:
$$P \lor (\neg P \lor Q) \equiv (P \lor \neg P) \lor Q$$
**Step 3.** The disjunction of an expression and its negation is a tautology, so $P \lor \neg P \equiv \textbf t$:
$$(P \lor \neg P) \lor Q \equiv \textbf t \lor Q$$
**Step 4.** The disjunction of an expression and a tautology is a tautology, so $\textbf t \lor Q \equiv \textbf t$.

Therefore $P \lor (P \Rightarrow Q) \equiv \textbf t$, which is option 4.
---
# Question 15.4.2

? Simplify the expression $(Q \Rightarrow P) \land \neg P.$

1. $\neg Q \land P$
2. $\neg (Q\lor P)$ {correct}
3. $\neg Q$
4. $\textbf c$
5. $Q \land P$

**Explain:** **Step 1.** Rewrite the implication using $X \Rightarrow Y \equiv \neg X \lor Y$:
$$(Q \Rightarrow P) \land \neg P \equiv (\neg Q \lor P) \land \neg P$$
**Step 2.** Distribute $\land$ over $\lor$:
$$(\neg Q \lor P) \land \neg P \equiv (\neg Q \land \neg P) \lor (P \land \neg P)$$
**Step 3.** $P \land \neg P = \textbf c$, so
$$(\neg Q \land \neg P) \lor \textbf c$$
**Step 4.** Since $A \lor \textbf c = A$:
$$(\neg Q \land \neg P) \lor \textbf c \equiv \neg Q \land \neg P$$
**Step 5.** Apply De Morgan's law:
$$\neg Q \land \neg P \equiv \neg(Q \lor P)$$
**Step 6.** Check with $Q=\textrm F, P=\textrm F$: the original is $(\textrm T)\land \textrm T=\textrm T$, and $\neg(\textrm F\lor \textrm F)=\textrm T$. With $Q=\textrm T, P=\textrm F$: the original is $\textrm F \land \textrm T=\textrm F$, and $\neg(\textrm T \lor \textrm F)=\textrm F$. Both match.

The answer is option 2 $\neg (Q\lor P)$."]
---
# Question 15.4.3

? Simplify the expression $(Q \Rightarrow P) \lor Q.$

1. $P$
2. $P \land Q$
3. $\textbf{t}$ {correct}
4. $\textbf{c}$
5. $\lnot Q \lor P$

**Explain:** Recall: $X \Rightarrow Y \equiv \neg X \lor Y,$ $\neg Q \lor Q \equiv \textbf t,$ and $\textbf t \lor P \equiv \textbf t.$

**Step 1.** Rewrite the implication: $(\neg Q \lor P) \lor Q.$
**Step 2.** Reorder (associative and commutative laws): $(\neg Q \lor Q) \lor P.$
**Step 3.** $\neg Q \lor Q \equiv \textbf t,$ since one of them is always true.
**Step 4.** $\textbf t \lor P \equiv \textbf t.$
---
# Question 15.4.4

? Simplify the expression $(P \Rightarrow Q) \land P.$

1. $Q$
2. $P \land Q$ {correct}
3. $\textbf c$
4. $\neg P \lor Q$
5. $\textbf t$

**Explain:** Recall: $X \Rightarrow Y \equiv \neg X \lor Y,$ the distributive law, $\neg P \land P \equiv \textbf c,$ and $\textbf c \lor X \equiv X.$

**Step 1.** Rewrite: $(\neg P \lor Q) \land P.$
**Step 2.** Distribute $\land P$: $(\neg P \land P) \lor (Q \land P).$
**Step 3.** $\neg P \land P \equiv \textbf c,$ since they can never both be true.
**Step 4.** $\textbf c \lor (Q \land P) \equiv Q \land P \equiv P \land Q.$

Option option 1 is a common slip: the $P$ doesn't disappear.

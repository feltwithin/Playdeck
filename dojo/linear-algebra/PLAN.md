# Dojo plan: Linear Algebra (VGU Algebra 61CSE101, linear algebra part)

Source: Dr. Huong Tran's exercise sheets, final exams and practice test for VGU Algebra (CSE), folder
`Algebra CSE-VGU/Exercises and Practice Tests`. Only the linear algebra material is used. Logic, number theory,
relations, groups and RSA are left out.

## Source sheets and how items cite them

| Code | File | Items |
|---|---|---|
| **V** | `exercise_vectors_1.pdf` (Exercise Sheet: Vectors) + answer key | 1–15 |
| **LS** | `Exercise_Linear Systems.pdf` + answer key | 1–6 |
| **M** | `Exercise_Matrices.pdf` + answer key | 1–30 |
| **VS** | `Exercise_Vector Spaces.pdf` + answer key | 1–13 |
| **LM** | `Exercise-Linear Maps.pdf` + answer key | 1–8 |
| **LA** | `Exercise_LinearAlgebra.pdf` (combined sheet, §1.1–2.5) | 1–75 |
| **E20** | `algebra-exam-201211.pdf` (Final exam WS20/21) + answer | Q1 (3 LA statements), Q2a–b, Q3, Q4, Q5 |
| **E22** | `algebra-exam-221228.pdf` (Final exam WS22/23) | Q1 (3 LA statements), Q2a, Q3, Q4, Q5 |
| **PT** | `algebra-practicetest-200105.pdf` (Practice test WS19/20) + answer key | Q1a–d, Q2, Q3, Q4, Q5 (1 LA statement) |
| **MT23** | `../Algebra-Midterm-Exam-20231023.pdf` (Midterm WS23/24, 17 versions) | optional, see open questions |

- Every teacher item opens with its citation: `? **From Algebra Exercise Sheet "Matrices" #16(b).**`,
  `? **From Algebra Final Exam WS20/21 Q4(b).**`. One sub-part = one item.
- **LA duplicates the separate sheets.** Where an LA item is the same as another sheet's item, the item is written
  once and cites both: `#10 (also Linear Algebra sheet #14)`. Duplicates: LA 1–6 = LS 1–6, LA 13 = M 9, LA 14 = M 10,
  LA 18 = M 14, LA 20 = M 15, LA 28 = M 16, LA 29 = M 17, LA 39–41 = VS 1–3, LA 44 = VS 4, LA 51 = VS 6,
  LA 52 ⊃ VS 7, LA 53 = VS 8, LA 54 = VS 9, LA 55 = VS 10, LA 57 = VS 12, LA 58 = VS 5, LA 64 = LM 6,
  LA 63 ≈ LM 2, LA 65 ≈ LM 4. LA 3, LA 34 and LA 61(d) use different numbers from LS 3, M 30a and VS 13(d), so
  they stay separate items.
- **Keys:** computed with `check-answers.mjs` and compared with the teacher's answer keys where one exists.
- **"Show / prove" items** can't be typed-graded. Each becomes the closest gradable ask, still cited:
  a 5-option MCQ on the key step or the correct justification (e.g. M 14(b): "which product shows
  $(AB)(B^{-1}A^{-1}) = I$?"), or a numeric instance (V 13: check the identity for given vectors).
  Drawing asks (V 7c, LA 34b–c) become the value the drawing shows.
- Teacher items sit in the KP pool **first**, then one item per MA sample ask. **Smaller pools for this course:
  at least 10 active items per KP, ≥ 2 at d ≤ 2, ≥ 2 at d ≥ 4** (`dojo/linear-algebra/dojo.json`, read by
  `dojo.mjs check`), so lessons get written faster. Add variants only to reach the floor.
- The teacher items are transcribed (clean LaTeX, keys, gradable form) in
  `.sources/teacher/part<n>-*.md`, one `## <topic-key>` section per topic; read `.sources/teacher/README.md` first.
  The table columns below are only a summary; the teacher files are authoritative.

## Course setup

- **Courses on prod (created 2026-10-19, draft, private):** base `linear-algebra` ("Linear Algebra") and its fork
  `tran-algebra-26` ("Dr. Tran's Algebra"), like `statistics` → `thach-statistics-26`. All topics and the cited
  teacher items go into the base course; the fork inherits them.
- **Sources are ready:** all 77 MA briefs (80 topics minus the 3 marked ours) are in `.sources/` and mapped in `.sources/manifest.json`
  (topic key → MA id). `ma.py brief` needs no re-fetch. Links files (`<topic-key>.links.json`) are written per topic.
- **Workflow per batch** (the `playdeck-dojo` skill, steps 2–7): KP plan → `lesson.md` + `practice/<kp>.md` →
  `check-answers.mjs` → `dojo.mjs check dojo/linear-algebra/<topic> --course linear-algebra` → upload the part as one
  `--group la-part<n>`. Commit order follows `order` below.

- MA sources: **Linear Algebra (55)** for systems, determinants, inverses, vector spaces and linear maps.
  The basics it assumes (2D/3D vectors, dot and cross product, matrix arithmetic, 2×2/3×3 determinants,
  intro linear transformations) come from **Precalculus (43)** and **Mathematical Foundations III (114)**.
  `.sources/manifest.json`: `maCourse: 55`, with `course` on entries from 43/114.
- One topic = one MA lesson. Ids prefixed with the topic key. `order` 10, 20, … in the order below;
  every prerequisite points to an earlier topic.
- **No MA lesson** (written from the sheets): recognising linear equations, systems with a parameter,
  inverse-matrix properties and proofs, the solution structure of Ax = b (x = x_p + x_n).

## Skill tree (topics in commit order)

KP prerequisites are worked out per batch (step 2 of the skill) and confirmed before writing.

### Part 1. Vectors

| # | Topic key | MA lesson | Teacher items |
|---|---|---|---|
| 10 | `vector-arithmetic` | 43: 175 Addition and Scalar Multiplication of Cartesian Vectors in 3D | V 1, V 5 (coordinates) |
| 20 | `vector-magnitude` | 43: 1277 Magnitude of Cartesian Vectors in 3D | V 2, V 4, V 5 (lengths), V 12 |
| 30 | `unit-vectors` | 43: 1104 Unit Vectors | V 3 |
| 40 | `vector-direction-2d` | 43: 241 Direction of Cartesian Vectors in 2D | V 6 |
| 50 | `vector-components-2d` | 43: 242 Components of Cartesian Vectors in 2D | V 7 (forces) |
| 60 | `dot-product` | 43: 177 Dot Product Using Components | V 8, V 9, V 13 (instances), V 14, PT 1a |
| 70 | `angle-between-vectors` | 43: 1278 The Angle Between Two Vectors | V 15 (angle) |
| 80 | `cross-product` | 43: 245 Cross Product Using Determinants | — (needed for areas) |
| 90 | `areas-cross-product` | 43: 1299 Finding Areas Using the Cross Product | V 10, V 11, V 15 (area) |

### Part 2. Linear systems and Gaussian elimination

| # | Topic key | MA lesson | Teacher items |
|---|---|---|---|
| 100 | `augmented-matrices` | 55: 148 Systems as Augmented Matrices (+ ours: which equations are linear) | LS 1, LS 2 (matrices), E20 Q3a, PT 2a |
| 110 | `row-echelon-form` | 55: 2083 Row Echelon Form | LS 3 (which are REF), LA 3 |
| 120 | `back-substitution` | 55: 1047 Back Substitution | LS 2 (solve), LS 3 (solve) |
| 130 | `elementary-row-operations` | 55: 149 Elementary Row Operations | PT 3a |
| 140 | `gaussian-elimination-2x2` | 55: 151 Solving 2×2 Systems Using Gaussian Elimination | MT23 |
| 145 | `singular-systems-2x2` | 55: 1373 Solving 2×2 Singular Systems | E22 Q1 |
| 150 | `gaussian-elimination-3x3` | 55: 1048 Solving 3×3 Systems | LS 5a, 5b, M 29 |
| 160 | `singular-systems-3x3` | 55: 1374 Solving 3×3 Singular Systems | LS 5 (the inconsistent / infinite ones) |
| 170 | `pivot-columns` | 55: 1904 Identifying the Pivot Columns | LS 2 (pivots, free variables), PT 3b |
| 180 | `reduced-row-echelon-form` | 55: 1049 Reduced Row Echelon Form | LS 4 |
| 190 | `gaussian-elimination-nxm` | 55: 1733 Gaussian Elimination for N×M Systems | LS 5c–f, M 22 |
| 200 | `systems-with-a-parameter` | ours | LS 6, M 23, M 24, PT 2b |

### Part 3. Matrix algebra

| # | Topic key | MA lesson | Teacher items |
|---|---|---|---|
| 210 | `matrix-addition` | 43: 29 Adding and Subtracting Matrices | M 2, LA 8a |
| 215 | `matrix-scalar-multiplication` | 43: 146 Scalar Multiplication of Matrices | M 1, LA 8b |
| 220 | `matrix-transpose` | 43: 232 The Transpose of a Matrix | M 5, M 10, LA 14, LA 27, MT23 |
| 230 | `special-matrices` | 43: 862 Zero, Square, Diagonal and Identity Matrices | LA 8c (trace), LA 8g |
| 240 | `matrix-times-vector` | 43: 1195 Multiplying a Matrix by a Column Vector | M 6 |
| 250 | `conformability` | 43: 1198 Conformability for Matrix Multiplication | LA 7 |
| 260 | `matrix-multiplication` | 43: 1196 Multiplying Matrices | M 3, M 4, M 7, M 12, LA 8d–f, LA 8h, LA 9, PT 1b, E22 Q2a |
| 270 | `matrix-powers` | 43: 1725 Powers of Matrices | LA 17 |
| 280 | `matrix-multiplication-properties` | 43: 1724 Properties of Matrix Multiplication | M 8, M 13, LA 10, LA 11, LA 12, LA 15 |
| 290 | `systems-as-matrix-equations` | 43: 155 Representing 3×3 Systems Using a Matrix Product | LA 16 |
| 300 | `markov-chains` | 55: 1911 Markov Chains | M 9 |

### Part 4. Determinants

| # | Topic key | MA lesson | Teacher items |
|---|---|---|---|
| 310 | `determinant-2x2` | 43: 152 The Determinant of a 2×2 Matrix | E22 Q1 (invertible?) |
| 320 | `determinant-area` | 43: 1169 Geometric Interpretation of the 2×2 Determinant | M 21, M 30a, LA 34, E20 Q2b |
| 330 | `determinant-3x3` | 43: 153 The Determinant of a 3×3 Matrix | M 18a, M 18b, M 30c |
| 340 | `laplace-expansion` | 55: 1770 Finding Determinants Using Laplace Expansions | M 18c, M 18d, LA 30, E22 Q4 |
| 350 | `determinant-properties` | 55: 1771 Basic Properties of Determinants | M 16, LA 28, PT 1d, MT23 |
| 360 | `determinant-products-inverses` | 55: 1774 Further Properties of Determinants | M 16b–c, M 16e |
| 370 | `determinant-row-operations` | 55: 1772 Row and Column Operations on Determinants | M 17, LA 29 |
| 380 | `determinant-zero` | 55: 2201 Conditions When a Determinant Equals Zero | M 19, LA 23, MT23 (λ) |
| 390 | `determinant-by-elimination` | 55: 1773 Finding Determinants Using Row and Column Operations | M 18e, M 18f, M 18g |
| 400 | `area-volume-scaling` | 114: 989 Area Scale Factors of Linear Transformations | M 30b, LA 35, MT23 |
| 410 | `cramers-rule-2x2` | 55: 1775 Cramer's Rule for 2×2 Systems | LA 33a |
| 420 | `cramers-rule-3x3` | 55: 1776 Cramer's Rule for 3×3 Systems | M 28, LA 33b–d, PT 2c |

### Part 5. Inverse matrices

| # | Topic key | MA lesson | Teacher items |
|---|---|---|---|
| 430 | `inverse-intro` | 43: 863 Introduction to the Inverse of a Matrix | M 14, M 15, LA 18, LA 20, E20 Q1 (transpose) |
| 440 | `inverse-2x2` | 43: 864 Inverses of 2×2 Matrices | MT23 |
| 450 | `inverse-3x3-row-operations` | 55: 1732 Inverse of a 3×3 Matrix Using Row Operations | M 20, LA 19, E20 Q4a–b, LA 74, MT23 |
| 460 | `inverse-nxn-row-operations` | 55: 1734 Inverse of an N×N Matrix Using Row Operations | M 25a, M 27, LA 22c, MT23 |
| 470 | `easy-inverses` | 55: 42 Matrices With Easy-to-Find Inverses | M 27b, LA 22a–b |
| 480 | `inverse-cofactor-method` | 43: 154 Inverse of a 3×3 Matrix Using the Cofactor Method | LA 31, LA 32 |
| 490 | `solving-with-inverses` | 43: 1023 Solving Systems Using Inverse Matrices | M 20, M 25b–c, M 26, E20 Q4c, MT23 |
| 500 | `inverse-properties` | ours | LA 21, LA 24, LA 25, LA 26 |

### Part 6. Vector spaces

| # | Topic key | MA lesson | Teacher items |
|---|---|---|---|
| 510 | `linear-combinations` | 55: 1851 Linear Combinations in N-Dimensional Space | — |
| 520 | `span` | 55: 1852 Linear Span | VS 2, LA 59 |
| 530 | `linear-independence` | 55: 1861 Linear Dependence and Independence | VS 5, VS 7, VS 9a, VS 12, LA 50, PT 1c, MT23 |
| 540 | `subspaces` | 55: 1853 Subspaces of N-Dimensional Space | VS 1, VS 8a, LA 37, E20 Q3b |
| 550 | `column-space` | 55: 1850 The Column Space of a Matrix | VS 4, LA 46, LA 70 |
| 560 | `null-space` | 55: 1854 The Null Space of a Matrix | VS 3, VS 11a, LA 43, LA 70 |
| 570 | `basis-of-span` | 55: 1855 Finding a Basis of a Span | VS 6, VS 8b–c, VS 9b, LA 52 |
| 580 | `basis-of-column-space` | 55: 2623 Basis of the Column Space | LA 73c |
| 590 | `basis-of-null-space` | 55: 1856 Basis of the Null Space | VS 10, VS 11b, VS 13, E20 Q3c, E22 Q3, PT 3c, LA 73b |
| 600 | `dimension-of-span` | 55: 1866 The Dimension of a Span | LA 71 |
| 610 | `rank` | 55: 1867 The Rank of a Matrix | LA 45, LA 60 |
| 620 | `nullity` | 55: 1868 Dimension of the Null Space | LA 68, LA 69, PT 3b |
| 630 | `rank-nullity` | 55: 3836 The Rank-Nullity Theorem | LA 49 |
| 640 | `invertible-matrix-theorem` | 55: 1869 IMT in Terms of Dimension, Rank and Nullity | E20 Q1 (det 0), MT23 |
| 650 | `four-fundamental-subspaces` | 55: 2200 The Four Fundamental Subspaces | LA 72, LA 73a, LA 73d |
| 660 | `solution-structure` | ours (x = x_p + x_n) | LA 47, LA 48, LA 73e, PT 5 (statement) |
| 670 | `abstract-vector-spaces` | 55: 3835 Defining Abstract Vector Spaces | LA 36 |
| 680 | `abstract-subspaces` | 55: 1907 Subspaces of Abstract Vector Spaces | LA 38, LA 42 |
| 690 | `abstract-independence` | 55: 1908 Linear Independence in Abstract Vector Spaces | LA 56a |
| 695 | `abstract-bases` | 55: 1909 Bases in Abstract Vector Spaces | LA 56b, E20 Q1 (spanning set) |

### Part 7. Linear maps

| # | Topic key | MA lesson | Teacher items |
|---|---|---|---|
| 700 | `linear-transformations` | 114: 865 Introduction to Linear Transformations | LM 1, LA 62 (which are linear), PT 4, E22 Q1 (translation), LM 6b, MT23 |
| 710 | `standard-matrix` | 55: 2211 The Standard Matrix (standard basis) | LM 2, LM 3a–c, LA 62 (matrices), LA 63, LA 75, E22 Q5 |
| 720 | `rotations` | 114: 932 Rotations as Linear Transformations | LM 3d, E20 Q5a–b, MT23 |
| 730 | `composing-transformations` | 114: 933 Combining Linear Transformations | LM 6, E20 Q5c, MT23 |
| 740 | `kernel` | 55: 1960 The Kernel of a Linear Transformation | LM 4 (kernels), LM 7, MT23 |
| 750 | `image-and-rank` | 55: 1963 The Image and Rank of a Linear Transformation | LM 4 (ranges) |
| 760 | `rank-nullity-maps` | 55: 3852 Rank-Nullity for Linear Transformations | LM 5, LM 8 |
| 770 | `maps-between-spaces` | 55: 907 Linear Maps Between Two Different Vector Spaces | LM 1g, LA 66, LA 67 |

80 topics. At 10–12 items per KP that is roughly 900–1,000 items, so the work goes in batches by part,
each checked, uploaded as one group and accepted before the next. Part 1 (Vectors) goes first.

## Progress

| Part | Topics | Status |
|---|---|---|
| 1 Vectors | 10–90 | sources ready, not written |
| 2 Linear systems | 100–200 | sources ready, not written |
| 3 Matrix algebra | 210–300 | sources ready, not written |
| 4 Determinants | 310–420 | sources ready, not written |
| 5 Inverses | 430–500 | sources ready, not written |
| 6 Vector spaces | 510–695 | sources ready, not written |
| 7 Linear maps | 700–770 | sources ready, not written |

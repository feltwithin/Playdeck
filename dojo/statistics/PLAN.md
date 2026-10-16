# Dojo plan: Statistics (lectures 1–6)

Source: Prof Thach's 61CSE214 slides, lectures 1–6 (Montgomery & Runger, engineering statistics),
with a running case study (Vantage Sensors, VS-100).

| Lecture | Covers |
|---|---|
| 1 | The engineering method, variability, populations and samples, retrospective / observational / designed studies, factorial designs, overcontrol, mechanistic vs. empirical models |
| 2 | Mean, variance (3 forms), s, range, n − 1, median, mode, quartiles, IQR, weighted and grouped mean/variance, sample proportion, CV, stem-and-leaf, histograms, shape, five-number summary, fences, box plots, time-sequence plots, scatter + sample r, normal probability plots |
| 3 | Sample spaces, events, Venn and tree diagrams, multiplication rule, permutations, combinations, axioms, addition rule (2 and 3 events), conditional probability, multiplication and total probability rules, independence, series/parallel reliability, Bayes |
| 4 | PMF, CDF, mean and variance, discrete uniform, Bernoulli and binomial, geometric (memoryless) and negative binomial, hypergeometric, Poisson process |
| 5 | PDF, continuous CDF, median, continuous mean and variance, continuous uniform, normal (Φ, standardizing, empirical rule, percentiles), normal approximation with continuity correction, exponential (memoryless), Erlang and gamma, Weibull, lognormal, beta, choosing a model |
| 6 | Joint pmf and pdf, marginals, conditional distributions, independence (rectangular-support trap), covariance, correlation (ρ = 0 ≠ independent), multinomial, bivariate normal (qualitative), mean and variance of linear combinations, E(X̄) and V(X̄), reproductive property of the normal |
| Calculus | The integration and differentiation that lectures 5–6 assume, from MA Calculus I (105), Calculus II (106) and, for double integrals only, Multivariable Calculus (54) |

## Course setup

- Content goes into the base course **`statistics`** (published v0, empty). `thach-statistics-26` is its
  fork for Prof Thach's class, the same as `calculus` → `van-calculus-26`.
- MA sources: most lessons are in **Probability & Statistics (73)**. The early material isn't in 73, so
  some briefs come from **Ontario Data Management (188)**, **Prealgebra (99)**, **Mathematical
  Foundations II (111)**, **III (136)** and **Discrete Mathematics (137)**. The calculus toolkit uses **Calculus I (105)**,
  **Calculus II (106)** and **Multivariable Calculus (54)**. AP Statistics (168) has the
  closest topic names, but its briefs come back empty (example titles only), so we don't use it. `.sources/manifest.json` keeps `maCourse: 73` and adds a `course`
  to each entry from another course. Fetch with `ma.py brief <id> --course <course> --out dojo/statistics/.sources/`.
- The lessons and items repeat MA's asks in engineering settings, like the slides' examples (defects,
  wafers, sensors, bit errors). One topic = one `dojo/statistics/<topic-key>/`, as with calculus.
- Ids are prefixed with the topic key. Topics are listed below in commit order (`order` 10, 20, …),
  and every prerequisite points to an earlier topic.
- **No MA lesson** (we write these ourselves, from the slides): mechanistic vs. empirical models,
  fractional factorials, overcontrol, sample proportion, coefficient of variation, stem-and-leaf, time-sequence plots, normal probability plots,
  series/parallel reliability, geometric memorylessness, the hypergeometric mean/variance and finite
  population correction. With no MA source, `fidelity` doesn't apply, so these follow the slides' examples instead.

## Skill tree

Prerequisites are direct only. `→` = in an earlier topic.

### Lecture 1

**10 `collecting-data`**: Collecting Engineering Data
| KP | MA | Prerequisites |
|---|---|---|
| `populations-and-samples` | 188: 13045 | — |
| `study-types` (retrospective / observational / designed) | 188: 13035 | populations-and-samples |
| `factorial-designs` (runs in 2^k and 2^(k−p), interaction) | 188: 13139 (partly ours) | study-types |
| `mechanistic-vs-empirical-models` | ours | — |

### Lecture 2

**20 `mean-and-variance`**: Sample Mean, Variance and Standard Deviation
| KP | MA | Prerequisites |
|---|---|---|
| `sample-mean` | 111: 1634 | — |
| `sample-variance` (definition + shortcut form, s, range, n − 1) | 111: 1632 · 188: 13196 | sample-mean |

**30 `median-and-quartiles`**: Median, Mode, Percentiles and Quartiles
| KP | MA | Prerequisites |
|---|---|---|
| `median-and-mode` | 99: 3749, 3579 | — |
| `quartiles-and-iqr` (percentiles, Q1, Q3, IQR) | 188: 13211, 13216, 13190 | median-and-mode |

**40 `grouped-data-summaries`**: Weighted, Grouped and Categorical Summaries
| KP | MA | Prerequisites |
|---|---|---|
| `weighted-mean` (frequency data) | 111: 126 | → sample-mean |
| `grouped-mean-and-variance` (class midpoints) | 111: 126 · 188: 13203 | weighted-mean, → sample-variance |
| `sample-proportion` | ours | — |
| `coefficient-of-variation` | ours | → sample-variance |

**50 `stem-leaf-and-histograms`**: Stem-and-Leaf Diagrams and Histograms
| KP | MA | Prerequisites |
|---|---|---|
| `stem-and-leaf` (read off median, quartiles) | ours | → quartiles-and-iqr |
| `frequency-histograms` (classes, relative / cumulative frequency) | 188: 12895, 12900 | — |
| `distribution-shape` (skew, mean vs. median) | 188: 13247 · 99: 2502 | frequency-histograms, → median-and-mode |

**60 `box-plots`**: Five-Number Summary, Box Plots and Outliers
| KP | MA | Prerequisites |
|---|---|---|
| `five-number-summary` (box plot) | 99: 2482 | → quartiles-and-iqr |
| `outlier-fences` (1.5 IQR, 3 IQR) | 99: 2517 | five-number-summary |

**70 `time-and-scatter-plots`**: Time-Sequence Plots, Scatter Diagrams and Correlation
| KP | MA | Prerequisites |
|---|---|---|
| `time-sequence-plots` (trend, shift, cycles) | ours | — |
| `sample-correlation` (scatter diagram, r from sums of squares) | 111: 2585, 1056 · 188: 13317 | → sample-variance |

**80 `normal-probability-plots`**: Normal Probability Plots
| KP | MA | Prerequisites |
|---|---|---|
| `normal-probability-plots` ((j − 0.5)/n, z-quantile, read off the line) | ours (73: 3214 for z-quantiles) | → quartiles-and-iqr |

The z-quantiles come before the normal distribution is taught, so the items give them in a small table.

### Lecture 3

**90 `sample-spaces-and-events`**: Sample Spaces and Events
| KP | MA | Prerequisites |
|---|---|---|
| `sample-spaces` (discrete/continuous, tree diagrams) | 111: 1121 · 188: 12418 | — |
| `event-operations` (∪, ∩, ′, mutually exclusive, Venn) | 111: 2826, 2827 · ours (complement, mutually exclusive, Venn shading) | sample-spaces |

MA 111: 793 (Venn diagrams in probability) and 136: 1154 (mutually exclusive events) are not used here:
their asks all use probabilities, which come in topics 110 and 120. 793 moves to `probability-axioms`
and 1154 to `addition-rules`.

**100 `counting`**: Counting Techniques
| KP | MA | Prerequisites |
|---|---|---|
| `multiplication-rule` | 111: 161 | — |
| `permutations` (n!, P(n,r)) | 111: 775, 703 | multiplication-rule |
| `permutations-of-similar-objects` | 73: 1341 | permutations |
| `combinations` | 111: 705 | permutations |

**110 `probability-axioms`**: Probability and Its Axioms
| KP | MA | Prerequisites |
|---|---|---|
| `equally-likely-outcomes` (incl. probability by counting) | 111: 709, 132 | → sample-spaces, → combinations |
| `axioms-and-complements` (sum of outcome probabilities, P(A′)) | 111: 1120 | equally-likely-outcomes, → event-operations |

**120 `addition-rules`**: Addition Rules
| KP | MA | Prerequisites |
|---|---|---|
| `addition-rule-two-events` | 136: 740 · 111: 709 (overlapping "or") | → axioms-and-complements |
| `mutually-exclusive-events` | 136: 1154 | addition-rule-two-events |
| `venn-probabilities` (regions, complements) | 111: 794 · 136: 4315 | addition-rule-two-events |
| `addition-rule-three-events` | 137: 1344 (ex1, ex3 only; ex2 is stars and bars, not taught) · ours (three-event rule) | addition-rule-two-events, → counting/permutations |

**130 `conditional-probability`**: Conditional Probability
| KP | MA | Prerequisites |
|---|---|---|
| `conditional-probability` (Venn, counts, formula, two-way tables) | 136: 324 · ours (formula, two-way tables) | → venn-probabilities |
| `shrunken-sample-space` (dice tables, listing outcomes) | 188: 12566 | conditional-probability, → sample-spaces |

**140 `multiplication-and-total-probability`**: Multiplication and Total Probability Rules
| KP | MA | Prerequisites |
|---|---|---|
| `multiplication-rule-probability` | 136: 715 | → conditional-probability |
| `total-probability-two-events` | 73: 773 | multiplication-rule-probability |
| `total-probability-partition` | 73: 971 | total-probability-two-events |

**150 `independence`**: Independence
| KP | MA | Prerequisites |
|---|---|---|
| `test-independence` | 136: 183 · 188: 12545 | → multiplication-rule-probability |
| `series-parallel-reliability` | ours | test-independence, → axioms-and-complements |

**160 `bayes-theorem`**: Bayes' Theorem
| KP | MA | Prerequisites |
|---|---|---|
| `bayes-two-events` (incl. rare-event tests) | 73: 3272 | → total-probability-two-events |
| `bayes-partition` | 73: 3286 | bayes-two-events, → total-probability-partition |

### Lecture 4

**170 `discrete-random-variables`**: PMFs and CDFs
| KP | MA | Prerequisites |
|---|---|---|
| `pmf` | 136: 1290 | → axioms-and-complements |
| `cdf` (from a PMF, and back) | 136: 2024 | pmf |

**180 `mean-and-variance-of-rv`**: Mean and Variance of a Discrete Random Variable
| KP | MA | Prerequisites |
|---|---|---|
| `expected-value` | 73: 730 | → pmf |
| `variance-of-rv` | 73: 1388 | expected-value |
| `linear-functions-of-rv` (E and V of aX + b) | 73: 2836, 3028 | variance-of-rv |

**190 `discrete-uniform`**: The Discrete Uniform Distribution
| KP | MA | Prerequisites |
|---|---|---|
| `discrete-uniform` | 73: 3010, 3269 | → pmf |
| `discrete-uniform-mean-variance` | 73: 3402 | discrete-uniform, → linear-functions-of-rv |

**200 `binomial`**: The Binomial Distribution
| KP | MA | Prerequisites |
|---|---|---|
| `binomial-pmf` (Bernoulli trials, modeling) | 73: 3071, 3281, 1395 | → combinations, → test-independence, → pmf |
| `binomial-cumulative` (at most / at least / between) | 73: 3270 | binomial-pmf, → cdf |
| `binomial-mean-variance` | 73: 3280, 2149 | binomial-pmf, → variance-of-rv |

**210 `geometric-and-negative-binomial`**: Geometric and Negative Binomial Distributions
| KP | MA | Prerequisites |
|---|---|---|
| `geometric-pmf` | 73: 3284, 2839 | → binomial-pmf |
| `geometric-memoryless` | ours | geometric-pmf, → conditional-probability |
| `geometric-mean-variance` | 73: 2992 | geometric-pmf, → variance-of-rv |
| `negative-binomial-pmf` | 73: 3072, 3285 | geometric-pmf |
| `negative-binomial-mean-variance` | 73: 3273 | negative-binomial-pmf, geometric-mean-variance |

**220 `hypergeometric`**: The Hypergeometric Distribution
| KP | MA | Prerequisites |
|---|---|---|
| `hypergeometric-pmf` (sampling without replacement) | 137: 3073, 5412, 3279 | → combinations, → pmf |
| `hypergeometric-mean-variance` (finite population correction) | ours | hypergeometric-pmf, → binomial-mean-variance |

**230 `poisson`**: The Poisson Distribution
| KP | MA | Prerequisites |
|---|---|---|
| `poisson-pmf` (rate scaled to the interval) | 73: 3282, 2838 | → pmf |
| `poisson-cumulative` | 73: 3274 | poisson-pmf, → cdf |
| `poisson-mean-variance` | 73: 2991 | poisson-pmf, → variance-of-rv |

### Calculus toolkit (planned 2026-10-15)

Lectures 5–6 assume integration. These topics let the Dojo drill an operation when a student
fails a step that needs it. Each topic is one MA lesson with one KP of the same key. They don't depend on any statistics topic,
so they sit in the free orders 221–238. That places them between Lecture 4 and Lecture 5 in the course order.
Items stay bare (no engineering story), the same as MA's. Trig, hyperbolic and radical examples in the source lessons are
left out: the course never integrates those.

| Topic · KP | MA | Prerequisites |
|---|---|---|
| 221 `antiderivatives` (power rule, xⁿ → xⁿ⁺¹/(n + 1), 1/x → ln\|x\|) | 105: 308 | — |
| 222 `integral-constant-multiple` | 105: 43 | antiderivatives |
| 223 `integral-sum-rule` (polynomials) | 105: 3769 | integral-constant-multiple |
| 224 `integrating-exponentials` (eˣ, aˣ) | 105: 312 | integral-sum-rule |
| 225 `fundamental-theorem` (definite integrals of polynomials) | 105: 283 | integral-sum-rule |
| 226 `definite-integral-rules` (sum and constant multiple) | 105: 1685 | fundamental-theorem |
| 227 `definite-integral-limits` (zero width, reversed limits, adjacent intervals) | 105: 632 | fundamental-theorem |
| 228 `piecewise-definite-integrals` | 105: 626 | definite-integral-limits |
| 229 `ftc-exponentials` (exponential part only) | 105: 3575 | fundamental-theorem, integrating-exponentials |
| 231 `exponential-linear-substitution` (∫ e^(−λx) dx) | 106: 1112 | integrating-exponentials |
| 232 `improper-integrals` (∫ to ∞ as a limit, divergence) | 106: 758 | fundamental-theorem |
| 233 `improper-exponential-integrals` (∫₀^∞ λe^(−λx) dx) | 106: 4004 | improper-integrals, exponential-linear-substitution, ftc-exponentials |
| 234 `power-rule-derivatives` (incl. sum and constant multiple) | 105: 35 | — |
| 235 `exponential-derivatives` | 105: 1114 | power-rule-derivatives |
| 236 `second-fundamental-theorem` (d/dx ∫ₐˣ f = f(x)) | 105: 613 | fundamental-theorem, power-rule-derivatives |
| 237 `integration-by-parts` (∫ x e^(−λx) dx) | 106: 317 | exponential-linear-substitution, power-rule-derivatives |
| 238 `integration-by-parts-twice` (∫ x² e^(−λx) dx) | 106: 416 | integration-by-parts |

**Rewiring Lecture 5** (an extra direct prerequisite on each KP; 240–244 are live, so they need republishing):
| Lecture 5 KP | Gains |
|---|---|
| 240 `pdf` | → integral-sum-rule, → fundamental-theorem |
| 241 `pdf-probabilities` | → piecewise-definite-integrals |
| 242 `pdf-infinite-domains` | → improper-exponential-integrals |
| 243 `continuous-cdf` | → second-fundamental-theorem, → exponential-derivatives |
| 250 `continuous-expected-value` | → integration-by-parts |
| 251 `continuous-moments` | → integration-by-parts-twice |
| 290 `exponential-mean-variance` | → integration-by-parts-twice (written with it from the start) |

Left out on purpose: 105: 333 (accumulation functions; 613 covers F(x) = ∫ f), 105: 278 (folded into the
power rule lesson), 106: 1141 (tabular method; parts twice is enough), 106: 1382 (no pdf in the slides
spans the whole real line except the normal, which uses Φ), u-substitution beyond linear exponents (only the lognormal needs it, and its lesson leaves the derivation out).

### Lecture 5

History slides and formal proofs are left out of the lessons (as MA does). A short "where the formula
comes from" note stays where it helps (uniform, exponential). Integration is assumed, as in the slides.

**240–244**: PDFs and CDFs, one topic per MA lesson (split 2026-10-13: each lesson ~15 min; a wrong
answer opens its `section=`)
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 240 `continuous-random-variables` · `pdf` (continuous vs discrete, valid density, find k) | 73: 1347 | → pmf |
| 241 `pdf-probabilities` · `pdf-probabilities` (P(a<X<b), limits outside the support, piecewise) | 73: 4043 | pdf |
| 242 `pdf-infinite-domains` · `pdf-infinite-domains` (validity, k, tails by improper integral) | 73: 4100 | pdf-probabilities |
| 243 `continuous-cdf` · `continuous-cdf` (F from f, F(b) − F(a), piecewise, f = F′) | 73: 2163 | pdf-infinite-domains, → cdf |
| 244 `continuous-percentiles` · `continuous-percentiles` (median and percentiles from F(m) = p) | 73: 3024 | continuous-cdf |

**250–252**: Mean, moments and variance, one topic per MA lesson (uploaded as drafts 2026-10-15, group `lecture5-mean-variance`)
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 250 `continuous-expected-value` · `continuous-expected-value` (E[X], piecewise, E[aX + b]) | 73: 4012 | → pdf-infinite-domains, → expected-value, → linear-expectation |
| 251 `continuous-moments` · `continuous-moments` (E[X^n], E[aX² + bX + c]) | 73: 2987 | continuous-expected-value |
| 252 `continuous-variance` · `continuous-variance` (V = E[X²] − μ², V(aX + b), σ) | 73: 2988 | continuous-moments, → variance-of-rv, → linear-functions-of-rv |

**260–262**: The continuous uniform distribution, one topic per MA lesson (260, 261, 262 uploaded as drafts 2026-10-15)
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 260 `continuous-uniform` · `continuous-uniform` (pdf 1/(b − a), probabilities by length) | 73: 791 | → continuous-cdf |
| 261 `continuous-uniform-modeling` · `continuous-uniform-modeling` (probability, E and V in context) | 73: 2990 | continuous-uniform, → continuous-variance |
| 262 `continuous-uniform-mean-variance` · `continuous-uniform-mean-variance` ((a+b)/2, (b−a)²/12, σ) | 73: 3277 | continuous-uniform, → continuous-variance |

**270–277**: The normal distribution, one topic per MA lesson (270 uploaded as a draft 2026-10-15)
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 270 `standard-normal` · `standard-normal` (Φ from the table: lower, upper, between) | 73: 265 | → continuous-cdf |
| 271 `standard-normal-symmetry` (Φ(−z) = 1 − Φ(z)) | 73: 4420 | standard-normal |
| 272 `z-score` (z = (x − μ)/σ, solve for x, μ or σ) | 73: 711 | → mean-and-variance |
| 273 `normal-distribution` · `standardizing` (any N(μ, σ²) probability) | 73: 1843 | standard-normal, z-score |
| 274 `normal-percentiles` (inverse: x = μ + zσ, percentage-points table) | 73: 3214 | standard-normal-symmetry |
| 275 `normal-mean-variance` (read μ and σ² from a model, symmetry) | 73: 1470 | standardizing |
| 276 `empirical-rule` (68–95–99.7) | 73: 3594 | standardizing |
| 277 `normal-modeling` (is it normal, find a probability or an unknown parameter) | 73: 788 | standardizing, normal-percentiles |

**280 `normal-approximation`**: Normal Approximation to the Binomial and Poisson
| KP | MA | Prerequisites |
|---|---|---|
| `continuity-correction` (the four boundary cases) | 73: 2994 | → cdf |
| `normal-approx-binomial` (np > 5 and n(1 − p) > 5, then Φ) | 73: 1633 | continuity-correction, → standardizing, → binomial-mean-variance |
| `normal-approx-poisson` (λ > 5) | 73: 2993 | continuity-correction, → standardizing, → poisson-mean-variance |

**290 `exponential`**: The Exponential Distribution
| KP | MA | Prerequisites |
|---|---|---|
| `exponential-probabilities` (cdf, survival, between, λ from the mean) | 73: 3074, 3353 | → continuous-cdf, → poisson-pmf |
| `exponential-mean-variance` | 73: 3275 | exponential-probabilities, → continuous-variance |
| `exponential-memoryless` | ours | exponential-probabilities, → conditional-probability |

**300 `erlang-and-gamma`**: Erlang and Gamma Distributions
| KP | MA | Prerequisites |
|---|---|---|
| `gamma-function` (Γ(n) = (n − 1)!, recurrence, Γ(½) = √π) | 73: 3289 | → permutations |
| `erlang-probabilities` (P(T > x) = P(fewer than r events in [0, x])) | ours (from the derivation slide) | → exponential-probabilities, → poisson-cumulative |
| `gamma-mean-variance` (μ = r/λ, σ² = r/λ²) | 73: 3075 | gamma-function, → exponential-mean-variance |

**310 `weibull-lognormal-beta`**: Weibull, Lognormal and Beta Distributions
| KP | MA | Prerequisites |
|---|---|---|
| `weibull` (survival and cdf probabilities, mean via Γ, β = 1 is exponential) | ours | → gamma-function, → exponential-probabilities |
| `lognormal` (Φ((ln x − θ)/ω), mean and variance) | ours | → standardizing |
| `beta` (mean, variance, the Γ constant) | ours | → gamma-function |

**320 `choosing-a-distribution`**: Choosing a Continuous Model
| KP | MA | Prerequisites |
|---|---|---|
| `choosing-a-distribution` (slide Ex 19, Vantage Sensors warranty problem) | ours | → continuous-uniform, → standardizing, → gamma-mean-variance, → weibull, → lognormal, → beta |

Lecture 5 conventions (defaults until changed):
- **Φ values**: a Φ table figure in the `standard-normal` lesson. Items accept table or calculator answers
  (`**Tolerance:**` 0.001 on probabilities).
- **Γ values**: items quote any non-integer Γ value they need (e.g. Γ(1.67) ≈ 0.9033).
- **Erlang probabilities**: kept as their own KP, even though the slides only use the Poisson-count method in a derivation.

### Lecture 6 (planned 2026-10-15)

One topic per MA lesson, in MA's order. MA covers independence before conditionals, and the slides cover them the other way round.
We follow MA because 3003 builds on 3048. History slides, the variance-of-a-sum proof and the
MGF/change-of-variables preview stay out of the lessons. The slides' worked tables (signal bars and response time, help-desk tickets,
shifts, battery lines, wafers, Vantage Sensors T × C) become the lessons' engineering settings.

**321–324**: Double integrals (MA Multivariable Calculus 54). Calculus I and II have no double integrals, but the continuous joint lessons need them.
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 321 `rectangular-double-integrals` (repeated integrals, either order) | 54: 1992 | → definite-integral-rules, → ftc-exponentials |
| 322 `type-i-ii-regions` (describe a region by its bounds) | 54: 1979 | rectangular-double-integrals |
| 323 `type-i-double-integrals` | 54: 2151 | type-i-ii-regions |
| 324 `type-ii-double-integrals` | 54: 2152 | type-i-ii-regions |

**330–337**: Joint, marginal and conditional distributions
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 330 `joint-discrete` (joint pmf table, P over a region) | 73: 3001 | → pmf |
| 331 `joint-continuous` (valid joint pdf, find k, P over a rectangle or a triangle) | 73: 3052 | joint-discrete, → pdf-infinite-domains, → type-i-double-integrals, → type-ii-double-integrals |
| 332 `marginal-discrete` (row and column sums, E(X) from the margin) | 73: 3002 | joint-discrete, → total-probability-cases |
| 333 `marginal-continuous` (f_X = ∫ f dy, non-rectangular supports, marginal cdf) | 73: 3636 | joint-continuous, marginal-discrete, → continuous-cdf |
| 334 `independence-discrete` (f = f_X f_Y check, the rectangular-support trap, Vantage Sensors) | 73: 3048 | marginal-discrete, → test-independence |
| 335 `conditional-discrete` (f_{Y\|x}, P(Y ∈ A \| X = x)) | 73: 3003 | independence-discrete, → conditional-probability |
| 336 `independence-continuous` (factoring f, joint from marginals) | 73: 3863 | independence-discrete, marginal-continuous |
| 337 `conditional-continuous` (f_{Y\|x} = f/f_X, conditional probability) | 73: 3022 | conditional-discrete, independence-continuous |

**340–343**: Expectation, covariance and correlation
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 340 `joint-expectation` (E(X) from a joint table or pdf) | 73: 3856 | marginal-continuous, → expected-value, → continuous-expected-value |
| 341 `lotus-two-variables` (E[h(X, Y)], E(XY)) | 73: 3061 | joint-expectation |
| 342 `covariance` (definition, E(XY) − μ_Xμ_Y, sign) | 73: 3049 | lotus-two-variables, → variance-of-rv, → continuous-variance |
| 343 `rv-correlation` (ρ = σ_XY/(σ_Xσ_Y), −1 ≤ ρ ≤ 1, ρ = 0 doesn't mean independent) | 73: 3050 · ours (circle example, slide Ex 8) | covariance, → sample-correlation |

**350–351**: The multinomial distribution
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 350 `trinomial` (point, interval, in context) | 73: 2989 | → permutations-of-similar-objects, → binomial-modeling, independence-discrete |
| 351 `multinomial` (k categories, each X_i ~ Bin(n, p_i)) | 73: 5394 | trinomial |

**360–363**: Linear functions of random variables
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 360 `expectation-of-sums` (E of a linear combination, no independence needed; E(XY) = E(X)E(Y) if independent) | 73: 3292 | lotus-two-variables, → linear-expectation |
| 361 `variance-of-independent-sums` (Σcᵢ²V(Xᵢ), stacked tolerances, inspection cost) | 73: 3062 | expectation-of-sums, independence-discrete, → linear-functions-of-rv |
| 362 `variance-of-sums` (the 2cᵢcⱼCov cross term) | 73: 3940 | variance-of-independent-sums, covariance |
| 363 `variance-of-sample-mean` (E(X̄) = μ, V(X̄) = σ²/n, standard error, sample size) | 73: 3013 | variance-of-independent-sums |

**370–372**: Normal linear combinations and the bivariate normal
| Topic · KP | MA | Prerequisites |
|---|---|---|
| 370 `combining-two-normals` (aX ± bY is normal, then Φ) | 73: 3009 | variance-of-independent-sums, → standardizing |
| 371 `combining-normals` (reproductive property, slide Ex 15) | 73: 3638 | combining-two-normals |
| 372 `bivariate-normal` (5 parameters, elliptical contours, ρ = 0 ⇔ independent here) | ours (slides only; 73: 918 needs the covariance matrix) | rv-correlation, combining-normals |

Lecture 6 conventions (defaults until changed):
- **Joint tables** are LaTeX `array`s in the stem. Items that fill in a margin use `\blank{}` in the array, as planned for PMF tables.
- **Regions** for continuous joint pdfs are static figures: a shaded rectangle or triangle with its bounds labelled. Bubble plots and the T × C heatmap are figures too.
- **Correlation** answers take a `**Tolerance:**` of 0.001. The MA lessons ask for exact fractions where they can, and we keep those.
- **Conceptual slides** (Ex 8 ρ = 0 vs independence, Ex 12 margin of error shrinks with n) become MCQs, not free text.
- **n, not p**, for the sample size in 363. The slides use p, which clashes with probabilities.

## Widgets

Built and ready (see `/studio/dojo/preview`): fill-in template, box plot, tap-the-grid plot,
**Venn shading** and **probability tree** (blanks in branch and node labels).

- Use Venn shading in 90 (event operations), 120 (addition rules) and 130/150 where an event is
  described in words. Use the tree in 90 (sample-space trees), 140 (multiplication and total
  probability) and 160 (Bayes).
- PMF/CDF tables and 2 × 2 contingency tables: try `\blank{}` inside a LaTeX `array` in a template
  first. If it doesn't render, write a table widget.
- **CDF step function** (built for topic 170): the plot widget with a bare `steps` piece, where each
  tapped point is the left end of a flat step (`format.md`, "Build a CDF"). PMF bar charts are static figures.
- Lecture 5: no new widget. Density curves, shaded areas and the Φ table are static figures. A "shade under
  the curve" widget (tap regions between marked x-values) was considered for symmetry and continuity
  correction, but typed answers and MCQs test both well enough.

## MA prerequisites left out on purpose

- Sets (111: 45), sigma notation (111: 673), experimental probability (111: 130), factorials (111: 774):
  below this course's level. The lessons explain them as they come up.
- Transformations and moments of discrete RVs (73: 3631, 3642): MA needs these for its variance proofs.
  The slides use E[X²] − μ² directly.
- Variance of sums of independent RVs (73: 3062): MA uses it to derive the negative binomial variance.
  We give the result, as the slides do.
- Combinations with repetition (73: 1343), Poisson approximation to the binomial (73: 2840): not in the slides.
- Lecture 5: mode of a continuous RV (73: 3025), change of variables (73: 3056), moment-generating functions
  (73: 3601, 3648): not asked in the slides. The lognormal's change of variables and MGF proof stay out of the lesson.
- Lecture 5: integration techniques (calculus): now drilled by the Calculus toolkit (221–238) and topics 321–324.
- Lecture 6: joint CDFs (73: 3004, 3640), conditional expectation (73: 3053), the covariance matrix (73: 3939),
  linear combinations of binomial and Poisson RVs (73: 3295, 3296), MGFs and change of variables: not asked in the slides.
  I.I.D normals (73: 3859) and sampling distributions (73: 3864) wait for Lecture 7.

## Order of work

One topic per session, in the order above: plan → fetch briefs → write → `check` → upload the draft →
commit in Studio before the next topic that depends on it.

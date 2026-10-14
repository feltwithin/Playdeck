---
topic: mechanistic-vs-empirical-models
title: Mechanistic and Empirical Models
order: 13
kps:
  - key: model-kinds
    title: Mechanistic and empirical models
    from: [mechanistic-vs-empirical-models]
---

# Lesson: full
:: id=mechanistic-vs-empirical-models-lesson minutes=8 title="Mechanistic and empirical models"

## Mechanistic and empirical models
:: role=tutorial kp=model-kinds

After collecting data, engineers describe a system with a **model**. There are two kinds.

A **mechanistic model** is built from the physics or chemistry of the system. Ohm's law, current = voltage ÷ resistance, is mechanistic:

$$I = \frac{E}{R}.$$

Real measurements never sit exactly on the law: the resistance drifts with temperature, the meter has noise. So the statistical version adds an **error term** $\epsilon$ that collects everything the law leaves out:

$$I = \frac{E}{R} + \epsilon.$$

An **empirical model** is used when no law is known well enough. Its form is chosen to fit the data, often a straight-line equation in the factors:

$$Y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \epsilon.$$

The **coefficients** $\beta_0, \beta_1, \beta_2$ are estimated from data (later in the course, by regression). Once they are estimated, the fitted model $\hat{y} = b_0 + b_1 x_1 + b_2 x_2$ predicts the response for new values of the factors.

The test is **where the form of the model comes from**: a known law (mechanistic) or the data (empirical). Both kinds carry an $\epsilon$, because both describe noisy measurements.

---

## Example: mechanistic or empirical?
:: role=example kp=model-kinds id=mechanistic-vs-empirical-models-sec1

Classify each model.

A. The distance a part slides down a ramp is modelled as $d = \tfrac12 g t^2 \sin\theta + \epsilon$, from Newton's laws.

B. The yield of a reactor is modelled as $Y = \beta_0 + \beta_1(\text{temperature}) + \beta_2(\text{pressure}) + \epsilon$, with the $\beta$s fitted to last month's runs.

**The test.** Ask where the *form* of each equation comes from.

**Model A.** The formula $\tfrac12 g t^2 \sin\theta$ comes straight from Newton's laws of motion. It is a **mechanistic** model. The $\epsilon$ doesn't change that; it only admits that measured distances scatter around the law (friction, timing error).

**Model B.** No law says yield is a straight-line function of temperature and pressure. That form was chosen because it is simple and fits the data, and its coefficients are estimated from past runs. It is an **empirical** model.

So A is mechanistic and B is empirical.

---

:: role=check kp=model-kinds id=mechanistic-vs-empirical-models-lesson-check-1
? The wear on a brake pad is modelled as $W = \beta_0 + \beta_1(\text{stops per day}) + \beta_2(\text{vehicle mass}) + \epsilon$, with the coefficients fitted to fleet records. What kind of model is this?

1. Mechanistic, because it has an error term.
2. Empirical, because its form is chosen to fit data and its coefficients are estimated from records.
3. Mechanistic, because it has two factors.
4. Empirical, because it has no error term.
5. Mechanistic, because the coefficients come from data.

**Correct:** 2

**Solution:**
**Step:** Recall that a mechanistic model has a form derived from a known physical law, while an empirical model has a form chosen to fit observed data. No physical law gives this straight-line form: it was chosen to fit the fleet data, and the $\beta$s are estimated from those records, so it is empirical. Having an error term doesn't decide the type, since both kinds have one.

---

:: role=check kp=model-kinds id=mechanistic-vs-empirical-models-lesson-check-1b
? The pressure in a sealed tank is modelled as $P = \dfrac{nRT}{V} + \epsilon$, from the ideal gas law. What kind of model is this?

1. Empirical, because it has an error term $\epsilon$.
2. Empirical, because pressure is measured.
3. Mechanistic, because its form comes from the ideal gas law.
4. Mechanistic, because it has no coefficients to estimate.
5. Empirical, because temperature is a factor.

**Correct:** 3

**Solution:**
**Step:** Recall that a mechanistic model has a form derived from a known physical law, while an empirical model has a form chosen to fit observed data. The form $\dfrac{nRT}{V}$ comes from a physical law, the ideal gas law, so the model is mechanistic. The $\epsilon$ only covers measurement noise and the ways a real gas differs from an ideal one.

---

## Example: predicting with a model
:: role=example kp=model-kinds id=mechanistic-vs-empirical-models-sec2

From test data, an engineer fits an empirical model for the **pull strength** (N) of a wire bond:

$$\hat{y} = 3.1 + 2.5x_1 + 0.02x_2,$$

where $x_1$ is the **wire length** (mm) and $x_2$ is the **die height** (µm). Predict the pull strength for a wire of length 6 mm on a die of height 150 µm.

**Read the model.** The fitted model gives a predicted strength $\hat{y}$ for any wire length $x_1$ and die height $x_2$. The hat on $\hat{y}$ marks a prediction, not a measurement.

**Substitute.** Put $x_1 = 6$ and $x_2 = 150$ into the model:

$$\hat{y} = 3.1 + 2.5(6) + 0.02(150).$$

**Work it out.** $2.5 \times 6 = 15$ and $0.02 \times 150 = 3$, so

$$\hat{y} = 3.1 + 15 + 3 = 21.1 \text{ N}.$$

**Interpret.** The model predicts a pull strength of about 21.1 N. A real bond made this way will scatter around that value, by the $\epsilon$ the fitted model leaves out.

---

:: role=check kp=model-kinds id=mechanistic-vs-empirical-models-lesson-check-2
? An empirical model for the **drying time** (min) of a paint is $\hat{y} = 12 + 0.8x_1 - 0.3x_2$, where $x_1$ is the film thickness (µm) and $x_2$ is the air temperature (°C). Predict the drying time for a 40 µm film at 20 °C.

**Answer:** 38

**Solution:**
**Step:** Recall that a fitted model $\hat{y} = f(x_1, x_2)$ predicts the response by substituting the factor values. Substitute $x_1 = 40$ and $x_2 = 20$: $\hat{y} = 12 + 0.8(40) - 0.3(20) = 12 + 32 - 6 = 38$ minutes.

---

:: role=check kp=model-kinds id=mechanistic-vs-empirical-models-lesson-check-2b
? By Ohm's law, a resistor of $R = 50\ \Omega$ under a voltage of $E = 12$ V should carry a current of $I = \dfrac{E}{R}$ amperes. In the model $I = \dfrac{E}{R} + \epsilon$, find the error $\epsilon$ for a measured current of $0.236$ A.

**Answer:** -0.004
**Tolerance:** 0.0000001

**Solution:**
**Step:** Recall that a mechanistic model with random error is the law's prediction plus an error term, here $I = \dfrac{E}{R} + \epsilon$. The law predicts $I = \dfrac{12}{50} = 0.24$ A. The error is what the law leaves out, measured minus predicted: $\epsilon = 0.236 - 0.24 = -0.004$ A.

---
# Lesson: recap
:: id=mechanistic-vs-empirical-models-recap minutes=4 title="Mechanistic and empirical models: recap"

## Mechanistic and empirical models
:: role=tutorial kp=model-kinds

A **mechanistic** model takes its form from a law ($I = E/R + \epsilon$). An **empirical** model takes its form from the data ($Y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \epsilon$, coefficients estimated). Both have an error term $\epsilon$. To predict, substitute the factor values into the fitted model.

---

## Example: mechanistic and empirical models
:: role=example kp=model-kinds

$\hat{y} = 5 + 1.2x_1 + 0.5x_2$ at $x_1 = 10$, $x_2 = 4$ predicts $5 + 12 + 2 = 19$. The form was fitted to data, so the model is empirical.

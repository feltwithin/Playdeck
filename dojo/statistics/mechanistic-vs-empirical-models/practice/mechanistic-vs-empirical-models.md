:: id=mechanistic-vs-empirical-models-01 kp=model-kinds d=1 section=mechanistic-vs-empirical-models-sec1
? The extension of a spring is modelled as $x = \dfrac{F}{k} + \epsilon$, from Hooke's law. What kind of model is this?

1. Empirical, because it has an error term $\epsilon$.
2. Mechanistic, because its form comes from Hooke's law.
3. Empirical, because the extension is measured.
4. Mechanistic, because it has only one factor.
5. Empirical, because the spring constant $k$ is a number.

**Correct:** 2

**Solution:**
**Step:** To classify a model, ask where the form of its equation comes from: a physical law (mechanistic) or the data (empirical).
**Step:** The form $x = \dfrac{F}{k}$ is Hooke's law, a known physical law for springs. So the model is mechanistic.
**Step:** The $\epsilon$ doesn't change this. Both kinds of model carry an error term, because measured extensions scatter around the law (a slightly nonlinear spring, reading errors).

---

:: id=mechanistic-vs-empirical-models-02 kp=model-kinds d=1 section=mechanistic-vs-empirical-models-sec1
? The monthly energy use of a building is modelled as $Y = \beta_0 + \beta_1(\text{floor area}) + \beta_2(\text{occupants}) + \epsilon$, with the $\beta$s estimated from data on 80 buildings. What kind of model is this?

1. Mechanistic, because it has two factors.
2. Mechanistic, because it has an error term.
3. Empirical, because its form is chosen to fit data and its coefficients are estimated from data.
4. Empirical, because energy use cannot be measured.
5. Mechanistic, because it predicts energy use.

**Correct:** 3

**Solution:**
**Step:** Recall the definitions. A **mechanistic** model has a form derived from a known physical law; an **empirical** model has a form chosen to fit observed data.
**Step:** Ask where the model's form comes from. No physical law says energy use is a straight-line function of floor area and occupants.
**Step:** The straight-line form was chosen because it is simple and fits the data, and its coefficients were estimated from the 80 buildings. That makes it an empirical model.
**Step:** The number of factors and the error term don't decide the type; both kinds can have several factors and an $\epsilon$.

---

:: id=mechanistic-vs-empirical-models-03 kp=model-kinds d=2 section=mechanistic-vs-empirical-models-sec1
? The time for a pendulum to swing back and forth is modelled as $T = 2\pi\sqrt{\dfrac{L}{g}} + \epsilon$, from the physics of a simple pendulum. What kind of model is this?

1. Mechanistic, because its form comes from the physics of a pendulum.
2. Empirical, because it has an error term.
3. Empirical, because $T$ is measured with a stopwatch.
4. Mechanistic, because it has no error term.
5. Empirical, because it contains a square root.

**Correct:** 1

**Solution:**
**Step:** The test for the type of model is the source of its form, not how it looks.
**Step:** The formula $2\pi\sqrt{L/g}$ is derived from the physics of a simple pendulum, so the model is mechanistic.
**Step:** The error term covers what the ideal law leaves out (air drag, a wide swing, timing error). Options 2 and 3 confuse "has noise" or "is measured" with "empirical"; every real model is checked against noisy measurements.

---

:: id=mechanistic-vs-empirical-models-04 kp=model-kinds d=2 section=mechanistic-vs-empirical-models-sec1
? A plant models the **tensile strength** of a paper as $Y = \beta_0 + \beta_1(\text{hardwood \%}) + \epsilon$, after plotting strength against hardwood content for 50 batches and seeing a roughly straight trend. What kind of model is this?

1. Mechanistic, because it has one factor.
2. Empirical, because the straight-line form was suggested by the data.
3. Mechanistic, because strength depends on fibres.
4. Empirical, because it has no error term.
5. Mechanistic, because the coefficients are estimated.

**Correct:** 2

**Solution:**
**Step:** Recall the definitions. A **mechanistic** model has a form derived from a known physical law; an **empirical** model has a form chosen to fit observed data.
**Step:** Ask where the straight-line form came from. Here it came from looking at a plot of 50 batches and seeing a roughly straight trend.
**Step:** A form suggested by the data, with coefficients estimated from it, is an empirical model.
**Step:** Option 3 is tempting: there is real physics behind paper strength, but this model doesn't come from that physics. It is fitted to the data, so it is empirical.

---

:: id=mechanistic-vs-empirical-models-05 kp=model-kinds d=3 section=mechanistic-vs-empirical-models-sec1
? Which statements are true?

I. A mechanistic model is built from known physical or chemical laws.

II. An empirical model never has an error term.

III. The coefficients of an empirical model are estimated from data.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the definitions. A **mechanistic** model has a form derived from a known physical law; an **empirical** model has a form chosen to fit observed data.
**Step:** Check each statement against the definitions of the two kinds of model.
**Step:** Statement I: this is the definition of a mechanistic model, a model whose form comes from known laws (such as Ohm's law). I is true.
**Step:** Statement II: an empirical model *does* have an error term, $Y = \beta_0 + \beta_1 x + \epsilon$, because data never sit exactly on a fitted line. II is false.
**Step:** Statement III: an empirical model's form is chosen to fit data, and its coefficients are then estimated from that data. III is true. The answer is "I and III only".

---

:: id=mechanistic-vs-empirical-models-06 kp=model-kinds d=4 section=mechanistic-vs-empirical-models-sec1
? Which statements are true?

I. Adding an error term $\epsilon$ to a physical law turns it into an empirical model.

II. An empirical model is the natural choice when no law describing the system is known well enough.

III. Both mechanistic and empirical models can be written with an error term, because measurements vary around any model.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Remember the one test: the type of a model depends on where its form comes from, a known law or the data.
**Step:** Statement I: adding $\epsilon$ to Ohm's law gives $I = E/R + \epsilon$, whose form still comes from Ohm's law. It stays mechanistic, so I is false.
**Step:** Statement II: when the physics isn't known well enough to write a law, engineers choose a simple form (often a straight line in the factors) and fit it to data. II is true.
**Step:** Statement III: measurements always scatter, so both kinds can carry an error term. III is true. The answer is "II and III only".

---

:: id=mechanistic-vs-empirical-models-07 kp=model-kinds d=1 section=mechanistic-vs-empirical-models-sec2
? An empirical model for the **cutting force** (N) of a lathe is $\hat{y} = 50 + 4x_1 + 2x_2$, where $x_1$ is the depth of cut (mm) and $x_2$ is the feed (mm/rev × 100). Predict the cutting force for $x_1 = 5$ and $x_2 = 10$.

**Answer:** 90

**Solution:**
**Step:** Recall how a fitted model predicts. For a fitted model $\hat{y} = f(x_1, x_2)$, the predicted response for given factor values is found by substituting them, and the gap between an observed and a predicted value is the residual $e = y - \hat{y}$.
**Step:** The fitted model gives a predicted force $\hat{y}$ for any values of the two factors. To predict, substitute the factor values into the model.
**Step:** Put $x_1 = 5$ and $x_2 = 10$ in:
$$\hat{y} = 50 + 4(5) + 2(10).$$
**Step:** Work out each term: $4 \times 5 = 20$ and $2 \times 10 = 20$, so $\hat{y} = 50 + 20 + 20 = 90$ N.

---

:: id=mechanistic-vs-empirical-models-08 kp=model-kinds d=2 section=mechanistic-vs-empirical-models-sec2
? An empirical model for the **pull strength** (N) of a wire bond is $\hat{y} = 2.4 + 2.8x_1 + 0.015x_2$, where $x_1$ is the wire length (mm) and $x_2$ is the die height (µm). Predict the pull strength for a 5 mm wire on a die of height 200 µm.

**Answer:** 19.4
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall how a fitted model predicts. For a fitted model $\hat{y} = f(x_1, x_2)$, the predicted response for given factor values is found by substituting them, and the gap between an observed and a predicted value is the residual $e = y - \hat{y}$.
**Step:** To predict with a fitted model, substitute the factor values: here $x_1 = 5$ mm and $x_2 = 200$ µm.
**Step:** Substituting gives
$$\hat{y} = 2.4 + 2.8(5) + 0.015(200).$$
**Step:** Work out the terms one at a time: $2.8 \times 5 = 14$ and $0.015 \times 200 = 3$.
**Step:** Add them up: $\hat{y} = 2.4 + 14 + 3 = 19.4$ N. A real bond made this way will vary around 19.4 N.

---

:: id=mechanistic-vs-empirical-models-09 kp=model-kinds d=2 section=mechanistic-vs-empirical-models-sec2
? An empirical model for the **battery life** (hours) of a handheld scanner is $\hat{y} = 14 - 0.05x_1 - 0.2x_2$, where $x_1$ is the screen brightness (%) and $x_2$ is the number of scans per minute. Predict the battery life at 60% brightness and 10 scans per minute.

**Answer:** 9

**Solution:**
**Step:** Recall how a fitted model predicts. For a fitted model $\hat{y} = f(x_1, x_2)$, the predicted response for given factor values is found by substituting them, and the gap between an observed and a predicted value is the residual $e = y - \hat{y}$.
**Step:** Substitute the factor values $x_1 = 60$ and $x_2 = 10$ into the fitted model.
**Step:** That gives
$$\hat{y} = 14 - 0.05(60) - 0.2(10).$$
**Step:** Work out the terms: $0.05 \times 60 = 3$ and $0.2 \times 10 = 2$. Both coefficients are negative, so both terms are subtracted: more brightness and more scans shorten the battery life.
**Step:** So $\hat{y} = 14 - 3 - 2 = 9$ hours.

---

:: id=mechanistic-vs-empirical-models-10 kp=model-kinds d=3 section=mechanistic-vs-empirical-models-sec2
? An empirical model for the **yield** (%) of a reaction is $\hat{y} = 20 + 0.3x_1 + 1.5x_2$, where $x_1$ is the temperature (°C) and $x_2$ is the reaction time (h). Predict the yield at 150 °C after 4 hours. Then a run at those settings gives a yield of 71%. Find the error $\epsilon$ for that run (observed minus predicted).

**Input:** Predicted yield $\hat{y}$:
**Answer:** 71
**Input:** Error $\epsilon$:
**Answer:** 0

**Solution:**
**Step:** Recall how a fitted model predicts. For a fitted model $\hat{y} = f(x_1, x_2)$, the predicted response for given factor values is found by substituting them, and the gap between an observed and a predicted value is the residual $e = y - \hat{y}$.
**Step:** First predict. Substitute $x_1 = 150$ and $x_2 = 4$ into the model:
$$\hat{y} = 20 + 0.3(150) + 1.5(4).$$
**Step:** Work out the terms: $0.3 \times 150 = 45$ and $1.5 \times 4 = 6$, so $\hat{y} = 20 + 45 + 6 = 71\%$.
**Step:** The error is the part of the observation the model doesn't explain, observed minus predicted:
$$\epsilon = 71 - 71 = 0.$$
**Step:** An error of exactly zero is a coincidence; most runs land a little above or below the prediction. That scatter is what $\epsilon$ stands for.

---

:: id=mechanistic-vs-empirical-models-11 kp=model-kinds d=1 section=mechanistic-vs-empirical-models-sec2
? By Ohm's law, the current through a resistor is $I = \dfrac{E}{R}$. Find the current, in amperes, predicted for a voltage of $E = 9$ V across a resistance of $R = 30\ \Omega$.

**Answer:** 0.3
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the definitions. A **mechanistic** model has a form derived from a known physical law, here Ohm's law $I = E/R$; an **empirical** model has a form chosen to fit observed data.
**Step:** Ohm's law is a mechanistic model: it gives the current from the voltage and the resistance.
**Step:** Substitute $E = 9$ and $R = 30$:
$$I = \frac{9}{30}.$$
**Step:** Simplify: $\dfrac{9}{30} = 0.3$, so the law predicts a current of 0.3 A.

---

:: id=mechanistic-vs-empirical-models-12 kp=model-kinds d=3 section=mechanistic-vs-empirical-models-sec2
? In the model $I = \dfrac{E}{R} + \epsilon$, a resistor of $R = 25\ \Omega$ under $E = 5$ V gives a measured current of $0.207$ A. Find the error $\epsilon$.

**Answer:** 0.007
**Tolerance:** 0.0000001

**Solution:**
**Step:** Recall that a mechanistic model with random error is written as the law's prediction plus an error term:
$$I = \frac{E}{R} + \epsilon.$$
**Step:** The model splits each measured current into two parts: what Ohm's law predicts, $\dfrac{E}{R}$, and the error $\epsilon$ that the law leaves out.
**Step:** Find the law's prediction:
$$\frac{E}{R} = \frac{5}{25} = 0.2 \text{ A}.$$
**Step:** Rearrange the model for the error: $\epsilon = I - \dfrac{E}{R}$, the measured value minus the predicted one.
**Step:** Substitute: $\epsilon = 0.207 - 0.2 = 0.007$ A. It is positive because the measured current came out a little above the law's prediction.

---

:: id=mechanistic-vs-empirical-models-13 kp=model-kinds d=4 section=mechanistic-vs-empirical-models-sec2
? A test rig checks a 40 Ω resistor at $E = 10$ V three times. The measured currents are $0.251$, $0.247$ and $0.252$ A. In the model $I = \dfrac{E}{R} + \epsilon$, find the error $\epsilon$ for each measurement.

**Input:** First:
**Answer:** 0.001
**Input:** Second:
**Answer:** -0.003
**Input:** Third:
**Answer:** 0.002

**Solution:**
**Step:** Recall that a mechanistic model with random error is written as the law's prediction plus an error term:
$$I = \frac{E}{R} + \epsilon.$$
**Step:** The mechanistic part of the model is Ohm's law, and it predicts the same current every time, because $E$ and $R$ don't change:
$$\frac{E}{R} = \frac{10}{40} = 0.25 \text{ A}.$$
**Step:** Each error is that measurement minus the prediction, $\epsilon = I - 0.25$.
**Step:** First: $0.251 - 0.25 = 0.001$. Second: $0.247 - 0.25 = -0.003$. Third: $0.252 - 0.25 = 0.002$.
**Step:** The law gives one value, but the measurements scatter around it, some above and some below. That scatter is exactly why the model needs an error term, even though its form comes from a law.

---

:: id=mechanistic-vs-empirical-models-14 kp=model-kinds d=4 section=mechanistic-vs-empirical-models-sec2
? An empirical model for the **flow rate** (L/min) of a pump is $\hat{y} = 8 + 0.02x_1 - 1.6x_2$, where $x_1$ is the motor speed (rpm) and $x_2$ is the head (m). At a head of 5 m, what motor speed gives a predicted flow of 40 L/min?

**Answer:** 2000

**Solution:**
**Step:** Recall how a fitted model predicts. For a fitted model $\hat{y} = f(x_1, x_2)$, substituting known values gives an equation we can solve for an unknown factor.
**Step:** This time the prediction is given and a factor is unknown. Substitute what we know, $\hat{y} = 40$ and $x_2 = 5$, and solve for $x_1$.
**Step:** Substituting gives
$$40 = 8 + 0.02x_1 - 1.6(5) = 8 + 0.02x_1 - 8.$$
**Step:** The constants cancel: $8 - 8 = 0$, so $40 = 0.02x_1$.
**Step:** Divide both sides by 0.02:
$$x_1 = \frac{40}{0.02} = 2000 \text{ rpm}.$$
**Step:** Check: $8 + 0.02(2000) - 1.6(5) = 8 + 40 - 8 = 40$. ✓

---

:: id=mechanistic-vs-empirical-models-15 kp=model-kinds d=5 section=mechanistic-vs-empirical-models-sec2
? An engineer has two models for the **voltage drop** (V) across a cable carrying current $x$ (A):

A. $\hat{y} = 0.12x$, from Ohm's law with the cable's rated resistance of $0.12\ \Omega$.

B. $\hat{y} = 0.05 + 0.115x$, fitted to 30 measurements on the cable.

At $x = 20$ A the measured drop is $2.41$ V. Find each model's prediction, and then the error (observed minus predicted) of the model that predicts better.

**Input:** Model A prediction:
**Answer:** 2.4
**Input:** Model B prediction:
**Answer:** 2.35
**Input:** Error of the better model:
**Answer:** 0.01

**Solution:**
**Step:** Recall the definitions. A **mechanistic** model has a form derived from a known physical law; an **empirical** model has a form chosen to fit observed data.
**Step:** Model A takes its form from Ohm's law with a known resistance, so it is mechanistic. Model B has a form chosen to fit the 30 measurements, so it is empirical. Both are used to predict the same way: substitute $x = 20$.
**Step:** Model A:
$$\hat{y} = 0.12(20) = 2.4 \text{ V}.$$
**Step:** Model B:
$$\hat{y} = 0.05 + 0.115(20) = 0.05 + 2.3 = 2.35 \text{ V}.$$
**Step:** Compare each prediction with the measured 2.41 V. Model A is off by $2.41 - 2.4 = 0.01$ V and model B by $2.41 - 2.35 = 0.06$ V, so model A predicts better here.
**Step:** The error of model A is $\epsilon = 2.41 - 2.4 = 0.01$ V. A fitted model isn't automatically better than a law: here the mechanistic model, built on the cable's real resistance, lands closer to this measurement.

---

:: id=mechanistic-vs-empirical-models-16 kp=model-kinds d=1 section=mechanistic-vs-empirical-models-sec1
? The distance fallen by a dropped object is modelled as $d = \tfrac{1}{2}gt^2 + \epsilon$, from the laws of motion. What kind of model is this?

1. Empirical, because time is measured with a clock.
2. Empirical, because it has a squared term.
3. Mechanistic, because it has a constant $g$.
4. Mechanistic, because its form comes from the laws of motion.
5. Empirical, because it has an error term.

**Correct:** 4

**Solution:**
**Step:** To classify a model, ask where its form comes from: a physical law (mechanistic) or the data (empirical).
**Step:** The form $\tfrac{1}{2}gt^2$ comes from the laws of motion under gravity, so the model is mechanistic.
**Step:** Having an error term or a squared term doesn't decide the type; both kinds of model carry $\epsilon$ and can contain powers.

---

:: id=mechanistic-vs-empirical-models-17 kp=model-kinds d=1 section=mechanistic-vs-empirical-models-sec1
? A statistician plots the yield of a process against temperature for 40 runs and fits $Y = \beta_0 + \beta_1 x + \beta_2 x^2 + \epsilon$ by choosing the curve that fits best. What kind of model is this?

1. Mechanistic, because it has a squared term.
2. Mechanistic, because it has one factor.
3. Empirical, because the curve was chosen to fit the data.
4. Empirical, because yield is measured.
5. Mechanistic, because $\epsilon$ is included.

**Correct:** 3

**Solution:**
**Step:** Recall that an empirical model has a form chosen to fit observed data, with coefficients estimated from the data.
**Step:** No law says yield is quadratic in temperature. The quadratic was picked because it follows the 40 points well, and $\beta_0, \beta_1, \beta_2$ are estimated from them.
**Step:** That makes it empirical. The error term appears in both kinds, so it doesn't help decide.

---

:: id=mechanistic-vs-empirical-models-18 kp=model-kinds d=2 section=mechanistic-vs-empirical-models-sec2
? A fitted model is $\hat{y} = 3 + 2x_1 - 0.5x_2$. What does it predict when $x_1 = 4$ and $x_2 = 6$?

1. $8$
2. $14$
3. $11$
4. $5$
5. $17$

**Correct:** 1

**Solution:**
**Step:** To predict, substitute the factor values into the fitted equation: $\hat{y} = 3 + 2(4) - 0.5(6)$.
**Step:** Evaluate each term: $2(4) = 8$ and $0.5(6) = 3$, so $\hat{y} = 3 + 8 - 3$.
**Step:** Adding gives $\hat{y} = 8$. The prediction has no error term, because $\hat{y}$ is the fitted value and $\epsilon$ is what is left over.

---

:: id=mechanistic-vs-empirical-models-19 kp=model-kinds d=3 section=mechanistic-vs-empirical-models-sec2
? A resistor obeys $I = \dfrac{E}{R} + \epsilon$ with $E = 9$ V and $R = 30\ \Omega$. A meter reads $I = 0.31$ A. What is the error $\epsilon$, measured minus predicted?

1. $0.01$
2. $-0.01$
3. $0.30$
4. $0.03$
5. $-0.31$

**Correct:** 1

**Solution:**
**Step:** The law predicts the current $\dfrac{E}{R} = \dfrac{9}{30} = 0.30$ A.
**Step:** The error is what the law leaves out, measured minus predicted: $\epsilon = 0.31 - 0.30$.
**Step:** Subtract: $0.31 - 0.30 = 0.01$, so $\epsilon = 0.01$ A.
**Step:** The sign is positive because the meter read slightly above the law's prediction, and it is small because the law explains almost all of the reading.

---

:: id=mechanistic-vs-empirical-models-20 kp=model-kinds d=4 section=mechanistic-vs-empirical-models-sec1
? Which statements are true?

I. A mechanistic model has a form derived from a physical or chemical law.

II. An empirical model has no error term, because it was fitted to the data.

III. Two engineers fitting the same data may choose different empirical forms, but they can't choose different mechanistic laws for the same system.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a mechanistic model takes its form from a law, an empirical model takes its form from the data, and both carry an error term $\epsilon$.
**Step:** Statement I is the definition of a mechanistic model, so it is true.
**Step:** Statement II is false: a fitted model never matches every point exactly, so an empirical model has an error term too.
**Step:** Statement III is true. The form of an empirical model is a choice that fits the data (line, curve, extra factors), while a mechanistic form is fixed by the law that governs the system.
**Step:** Statements I and III are true, so the answer is "I and III only".

---

:: id=mechanistic-vs-empirical-models-21 kp=model-kinds d=3 section=mechanistic-vs-empirical-models-sec1
? A cooling coffee is modelled in two ways. Model A is $T = T_{room} + (T_0 - T_{room})e^{-kt}$ derived from Newton's law of cooling. Model B is $T = \beta_0 + \beta_1 t + \beta_2 t^2$ fitted to 12 readings. Which statement is correct?

1. Both are mechanistic.
2. Both are empirical.
3. A is empirical and B is mechanistic.
4. A is mechanistic and B is empirical.
5. Neither has an error term.

**Correct:** 4

**Solution:**
**Step:** Ask for each model where its form comes from.
**Step:** Model A comes from Newton's law of cooling, so its form is dictated by a physical law and it is mechanistic.
**Step:** Model B is a quadratic chosen to fit 12 readings, with coefficients estimated from them, so it is empirical.
**Step:** So A is mechanistic and B is empirical. Either could be used to predict, and both would still carry an error term.

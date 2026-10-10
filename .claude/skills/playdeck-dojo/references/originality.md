# Sources, originality and tree design

Applies whenever the lesson came from Math Academy (a brief or pasted text). It's the user's own
account and the output is **ours**: reworded, re-exampled and organised by our own design.

## 1. What a source is for

A source tells you **what is true and what a student must be able to do**. It is not a template.
Take the concepts, the facts and the skills; leave the sentences, the examples, the figures, the
answer choices and the structure.

## 2. Originality rules

1. **Reword from the idea.** Read the brief, close it, write the explanation as you would say it
   to a student. Don't paraphrase sentence by sentence.
2. **New examples.** Every worked example, check and practice item gets new numbers *and* a new
   situation or form. A changed digit in the same expression is not new.
3. **New distractors.** MCQ options come from our `mistakes:` tags and are computed, never taken
   from the source's choices.
4. **New figures.** Redraw in PlayDeck style from what the text refers to; never reuse the source
   image or its TikZ.
5. **Our notation where a choice exists** (e.g. column vs row vectors, $\mathbf{x}$ vs $\vec{x}$),
   matching what the course already uses.
6. **Sample questions are seeds for style and difficulty only.** Practice items are written fresh
   (SKILL.md step 4). Don't keep a sample's numbers.
7. Run `scripts/originality.mjs`. A pass is necessary, not sufficient: if an item still reads like
   the sample's twin, rewrite it.

Never put a brief, or text copied from one, into the repo, `dojo/`, a draft, notes or a commit.

## 3. Designing the skill tree (ours, and better)

Do not map the source's topic list or prerequisite links onto our course. Derive the tree from how
students actually learn the skill in *our* course.

**KP granularity.** One KP = one method with one failure profile. Split when:
- two methods fail in different ways (different mistake tags), or
- a student could be fluent in one and not the other.

Merge when two KPs always share the same prerequisites, the same mistakes and are never taught
apart. Fewer, sharper KPs beat a long chain of near-identical ones.

**Edges.** Add `A → B` only if B's method literally uses A's result or skill, and say where in
the plan table. Then:
- drop transitive edges (A → B → C makes A → C redundant);
- prefer the *specific* KP over the whole topic (`matrices/mat-mult`, not "all of matrices");
- look across topics: an ours-only prerequisite the source never names is exactly what makes the
  tree better (e.g. a fraction-arithmetic KP under a probability KP).

**Fit to the course.** Read `outline` first. Reuse an existing KP before adding one. If the new
material exposes a gap in the existing tree (a skill nobody teaches), say so in the plan and
offer a small KP to fill it rather than skipping the dependency.

**Order.** `order:` follows our prerequisites and our course's pacing, not the source's unit
sequence.

**Check before showing the plan.**
- [ ] No two KPs share a name with different meaning, or a meaning with different names.
- [ ] Every KP has an example and room for ≥ 15 distinct items.
- [ ] Every prerequisite has a one-clause reason.
- [ ] No cycles, no transitive edges, no edge copied just because the source had it.

# Dojo forks

Added 2026-10-10 (M6d). A **fork** is a course built on another course (its
**parent**). Example: "Prof. Huong's Algebra" forks "Algebra". The admin owns
both, because teachers still never edit content (SPEC decision 8).

## 1. What a fork is

A fork is a `dojoCourses` row with a `fork` field. It has its own slug, title,
access (public flag, class links), settings, exams, reports queue and publishes.
Its content is computed when it is read. Nothing is copied:

```
fork content = parent's published rows (live)
             ∪ the fork's own rows
             − fork.disabled{Topic,Kp,Lesson,Item}Ids
```

- **Sync is automatic.** A parent publish shows up in the fork straight away. Forks
  can't override parent content, so there is nothing to merge and nothing can conflict.
- **One level only.** A fork can't be forked, and a parent with live (non-archived)
  forks can't be archived.
- **A fork is reachable** only while its parent is published (`effectiveCourseView`,
  catalog).

### What a fork can do

| | How |
|---|---|
| Turn parent content off | Studio → fork overview → "From ⟨parent⟩": topics, KPs, lessons (Save), single items (instant). Same dependency warning as the class overlay. No publish needed. |
| Add a topic | "New topic". A normal topic source. Its KPs may require parent KPs (`topic/kp` or a bare key). |
| Add items and lessons to a parent topic | "Add to a parent topic" creates an **extension source** (§2). |
| Set exams | The course's own exams (Studio Exams panel), which may cover parent topics. |

## 2. Extension sources

An extension is a topic source in the fork whose key is the parent topic's key,
with front matter that names only the parent topic and, optionally, mistakes:

```markdown
---
extends: combinations
mistakes:
  forgot-order: "Order doesn't matter here."
---

# Lesson: recap
:: id=huong-comb-recap minutes=4 title="Choosing, again"
…

# Practice

:: id=huong-comb-001 kp=comb-formula d=2
? …
```

Rules (parse-topic + `compileCourse(sources, inherited)`):
- Only `extends` and `mistakes` are allowed in the front matter, so no `kps`.
- Every `kp=` must be a KP of the extended parent topic.
- There is no `# Lesson: full`, because the parent topic has one. Recap and alternative
  lessons are fine, and each one needs `title="…"`.
- The topic must be one of the parent's non-retired topics, and a fork has at most one
  extension per parent topic.
- **Ids share one namespace with the parent.** A fork id, KP key or topic key that the
  parent already uses (retired included) is a compile error. The Studio starter
  prefixes ids with the fork's slug.
- A parent KP's `passB`/`entryB` come from the parent's items only. Fork items don't
  move them.

A new fork topic may not reuse a parent topic key. To add to that topic, use `extends`.

## 3. Rows and ids

- A fork's rows have `courseId = fork`. They can point at parent rows: an item's `kpId`
  can be a parent KP, an extension lesson's `topicId` is the parent topic, and a fork KP's
  `prerequisiteKpIds` can include parent KPs.
- `CourseView.contentCourseIds` is `[parent, fork]`. Every content read loops over it
  (`loadCourseModel`, `loadCourseTree`, `loadActiveItems`, lesson lookups).
- **Leak guard:** items are read with `by_kpId_and_courseId_and_status`, one content
  course at a time. Otherwise fork A's items on a parent KP would be served in the
  parent or in fork B.
- Prerequisites pointing at a KP the parent has since retired are dropped when the
  model is read.

## 4. Shared progress

`CourseView.progressCourseId` is `fork.parentCourseId ?? course._id`. Every student
state row is written under it: `dojoKpStates`, `dojoCards`, `dojoAttempts`,
`dojoExposures`, `dojoLessonProgress`, `dojoOverrides` and `dojoFlags`. So passing a
KP in Algebra passes it in every fork of Algebra, and the reverse. Fork-only KPs live
there too. That is safe because kpIds are unique.

Keyed by the course the student is **viewing**: `dojoServed` (so a fork item is never
resumed in the parent) and `dojoEnrollments` (catalog).

Because progress is shared, a pending lesson can be one the current view doesn't have.
`getCourse` shows a pending lesson only if it is in the view.

## 5. Reports and the inbox

- **Reports go to the content's owner.** A report on a parent item filed from a fork
  lands in the parent's queue, so the fix and the re-grade happen there. Teacher
  "Tell the course admin" is filed the same way.
- **Flags** sit on the progress course. The inbox matches a flag to the class's linked
  course whose `progressCourseIdOf` is the flag's course *and* which contains the KP,
  and reports that linked course to the UI. So a class linked only to the fork still
  sees and resolves its students' flags on inherited KPs.

## 6. Publishing

- **Fork publish:** it compiles against `InheritedContent` (the parent's non-retired
  topics and KPs, plus every parent id). The parent must be published. The diff,
  answer-key blocking and re-grade then work unchanged on the fork's own rows.
- **A fork needs no topics of its own.** A fork with no sources publishes as just the
  parent's content minus what it disables, and can then be made public.
- **Parent publish** loads its forks (`by_fork_parentCourseId`):
  - It is an **error** if the new parent content takes a key a fork owns.
  - It **warns** if it retires topics or KPs that fork items, lessons or
    prerequisites use, e.g. "4 items stop being served, 1 prerequisite link drops".

## 7. Known limits

- A re-grade replay of a parent KP uses the parent course's effective settings, even
  for a student who practises it through a fork.
- Ids are checked parent ↔ fork only. Two sibling forks may reuse a key; that only
  affects the 30-day no-repeat window (exposures match on key).
- Disabling is fork-wide. Class overlays on a fork apply on top (union with the
  fork's disables).

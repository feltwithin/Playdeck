/** Course settings (docs/dojo/content-format.md §5). Shared by Studio and Convex. */
export type CourseSettings = {
  targetSuccess: number
  postLessonTargetSuccess: number
  postLessonEasyCount: number
  passProbability: number
  passMinAttempts: number
  triggerC: { minAttempts: number; pBelow: number }
  recallThreshold: number
  fsrsRequestRetention: number
  lessonRepeatWindowDays: number
  reportAutoPauseCount: number
}

export const DEFAULT_COURSE_SETTINGS: CourseSettings = {
  targetSuccess: 0.7,
  postLessonTargetSuccess: 0.8,
  postLessonEasyCount: 3,
  passProbability: 0.8,
  passMinAttempts: 5,
  triggerC: { minAttempts: 3, pBelow: 0.7 },
  recallThreshold: 0.7,
  fsrsRequestRetention: 0.9,
  lessonRepeatWindowDays: 7,
  reportAutoPauseCount: 3,
}

/** Item difficulty d = 1..5 → 2PL location b = −2..2 (engine.md §1). */
export function difficultyToB(d: number): number {
  return d - 3
}

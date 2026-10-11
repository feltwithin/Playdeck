import type { Infer } from "convex/values"
import { describe, expectTypeOf, it } from "vitest"

import type { CourseSettings } from "@/features/dojo/content/settings"
import type { ItemOption } from "@/features/dojo/content/parse-topic"
import type { MathAnswerSpec } from "@/features/math-input/answer"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

import type { SubmitResult } from "./student/practice"
import type {
  courseSettingsValidator,
  itemOptionValidator,
  lessonBlockValidator,
  mathAnswerSpecValidator,
  submitResultValidator,
} from "./validators"

describe("dojo validators mirror the shared TS types", () => {
  it("MathAnswerSpec", () => {
    expectTypeOf<Infer<typeof mathAnswerSpecValidator>>().toEqualTypeOf<MathAnswerSpec>()
  })

  it("LessonBlock (mcq options are a 5-tuple in TS, an array in Convex)", () => {
    type Stored = Infer<typeof lessonBlockValidator>
    expectTypeOf<LessonBlock>().toExtend<Stored>()
    type Widen<T> = T extends { type: "mcq" } ? Omit<T, "options"> & { options: string[] } : T
    expectTypeOf<Stored>().toExtend<Widen<LessonBlock>>()
  })

  it("CourseSettings and ItemOption", () => {
    expectTypeOf<Infer<typeof courseSettingsValidator>>().toEqualTypeOf<CourseSettings>()
    expectTypeOf<Infer<typeof itemOptionValidator>>().toEqualTypeOf<ItemOption>()
  })

  it("SubmitResult (stored on the answered served row)", () => {
    expectTypeOf<Infer<typeof submitResultValidator>>().toEqualTypeOf<SubmitResult>()
  })
})

"use client"

import { useMemo, useState } from "react"

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Textarea,
  cn,
} from "@/design-system"
import {
  MCQ_MAX_OPTIONS,
  MCQ_MIN_OPTIONS,
  buildMcqSlideChunk,
  validateMcqForm,
} from "@/features/decks/build-mcq-markdown"
import { computeQuestionKey } from "@/features/decks/parse-slide-question"
import { parsePastedMcq } from "@/features/decks/parse-pasted-mcq"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onInsert: (chunk: string) => void
}

const EMPTY_OPTIONS = ["", "", "", ""]

export function McqBuilderDialog({ open, onOpenChange, onInsert }: Props) {
  const [prompt, setPrompt] = useState("")
  const [options, setOptions] = useState<string[]>(EMPTY_OPTIONS)
  const [correctIndex, setCorrectIndex] = useState(0)
  const [explanation, setExplanation] = useState("")
  const [showRevealPreview, setShowRevealPreview] = useState(false)
  const [pasteError, setPasteError] = useState<string | null>(null)

  const resetForm = () => {
    setPrompt("")
    setOptions(EMPTY_OPTIONS)
    setCorrectIndex(0)
    setExplanation("")
    setShowRevealPreview(false)
    setPasteError(null)
  }

  const handleOpenChange = (next: boolean) => {
    if (!next) resetForm()
    onOpenChange(next)
  }

  const validation = useMemo(
    () => validateMcqForm({ prompt, options, correctIndex, explanation }),
    [prompt, options, correctIndex, explanation],
  )

  const previewBlock = useMemo(() => {
    const safePrompt = prompt.trim() === "" ? "Your question here?" : prompt
    const safeOptions = options.map((text, i) => ({
      text: text.trim() === "" ? `Option ${i + 1}` : text,
      isCorrect: i === correctIndex,
    }))
    const safeCorrect =
      correctIndex >= 0 && correctIndex < safeOptions.length
        ? correctIndex
        : 0
    const safeExplanation = explanation.trim()
    return {
      type: "question" as const,
      questionKey: computeQuestionKey({
        title: "Question",
        prompt: safePrompt,
        options: safeOptions.map((o) => o.text),
        correctOptionIndex: safeCorrect,
        ...(safeExplanation !== "" ? { explanation: safeExplanation } : {}),
      }),
      prompt: safePrompt,
      options: safeOptions,
      correctOptionIndex: safeCorrect,
      ...(safeExplanation !== "" ? { explanation: safeExplanation } : {}),
    }
  }, [prompt, options, correctIndex, explanation])

  const previewCounts = useMemo(
    () => previewBlock.options.map(() => 0),
    [previewBlock.options],
  )

  const setOption = (index: number, value: string) => {
    setOptions((prev) => prev.map((opt, i) => (i === index ? value : opt)))
  }

  const addOption = () => {
    setOptions((prev) =>
      prev.length >= MCQ_MAX_OPTIONS ? prev : [...prev, ""],
    )
  }

  const removeOption = (index: number) => {
    setOptions((prev) => {
      if (prev.length <= MCQ_MIN_OPTIONS) return prev
      const next = prev.filter((_, i) => i !== index)
      setCorrectIndex((cur) => {
        if (cur === index) return 0
        return cur > index ? cur - 1 : cur
      })
      return next
    })
  }

  const handleInsert = () => {
    if (!validation.isValid) return
    onInsert(buildMcqSlideChunk({ prompt, options, correctIndex, explanation }))
    resetForm()
    onOpenChange(false)
  }

  const handlePaste = async () => {
    try {
      const raw = await navigator.clipboard.readText()
      if (raw.trim() === "") {
        setPasteError("Clipboard is empty.")
        return
      }
      const parsed = parsePastedMcq(raw)
      if (parsed.options.length === 0) {
        setPasteError("No options like “- a) …” found in the pasted text.")
        return
      }
      setPrompt(parsed.prompt)
      setOptions(parsed.options)
      setCorrectIndex(0)
      setPasteError(null)
    } catch {
      setPasteError(
        "Could not read the clipboard — copy the question, then paste it into the prompt field manually.",
      )
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col overflow-hidden sm:max-w-4xl">
        <DialogHeader className="shrink-0">
          <DialogTitle>Add MCQ</DialogTitle>
          <DialogDescription>
            Markdown and math are supported — for example{" "}
            <code>$x^2$</code>. Check the live preview, then insert.
          </DialogDescription>
        </DialogHeader>

        <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto md:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="mcq-prompt"
                  className="text-sm font-medium text-foreground"
                >
                  Question prompt
                </label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label="Paste prebuilt question"
                  onClick={handlePaste}
                >
                  Paste
                </Button>
              </div>
              {pasteError ? (
                <p role="alert" className="text-xs text-destructive">
                  {pasteError}
                </p>
              ) : null}
              <Textarea
                id="mcq-prompt"
                aria-label="Question prompt"
                placeholder="What is $x^2$ when $x=3$?"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                aria-invalid={validation.promptError ? true : undefined}
              />
              {validation.promptError ? (
                <p role="alert" className="text-xs text-destructive">
                  {validation.promptError}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-foreground">
                Options{" "}
                <span className="font-normal text-muted-foreground">
                  ({options.length}/{MCQ_MAX_OPTIONS} — pick the correct one)
                </span>
              </p>
              <ul className="flex flex-col gap-2">
                {options.map((opt, i) => (
                  <li
                    key={i}
                    className={cn(
                      "flex items-start gap-2 rounded-md border p-2",
                      i === correctIndex
                        ? "border-emerald-500/60 bg-emerald-500/[0.06]"
                        : "border-input",
                    )}
                  >
                    <input
                      type="radio"
                      name="mcq-correct"
                      aria-label={`Mark option ${i + 1} as correct`}
                      checked={i === correctIndex}
                      onChange={() => setCorrectIndex(i)}
                      className="mt-2.5 h-4 w-4 shrink-0 accent-emerald-600"
                    />
                    <div className="min-w-0 flex-1">
                      <label htmlFor={`mcq-option-${i + 1}`} className="sr-only">
                        Option {i + 1}
                      </label>
                      <Input
                        id={`mcq-option-${i + 1}`}
                        aria-label={`Option ${i + 1}`}
                        placeholder={
                          i === 0 ? "$9$" : `Option ${i + 1} (math OK)`
                        }
                        value={opt}
                        onChange={(e) => setOption(i, e.target.value)}
                        aria-invalid={
                          validation.optionErrors[i] ? true : undefined
                        }
                      />
                      {validation.optionErrors[i] ? (
                        <p role="alert" className="mt-1 text-xs text-destructive">
                          {validation.optionErrors[i]}
                        </p>
                      ) : null}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove option ${i + 1}`}
                      disabled={options.length <= MCQ_MIN_OPTIONS}
                      onClick={() => removeOption(i)}
                    >
                      Remove
                    </Button>
                  </li>
                ))}
              </ul>
              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={options.length >= MCQ_MAX_OPTIONS}
                  onClick={addOption}
                >
                  Add option
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="mcq-explanation"
                className="text-sm font-medium text-foreground"
              >
                Answer explanation{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </label>
              <Textarea
                id="mcq-explanation"
                aria-label="Answer explanation"
                placeholder="Explain why the correct answer is right — shown after the question ends."
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={2}
                aria-invalid={validation.explanationError ? true : undefined}
              />
              {validation.explanationError ? (
                <p role="alert" className="text-xs text-destructive">
                  {validation.explanationError}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-foreground">Live preview</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={showRevealPreview}
                onClick={() => setShowRevealPreview((v) => !v)}
              >
                {showRevealPreview ? "Edit question" : "Preview answer"}
              </Button>
            </div>
            <div
              aria-label="Live preview"
              className="rounded-md border border-border/80 bg-card/40 p-3"
            >
              <QuestionSlideCard
                block={previewBlock}
                variant="preview"
                layout="overlay"
                state={showRevealPreview ? "revealed" : "idle"}
                counts={previewCounts}
                answeredCount={0}
                myAnswer={showRevealPreview ? previewBlock.correctOptionIndex : null}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="shrink-0">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={!validation.isValid}
            onClick={handleInsert}
          >
            Insert MCQ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

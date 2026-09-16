"use client";

import { useEffect, useRef, useState } from "react";

import type { RevealSlideModel } from "@/features/decks/slide-timeline";
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter";
import { findFirstBattleQuestionSlideIndex } from "@/features/slides/deck-reveal-presenter";
import {
  clampTeamCount,
  countQuestionAnswers,
  findQuestionState,
  isPollClosed,
  questionStatus,
  usePollTally,
  useQuestionTally,
  validateQuestionDuration,
  MAX_QUESTION_DURATION_SEC,
  MIN_QUESTION_DURATION_SEC,
} from "@/features/firestore/live-session-state";
import {
  loadQuestionDurationPreference,
  saveQuestionDurationPreference,
  useQuestionCountdown,
} from "@/features/slides/use-question-countdown";
import { Button } from "@/design-system";

export type LiveTabProps = {
  live: DeckLiveControls;
  slides: RevealSlideModel[];
  activeIndex: number;
  onGoToSlide?: (index: number) => void;
};

const POLL_COUNTDOWN_SECONDS = 27;

function copyFallback(text: string): void {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  } catch {
    // best-effort only
  }
}

export function LiveTab({ live, slides, activeIndex, onGoToSlide }: LiveTabProps) {
  const numSlides = slides.length;
  const clampedIndex =
    numSlides === 0 ? 0 : Math.min(Math.max(0, activeIndex), numSlides - 1);
  const slide = numSlides === 0 ? null : (slides[clampedIndex] ?? null);
  const question = slide?.question ?? null;
  const poll = slide?.poll ?? null;

  const questionKey = question?.questionKey ?? "";
  const pollKey = poll?.pollKey ?? "";
  const questionOptionCount = question?.options.length ?? 0;
  const pollOptionCount = poll?.options.length ?? 0;

  const bundle = live.liveSession ?? null;
  const questionTally = useQuestionTally(
    bundle?.questionSubmissions,
    questionKey,
    questionOptionCount,
  );
  const pollTally = usePollTally(bundle?.pollVotes, pollKey, pollOptionCount);

  const status = question
    ? questionStatus(bundle?.questionStates, questionKey)
    : "idle";
  const answeredCount = question
    ? countQuestionAnswers(bundle?.questionSubmissions, questionKey)
    : 0;
  const questionState = question
    ? findQuestionState(bundle?.questionStates, questionKey)
    : null;
  const secondsLeft = useQuestionCountdown(questionState?.deadlineMs ?? null);
  const correctOptionIndex = question?.correctOptionIndex;

  const pollClosed = poll
    ? isPollClosed(bundle?.session?.closedPollKeys, pollKey)
    : false;
  const pollTotalVotes = pollTally.reduce((sum, n) => sum + n, 0);

  const [durationSec, setDurationSec] = useState<number>(() =>
    loadQuestionDurationPreference(),
  );
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [pollCountdownEnd, setPollCountdownEnd] = useState<number | null>(null);
  const [pollTimeLeft, setPollTimeLeft] = useState<number | null>(null);
  const latestOnClosePoll = useRef(live.onClosePoll);
  useEffect(() => {
    latestOnClosePoll.current = live.onClosePoll;
  }, [live.onClosePoll]);

  const expireQuestion = live.onExpireQuestion ?? live.onStopQuestion;
  const latestOnExpireQuestion = useRef(expireQuestion);
  useEffect(() => {
    latestOnExpireQuestion.current = expireQuestion;
  }, [expireQuestion]);
  const firedExpiryForRef = useRef<string | null>(null);

  useEffect(() => {
    firedExpiryForRef.current = null;
  }, [questionKey, status]);

  useEffect(() => {
    if (status !== "open") return;
    if (secondsLeft == null) return;
    if (secondsLeft > 0) return;
    if (firedExpiryForRef.current === questionKey) return;
    firedExpiryForRef.current = questionKey;
    void latestOnExpireQuestion.current?.(questionKey, correctOptionIndex);
  }, [secondsLeft, status, questionKey, correctOptionIndex]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset local countdown on poll change (no key={pollKey} remount here unlike PollHeaderControls)
    setPollCountdownEnd(null);
    setPollTimeLeft(null);
  }, [pollKey]);

  useEffect(() => {
    if (pollCountdownEnd === null) return;
    const interval = window.setInterval(() => {
      const remaining = Math.ceil((pollCountdownEnd - Date.now()) / 1000);
      if (remaining <= 0) {
        setPollTimeLeft(0);
        setPollCountdownEnd(null);
        void latestOnClosePoll.current?.(pollKey);
      } else {
        setPollTimeLeft(remaining);
      }
    }, 100);
    return () => window.clearInterval(interval);
  }, [pollCountdownEnd, pollKey]);

  const commitDuration = (next: number) => {
    const check = validateQuestionDuration(next);
    if (!check.ok) return;
    setDurationSec(check.durationSec);
    saveQuestionDurationPreference(check.durationSec);
  };

  const handleCopy = async () => {
    const code = live.joinCode ?? "";
    if (!code) return;
    try {
      const clipboard = (
        navigator as Navigator & { clipboard?: { writeText: (t: string) => Promise<void> } }
      ).clipboard;
      if (clipboard?.writeText) {
        await clipboard.writeText(code);
        setCopied(true);
        return;
      }
      throw new Error("no clipboard");
    } catch {
      copyFallback(code);
      setCopied(true);
    }
  };

  const handleChangeCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeError(null);
    if (!live.onChangeCode) return;
    const result = (await live.onChangeCode(codeInput)) as
      | { ok: boolean; error?: string }
      | undefined
      | null
      | unknown;
    if (
      result &&
      typeof result === "object" &&
      "ok" in result &&
      (result as { ok: boolean }).ok === false
    ) {
      const err =
        "error" in result && typeof (result as { error?: unknown }).error === "string"
          ? ((result as { error: string }).error as string)
          : "Could not change code";
      setCodeError(err);
    }
  };

  const handleBeginBattle = () => {
    void live.onSetLobbyVisible?.(false);
    void live.onStartGameplay?.();
    const target = findFirstBattleQuestionSlideIndex(slides);
    if (target !== null) onGoToSlide?.(target);
  };

  const players = bundle?.players ?? [];
  const teams = bundle?.teams ?? [];
  const isLobbyVisible = bundle?.session?.isLobbyVisible ?? false;
  const attendance = bundle?.players.length ?? 0;
  const unassignedPlayers = players.filter((p) => !p.teamId);
  const assignedCount = players.length - unassignedPlayers.length;

  return (
    <div className="flex flex-col gap-5 text-sm">
      <section aria-label="Session">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Session
        </h3>
        {!live.isActive ? (
          <Button
            type="button"
            size="sm"
            disabled={live.isStartingLive}
            aria-busy={live.isStartingLive || undefined}
            onClick={() => void live.onGoLive(activeIndex)}
          >
            {live.isStartingLive ? "Starting…" : "Go Live"}
          </Button>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold tabular-nums">
                {live.joinCode ?? "—"}
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Copy join code"
                onClick={() => void handleCopy()}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
              <span className="text-xs text-muted-foreground tabular-nums">
                {attendance} joined
              </span>
            </div>
            {live.onChangeCode ? (
              <form onSubmit={(e) => void handleChangeCode(e)} className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <label htmlFor="live-tab-change-code" className="sr-only">
                    New join code
                  </label>
                  <input
                    id="live-tab-change-code"
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="New code"
                    aria-label="New join code"
                    className="w-28 rounded-md border border-border bg-background px-2 py-1 text-sm"
                  />
                  <Button type="submit" size="sm" variant="outline">
                    Change code
                  </Button>
                </div>
                {codeError ? (
                  <p role="alert" className="text-xs text-destructive">
                    {codeError}
                  </p>
                ) : null}
              </form>
            ) : null}
            <div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => void live.onEndLive()}
              >
                End Live
              </Button>
            </div>
          </div>
        )}
      </section>

      {question ? (
        <section aria-label="Question">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Question
          </h3>
          <p className="mb-1 text-sm font-medium">{question.prompt}</p>
          <p className="mb-2 text-xs text-muted-foreground tabular-nums">
            {answeredCount} answered
          </p>
          <ul aria-label="Answer counts" className="mb-2 flex flex-col gap-0.5">
            {question.options.map((opt, i) => (
              <li
                key={`${opt.text}-${i}`}
                className="text-xs text-muted-foreground tabular-nums"
              >
                {opt.text} — {questionTally[i] ?? 0}
              </li>
            ))}
          </ul>
          {status === "idle" ? (
            live.onStartQuestion ? (
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <input
                    type="number"
                    min={MIN_QUESTION_DURATION_SEC}
                    max={MAX_QUESTION_DURATION_SEC}
                    step={1}
                    value={durationSec}
                    aria-label="Question duration seconds input"
                    onChange={(e) => commitDuration(Number(e.target.value))}
                    className="w-16 rounded-md border border-border bg-background px-1.5 py-0.5 text-xs tabular-nums"
                  />
                  <span className="tabular-nums">{durationSec}s</span>
                </label>
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    void live.onStartQuestion?.(questionKey, {
                      durationSec,
                      correctOptionIndex: question.correctOptionIndex,
                    })
                  }
                >
                  Launch {durationSec}s
                </Button>
              </div>
            ) : null
          ) : status === "open" ? (
            <div className="flex items-center gap-2">
              <span
                role="timer"
                aria-label={
                  secondsLeft != null ? `${secondsLeft} seconds left` : "Question open"
                }
                className="inline-flex items-center rounded-md border border-amber-500/50 px-2 py-1 text-xs font-semibold tabular-nums"
              >
                {secondsLeft != null ? `${secondsLeft}s` : "Open"}
              </span>
              {live.onStopQuestion ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    void live.onStopQuestion?.(
                      questionKey,
                      question.correctOptionIndex,
                    )
                  }
                >
                  End &amp; Reveal
                </Button>
              ) : null}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              Results revealed ({answeredCount} answered)
            </p>
          )}
        </section>
      ) : null}

      {poll ? (
        <section aria-label="Poll">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Poll
          </h3>
          <p className="mb-1 text-sm font-medium">{poll.prompt}</p>
          <ul aria-label="Poll results" className="mb-2 flex flex-col gap-0.5">
            {poll.options.map((opt, i) => (
              <li
                key={`${opt}-${i}`}
                className="text-xs text-muted-foreground tabular-nums"
              >
                {opt} — {pollTally[i] ?? 0}
              </li>
            ))}
          </ul>
          <p className="mb-2 text-xs text-muted-foreground tabular-nums">
            {pollTotalVotes} votes
          </p>
          {pollClosed ? (
            <p className="text-xs text-muted-foreground">Poll closed</p>
          ) : live.onClosePoll ? (
            <div className="flex items-center gap-2">
              {pollCountdownEnd ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setPollCountdownEnd(null)}
                >
                  {pollTimeLeft}s
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setPollCountdownEnd(Date.now() + POLL_COUNTDOWN_SECONDS * 1000);
                    setPollTimeLeft(POLL_COUNTDOWN_SECONDS);
                  }}
                >
                  Countdown
                </Button>
              )}
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => void live.onClosePoll?.(pollKey)}
              >
                End Poll
              </Button>
            </div>
          ) : null}
        </section>
      ) : null}

      {bundle ? (
        <section aria-label="Lobby and teams">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Lobby &amp; Teams
          </h3>
          <div className="flex flex-col gap-2">
            {live.onSetLobbyVisible ? (
              <div>
                <Button
                  type="button"
                  size="sm"
                  variant={isLobbyVisible ? "default" : "secondary"}
                  onClick={() => void live.onSetLobbyVisible?.(!isLobbyVisible)}
                >
                  {isLobbyVisible ? "Hide Lobby" : "Show Lobby"}
                </Button>
              </div>
            ) : null}
            {live.onStartTeamFormation ? (
              <div className="flex items-center gap-2">
                {[2, 4, 6].map((num) => (
                  <Button
                    key={num}
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      void live.onStartTeamFormation?.(clampTeamCount(num))
                    }
                  >
                    {num} Teams
                  </Button>
                ))}
              </div>
            ) : null}
            <div className="flex flex-wrap items-center gap-2">
              {live.onOpenTeamJoining ? (
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => void live.onOpenTeamJoining?.()}
                >
                  Lock &amp; Open for Joining
                </Button>
              ) : null}
              {live.onAutoAssignTeams ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => void live.onAutoAssignTeams?.()}
                >
                  Balance Teams
                </Button>
              ) : null}
              {live.onStartGameStore ? (
                <Button
                  type="button"
                  size="sm"
                  disabled={assignedCount === 0}
                  title={assignedCount === 0 ? "Waiting for players…" : undefined}
                  onClick={() => void live.onStartGameStore?.()}
                >
                  Start Game
                </Button>
              ) : null}
            </div>
            <p className="text-xs text-muted-foreground tabular-nums">
              {assignedCount}/{players.length} Assigned
            </p>
            {teams.map((t) => (
              <div key={t.teamId} className="rounded-md border border-border p-2">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{t.name}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {players.filter((p) => p.teamId === t.teamId).length} members
                  </span>
                </div>
                {live.onAssignTeamLeader ? (
                  <label className="mb-1 block text-xs text-muted-foreground">
                    Assign leader for {t.name}
                    <select
                      aria-label={`Assign leader for ${t.name}`}
                      value={t.leaderUid ?? ""}
                      onChange={(e) =>
                        void live.onAssignTeamLeader?.(
                          t.teamId,
                          e.target.value || undefined,
                        )
                      }
                      className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1 text-sm"
                    >
                      <option value="">-- Choose a leader --</option>
                      {players.map((p) => (
                        <option key={p.uid} value={p.uid}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>
            ))}
            {live.onKickPlayer ? (
              <ul className="flex flex-col gap-1">
                {players.map((p) => (
                  <li
                    key={p.uid}
                    className="flex items-center justify-between gap-2 rounded-md border border-border/60 px-2 py-1"
                  >
                    <span className="text-sm">{p.name}</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      aria-label={`Kick ${p.name}`}
                      onClick={() => void live.onKickPlayer?.(p.uid)}
                    >
                      Kick
                    </Button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      <section aria-label="Battle">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Battle
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          {live.onStartGameplay ? (
            <Button type="button" size="sm" onClick={handleBeginBattle}>
              Begin Battle
            </Button>
          ) : null}
          {live.onResetBattleRound ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void live.onResetBattleRound?.()}
            >
              Reset round
            </Button>
          ) : null}
          {live.onShowBattleLog ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void live.onShowBattleLog?.()}
            >
              Show battle log
            </Button>
          ) : null}
          {live.onShowPodium ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void live.onShowPodium?.()}
            >
              Show podium
            </Button>
          ) : null}
          {live.onLeaveBattleRoyaleAfterPodium ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void live.onLeaveBattleRoyaleAfterPodium?.()}
            >
              Leave battle royale
            </Button>
          ) : null}
        </div>
      </section>
    </div>
  );
}

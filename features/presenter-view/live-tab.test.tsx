import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";

import type { RevealSlideModel } from "@/features/decks/slide-timeline";
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter";
import type { LiveBundle } from "@/features/firestore/live-bundle";
import { LiveTab } from "./live-tab";

const baseSlide: RevealSlideModel = {
  title: "",
  html: "",
  importedImage: null,
  poll: null,
  question: null,
  code: null,
  interactiveError: null,
  notes: null,
};

function makeSlides(): RevealSlideModel[] {
  return [
    { ...baseSlide, title: "Intro", html: "<h1>Intro</h1>" },
    {
      ...baseSlide,
      title: "Question",
      question: {
        type: "question",
        questionKey: "q1",
        prompt: "What is 2+2?",
        options: [
          { text: "4", isCorrect: true },
          { text: "5", isCorrect: false },
        ],
        correctOptionIndex: 0,
      },
    },
    {
      ...baseSlide,
      title: "Poll",
      poll: {
        type: "poll",
        pollKey: "poll1",
        prompt: "Pick one",
        options: ["A", "B"],
      },
    },
  ];
}

function makeBattleSlides(): RevealSlideModel[] {
  return [
    { ...baseSlide, title: "Battle Royale", html: "<h1>BR</h1>" },
    {
      ...baseSlide,
      title: "Question",
      question: {
        type: "question",
        questionKey: "q-battle",
        prompt: "Battle Q?",
        options: [
          { text: "A", isCorrect: true },
          { text: "B", isCorrect: false },
        ],
        correctOptionIndex: 0,
      },
    },
  ];
}

function makeBundle(overrides?: Partial<LiveBundle>): LiveBundle {
  return {
    session: {
      id: "s1",
      deckTitle: "Demo",
      markdown: "",
      activeSlideIndex: 0,
      status: "live",
      isLobbyVisible: false,
      presenterUid: "u-presenter",
      closedPollKeys: [],
      teamFormationState: "setup",
      gamePhase: "lobby",
      joinCode: "ABCD",
      createdAt: "",
      updatedAt: "",
    },
    players: [
      { id: "p1", uid: "u1", name: "Alice", playPoints: 0, teamId: "team_1" },
      { id: "p2", uid: "u2", name: "Bob", playPoints: 0 },
    ],
    pollVotes: [],
    questionStates: [],
    questionSubmissions: [],
    teams: [
      {
        id: "t1",
        teamId: "team_1",
        name: "Team 1",
        color: "",
        leaderUid: "u1",
        hp: 10,
        status: "active",
        bankedPlayPoints: 0,
      },
      {
        id: "t2",
        teamId: "team_2",
        name: "Team 2",
        color: "",
        hp: 10,
        status: "active",
        bankedPlayPoints: 0,
      },
    ],
    teamPrep: [],
    powerupSelections: [],
    roundSummaries: [],
    loading: false,
    ...overrides,
  };
}

function makeLive(overrides?: Partial<DeckLiveControls>): DeckLiveControls {
  return {
    isActive: true,
    joinCode: "ABCD",
    isStartingLive: false,
    onGoLive: vi.fn(),
    onEndLive: vi.fn(),
    onChangeCode: vi.fn(async () => ({ ok: true })),
    liveSession: makeBundle(),
    onClosePoll: vi.fn(),
    onStartQuestion: vi.fn(),
    onStopQuestion: vi.fn(),
    onExpireQuestion: vi.fn(),
    onSetLobbyVisible: vi.fn(),
    onKickPlayer: vi.fn(),
    onStartTeamFormation: vi.fn(),
    onAssignTeamLeader: vi.fn(),
    onOpenTeamJoining: vi.fn(),
    onAutoAssignTeams: vi.fn(),
    onStartGameStore: vi.fn(),
    onStartGameplay: vi.fn(),
    onResetBattleRound: vi.fn(),
    onShowBattleLog: vi.fn(),
    onShowPodium: vi.fn(),
    onLeaveBattleRoyaleAfterPodium: vi.fn(),
    ...overrides,
  };
}

beforeEach(() => {
  vi.restoreAllMocks();
  try {
    window.localStorage?.clear();
  } catch {
    // ignore (jsdom without storage)
  }
  // jsdom has no clipboard by default — tests that need it install their own.
  const nav = navigator as Navigator & { clipboard?: unknown };
  if ("clipboard" in nav) {
    try {
      // @ts-expect-error test cleanup
      delete nav.clipboard;
    } catch {
      // ignore
    }
  }
});

describe("LiveTab", () => {
  it("Go Live calls onGoLive(activeIndex)", () => {
    const live = makeLive({ isActive: false, joinCode: null, liveSession: null });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={1} />);
    fireEvent.click(screen.getByRole("button", { name: /go live/i }));
    expect(live.onGoLive).toHaveBeenCalledTimes(1);
    expect(live.onGoLive).toHaveBeenCalledWith(1);
  });

  it("Go Live is disabled with Starting… busy state", () => {
    const live = makeLive({
      isActive: false,
      joinCode: null,
      liveSession: null,
      isStartingLive: true,
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    const btn = screen.getByRole("button", { name: /starting/i });
    expect(btn).toBeDisabled();
  });

  it("join code shown + copy button writes to clipboard", async () => {
    const writeText = vi.fn(async () => {});
    Object.assign(navigator, { clipboard: { writeText } });
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    expect(screen.getByText("ABCD")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /copy/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("ABCD"));
  });

  it("change-code form calls onChangeCode with typed value", async () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    const input = screen.getByLabelText(/new join code/i);
    fireEvent.change(input, { target: { value: "WXYZ" } });
    fireEvent.click(screen.getByRole("button", { name: /change code/i }));
    await waitFor(() =>
      expect(live.onChangeCode).toHaveBeenCalledWith("WXYZ"),
    );
  });

  it("change-code surfaces returned error string", async () => {
    const live = makeLive({
      onChangeCode: vi.fn(async () => ({ ok: false, error: "Taken" })),
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    fireEvent.change(screen.getByLabelText(/new join code/i), {
      target: { value: "TAKEN" },
    });
    fireEvent.click(screen.getByRole("button", { name: /change code/i }));
    expect(await screen.findByText("Taken")).toBeInTheDocument();
  });

  it("question Launch calls onStartQuestion with duration + correct index", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={1} />);
    fireEvent.click(screen.getByRole("button", { name: /launch/i }));
    expect(live.onStartQuestion).toHaveBeenCalledTimes(1);
    const [key, opts] = (live.onStartQuestion as ReturnType<typeof vi.fn>).mock
      .calls[0] as [string, { durationSec?: number; correctOptionIndex?: number }];
    expect(key).toBe("q1");
    expect(opts.correctOptionIndex).toBe(0);
    expect(typeof opts.durationSec).toBe("number");
  });

  it("open question shows End & Reveal calling onStopQuestion", () => {
    const live = makeLive({
      liveSession: makeBundle({
        questionStates: [
          {
            id: "qs1",
            questionKey: "q1",
            status: "open",
            deadlineMs: Date.now() + 27000,
            durationSec: 27,
            correctOptionIndex: 0,
          },
        ],
      }),
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={1} />);
    fireEvent.click(screen.getByRole("button", { name: /end & reveal/i }));
    expect(live.onStopQuestion).toHaveBeenCalledWith("q1", 0);
  });

  it("auto-fires onExpireQuestion once when open question deadline has passed", async () => {
    const live = makeLive({
      liveSession: makeBundle({
        questionStates: [
          {
            id: "qs1",
            questionKey: "q1",
            status: "open",
            deadlineMs: Date.now() - 1000,
            durationSec: 27,
            correctOptionIndex: 0,
          },
        ],
      }),
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={1} />);
    await waitFor(() =>
      expect(live.onExpireQuestion).toHaveBeenCalledWith("q1", 0),
    );
    expect(live.onExpireQuestion).toHaveBeenCalledTimes(1);
  });

  it("falls back to onStopQuestion when onExpireQuestion is absent", async () => {
    const onStopQuestion = vi.fn();
    const live = makeLive({
      onExpireQuestion: undefined,
      onStopQuestion,
      liveSession: makeBundle({
        questionStates: [
          {
            id: "qs1",
            questionKey: "q1",
            status: "open",
            deadlineMs: Date.now() - 1000,
            durationSec: 27,
            correctOptionIndex: 0,
          },
        ],
      }),
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={1} />);
    await waitFor(() =>
      expect(onStopQuestion).toHaveBeenCalledWith("q1", 0),
    );
    expect(onStopQuestion).toHaveBeenCalledTimes(1);
  });

  it("renders question per-option tallies", () => {
    const live = makeLive({
      liveSession: makeBundle({
        questionSubmissions: [
          { id: "s1", uid: "u1", questionKey: "q1", optionIndex: 0 },
          { id: "s2", uid: "u2", questionKey: "q1", optionIndex: 0 },
          { id: "s3", uid: "u3", questionKey: "q1", optionIndex: 1 },
        ],
      }),
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={1} />);
    expect(screen.getByText("4 — 2")).toBeInTheDocument();
    expect(screen.getByText("5 — 1")).toBeInTheDocument();
    expect(screen.getByText("3 answered")).toBeInTheDocument();
  });

  it("renders poll per-option tallies + total", () => {
    const live = makeLive({
      liveSession: makeBundle({
        pollVotes: [
          { id: "v1", uid: "u1", pollKey: "poll1", optionIndex: 0 },
          { id: "v2", uid: "u2", pollKey: "poll1", optionIndex: 0 },
          { id: "v3", uid: "u3", pollKey: "poll1", optionIndex: 1 },
        ],
      }),
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={2} />);
    expect(screen.getByText("A — 2")).toBeInTheDocument();
    expect(screen.getByText("B — 1")).toBeInTheDocument();
    expect(screen.getByText("3 votes")).toBeInTheDocument();
  });

  it("poll End Poll calls onClosePoll(pollKey)", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={2} />);
    // Countdown button mirrors PollHeaderControls local 27s countdown
    expect(
      screen.getByRole("button", { name: /countdown/i }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /end poll/i }));
    expect(live.onClosePoll).toHaveBeenCalledWith("poll1");
  });

  it("Lobby toggle calls onSetLobbyVisible", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    fireEvent.click(screen.getByRole("button", { name: /lobby/i }));
    expect(live.onSetLobbyVisible).toHaveBeenCalledWith(true);
  });

  it("team formation buttons call onStartTeamFormation(n)", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    fireEvent.click(screen.getByRole("button", { name: /2 teams/i }));
    fireEvent.click(screen.getByRole("button", { name: /4 teams/i }));
    fireEvent.click(screen.getByRole("button", { name: /6 teams/i }));
    expect(live.onStartTeamFormation).toHaveBeenCalledWith(2);
    expect(live.onStartTeamFormation).toHaveBeenCalledWith(4);
    expect(live.onStartTeamFormation).toHaveBeenCalledWith(6);
  });

  it("Lock & Open calls onOpenTeamJoining; Balance calls onAutoAssignTeams", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    fireEvent.click(screen.getByRole("button", { name: /lock & open/i }));
    expect(live.onOpenTeamJoining).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /balance/i }));
    expect(live.onAutoAssignTeams).toHaveBeenCalledTimes(1);
  });

  it("Start Game calls onStartGameStore; disabled with title when none assigned", () => {
    const unassigned = makeLive({
      liveSession: makeBundle({
        players: [
          { id: "p1", uid: "u1", name: "Alice", playPoints: 0 },
          { id: "p2", uid: "u2", name: "Bob", playPoints: 0 },
        ],
      }),
    });
    const { unmount } = render(
      <LiveTab live={unassigned} slides={makeSlides()} activeIndex={0} />,
    );
    const disabled = screen.getByRole("button", { name: /start game/i });
    expect(disabled).toBeDisabled();
    expect(disabled).toHaveAttribute("title", "Waiting for players…");
    expect(screen.getByText("0/2 Assigned")).toBeInTheDocument();
    unmount();

    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    expect(screen.getByText("1/2 Assigned")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /start game/i }));
    expect(live.onStartGameStore).toHaveBeenCalledTimes(1);
  });

  it("leader select calls onAssignTeamLeader; kick calls onKickPlayer", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    const selects = screen.getAllByLabelText(/leader/i);
    expect(selects.length).toBeGreaterThan(0);
    fireEvent.change(selects[0], { target: { value: "u2" } });
    expect(live.onAssignTeamLeader).toHaveBeenCalledWith("team_1", "u2");

    const kickButtons = screen.getAllByRole("button", { name: /kick/i });
    expect(kickButtons.length).toBeGreaterThan(0);
    fireEvent.click(kickButtons[0]);
    expect(live.onKickPlayer).toHaveBeenCalledTimes(1);
  });

  it("Begin Battle calls onSetLobbyVisible(false) + onStartGameplay + onGoToSlide", () => {
    const live = makeLive({});
    const onGoToSlide = vi.fn();
    render(
      <LiveTab
        live={live}
        slides={makeBattleSlides()}
        activeIndex={0}
        onGoToSlide={onGoToSlide}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /begin battle/i }));
    expect(live.onSetLobbyVisible).toHaveBeenCalledWith(false);
    expect(live.onStartGameplay).toHaveBeenCalledTimes(1);
    expect(onGoToSlide).toHaveBeenCalledWith(1);
  });

  it("battle buttons call respective callbacks", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    fireEvent.click(screen.getByRole("button", { name: /reset/i }));
    expect(live.onResetBattleRound).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /battle log/i }));
    expect(live.onShowBattleLog).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /podium/i }));
    expect(live.onShowPodium).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /leave/i }));
    expect(live.onLeaveBattleRoyaleAfterPodium).toHaveBeenCalledTimes(1);
  });

  it("battle buttons hidden when callbacks absent", () => {
    const live = makeLive({
      onResetBattleRound: undefined,
      onShowBattleLog: undefined,
      onShowPodium: undefined,
      onLeaveBattleRoyaleAfterPodium: undefined,
      onStartGameplay: undefined,
    });
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    expect(
      screen.queryByRole("button", { name: /begin battle/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /battle log/i }),
    ).not.toBeInTheDocument();
  });

  it("End Live calls onEndLive", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    fireEvent.click(screen.getByRole("button", { name: /^end live$/i }));
    expect(live.onEndLive).toHaveBeenCalledTimes(1);
  });

  it("shows attendance count", () => {
    const live = makeLive({});
    render(<LiveTab live={live} slides={makeSlides()} activeIndex={0} />);
    expect(screen.getByText("2 joined")).toBeInTheDocument();
    expect(screen.getByText("1/2 Assigned")).toBeInTheDocument();
  });

  it("resets poll countdown on slide change and does not close the new poll", () => {
    vi.useFakeTimers();
    try {
      const twoPollSlides: RevealSlideModel[] = [
        {
          ...baseSlide,
          title: "Poll 1",
          poll: {
            type: "poll",
            pollKey: "poll1",
            prompt: "First poll",
            options: ["A", "B"],
          },
        },
        {
          ...baseSlide,
          title: "Poll 2",
          poll: {
            type: "poll",
            pollKey: "poll2",
            prompt: "Second poll",
            options: ["C", "D"],
          },
        },
      ];
      const live = makeLive({});
      const { rerender } = render(
        <LiveTab live={live} slides={twoPollSlides} activeIndex={0} />,
      );
      fireEvent.click(screen.getByRole("button", { name: /countdown/i }));
      // Countdown started — Countdown button is replaced by the time-left button.
      expect(
        screen.queryByRole("button", { name: /countdown/i }),
      ).not.toBeInTheDocument();

      // Navigate to a different poll slide.
      rerender(
        <LiveTab live={live} slides={twoPollSlides} activeIndex={1} />,
      );
      expect(screen.getByText("Second poll")).toBeInTheDocument();
      // Countdown UI reset.
      expect(
        screen.getByRole("button", { name: /countdown/i }),
      ).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(30_000);
      });
      expect(live.onClosePoll).not.toHaveBeenCalledWith("poll2");
      expect(live.onClosePoll).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});

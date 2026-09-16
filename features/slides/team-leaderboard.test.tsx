import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TeamLeaderboard } from "@/features/slides/team-leaderboard"
import type { PlayerDoc, TeamDoc } from "@/features/firestore/types"

const teams: TeamDoc[] = [
  { id: "team_1", teamId: "team_1", name: "Red Team", color: "text-red-500 bg-red-500/10 border-red-500/20", hp: 8, status: "active", bankedPlayPoints: 0 },
  { id: "team_2", teamId: "team_2", name: "Blue Team", color: "text-blue-500 bg-blue-500/10 border-blue-500/20", hp: 10, status: "active", bankedPlayPoints: 0 },
]

const players: Pick<PlayerDoc, "uid" | "teamId" | "playPoints">[] = [
  { uid: "u1", teamId: "team_1", playPoints: 30 },
  { uid: "u2", teamId: "team_2", playPoints: 25 },
  { uid: "u3", teamId: "team_2", playPoints: 25 },
]

describe("TeamLeaderboard", () => {
  it("sorts by member points with HP tiebreak and shows rank/points/HP", () => {
    const { container } = render(
      <TeamLeaderboard teams={teams} players={players} variant="presenter" />,
    )
    expect(screen.getByText("Team leaderboard")).toBeInTheDocument()
    const rows = [...container.querySelectorAll("[data-team-row]")]
    expect(rows.map((r) => r.getAttribute("data-team-row"))).toEqual([
      "team_2",
      "team_1",
    ])
    expect(rows.map((r) => r.getAttribute("data-team-rank"))).toEqual(["1", "2"])
    expect(screen.getByText("50 pts")).toBeInTheDocument()
    expect(screen.getByText("30 pts")).toBeInTheDocument()
    expect(container.querySelectorAll("[data-team-color-dot]").length).toBe(2)
  })

  it("renders empty state with no teams", () => {
    render(<TeamLeaderboard teams={[]} players={[]} variant="audience" />)
    expect(screen.getByText("No teams yet.")).toBeInTheDocument()
  })
})

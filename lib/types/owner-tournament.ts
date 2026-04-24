import type { TournamentPrizeBreakdown } from "@/lib/types/tournament"

export type OwnerTournamentRecord = {
  id: string
  createdAt: number
  name: string
  description: string
  entryFeePerTeam: number
  maxTeams: number
  scheduleLabel: string
  startDateLabel: string
  endDateLabel: string
  imageUrl: string
  venueName: string
  prize: TournamentPrizeBreakdown
  published: boolean
  status: "active" | "ended"
}
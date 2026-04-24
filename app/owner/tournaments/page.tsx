"use client"

import type { FormEvent } from "react"
import { useMemo, useState } from "react"
import Link from "next/link"
import { ExternalLink, PlusCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useAppTranslations } from "@/hooks/use-app-translations"
import { useBookingStore } from "@/lib/booking-store"
import { useOwnerProfileStore } from "@/lib/owner-profile-store"
import { useOwnerTournamentsStore } from "@/lib/owner-tournaments-store"
import { countTournamentRegistrations } from "@/lib/domain/tournament/catalog-merge"
import { publishOwnerTournament } from "@/lib/services/owner-tournaments.service"
import type { TournamentPrizeBreakdown } from "@/lib/types/tournament"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const defaultPrize = (): TournamentPrizeBreakdown => ({
  first: 3000,
  second: 1200,
  bestPlayer: 300,
  bestGoalkeeper: 300,
})

export default function OwnerTournamentsPage() {
  const { t, language, hasHydrated } = useAppTranslations()
  const venue = useOwnerProfileStore((s) => s.venue)
  const { tournaments: ownerTournaments, endTournament } = useOwnerTournamentsStore()
  const bookings = useBookingStore((s) => s.bookings)

  const [titleEn, setTitleEn] = useState("")
  const [titleAr, setTitleAr] = useState("")
  const [descEn, setDescEn] = useState("")
  const [descAr, setDescAr] = useState("")
  const [fee, setFee] = useState("400")
  const [maxTeams, setMaxTeams] = useState("16")
  const [scheduleEn, setScheduleEn] = useState("Apr 28 – May 2, 2026")
  const [scheduleAr, setScheduleAr] = useState("٢٨ أبريل – ٢ مايو ٢٠٢٦")
  const [startEn, setStartEn] = useState("Apr 28, 2026")
  const [startAr, setStartAr] = useState("٢٨ أبريل ٢٠٢٦")
  const [endEn, setEndEn] = useState("May 2, 2026")
  const [endAr, setEndAr] = useState("٢ مايو ٢٠٢٦")
  const [endingTournament, setEndingTournament] = useState<string | null>(null)

  const rows = useMemo(() => {
    return ownerTournaments.map((r) => {
      const joined = countTournamentRegistrations(bookings, r.id)
      return { record: r, joined }
    })
  }, [ownerTournaments, bookings])

  const handlePublish = (e: FormEvent) => {
    e.preventDefault()
    if (!titleEn.trim() && !titleAr.trim()) return
    publishOwnerTournament({
      name: { en: titleEn.trim() || titleAr.trim(), ar: titleAr.trim() || titleEn.trim() },
      description: { en: descEn.trim() || "—", ar: descAr.trim() || "—" },
      entryFeePerTeam: Math.max(0, Number(fee) || 0),
      maxTeams: Math.max(2, Math.min(64, Number(maxTeams) || 8)),
      scheduleLabel: { en: scheduleEn.trim(), ar: scheduleAr.trim() || scheduleEn.trim() },
      startDateLabel: { en: startEn.trim(), ar: startAr.trim() || startEn.trim() },
      endDateLabel: { en: endEn.trim(), ar: endAr.trim() || endEn.trim() },
      imageUrl: "/images/playground-3.jpg",
      venueName: venue.playgroundName,
      prize: defaultPrize(),
    })
    setTitleEn("")
    setTitleAr("")
    setDescEn("")
    setDescAr("")
  }

  const handleEndTournament = (tournamentId: string) => {
    endTournament(tournamentId)
    setEndingTournament(null)
  }

  if (!hasHydrated) return null

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground md:text-3xl">{t("ownerTournamentsPage.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("ownerTournamentsPage.subtitle")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <PlusCircle className="h-5 w-5 text-primary" />
              {t("ownerTournamentsPage.formTitle")}
            </CardTitle>
            <CardDescription className="text-muted-foreground">{t("ownerTournamentsPage.formSubtitle")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handlePublish}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldTitleEn")}</Label>
                  <Input
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldTitleAr")}</Label>
                  <Input
                    value={titleAr}
                    onChange={(e) => setTitleAr(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldFee")}</Label>
                  <Input
                    type="number"
                    min={0}
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldTeams")}</Label>
                  <Input
                    type="number"
                    min={2}
                    max={64}
                    value={maxTeams}
                    onChange={(e) => setMaxTeams(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
              </div>
              <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldScheduleEn")}</Label>
                <Input
                  value={scheduleEn}
                  onChange={(e) => setScheduleEn(e.target.value)}
                  className="border-border bg-background text-foreground"
                />
              </div>
              <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldScheduleAr")}</Label>
                <Input
                  value={scheduleAr}
                  onChange={(e) => setScheduleAr(e.target.value)}
                  className="border-border bg-background text-foreground"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldScheduleEn")}</Label>
                  <Input
                    value={scheduleEn}
                    onChange={(e) => setScheduleEn(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldScheduleAr")}</Label>
                  <Input
                    value={scheduleAr}
                    onChange={(e) => setScheduleAr(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldStartEn")}</Label>
                  <Input
                    value={startEn}
                    onChange={(e) => setStartEn(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldStartAr")}</Label>
                  <Input
                    value={startAr}
                    onChange={(e) => setStartAr(e.target.value)}
                    className="border-border bg-background text-foreground"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldDescEn")}</Label>
                  <Textarea
                    value={descEn}
                    onChange={(e) => setDescEn(e.target.value)}
                    className="border-border bg-background text-foreground"
                    rows={3}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label className="text-foreground">{t("ownerTournamentsPage.fieldDescAr")}</Label>
                  <Textarea
                    value={descAr}
                    onChange={(e) => setDescAr(e.target.value)}
                    className="border-border bg-background text-foreground"
                    rows={3}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full sm:w-auto">
                {t("ownerTournamentsPage.publish")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">{t("ownerTournamentsPage.listTitle")}</CardTitle>
            <CardDescription className="text-muted-foreground">{t("ownerTournamentsPage.listSubtitle")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {rows.length === 0 ? (
              <p className="text-sm text-muted-foreground">{t("ownerTournamentsPage.empty")}</p>
            ) : (
              rows.map(({ record, joined }) => {
                const name = record.name[language] || record.name.en
                const payState = bookings
                  .filter((b) => b.kind === "tournament" && b.tournament?.id === record.id)
                  .map((b) => b.status)
                const hasAwaiting = payState.some((s) => s === "awaiting_admin_approval" || s === "payment_submitted")
                return (
                  <div
                    key={record.id}
                    className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-foreground">{name}</p>
                      <p className="text-xs text-muted-foreground">
                        {joined}/{record.maxTeams} {t("common.teamsJoined")} · {record.entryFeePerTeam}{" "}
                        {t("common.egp")}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="outline" className="border-border text-muted-foreground">
                          {record.status === "ended"
                            ? t("ownerTournamentsPage.ended")
                            : joined >= record.maxTeams
                            ? t("tournaments.full")
                            : t("tournaments.open")}
                        </Badge>
                        {hasAwaiting ? (
                          <Badge className="bg-amber-500/20 text-amber-100">{t("ownerTournamentsPage.badgePayments")}</Badge>
                        ) : null}
                      </div>
                    </div>
                    {record.status === "active" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-border text-foreground hover:bg-muted"
                        onClick={() => setEndingTournament(record.id)}
                      >
                        {t("ownerTournamentsPage.endTournament")}
                      </Button>
                    )}
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={!!endingTournament} onOpenChange={() => setEndingTournament(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("ownerTournamentsPage.confirmEndTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{t("ownerTournamentsPage.confirmEndDesc")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("ownerTournamentsPage.cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={() => endingTournament && handleEndTournament(endingTournament)}>
              {t("ownerTournamentsPage.confirmEnd")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

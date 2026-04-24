"use client"

import { useMemo } from "react"
import { format, parseISO, isAfter, isBefore, startOfToday } from "date-fns"
import { CalendarClock, CheckCircle2, ListChecks, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { useAppTranslations } from "@/hooks/use-app-translations"
import { useOwnerBookings } from "@/hooks/use-owner-bookings"
import type { Booking } from "@/lib/types/booking"

type TranslateFn = (
  key: string,
  params?: Record<string, string | number | boolean | null | undefined>
) => string

function playerLabel(booking: Booking, t: TranslateFn) {
  const fromBooking = booking.playerDisplayName?.trim()
  if (fromBooking) return fromBooking
  const fromPayment = booking.payment?.payerName?.trim()
  if (fromPayment) return fromPayment
  return t("ownerBookings.unknownPlayer")
}

function paymentMethodLabel(method: Booking["paymentMethod"], t: TranslateFn) {
  if (method === "vodafone") return t("ownerOperations.methodVodafone")
  if (method === "instapay") return t("ownerOperations.methodInstapay")
  return t("ownerOperations.methodUnknown")
}

export default function OwnerOperationsPage() {
  const { t, hasHydrated } = useAppTranslations()
  const { playgroundBookingsForOwner, markBookingPlayed, hasHydrated: bookingsReady } = useOwnerBookings()

  const todayStr = format(startOfToday(), "yyyy-MM-dd")

  const { today, upcoming, backlog, completed } = useMemo(() => {
    const todayList: Booking[] = []
    const upcomingList: Booking[] = []
    const backlogList: Booking[] = []
    const completedList: Booking[] = []

    for (const b of playgroundBookingsForOwner) {
      if (b.kind !== "playground" || !b.playground) continue
      if (b.status !== "confirmed") continue
      const d = b.playground.date
      let parsed: Date
      try {
        parsed = parseISO(d)
      } catch {
        continue
      }
      if (b.playedAt) {
        completedList.push(b)
        continue
      }
      if (d === todayStr) {
        todayList.push(b)
      } else if (isAfter(parsed, startOfToday())) {
        upcomingList.push(b)
      } else if (isBefore(parsed, startOfToday())) {
        backlogList.push(b)
      }
    }

    const sortDesc = (a: Booking, b: Booking) => b.createdAt - a.createdAt
    todayList.sort(sortDesc)
    upcomingList.sort(sortDesc)
    backlogList.sort(sortDesc)
    completedList.sort(sortDesc)

    return { today: todayList, upcoming: upcomingList, backlog: backlogList, completed: completedList }
  }, [playgroundBookingsForOwner, todayStr])

  if (!hasHydrated || !bookingsReady) return null

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground md:text-3xl">{t("ownerOperations.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("ownerOperations.subtitle")}</p>
      </div>

      <OpsSection
        icon={CalendarClock}
        title={t("ownerOperations.sectionToday")}
        description={t("ownerOperations.sectionTodayDesc")}
        empty={t("ownerOperations.emptyToday")}
        bookings={today}
        t={t}
        markBookingPlayed={markBookingPlayed}
      />

      <OpsSection
        icon={ListChecks}
        title={t("ownerOperations.sectionUpcoming")}
        description={t("ownerOperations.sectionUpcomingDesc")}
        empty={t("ownerOperations.emptyUpcoming")}
        bookings={upcoming}
        t={t}
        markBookingPlayed={markBookingPlayed}
      />

      <OpsSection
        icon={ListChecks}
        title={t("ownerOperations.sectionBacklog")}
        description={t("ownerOperations.sectionBacklogDesc")}
        empty={t("ownerOperations.emptyBacklog")}
        bookings={backlog}
        t={t}
        markBookingPlayed={markBookingPlayed}
        tone="amber"
      />

      <OpsSection
        icon={CheckCircle2}
        title={t("ownerOperations.sectionCompleted")}
        description={t("ownerOperations.sectionCompletedDesc")}
        empty={t("ownerOperations.emptyCompleted")}
        bookings={completed}
        t={t}
        markBookingPlayed={markBookingPlayed}
        readOnly
      />
    </div>
  )
}

function OpsSection({
  icon: Icon,
  title,
  description,
  empty,
  bookings,
  t,
  markBookingPlayed,
  readOnly,
  tone,
}: {
  icon: typeof CalendarClock
  title: string
  description: string
  empty: string
  bookings: Booking[]
  t: TranslateFn
  markBookingPlayed: (id: string) => void
  readOnly?: boolean
  tone?: "amber"
}) {
  return (
    <Card className="border-border bg-card text-card-foreground">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-foreground">
          <Icon className={`h-5 w-5 ${tone === "amber" ? "text-amber-600" : "text-primary"}`} />
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {bookings.length === 0 ? (
          <p className="text-sm text-muted-foreground">{empty}</p>
        ) : (
          bookings.map((booking) => {
            if (booking.kind !== "playground" || !booking.playground) return null
            const pg = booking.playground
            return (
              <div
                key={booking.id}
                className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-foreground">{pg.name.en || pg.name.ar}</span>
                    <Badge variant="outline" className="border-border text-muted-foreground">
                      {t("bookings.statusConfirmed")}
                    </Badge>
                    {booking.playedAt ? (
                      <Badge className="bg-emerald-600/20 text-emerald-700">{t("ownerOperations.playedBadge")}</Badge>
                    ) : null}
                  </div>
                  <p className="text-muted-foreground">
                    {pg.dateLabel} · {pg.slots}
                  </p>
                  <p className="text-foreground">
                    <span className="text-muted-foreground">{t("ownerBookings.columnsPlayer")}:</span>{" "}
                    {playerLabel(booking, t)}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" />
                      {booking.playerPhone?.trim() || t("ownerOperations.phoneMissing")}
                    </span>
                    <span>{paymentMethodLabel(booking.paymentMethod, t)}</span>
                    <span className="font-mono text-primary">
                      {pg.total} {t("common.egp")}
                    </span>
                  </div>
                </div>
                {!readOnly && !booking.playedAt ? (
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-200">
                    <Checkbox
                      onCheckedChange={(v) => {
                        if (v === true) markBookingPlayed(booking.id)
                      }}
                    />
                    {t("ownerOperations.markPlayed")}
                  </label>
                ) : readOnly && booking.playedAt ? (
                  <p className="text-xs text-slate-500">
                    {t("ownerOperations.playedAt", {
                      time: new Date(booking.playedAt).toLocaleString(),
                    })}
                  </p>
                ) : null}
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}

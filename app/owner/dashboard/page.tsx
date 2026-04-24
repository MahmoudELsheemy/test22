"use client"

import { useMemo } from "react"
import { BellRing, CalendarClock, CircleAlert } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppTranslations } from "@/hooks/use-app-translations"
import { ActionCenterList } from "@/features/backoffice/shared/components/action-center-list"
import { DataTableShell } from "@/features/backoffice/shared/components/data-table-shell"
import { EmptyState } from "@/features/backoffice/shared/components/empty-state"
import { LoadingState } from "@/features/backoffice/shared/components/loading-state"
import { StatsCard } from "@/features/backoffice/shared/components/stats-card"
import { useOwnerBookings } from "@/features/backoffice/owner/hooks/use-owner-bookings"
import { useOwnerOverview } from "@/features/backoffice/owner/hooks/use-owner-overview"

function PageHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold text-foreground md:text-3xl">
        {title}
      </h1>
      <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

function formatDateTimeRange(startTime: string, endTime: string) {
  const start = new Date(startTime)
  const end = new Date(endTime)

  return `${start.toLocaleDateString()} - ${start.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })} - ${end.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`
}

function isUpcomingVisibleStatus(status?: string) {
  if (!status) return false

  return status !== "completed" && status !== "cancelled" && status !== "expired_hold"
}

export default function OwnerOverviewPage() {
  const overview = useOwnerOverview()
  const bookings = useOwnerBookings()
  const { t } = useAppTranslations()

  const upcomingBookings = useMemo(() => {
    const now = Date.now()

    return bookings.data
      .filter((booking) => new Date(booking.startTime).getTime() > now && isUpcomingVisibleStatus(booking.bookingStatus))
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
      .slice(0, 5)
  }, [bookings.data])

  const actionCenterItems = useMemo(() => {
    const items = []

    if (overview.data.pendingPaymentReviews > 0) {
      items.push({
        id: "owner-alert-payments",
        type: "slow_review" as const,
        title: t("ownerOverview.alertPaymentsTitle"),
        description: `${overview.data.pendingPaymentReviews} ${t("ownerOverview.alertPaymentsDesc")}`,
        severity: "high" as const,
        status: "open" as const,
        relatedEntityLabel: "Owner operations queue",
        createdAt: new Date().toISOString(),
      })
    }

    if (overview.data.noShowCandidates > 0) {
      items.push({
        id: "owner-alert-no-show",
        type: "anomaly" as const,
        title: t("ownerOverview.alertNoShowTitle"),
        description: `${overview.data.noShowCandidates} ${t("ownerOverview.alertNoShowDesc")}`,
        severity: "medium" as const,
        status: "open" as const,
        relatedEntityLabel: "Attendance desk",
        createdAt: new Date().toISOString(),
      })
    }

    if (overview.data.tournamentsInProgress > 0) {
      items.push({
        id: "owner-alert-tournaments",
        type: "anomaly" as const,
        title: t("ownerOverview.alertTournamentsTitle"),
        description: `${overview.data.tournamentsInProgress} ${t("ownerOverview.alertTournamentsDesc")}`,
        severity: "low" as const,
        status: "acknowledged" as const,
        relatedEntityLabel: "Tournament desk",
        createdAt: new Date().toISOString(),
      })
    }

    return items
  }, [overview.data, t])

  const statCards = [
    {
      title: t("ownerOverview.statBookingsToday"),
      value: overview.data.bookingsToday,
    },
    {
      title: t("ownerOverview.statConfirmedToday"),
      value: overview.data.confirmedToday,
    },
    {
      title: t("ownerOverview.statPendingReviews"),
      value: overview.data.pendingPaymentReviews,
    },
    {
      title: t("ownerOverview.statRevenueToday"),
      value: `${overview.data.revenueToday.toLocaleString()} EGP`,
    },
    {
      title: t("ownerOverview.statUtilizationRate"),
      value: `${overview.data.utilizationRate}%`,
    },
  ]

  const columns = [
    {
      key: "bookingCode",
      header: t("ownerOverview.booking"),
      render: (booking: (typeof upcomingBookings)[number]) => (
        <div className="space-y-1">
          <div className="font-medium text-foreground">
            {booking.bookingCode}
          </div>
          <div className="text-xs text-muted-foreground">
            {booking.fieldName}
          </div>
        </div>
      ),
    },
    {
      key: "customer",
      header: t("ownerOverview.playerTeam"),
      render: (booking: (typeof upcomingBookings)[number]) => (
        <div className="space-y-1">
          <div className="text-sm text-foreground">{booking.customerName}</div>
          <div className="text-xs text-muted-foreground">
            {booking.customerType}
          </div>
        </div>
      ),
    },
    {
      key: "time",
      header: t("ownerOverview.schedule"),
      render: (booking: (typeof upcomingBookings)[number]) => (
        <div className="text-sm text-muted-foreground">
          {formatDateTimeRange(booking.startTime, booking.endTime)}
        </div>
      ),
    },
    {
      key: "amount",
      header: t("ownerOverview.amount"),
      render: (booking: (typeof upcomingBookings)[number]) => (
        <div className="text-sm font-medium text-foreground">
          {booking.amount.toLocaleString()} {booking.currency}
        </div>
      ),
    },
  ]

  const isLoading = overview.isLoading || bookings.isLoading
  const error = overview.error || bookings.error

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        title={t("ownerOverview.title")}
        description={t("ownerOverview.description")}
      />

      {isLoading ? (
        <LoadingState rows={6} />
      ) : error ? (
        <EmptyState
          icon={CircleAlert}
          title={t("ownerOverview.unableToLoad")}
          description={error}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {statCards.map((card) => (
              <StatsCard
                key={card.title}
                title={card.title}
                value={card.value}
              />
            ))}
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            {actionCenterItems.length === 0 ? (
              <EmptyState
                icon={BellRing}
                title={t("ownerOverview.noActionItems")}
                description={t("ownerOverview.noActionItemsDesc")}
              />
            ) : (
              <ActionCenterList
                title={t("ownerOverview.actionCenter")}
                items={actionCenterItems}
              />
            )}

            <Card className="border-border bg-card text-card-foreground">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-foreground">
                  <CalendarClock className="h-5 w-5 text-primary" />
                  {t("ownerOverview.upcomingBookings")}
                </CardTitle>
              </CardHeader>

              <CardContent>
                {upcomingBookings.length === 0 ? (
                  <EmptyState
                    icon={CalendarClock}
                    title={t("ownerOverview.noUpcomingBookings")}
                    description={t("ownerOverview.noUpcomingBookingsDesc")}
                  />
                ) : (
                  <DataTableShell
                    columns={columns}
                    rows={upcomingBookings}
                    getRowId={(booking) => booking.id}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

"use client"

import { useState } from "react"
import Image from "next/image"
import { Building2, CreditCard, Phone, UserRound, Upload, Camera } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { useAppTranslations } from "@/hooks/use-app-translations"
import { useOwnerProfile } from "@/hooks/use-owner-profile"

export default function OwnerProfilePage() {
  const { t, language, hasHydrated } = useAppTranslations()
  const { personal, venue, setPersonal, setVenue } = useOwnerProfile()

  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCoverFile(file)
      const url = URL.createObjectURL(file)
      setVenue({ coverImageUrl: url })
    }
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAvatarFile(file)
      const url = URL.createObjectURL(file)
      setVenue({ avatarUrl: url })
    }
  }

  if (!hasHydrated) return null

  const pgName = venue.playgroundName[language] || venue.playgroundName.en
  const loc = venue.location[language] || venue.location.en
  const about = venue.about[language] || venue.about.en

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
        <div className="relative h-44 w-full md:h-52">
          <Image src={venue.coverImageUrl} alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

          <Button
            variant="secondary"
            size="sm"
            className="absolute right-4 top-4 border-white/20 bg-white/20 text-white hover:bg-white/30"
            onClick={() => document.getElementById("cover-upload")?.click()}
            type="button"
          >
            <Upload className="mr-2 h-4 w-4" />
            {t("ownerProfilePage.changeCover")}
          </Button>

          <input
            id="cover-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCoverChange}
          />
        </div>

        <div className="relative flex flex-col gap-4 px-6 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="-mt-14 flex items-end gap-4">
            <div className="relative h-24 w-24 overflow-hidden rounded-2xl border-4 border-background bg-muted shadow-xl">
              <Image src={venue.avatarUrl} alt={personal.fullName} fill className="object-cover" />

              <Button
                variant="secondary"
                size="sm"
                className="absolute bottom-0 right-0 h-8 w-8 rounded-full border-white/20 bg-white/20 p-0 text-white hover:bg-white/30"
                onClick={() => document.getElementById("avatar-upload")?.click()}
                type="button"
              >
                <Camera className="h-4 w-4" />
              </Button>

              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>

            <div className="pb-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                {t("ownerProfilePage.kicker")}
              </p>
              <h1 className="text-2xl font-semibold text-foreground">{personal.fullName}</h1>
              <p className="text-sm text-muted-foreground">{pgName}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <UserRound className="h-5 w-5 text-primary" />
              {t("ownerProfilePage.ownerSection")}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {t("ownerProfilePage.ownerSectionDesc")}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-foreground">{t("ownerProfilePage.fullName")}</Label>
              <Input
                value={personal.fullName}
                onChange={(e) => setPersonal({ fullName: e.target.value })}
                className="border-border bg-background text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-foreground">{t("ownerProfilePage.email")}</Label>
              <Input
                type="email"
                value={personal.email}
                onChange={(e) => setPersonal({ email: e.target.value })}
                className="border-border bg-background text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-foreground">{t("ownerProfilePage.phone")}</Label>
              <Input
                value={personal.phone}
                onChange={(e) => setPersonal({ phone: e.target.value })}
                className="border-border bg-background text-foreground"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Building2 className="h-5 w-5 text-primary" />
              {t("ownerProfilePage.venueSection")}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {t("ownerProfilePage.venueSectionDesc")}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.playgroundNameEn")}</Label>
                <Input
                  value={venue.playgroundName.en}
                  onChange={(e) =>
                    setVenue({
                      playgroundName: {
                        ...venue.playgroundName,
                        en: e.target.value,
                      },
                    })
                  }
                  className="border-slate-700 bg-slate-950 text-slate-100"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.playgroundNameAr")}</Label>
                <Input
                  value={venue.playgroundName.ar}
                  onChange={(e) =>
                    setVenue({
                      playgroundName: {
                        ...venue.playgroundName,
                        ar: e.target.value,
                      },
                    })
                  }
                  className="border-slate-700 bg-slate-950 text-slate-100"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.locationEn")}</Label>
                <Input
                  value={venue.location.en}
                  onChange={(e) =>
                    setVenue({
                      location: {
                        ...venue.location,
                        en: e.target.value,
                      },
                    })
                  }
                  className="border-slate-700 bg-slate-950 text-slate-100"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.locationAr")}</Label>
                <Input
                  value={venue.location.ar}
                  onChange={(e) =>
                    setVenue({
                      location: {
                        ...venue.location,
                        ar: e.target.value,
                      },
                    })
                  }
                  className="border-slate-700 bg-slate-950 text-slate-100"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-slate-400">
                <Phone className="h-3.5 w-3.5" />
                {t("ownerProfilePage.venuePhone")}
              </Label>
              <Input
                value={venue.venuePhone}
                onChange={(e) => setVenue({ venuePhone: e.target.value })}
                className="border-slate-700 bg-slate-950 text-slate-100"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-slate-400">{t("ownerProfilePage.workingHours")}</Label>
              <Input
                value={venue.workingHours}
                onChange={(e) => setVenue({ workingHours: e.target.value })}
                className="border-slate-700 bg-slate-950 text-slate-100"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-slate-400">{t("ownerProfilePage.pitchTypes")}</Label>
              <Input
                value={venue.pitchTypes}
                onChange={(e) => setVenue({ pitchTypes: e.target.value })}
                className="border-slate-700 bg-slate-950 text-slate-100"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.aboutEn")}</Label>
                <Textarea
                  value={venue.about.en}
                  onChange={(e) =>
                    setVenue({
                      about: {
                        ...venue.about,
                        en: e.target.value,
                      },
                    })
                  }
                  className="border-slate-700 bg-slate-950 text-slate-100"
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.aboutAr")}</Label>
                <Textarea
                  value={venue.about.ar}
                  onChange={(e) =>
                    setVenue({
                      about: {
                        ...venue.about,
                        ar: e.target.value,
                      },
                    })
                  }
                  className="border-slate-700 bg-slate-950 text-slate-100"
                  rows={4}
                />
              </div>
            </div>

            <Separator className="bg-slate-800" />

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-slate-400">
                <CreditCard className="h-3.5 w-3.5" />
                {t("ownerProfilePage.paymentMethods")}
              </Label>
              <Textarea
                value={venue.paymentMethodsNote}
                onChange={(e) => setVenue({ paymentMethodsNote: e.target.value })}
                className="border-slate-700 bg-slate-950 text-slate-100"
                rows={3}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.coverUrl")}</Label>
                <Input
                  value={venue.coverImageUrl}
                  onChange={(e) => setVenue({ coverImageUrl: e.target.value })}
                  className="border-slate-700 bg-slate-950 text-slate-100"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-400">{t("ownerProfilePage.avatarUrl")}</Label>
                <Input
                  value={venue.avatarUrl}
                  onChange={(e) => setVenue({ avatarUrl: e.target.value })}
                  className="border-slate-700 bg-slate-950 text-slate-100"
                />
              </div>
            </div>

            <p className="text-xs text-slate-500">{t("ownerProfilePage.savedHint")}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-800 bg-slate-900/30">
        <CardHeader>
          <CardTitle className="text-white">{t("ownerProfilePage.previewTitle")}</CardTitle>
          <CardDescription className="text-slate-500">
            {t("ownerProfilePage.previewSubtitle")}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-2 text-sm text-slate-300">
          <p>
            <span className="text-slate-500">{t("ownerProfilePage.previewLocation")}:</span> {loc}
          </p>
          <p>
            <span className="text-slate-500">{t("ownerProfilePage.previewAbout")}:</span> {about}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
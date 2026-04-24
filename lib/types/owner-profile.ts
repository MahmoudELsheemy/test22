import type { LocalizedString } from "@/lib/types/common"

export type OwnerPersonalProfile = {
  fullName: string
  email: string
  phone: string
}

export type OwnerVenueProfile = {
  playgroundName: LocalizedString
  location: LocalizedString
  venuePhone: string
  paymentMethodsNote: string
  workingHours: string
  pitchTypes: string
  about: LocalizedString
  coverImageUrl: string
  avatarUrl: string
}

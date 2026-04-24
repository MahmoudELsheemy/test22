import type { EntityId } from "@/lib/types/common"

export type UserRole = "player" | "owner" | "admin"

/** Session shape expected from a future auth API (tokens omitted until backend exists). */
export type AuthSession = {
  userId: EntityId
  accountType: "player" | "owner"
  roles: UserRole[]
}

export type SignInRequestPayload = {
  email: string
  password: string
  accountType: "player" | "owner"
}

export type SignUpRequestPayload = {
  email: string
  password: string
  fullName: string
  accountType: "player" | "owner"
}

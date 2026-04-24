import { useAuthSessionStore } from "@/lib/auth-session-store"
import { useUserStore } from "@/lib/user-store"
import type { UserProfile } from "@/lib/types/user"
import { mockDelay } from "@/lib/services/mock-delay"
import type { AuthSession, SignInRequestPayload, SignUpRequestPayload } from "@/lib/types/auth"

/** Stable id for API mapping until real auth issues JWT-backed user ids. */
export const PLACEHOLDER_AUTH_USER_ID = "demo-user-1"

function deriveDisplayNameFromEmail(email: string): string {
  const handle = email.split("@")[0]?.trim()
  if (!handle) return "Player"
  return handle
    .split(/[._-]/g)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function buildSession(accountType: "player" | "owner"): AuthSession {
  const roles: AuthSession["roles"] = accountType === "owner" ? ["owner"] : ["player"]
  return {
    userId: PLACEHOLDER_AUTH_USER_ID,
    accountType,
    roles,
  }
}

export async function signIn(payload: SignInRequestPayload): Promise<AuthSession> {
  await mockDelay(80)

  const fallbackName = payload.accountType === "owner" ? "Owner Account" : deriveDisplayNameFromEmail(payload.email)

  useUserStore.getState().updateUser({
    email: payload.email,
    fullName: fallbackName,
    username: fallbackName.toLowerCase().replace(/\s+/g, "_"),
  })

  const session = buildSession(payload.accountType)
  useAuthSessionStore.getState().setSession(session)
  return session
}

export async function signUp(payload: SignUpRequestPayload): Promise<AuthSession | null> {
  await mockDelay(100)

  const normalizedName = payload.fullName.trim() || deriveDisplayNameFromEmail(payload.email)
  useUserStore.getState().updateUser({
    fullName: normalizedName,
    email: payload.email,
    username: normalizedName.toLowerCase().replace(/\s+/g, "_"),
  })

  if (payload.accountType === "owner") {
    return null
  }

  const session = buildSession("player")
  useAuthSessionStore.getState().setSession(session)
  return session
}

export async function signOut(): Promise<void> {
  await mockDelay(40)
  useAuthSessionStore.getState().clearSession()
}

function profileFromStore(): UserProfile {
  const u = useUserStore.getState().user
  return {
    id: PLACEHOLDER_AUTH_USER_ID,
    fullName: u.fullName,
    username: u.username,
    email: u.email,
    phoneNumber: u.phoneNumber,
    position: u.position,
    points: u.points,
    avatarUrl: u.avatar || null,
  }
}

export async function getCurrentUserProfile(): Promise<UserProfile> {
  await mockDelay(40)
  return profileFromStore()
}

export async function updateCurrentUserProfile(
  patch: Partial<Pick<UserProfile, "fullName" | "username" | "email" | "phoneNumber" | "position" | "avatarUrl">>,
): Promise<UserProfile> {
  await mockDelay(60)
  useUserStore.getState().updateUser({
    fullName: patch.fullName,
    username: patch.username,
    email: patch.email,
    phoneNumber: patch.phoneNumber,
    position: patch.position,
    avatar: patch.avatarUrl ?? undefined,
  })
  return profileFromStore()
}

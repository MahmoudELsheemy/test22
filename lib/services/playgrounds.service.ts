import { repositoryListPlaygroundBookingSlotDefinitions } from "@/lib/repositories/local/booking-slots.repository"
import {
  repositoryGetPlaygroundById,
  repositoryListPlaygrounds,
} from "@/lib/repositories/local/playgrounds.catalog.repository"
import type { PlaygroundBookingSlotDefinition } from "@/lib/types/playground-booking"
import type { Playground, PlaygroundListQuery } from "@/lib/types/playground"
import { mockDelay } from "@/lib/services/mock-delay"

export async function listPlaygrounds(query?: PlaygroundListQuery): Promise<Playground[]> {
  await mockDelay()
  return repositoryListPlaygrounds(query)
}

export async function getPlaygroundById(id: string): Promise<Playground | null> {
  await mockDelay(80)
  return repositoryGetPlaygroundById(id)
}

/** Slot grid for the booking wizard; replace with availability API later. */
export async function listPlaygroundBookingSlotDefinitions(): Promise<PlaygroundBookingSlotDefinition[]> {
  await mockDelay(0)
  return repositoryListPlaygroundBookingSlotDefinitions()
}

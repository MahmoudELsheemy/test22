import { DEMO_PLAYGROUNDS } from "@/lib/data/demo/playgrounds.catalog"
import type { Playground, PlaygroundListQuery } from "@/lib/types/playground"

/** Local catalog source; replace with HTTP client when API is ready. */
export function repositoryListPlaygrounds(_query?: PlaygroundListQuery): Playground[] {
  return DEMO_PLAYGROUNDS
}

export function repositoryGetPlaygroundById(id: string): Playground | null {
  return DEMO_PLAYGROUNDS.find((p) => p.id === id) ?? null
}

export function repositoryListPlaygroundCatalogIds(): string[] {
  return DEMO_PLAYGROUNDS.map((p) => p.id)
}

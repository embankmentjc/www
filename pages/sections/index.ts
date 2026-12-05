// Every page's linkable sections (`<page>.json`). `Page` names the one in view in `?s=<id>` (`use-prms/sections`), the
// Worker stamps that section's title / description / card into the static page for link unfurlers
// (`functions/_lib/sectionOg.ts`), and `scripts/section-og.py` renders the cards (`/images/og/<key>/<id>.jpg`).
// `sections.test.tsx` keeps each registry equal to its page's anchors.
import home from "./home.json"
import about from "./about.json"
import vision from "./vision.json"
import news from "./news.json"
import involved from "./involved.json"
import events2026 from "./2026-events.json"
import events2025 from "./2025-events.json"
import events2024 from "./2024-events.json"
import mcnairEcoArt from "./mcnair-eco-art.json"
import newsletter from "./newsletter.json"
import ogTest from "./og-test.json"

export type Section = {
  id: string
  title: string
  desc: string
  /** Source image for the section's OG card; the page's `img` when unset */
  img?: string
  /** Other ids (retired anchors, auto-generated heading slugs) that resolve to this section */
  aliases?: string[]
}

export type PageSectionsJson = {
  path: string
  /** Card eyebrow: "THE EMBANKMENT · <label>" */
  label: string
  /** Fallback card image */
  img: string
  /** Fallback card images, taken in turn by the sections without one (`scripts/section-og.py`); `img` when unset */
  pool?: string[]
  sections: Section[]
}

export type PageSections = PageSectionsJson & {
  /** Card directory under `/images/og/` */
  key: string
  ids: string[]
  aliases: Record<string, string>
}

export const SECTION_KEY = "s"

/** Card directory (`/images/og/<key>/`) → registry, in nav order (`/og-test` lists them so). */
const registries: Record<string, PageSectionsJson> = {
  home,
  about,
  vision,
  news,
  involved,
  "2026-events": events2026,
  "2025-events": events2025,
  "2024-events": events2024,
  "mcnair-eco-art": mcnairEcoArt,
  newsletter,
  "og-test": ogTest,
}

export const sectionPages: PageSections[] = Object.entries(registries).map(([key, page]) => ({
  ...page,
  key,
  ids: page.sections.map(s => s.id),
  aliases: Object.fromEntries(page.sections.flatMap(s => (s.aliases ?? []).map(a => [a, s.id]))),
}))

const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/"

/** The registry for `pathname` (trailing slash optional), if that page has one. */
export function pageSections(pathname: string): PageSections | undefined {
  const path = normalize(pathname)
  return sectionPages.find(p => p.path === path)
}

export const sectionOgImage = (page: PageSections, id: string) => `/images/og/${page.key}/${id}.jpg`

/** A section's shareable link, relative to the site root. */
export const sectionHref = (page: PageSections, id: string) => `${page.path}?${SECTION_KEY}=${id}`

/** `href` (resolved against `base`) as a section link (`<path>?s=<id>`), when it's a same-origin `#id` link naming a
 * section (or alias) of a page with sections; else null. */
export function sectionLink(href: string, base: string): string | null {
  const url = new URL(href, base)
  if (url.origin !== new URL(base).origin || !url.hash) return null
  const page = pageSections(url.pathname)
  if (!page) return null
  const frag = decodeURIComponent(url.hash.slice(1))
  const id = page.aliases[frag] ?? frag
  return page.ids.includes(id) ? sectionHref(page, id) : null
}

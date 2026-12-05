// @vitest-environment jsdom
// `pnpm sections:sync <key|path>…` (`all` for every page with anchors): re-render each page and rewrite its registry
// (`<key>.json`) in page order. Existing entries are kept as curated; new anchors get drafted entries (title, first
// paragraph, first image) to curate; entries whose anchor is gone are dropped. Skipped unless `SECTIONS_SYNC` is set.
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { it } from "vitest"
import { anchors, type Anchor } from "./anchors"
import type { PageSectionsJson, Section } from "./index"
import { renderPage } from "./render"
import { ROUTES } from "./routes"

const DIR = resolve(__dirname)
const MAX_DESC = 200

const keyOf = (path: string) => (path === "/" ? "home" : path.slice(1))

/** `s` cut to its first sentences within `MAX_DESC` characters, else at a word with an ellipsis. */
export function clip(s: string): string {
    if (s.length <= MAX_DESC) return s
    const sentences = s.match(/[^.!?]+[.!?]+(\s|$)/g) ?? []
    let out = ""
    for (const sentence of sentences) {
        if ((out + sentence).trim().length > MAX_DESC) break
        out += sentence
    }
    if (out.trim()) return out.trim()
    return `${s.slice(0, MAX_DESC).replace(/\s+\S*$/, "")}…`
}

const draft = ({ id, title, desc, img }: Anchor): Section => ({ id, title, desc: clip(desc), ...(img ? { img } : {}) })

const val = (v: unknown) => (Array.isArray(v) ? `[${v.map(x => JSON.stringify(x)).join(", ")}]` : JSON.stringify(v))
const entries = (o: object) => Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${val(v)}`)

/** A registry as JSON, one section per line (as `json.dumps` would space it). */
export function format({ sections, ...page }: PageSectionsJson): string {
    const head = entries(page).map(e => `  ${e}`)
    const rows = sections.map(s => `    { ${entries(s).join(", ")} }`)
    return `{\n${head.join(",\n")},\n  "sections": [\n${rows.join(",\n")}\n  ]\n}\n`
}

function sync(path: string) {
    const key = keyOf(path)
    const file = resolve(DIR, `${key}.json`)
    const found = anchors(renderPage(path))
    const prev: PageSectionsJson | null = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null
    if (!prev && !found.length) return
    const byId = new Map((prev?.sections ?? []).map(s => [s.id, s]))
    const aliased = new Set((prev?.sections ?? []).flatMap(s => s.aliases ?? []))
    const sections = found.filter(a => !aliased.has(a.id)).map(a => byId.get(a.id) ?? draft(a))
    const dropped = [...byId.keys()].filter(id => !sections.some(s => s.id === id))
    const drafted = sections.filter(s => !byId.has(s.id)).map(s => s.id)
    const page: PageSectionsJson = prev
        ? { ...prev, sections }
        : { path, label: key, img: found.find(a => a.img)?.img ?? "/images/NEWS-BANNER.jpg", sections }
    writeFileSync(file, format(page))
    console.log(`${key}.json: ${sections.length} sections${drafted.length ? `, drafted ${drafted.join(" ")}` : ""}${dropped.length ? `, dropped ${dropped.join(" ")}` : ""}`)
}

const targets = (process.env.SECTIONS_SYNC ?? "").split(/[\s,]+/).filter(Boolean)

it.skipIf(!targets.length)("syncs section registries", () => {
    const paths = targets.includes("all") ? ROUTES : targets.map(t => (t.startsWith("/") ? t : t === "home" ? "/" : `/${t}`))
    for (const path of paths) sync(path)
})

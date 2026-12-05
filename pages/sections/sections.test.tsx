// @vitest-environment jsdom
// Keeps section links complete: every anchor on every page is a registered section (or an alias of one), in page order,
// with a card, and the Worker runs on the page to stamp it. `pnpm sections:sync <page>` rewrites a registry from its
// page; `pnpm og:sections` renders the cards.
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { anchors } from "./anchors"
import { pageSections, sectionLink, sectionOgImage, sectionPages } from "./index"
import { renderPage } from "./render"
import { ROUTES } from "./routes"

const ROOT = resolve(__dirname, "../..")
const pub = (path: string) => resolve(ROOT, "public", path.replace(/^\//, ""))

describe("every page's anchors", () => {
    it.each(ROUTES)("%s: are unique, and registered in page order", path => {
        const ids = anchors(renderPage(path)).map(a => a.id)
        const page = pageSections(path)
        expect({ dupes: ids.filter((id, i) => ids.indexOf(id) !== i), ids: ids.filter(id => !page?.aliases[id]) })
            .toEqual({ dupes: [], ids: page?.ids ?? [] })
    })
})

describe("registries", () => {
    it("are for routed pages", () => {
        expect(sectionPages.map(p => p.path).filter(p => !ROUTES.includes(p))).toEqual([])
    })

    it("name images that exist", () => {
        const missing = sectionPages.flatMap(p => [p.img, ...(p.pool ?? []), ...p.sections.flatMap(s => (s.img ? [s.img] : []))])
            .filter(img => !existsSync(pub(img)))
        expect(missing).toEqual([])
    })

    it.each(sectionPages.map(p => [p.key, p] as const))("%s: has exactly one card per section", (key, page) => {
        const cards = readdirSync(pub(`/images/og/${key}`)).sort()
        expect(cards).toEqual(page.ids.map(id => sectionOgImage(page, id).split("/").pop()).sort())
    })

    it("run the Worker first on their pages (`wrangler.jsonc`)", () => {
        const wrangler = JSON.parse(readFileSync(resolve(ROOT, "wrangler.jsonc"), "utf8").replace(/^\s*\/\/.*$/gm, ""))
        const first: string[] = wrangler.assets.run_worker_first
        const want = sectionPages.flatMap(p => (p.path === "/" ? ["/"] : [p.path, `${p.path}/`]))
        expect(want.filter(p => !first.includes(p))).toEqual([])
    })
})

describe("sectionLink", () => {
    const base = "https://embankment.org/vision/?s=light-touch"
    it("rewrites `#id` links to known sections (or aliases) as `?s=` links, on this page or another", () => {
        expect([
            sectionLink("#phase-1", base),
            sectionLink("/vision#vision", base),
            sectionLink("/vision/#vision-section-vision", base),
            sectionLink("/#home-section-mission", base),
            sectionLink("https://embankment.org/about#history", base),
        ]).toEqual(["/vision?s=phase-1", "/vision?s=vision", "/vision?s=vision", "/?s=goals", "/about?s=history"])
    })

    it("leaves other links alone", () => {
        expect([
            sectionLink("#nope", base),
            sectionLink("/vision", base),
            sectionLink("/now#anything", base),
            sectionLink("https://example.com/vision#vision", base),
            sectionLink("mailto:embankmentjc@gmail.com", base),
        ]).toEqual([null, null, null, null, null])
    })
})

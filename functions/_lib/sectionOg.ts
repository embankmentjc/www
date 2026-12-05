// Per-section unfurl meta for `<page>?s=<id>`: crawlers never run the React section spy, so the edge rewrites the
// static page's title / description / og:image to name the linked section (`pages/sections/`).
import { pageSections, SECTION_KEY, sectionOgImage } from "../../pages/sections"

export type SectionMeta = { title: string; desc: string; image: string; url: string }

/** `url`'s section meta, or null when its page has no sections or `?s=` names no (known) section. Aliases resolve to
 * their canonical section. */
export function sectionMeta(url: URL): SectionMeta | null {
    const page = pageSections(url.pathname)
    const raw = url.searchParams.get(SECTION_KEY)
    if (!page || !raw) return null
    const id = page.aliases[raw] ?? raw
    const s = page.sections.find(s => s.id === id)
    if (!s) return null
    const link = new URL(url.pathname, url.origin)
    link.searchParams.set(SECTION_KEY, s.id)
    return {
        title: `${s.title} - The Embankment`,
        desc: s.desc,
        image: new URL(sectionOgImage(page, s.id), url.origin).toString(),
        url: link.toString(),
    }
}

/** `html` with its title and `og:*` / `twitter:*` / description meta rewritten to `meta`. */
export function stampMeta(html: Response, meta: SectionMeta): Response {
    return new HTMLRewriter()
        .on("meta", {
            element(el) {
                const key = el.getAttribute("property") ?? el.getAttribute("name")
                const value =
                    key === "og:title" || key === "twitter:title" ? meta.title
                    : key === "og:description" || key === "twitter:description" || key === "description" ? meta.desc
                    : key === "og:image" || key === "twitter:image" ? meta.image
                    : key === "og:url" || key === "twitter:url" ? meta.url
                    : null
                if (value) el.setAttribute("content", value)
            },
        })
        .on("title", {
            element(el) {
                el.setInnerContent(meta.title)
            },
        })
        .transform(html)
}

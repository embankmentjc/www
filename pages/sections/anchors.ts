/** A link target on a rendered page, with what a card for it would start from (`sync.test.tsx` drafts registry
 * entries from these). */
export type Anchor = { id: string; title: string; desc: string; img?: string }

/** Link targets: the empty, absolutely positioned anchor spans (`@rdub/base/heading`, `Banner`, `GradientHeader`, news
 * items), `<section id>`s, and `<a id>`s. Other ids (form fields, SVG gradients, sponsor tiers) aren't sections. */
export const ANCHOR_SELECTOR = "span[id]:empty, section[id], a[id]"

const HEADING = "h1, h2, h3, h4, h5, h6"
const text = (el: Element | null | undefined) => (el?.textContent ?? "").replace(/\s+/g, " ").trim()
const level = (h: Element) => Number(h.tagName[1])

/** The elements after heading `h`, up to the next heading at its level or above: its own content. */
function ownContent(h: Element): Element[] {
    const out: Element[] = []
    for (let n = h.nextElementSibling; n && !(n.matches(HEADING) && level(n) <= level(h)); n = n.nextElementSibling) out.push(n)
    return out
}

/** `el`'s heading: its parent heading (anchor spans), its own text (`<a id>`), the first heading in its section, or
 * the first heading in the element after its parent (a news item's article follows its date). */
function headingOf(el: Element): Element | null {
    if (el.parentElement?.matches(HEADING)) return el.parentElement
    if (el.tagName === "A") return el
    if (el.tagName === "SECTION") return el.querySelector(HEADING)
    return el.parentElement?.querySelector(HEADING) ?? el.parentElement?.nextElementSibling?.querySelector(HEADING) ?? null
}

/** Where `el`'s content lives, nearest first: the heading's own content, its block, the article after `el`'s
 * parent, its section (when it's `el`'s alone). */
function scopes(el: Element, heading: Element | null): Element[][] {
    const one = (e: Element | null | undefined) => (e ? [e] : [])
    return [
        heading && heading.tagName !== "A" ? ownContent(heading) : [],
        one(heading?.parentElement),
        one(el.parentElement?.nextElementSibling),
        one(ownSection(el)),
    ].filter(s => s.length)
}

/** `el`'s section, when no other anchor shares it (a news list's section holds every item). */
function ownSection(el: Element): Element | null {
    const section = el.tagName === "SECTION" ? el : el.closest("section")
    return section && section.querySelectorAll(ANCHOR_SELECTOR).length <= (section.id ? 2 : 1) ? section : null
}

/** A content image: not an author avatar, favicon, or tracking pixel. */
const contentImg = (img: Element) => !img.closest(".post-author") && !/\.(ico|gif)$/.test(img.getAttribute("src") ?? "")

/** The first truthy `pick` over `items`. */
function within<E, T>(items: E[], pick: (e: E) => T | undefined): T | undefined {
    for (const e of items) {
        const v = pick(e)
        if (v) return v
    }
}

function descIn(els: Element[]): string {
    const para = within(els, e => [e, ...e.querySelectorAll("p")].find(p => p.tagName === "P" && text(p).length > 40))
    if (para) return text(para)
    return text(within(els, e => (e.matches(".post-body, [class*=description]") ? e : e.querySelector(".post-body, [class*=description]") ?? undefined)))
}

/** `root`'s anchors, in document order. */
export function anchors(root: ParentNode): Anchor[] {
    return [...root.querySelectorAll(ANCHOR_SELECTOR)].map(el => {
        const heading = headingOf(el)
        const candidates = scopes(el, heading)
        const desc = within(candidates, descIn) ?? ""
        const img = within(candidates, els => within(els, e => [e, ...e.querySelectorAll("img")].find(i => i.tagName === "IMG" && contentImg(i))))
        return { id: el.id, title: text(heading), desc, img: img?.getAttribute("src") ?? undefined }
    })
}

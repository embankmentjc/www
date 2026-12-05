# Section links and previews across the site

Generalize `/vision`'s per-section links (`?s=<id>`, scroll spy, Worker-stamped unfurl meta, pre-rendered OG cards) to every page with sections, with short slugs and a test that keeps coverage complete.

## Pieces

- **Registry** `pages/sections/<page>.json`: `{ path, label, img, pool?, sections: [{ id, title, img?, desc, aliases? }] }`. `label` is the card eyebrow ("THE EMBANKMENT · <label>"), `img` the fallback card image. `pages/sections/index.ts` loads them all (app, Worker, `/og-test`); `scripts/section-og.py` reads the JSON directly. `pnpm sections:sync <key>` rewrites a registry from its rendered page (keeping curated entries, drafting new ones). Imageless sections take the page's `pool` in turn.
- **Spy**: `Page` runs `useSectionSpy` for its path's registry (`?s=<id>`, aliases adopt old `#ids`); `ScrollToHash` skips pages that have one.
- **Worker**: any registered path, `GET` with a known `?s=`, gets its title / description / `og:image` / `og:url` stamped (`functions/_lib/sectionOg.ts`). `run_worker_first` lists the registered paths.
- **Cards**: `scripts/section-og.py` → `public/images/og/<key>/<id>.jpg` (`og/home/` for `/`), re-rendering only stale cards.
- **Index**: `/og-test` lists every page's cards, grouped by page; each group is a section (`/og-test?s=<key>`).
- **Completeness test**: render every routed page (vitest, jsdom) and require its anchors (empty `span[id]` anchor spans, `section[id]`, `a[id]`) to be unique and equal its registry ids in order, aliases aside; plus a card per section, existing images, and `run_worker_first` coverage.

## Slugs

Short ids replace the `home-section-*` / `about-section-*` ones; the old ids stay as aliases so existing links keep working.

## Status

- [x] Registry + Worker + spy + cards + `/og-test`, generalized from `/vision`
- [x] Pages: home, about, vision, news, involved, 2024–2026 events, mcnair-eco-art (anchors added), newsletter, and `/og-test` itself (one section per page group); 143 sections. `/now`, `/bot-drawing`, `/embankment-on-my-mind` are single-section pages; `/mayoral-2025` (a past event's page) has no anchors
- [x] Completeness test (`pages/sections/sections.test.tsx`), and `pnpm sections:sync` to draft registries from rendered pages
- [x] Verified locally
- [x] Deployed (2026-12-05)

## Later

The same pattern lives in disky (`site/functions/_lib/unfurl.ts`, `site/src/homeSections.ts`, `@disk-tree/pages-kit/og`); `use-prms/sections` is the only shared piece so far. Candidate for extraction: registry types, `sectionMeta` / `stampMeta`, the completeness check.

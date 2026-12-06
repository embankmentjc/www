/**
 * Worker entry: static assets (`out-cf`) plus the few dynamic routes. `run_worker_first` in `wrangler.jsonc` sends
 * only these paths here; everything else is served straight from assets.
 */

import type { CcEnv } from "./_lib/cc"
import { handleSignup, type SignupEnv } from "./_lib/signup"
import { sectionMeta, stampMeta } from "./_lib/sectionOg"
import { pageSections } from "../pages/sections"
import { handleIntakeEmail, type IntakeEnv } from "./api/intake/email"

type Env = CcEnv & SignupEnv & IntakeEnv & { ASSETS: Fetcher }

export default {
    async fetch(request, env): Promise<Response> {
        const url = new URL(request.url)
        switch (url.pathname) {
            case "/api/signup":
                return handleSignup(request, env)
            case "/api/intake/email":
                return handleIntakeEmail(request, env)
        }
        if (pageSections(url.pathname)) return sections(request, env)
        return env.ASSETS.fetch(request)
    },
} satisfies ExportedHandler<Env>

/** `<page>?s=<id>`: stamp the linked section's title / description / og:image into the static page. */
async function sections(request: Request, env: Env): Promise<Response> {
    const res = await env.ASSETS.fetch(request)
    const meta = request.method === "GET" ? sectionMeta(new URL(request.url)) : null
    if (!meta || !(res.headers.get("content-type") ?? "").startsWith("text/html")) return res
    return stampMeta(res, meta)
}

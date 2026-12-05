import { renderToStaticMarkup } from "react-dom/server"
import { HelmetProvider } from "react-helmet-async"
import { MemoryRouter } from "react-router-dom"
import App from "../../src/App"

/** `path` rendered as static markup into a detached document (effects don't run), for reading its anchors. */
export function renderPage(path: string): Document {
    const html = renderToStaticMarkup(
        <HelmetProvider>
            <MemoryRouter initialEntries={[path]}>
                <App />
            </MemoryRouter>
        </HelmetProvider>,
    )
    return new DOMParser().parseFromString(html, "text/html")
}

import Page from "../components/page"
import css from "./not-found.module.scss"

export const ogMetadata = {
    title: "Page Not Found - The Embankment",
    description: "There's no page at this address. Head back to the trail: the Embankment Preservation Coalition's home page, vision, and ways to get involved.",
    image: "/images/HOME-SLIDER3.jpg",
}

export default function NotFound() {
    return (
        <Page
            path="404"
            navStuck={true}
            title={ogMetadata.title}
            description={ogMetadata.description}
            ogImage={ogMetadata.image}
        >
            <section className={css.lost}>
                <h1>You've wandered off the trail</h1>
                <p>There's no page here, just more of the forest that has been quietly growing on the Embankment for decades.</p>
                <div className={css.btns}>
                    <a className="btn btn-primary btn-lg" href="/">Back to the Trailhead</a>
                    <a className="btn btn-primary btn-lg" href="/vision">Explore Our Vision</a>
                    <a className="btn btn-primary btn-lg" href="/involved">Get Involved</a>
                </div>
            </section>
        </Page>
    )
}

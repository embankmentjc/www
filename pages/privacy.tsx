import Page from "../components/page"
import { Section } from "../components/theme"

export const ogMetadata = {
    title: "Privacy Policy - The Embankment",
    description: "What the Embankment Preservation Coalition's website, signup forms and sign-in pages collect, and what we do with it.",
    image: "/images/HOME-SLIDER3.jpg",
}

const CONTACT = "embankmentjc@gmail.com"

export default function Privacy() {
    return (
        <Page
            path="/privacy"
            navStuck={true}
            title={ogMetadata.title}
            description={ogMetadata.description}
            ogImage={ogMetadata.image}
        >
            <Section title="Privacy Policy" h1={true}>
                <div className="row justify-content-sm-center">
                    <div className="col-md-10 col-xl-8 text-left">
                        <p><em>Last updated December 26, 2026</em></p>
                        <p>The Embankment Preservation Coalition (EPC) is a volunteer-run nonprofit in Jersey City. This page explains what embankment.org and EPC's sign-in pages collect, and what we do with it.</p>

                        <h2 className="font-weight-bold">Newsletter and volunteer signups</h2>
                        <p>When you sign up for our newsletter or volunteer, we collect what you enter: your email address, and on the volunteer form your name, phone number and any background or message. We keep a copy in our website's database and add you to our mailing list at Constant Contact, which sends our newsletter. Every newsletter has an unsubscribe link.</p>

                        <h2 className="font-weight-bold">Signing in</h2>
                        <p>EPC board members and site editors sign in to board.embankment.org and edit.embankment.org, either with a code we email them or with their Google account (through auth.embankment.org). When you sign in with Google, we receive your name, email address and profile picture. We use your email address only to check it against the list of people allowed in, and a cookie keeps you signed in. We never see your Google password, and signing in gives us no access to anything else in your Google account.</p>

                        <h2 className="font-weight-bold">Donations</h2>
                        <p>Online donations go through PayPal, which handles your payment details under its own privacy policy. We receive a record of your donation.</p>

                        <h2 className="font-weight-bold">What we don't do</h2>
                        <p>We don't sell, rent or share your information with anyone other than the services named above, which we use to run these sites. Our pages have no advertising or analytics trackers. Cloudflare hosts the site and handles each request to serve it.</p>

                        <h2 className="font-weight-bold">Questions, corrections and removal</h2>
                        <p>To see, correct or delete what we have about you, email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
                    </div>
                </div>
            </Section>
        </Page>
    )
}

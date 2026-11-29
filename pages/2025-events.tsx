import Page from "../components/page"
import css from "./2025-events.module.scss"
import React from "react";
import { H4, H5 } from "@rdub/base/heading";
import A from "../src/components/A";
import { mayoral2025Eventbrite, mayoral2025Form } from "./mayoral-2025";

export function Events2025() {
  return <>
    <div className={css.note}>Note: Please check back for new events and latest details as event dates approach. All events are free and open to the public; some require reservations.</div>
    <div className="col-md-12 col-lg-12" style={{textAlign: "center"}}>
      <div className={css.event}>
        <H4 id={"annual-meeting"}>Embankment Coalition Annual Meeting</H4>
        <div className={css.date}>Sunday, October 12th | 7-9pm</div>
        <div className={css.location}>Grace Church Van Vorst, 39 Erie St (entrance on 2nd St), Jersey City</div>
        <div className={css.description}>
          <p>Members and supporters gathered for an update on the settlement negotiations, the unveiling of new park designs, and preparation for the November City Council vote.</p>
        </div>
      </div>
      <div className={css.event}>
        <H4 id={"council-meeting"}>City Council Approves the Embankment Settlement</H4>
        <div className={css.date}>Wednesday, November 12th | 6pm</div>
        <div className={css.location}>City Hall, Jersey City</div>
        <div className={css.description}>
          <p>After two decades of litigation, the City Council unanimously approved the Embankment settlement. Supporters packed the Council chambers, lining up to speak before the vote.</p>
          <p>The settlement includes a residential tower, a city right-of-way easement, a park on Block 2, and other public benefits. <A href="/news#settlement-council-mtng-2025">More in our news feed</A>.</p>
        </div>
      </div>
    </div>
  </>
}

export default function Body() {
  return (
    <Page path="2025-events" navStuck={true}>
      <section className={`section novi-background section-50 section-sm-top-5 ${css.page}`}>
        <div className={css.banner}>
          <h1>Embankment Coalition 2025 Events</h1>
        </div>
        <div className="container">
          <div className="row justify-content-center offset-top-20">
            <div className="col-md-9 col-lg-7 text-center offset-top-34 offset-lg-top-0">
              <Events2025 />
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}

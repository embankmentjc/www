import Page from "../components/page"
import css from "./2025-events.module.scss"
import React from "react";
import { H4 } from "@rdub/base/heading";
import A from "../src/components/A";

const flickrAnnualMtng2026 = "https://www.flickr.com/photos/lensepix/albums/72177720336783871/"

export function Events2026() {
  return <>
    <div className={css.note}>Note: Please check back for new events and latest details as event dates approach. All events are free and open to the public; some require reservations.</div>
    <div className="col-md-12 col-lg-12" style={{textAlign: "center"}}>
      <div className={css.event}>
        <H4 id={"design-meetings"}>Community Design Meetings for Blocks 1 and 2</H4>
        <div className={css.date}>March 12&ndash;24, 2026</div>
        <div className={css.location}>Virtual, and City Hall Council Chambers, 280 Grove Street</div>
        <div className={css.description}>
          <p>Jersey City's Infrastructure and Sustainability staff presented designs for the Block 1 right-of-way and the Block 2 park and trail, and gathered the public's feedback, at meetings with the Jersey City Parks Coalition, the Shade Tree Committee, and the Environmental Commission, followed by an in-person session at City Hall on March 24.</p>
        </div>
      </div>
      <div className={css.event}>
        <H4 id={"imur-exhibition"}>From Vision to Reality: The Embankment Now</H4>
        <div className={css.date}>April 11&ndash;26, 2026</div>
        <div className={css.location}><A href="https://www.google.com/maps/search/67+Greene+Street+Jersey+City+NJ+07302">IMUR Gallery, 67 Greene Street, Jersey City 07302</A></div>
        <div className={css.description}>
          <p>IMUR Gallery and the Embankment Coalition presented an exhibition of designs for the two easternmost blocks of the Harsimus Branch Embankment, accompanied by original art inspired by the site. Exhibition Director: Ivy Huang. Curated by Embankment Coalition.</p>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            <li><strong>April 11:</strong> Communal lunch and gallery preview, with a presentation by Stephen Gucciardo (President, Embankment Coalition), Jake Lefeber and Aaron Teves (Architectural Designers and Coalition Volunteers), followed by the opening reception</li>
            <li><strong>April 18:</strong> Design talk with Sean A. Gallagher and Jake Lefeber</li>
            <li><strong>April 26:</strong> Closing talk, "From Rails to Plants: A Walk through Post-Industrial Ecology," by Dr. Frank Gallagher, Director of Environmental Planning, Rutgers Department of Landscape Architecture</li>
          </ul>
        </div>
      </div>
      <div className={css.event}>
        <H4 id={"earth-day"}>Earth Day 2026</H4>
        <div className={css.date}>Saturday, May 2 | 11am&ndash;3pm</div>
        <div className={css.location}>Fountain Lawn, Lincoln Park, Jersey City</div>
        <div className={css.description}>
          <p>The Embankment Coalition joined the Jersey City Parks Coalition tents at the Hudson County Improvement Authority's Earth Day event, "Our Future, Our Home."</p>
        </div>
      </div>
      <div className={css.event}>
        <H4 id={"senses-walks"}>Banking on Our Senses: Embankment Walks</H4>
        <div className={css.date}>Saturday, May 16 (Vision) and Saturday, June 27 (Sound)</div>
        <div className={css.description}>
          <p>Cities are an assault of sights and sounds. On two walks along the Embankment, evolutionary biologist Dr. Jarome R. Ali led participants in the arts of observation and listening, and explained how the senses help humans and other animals perceive the rich world around them.</p>
        </div>
      </div>
      <div className={css.event}>
        <H4 id={"eco-art"}>McNair x Embankment Jersey City Eco-Youth Art Exhibition</H4>
        <div className={css.date}>June 1&ndash;6, 2026 | Reception June 6</div>
        <div className={css.location}>New Jersey City University Visual Arts Gallery</div>
        <div className={css.description}>
          <p>The McNair Academic High School Environmental Club and the Embankment Preservation Coalition ran an eco-art competition for Jersey City youth (1st&ndash;12th grade). More than 80 students submitted work, 60 pieces were exhibited at NJCU, and fourteen young artists were recognized at the reception.</p>
          <p><A href="/mcnair-eco-art">See the artwork, award winners, and photos from the reception</A></p>
        </div>
      </div>
      <div className={css.event}>
        <H4 id={"pages-in-the-park"}>Pages in the Park</H4>
        <div className={css.date}>Saturday, September 5 | 2&ndash;5pm</div>
        <div className={css.location}>Van Vorst Park, Jersey City</div>
        <div className={css.description}>
          <p>The Embankment Coalition tabled at this sold-out outdoor reading party, hosted by the Jersey City Free Public Library and Reading Rhythms.</p>
        </div>
      </div>
      <div className={css.event}>
        <H4 id={"annual-meeting"}>Embankment Coalition Annual Meeting</H4>
        <div className={css.date}>Sunday, November 15 | 4&ndash;6pm</div>
        <div className={css.location}>Grace Church Van Vorst, 39 Erie Street (entrance on 2nd Street), Jersey City</div>
        <div className={css.description}>
          <p>The Coalition celebrated 28 years of grassroots perseverance, presented designs for the first two blocks of park and trail (<A href="/vision#phase-1">Phase 1</A>), and outlined next steps as it transitions to a conservancy.</p>
          <p><A href={flickrAnnualMtng2026}>Photos from the meeting</A> (Lenny Spiro)</p>
        </div>
      </div>
    </div>
  </>
}

export default function Body() {
  return (
    <Page path="2026-events" navStuck={true}>
      <section className={`section novi-background section-50 section-sm-top-5 ${css.page}`}>
        <div className={css.banner}>
          <h1>Embankment Coalition 2026 Events</h1>
        </div>
        <div className="container">
          <div className="row justify-content-center offset-top-20">
            <div className="col-md-9 col-lg-7 text-center offset-top-34 offset-lg-top-0">
              <Events2026 />
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}

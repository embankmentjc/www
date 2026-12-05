import Page from "../components/page"
import {
  ArtistSection,
  BigPicture,
  CarouselButton,
  ConceptSection, ParallaxHeader,
  ParallaxSection1,
  ParallaxSection2
} from "../components/theme";
import React from "react";
import { becomeMemberId, donateId, sponsorsId, visionId, volunteerId } from "../components/ids";
import { H1, H2 } from "@rdub/base/heading";
import { useLocation, useNavigationType } from "react-router-dom";
import { useSectionSpy } from "use-prms/sections";
import { VISION_ALIASES, VISION_SECTION_IDS, VISION_SECTION_KEY } from "./vision-sections";

export const ogMetadata = {
  title: "Our Vision - The Embankment",
  description: "Discover our vision for Jersey City's Harsimus Branch: a light-touch design preserving forest and meadows, creating stepping-stone landscapes, and connecting the East Coast Greenway through a continuous green corridor.",
  image: "/images/2025-renders/50p/2025.11.05_Updated_Site Axon_Vignettes_50p.jpg",
}

export default function Body() {
  const location = useLocation()
  const navType = useNavigationType()
  // The section in view lives in `?s=`, where a link unfurler sees it (`functions/vision.ts`). An incoming `#id`, or a
  // retired / long id, is adopted into it. Section ids sit on heading anchors already offset for the sticky nav.
  useSectionSpy({
    sections: VISION_SECTION_IDS,
    mode: { kind: "param", key: VISION_SECTION_KEY },
    aliases: VISION_ALIASES,
    nav: { location, navType },
  })
  return (
    <Page
      path="vision"
      title={ogMetadata.title}
      description={ogMetadata.description}
      ogImage={ogMetadata.image}
      headerChildren={
        <ParallaxHeader
          title={"Our Vision"}
          embed={
            <div className="offset-top-4 offset-xl-top-0" style={{ padding: "20px 0" }}>
              <iframe
                style={{ margin: "auto", width: "100%", aspectRatio: "16/9" }}
                src="https://www.youtube.com/embed/qxAHqzLqnoo"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          }
          subtitle={"\"When we see land as a community to which we belong, we may begin to use it with love and respect.\" - Aldo Leopold"}
          img={"/images/NEWS-BANNER.jpg"}
          btn1={{text: "Concept", href: "#light-touch",}}
          btn2={{text: "Become a Member!", href: `/involved#${becomeMemberId}`, }}
        />
      }
    >
      <BigPicture title={"Our Philosophy"} id={"philosophy"}>
        <p>Conservationist Aldo Leopold coined the term “land ethic” to describe the valuing of soil, water, plants, and animals – “the land” – as members of a community of living organisms, with humans, the thinking members, fostering the community’s evolving relationships.</p>
        <p>When the land atop Jersey City’s Harsimus Embankment opens to people for the first time in more than a century, Leopold’s land ethic is a way to look at the Harsimus Branch and connecting corridors. The public, whose preservation efforts have been sustained now for two decades, are its stewards.</p>
        <p>With study, consideration of many ideas, and thoughtful decisions, Jersey City can restore degraded soil, support organisms that have found niches in a hardscape, re-introduce native species extinguished by industrial uses, sequester carbon, control stormwater, and provide transportation and recreation options easy on fellow life forms. Following Leopold’s belief that direct experience is necessary for people to develop a land ethic, we can reconnect our children with nature.</p>
        <p>These thoughts underlie our philosophy for the entire Harsimus Branch and associated rail structures and land.</p>
      </BigPicture>

      <ParallaxSection1 title={"Living with the Land"} id={visionId} img="/images/HOME-STEP2.jpg">
        <p className="offset-md-top-66">Care for the environment is this century’s greatest challenge – and Jersey City’s greatest opportunity. Thoughtful treatment of the Harsimus Branch can set a precedent for cities around the world, demonstrating that a healthy ecology and infrastructure are compatible, not competitors.</p>
        <p>The meadows and forest that took root decades ago on the historic Embankment rail structure, in the midst of downtown Jersey City, is unique to our city. We know of no other city in the world that has a self-seeded forest running through its downtown. This upland forest is thriving, its habitat part of a wildlife corridor from the Hudson River to the Hackensack.</p>
        <p>The Embankment Coalition vision for the Harsimus Branch and its Embankment preserves much of this forest and opens it to Jersey City residents for sensitive reuse. While part of the corridor is reserved for possible future light rail, residents can enjoy, on foot and by bike, a naturally occurring wilderness in their own backyards.</p>
      </ParallaxSection1>

      <ConceptSection id={"light-touch"} title={"Light Touch"} images={[
        { src: "/images/2026-renders/sm/Blocks_3-6_Forest_Trail_Fall.jpg", lightboxSrc: "/images/2026-renders/Blocks_3-6_Forest_Trail_Fall.jpg", alt: "Visitors on a forest trail in fall", caption: "Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]} pre={<>
        <H1 id="design-concept">Design Concept</H1>
        <hr className="divider bg-mantis" />
      </>}>
        <p>A “light touch” should guide the design of the Harsimus Branch from beginning to end. Design decisions, informed by Secretary of the Interior standards, should preserve the historic integrity of the Embankment while minimizing disturbance to thriving ecosystems. By carefully routing trails and amenities, a light-touch approach reduces damage to existing habitat, limits long-term maintenance needs, and contains development costs—allowing nature and human use to coexist harmoniously.</p>
      </ConceptSection>

      <ConceptSection title={"Continuous Corridor"} src={"/images/2025-renders/50p/2025.11.05_Updated_Site Axon_Vignettes_50p.jpg"} alt={"Embankment plan showing meadows, forest, and land bridges"} caption={"Credit: Jake Lefeber and Aaron Teves"}>
        <p>Continuous rail rights-of-way are essential to creating resilient urban green corridors—linking neighborhoods, ecosystems, and transit routes while supporting both environmental and economic vitality. In Jersey City, several historic rail alignments offer a rare opportunity to realize such continuity.</p>
        <p>The Harsimus Branch, a former rail right-of-way stretching from Marin Boulevard in Downtown to Waldo Avenue in the Hilltop area, forms a vital segment of this potential network. Running roughly parallel is the old Erie Railroad right-of-way through the Bergen Arches. A third connection, the River Line trestle over Newark Avenue, could link the two, establishing an uninterrupted corridor across the city.</p>
        <p>The Coalition’s vision depends on preserving this green infrastructure as a foundation for long-term resilience. Together, these connected segments would enable the East Coast Greenway to pass entirely off-road through Jersey City—traveling from Marin Boulevard across the Embankment to Brunswick Street, continuing over Newark Avenue and along Mary Benson Park via existing stanchions, and turning north on the River Line Connector toward the Bergen Arches. Additional trails would branch from this spine, expanding access across the city.</p>
      </ConceptSection>

      <ConceptSection id={"public-access"} title={"Harsimus Branch and Embankment Public Access"} src={"/images/VISION-ACCESS.jpg"}>
        <p>The Coalition is currently in a conceptual design phase for the Harsimus Branch, and many options for public access points will be proposed for public consideration.</p>
        <p>The goal is to provide, at a minimum, an ADA access point to this public greenway at each neighborhood it borders. There will be a more grand ramp entrance for bikes at each end of the Harsimus Branch and Embankment to continue the East Coast Greeway route to the Hudson River Waterfront Walkway and Bergen Arches. </p>
      </ConceptSection>

      <ConceptSection id={"stepping-stones"}title={"Stepping Stone Landscapes"} src={"/images/VISION-LIGHT-TOUCH.jpg"} caption={"Credit: Sean A. Gallagher"}>
        <p>Ill-considered land use policies, intensified by climate change, are fragmenting natural habitats worldwide—driving species extinction and accelerating biodiversity loss. Stepping-stone landscapes—small habitat patches positioned close enough to bridge larger ecosystems—help counter this fragmentation by enabling species to move between areas for food, shelter, and migration.</p>
        <p>Former rail corridors offer exceptional opportunities for such wildlife connections. The Harsimus Branch presents a unique challenge and opportunity: it must accommodate development, recreation, and habitat restoration. The Coalition envisions the landscape as a continuous ecological gradient—from development on the easternmost block, to passive recreation, to forest across the central blocks, and again to passive recreation on the western end. Pocket landscapes, acting as ecological stepping stones, will soften the transitions between these uses. This connected network will support species ranging from red-tailed hawks to monarch butterflies—along with the people who care for them.</p>
      </ConceptSection>

      <ConceptSection title={"Ecological Path"} images={[
        { src: "/images/2025-renders/50p/2025.10.19_Embankment_Plan_Blocks_50p.jpeg", alt: "Embankment plan showing blocks", caption: "Credit: Jake Lefeber and Aaron Teves" },
      ]}>
        <p>The Coalition’s design concept is grounded in research. In partnership with Rutgers University and the Meadowlands Research Institute, the Embankment’s natural ecology has been studied using advanced imaging technologies from both the ground and air. Rutgers’ analysis maps the productivity of the meadows and forests in detail. Pathways are planned through lower-productivity zones to preserve the ecological health of higher-productivity areas. These paths and observation platforms are designed not only for access but also to help restore surrounding ecosystems—demonstrating a balanced relationship between human infrastructure and natural wilderness.</p>
        <p>Years of research have deepened the Coalition’s understanding of how the Embankment’s vegetation functions as vital green infrastructure. The meadows and forests currently sequester about 120 tons of CO₂ each year while producing 88 tons of oxygen. They also absorb roughly 8.6 million gallons of stormwater annually, easing the burden on city sewers, and reduce local heat island temperatures by 2 to 5 degrees. Removing this vegetation would eliminate these essential ecological services, increasing air pollution, flooding, and heat stress for nearby residents.</p>
      </ConceptSection>

      <ConceptSection title={"Construction of Blocks 1 & 2 (2027)"} pre={<>
        <H1 id="phase-1">Phase 1</H1>
        <hr className="divider bg-mantis" />
      </>} images={[
        { src: "/images/2026-renders/sm/Phase_1_Site_Plan.jpg", lightboxSrc: "/images/2026-renders/Phase_1_Site_Plan.jpg", alt: "Phase 1 site plan: Block 1 (Marin Blvd to Grove St) and Block 2 (Grove St to Erie St)", caption: "Phase 1 site plan: Block 1 (Marin Blvd to Grove St) and Block 2 (Grove St to Erie St). Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
        { src: "/images/2026-renders/sm/Block_2_Aerial.jpg", lightboxSrc: "/images/2026-renders/Block_2_Aerial.jpg", alt: "Aerial view of Block 2", caption: "Aerial view of Block 2. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>Phase 1 will bring the first two blocks of the Embankment Vision to life, establishing a critical connection for the East Coast Greenway through Jersey City. The project is a public-private partnership funded by the Albanese Organization. Its design will serve as the catalyst for the future development of the Embankment.</p>
      </ConceptSection>

      <ConceptSection id={"public-plaza"} title={"Public Plaza"} pre={
        <H2 id="block-1">Block 1 Design</H2>
      } images={[
        { src: "/images/2026-renders/sm/Block_1_Entrance_Plaza.jpg", lightboxSrc: "/images/2026-renders/Block_1_Entrance_Plaza.jpg", alt: "Block 1 entrance plaza, with public stairs up to the promenade", caption: "Block 1 entrance plaza, with public stairs up to the promenade. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>Block 1 will establish the primary public entrance to the Embankment forest. A public entrance plaza with stairs and an elevator will provide access to a 30-foot-wide public promenade.</p>
      </ConceptSection>

      <ConceptSection id={"promenade"} title={"Right-of-Way Promenade"} images={[
        { src: "/images/2026-renders/sm/Block_1_Promenade.jpg", lightboxSrc: "/images/2026-renders/Block_1_Promenade.jpg", alt: "Block 1’s 30-foot-wide public promenade", caption: "Block 1’s 30-foot-wide public promenade. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>The promenade will connect the entrance plaza to the naturalized forest on Block 2. The promenade’s native trees, grasses, and shrubs will reflect the Embankment’s existing forest ecosystem. Public restrooms will be located near the pedestrian bridge connecting the two blocks.</p>
      </ConceptSection>

      <ConceptSection id={"mass-timber-bridge"} title={"Mass Timber Bridge"} images={[
        { src: "/images/2026-renders/sm/Block_1_Pedestrian_Bridge.jpg", lightboxSrc: "/images/2026-renders/Block_1_Pedestrian_Bridge.jpg", alt: "Mass timber pedestrian bridge over Grove Street, connecting Blocks 1 and 2", caption: "Mass timber pedestrian bridge over Grove Street, connecting Blocks 1 and 2. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
        { src: "/images/2026-renders/sm/Block_1_Bridge_Deck.jpg", lightboxSrc: "/images/2026-renders/Block_1_Bridge_Deck.jpg", alt: "Timber boardwalk entering the Block 2 forest", caption: "Timber boardwalk entering the Block 2 forest. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>The bridge will be constructed from sustainably harvested timber, creating Jersey City’s first mass timber pedestrian bridge.</p>
      </ConceptSection>

      <ConceptSection id={"trail"} title={"Trail"} pre={
        <H2 id="block-2">Block 2 Design</H2>
      } images={[
        { src: "/images/2026-renders/sm/Block_2_Boardwalk_Spring.jpg", lightboxSrc: "/images/2026-renders/Block_2_Boardwalk_Spring.jpg", alt: "The Block 2 boardwalk in spring", caption: "The Block 2 boardwalk in spring. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
        { src: "/images/2026-renders/sm/Block_2_Boardwalk_Section.jpg", lightboxSrc: "/images/2026-renders/Block_2_Boardwalk_Section.jpg", alt: "Section drawing: the 7-foot-wide boardwalk, raised above the forest floor between barrier plantings", caption: "Section: the 7-foot-wide boardwalk, raised above the forest floor between barrier plantings. Credit: Sean A. Gallagher" },
      ]}>
        <p>Block 2 will offer visitors opportunities to explore and experience the Embankment’s unique forest and meadow habitats. A continuous timber boardwalk will wind through the landscape, elevated above the forest floor to allow natural vegetation and ecological processes to continue undisturbed.</p>
      </ConceptSection>

      <ConceptSection title={"Discovery Play"} images={[
        { src: "/images/2026-renders/sm/Block_2_Discovery_Play.jpg", lightboxSrc: "/images/2026-renders/Block_2_Discovery_Play.jpg", alt: "Timber play elements among the trees", caption: "Timber play elements among the trees. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
        { src: "/images/2026-renders/sm/Block_2_Play_Trail_Section.jpg", lightboxSrc: "/images/2026-renders/Block_2_Play_Trail_Section.jpg", alt: "Section drawing of the play trail, with barrier plantings and a clean fill cap over the existing soil", caption: "Section B: Play Trail. Credit: Sean A. Gallagher" },
      ]}>
        <p>The first destination along the boardwalk will be a nature-based play area nestled among the trees. Constructed primarily from timber, the play elements will be integrated into the existing forest and connected by natural mulch trails.</p>
      </ConceptSection>

      <ConceptSection id={"rest-and-research"} title={"Research & Rest Area"} images={[
        { src: "/images/2026-renders/sm/Block_2_Rest_and_Research_Fall.jpg", lightboxSrc: "/images/2026-renders/Block_2_Rest_and_Research_Fall.jpg", alt: "Research and Rest Area, with seating made from salvaged Embankment stones", caption: "Research and Rest Area, with seating made from salvaged Embankment stones. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>Further along the boardwalk, a quiet rest area will provide a place for reflection alongside a dedicated ecological research zone. Rutgers University will continue research into the Embankment ecosystem. Historic stones salvaged from the Embankment walls will be reused as seating, connecting visitors to the site’s industrial past.</p>
      </ConceptSection>

      <ConceptSection title={"Field Station"} images={[
        { src: "/images/2026-renders/sm/Block_2_Field_Station.jpg", lightboxSrc: "/images/2026-renders/Block_2_Field_Station.jpg", alt: "The field station at the edge of the Block 2 meadow", caption: "The field station at the edge of the Block 2 meadow. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>The final destination along the boardwalk will be the field station, located at the edge of a meadow.</p>
      </ConceptSection>

      <ConceptSection title={"Educational Programs"} images={[
        { src: "/images/2026-renders/sm/Block_2_Field_Station_Interior.jpg", lightboxSrc: "/images/2026-renders/Block_2_Field_Station_Interior.jpg", alt: "Covered seating inside the field station", caption: "Covered seating inside the field station. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>Designed for environmental observation and education, the station will include a covered seating area for small groups of children and adults.</p>
      </ConceptSection>

      <ConceptSection title={"Nursery Plantings"} images={[
        { src: "/images/2026-renders/sm/Block_2_Meadow_Edge_Section.jpg", lightboxSrc: "/images/2026-renders/Block_2_Meadow_Edge_Section.jpg", alt: "Section drawing of the meadow edge, where meadow planting meets barrier plantings and forest", caption: "Section D: Meadow Edge. Credit: Sean A. Gallagher" },
        { src: "/images/2026-renders/sm/Block_2_Field_Station_Planting.jpg", lightboxSrc: "/images/2026-renders/Block_2_Field_Station_Planting.jpg", alt: "The field station’s planting shelves, for propagating native plants", caption: "The field station’s planting shelves, for propagating native plants. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>Planting shelves at the rear of the station will allow local science classes to propagate native plants from the surrounding forest and meadow. These plants can then be used to maintain and expand the Embankment’s native habitats.</p>
      </ConceptSection>

      <ConceptSection id={"forest-trail"} title={"Forest Conservation Trail"} pre={<>
        <H1 id="future-phases">Future Phases: Blocks 3–6</H1>
        <hr className="divider bg-mantis" />
      </>} images={[
        { src: "/images/2026-renders/sm/Blocks_3-6_Forest_Trail.jpg", lightboxSrc: "/images/2026-renders/Blocks_3-6_Forest_Trail.jpg", alt: "Forest Conservation Trail through Blocks 3–6", caption: "Forest Conservation Trail through Blocks 3–6. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
        { src: "/images/2026-renders/sm/Blocks_3-6_Forest_Trail_Fall.jpg", lightboxSrc: "/images/2026-renders/Blocks_3-6_Forest_Trail_Fall.jpg", alt: "The Forest Conservation Trail in fall", caption: "The Forest Conservation Trail in fall. Credit: Jake Lefeber, Aaron Teves and Sean A. Gallagher" },
      ]}>
        <p>The Coalition envisions Blocks 3 through 6 as protected forest landscapes focused on habitat conservation and passive public recreation.</p>
        <p>A winding trail will allow visitors to experience the forest while minimizing disturbance to its natural ecology. Along the way, visitors will encounter places to pause, observe wildlife, and experience the changing light, birdsong, and forest canopy, offering a quiet refuge from the surrounding city.</p>
        <p>Soil remediation mapping and ecological research will guide the trail’s alignment through areas of lower ecological productivity, protecting the most sensitive forest habitats. Smaller trails will lead visitors to selected areas for environmental education, observation, and quiet reflection.</p>
      </ConceptSection>

      <ConceptSection id={"land-bridges"} title={"All Blocks: Land Bridges"} images={[
        { src: "/images/2025-renders/30p/2025.10.19_Bridge_Aerial_30p.jpeg", lightboxSrc: "/images/2025-renders/50p/2025.10.19_Bridge_Aerial_50p.jpeg", alt: "Bridge aerial view", caption: "Credit: Jake Lefeber and Aaron Teves" },
        { src: "/images/2025-renders/30p/EPC_BRIDGE_STREETVIEW_JLAT_30p.JPG", lightboxSrc: "/images/2025-renders/50p/EPC_BRIDGE_STREETVIEW_JLAT_50p.JPG", alt: "Bridge street view", caption: "Credit: Jake Lefeber and Aaron Teves" },
        { src: "/images/2025-renders/30p/2025.11.05_Bridge_Perspective_30p.jpg", lightboxSrc: "/images/2025-renders/50p/2025.11.05_Bridge_Perspective_50p.jpg", alt: "Bridge ramp access", caption: "Credit: Jake Lefeber and Aaron Teves" },
      ]}>
        <p>We must prioritize building with natural materials that contribute to healthier communities. New pathways, observation decks, playgrounds, and bridges should use sustainable materials and aim for carbon neutrality. Nowhere is this more important than in the design of bridges. Mass timber structures are carbon-negative and evoke the character of the surrounding forest. When properly designed and maintained, mass timber bridges can outlast comparable steel or concrete structures.</p>
        <p>The Coalition envisions mass timber bridges that incorporate vegetation, creating stepping-stone landscapes that allow both people and wildlife to cross safely. Viewed from street level, these pedestrian bridges will stand as visible symbols of the resilience, beauty, and durability of green infrastructure—demonstrating the potential for sustainable design to shape the cities of the future.</p>
      </ConceptSection>

      <ParallaxSection2
        title={"A Green Network"} id="greenways" img="/images/VISION-JERSEYCITY.jpg"
        blurb={"Jersey City and Hudson County Master Plans call for the development of an off-road route for the East Coast Greenway Maine-to-Florida trail.  Developing the Harsimus Branch will significantly advance that route through Hudson County, linking historic sites, parks, and other open spaces.  The Greenway will serve as a spine for a trail system."}>
        <div className="col-sm-12">
          <div className="offset-top-50 offset-xl-top-66">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
              <CarouselButton href="https://www.essexhudsongreenway.org/" text="Essex-Hudson Greenway" />
              <CarouselButton href="https://www.bergenarches.com" text="Bergen Arches" />
              <CarouselButton href="https://www.jcreservoir.com/" text="Resevoir #3" />
              <CarouselButton href="https://jonespark.org/" text="Enos Jones Park" />
              <CarouselButton href="http://www.jcvillage.org/101-2/mary-benson-park/" text="Mary Benson Park" />
              <CarouselButton href="https://www.google.com/maps/place/Gateway+Park/@40.7182864,-74.05672,18z/data=!4m12!1m6!3m5!1s0x0:0x75118676d1527f46!2sGateway+Field!8m2!3d40.7181949!4d-74.0567307!3m4!1s0x0:0x766e6d41dedc6b94!8m2!3d40.7192591!4d-74.056447" text="Gateway Park" />
              <CarouselButton href="https://www.folsp.org" text="Liberty State Park" />
              <CarouselButton href="https://www.hudsonriverwaterfront.org/" text="Hudson River Waterfront" />
            </div>
          </div>
        </div>
      </ParallaxSection2>

      <ConceptSection id={"east-coast-greenway"} title={"East Coast Greenway Route in Jersey City"} src={"/images/VISION-JC-EASTCOAST.jpg"}>
        <p>The East Coast Greenway (ECG) connects 15 states and 450 cities and towns from Maine to Florida via 3,000 miles of people-powered trails. It is the country's longest biking and walking route. Hudson County, the most densely populated county along the way, has an interim ECG route but its use is not recommended, for safety reasons.</p>
        <p>From the west, the largely off-road ECG route will enter Jersey City from Secaucus, use the Bergen Arches/Erie Cut through the Palisades, turn south on the River Line Connector, and continue east through Downtown on the Harsimus Branch and its Embankment on Sixth Street to the Hudson River Waterfront Walkway. The main route continues to Exchange Place and then to Battery Park in Manhattan by ferry.  An alternate ECG route uses the Hudson River Waterfront Walkway to the George Washington Bridge and upper Manhattan.</p>
      </ConceptSection>

      <ConceptSection title={"Crossroads"} src={"/images/VISION-JCTRAILS.jpg"}>
        <p>The East Coast Greenway will serve when built as a "spine" for a grand network of Hudson County trails - existing, planned, and proposed.</p>
        <p>This network is referred to as Crossroads, a local initiative with the goal of connecting existing industrial rights of way as new walking and biking corridors.  This trail system will allow Jersey City residents and visitors to walk or bike safely around the entire city from every neighborhood along public greenways.  Longer trips will be possible through New Jersey or even to Maine and Florida without the necessity for planes, trains, or automobiles.</p>
      </ConceptSection>

      <ParallaxSection2
        title={"Creating Our Sustainable Future with the Harsimus Branch"} id="art" img="/images/VISION-JERSEYCITY.jpg"
        blurb={"Artists have long been integral to the Jersey City community. Our Embankment vision embraces their creativity and weaves their vision and voices into the project, helping each of us to see and learn in new ways."}>
      </ParallaxSection2>

      <ArtistSection
        title={"Kerry Kolenut: A Journey Through History"}
        src="/images/kerrykolenut_embankment_12.jpg"
        alt="Photograph of plant labeled with chalk growing on Embankment stones, by Kerry Kolenut"
        caption="Photograph by Kerry Kolenut"
        figCols={6}
        bullets={[
          "geologic history",
          "people & places",
          "prehistoric record",
          "immigrants & churches",
          "railroads & industry",
          "architectural styles",
          "historic sites & districts",
          "politics & economics",
        ]}
        fig={{
          src: "/images/SciAm_1888_trestles_24171.jpg",
          caption: "Scientific American, Jan 21, 1988",
          border: "0.5em solid #615c5d",
        }}
      >
        <div className="row offset-top-20">
          Kerry Kolenut is a New Jersey based artist. Drawing inspiration from where she grew up, her work is photo based and focuses on themes relating to identities, structures, and memories within different types of communities. The Embankment is a structure that reflects its history. The visible layers of its life, the green growing along it, and the engagement of the community around it is what makes it inspirational and such an important part of the neighborhood.
        </div>
        <h4><a href="https://www.kerrykolenut.com/">Read more about Kerry Kolenut.</a></h4>
      </ArtistSection>

      <ArtistSection
        title={"Eileen Ferara: A Green Network"}
        src="/images/Eileen_Ferara_EC2.jpg"
        caption="Artwork by Eileen Ferara (photo by Ed Fausty)"
        figCols={6}
        bullets={[
          "people-powered transport",
          "forest & meadow",
          "species niches",
          "heat & carbon sink",
          "stormwater control",
          "health & well-being",
        ]}
        fig={{
          src: "/images/IMG_2466.jpg",
          caption: "Drawing by Sean A. Gallagher",
          border: "0.5em solid #86bf67",
        }}
      >
        <div className="row offset-top-20">
          Eileen Ferara is a multidisciplinary artist whose work explores our relationship to the environment. Spending time observing urban wildlife, she creates images which combine her research with memories of place. Ferara’s work is a contemplation of interrelated ecosystems and the role that humans play in shaping the world. The transformation of the Embankment into a wild green space in Jersey City is a source of inspiration for her work.
        </div>
        <h4><a href="https://www.eileenferara.com/">Read more about Eileen Ferara</a></h4>
        <p>…or <a href="https://instagram.com/eileenferarastudio">visit her Instagram: <b>@eileenferarastudio</b></a></p>
      </ArtistSection>

      {/* Donate / Volunteer / Sponsor buttons  */}
      <section className="section section-66 section-sm-98">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
            <a className="btn btn-primary btn-lg" href={`/involved#${donateId}`}>Donate</a>
            <a className="btn btn-primary btn-lg" href={`/involved#${volunteerId}`}>Volunteer</a>
            <a className="btn btn-primary btn-lg" href={`/involved#${sponsorsId}`}>Sponsor</a>
          </div>
        </div>
      </section>

      <ParallaxSection1 title={<a href="/about">Explore Our History</a>} img="/images/VISION-HISTORY.jpg" />
    </Page>
  )
}

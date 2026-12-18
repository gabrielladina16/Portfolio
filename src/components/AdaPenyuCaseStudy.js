import { ProjectExplorer } from "./ProjectExplorer.js";
import { CaseStudyFooter } from "./CaseStudyFooter.js";
import { AdaPenyuFlow } from "./AdaPenyuFlow.js";
import { AdaPenyuIterations } from "./AdaPenyuIterations.js";
import { arrowUpRight } from "./icons.js";
import heroMacImage from "../assets/adapenyu-hero-mac.webp";
import heroPhoneImage from "../assets/adapenyu-hero-phone.webp";

const APP_STORE_URL = "https://apps.apple.com/id/app/adapenyu/id6804198634";
const WEBSITE_URL = "https://www.adapenyu.com";
const PRESS = [
  { outlet: "detikINET", url: "https://inet.detik.com/cyberlife/d-8778572/keren-anak-muda-ri-bikin-face-id-untuk-identifikasi-penyu" },
  { outlet: "kumparanTECH", url: "https://kumparan.com/kumparantekno/apple-developer-academy-dan-institute-cetak-840-talenta-digital-berkualitas-28gDMfQtxPL" },
  { outlet: "Suara Garut", url: "https://suaragarut.id/anak-muda-kembangkan-adapenyu" },
];
const external = 'target="_blank" rel="noopener noreferrer"';
import photographVideo from "../assets/adapenyu-photograph.mp4";
import photographPoster from "../assets/posters/adapenyu-photograph.jpg";
import matchVideo from "../assets/adapenyu-match.mp4";
import matchPoster from "../assets/posters/adapenyu-match.jpg";
import sightingVideo from "../assets/adapenyu-sighting.mp4";
import sightingPoster from "../assets/posters/adapenyu-sighting.jpg";
import mapImage from "../assets/adapenyu-map.png";
import filterImage from "../assets/adapenyu-filter.png";
import detailImage from "../assets/adapenyu-detail.png";

export function AdaPenyuCaseStudy() {
  return `
    <article class="bocil-case adapenyu-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media adapenyu-hero-media">
          <div class="adapenyu-hero-devices">
            <img class="adapenyu-hero-mac" src="${heroMacImage}" alt="AdaPenyu macOS dashboard showing observed turtles, sightings over time, a map of sighting locations, and recent sightings" />
            <img class="adapenyu-hero-phone" src="${heroPhoneImage}" alt="AdaPenyu iOS app identifying a sea turtle from a photo" />
          </div>
        </div>
        <div class="bocil-overview">
          <div class="adapenyu-title-row">
            <h1>AdaPenyu <span class="adapenyu-wip">(in progress)</span></h1>
            <a class="adapenyu-status" href="${APP_STORE_URL}" ${external}>Live on the App Store ${arrowUpRight}</a>
          </div>
          <p class="bocil-deck"><span>Connecting rangers and marine scientists through sea</span> <span>turtle reidentification and shared sighting records.</span></p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>Working with Bali Sea Turtle Society, my team and I developed AdaPenyu, a conservation tool connecting field observations with long-term research. As the team’s product designer and developer, I helped shape the experience across iOS, macOS, and web, enabling rangers to photograph turtles, review potential matches, and log sightings while giving scientists a way to revisit and manage records over time.</p>
              <div class="bocil-briefs">
                <div><h2>Website</h2>
                  <ul class="adapenyu-links">
                    <li><a href="${WEBSITE_URL}" ${external}><span>adapenyu.com</span>${arrowUpRight}</a></li>
                  </ul>
                </div>
                <div><h2>Featured in</h2>
                  <ul class="adapenyu-links">
                    ${PRESS.map(({ outlet, url }) => `<li><a href="${url}" ${external}><span>${outlet}</span>${arrowUpRight}</a></li>`).join("")}
                  </ul>
                </div>
              </div>
            </div>
            <dl class="bocil-meta">
              <div><dt>Role</dt><dd>Product designer &amp; developer</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Timeline</dt><dd>3 months</dd></div>
              <div><dt>Team</dt><dd>1 PM, 3 developers,<br />1 designer &amp; developer</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section class="bocil-dark bocil-insights">
        <div class="bocil-shell bocil-insights-grid">
          <div>
            <h2>Desk<br /><span>research</span></h2>
            <h3 class="adapenyu-subhead">Exploring how turtles are recognized</h3>
            <p>We explored existing identification methods and how photo identification could help teams recognize individual turtles.</p>
          </div>
          <ol class="bocil-insight-list">
            <li><span>01</span><div><h3>Tagging methods</h3><p>Flipper, PIT, and satellite tags serve different purposes, each with its own equipment, costs, and handling requirements.</p></div></li>
            <li><span>02</span><div><h3>Facial patterns</h3><p>Research on green and hawksbill turtles shows how distinctive facial scale patterns can help recognize individuals across encounters.</p></div></li>
            <li><span>03</span><div><h3>Photo identification</h3><p>Photos can complement tagging by connecting a turtle to its previous records, offering another way to track repeat encounters.</p></div></li>
          </ol>
        </div>
      </section>

      <section class="bocil-insights adapenyu-insights--light">
        <div class="bocil-shell bocil-insights-grid">
          <div>
            <h2>Field<br /><span>research</span></h2>
            <h3 class="adapenyu-subhead">Understanding conservation workflows</h3>
            <p>Through our collaboration with Bali Sea Turtle Society and interviews with conservation teams and researchers in Indonesia and abroad, we explored how teams identify turtles, record encounters, and revisit past sightings.</p>
          </div>
          <ol class="bocil-insight-list">
            <li><span>01</span><div><h3>Identifying turtles</h3><p>Some teams faced budget constraints for PIT scanners, while those using photo identification still compared photos manually.</p></div></li>
            <li><span>02</span><div><h3>Recording encounters</h3><p>Some observers recorded sightings on paper or in phone notes before transferring them into shared spreadsheets.</p></div></li>
            <li><span>03</span><div><h3>Revisiting records</h3><p>Researchers needed to link repeat sightings to individual turtles to review changes in condition, locations, and behavior over time.</p></div></li>
          </ol>
        </div>
      </section>

      <section class="bocil-dark adapenyu-defining">
        <div class="bocil-section-intro bocil-shell">
          <h2>Defining<br /><span>the product</span></h2>
          <div>
            <h3 class="adapenyu-subhead">From separate encounters to a shared history</h3>
            <p>We designed a connected workflow for field teams to photograph turtles, review potential matches, and log sightings in a shared database, with a macOS companion for scientists to review and export records for long-term monitoring.</p>
          </div>
        </div>
        <div class="bocil-shell">${AdaPenyuFlow()}</div>
      </section>

      <section class="brewtime-guided adapenyu-feature">
        <div class="bocil-shell brewtime-guided-grid">
          <div class="brewtime-guided-copy">
            <h2>Feature #1<br /><span>Photograph</span></h2>
            <p>Capture or import photos of a turtle’s head. Guidance helps rangers understand which profiles to photograph for identification.</p>
          </div>
          <div class="brewtime-timer-panel">
            <!-- Camera keys: [video time, zoom, focus Y]. Taps: appear, press, end (seconds). -->
            <div class="video-stage" data-camera-keys="[[0,1,0.91],[0.15,1,0.91],[1.0,1.5,0.91],[1.8,1.5,0.91],[2.6,1,0.91],[15.2,1,0.127],[16.0,1.5,0.127],[16.9,1.5,0.127],[17.7,1,0.127]]">
              <video autoplay muted loop playsinline preload="auto" poster="${photographPoster}" aria-label="AdaPenyu camera guiding a ranger to photograph the left and right side of a sea turtle’s head"><source src="${photographVideo}" type="video/mp4" /></video>
              <span class="video-tap" data-tap="0.45,1.5,2.0" style="--x:80.6%;--y:91.1%;--w:12%" aria-hidden="true"></span>
              <span class="video-tap" data-tap="16.0,16.8,17.3" style="--x:79%;--y:12.7%;--w:17%;--ar:1.8" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </section>

      <section class="bocil-dark brewtime-guided adapenyu-feature adapenyu-feature--dark">
        <div class="bocil-shell brewtime-guided-grid">
          <div class="brewtime-guided-copy">
            <h2>Feature #2<br /><span>Match &amp; log sightings</span></h2>
            <p>Review suggested matches and compare facial patterns before confirming an identity. Add the sighting’s location, condition, behavior, and field details to build on the turtle’s existing history.</p>
          </div>
          <div class="brewtime-timer-panel adapenyu-switch-panel" data-video-switch>
            <div class="adapenyu-switch-stage">
              <video data-video-key="match" autoplay muted loop playsinline preload="metadata" poster="${matchPoster}" aria-label="AdaPenyu possible matches: comparing facial scale patterns before confirming a turtle’s identity"><source src="${matchVideo}" type="video/mp4" /></video>
              <video data-video-key="sighting" hidden autoplay muted loop playsinline preload="metadata" poster="${sightingPoster}" aria-label="AdaPenyu log sighting form: location, behavior, tags, measurements, and body condition"><source src="${sightingVideo}" type="video/mp4" /></video>
            </div>
            <div class="adapenyu-switch-copy">
              <div class="adapenyu-toggle" role="tablist" aria-label="Feature #2 demo">
              <button type="button" role="tab" aria-selected="true" data-video-target="match">Possible match</button>
              <button type="button" role="tab" aria-selected="false" data-video-target="sighting">Log sighting</button>
            </div>
              <ul data-video-copy="match">
                <li>Review potential matches based on visual similarities.</li>
                <li>Compare turtle features to verify a potential match.</li>
              </ul>
              <ul data-video-copy="sighting" hidden>
                <li>Record the turtle’s encounter details and location.</li>
                <li>Add the verified sighting to the shared database.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--focus adapenyu-maps">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #3<br /><span>Maps</span></h2>
          <p>Explore sightings by date and activity, inspect individual encounters, and revisit other recorded locations for the same turtle.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row adapenyu-maps-media">
          <figure class="adapenyu-maps-side"><img class="adapenyu-maps-filter" src="${filterImage}" alt="Sort and filter sheet with unknown turtles, sorting, and activity on land and underwater" /></figure>
          <figure class="adapenyu-maps-main">
            <div class="adapenyu-maps-group">
              <div class="ap-screen adapenyu-maps-map" style="aspect-ratio:624 / 1352"><img src="${mapImage}" alt="AdaPenyu map of Kuta beach showing turtle sighting pins, a date filter, and a selected sighting card" /></div>
              <img class="adapenyu-maps-detail" src="${detailImage}" alt="Sighting detail sheet for Adelotte with photo, date, time, location, coordinates, behavior, and notes" />
            </div>
          </figure>
        </div>
      </section>

      ${AdaPenyuIterations()}

      <section class="bocil-dark bocil-feature adapenyu-soon">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Coming soon<br /><span>The macOS side</span></h2>
          <p>AdaPenyu is still taking shape. The macOS dashboard, where scientists review and export records, and the final product walkthrough are being documented and will land here soon.</p>
        </div>
        <div class="bocil-shell">
          <div class="adapenyu-soon-panel" role="img" aria-label="macOS dashboard preview, in progress">
            <div class="adapenyu-soon-window" aria-hidden="true">
              <div class="adapenyu-soon-bar"><i></i><i></i><i></i></div>
              <div class="adapenyu-soon-body">
                <div class="adapenyu-soon-side"><b></b><b></b><b></b><b></b></div>
                <div class="adapenyu-soon-main"><b></b><b></b><b></b></div>
              </div>
            </div>
            <span class="adapenyu-soon-chip">macOS preview · in progress</span>
          </div>
        </div>
      </section>
    </article>
    ${ProjectExplorer("adapenyu")}
    ${CaseStudyFooter()}`;
}

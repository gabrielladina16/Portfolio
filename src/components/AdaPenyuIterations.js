import metadata from "../data/mediaMetadata.json";

const urls = import.meta.glob("../assets/adapenyu-iter-*.png", { eager: true, query: "?url", import: "default" });
const asset = name => urls[`../assets/adapenyu-iter-${name}.png`];
const ratio = name => { const { width, height } = metadata[`adapenyu-iter-${name}.png`]; return `${width} / ${height}`; };

/* A dashed bracket on the screen's right edge with a label beside it.
   top/bottom are % of the screen height; reach extends the top arm into the screen. */
const note = ({ top, bottom, reach, title, text = "" }) => `
  <span class="ap-note" style="--top:${top}%;--bottom:${bottom}%${reach ? `;--reach:${reach}%` : ""}" aria-hidden="true">
    <span><b>${title}</b>${text}</span>
  </span>`;

/* Rounded screenshot, no device frame; every full screen gets the same island. */
const screen = (name, alt, { notes = [], crop = false, extra = "" } = {}) => `
  <div class="ap-screen${crop ? " ap-screen--crop" : ""}${extra ? " ap-screen--clip" : ""}" style="aspect-ratio:${ratio(name)}">
    <img src="${asset(name)}" alt="${alt}" />
    ${extra}
    ${notes.map(note).join("")}
  </div>`;

const card = (kind, screens, caption, { notes = false, crop = false } = {}) => `
  <figure class="ap-iter-card is-${kind}">
    <div class="ap-iter-stage${notes ? " has-notes" : ""}${crop ? " is-crop" : ""}">
      <div class="ap-iter-screens">${screens}</div>
    </div>
    <figcaption><h3>${kind === "before" ? "Before" : "After"}</h3><p>${caption}</p></figcaption>
  </figure>`;

const sheetLoop = `
  <span class="ap-sheet-scrim" aria-hidden="true"></span>
  <span class="ap-sheet-tap" aria-hidden="true"></span>
  <img class="ap-sheet" src="${asset("condition-sheet")}" alt="" aria-hidden="true" />`;

export function AdaPenyuIterations() {
  const iterations = [
    [
      card("before",
        screen("map-before", "Previous home screen with a small map overview inside a card and a weak camera button"),
        "The small map made sightings harder to explore, forcing users to search manually without filters. The camera also lacked visual priority.",
        {}),
      card("after",
        screen("map-after", "Redesigned full-screen map with date filter, sighting count, and a prominent camera button", { notes: [
          { top: 8, bottom: 16.5, title: "Filter controls", text: "Refined filter layout with a total sighting count." },
          { top: 19.5, bottom: 88, title: "Expanded map", text: "Expanded to full-screen view." },
          { top: 91, bottom: 97.5, title: "Highlighted camera", text: "Emphasised as the primary action." },
        ] }),
        "I expanded the map, added filters for easier exploration, and highlighted the camera as the primary action.",
        { notes: true }),
    ],
    [
      card("before",
        screen("callout-before", "Map callout bubble for Adelotte covering nearby pins", { crop: true }),
        "The map callout obstructed nearby pins, limiting map visibility and requiring users to dismiss it before exploring other sightings.",
        { crop: true }),
      card("after",
        screen("callout-after", "Selected sighting shown as a card above the bottom navigation, leaving map pins visible", { crop: true, notes: [
          { top: 37, bottom: 78, reach: 40, title: "Map callout", text: "Moved the card to the bottom." },
        ] }),
        "I replaced the map callout with a bottom card, keeping map pins visible and allowing users to explore sightings without interruption.",
        { notes: true, crop: true }),
    ],
    [
      card("before",
        screen("capture-before-1", "Previous identify screen with separate left and right side buttons")
          + screen("capture-before-2", "Previous progress page for confirming photos before matching"),
        "Taking another photo required navigating to a separate page. Retake actions were unclear, while duplicated left/right controls created confusion."),
      card("after",
        screen("capture-after-1", "Redesigned capture screen with an inactive Match button and a single left/right control")
          + screen("capture-after-2", "Capture screen after both photos, with an active Match button, retake chip, and completed sides", { notes: [
            { top: 5.5, bottom: 20, title: "Match button", text: "Clear active/ inactive states to reduce confusion." },
            { top: 76, bottom: 83, title: "Unified selection" },
          ] }),
        "I kept the entire capture flow on one screen, simplified left/right selection into a single control, clarified the Match action, and added a progress tracker to show completed photos.",
        { notes: true }),
    ],
    [
      card("before",
        screen("match-before", "Previous possible matches screen with long text descriptions under each photo"),
        "Match results had too much text, distracting users from the photos. User testing highlighted the need for direct visual comparison."),
      card("after",
        screen("match-after", "Redesigned possible matches with your photo above the best match and horizontally scrolling alternatives", { notes: [
          { top: 14.5, bottom: 64, title: "Photo comparison", text: "Your photo sits right above the best match." },
        ] }),
        "Prioritized photos, switched to horizontal scrolling for easier comparison, and removed unnecessary descriptions.",
        { notes: true }),
    ],
    [
      card("before",
        screen("condition-before-1", "Previous log sighting form with a single body condition toggle and limited body areas")
          + screen("condition-before-2", "Previous condition form allowing one condition per body area"),
        "Limited condition types and body areas, making it difficult to record multiple conditions in the same location."),
      card("after",
        screen("condition-after", "Redesigned body condition screen: tap a spot on the turtle to open a detailed sheet with condition, commensal, notes, and image", { extra: sheetLoop }),
        "Redesigned the input flow with dedicated sheets for each condition, supporting multiple entries per area and precise body selection for easier input."),
    ],
  ];

  return `
    <section class="bocil-dark adapenyu-iterations">
      <div class="bocil-section-intro bocil-shell">
        <h2>Testing<br /><span>&amp; Iteration</span></h2>
        <div><p>We tested AdaPenyu with conservationists and researchers from two organisations, evaluating photo capture, potential matches, and sighting logs to identify usability improvements.</p></div>
      </div>
      <div class="bocil-shell ap-iter-list">
        ${iterations.map(pair => `<div class="ap-iter">${pair.join("")}</div>`).join("")}
      </div>
    </section>`;
}

// Hand-drawn style workflow diagram for the AdaPenyu "Defining the product" section.
// Drawn in a fixed 1200 × 520 viewBox; CSS scales it (and scrolls it on narrow screens).

function pill({ cx, cy, w, h = 50, lines, emphasis = false, dashed = false }) {
  const x = cx - w / 2;
  const y = cy - h / 2;
  const r = h / 2;
  const lineGap = 19;
  const firstY = cy - ((lines.length - 1) * lineGap) / 2;
  const text = lines.map((line, i) => `<text class="ap-node-text${i === 0 ? " is-title" : ""}" x="${cx}" y="${firstY + i * lineGap}">${line}</text>`).join("");
  return `<g class="ap-node${emphasis ? " is-emphasis" : ""}${dashed ? " is-dashed" : ""}">
    <rect class="ap-stroke" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" />
    <rect class="ap-stroke-echo" x="${x + 1.4}" y="${y + 1.8}" width="${w - 1}" height="${h - 1}" rx="${r}" />
    ${text}
  </g>`;
}

const arrow = (d, dashed = false) => `<path class="ap-arrow${dashed ? " is-dashed" : ""}" d="${d}" marker-end="url(#ap-arrowhead)" />`;

export function AdaPenyuFlow() {
  return `<figure class="adapenyu-flow" aria-label="AdaPenyu workflow: divers and citizen scientists take photos and import them to the Mac app to log conditions and match turtles; rangers take photos and use AdaPenyu mobile to add information and match or add a turtle, then a scientist rechecks the record. All records are exported via CSV or an optional external API.">
    <div class="adapenyu-flow-scroll">
      <svg viewBox="0 0 1200 520" role="img" aria-hidden="true">
        <defs>
          <filter id="ap-rough" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
          </filter>
          <marker id="ap-arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          </marker>
        </defs>

        <!-- Lanes -->
        <text class="ap-lane-title" x="0" y="150">iOS</text>
        <text class="ap-lane-sub" x="0" y="172">Field capture</text>
        <text class="ap-lane-title" x="0" y="283">macOS</text>
        <text class="ap-lane-sub" x="0" y="305">Review and export</text>
        <path class="ap-divider" d="M0 226 H1090" />
        <text class="ap-caption" x="1200" y="230" text-anchor="end">Record logged</text>

        <!-- Actors -->
        <text class="ap-lane-title" x="223" y="58">Diver or citizen scientist</text>
        <text class="ap-lane-sub" x="223" y="80">Sees a sea turtle under the water</text>
        <text class="ap-lane-title" x="574" y="58">Ranger</text>
        <text class="ap-lane-sub" x="574" y="80">Sees a sea turtle on the beach</text>

        <!-- Connectors -->
        <g class="ap-arrows">
          ${arrow("M321 179 V258")}
          ${arrow("M729 153 H793")}
          ${arrow("M916 193 V258")}
          ${arrow("M321 312 V339")}
          ${arrow("M916 312 V342")}
          ${arrow("M420 370 H808")}
          <path class="ap-arrow" d="M916 396 V423 H1024 V448" marker-end="url(#ap-arrowhead)" />
          <path class="ap-arrow is-dashed" d="M916 423 H808 V448" marker-end="url(#ap-arrowhead)" />
        </g>
        <text class="ap-caption" x="614" y="358" text-anchor="middle">Records ready for export</text>

        <!-- Nodes -->
        ${pill({ cx: 321, cy: 153, w: 196, lines: ["Take photo"] })}
        ${pill({ cx: 651, cy: 153, w: 154, lines: ["Take photo"] })}
        ${pill({ cx: 916, cy: 153, w: 240, h: 80, lines: ["AdaPenyu mobile", "Add information", "Match or add a turtle"], emphasis: true })}
        ${pill({ cx: 321, cy: 286, w: 196, lines: ["Import photos to Mac"] })}
        ${pill({ cx: 916, cy: 286, w: 210, lines: ["Scientist recheck"] })}
        ${pill({ cx: 321, cy: 370, w: 196, h: 58, lines: ["Log conditions", "and match turtles"] })}
        ${pill({ cx: 916, cy: 370, w: 210, h: 52, lines: ["Export data"], emphasis: true })}
        ${pill({ cx: 808, cy: 476, w: 168, h: 54, lines: ["External API", "(optional)"], dashed: true })}
        ${pill({ cx: 1024, cy: 476, w: 168, h: 54, lines: ["CSV export", "AdaPenyu macOS"] })}
      </svg>
    </div>
  </figure>`;
}

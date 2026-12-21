import { quests, questCategories } from "../data/quests.js";
import metadata from "../data/mediaMetadata.json";
import { CaseStudyFooter } from "./CaseStudyFooter.js";

const questImages = import.meta.glob("../assets/quests/*.{jpg,png}", { eager: true, query: "?url", import: "default" });
const questImage = (name) => questImages[`../assets/${name}`];

function QuestFilter(label, category, count, active) {
  return `<button type="button" class="quest-filter${active ? " is-active" : ""}" data-quest-filter="${category}">${label} <span class="quest-filter-count">${count}</span></button>`;
}

// The intro under the title changes with the selected filter.
export const questIntros = {
  all: "I've always enjoyed learning new things and seeing where they take me. Outside of work, that curiosity has led me to pick up new hobbies, explore different creative outlets, and try things I probably wouldn't have otherwise. Some turn into long-term interests, while others are simply fun things to experiment with along the way. Here are a few of my favorite side quests.",
  Photography: "I've always enjoyed capturing little moments, places, and things that catch my eye. Whether it's through my phone or camera, photography gives me a reason to embrace what's right in front of me, pay closer attention to my surroundings, and appreciate everyday things from a different perspective.",
  Art: "Drawing has always been one of my favorite ways to let my imagination wander. I mostly work in Procreate, experimenting with different styles, colors, and ideas while exploring what I'm capable of creating. Along the way, illustration has helped me develop a stronger visual sense and bring more personality and attention to detail into my product design work.",
  Video: "From freelance gigs to personal projects, I've always enjoyed putting different pieces together to tell a story. I use DaVinci Resolve for editing and color grading, experimenting with pacing, tones, and visuals to create the right atmosphere. Every project gives me a chance to try something new and see how far I can take an idea.",
};

function QuestCard(quest, index) {
  if (quest.image) {
    const { width, height } = metadata[quest.image];
    const video = quest.embed ? ` data-embed="${quest.embed}" data-embed-ratio="${quest.embedRatio}"` : "";
    const column = quest.column !== undefined ? ` data-column="${quest.column}"` : "";
    const play = quest.embed ? `<span class="quest-card-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg></span>` : "";
    return `
    <article class="quest-card quest-card--photo${quest.embed ? " quest-card--video" : ""}" data-quest-card role="button" tabindex="0" data-category="${quest.category}" data-title="${quest.title}" data-image="${questImage(quest.image)}" data-ratio="${width} / ${height}" data-alt="${quest.alt}"${column}${video} style="--delay:${Math.min(index, 12) * 40}ms; aspect-ratio: ${width} / ${height}" aria-label="${quest.embed ? "Play" : "View"} ${quest.alt.toLowerCase()}">
      <img src="${questImage(quest.image)}" alt="${quest.alt}" />${play}
    </article>`;
  }
  return `
    <article class="quest-card quest-card--${quest.size}" data-quest-card role="button" tabindex="0" data-category="${quest.category}" data-title="${quest.title}"${quest.description ? ` data-description="${quest.description}"` : ""} style="--delay:${index * 60}ms" aria-label="View ${quest.title}">
      <div class="quest-card-info">
        <span class="quest-card-title">${quest.title}</span>
        <span class="quest-card-tag">${quest.category}</span>
      </div>
    </article>`;
}

function QuestLightbox() {
  return `
    <dialog class="quest-lightbox" aria-label="Playground preview" tabindex="-1">
      <span class="quest-lightbox-tag" data-quest-lightbox-tag></span>
      <div class="quest-lightbox-top-right">
        <button type="button" class="quest-lightbox-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <p class="quest-lightbox-count" data-quest-lightbox-count></p>
      </div>
      <button type="button" class="quest-lightbox-nav quest-lightbox-prev" aria-label="Previous side quest"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
      <button type="button" class="quest-lightbox-nav quest-lightbox-next" aria-label="Next side quest"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      <div class="quest-lightbox-media" data-quest-lightbox-media></div>
      <div class="quest-lightbox-caption">
        <p class="quest-lightbox-title" data-quest-lightbox-title></p>
        <p class="quest-lightbox-desc" data-quest-lightbox-desc hidden></p>
      </div>
    </dialog>`;
}

export function Playground() {
  return `
    <section class="playground shell" id="playground" aria-labelledby="playground-title">
      <div class="work-intro reveal">
        <h1 id="playground-title">Playground</h1>
        <p class="work-lead" data-quest-lead>${questIntros.all}</p>
      </div>
      <div class="quest-filters" role="tablist" aria-label="Filter side quests by category" data-quest-filters>
        ${QuestFilter("All", "all", quests.length, true)}
        ${questCategories.map((category) => QuestFilter(category, category, quests.filter((quest) => quest.category === category).length, false)).join("")}
      </div>
      <div class="quest-grid" data-quest-grid data-active-filter="all">
        ${quests.map(QuestCard).join("")}
      </div>
      ${QuestLightbox()}
    </section>
    ${CaseStudyFooter()}`;
}

import { quests, questCategories } from "../data/quests.js";

function QuestFilter(label, category, count, active) {
  return `<button type="button" class="quest-filter${active ? " is-active" : ""}" data-quest-filter="${category}">${label} <span class="quest-filter-count">${count}</span></button>`;
}

function QuestCard(quest, index) {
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
    <dialog class="quest-lightbox" aria-label="Side quest preview">
      <span class="quest-lightbox-tag" data-quest-lightbox-tag></span>
      <div class="quest-lightbox-top-right">
        <button type="button" class="quest-lightbox-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <p class="quest-lightbox-count" data-quest-lightbox-count></p>
      </div>
      <button type="button" class="quest-lightbox-nav quest-lightbox-prev" aria-label="Previous side quest"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
      <button type="button" class="quest-lightbox-nav quest-lightbox-next" aria-label="Next side quest"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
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
        <h1 id="playground-title">Side Quests</h1>
        <p class="work-lead">I've always enjoyed learning new things and seeing where they take me. Outside of work, that curiosity has led me to pick up new hobbies and explore different interests. Here are a few of my favorite side quests.</p>
      </div>
      <div class="quest-filters" role="tablist" aria-label="Filter side quests by category" data-quest-filters>
        ${QuestFilter("All", "all", quests.length, true)}
        ${questCategories.map((category) => QuestFilter(category, category, quests.filter((quest) => quest.category === category).length, false)).join("")}
      </div>
      <div class="quest-grid" data-quest-grid data-active-filter="all">
        ${quests.map(QuestCard).join("")}
      </div>
      ${QuestLightbox()}
    </section>`;
}

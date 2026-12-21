import highHopesScene from "../assets/high-hopes-homepage-left.png";
import highHopesHover from "../assets/high-hopes-homepage-right.png";
import { ProjectVisual } from "./ProjectVisual.js";
import typeLabHeaderImage from "../assets/typelab-compose.png";
import typeLabComposeVideo from "../assets/typelab-canvas-clean.mp4";
import typeLabComposePoster from "../assets/posters/typelab-canvas-clean.jpg";
import bocilFinalVideo from "../assets/bocil-home-screen.mp4";
import bocilVideoPoster from "../assets/posters/bocil-home-screen.jpg";
import sustainopiaImage from "../assets/sustainopia-cover.png";
import brewtimeTimer from "../assets/brewtime-timer.png";
import brewtimeHomeVideo from "../assets/brewtime-home-timer.mp4";
import brewtimeCoverVideo from "../assets/brewtime-cover-phone.mp4";
import brewtimeCoverPoster from "../assets/posters/brewtime-cover-phone.jpg";
import brewtimeRecipeBottom from "../assets/brewtime-recipe-bottom-reference.png";
import grabCardFront from "../assets/grab-card-1.png";
import grabCardBack from "../assets/grab-card-2.png";
import adapenyuCoverVideo from "../assets/adapenyu-cover-phone.mp4";
import adapenyuCoverPoster from "../assets/posters/adapenyu-cover-phone.jpg";

export function ProjectCover(project, texturedPreview = false) {
  if (project.id === "adapenyu") return `<div class="adapenyu-cover"><div class="adapenyu-cover-phone"><video autoplay muted loop playsinline preload="metadata" poster="${adapenyuCoverPoster}" aria-label="AdaPenyu camera identifying a sea turtle from its facial scale pattern"><source src="${adapenyuCoverVideo}" type="video/mp4" /></video></div></div>`;
  if (project.id === "grab") return `<div class="grab-cover"><div class="grab-cover-card"><img class="grab-cover-face grab-cover-front" src="${grabCardFront}" alt="GrabMerchant e-money card featuring a merchant handing an order to a delivery driver" /><img class="grab-cover-face grab-cover-back" src="${grabCardBack}" alt="" aria-hidden="true" /></div></div>`;
  if (project.id === "higher-hopes") return `<div class="high-hopes-home-cover"><img class="high-hopes-cover-default" src="${highHopesScene}" alt="High Hopes monkey at the foot of a cliff during a forest fire" /><img class="high-hopes-cover-hover" src="${highHopesHover}" alt="" aria-hidden="true" /></div>`;
  if (project.id === "brewtime") return `<div class="brewtime-cover">${texturedPreview
    // Work page: one frameless, centred screen with rounded top corners, like the AdaPenyu cover.
    ? `<div class="brewtime-cover-screen"><video autoplay muted loop playsinline preload="metadata" poster="${brewtimeCoverPoster}" aria-label="BrewTime guided brewing timer demonstration"><source src="${brewtimeCoverVideo}" type="video/mp4" /></video></div>`
    : `<div class="brewtime-cover-timer"><video autoplay muted loop playsinline preload="metadata" poster="${brewtimeTimer}" aria-label="BrewTime guided brewing timer demonstration"><source src="${brewtimeHomeVideo}" type="video/mp4" /></video></div><div class="brewtime-cover-recipe"><img src="${brewtimeRecipeBottom}" alt="BrewTime recipe steps and editing controls" /></div>`}</div>`;
  if (project.id === "sustainopia") {
    const photo = `<img class="project-cover-photo" src="${sustainopiaImage}" alt="Sustainopia architectural rendering of landscaped circular public spaces" />`;
    return texturedPreview ? `<div class="project-photo-preview">${photo}</div>` : photo;
  }
  const appPreview = project.id === "bocil" ? `<video class="project-cover-image" width="2218" height="1392" poster="${bocilVideoPoster}" autoplay muted loop playsinline preload="metadata" aria-label="Bocil macOS app demonstration"><source src="${bocilFinalVideo}" type="video/mp4" /></video>` : project.id === "typelab" ? (texturedPreview ? `<video class="project-cover-image" poster="${typeLabComposePoster}" autoplay muted loop playsinline preload="metadata" aria-label="TypeLab Compose canvas demonstration"><source src="${typeLabComposeVideo}" type="video/mp4" /></video>` : `<img class="project-cover-image" src="${typeLabHeaderImage}" alt="TypeLab Compose interface with typography controls and a layout canvas" />`) : ProjectVisual();
  if (texturedPreview && ["bocil", "typelab"].includes(project.id)) {
    return `<div class="project-cover-image project-app-preview" ${project.id === "bocil" ? "data-bocil-preview-motion" : ""}>${appPreview.replace('class="project-cover-image"', 'class="project-app-media"')}</div>${project.id === "bocil" ? '<canvas class="bocil-motion-frame" aria-hidden="true"></canvas>' : ''}`;
  }
  return appPreview;
}

export function ProjectCard(project, index) {
  const projectHref = ["adapenyu", "bocil", "typelab", "brewtime", "sustainopia", "higher-hopes", "grab"].includes(project.id) ? `#/work/${project.id}` : "#/work";
  return `
    <article class="project-card reveal" data-project="${project.id}" style="--delay:${index * 70}ms">
      <a href="${projectHref}" aria-label="View ${project.title} project">
        <div class="project-visual tone-${project.tone}">
          ${ProjectCover(project, true)}
          ${project.status ? `<span class="project-status">${project.status}</span>` : ""}
        </div>
        <div class="project-info">
          <div class="project-title-row">
            <h3>${project.title}</h3>
            <div class="project-chips">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          </div>
          <p>${project.summary}</p>
        </div>
      </a>
    </article>`;
}

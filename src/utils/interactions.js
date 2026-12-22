import { questIntros } from "../components/Playground.js";
import { initBocilPreviewMotion } from "./bocilPreviewMotion.js";
import { initVideoCameraMotion } from "./videoCameraMotion.js";
import { initVideoSwitch } from "./videoSwitch.js";

let headerScrollController;

export function initInteractions(currentRoute = "home") {
  headerScrollController?.abort();
  headerScrollController = new AbortController();
  initBocilPreviewMotion(headerScrollController.signal);
  initVideoCameraMotion(headerScrollController.signal);
  initVideoSwitch(headerScrollController.signal);
  document.querySelectorAll("video[data-playback-rate]").forEach((video) => {
    const rate = Number(video.dataset.playbackRate);
    if (Number.isFinite(rate) && rate > 0) {
      video.defaultPlaybackRate = rate;
      video.playbackRate = rate;
    }
  });
  document.querySelectorAll("[data-header-head-cycle]").forEach(image => {
    const signal = headerScrollController.signal;
    // These export names describe the head side, rather than its gaze direction.
    const poses = { left: image.dataset.headRight, middle: image.dataset.headMiddle, right: image.dataset.headLeft };
    let currentPose = "middle";
    const showPose = pose => {
      if (currentPose === pose && image.getAttribute("src") === poses[pose]) return;
      currentPose = pose;
      image.src = poses[pose];
    };
    showPose("middle");
    Object.values(poses).forEach(src => {
      const preload = new Image();
      preload.src = src;
      preload.decode().catch(() => {});
    });
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch") return;
      const rect = image.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const monkeyX = rect.left + rect.width * .433;
      const middleZone = rect.width * .055;
      showPose(event.clientX < monkeyX - middleZone ? "left" : event.clientX > monkeyX + middleZone ? "right" : "middle");
    }, { passive: true, signal });
    document.documentElement.addEventListener("pointerleave", () => showPose("middle"), { signal });
    window.addEventListener("blur", () => showPose("middle"), { signal });
  });
  const header = document.querySelector("[data-header]");
  initAvatarEyes(headerScrollController.signal);
  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".main-nav");

  menuButton?.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.querySelector(".menu-glyph").textContent = open ? "−" : "+";
  });

  const navLinks = [...(nav?.querySelectorAll("a") ?? [])];

  const setActiveLink = (activeLink) => {
    navLinks.forEach((link) => {
      const active = link === activeLink;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  const activeRoute = ["adapenyu", "bocil", "typelab", "brewtime", "sustainopia", "higher-hopes", "grab"].includes(currentRoute) ? "work" : currentRoute;
  setActiveLink(navLinks.find((link) => link.dataset.route === activeRoute));

  navLinks.forEach((link) => link.addEventListener("click", () => {
    setActiveLink(link);
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.querySelector(".menu-glyph").textContent = "+";
  }));

  const questGrid = document.querySelector("[data-quest-grid]");
  const questFilterButtons = [...document.querySelectorAll("[data-quest-filter]")];
  if (questGrid && questFilterButtons.length) {
    const questCards = [...questGrid.querySelectorAll("[data-quest-card]")];
    // Positioned masonry, computed here rather than via CSS column-count: Safari
    // miscalculates column breaks whenever children are hidden/shown (exactly what
    // the filters do), leaving ghost boxes and orphaned hover overlays.
    // The All tab mixes everything in a fresh random order on each visit; single categories keep their curated order.
    const shuffledQuestCards = [...questCards];
    for (let index = shuffledQuestCards.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [shuffledQuestCards[index], shuffledQuestCards[swap]] = [shuffledQuestCards[swap], shuffledQuestCards[index]];
    }
    const questOrder = () => (questGrid.dataset.activeFilter === "all" ? shuffledQuestCards : questCards);
    const layoutQuestGrid = () => {
      const gap = 16;
      const columns = window.innerWidth <= 680 ? 1 : window.innerWidth <= 1050 ? 2 : 4;
      const columnWidth = (questGrid.clientWidth - gap * (columns - 1)) / columns;
      const columnHeights = new Array(columns).fill(0);
      // On the 4-column grid, curated cards (data-column) go in their own column, in order;
      // anything else, and the narrower layouts, fill the shortest column.
      const visible = questOrder().filter((card) => !card.hidden);
      const curated = columns === 4 && questGrid.dataset.activeFilter !== "all" ? visible.filter((card) => card.dataset.column !== undefined) : [];
      const ordered = curated.length ? [...curated, ...visible.filter((card) => !curated.includes(card))] : visible;
      const lastInColumn = new Array(columns).fill(null);
      ordered.forEach((card) => {
        card.style.removeProperty("height");
        card.style.setProperty("--quest-w", `${columnWidth}px`);
        const fixedColumn = curated.includes(card) ? Number(card.dataset.column) : -1;
        const columnIndex = fixedColumn >= 0 ? fixedColumn : columnHeights.indexOf(Math.min(...columnHeights));
        const y = columnHeights[columnIndex];
        card.style.setProperty("--quest-x", `${columnIndex * (columnWidth + gap)}px`);
        card.style.setProperty("--quest-y", `${y}px`);
        columnHeights[columnIndex] = y + card.getBoundingClientRect().height + gap;
        lastInColumn[columnIndex] = card;
      });
      // Photography columns end on one line: trim the last card of each longer column (the photo
      // crops to fit) down to the shortest column's bottom. Art keeps its natural, uneven ends.
      if (questGrid.dataset.activeFilter === "Photography" && curated.length && curated.length === ordered.length) {
        const bottom = Math.min(...columnHeights.filter((height, index) => lastInColumn[index]));
        lastInColumn.forEach((card, index) => {
          if (!card) return;
          const excess = columnHeights[index] - bottom;
          if (excess > 0.5) {
            card.style.height = `${card.getBoundingClientRect().height - excess}px`;
            columnHeights[index] = bottom;
          }
        });
      }
      questGrid.style.height = `${Math.max(0, ...columnHeights) - gap}px`;
      questGrid.classList.add("is-laid-out");
    };
    const applyQuestFilter = (category) => {
      questGrid.dataset.activeFilter = category;
      const lead = document.querySelector("[data-quest-lead]");
      if (lead) lead.textContent = questIntros[category] ?? questIntros.all;
      questCards.forEach((card) => { card.hidden = category !== "all" && card.dataset.category !== category; });
      questFilterButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.questFilter === category));
      layoutQuestGrid();
    };
    questFilterButtons.forEach((button) => button.addEventListener("click", () => applyQuestFilter(button.dataset.questFilter)));
    layoutQuestGrid();
    let questResizeFrame;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(questResizeFrame);
      questResizeFrame = requestAnimationFrame(layoutQuestGrid);
    }, { passive: true, signal: headerScrollController.signal });
    // Safari can report the grid's width before the page has settled; lay out again whenever it changes.
    if ("ResizeObserver" in window) {
      let lastGridWidth = questGrid.clientWidth;
      const gridObserver = new ResizeObserver(() => {
        if (questGrid.clientWidth === lastGridWidth) return;
        lastGridWidth = questGrid.clientWidth;
        cancelAnimationFrame(questResizeFrame);
        questResizeFrame = requestAnimationFrame(layoutQuestGrid);
      });
      gridObserver.observe(questGrid);
      headerScrollController.signal.addEventListener("abort", () => gridObserver.disconnect());
    }

    const questLightbox = document.querySelector(".quest-lightbox");
    if (questLightbox) {
      const lightboxAspect = { tall: "3 / 4", medium: "1 / 1", short: "4 / 3" };
      const lightboxMedia = questLightbox.querySelector("[data-quest-lightbox-media]");
      const lightboxTag = questLightbox.querySelector("[data-quest-lightbox-tag]");
      const lightboxCount = questLightbox.querySelector("[data-quest-lightbox-count]");
      const lightboxTitle = questLightbox.querySelector("[data-quest-lightbox-title]");
      const lightboxDesc = questLightbox.querySelector("[data-quest-lightbox-desc]");
      const lightboxPrev = questLightbox.querySelector(".quest-lightbox-prev");
      const lightboxNext = questLightbox.querySelector(".quest-lightbox-next");
      let activeIndex = 0;

      const visibleQuestCards = () => questOrder().filter((card) => !card.hidden);

      const showQuestAt = (index) => {
        const cards = visibleQuestCards();
        if (!cards.length) return;
        activeIndex = (index + cards.length) % cards.length;
        const card = cards[activeIndex];
        const size = [...card.classList].find((name) => name.startsWith("quest-card--"))?.replace("quest-card--", "");
        lightboxMedia.style.setProperty("--lightbox-ar", card.dataset.ratio ?? lightboxAspect[size] ?? "1 / 1");
        lightboxMedia.classList.toggle("has-image", Boolean(card.dataset.image));
        lightboxMedia.replaceChildren();
        if (card.dataset.embed) {
          lightboxMedia.style.setProperty("--lightbox-ar", card.dataset.embedRatio);
          const frame = document.createElement("iframe");
          frame.src = card.dataset.embed;
          frame.title = card.dataset.title || card.dataset.alt || "Video";
          frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
          frame.allowFullscreen = true;
          frame.referrerPolicy = "strict-origin-when-cross-origin";
          lightboxMedia.append(frame);
        } else if (card.dataset.image) {
          const image = document.createElement("img");
          image.src = card.dataset.image;
          image.alt = card.dataset.alt ?? "";
          lightboxMedia.append(image);
        }
        lightboxTag.textContent = card.dataset.category;
        lightboxTitle.textContent = card.dataset.title;
        lightboxTitle.hidden = !card.dataset.title;
        lightboxDesc.hidden = !card.dataset.description;
        lightboxDesc.textContent = card.dataset.description ?? "";
        lightboxCount.textContent = `${activeIndex + 1} / ${cards.length}`;
        const multiple = cards.length > 1;
        lightboxPrev.hidden = !multiple;
        lightboxNext.hidden = !multiple;
      };

      questCards.forEach((card) => {
        const openFromCard = () => {
          showQuestAt(visibleQuestCards().indexOf(card));
          questLightbox.showModal();
        };
        card.addEventListener("click", openFromCard);
        card.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openFromCard(); }
        });
      });

      questLightbox.querySelector(".quest-lightbox-close").addEventListener("click", () => questLightbox.close());
      lightboxPrev.addEventListener("click", () => showQuestAt(activeIndex - 1));
      lightboxNext.addEventListener("click", () => showQuestAt(activeIndex + 1));
      questLightbox.addEventListener("click", (event) => { if (event.target === questLightbox) questLightbox.close(); });
      questLightbox.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") showQuestAt(activeIndex + 1);
        if (event.key === "ArrowLeft") showQuestAt(activeIndex - 1);
      });
      questLightbox.addEventListener("close", () => { document.body.classList.remove("quest-lightbox-open"); lightboxMedia.replaceChildren(); }); // also stops a playing video
      // There's no native "open" event on <dialog>; wrap showModal to lock body scroll.
      const openQuestLightbox = questLightbox.showModal.bind(questLightbox);
      questLightbox.showModal = () => { document.body.classList.add("quest-lightbox-open"); openQuestLightbox(); questLightbox.focus(); }; // focus the dialog, not the close button, so no focus ring shows on open
    }
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const loopGallery = document.querySelector("[data-loop-gallery]");
  const loopPanels = [...document.querySelectorAll("[data-loop-panel]")];
  let galleryPhase = 0;
  let galleryTarget = 0;
  let galleryFrame;
  const paintLoopGallery = () => {
    galleryPhase += (galleryTarget - galleryPhase) * .12;
    loopPanels.forEach((panel, index) => {
      const slot = ((index - galleryPhase) % loopPanels.length + loopPanels.length) % loopPanels.length;
      panel.style.setProperty("--slot", slot.toFixed(3));
      panel.style.zIndex = String(Math.round((loopPanels.length - slot) * 10));
    });
    if (Math.abs(galleryTarget - galleryPhase) > .001) galleryFrame = requestAnimationFrame(paintLoopGallery);
  };

  const moveGallery = (amount) => {
    galleryTarget += amount;
    cancelAnimationFrame(galleryFrame);
    galleryFrame = requestAnimationFrame(paintLoopGallery);
  };

  if (loopGallery) {
    const galleryTitle = loopGallery.querySelector("[data-gallery-title]");
    const galleryChips = loopGallery.querySelector("[data-gallery-chips]");
    const showProjectTitle = (panel) => {
      if (galleryTitle) galleryTitle.textContent = panel.dataset.projectTitle;
      if (galleryChips) {
        galleryChips.innerHTML = panel.dataset.projectTags
          .split("|")
          .map((tag) => `<span>${tag}</span>`)
          .join("");
        galleryChips.classList.add("is-visible");
      }
    };
    const showDefaultTitle = () => {
      if (galleryTitle) galleryTitle.textContent = galleryTitle.dataset.defaultTitle;
      if (galleryChips) {
        galleryChips.classList.remove("is-visible");
        galleryChips.innerHTML = "";
      }
    };

    let hoveredPanel = null;
    const activatePanel = (panel) => {
      if (hoveredPanel === panel) return;
      hoveredPanel?.classList.remove("is-hovered");
      hoveredPanel = panel;
      hoveredPanel?.classList.add("is-hovered");
      if (hoveredPanel) showProjectTitle(hoveredPanel);
      else showDefaultTitle();
    };

    loopGallery.addEventListener("pointermove", (event) => {
      const candidates = loopPanels
        .map((panel) => ({ panel, rect: panel.getBoundingClientRect() }))
        .filter(({ rect }) => (
          event.clientX >= rect.left && event.clientX <= rect.right &&
          event.clientY >= rect.top && event.clientY <= rect.bottom
        ))
        .sort((a, b) => (event.clientY - a.rect.top) - (event.clientY - b.rect.top));

      activatePanel(candidates[0]?.panel ?? null);
    });

    loopGallery.addEventListener("pointerleave", () => activatePanel(null));

    loopPanels.forEach((panel) => {
      panel.addEventListener("focus", () => activatePanel(panel));
      panel.addEventListener("blur", () => activatePanel(null));
    });

    loopGallery.addEventListener("wheel", (event) => {
      event.preventDefault();
      activatePanel(null);
      moveGallery(event.deltaY * .0032);
    }, { passive: false });

    let touchY = 0;
    loopGallery.addEventListener("touchstart", (event) => {
      activatePanel(null);
      touchY = event.touches[0].clientY;
    }, { passive: true });
    loopGallery.addEventListener("touchmove", (event) => {
      const nextY = event.touches[0].clientY;
      moveGallery((touchY - nextY) * .012);
      touchY = nextY;
    }, { passive: true });

    loopGallery.addEventListener("keydown", (event) => {
      if (["ArrowDown", "ArrowRight"].includes(event.key)) moveGallery(.8);
      if (["ArrowUp", "ArrowLeft"].includes(event.key)) moveGallery(-.8);
    });
    paintLoopGallery();
  }

  const keychainScene = document.querySelector("[data-keychain-scene]");
  const keychainObject = document.querySelector("[data-keychain-object]");
  if (keychainScene && keychainObject) {
    const keychainCards = [...keychainObject.querySelectorAll("[data-keychain-card]")];
    let activeCard = null;
    const activateKeychainCard = (card) => {
      if (activeCard === card) return;
      activeCard = card;
      const activeIndex = card ? Number(card.dataset.cardIndex) : null;

      keychainCards.forEach((item, index) => {
        item.classList.toggle("is-active", item === card);
        if (!card) {
          ["--live-angle", "--live-shift", "--live-y", "--live-z"].forEach((property) => item.style.removeProperty(property));
          item.style.zIndex = "";
          return;
        }
        const distance = index - activeIndex;
        item.style.setProperty("--live-angle", `${distance * 11}deg`);
        item.style.setProperty("--live-shift", `${distance * 9}px`);
        item.style.setProperty("--live-y", item === card ? "-10px" : `${Math.abs(distance) * 3}px`);
        item.style.setProperty("--live-z", item === card ? "85px" : `${-Math.abs(distance) * 12}px`);
        item.style.zIndex = item === card ? "45" : String(20 - Math.abs(distance));
      });
    };

    keychainScene.addEventListener("pointermove", (event) => {
      const rect = keychainScene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      keychainObject.style.setProperty("--key-rx", `${y * -7}deg`);
      keychainObject.style.setProperty("--key-ry", `${x * 9}deg`);
      const card = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-keychain-card]");
      if (card && keychainObject.contains(card)) activateKeychainCard(card);
    });
    keychainScene.addEventListener("pointerleave", () => {
      keychainObject.style.setProperty("--key-rx", "0deg");
      keychainObject.style.setProperty("--key-ry", "0deg");
      activateKeychainCard(null);
    });
    keychainCards.forEach((card) => {
      card.addEventListener("focus", () => activateKeychainCard(card));
      card.addEventListener("blur", () => activateKeychainCard(null));
    });
  }

  const paperDeck = document.querySelector("[data-paper-deck]");
  const paperSheets = [...document.querySelectorAll("[data-paper-sheet]")];
  let paperFrame;
  const paintPaperDeck = () => {
    const viewportHeight = window.innerHeight;
    const rect = paperDeck?.getBoundingClientRect();
    const scrollDistance = Math.max(1, (paperDeck?.offsetHeight ?? viewportHeight) - viewportHeight);
    const deckProgress = Math.max(0, Math.min(1, -(rect?.top ?? 0) / scrollDistance));
    const travel = Math.max(viewportHeight * .95, 760);

    paperSheets.forEach((sheet, index) => {
      const localProgress = index === 0
        ? 1
        : Math.max(0, Math.min(1, deckProgress * (paperSheets.length - 1) - (index - 1)));
      const eased = 1 - Math.pow(1 - localProgress, 3);
      const direction = index % 2 ? 1 : -1;
      sheet.style.setProperty("--paper-y", `${(1 - eased) * travel}px`);
      sheet.style.setProperty("--paper-turn", `${(1 - eased) * direction * 1.1}deg`);
      sheet.style.zIndex = String(index + 2);
    });
    paperFrame = undefined;
  };
  const requestPaperPaint = () => {
    if (!paperFrame) paperFrame = requestAnimationFrame(paintPaperDeck);
  };
  if (paperDeck && paperSheets.length) {
    paintPaperDeck();
    window.addEventListener("scroll", requestPaperPaint, { passive: true });
    window.addEventListener("resize", requestPaperPaint, { passive: true });
  }

  // Grain stays anchored to the viewport through CSS fixed backgrounds.
  window.__pencilTrailAbort?.abort();
  const pencilTrail = document.querySelector("[data-pencil-trail]");
  const precisePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (pencilTrail && precisePointer && !reducedMotion) {
    const context = pencilTrail.getContext("2d");
    const points = [];
    const controller = new AbortController();
    window.__pencilTrailAbort = controller;
    let trailFrame;

    const sizeTrail = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      pencilTrail.width = Math.round(window.innerWidth * scale);
      pencilTrail.height = Math.round(window.innerHeight * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const trailDuration = 480;
    const paintPencilTrail = (now) => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.lineCap = "round";
      context.lineJoin = "round";
      while (points.length && now - points[0].born >= trailDuration) points.shift();

      // Midpoint curves share endpoints and tangents, keeping turns continuous.
      for (let index = 1; index < points.length; index += 1) {
        const previous = points[index - 1];
        const point = points[index];
        const next = points[index + 1];
        const start = index === 1 ? previous : {
          x: (previous.x + point.x) / 2,
          y: (previous.y + point.y) / 2,
        };
        const end = next ? {
          x: (point.x + next.x) / 2,
          y: (point.y + next.y) / 2,
        } : point;
        const strength = Math.max(0, 1 - (now - previous.born) / trailDuration);
        context.strokeStyle = `rgba(255,255,255,${strength * .7})`;
        context.lineWidth = .72 + strength * .38;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.quadraticCurveTo(point.x, point.y, end.x, end.y);
        context.stroke();

        context.strokeStyle = `rgba(255,255,255,${strength * .22})`;
        context.lineWidth = .45;
        context.beginPath();
        context.moveTo(start.x + .5, start.y - .5);
        context.quadraticCurveTo(point.x + .5, point.y - .5, end.x + .5, end.y - .5);
        context.stroke();
      }

      if (points.length) trailFrame = requestAnimationFrame(paintPencilTrail);
      else trailFrame = undefined;
    };

    document.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const samples = event.getCoalescedEvents?.();
      const born = performance.now();
      for (const sample of samples?.length ? samples : [event]) {
        const previous = points.at(-1);
        if (previous && Math.hypot(sample.clientX - previous.x, sample.clientY - previous.y) < .5) continue;
        points.push({ x: sample.clientX, y: sample.clientY, born });
      }
      // Bound work even on devices delivering very high frequency input.
      if (points.length > 512) points.splice(0, points.length - 512);
      if (points.length && !trailFrame) trailFrame = requestAnimationFrame(paintPencilTrail);
    }, { passive: true, signal: controller.signal });
    const clearTrail = () => {
      cancelAnimationFrame(trailFrame);
      trailFrame = undefined;
      points.length = 0;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
    controller.signal.addEventListener("abort", clearTrail, { once: true });
    document.documentElement.addEventListener("pointerleave", clearTrail, { signal: controller.signal });
    window.addEventListener("blur", clearTrail, { signal: controller.signal });
    window.addEventListener("resize", sizeTrail, { passive: true, signal: controller.signal });
    sizeTrail();
  }

  const brand = header.querySelector(".brand");
  const projectHero = document.querySelector(".bocil-case .bocil-hero");
  const composeMedia = document.querySelector(".typelab-compose-media");
  const texture = document.querySelector(".texture");
  const mainNav = header.querySelector(".main-nav");
  // Is the page behind the nav dark? Walk up from what's under the nav's centre to the first
  // mostly-opaque background colour and check its luminance.
  // The first mostly-opaque background colour behind a point, as [r, g, b], or null for the page itself.
  const colorBehind = (x, y) => {
    for (const el of document.elementsFromPoint(x, y)) {
      if (el.closest(".site-header") || el.matches(".texture, .nav-grain, .ios-top-tint")) continue;
      for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
        const match = getComputedStyle(node).backgroundColor.match(/rgba?\(([^)]+)\)/);
        if (!match) continue;
        const [r, g, b, a = 1] = match[1].split(",").map(Number);
        if (a > .5) return [r, g, b];
      }
      return null;
    }
    return null;
  };
  const isDarkBehind = (x, y) => {
    const rgb = colorBehind(x, y);
    return Boolean(rgb) && (.2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2]) / 255 < .45;
  };
  const topStrip = document.querySelector(".ios-top-tint");
  const pageColor = getComputedStyle(document.body).backgroundColor;
  const updateNavTone = () => {
    if (topStrip && getComputedStyle(topStrip).display !== "none") {
      const rgb = colorBehind(window.innerWidth / 2, topStrip.offsetHeight + 2);
      topStrip.style.setProperty("--top-strip", rgb ? `rgb(${rgb.join(",")})` : pageColor);
    }
    const target = mainNav?.offsetParent ? mainNav : menuButton;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    header.classList.toggle("is-on-dark", isDarkBehind(rect.left + rect.width / 2, rect.top + rect.height / 2));
  };
  const navGrain = document.querySelector(".nav-grain");
  const brandMark = header.querySelector(".brand-mark");
  const placeGrainHole = () => {
    if (!navGrain || !brandMark) return;
    const box = brandMark.getBoundingClientRect();
    navGrain.style.setProperty("--brand-x", `${box.left + box.width / 2}px`);
    navGrain.style.setProperty("--brand-y", `${box.top + box.height / 2}px`);
    navGrain.style.setProperty("--brand-r", `${box.width / 2 + 1}px`);
  };
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 30);
    requestAnimationFrame(placeGrainHole);
    setTimeout(placeGrainHole, 350); // again once the brand's scroll nudge has finished
    updateNavTone();
    const showBack = Boolean(projectHero && projectHero.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom);
    brand.classList.toggle("is-project-back", showBack);
    brand.setAttribute("aria-label", showBack ? "Back to Work" : "Go to work");
    if (composeMedia && texture) {
      const rect = composeMedia.getBoundingClientRect();
      const styleCard = composeMedia.querySelector(".typelab-compose-style");
      const top = Math.min(rect.top, styleCard?.getBoundingClientRect().top ?? rect.top);
      const clampToViewport = (value) => Math.max(0, Math.min(window.innerHeight, value));
      texture.style.setProperty("--compose-texture-top", `${clampToViewport(top)}px`);
      texture.style.setProperty("--compose-texture-bottom", `${clampToViewport(rect.bottom)}px`);
    }
  };
  window.addEventListener("scroll", updateHeader, { passive: true, signal: headerScrollController.signal });
  window.addEventListener("resize", updateHeader, { passive: true, signal: headerScrollController.signal });
  updateHeader();
  const movingTracks = [...document.querySelectorAll(".sustainopia-drawings-track, .sustainopia-render-track")];
  const gallerySignal = headerScrollController.signal;
  movingTracks.forEach(track => {
    const viewport = track.parentElement;
    const speed = track.classList.contains("sustainopia-drawings-track") ? 150 : 120;
    let offset = 0;
    let lastTime;
    let frame;
    let paused = false;
    let ignoreHoverUntilMove = false;
    const pause = () => { if (!ignoreHoverUntilMove) paused = true; };
    const resume = () => { paused = false; ignoreHoverUntilMove = false; };
    viewport.addEventListener("pointerenter", pause, { signal: gallerySignal });
    viewport.addEventListener("pointerleave", resume, { signal: gallerySignal });
    viewport.addEventListener("pointermove", () => {
      ignoreHoverUntilMove = false;
      paused = true;
    }, { signal: gallerySignal });
    viewport.addEventListener("keydown", event => { if (event.key === "Tab") paused = true; }, { signal: gallerySignal });
    viewport.addEventListener("focusout", event => { if (!viewport.contains(event.relatedTarget)) resume(); }, { signal: gallerySignal });
    viewport.addEventListener("galleryresume", () => {
      paused = false;
      ignoreHoverUntilMove = true;
      // Focus must never horizontally scroll the clipped track into view.
      viewport.scrollLeft = 0;
    }, { signal: gallerySignal });
    const tick = time => {
      const delta = lastTime === undefined ? 0 : Math.min((time - lastTime) / 1000, .05);
      lastTime = time;
      if (!paused && !document.body.classList.contains("sustainopia-modal-open")) {
        const width = track.firstElementChild.getBoundingClientRect().width;
        if (width > 0) offset = (offset + delta * speed) % width;
        track.style.setProperty("--gallery-offset", `${-offset}px`);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    gallerySignal.addEventListener("abort", () => cancelAnimationFrame(frame), { once: true });
  });

  const lightbox = document.querySelector(".sustainopia-lightbox");
  if (lightbox) {
    let opener;
    document.querySelectorAll(".sustainopia-zoom-trigger").forEach(button => {
      button.addEventListener("click", () => {
        opener = button;
        lightbox.classList.toggle("is-render", Boolean(button.closest(".sustainopia-render-window")));
        const image = lightbox.querySelector("img");
        image.src = button.dataset.zoomSrc;
        image.alt = button.dataset.zoomLabel;
        lightbox.querySelector(".sustainopia-lightbox-caption").textContent = button.dataset.zoomLabel;
        lightbox.querySelector(".sustainopia-lightbox-scroll").scrollTo(0, 0);
        lightbox.classList.remove("is-zoomed");
        lightbox.showModal();
        document.body.classList.add("sustainopia-modal-open");
      });
    });
    lightbox.querySelector(".sustainopia-lightbox-close").addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
    lightbox.querySelector("img").addEventListener("click", () => lightbox.classList.toggle("is-zoomed"));
    lightbox.addEventListener("close", () => {
      document.body.classList.remove("sustainopia-modal-open");
      const viewport = opener?.closest(".sustainopia-drawings-window, .sustainopia-render-window");
      const clearGalleryFocus = () => {
        const active = document.activeElement;
        if (viewport?.contains(active) || active === viewport) active.blur();
      };
      clearGalleryFocus();
      requestAnimationFrame(clearGalleryFocus);
      viewport?.dispatchEvent(new Event("galleryresume"));
    });
  }
}

// Header avatar: pupils look toward the cursor, and the eyes blink every few seconds.
// The header is re-rendered on each page, so listeners start once and always use the current avatar.
let avatarEyesStarted = false;
function initAvatarEyes() {
  if (avatarEyesStarted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  avatarEyesStarted = true;
  const currentAvatar = () => document.querySelector("[data-avatar]");
  const reach = { x: 26, y: 16 }; // how far a pupil may travel inside the lens, in drawing units
  let frame;
  const look = (clientX, clientY) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const avatar = currentAvatar();
      const box = avatar?.getBoundingClientRect();
      if (!box?.width) return;
      const view = avatar.viewBox.baseVal;
      const scale = box.width / view.width;
      avatar.querySelectorAll("[data-pupil]").forEach((pupil) => {
        const cx = box.left + (Number(pupil.getAttribute("cx")) - view.x) * scale;
        const cy = box.top + (Number(pupil.getAttribute("cy")) - view.y) * scale;
        const dx = clientX - cx;
        const dy = clientY - cy;
        const distance = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, distance / 260);
        pupil.style.transform = `translate(${(dx / distance) * reach.x * pull}px, ${(dy / distance) * reach.y * pull}px)`;
      });
    });
  };
  window.addEventListener("pointermove", (event) => look(event.clientX, event.clientY), { passive: true });
  document.documentElement.addEventListener("pointerleave", () => currentAvatar()?.querySelectorAll("[data-pupil]").forEach((pupil) => { pupil.style.transform = ""; }));
  const blink = () => {
    const avatar = currentAvatar();
    if (!avatar) return;
    avatar.classList.add("is-blinking");
    setTimeout(() => avatar.classList.remove("is-blinking"), 150);
  };
  const scheduleBlink = () => {
    setTimeout(() => {
      blink();
      if (Math.random() < .25) setTimeout(blink, 300); // the occasional double blink
      scheduleBlink();
    }, 2500 + Math.random() * 3500);
  };
  scheduleBlink();
}

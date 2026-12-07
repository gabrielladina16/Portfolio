// Segmented toggle that swaps between videos in one panel.
// The media loader only plays visible videos, so hiding/showing is enough to pause/resume.
export function initVideoSwitch(signal) {
  document.querySelectorAll("[data-video-switch]").forEach((panel) => {
    const buttons = [...panel.querySelectorAll("[data-video-target]")];
    const videos = [...panel.querySelectorAll("video[data-video-key]")];
    const copies = [...panel.querySelectorAll("[data-video-copy]")];
    buttons.forEach((button) => button.addEventListener("click", () => {
      const key = button.dataset.videoTarget;
      buttons.forEach((b) => b.setAttribute("aria-selected", String(b === button)));
      copies.forEach((copy) => { copy.hidden = copy.dataset.videoCopy !== key; });
      videos.forEach((video) => {
        const show = video.dataset.videoKey === key;
        if (show === !video.hidden) return;
        video.hidden = !show;
        if (show) {
          video.currentTime = 0;
          if (video.readyState >= 2) video.play().catch(() => {});
        } else video.pause();
      });
    }, { signal }));
  });
}

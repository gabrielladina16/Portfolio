// Zoom "camera" + tap markers for case study videos, keyed to the video's own playback time.
// Markup:
//   <div data-camera-keys='[[time, zoom, focusY], ...]'>   ← transformed wrapper, centred in a clipping panel
//     <video>…</video>
//     <span class="video-tap" data-tap="appear,press,end" style="--x:80%;--y:91%"></span>
//   </div>
// focusY (0–1 of the video box) is brought to the panel's vertical centre as the zoom rises;
// the phone always stays horizontally centred.

const smooth = (p) => p * p * (3 - 2 * p);

function cameraAt(keys, time) {
  const end = keys.findIndex((key) => key[0] > time);
  if (end === 0) return keys[0].slice(1);
  if (end === -1) return keys[keys.length - 1].slice(1);
  const from = keys[end - 1];
  const to = keys[end];
  const ease = smooth((time - from[0]) / (to[0] - from[0]));
  return from.slice(1).map((value, index) => value + (to[index + 1] - value) * ease);
}

// Bouncy "about to tap" pulse, then a press + ripple.
function tapAt([appear, press, end], time) {
  if (time < appear || time > end) return null;
  if (time < press) {
    const t = time - appear;
    const fadeIn = Math.min(1, t / .2);
    // One bounce stretched over the whole lead-in: it lands back at 1 exactly at the
    // press while still moving down, so it flows straight into the press without a hold.
    const bounce = 1 + .14 * Math.sin(Math.PI * Math.min(1, t / (press - appear)));
    return { scale: (.6 + .4 * smooth(fadeIn)) * bounce, opacity: fadeIn, ripple: 0, rippleOpacity: 0 };
  }
  const p = Math.min(1, (time - press) / (end - press));
  return { scale: 1 - .22 * Math.sin(Math.PI * Math.min(1, p * 2)), opacity: 1 - smooth(p), ripple: 1 + 1.1 * smooth(p), rippleOpacity: .9 * (1 - p) };
}

export function initVideoCameraMotion(signal) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-camera-keys]").forEach((stage) => {
    const video = stage.querySelector("video");
    if (!video) return;
    let keys;
    try { keys = JSON.parse(stage.dataset.cameraKeys); } catch (error) { console.warn("Invalid data-camera-keys", error); return; }
    const taps = [...stage.querySelectorAll("[data-tap]")].map((el) => ({ el, times: el.dataset.tap.split(",").map(Number) }));
    let frame;
    const draw = () => {
      const time = video.currentTime;
      if (!reduced) {
        const [zoom, focusY] = cameraAt(keys, time);
        // Move focusY to the centre, scaled with how far we've zoomed in.
        const centring = Math.min(1, Math.max(0, zoom - 1) / .5);
        const shift = -(focusY - .5) * stage.offsetHeight * zoom * centring;
        stage.style.transform = `translateY(${shift.toFixed(2)}px) scale(${zoom.toFixed(4)})`;
      }
      taps.forEach(({ el, times }) => {
        const state = tapAt(times, time);
        el.style.opacity = state ? state.opacity.toFixed(3) : "0";
        if (!state) return;
        el.style.setProperty("--tap-scale", state.scale.toFixed(4));
        el.style.setProperty("--ripple-scale", state.ripple.toFixed(4));
        el.style.setProperty("--ripple-opacity", state.rippleOpacity.toFixed(3));
      });
    };
    const tick = () => {
      frame = undefined;
      if (signal.aborted) return;
      draw();
      if (!video.paused && !video.ended) frame = requestAnimationFrame(tick);
    };
    const start = () => { if (!frame && !signal.aborted) frame = requestAnimationFrame(tick); };
    video.addEventListener("playing", start, { signal });
    video.addEventListener("seeked", draw, { signal });
    window.addEventListener("resize", draw, { passive: true, signal });
    signal.addEventListener("abort", () => cancelAnimationFrame(frame), { once: true });
    draw();
    start();
  });
}

import avatarFace from "../assets/avatar-face.png";

export function Header() {
  return `
    <header class="site-header" data-header>
      <div class="nav-blur" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <a class="brand" href="#/work" aria-label="Go to work">
        <span class="brand-mark" aria-hidden="true">
          <!-- The face sits inside the white circle; the hair (the drawing is transparent elsewhere) hangs out below it. -->
          <svg class="brand-avatar" viewBox="115 16 1132 1320" data-avatar>
            <image href="${avatarFace}" width="1335" height="1335" />
            <g class="avatar-pupils">
              <ellipse data-pupil cx="569" cy="702" rx="20.5" ry="53.5" />
              <ellipse data-pupil cx="829" cy="679.5" rx="17.5" ry="52" />
            </g>
            <g class="avatar-lids" fill="none" stroke="#000" stroke-width="15" stroke-linecap="round">
              <path d="M522 700 Q569 738 616 700" />
              <path d="M786 678 Q829 714 872 678" />
            </g>
          </svg>
          <svg class="brand-back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7" /></svg>
        </span>
        <span class="brand-name">Gabriella Dina Widieaster</span>
      </a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav">
        <span>Menu</span><span class="menu-glyph">+</span>
      </button>
      <nav class="main-nav" id="main-nav" aria-label="Main navigation">
        <a href="#/work" data-route="work">Work</a>
        <a href="#/playground" data-route="playground">Playground</a>
        <a href="#/about" data-route="about">About</a>
      </nav>
    </header>`;
}

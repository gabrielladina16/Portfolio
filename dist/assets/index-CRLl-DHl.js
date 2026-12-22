(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function i(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();const vs="/assets/avatar-face-C05FP-Dt.png";function ys(){return`
    <header class="site-header" data-header>
      <div class="nav-blur" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <a class="brand" href="#/work" aria-label="Go to work">
        <span class="brand-mark" aria-hidden="true">
          <!-- The face sits inside the white circle; the hair (the drawing is transparent elsewhere) hangs out below it. -->
          <svg class="brand-avatar" viewBox="115 16 1132 1320" data-avatar>
            <image href="${vs}" width="1335" height="1335" />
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
    </header>`}const fs=[{id:"adapenyu",number:"01",title:"AdaPenyu",summary:"A sea turtle reidentification app connecting rangers and marine scientists through shared sighting records.",tags:["Product Design","UI/UX","Research"],tone:"ocean"},{id:"typelab",number:"02",title:"TypeLab",summary:"A typography playground for building type systems and exploring them in real layouts.",tags:["Product Design","Typography","UI/UX"],tone:"neutral"},{id:"higher-hopes",number:"03",title:"High Hopes",summary:"A 2D climbing game about a monkey escaping a forest fire.",tags:["Illustration","Game Art","UI/UX"],tone:"brown"},{id:"bocil",number:"04",title:"Bocil",summary:"A macOS companion app for an interactive robot designed to make working alone feel less lonely.",tags:["Product Design","UI/UX","IoT"],tone:"sky"},{id:"brewtime",number:"05",title:"BrewTime",summary:"A step-based coffee timer that guides brewers through every stage of their recipe.",tags:["UI/UX","Interaction Design","iOS"],tone:"sage"},{id:"grab",number:"06",title:"Grab Works",summary:"A collection of visual designs for Grab Indonesia, spanning campaigns, merchandise, and branding.",tags:["Visual Design","Branding","Marketing"],tone:"grab"},{id:"sustainopia",number:"07",title:"Sustainopia",summary:"An architectural project exploring how sustainable design can shape a more connected way of living.",tags:["Architecture","Urban Design","2D Design","3D Modelling"],tone:"moss"}],ve=fs.filter(e=>!e.archived),_s="/assets/high-hopes-homepage-left-BMaBYnxb.png",ws="/assets/high-hopes-homepage-right-PdWiy8Tq.png";function ks(){return`
    <div class="placeholder-ui" aria-hidden="true">
      <div class="placeholder-window">
        <div class="window-bar"><i></i><i></i><i></i></div>
        <div class="window-body">
          <div class="ui-copy"><b></b><b></b><b></b></div>
          <div class="ui-image"></div>
        </div>
      </div>
    </div>`}const Ne="/assets/typelab-compose-B5ylhK3u.png",Qe="/assets/typelab-canvas-clean-CmtsmiEn.mp4",xs="/assets/typelab-canvas-clean-ClltznX_.jpg",Ke="/assets/bocil-home-screen-Drny_6mM.mp4",js="/assets/bocil-home-screen-DGEQ0Pqi.jpg",$s="/assets/sustainopia-cover-BNoD2a8C.png",ue="/assets/brewtime-timer-BdLNZY1J.png",qs="/assets/brewtime-home-timer-CFYkQiFd.mp4",Cs="/assets/brewtime-cover-phone-mZP_7YQ3.mp4",Ss="/assets/brewtime-cover-phone-BDZYSTKM.jpg",Xe="/assets/brewtime-recipe-bottom-reference-BGoThO9W.png",qe="/assets/grab-card-1-DZK0YQ_q.png",Ce="/assets/grab-card-2-CHE_D2iS.png",Bs="/assets/adapenyu-cover-phone-C2FIoNqB.mp4",As="/assets/adapenyu-cover-phone-BSganIkk.jpg";function Ze(e,a=!1){if(e.id==="adapenyu")return`<div class="adapenyu-cover"><div class="adapenyu-cover-phone"><video autoplay muted loop playsinline preload="metadata" poster="${As}" aria-label="AdaPenyu camera identifying a sea turtle from its facial scale pattern"><source src="${Bs}" type="video/mp4" /></video></div></div>`;if(e.id==="grab")return`<div class="grab-cover"><div class="grab-cover-card"><img class="grab-cover-face grab-cover-front" src="${qe}" alt="GrabMerchant e-money card featuring a merchant handing an order to a delivery driver" /><img class="grab-cover-face grab-cover-back" src="${Ce}" alt="" aria-hidden="true" /></div></div>`;if(e.id==="higher-hopes")return`<div class="high-hopes-home-cover"><img class="high-hopes-cover-default" src="${_s}" alt="High Hopes monkey at the foot of a cliff during a forest fire" /><img class="high-hopes-cover-hover" src="${ws}" alt="" aria-hidden="true" /></div>`;if(e.id==="brewtime")return`<div class="brewtime-cover">${a?`<div class="brewtime-cover-screen"><video autoplay muted loop playsinline preload="metadata" poster="${Ss}" aria-label="BrewTime guided brewing timer demonstration"><source src="${Cs}" type="video/mp4" /></video></div>`:`<div class="brewtime-cover-timer"><video autoplay muted loop playsinline preload="metadata" poster="${ue}" aria-label="BrewTime guided brewing timer demonstration"><source src="${qs}" type="video/mp4" /></video></div><div class="brewtime-cover-recipe"><img src="${Xe}" alt="BrewTime recipe steps and editing controls" /></div>`}</div>`;if(e.id==="sustainopia"){const i=`<img class="project-cover-photo" src="${$s}" alt="Sustainopia architectural rendering of landscaped circular public spaces" />`;return a?`<div class="project-photo-preview">${i}</div>`:i}const t=e.id==="bocil"?`<video class="project-cover-image" width="2218" height="1392" poster="${js}" autoplay muted loop playsinline preload="metadata" aria-label="Bocil macOS app demonstration"><source src="${Ke}" type="video/mp4" /></video>`:e.id==="typelab"?a?`<video class="project-cover-image" poster="${xs}" autoplay muted loop playsinline preload="metadata" aria-label="TypeLab Compose canvas demonstration"><source src="${Qe}" type="video/mp4" /></video>`:`<img class="project-cover-image" src="${Ne}" alt="TypeLab Compose interface with typography controls and a layout canvas" />`:ks();return a&&["bocil","typelab"].includes(e.id)?`<div class="project-cover-image project-app-preview" ${e.id==="bocil"?"data-bocil-preview-motion":""}>${t.replace('class="project-cover-image"','class="project-app-media"')}</div>${e.id==="bocil"?'<canvas class="bocil-motion-frame" aria-hidden="true"></canvas>':""}`:t}function Ps(e,a){const t=["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(e.id)?`#/work/${e.id}`:"#/work";return`
    <article class="project-card reveal" data-project="${e.id}" style="--delay:${a*70}ms">
      <a href="${t}" aria-label="View ${e.title} project">
        <div class="project-visual tone-${e.tone}">
          ${Ze(e,!0)}
          ${e.status?`<span class="project-status">${e.status}</span>`:""}
        </div>
        <div class="project-info">
          <div class="project-title-row">
            <h3>${e.title}</h3>
            <div class="project-chips">${e.tags.map(i=>`<span>${i}</span>`).join("")}</div>
          </div>
          <p>${e.summary}</p>
        </div>
      </a>
    </article>`}function te(){return`
    <footer class="bocil-footer">
      <p>Thanks for spending a moment here!</p>
      <p>© ${new Date().getFullYear()} Gabriella Dina Widieaster</p>
      <div class="bocil-footer-socials">
        <a href="https://www.linkedin.com/in/gabrielladinaw" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Gabriella Dina Widieaster"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.4 3.8a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0ZM1.4 7.4h3.8V22H1.4V7.4ZM8 7.4h3.6v2h.1c.5-1 1.7-2.3 3.8-2.3 4 0 4.8 2.6 4.8 6V22h-3.8v-7.9c0-1.9 0-4.3-2.6-4.3s-3 2-3 4.1V22H8V7.4Z"/></svg></a>
        <a href="mailto:gabrielladina123@gmail.com" aria-label="Email Gabriella Dina Widieaster"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg></a>
      </div>
    </footer>`}function Es(){return`
    <section class="work shell" id="work" aria-labelledby="work-title">
      <div class="work-intro reveal">
        <h1 id="work-title">I’m a product designer with a&nbsp;multidisciplinary approach, exploring the intersection of design, technology, and art.</h1>
        <p class="work-lead">With roots in architecture, my work spans product design,<br />interaction design, visual design, and illustration.</p>
      </div>
      <div class="project-grid">
        ${ve.map(Ps).join("")}
      </div>
    </section>
    ${te()}`}const Ms="/assets/high-hopes-controls-CLn26D1d.mp4",Ds="/assets/high-hopes-control-poster-UdTlb_Lk.png",Me="/assets/high-hopes-character-hand-BJVudU66.png",De="/assets/high-hopes-character-hold-oegoJus5.png",Ls="/assets/high-hopes-character-headStraight-BsDYcu9X.png",Ts="/assets/high-hopes-character-headRight-NKbeTAlz.png",Is="/assets/high-hopes-character-headLeft-THQ6TuR9.png",Fs="/assets/high-hopes-character-handsUp-CTks02de.png",Le="/assets/high-hopes-character-arm-ByqoSsDR.png",zs="/assets/high-hopes-character-jump-CY8A15ZE.png",Rs="/assets/high-hopes-character-right-D4izFGt_.png",Hs="/assets/high-hopes-character-sit-C4qUvTsn.png",Os="/assets/high-hopes-monkey-reference-BQI4xMtd.png",Te="/assets/high-hopes-header-left-S0S1xR5d.png",Gs="/assets/high-hopes-header-middle-CIynMj9Z.png",Vs="/assets/high-hopes-header-right-DpROh7FD.png",Ws="/assets/high-hopes-moss-top-D_c17ovh.png",Ys="/assets/high-hopes-moss-bottom-BfzMj-i3.png",Us="/assets/high-hopes-tribute-D8a1G7PO.png",Ns="/assets/high-hopes-opening-story-CmNuFK_O.png",Qs="/assets/high-hopes-end-story-Bng7T_0N.png",Ks="/assets/high-hopes-env-tree-tS1TJv_2.png",Xs="/assets/high-hopes-env-branch1-DxlfxKWM.png",Zs="/assets/high-hopes-env-branch2-BtqraLFS.png",Js="/assets/high-hopes-env-branch3-CCOzyVuR.png",ea="/assets/high-hopes-env-leaves1-nWXf9u9s.png",ta="/assets/high-hopes-env-leaves2-BWlPZsGm.png",sa="/assets/high-hopes-env-leaves3-CFJYYn_X.png",aa="/assets/high-hopes-env-leaves4-55rQaOjU.png",ia="/assets/high-hopes-env-rope1--3upIkCj.png",oa="/assets/high-hopes-env-rope2-B9AdsMRl.png",na="/assets/high-hopes-env-rope3-BoC2RPRV.png",ra="/assets/high-hopes-env-ropestone-DL5r0c43.png",la="/assets/high-hopes-env-crack1-BeYEo9-6.png",ca="/assets/high-hopes-env-crack2-CkBEhxxL.png",pa="/assets/high-hopes-env-crack3-VBr3VQFS.png",da="/assets/high-hopes-helicopter-sky-Buc93Xtg.png",ha="/assets/high-hopes-fire-scene-CAOBBFV2.png",Ie="/assets/high-hopes-fire-ClJqeZw_.webp",Fe="/assets/high-hopes-fire-background-DKgTnc0q.png",we="/assets/high-hopes-helicopter-CNhFGs8a.gif",ga="/assets/high-hopes-cliff1-Y1TVFThG.png",ua="/assets/high-hopes-cliff2-DrbCC9wr.png",ma="/assets/high-hopes-cliff3-DcT0s5Hu.png",ba="/assets/high-hopes-ground-Csy35h5a.png",va="/assets/high-hopes-stone1-BPYvk5l8.png",ya="/assets/high-hopes-stone2-yPjt3c05.png",fa="/assets/high-hopes-stone3-ZCSvx2Pj.png",_a="/assets/high-hopes-grass1-SYiW-Azg.png",wa="/assets/high-hopes-grass2-Bt9k3yjs.png",ka="/assets/high-hopes-grass3-BUP4k9KB.png",xa="/assets/high-hopes-grass4-DF5Keef3.png",ja="/assets/high-hopes-grass5-Bo_t8ckK.png",$a="/assets/high-hopes-scene-1-DEtzidTy.webp",qa="/assets/high-hopes-scene-2-0mXuk4cg.webp",Ca="/assets/high-hopes-scene-3-CUYCWvWQ.webp",Sa="/assets/high-hopes-icon-DtPmB1Ix.png";function he(e){const a=ve.findIndex(i=>i.id===e);return`<section class="project-explorer bocil-shell" aria-label="Explore more projects">
    <h2>Keep exploring.<br /><span>See what else I’ve been working on.</span></h2>
    <div class="project-explorer-grid">
      ${(a<0?[]:[{project:ve[a-1],direction:"previous"},{project:ve[a+1],direction:"next"}].filter(({project:i})=>i)).map(({project:i,direction:o})=>`<a class="project-card" data-project="${i.id}" href="${["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(i.id)?`#/work/${i.id}`:"#/work"}" aria-label="Explore ${i.title}">
        <div class="project-visual tone-${i.tone}">${Ze(i)}</div>
        <p>${o},<br /><strong>${i.title}</strong></p>
      </a>`).join("")}
    </div>
  </section>`}function Ba(){return`
    <article class="bocil-case high-hopes-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media high-hopes-hero"><div class="bocil-image high-hopes-header-image"><img src="${Te}" data-header-head-cycle data-head-left="${Te}" data-head-middle="${Gs}" data-head-right="${Vs}" alt="High Hopes game home screen with the monkey looking around" /></div><img class="case-hero-icon" src="${Sa}" alt="High Hopes app icon" /></div>
        <div class="bocil-overview">
          <h1>High Hopes</h1>
          <p class="bocil-deck">A 2D climbing game about a monkey escaping a forest fire.</p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>High Hopes was a game project where I took the lead on the visual experience, from shaping the art direction to designing the characters, environments, and gameplay assets, with additional work on the UI and storytelling.</p>
              <div class="bocil-briefs">
                <div><h2>Goal</h2><p>To create an engaging 2D game inspired by the theme &quot;Compact&quot;, combining simple mechanics with cohesive visual design.</p></div>
                <div><h2>Outcome</h2><p>Delivered a playable 2D climbing game in 10 days, featuring original characters, modular environments, animations, and UI.</p></div>
              </div>
            </div>
            <dl class="bocil-meta">
              <div><dt>Role</dt><dd>Game Artist</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Timeline</dt><dd>10 days</dd></div>
              <div><dt>Team</dt><dd>1 PM, 1 Developer, 1 UI/UX Designer &amp; 1 Game Artist</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section class="bocil-dark high-hopes-art">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Art<br /><span>Direction</span></h2>
          <p>I developed a simple 2D illustration style with bold shapes, limited colour tones, and clear silhouettes to keep the game visually expressive while maintaining readability during gameplay.</p>
        </div>
      </section>
      <section class="high-hopes-character">
        <figure class="high-hopes-reference high-hopes-reference--corner"><img src="${Os}" alt="Bornean orangutan hanging from a rope, the reference for the game character" /><svg class="hh-reference-arrow" viewBox="0 0 90 125" fill="none" aria-hidden="true"><path d="M25 112C80 110 106 38 30 13M30 13L47 6M30 13L39 29" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg><figcaption>Character<br />Reference</figcaption></figure>
        <div class="bocil-shell high-hopes-character-grid">
          <div class="high-hopes-character-copy">
            <h2>Character<br /><span>Design</span></h2>
            <p>I designed the monkey inspired by the Bornean orangutan, a species endemic to Borneo. I emphasised its long arms and simplified body shape to make its movements easy to follow, while separating its body parts to support in-game animation.</p>
          </div>
          <div class="high-hopes-character-media hh-character-sheet">
            <div class="hh-character-parts">
              <div class="hh-character-heads"><div><img src="${Is}" alt="Head facing left" loading="lazy" /><img src="${Ls}" alt="Head facing forward" loading="lazy" /><img src="${Ts}" alt="Head facing right" loading="lazy" /></div></div>
              <div class="hh-character-hands"><div><img src="${Me}" alt="Open hand" loading="lazy" /><img src="${De}" alt="Gripping hand" loading="lazy" /><img src="${Me}" alt="Mirrored open hand" loading="lazy" class="hh-character-flipped" /><img src="${De}" alt="Mirrored gripping hand" loading="lazy" class="hh-character-flipped" /></div></div>
              <div class="hh-character-arms"><div><img src="${Le}" alt="Arm segments" loading="lazy" /><img src="${Le}" alt="Mirrored arm segments" loading="lazy" class="hh-character-flipped" /></div></div>
            </div>
            <div class="hh-character-poses"><img src="${Fs}" alt="Monkey with both hands raised" loading="lazy" /><img src="${Rs}" alt="Monkey reaching right" loading="lazy" /><img src="${zs}" alt="Monkey jumping" loading="lazy" /><img src="${Hs}" alt="Monkey sitting" loading="lazy" /></div>
          </div>
        </div>
      </section>
      <section class="bocil-dark high-hopes-story">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Visual<br /><span>Storytelling</span></h2>
          <p>I developed the visual concepts and assets for the game’s storytelling sequences, from the opening narrative to the ending scene and final tribute, helping shape the game’s identity and bring its story to life.</p>
        </div>
        <div class="bocil-shell high-hopes-story-grid">
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${Ns}" alt="Opening story: the monkey escapes a forest fire to find help" loading="lazy" /></figure>
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${Qs}" alt="Ending story: the monkey finds a rescuer while reflecting on the loss of its home" loading="lazy" /></figure>
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${Us}" alt="A tribute to Kalimantan, its forests, wildlife and those who lost their home" loading="lazy" /></figure>
        </div>
      </section>
      <section class="high-hopes-environment">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Environment<br /><span>&amp; game assets</span></h2>
          <p>I created modular environments and gameplay assets that could be layered and repeated throughout the climb while keeping each part of the journey visually distinct.</p>
        </div>
        <div class="bocil-shell high-hopes-asset-sections">
          <section class="high-hopes-asset-group" aria-labelledby="terrain-title">
            <h3 class="typelab-system-label" id="terrain-title">01/Terrain &amp; Backgrounds</h3>
            <div class="high-hopes-asset-surface"><div class="bocil-shell">
            <div class="high-hopes-scene high-hopes-scene-window" data-scene-pan role="region" aria-label="Climbing scene, automatically panning up and down.">
              <div class="high-hopes-scene-track" style="--scene-duration: 10s">
                <img width="2200" height="2207" src="${$a}" alt="High Hopes forest-fire climbing environment with cliff platforms and the monkey character" />
              </div>
            </div>
            <div class="hh-terrain-board hh-terrain-board--compact" aria-label="Cliffs, climbing stones, moss, ground and vegetation artwork">
              <img src="${ma}" alt="Cliff summit" loading="lazy" style="left:2.2%;top:6%;width:13%;height:51%;" />
              <img src="${ua}" alt="Middle cliff" loading="lazy" style="left:18.8%;top:10%;width:12%;height:47%;" />
              <img src="${ga}" alt="Lower cliff" loading="lazy" style="left:35.4%;top:15%;width:14.5%;height:42%;" />
              <img src="${va}" alt="Large climbing stone" loading="lazy" style="left:54.5%;top:11%;width:12%;height:16%;" />
              <img src="${ya}" alt="Medium climbing stone" loading="lazy" style="left:72%;top:11%;width:9%;height:14%;" />
              <img src="${fa}" alt="Small climbing stone" loading="lazy" style="left:86%;top:11%;width:7%;height:13%;" />
              <img src="${Ws}" alt="Moss variations, first row" loading="lazy" style="left:55.5%;top:37%;width:18%;height:13%;" />
              <img src="${Ys}" alt="Moss variations, second row" loading="lazy" style="left:75.5%;top:37%;width:21%;height:13%;" />
              <img src="${ba}" alt="Ground" loading="lazy" style="left:54.5%;top:57%;width:40.5%;height:9%;" />
              <img src="${_a}" alt="Tall vegetation" loading="lazy" style="left:2.2%;top:61%;width:12.5%;height:32%;" />
              <img src="${ka}" alt="Broad leaf vegetation" loading="lazy" style="left:18.8%;top:65%;width:12%;height:28%;" />
              <img src="${ja}" alt="Low vegetation" loading="lazy" style="left:32.3%;top:75%;width:27.3%;height:18%;" />
              <img src="${wa}" alt="Small bush" loading="lazy" style="left:64.5%;top:81%;width:12.5%;height:12%;" />
              <img src="${xa}" alt="Small foliage cluster" loading="lazy" style="left:81.3%;top:77%;width:15.8%;height:16%;" />
            </div>
            </div></div>
          </section>
          <section class="high-hopes-asset-group" aria-labelledby="environment-title">
            <h3 class="typelab-system-label" id="environment-title">02/Environmental Assets</h3>
            <div class="high-hopes-asset-surface"><div class="bocil-shell">
            <div class="high-hopes-scene high-hopes-scene-window" data-scene-pan role="region" aria-label="Climbing scene, automatically panning up and down.">
              <div class="high-hopes-scene-track" style="--scene-duration: 18s">
                <img width="2200" height="3632" src="${qa}" alt="High Hopes second climbing environment with ropes, cliff platforms and monkey characters" />
              </div>
            </div>
            <div class="hh-environment-board" aria-label="Tree, branches, foliage, ropes and cracking stone assets">
              <img src="${Ks}" alt="tree1 game asset" loading="lazy" style="left:2%;top:3%;width:12%;height:97%;" />
              <img src="${Xs}" alt="Branch1 game asset" loading="lazy" style="left:13%;top:6%;width:6%;height:8%;" />
              <img src="${Zs}" alt="Branch2 game asset" loading="lazy" style="left:13%;top:17%;width:5%;height:13%;" />
              <img src="${Js}" alt="Branch3 game asset" loading="lazy" style="left:13%;top:26%;width:19%;height:19%;" />
              <img src="${ea}" alt="Leaves1 game asset" loading="lazy" style="left:16%;top:53%;width:9%;height:16%;" />
              <img src="${ta}" alt="Leaves2 game asset" loading="lazy" style="left:16%;top:76%;width:8%;height:16%;" />
              <img src="${sa}" alt="Leaves3 game asset" loading="lazy" style="left:26%;top:76%;width:10%;height:17%;" />
              <img src="${aa}" alt="Leaves4 game asset" loading="lazy" style="left:27%;top:57%;width:7%;height:9%;" />
              <img src="${ia}" alt="Rope1 game asset" loading="lazy" style="left:32%;top:8%;width:33%;height:26%;" />
              <img src="${oa}" alt="Rope2 game asset" loading="lazy" style="left:37%;top:40%;width:26%;height:19%;" />
              <img src="${na}" alt="Rope3 game asset" loading="lazy" style="left:44%;top:66%;width:3%;height:29%;" />
              <img src="${ra}" alt="RopeStone game asset" loading="lazy" style="left:54%;top:70%;width:7%;height:8%;" />
              <img src="${la}" alt="StoneCrack1 game asset" loading="lazy" style="left:68%;top:5%;width:30%;height:20%;" />
              <img src="${ca}" alt="StoneCrack2 game asset" loading="lazy" style="left:70%;top:38%;width:22%;height:17%;" />
              <img src="${pa}" alt="StoneCrack3 game asset" loading="lazy" style="left:71%;top:68%;width:19%;height:15%;" />
            </div>
            </div></div>
          </section>
          <section class="high-hopes-asset-group" aria-labelledby="additional-title">
            <h3 class="typelab-system-label" id="additional-title">03/Additional Environment Assets</h3>
            <div class="high-hopes-asset-surface"><div class="bocil-shell">
            <div class="high-hopes-scene high-hopes-scene-window" data-scene-pan role="region" aria-label="Climbing scene, automatically panning up and down.">
              <div class="high-hopes-scene-track" style="--scene-duration: 12s">
                <img width="2200" height="2582" src="${Ca}" alt="High Hopes third climbing environment with the cliff summit, rope platforms and monkey character" />
                <div class="high-hopes-scene-fire" aria-hidden="true"><img class="high-hopes-scene-fire-background" src="${Fe}" alt="" /><img class="high-hopes-scene-fire-animation" src="${Ie}" alt="" /></div>
                <div class="high-hopes-helicopter-slot" data-helicopter-slot><img src="${we}" alt="Animated rescue helicopter flying above the cliff" /></div>
                <div class="high-hopes-helicopter-slot high-hopes-helicopter-slot--small"><img src="${we}" alt="Smaller animated rescue helicopter in the distance" /></div>
              </div>
            </div>
            <div class="high-hopes-animation-grid">
              <div><div class="high-hopes-animation high-hopes-fire-stage">
                <img class="high-hopes-fire-scene" src="${ha}" alt="" aria-hidden="true" />
                <img class="high-hopes-fire-background" src="${Fe}" alt="" aria-hidden="true" />
                <img class="high-hopes-fire-frames" src="${Ie}" alt="Animated fire using thirteen hand-drawn frames" />
              </div></div>
              <div><div class="high-hopes-animation high-hopes-helicopter-stage" style="background-image: url('${da}')">
                <img src="${we}" alt="Animated helicopter against the sky from the third game scene" />
              </div></div>
            </div>
            </div></div>
          </section>
        </div>
      </section>
      <section class="bocil-dark high-hopes-final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final art<br /><span>&amp; gameplay</span></h2>
          <p>Here’s how the characters, environments, animations, and interface came together in the final game.</p>
        </div>
        <div class="high-hopes-final-stage" aria-label="High Hopes game controls demonstration">
          <div class="high-hopes-gameplay high-hopes-control-player">
            <video poster="${Ds}" autoplay muted loop playsinline preload="auto" data-controls-video src="${Ms}" aria-label="High Hopes game controls demonstration"></video>
          </div>
        </div>
      </section>
    </article>
    ${he("higher-hopes")}
    ${te()}`}const Aa="/assets/bocil-header-DluoAKXD.png",Pa="/assets/bocil-history-BdtmNIuU.mp4",Ea="/assets/bocil-solution-robot-CKRyj0qD.mp4",Ma="/assets/bocil-homepage-BpmftuHf.png",Da="/assets/bocil-notification-D4vzl0MM.png",La="/assets/bocil-calendar-C1sdgfqM.mp4",Ta="/assets/bocil-focus-blurry-DOryg3wu.png",Ia="/assets/bocil-timer-D1rEnOip.png",Fa="/assets/bocil-icon-B4C8Xt5s.png";function za(){return`
    <article class="bocil-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media"><div class="bocil-image"><img src="${Ma}" alt="Bocil macOS application home screen" /></div><img class="case-hero-icon case-hero-icon--rounded" src="${Fa}" alt="Bocil app icon" /></div>
        <div class="bocil-overview">
          <h1>Bocil</h1>
          <p class="bocil-deck"><span>An AI-powered desktop companion that helps</span> <span>people stay focused, productive, and accompanied</span> <span>through an interactive physical robot.</span></p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>For a 14-day challenge at the Apple Developer Academy, we built Bocil, a physical AI companion supported by a macOS app, exploring AI interaction beyond the screen through IoT.</p>
              <div class="bocil-briefs">
                <div><h2>Problem</h2><p>How might we create a physical AI companion that helps people stay focused and productive while making everyday assistance feel more natural?</p></div>
                <div><h2>Outcome</h2><p>We designed and built a working IoT prototype with a supporting macOS app.</p></div>
              </div>
            </div>
            <dl class="bocil-meta">
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Role</dt><dd>Product designer &amp; developer</dd></div>
              <div><dt>Timeline</dt><dd>14 days</dd></div>
              <div><dt>Team</dt><dd>1 designer, 1 Project Manager,<br />&amp; 3 developers</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <figure class="bocil-research-photo">
        <img src="${Aa}" alt="Bocil robot prototypes beside the macOS companion app" />
      </figure>

      <section class="bocil-dark bocil-insights">
        <div class="bocil-shell bocil-insights-grid">
          <div>
            <h2>User research<br />&amp; insights</h2>
            <p>With limited time, we focused our research on how working alone affects focus, motivation, and the need for presence, exploring where a physical companion could add value beyond the screen.</p>
          </div>
          <ol class="bocil-insight-list">
            <li><span>01</span><div><h3>Working Alone</h3><p>Research linked loneliness with lower motivation and work performance, while one study found 54% of 64,988 students reported feeling lonely.</p></div></li>
            <li><span>02</span><div><h3>Presence &amp; Benchmarking</h3><p>Our research highlighted presence as a key gap, leading us to explore physical companionship alongside AI and productivity support.</p></div></li>
            <li><span>03</span><div><h3>Designing the Interaction</h3><p>Contextual interactions and visual feedback made Bocil more engaging, while clear roles kept the desktop simple and the robot focused on physical interaction.</p></div></li>
          </ol>
        </div>
      </section>

      <section class="bocil-solution">
        <div class="bocil-section-intro bocil-shell">
          <h2>The solution:<br /><span>AI assistance<br />beyond the screen</span></h2>
          <div><p>Our research led us to explore AI beyond the screen, combining focus support and a sense of presence in one physical companion.</p><p>With the IoT experience at the centre, we kept the macOS app simple and supportive, allowing Bocil to remain the main interaction point while keeping the overall experience personal and cohesive.</p></div>
        </div>
        <div class="bocil-solution-video">
          <video autoplay muted loop playsinline preload="auto" aria-label="Bocil physical robot companions demonstration"><source src="${Ea}" type="video/mp4" /></video>
        </div>
      </section>

      <section class="bocil-dark bocil-feature">
        <div class="bocil-feature-intro bocil-shell">
            <h2>Feature #1<br /><span>Productivity</span></h2>
            <p>Bocil turns conversations into actions, letting users create or update calendar events simply by talking. Upcoming events are synced to the desktop app with reminders when it’s time.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row" data-grain-media>
          <figure class="bocil-notification-panel"><div class="bocil-image"><img src="${Da}" alt="Bocil calendar reminders in Notification Center" /></div></figure>
          <figure class="bocil-calendar-panel"><div class="bocil-image"><video autoplay muted loop playsinline preload="auto" aria-label="Bocil calendar and productivity demonstration"><source src="${La}" type="video/mp4" /></video></div></figure>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--focus">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #2<br /><span>Focus</span></h2>
          <p>Bocam (Bocil Camera) turns Bocil into a focus companion, letting users set their own focus timer while Bocil keeps them on track. If users reach for their phone, Bocil notices and responds to bring their attention back.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row bocil-focus-media" data-grain-media>
          <figure><div class="bocil-image"><img src="${Ia}" alt="Bocil focus timer interface" /></div></figure>
          <figure><div class="bocil-image"><img src="${Ta}" alt="Bocam focus session interface with visual focus feedback" /></div></figure>
        </div>
      </section>
      <section class="bocil-dark bocil-feature bocil-feature--personal">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #3<br /><span>Personal AI</span></h2>
          <p>Bocil works as a conversational AI companion, with past conversations saved on the desktop whenever users want to revisit them. Its language and communication style can also be personalised through settings.</p>
        </div>
        <div class="bocil-history-media bocil-shell">
          <div class="bocil-image">
            <video autoplay muted loop playsinline preload="auto" aria-label="Bocil conversation history and personal AI demonstration">
              <source src="${Pa}" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>
      <section class="bocil-feature bocil-feature--final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final Product<br /><span>Bringing the<br />companion to life</span></h2>
          <p>In 14 days, we brought Bocil to life as a working prototype, combining a physical companion, conversational interactions, and a supporting macOS app.</p>
        </div>
        <div class="bocil-final-showcase">
          <div class="bocil-image">
            <video autoplay muted loop playsinline preload="auto" aria-label="Bocil macOS home screen demonstration"><source src="${Ke}" type="video/mp4" /></video>
          </div>
        </div>
      </section>
    </article>
    ${he("bocil")}
    ${te()}`}const Ra="/assets/grab-poster-1-BJPzq6wr.png",Ha="/assets/grab-poster-2-NfOcc-OH.png",Oa="/assets/grab-comms-1-DQ2Ak-J4.png",Ga="/assets/grab-comms-2-Ci5olkYB.png",Va="/assets/grab-comms-3-JRb2oaFG.png",Wa="/assets/grab-comms-4-Ci9lNdHD.png",ze="/assets/grab-card-3-BfOkbL94.png",Re="/assets/grab-card-4-BH3NsDgJ.png",He="/assets/grab-card-5-C6ELJf2V.png";function ke(e,a,t){return`<div class="grab-header-card" tabindex="0" role="img" aria-label="${t}; hover or focus to see reverse">
    <div class="grab-cover-card">
      <img class="grab-cover-face" src="${e}" alt="" />
      <img class="grab-cover-face grab-cover-back" src="${a}" alt="" />
    </div>
  </div>`}function Ya(){return`
    <article class="bocil-case grab-case">
      <section class="bocil-hero bocil-shell" aria-labelledby="grab-title">
        <div class="bocil-hero-media grab-hero-media">
          <div class="grab-header-cards">
            ${ke(ze,He,"GrabMerchant restaurant card")}
            ${ke(qe,Ce,"GrabMerchant delivery card")}
            ${ke(Re,He,"GrabMerchant food card")}
          </div>
        </div>
        <div class="bocil-overview">
          <h1 id="grab-title">Grab Creative Works</h1>
          <p class="bocil-deck">A collection of visual designs created for merchant campaigns, communications, and marketing initiatives at Grab.</p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>During my time at Grab, I contributed to various creative projects supporting merchant engagement and marketing initiatives. My work involved combining existing brand assets, typography, and visual elements to create campaign materials, promotional graphics, and digital communications while maintaining Grab's visual identity.</p>
              <div class="bocil-briefs">
                <div><h2>Scope of Work</h2><p>Marketing collateral, campaign visuals, merchant communications, and presentation design.</p></div>
                <div><h2>My Contributions</h2><p>Adapted brand assets, developed visual compositions, and designed layouts across different campaign formats.</p></div>
              </div>
            </div>
            <dl class="bocil-meta">
              <div><dt>Year</dt><dd>2024–2026</dd></div>
              <div><dt>Role</dt><dd>Visual Design Contributor</dd></div>
              <div><dt>Company</dt><dd>Grab Indonesia</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section class="bocil-dark bocil-feature grab-work" aria-labelledby="grab-work-title">
        <div class="bocil-feature-intro bocil-shell">
          <h2 id="grab-work-title">Selected<br /><span>Works</span></h2>
          <p>A selection of visual designs I worked on, ranging from merchant-facing campaigns and promotional materials to branded graphics and digital communications.</p>
        </div>
        <div class="grab-work-groups">
          <section class="grab-work-group" aria-labelledby="grab-posters-title">
            <h3 id="grab-posters-title" class="typelab-system-label bocil-shell">01/Campaign Posters</h3>
            <div class="grab-work-surface">
              <div class="grab-work-layout bocil-shell">
                <p>I designed these posters to help merchants understand the steps to becoming a GrabMerchant partner through clear layouts and visuals.</p>
                <div class="grab-posters">
                  <img src="${Ra}" alt="Agent Reference Merchant program poster explaining registration, training, referrals, and incentives" loading="lazy" />
                  <img src="${Ha}" alt="Four steps to start selling on GrabMerchant onboarding poster" loading="lazy" />
                </div>
              </div>
            </div>
          </section>
          <section class="grab-work-group" aria-labelledby="grab-comms-title">
            <h3 id="grab-comms-title" class="typelab-system-label bocil-shell">02/Communication Assets</h3>
            <div class="grab-work-surface">
              <div class="grab-work-layout bocil-shell">
                <p>Visual materials designed for merchant campaigns, promotional announcements, and direct communications through social media and messaging platforms.</p>
                <div class="grab-comms">
                  <img src="${Oa}" alt="UMKM GoesDigital competition promotional graphic in story format" loading="lazy" />
                  <img src="${Ga}" alt="UMKM GoesDigital competition promotional graphic in feed format" loading="lazy" />
                  <div class="grab-comms-messages">
                    <img src="${Va}" alt="GrabMerchant welcome message inviting merchants to complete their menu and operating hours" loading="lazy" />
                    <img src="${Wa}" alt="GrabMerchant registration reminder asking merchants to answer a call from Grab" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section class="grab-work-group" aria-labelledby="grab-cards-title">
            <h3 id="grab-cards-title" class="typelab-system-label bocil-shell">03/E-money Merchandise</h3>
            <div class="grab-work-surface">
              <div class="grab-work-layout bocil-shell">
                <p>Designed e-money cards as part of GrabMerchant merchandise for events and promotional activities.</p>
                <div class="grab-cards">
                  <img src="${qe}" alt="GrabMerchant e-money card featuring a merchant handing an order to a delivery driver" loading="lazy" />
                  <img src="${Ce}" alt="GrabMerchant e-money card reverse with branded storefront pattern" loading="lazy" />
                  <img src="${ze}" alt="GrabMerchant e-money card featuring a restaurant serving a customer" loading="lazy" />
                  <img src="${Re}" alt="GrabMerchant e-money card featuring a merchant presenting a meal" loading="lazy" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

    </article>
    ${he("grab")}
    ${te()}`}const Oe="/assets/brewtime-list-BqYdrzOP.png",Ua="/assets/brewtime-edit-BnEzW-M7.png",Na="/assets/brewtime-timer-Bodybwni.mp4",Qa="/assets/brewtime-custom-recipe-kQXP5dBu.mp4",Ka="/assets/brewtime-prototype-DbxP79uu.png",Xa="/assets/brewtime-recipe-menu-BDC5Tnzv.png";function Za(){return`
    <article class="bocil-case brewtime-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media brewtime-hero-media">
          <div class="brewtime-screens">
            <img src="${Oe}" alt="BrewTime recipe list with V60 selected" />
            <img src="${ue}" alt="BrewTime V60 timer guiding the Bloom brewing step" />
            <img src="${Ua}" alt="BrewTime recipe editor with ingredients and brewing steps" />
          </div>
        </div>
        <div class="bocil-overview">
          <h1>BrewTime</h1>
          <p class="bocil-deck">An iOS app for creating coffee recipes and guiding each step of the brewing process.</p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>BrewTime is an iOS app for creating coffee recipes and guiding each brewing step with built-in timers. In this project, I focused on learning SwiftUI and exploring timer-based interactions.</p>
              <div class="bocil-briefs">
                <div><h2>Goal</h2><p>How might we turn a multi-step coffee recipe into a simple guided timer experience?</p></div>
                <div><h2>Outcome</h2><p>A working iOS prototype that guides users through each step of their coffee recipe.</p></div>
              </div>
            </div>
            <dl class="bocil-meta">
              <div><dt>Role</dt><dd>Product designer<br />&amp; developer</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Timeline</dt><dd>14 days</dd></div>
              <div><dt>Team</dt><dd>2 Developers</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section class="bocil-dark bocil-insights">
        <div class="bocil-shell bocil-insights-grid">
          <div>
            <h2>Concept, design<br /><span>&amp; coded prototype<br />in 2 weeks</span></h2>
            <p>With a small team, we kept the process quick and hands-on, moving between understanding the brewing flow, designing the experience, and building it directly in SwiftUI.</p>
          </div>
          <ol class="bocil-insight-list">
            <li><span>01</span><div><h3>Week 1: Brewing flow,<br />concept &amp; interface design</h3><p>My partner and I explored the coffee brewing process, mapped out the user flow, and designed the interface around recipe creation and step-by-step brewing.</p></div></li>
            <li><span>02</span><div><h3>Week 2: SwiftUI development,<br />timer logic &amp; iteration</h3><p>I focused on learning SwiftUI through hands-on coding, particularly building timer logic, managing brewing steps, and translating our designs into functional interactions.</p></div></li>
          </ol>
        </div>
      </section>
      <section class="brewtime-guided">
        <div class="bocil-shell brewtime-guided-grid">
          <div class="brewtime-guided-copy">
            <h2>Feature #1<br /><span>Guided Timer</span></h2>
            <p>The timer was the main interaction I wanted to explore. Each brewing step has its own duration and automatically moves into the next, so users can focus on brewing instead of managing the timing themselves.</p>
          </div>
          <div class="brewtime-timer-panel">
            <video data-playback-rate="0.75" autoplay muted loop playsinline preload="metadata" poster="${ue}" aria-label="BrewTime guided timer demonstration"><source src="${Na}" type="video/mp4" /></video>
          </div>
        </div>
      </section>
      <section class="brewtime-guided brewtime-custom">
        <div class="bocil-shell brewtime-guided-grid">
          <div class="brewtime-guided-copy">
            <h2>Feature #2<br /><span>Custom Recipes</span></h2>
            <p>Not every coffee follows the same recipe, so we wanted users to have room to adjust their own. They can customize the brewing method, measurements, and steps, then save the recipe for the next brew.</p>
          </div>
          <div class="brewtime-timer-panel">
            <video data-playback-rate="0.75" autoplay muted loop playsinline preload="metadata" poster="${ue}" aria-label="BrewTime custom recipe creation and editing demonstration"><source src="${Qa}" type="video/mp4" /></video>
            <div class="brewtime-recipe-menu"><img src="${Xa}" alt="BrewTime menu with Edit Recipe and Add Recipe options" /></div>
          </div>
        </div>
      </section>
      <section class="bocil-feature brewtime-prototype">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Building<br /><span>the prototype</span></h2>
          <p>I focused on developing the timer in SwiftUI, exploring how to handle multiple timed steps, manage state changes, and create smooth transitions throughout the brewing process.</p>
        </div>
        <div class="bocil-history-media bocil-shell">
          <div class="bocil-image"><img src="${Ka}" alt="BrewTime timer prototype in Xcode showing SwiftUI code and the V60 timer preview" /></div>
        </div>
      </section>
      <section class="bocil-feature brewtime-final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final design<br /><span>&amp; coded prototype</span></h2>
          <p>The final prototype brings the recipe setup and guided timer together into a working iOS brewing experience.</p>
        </div>
        <div class="brewtime-final-showcase" aria-label="BrewTime final recipe list, guided timer, and recipe editor">
          <img class="brewtime-final-list" src="${Oe}" alt="BrewTime recipe selection" />
          <img class="brewtime-final-timer" src="${ue}" alt="BrewTime guided brewing timer" />
          <div class="brewtime-final-edit"><img src="${Xe}" alt="BrewTime recipe steps 3 and 4, Add Step, total brew time, and Delete Recipe" /></div>
        </div>
      </section>
    </article>
    ${he("brewtime")}
    ${te()}`}const Ja="/assets/typelab-prototype-coding-B8oBNLBW.png",ei="/assets/typelab-final-mockup-composited-DTaKMWwd.png",ti="/assets/typelab-system-preview-ssFIE1uV.png",si="/assets/typelab-system-compare-BIkm5fJj.png",ai="/assets/typelab-compose-guidelines-jE7D_rcj.png",ii="/assets/typelab-compose-style-B1TuQ9_k.png",oi="/assets/typelab-system-clean-BgYkVVjA.mp4";function ni(){return`
    <article class="bocil-case typelab-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media typelab-hero-media"><div class="bocil-image"><img src="${Ne}" alt="TypeLab Compose interface with typography controls and a layout canvas" /></div></div>
        <div class="bocil-overview">
          <h1>TypeLab</h1>
          <p class="bocil-deck">A typography playground for building type systems<br />and exploring them in real layouts.</p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>TypeLab was developed as part of an individual challenge at the Apple Developer Academy, where we were encouraged to explore our interests in depth. I chose typography to deepen my understanding of type systems and explore how these principles could be translated into a functional SwiftUI app.</p>
              <div class="bocil-briefs">
                <div><h2>Goal</h2><p>How might I turn typography principles into an interactive system that can be explored, adjusted, and applied in real time?</p></div>
                <div><h2>Outcome</h2><p>I designed and coded an iPad app for building type systems and experimenting with them through composition.</p></div>
              </div>
            </div>
            <dl class="bocil-meta">
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Role</dt><dd>Product designer &amp; developer</dd></div>
              <div><dt>Timeline</dt><dd>10 days</dd></div>
              <div><dt>Team</dt><dd>Solo Project</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section class="bocil-dark bocil-insights">
        <div class="bocil-shell bocil-insights-grid">
          <div>
            <h2>Typography<br /><span class="typelab-exploration">exploration</span></h2>
            <p>I explored how hierarchy, scale, spacing, and type roles work together to create a consistent typography system and how these principles translate into digital interfaces.</p>
          </div>
          <ol class="bocil-insight-list">
            <li><span>01</span><div><h3>Hierarchy and Roles</h3><p>It started with understanding how size, weight, spacing, and contrast help organise information and guide the reader’s attention.</p></div></li>
            <li><span>02</span><div><h3>Type Systems and Scale</h3><p>From there, I looked at how type scales and predefined roles bring consistency to different layouts without needing too many styles.</p></div></li>
            <li><span>03</span><div><h3>Typography on iOS</h3><p>Finally, I explored Apple’s text styles and Dynamic Type to see how these principles translate into real interfaces while supporting accessibility.</p></div></li>
          </ol>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--focus">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Defining<br /><span>the system</span></h2>
          <p>I translated these principles into a simple system of type roles, scales, and controls, giving users enough structure to stay consistent while still leaving room to experiment.</p>
        </div>
        <div class="typelab-system-diagrams">
          <h3 class="typelab-system-label bocil-shell">01/System Preview</h3>
          <div class="typelab-system-panel">
          <div class="typelab-system-diagram" data-media-group>
            <div class="typelab-system-callout typelab-system-callout--left">
              <div class="typelab-system-callout-copy"><h3>Type Hierarchy</h3>
              <p>Inspired by Apple’s semantic text styles and typography scale principles, I introduced predefined roles to help users build a consistent hierarchy without styling every text element from scratch.</p></div>
            </div>
            <figure class="typelab-system-screenshot"><img src="${ti}" alt="TypeLab System Preview showing type hierarchy, scale, font pairing, and style controls" /></figure>
            <div class="typelab-system-callouts">
              <div class="typelab-system-callout typelab-system-callout--right typelab-system-callout--scale"><h3>Body &amp; Scale</h3><p>One base body size determines the scale for other text styles.</p></div>
              <div class="typelab-system-callout typelab-system-callout--right typelab-system-callout--typefaces"><h3>Two Typefaces</h3><p>Limiting font choices encourages consistent, intentional pairing.</p></div>
              <div class="typelab-system-callout typelab-system-callout--right typelab-system-callout--refinement"><h3>Style Refinement</h3><p>Adjust weight, leading, and tracking while maintaining consistency.</p></div>
            </div>
          </div>
          </div>
          <h3 class="typelab-system-label bocil-shell">02/System Compare</h3>
          <div class="typelab-system-panel">
          <div class="typelab-system-diagram typelab-system-diagram--compare" data-media-group>
            <div class="typelab-system-callout typelab-system-callout--left">
              <div class="typelab-system-callout-copy"><h3>Typeface Comparison</h3>
              <p>Compare two typefaces side by side to evaluate hierarchy, readability, and visual consistency.</p></div>
            </div>
            <figure class="typelab-system-screenshot"><img src="${si}" alt="TypeLab Compare showing SF Pro and Courier New side by side with controls for each text role" /></figure>
            <div class="typelab-system-callouts"><div class="typelab-system-callout typelab-system-callout--right typelab-system-callout--roles">
              <h3>Role-Based Font Controls</h3>
              <p>Assign typefaces and adjust weights for each text role, allowing flexible and intentional font pairing.</p>
            </div></div>
          </div>
          </div>
        </div>
      </section>

      <section class="bocil-dark bocil-feature">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #1<br /><span>System Setup</span></h2>
          <p>Choose up to two typefaces, assign their roles, and shape the hierarchy through scale, weight, spacing, and other type controls. Changes stay connected across the system, making it easier to experiment without losing consistency.</p>
        </div>
        <div class="bocil-history-media bocil-shell typelab-system-media">
          <div class="bocil-image">
            <video autoplay muted loop playsinline preload="metadata" aria-label="TypeLab System Setup demonstration"><source src="${oi}" type="video/mp4" /></video>
          </div>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--focus">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #2<br /><span>Compose</span></h2>
          <p>Bring the type system into a flexible canvas where text roles can be arranged, resized, and composed freely. Grids and alignment guides add structure while leaving room to experiment.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row bocil-focus-media typelab-media-row typelab-compose-media" data-ratio="40-60">
          <figure class="typelab-compose-cards">
            <div class="typelab-compose-guidelines"><img src="${ai}" alt="TypeLab layout guidelines menu with column, margin, and gutter controls" /></div>
            <img class="typelab-compose-style" src="${ii}" alt="TypeLab style menu with typography and alignment controls" />
          </figure>
          <figure class="typelab-compose-video">
            <video autoplay muted loop playsinline preload="metadata" aria-label="TypeLab Compose canvas demonstration"><source src="${Qe}" type="video/mp4" /></video>
          </figure>
        </div>
      </section>

      <section class="bocil-dark bocil-feature bocil-feature--personal">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Building<br /><span>the prototype</span></h2>
          <p>Coding TypeLab was a big part of the exploration for me. I built the app in SwiftUI, which pushed me to translate the typography rules I had been learning into actual behaviours and controls that worked in a real product.</p>
        </div>
        <div class="bocil-history-media bocil-shell">
          <div class="bocil-image"><img src="${Ja}" alt="TypeLab SwiftUI prototype in Xcode with an iPad preview of the typography system" /></div>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final design and<br /><span>coded prototype</span></h2>
          <p>The final prototype brings System Setup and Compose together, letting users build a type system and immediately experiment with it on a flexible canvas.</p>
        </div>
        <div class="bocil-final-showcase typelab-final-showcase">
          <div class="bocil-image typelab-final-image"><img src="${ei}" alt="TypeLab Compose interface on a graphite iPad beside an Apple Pencil on a gray concrete tabletop" /></div>
        </div>
      </section>
    </article>
    ${he("typelab")}
    ${te()}`}function ie({cx:e,cy:a,w:t,h:i=50,lines:o,emphasis:c=!1,dashed:d=!1}){const h=e-t/2,x=a-i/2,A=i/2,q=19,C=a-(o.length-1)*q/2,S=o.map((j,T)=>`<text class="ap-node-text${T===0?" is-title":""}" x="${e}" y="${C+T*q}">${j}</text>`).join("");return`<g class="ap-node${c?" is-emphasis":""}${d?" is-dashed":""}">
    <rect class="ap-stroke" x="${h}" y="${x}" width="${t}" height="${i}" rx="${A}" />
    <rect class="ap-stroke-echo" x="${h+1.4}" y="${x+1.8}" width="${t-1}" height="${i-1}" rx="${A}" />
    ${S}
  </g>`}const de=(e,a=!1)=>`<path class="ap-arrow${a?" is-dashed":""}" d="${e}" marker-end="url(#ap-arrowhead)" />`;function ri(){return`<figure class="adapenyu-flow" aria-label="AdaPenyu workflow: divers and citizen scientists take photos and import them to the Mac app to log conditions and match turtles; rangers take photos and use AdaPenyu mobile to add information and match or add a turtle, then a scientist rechecks the record. All records are exported via CSV or an optional external API.">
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
          ${de("M321 179 V258")}
          ${de("M729 153 H793")}
          ${de("M916 193 V258")}
          ${de("M321 312 V339")}
          ${de("M916 312 V342")}
          ${de("M420 370 H808")}
          <path class="ap-arrow" d="M916 396 V423 H1024 V448" marker-end="url(#ap-arrowhead)" />
          <path class="ap-arrow is-dashed" d="M916 423 H808 V448" marker-end="url(#ap-arrowhead)" />
        </g>
        <text class="ap-caption" x="614" y="358" text-anchor="middle">Records ready for export</text>

        <!-- Nodes -->
        ${ie({cx:321,cy:153,w:196,lines:["Take photo"]})}
        ${ie({cx:651,cy:153,w:154,lines:["Take photo"]})}
        ${ie({cx:916,cy:153,w:240,h:80,lines:["AdaPenyu mobile","Add information","Match or add a turtle"],emphasis:!0})}
        ${ie({cx:321,cy:286,w:196,lines:["Import photos to Mac"]})}
        ${ie({cx:916,cy:286,w:210,lines:["Scientist recheck"]})}
        ${ie({cx:321,cy:370,w:196,h:58,lines:["Log conditions","and match turtles"]})}
        ${ie({cx:916,cy:370,w:210,h:52,lines:["Export data"],emphasis:!0})}
        ${ie({cx:808,cy:476,w:168,h:54,lines:["External API","(optional)"],dashed:!0})}
        ${ie({cx:1024,cy:476,w:168,h:54,lines:["CSV export","AdaPenyu macOS"]})}
      </svg>
    </div>
  </figure>`}const Je="/assets/adapenyu-iter-callout-after-CKNihNIe.png",et="/assets/adapenyu-iter-callout-before-CRFLCyVh.png",tt="/assets/adapenyu-iter-capture-after-1-MmjJdLxH.png",st="/assets/adapenyu-iter-capture-after-2-zixdojnl.png",at="/assets/adapenyu-iter-capture-before-1-0Utq6au4.png",it="/assets/adapenyu-iter-capture-before-2-q5sp2mrr.png",ot="/assets/adapenyu-iter-condition-after-BMSwDa8_.png",nt="/assets/adapenyu-iter-condition-before-1-uizc3F_3.png",rt="/assets/adapenyu-iter-condition-before-2-DCnOxiPi.png",lt="/assets/adapenyu-iter-condition-sheet-BwMHtMc5.png",ct="/assets/adapenyu-iter-map-after-Wyb4ygEt.png",pt="/assets/adapenyu-iter-map-before-FFU--qt7.png",dt="/assets/adapenyu-iter-match-after-D_WRL2CU.png",ht="/assets/adapenyu-iter-match-before-CDfOdX3y.png",Be={"adapenyu-cover-phone.mp4":{width:640,height:1396,poster:"posters/adapenyu-cover-phone.jpg"},"adapenyu-dashboard.mp4":{width:1662,height:1044,poster:"posters/adapenyu-dashboard.jpg"},"adapenyu-mac-list.mp4":{width:1662,height:1044,poster:"posters/adapenyu-mac-list.jpg"},"adapenyu-mac-map.mp4":{width:1662,height:1044,poster:"posters/adapenyu-mac-map.jpg"},"adapenyu-match.mp4":{width:1440,height:2698,poster:"posters/adapenyu-match.jpg"},"adapenyu-photograph.mp4":{width:1440,height:2698,poster:"posters/adapenyu-photograph.jpg"},"adapenyu-sighting.mp4":{width:1440,height:2698,poster:"posters/adapenyu-sighting.jpg"},"bocil-calendar.mp4":{width:2218,height:1392,poster:"posters/bocil-calendar.jpg"},"bocil-history.mp4":{width:2218,height:1384,poster:"posters/bocil-history.jpg"},"bocil-home-screen.mp4":{width:2218,height:1392,poster:"posters/bocil-home-screen.jpg"},"bocil-solution-robot.mp4":{width:1920,height:1080,poster:"posters/bocil-solution-robot.jpg"},"brewtime-cover-phone.mp4":{width:640,height:1396,poster:"posters/brewtime-cover-phone.jpg"},"brewtime-custom-recipe.mp4":{width:1440,height:2698,poster:"posters/brewtime-custom-recipe.jpg"},"brewtime-home-timer.mp4":{width:1440,height:2698,poster:"posters/brewtime-home-timer.jpg"},"brewtime-timer.mp4":{width:1440,height:2698,poster:"posters/brewtime-timer.jpg"},"high-hopes-controls.mp4":{width:3120,height:1440,poster:"posters/high-hopes-controls.jpg"},"typelab-canvas-clean.mp4":{width:1920,height:1392,poster:"posters/typelab-canvas-clean.jpg"},"typelab-system-clean.mp4":{width:1920,height:1392,poster:"posters/typelab-system-clean.jpg"},"about-gabriella.jpeg":{width:1078,height:1438},"adapenyu-cover-bg.png":{width:1600,height:1068},"adapenyu-detail.png":{width:806,height:1392},"adapenyu-filter.png":{width:590,height:1197},"adapenyu-hero-map.jpg":{width:1300,height:814},"adapenyu-icon.png":{width:256,height:256},"adapenyu-iter-callout-after.png":{width:815,height:1100},"adapenyu-iter-callout-before.png":{width:815,height:1100},"adapenyu-iter-capture-after-1.png":{width:664,height:1440},"adapenyu-iter-capture-after-2.png":{width:664,height:1440},"adapenyu-iter-capture-before-1.png":{width:649,height:1440},"adapenyu-iter-capture-before-2.png":{width:662,height:1440},"adapenyu-iter-condition-after.png":{width:665,height:1440},"adapenyu-iter-condition-before-1.png":{width:663,height:1440},"adapenyu-iter-condition-before-2.png":{width:663,height:1440},"adapenyu-iter-condition-sheet.png":{width:806,height:1360},"adapenyu-iter-map-after.png":{width:663,height:1440},"adapenyu-iter-map-before.png":{width:662,height:1440},"adapenyu-iter-match-after.png":{width:664,height:1440},"adapenyu-iter-match-before.png":{width:662,height:1440},"adapenyu-mac-export.png":{width:1100,height:1310},"adapenyu-mac-map.png":{width:1110,height:908},"adapenyu-map.png":{width:624,height:1352},"bocil-beach-night.jpg":{width:2400,height:1350},"bocil-focus-blurry.png":{width:1952,height:1224},"bocil-header.png":{width:3024,height:1608},"bocil-homepage.png":{width:1274,height:758},"bocil-notification.png":{width:1140,height:1130},"bocil-timer.png":{width:646,height:762},"brewtime-edit.png":{width:1206,height:2622},"brewtime-final-background.png":{width:3392,height:3392},"brewtime-final-wallpaper.jpg":{width:6016,height:6016},"brewtime-list.png":{width:1206,height:2622},"brewtime-prototype.png":{width:1922,height:1248},"brewtime-recipe-bottom-reference.png":{width:640,height:976},"brewtime-recipe-menu.png":{width:1550,height:936},"brewtime-timer.png":{width:1206,height:2622},"grab-card-1.png":{width:2022,height:1276},"grab-card-2.png":{width:2022,height:1276},"grab-card-3.png":{width:2022,height:1276},"grab-card-4.png":{width:2022,height:1276},"grab-card-5.png":{width:2022,height:1276},"grab-comms-1.png":{width:2160,height:3840},"grab-comms-2.png":{width:2160,height:2700},"grab-comms-3.png":{width:1578,height:888},"grab-comms-4.png":{width:1592,height:896},"grab-poster-1.png":{width:2160,height:3840},"grab-poster-2.png":{width:2181,height:2698},"grabmerchant-app-icon.png":{width:512,height:512},"grain-panel.jpg":{width:512,height:512},"high-hopes-character-arm.png":{width:348,height:827},"high-hopes-character-hand.png":{width:163,height:174},"high-hopes-character-handsUp.png":{width:724,height:1209},"high-hopes-character-headLeft.png":{width:321,height:270},"high-hopes-character-headRight.png":{width:321,height:270},"high-hopes-character-headStraight.png":{width:322,height:269},"high-hopes-character-hold.png":{width:152,height:153},"high-hopes-character-jump.png":{width:647,height:825},"high-hopes-character-right.png":{width:1059,height:1033},"high-hopes-character-sit.png":{width:474,height:828},"high-hopes-cliff1.png":{width:879,height:1260},"high-hopes-cliff2.png":{width:730,height:1417},"high-hopes-cliff3.png":{width:765,height:1524},"high-hopes-control-poster.png":{width:3120,height:1440},"high-hopes-cover-hover.png":{width:4194,height:5714},"high-hopes-end-story.png":{width:1748,height:804},"high-hopes-env-branch1.png":{width:304,height:210},"high-hopes-env-branch2.png":{width:250,height:314},"high-hopes-env-branch3.png":{width:1069,height:501},"high-hopes-env-crack1.png":{width:1673,height:443},"high-hopes-env-crack2.png":{width:1176,height:438},"high-hopes-env-crack3.png":{width:999,height:328},"high-hopes-env-leaves1.png":{width:459,height:398},"high-hopes-env-leaves2.png":{width:406,height:399},"high-hopes-env-leaves3.png":{width:498,height:454},"high-hopes-env-leaves4.png":{width:381,height:201},"high-hopes-env-rope1.png":{width:1847,height:676},"high-hopes-env-rope2.png":{width:1301,height:479},"high-hopes-env-rope3.png":{width:109,height:790},"high-hopes-env-ropestone.png":{width:356,height:157},"high-hopes-env-tree.png":{width:656,height:2621},"high-hopes-final-forest.png":{width:2645,height:1653},"high-hopes-fire-background.png":{width:2796,height:1290},"high-hopes-fire-scene.png":{width:4194,height:5714},"high-hopes-fire.webp":{width:1400,height:646},"high-hopes-grass1.png":{width:1037,height:1382},"high-hopes-grass2.png":{width:1014,height:398},"high-hopes-grass3.png":{width:1025,height:1208},"high-hopes-grass4.png":{width:1048,height:507},"high-hopes-grass5.png":{width:1811,height:594},"high-hopes-ground.png":{width:3002,height:352},"high-hopes-header-left.png":{width:1748,height:804},"high-hopes-header-middle.png":{width:1748,height:804},"high-hopes-header-right.png":{width:1748,height:804},"high-hopes-helicopter-sky.png":{width:4194,height:1378},"high-hopes-helicopter.gif":{width:720,height:604},"high-hopes-home-screen.png":{width:1748,height:804},"high-hopes-homepage-left.png":{width:4458,height:3134},"high-hopes-homepage-right.png":{width:4458,height:3134},"high-hopes-monkey-reference.png":{width:612,height:612},"high-hopes-moss-bottom.png":{width:1422,height:381},"high-hopes-moss-top.png":{width:1182,height:414},"high-hopes-moss.png":{width:1422,height:839},"high-hopes-opening-story.png":{width:1748,height:804},"high-hopes-scene-1.png":{width:6014,height:6032},"high-hopes-scene-1.webp":{width:2200,height:2207},"high-hopes-scene-2.png":{width:4194,height:6923},"high-hopes-scene-2.webp":{width:2200,height:3632},"high-hopes-scene-3.png":{width:4194,height:4923},"high-hopes-scene-3.webp":{width:2200,height:2582},"high-hopes-sky1.png":{width:1294,height:2340},"high-hopes-sky2.png":{width:1304,height:1777},"high-hopes-stone1.png":{width:738,height:459},"high-hopes-stone2.png":{width:540,height:386},"high-hopes-stone3.png":{width:348,height:300},"high-hopes-tribute.png":{width:1748,height:804},"high-hopes-wood-texture.jpg":{width:1200,height:2400},"posters/adapenyu-cover-phone.jpg":{width:640,height:1396},"posters/adapenyu-dashboard.jpg":{width:1280,height:804},"posters/adapenyu-mac-list.jpg":{width:1280,height:804},"posters/adapenyu-mac-map.jpg":{width:1280,height:804},"posters/adapenyu-match.jpg":{width:720,height:1349},"posters/adapenyu-photograph.jpg":{width:1280,height:2398},"posters/adapenyu-sighting.jpg":{width:720,height:1349},"posters/bocil-calendar.jpg":{width:1280,height:804},"posters/bocil-history.jpg":{width:1280,height:798},"posters/bocil-home-screen.jpg":{width:1280,height:804},"posters/bocil-solution-robot.jpg":{width:1280,height:720},"posters/brewtime-cover-phone.jpg":{width:640,height:1396},"posters/brewtime-custom-recipe.jpg":{width:1280,height:2398},"posters/brewtime-home-timer.jpg":{width:1280,height:2398},"posters/brewtime-timer.jpg":{width:1280,height:2398},"posters/high-hopes-controls.jpg":{width:1280,height:590},"posters/typelab-canvas-clean.jpg":{width:1280,height:928},"posters/typelab-system-clean.jpg":{width:1280,height:928},"previews/brewtime-final-wallpaper.webp":{width:1280,height:1280},"previews/brewtime-recipe-bottom-reference.webp":{width:640,height:976},"previews/grab-card-1.webp":{width:1280,height:808},"previews/grab-card-2.webp":{width:1280,height:808},"previews/high-hopes-homepage-left.webp":{width:1280,height:900},"previews/high-hopes-homepage-right.webp":{width:1280,height:900},"previews/sustainopia-cover.webp":{width:1280,height:719},"quests/art-1-1.jpg":{width:1e3,height:1414},"quests/art-1-2.jpg":{width:1e3,height:1414},"quests/art-1-3.png":{width:1385,height:1385},"quests/art-1-4.png":{width:1385,height:1385},"quests/art-1-5.png":{width:1385,height:1385},"quests/art-2-1.jpg":{width:1e3,height:1414},"quests/art-2-2.jpg":{width:1e3,height:1414},"quests/art-2-3.png":{width:1385,height:1385},"quests/art-2-4.png":{width:1385,height:1385},"quests/art-2-5.png":{width:1385,height:1385},"quests/art-3-1.png":{width:1385,height:1385},"quests/art-3-2.jpg":{width:1e3,height:1250},"quests/art-3-3.jpg":{width:1e3,height:1250},"quests/art-3-4.png":{width:1385,height:1385},"quests/art-3-5.png":{width:1385,height:1385},"quests/art-4-1.jpg":{width:1e3,height:1e3},"quests/art-4-2.jpg":{width:1e3,height:1e3},"quests/art-4-3.jpg":{width:1e3,height:1e3},"quests/art-4-4.jpg":{width:1e3,height:750},"quests/art-4-5.png":{width:1385,height:1385},"quests/art-4-6.png":{width:1385,height:1385},"quests/travel-1-1.jpg":{width:1e3,height:1778},"quests/travel-1-2.jpg":{width:1e3,height:666},"quests/travel-1-3.jpg":{width:1e3,height:1500},"quests/travel-1-4.jpg":{width:1e3,height:666},"quests/travel-1-5.jpg":{width:1e3,height:1620},"quests/travel-1-6.jpg":{width:1e3,height:564},"quests/travel-1-7.jpg":{width:1e3,height:930},"quests/travel-2-1.jpg":{width:1e3,height:666},"quests/travel-2-2.jpg":{width:1e3,height:666},"quests/travel-2-3.jpg":{width:1e3,height:1778},"quests/travel-2-4.jpg":{width:1e3,height:1580},"quests/travel-2-5.jpg":{width:1e3,height:1776},"quests/travel-2-6.jpg":{width:1e3,height:1362},"quests/travel-3-1.jpg":{width:1e3,height:1500},"quests/travel-3-2.jpg":{width:1e3,height:666},"quests/travel-3-3.jpg":{width:1e3,height:666},"quests/travel-3-4.jpg":{width:1e3,height:666},"quests/travel-3-5.jpg":{width:1e3,height:1498},"quests/travel-3-6.jpg":{width:1e3,height:564},"quests/travel-3-7.jpg":{width:1e3,height:1402},"quests/travel-3-8.jpg":{width:1e3,height:684},"quests/travel-4-1.jpg":{width:1e3,height:1774},"quests/travel-4-2.jpg":{width:1e3,height:666},"quests/travel-4-3.jpg":{width:1e3,height:1498},"quests/travel-4-4.jpg":{width:1e3,height:564},"quests/travel-4-5.jpg":{width:1e3,height:1776},"quests/travel-4-6.jpg":{width:1e3,height:1462},"quests/video-instagram-flow.jpg":{width:360,height:640},"quests/video-youtube-talibeng.jpg":{width:1280,height:720},"sustainopia-birdeye.png":{width:2708,height:1588},"sustainopia-challenge-1.png":{width:1004,height:704},"sustainopia-challenge-2.png":{width:1016,height:866},"sustainopia-challenge-3.png":{width:1052,height:942},"sustainopia-challenge-4.png":{width:1123,height:1093},"sustainopia-communal.png":{width:2858,height:1608},"sustainopia-concept-1.png":{width:1030,height:954},"sustainopia-concept-2.png":{width:1024,height:952},"sustainopia-concept-3.png":{width:1008,height:948},"sustainopia-cover.png":{width:1512,height:849},"sustainopia-drawing-1.png":{width:1854,height:1268},"sustainopia-drawing-2.png":{width:1812,height:1268},"sustainopia-drawing-3.png":{width:3536,height:1268},"sustainopia-drawing-4.png":{width:5004,height:1268},"sustainopia-final-site-plan.png":{width:2138,height:1449},"sustainopia-header-top-view.png":{width:3484,height:1960},"sustainopia-hero.png":{width:7017,height:3794},"sustainopia-pet.png":{width:2858,height:1608},"sustainopia-picnic.png":{width:2858,height:1608},"sustainopia-site-plan.png":{width:942,height:1432},"sustainopia-strategy-1.png":{width:1140,height:948},"sustainopia-strategy-2.png":{width:1120,height:966},"sustainopia-strategy-3.png":{width:1066,height:918},"sustainopia-strategy-4.png":{width:1068,height:1194},"sustainopia-strategy-5.png":{width:1064,height:898},"sustainopia-strategy-6.png":{width:1076,height:1024},"sustainopia-title.png":{width:3086,height:629},"textureee.png":{width:1440,height:1024},"torn-paper.png":{width:736,height:736},"typelab-compose-guidelines.png":{width:964,height:1632},"typelab-compose-style.png":{width:859,height:1832},"typelab-compose.png":{width:1616,height:1182},"typelab-final-mockup-composited.png":{width:3344,height:1882},"typelab-final-mockup-expanded.png":{width:1672,height:941},"typelab-final-screen-original.png":{width:2752,height:2064},"typelab-prototype-coding.png":{width:1936,height:1214},"typelab-system-compare.png":{width:2752,height:2064},"typelab-system-preview.png":{width:2752,height:2064}},li=Object.assign({"../assets/adapenyu-iter-callout-after.png":Je,"../assets/adapenyu-iter-callout-before.png":et,"../assets/adapenyu-iter-capture-after-1.png":tt,"../assets/adapenyu-iter-capture-after-2.png":st,"../assets/adapenyu-iter-capture-before-1.png":at,"../assets/adapenyu-iter-capture-before-2.png":it,"../assets/adapenyu-iter-condition-after.png":ot,"../assets/adapenyu-iter-condition-before-1.png":nt,"../assets/adapenyu-iter-condition-before-2.png":rt,"../assets/adapenyu-iter-condition-sheet.png":lt,"../assets/adapenyu-iter-map-after.png":ct,"../assets/adapenyu-iter-map-before.png":pt,"../assets/adapenyu-iter-match-after.png":dt,"../assets/adapenyu-iter-match-before.png":ht}),gt=e=>li[`../assets/adapenyu-iter-${e}.png`],ci=e=>{const{width:a,height:t}=Be[`adapenyu-iter-${e}.png`];return`${a} / ${t}`},pi=({top:e,bottom:a,reach:t,title:i,text:o=""})=>`
  <span class="ap-note" style="--top:${e}%;--bottom:${a}%${t?`;--reach:${t}%`:""}" aria-hidden="true">
    <span><b>${i}</b>${o}</span>
  </span>`,V=(e,a,{notes:t=[],crop:i=!1,extra:o=""}={})=>`
  <div class="ap-screen${i?" ap-screen--crop":""}${o?" ap-screen--clip":""}" style="aspect-ratio:${ci(e)}">
    <img src="${gt(e)}" alt="${a}" />
    ${o}
    ${t.map(pi).join("")}
  </div>`,ee=(e,a,t,{notes:i=!1,crop:o=!1}={})=>`
  <figure class="ap-iter-card is-${e}">
    <div class="ap-iter-stage${i?" has-notes":""}${o?" is-crop":""}">
      <div class="ap-iter-screens">${a}</div>
    </div>
    <figcaption><h3>${e==="before"?"Before":"After"}</h3><p>${t}</p></figcaption>
  </figure>`,di=`
  <span class="ap-sheet-scrim" aria-hidden="true"></span>
  <span class="ap-sheet-tap" aria-hidden="true"></span>
  <img class="ap-sheet" src="${gt("condition-sheet")}" alt="" aria-hidden="true" />`;function hi(){return`
    <section class="bocil-dark adapenyu-iterations">
      <div class="bocil-section-intro bocil-shell">
        <h2>Testing<br /><span>&amp; Iteration</span></h2>
        <div><p>We tested AdaPenyu with conservationists and researchers from two organisations, evaluating photo capture, potential matches, and sighting logs to identify usability improvements.</p></div>
      </div>
      <div class="bocil-shell ap-iter-list">
        ${[[ee("before",V("map-before","Previous home screen with a small map overview inside a card and a weak camera button"),"The small map made sightings harder to explore, forcing users to search manually without filters. The camera also lacked visual priority.",{}),ee("after",V("map-after","Redesigned full-screen map with date filter, sighting count, and a prominent camera button",{notes:[{top:8,bottom:16.5,title:"Filter controls",text:"Refined filter layout with a total sighting count."},{top:19.5,bottom:88,title:"Expanded map",text:"Expanded to full-screen view."},{top:91,bottom:97.5,title:"Highlighted camera",text:"Emphasised as the primary action."}]}),"I expanded the map, added filters for easier exploration, and highlighted the camera as the primary action.",{notes:!0})],[ee("before",V("callout-before","Map callout bubble for Adelotte covering nearby pins",{crop:!0}),"The map callout obstructed nearby pins, limiting map visibility and requiring users to dismiss it before exploring other sightings.",{crop:!0}),ee("after",V("callout-after","Selected sighting shown as a card above the bottom navigation, leaving map pins visible",{crop:!0,notes:[{top:37,bottom:78,reach:40,title:"Map callout",text:"Moved the card to the bottom."}]}),"I replaced the map callout with a bottom card, keeping map pins visible and allowing users to explore sightings without interruption.",{notes:!0,crop:!0})],[ee("before",V("capture-before-1","Previous identify screen with separate left and right side buttons")+V("capture-before-2","Previous progress page for confirming photos before matching"),"Taking another photo required navigating to a separate page. Retake actions were unclear, while duplicated left/right controls created confusion."),ee("after",V("capture-after-1","Redesigned capture screen with an inactive Match button and a single left/right control")+V("capture-after-2","Capture screen after both photos, with an active Match button, retake chip, and completed sides",{notes:[{top:5.5,bottom:20,title:"Match button",text:"Clear active/ inactive states to reduce confusion."},{top:76,bottom:83,title:"Unified selection"}]}),"I kept the entire capture flow on one screen, simplified left/right selection into a single control, clarified the Match action, and added a progress tracker to show completed photos.",{notes:!0})],[ee("before",V("match-before","Previous possible matches screen with long text descriptions under each photo"),"Match results had too much text, distracting users from the photos. User testing highlighted the need for direct visual comparison."),ee("after",V("match-after","Redesigned possible matches with your photo above the best match and horizontally scrolling alternatives",{notes:[{top:14.5,bottom:64,title:"Photo comparison",text:"Your photo sits right above the best match."}]}),"Prioritized photos, switched to horizontal scrolling for easier comparison, and removed unnecessary descriptions.",{notes:!0})],[ee("before",V("condition-before-1","Previous log sighting form with a single body condition toggle and limited body areas")+V("condition-before-2","Previous condition form allowing one condition per body area"),"Limited condition types and body areas, making it difficult to record multiple conditions in the same location."),ee("after",V("condition-after","Redesigned body condition screen: tap a spot on the turtle to open a detailed sheet with condition, commensal, notes, and image",{extra:di}),"Redesigned the input flow with dedicated sheets for each condition, supporting multiple entries per area and precise body selection for easier input.")]].map(a=>`<div class="ap-iter">${a.join("")}</div>`).join("")}
      </div>
    </section>`}const xe=`
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,gi="/assets/adapenyu-icon-BMAWPwZm.png",ui="/assets/adapenyu-hero-map-CUvERsBV.jpg",mi="/assets/adapenyu-iter-capture-after-2-zixdojnl.png",bi="/assets/adapenyu-iter-match-after-D_WRL2CU.png",vi="/assets/adapenyu-photograph-DnbgUZoS.mp4",yi="/assets/adapenyu-photograph-Cj2XQpYw.jpg",fi="/assets/adapenyu-match-BfywYgj4.mp4",_i="/assets/adapenyu-match-qfijm1w6.jpg",wi="/assets/adapenyu-sighting-CYepLQ2i.mp4",ki="/assets/adapenyu-sighting-Ds5QA74C.jpg",xi="/assets/adapenyu-map-CiqGzlQB.png",ji="/assets/adapenyu-filter-CsUYaqJU.png",$i="/assets/adapenyu-detail-CZMN3y4i.png",qi="/assets/adapenyu-dashboard-I9Yok-xL.mp4",Ci="/assets/adapenyu-dashboard-iy938Gdn.jpg",Si="/assets/adapenyu-mac-map-DrX6v3aq.png",Bi="/assets/adapenyu-mac-map-DM14Sn0b.mp4",Ai="/assets/adapenyu-mac-map-HhBfOVKB.jpg",Pi="/assets/adapenyu-mac-list-BmbIFl_8.mp4",Ei="/assets/adapenyu-mac-list-Cdw7N2IU.jpg",Mi="/assets/adapenyu-mac-export-7rougEId.png",Di="https://apps.apple.com/id/app/adapenyu/id6804198634",Li="https://www.adapenyu.com",Ti=[{outlet:"detikINET",url:"https://inet.detik.com/cyberlife/d-8778572/keren-anak-muda-ri-bikin-face-id-untuk-identifikasi-penyu"},{outlet:"kumparanTECH",url:"https://kumparan.com/kumparantekno/apple-developer-academy-dan-institute-cetak-840-talenta-digital-berkualitas-28gDMfQtxPL"},{outlet:"Suara Garut",url:"https://suaragarut.id/anak-muda-kembangkan-adapenyu"}],je='target="_blank" rel="noopener noreferrer"';function Ii(){return`
    <article class="bocil-case adapenyu-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media adapenyu-hero-media">
          <div class="adapenyu-hero-stage">
            <img class="adapenyu-hero-icon" src="${gi}" alt="AdaPenyu app icon" />
            <div class="ap-screen adapenyu-hero-screen adapenyu-hero-screen--identify" style="aspect-ratio:664 / 1440"><img src="${mi}" alt="AdaPenyu iOS camera identifying a sea turtle from photos of both sides of its head" /></div>
            <div class="ap-screen adapenyu-hero-screen adapenyu-hero-screen--matches" style="aspect-ratio:664 / 1440"><img src="${bi}" alt="AdaPenyu iOS possible matches, comparing the new photo with the best match" /></div>
            <img class="adapenyu-hero-map" src="${ui}" alt="AdaPenyu macOS map showing where turtles were observed across Bali on a hexagon grid" />
            <p class="adapenyu-hero-note adapenyu-hero-note--1"><b>1</b><span>Identify<br />a sea turtle</span></p>
            <p class="adapenyu-hero-note adapenyu-hero-note--2"><b>2</b><span>Compare potential matches<br />and confirm its identity.</span></p>
            <p class="adapenyu-hero-note adapenyu-hero-note--3"><b>3</b><span>Explore shared records<br />across locations and time.</span></p>
          </div>
        </div>
        <div class="bocil-overview">
          <div class="adapenyu-title-row">
            <h1>AdaPenyu</h1>
            <a class="adapenyu-status" href="${Di}" ${je}>Live on the App Store ${xe}</a>
          </div>
          <p class="bocil-deck"><span>Connecting rangers and marine scientists through sea</span> <span>turtle reidentification and shared sighting records.</span></p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>Working with Bali Sea Turtle Society, my team and I developed AdaPenyu, a conservation tool connecting field observations with long-term research. As the team’s product designer and developer, I helped shape the experience across iOS, macOS, and web, enabling rangers to photograph turtles, review potential matches, and log sightings while giving scientists a way to revisit and manage records over time.</p>
              <div class="bocil-briefs">
                <div><h2>Website</h2>
                  <ul class="adapenyu-links">
                    <li><a href="${Li}" ${je}><span>adapenyu.com</span>${xe}</a></li>
                  </ul>
                </div>
                <div><h2>Featured in</h2>
                  <ul class="adapenyu-links">
                    ${Ti.map(({outlet:e,url:a})=>`<li><a href="${a}" ${je}><span>${e}</span>${xe}</a></li>`).join("")}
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
        <div class="bocil-shell">${ri()}</div>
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
              <video autoplay muted loop playsinline preload="auto" poster="${yi}" aria-label="AdaPenyu camera guiding a ranger to photograph the left and right side of a sea turtle’s head"><source src="${vi}" type="video/mp4" /></video>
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
              <video data-video-key="match" autoplay muted loop playsinline preload="metadata" poster="${_i}" aria-label="AdaPenyu possible matches: comparing facial scale patterns before confirming a turtle’s identity"><source src="${fi}" type="video/mp4" /></video>
              <video data-video-key="sighting" hidden autoplay muted loop playsinline preload="metadata" poster="${ki}" aria-label="AdaPenyu log sighting form: location, behavior, tags, measurements, and body condition"><source src="${wi}" type="video/mp4" /></video>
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
          <figure class="adapenyu-maps-side"><img class="adapenyu-maps-filter" src="${ji}" alt="Sort and filter sheet with unknown turtles, sorting, and activity on land and underwater" /></figure>
          <figure class="adapenyu-maps-main">
            <div class="adapenyu-maps-group">
              <div class="ap-screen adapenyu-maps-map" style="aspect-ratio:624 / 1352"><img src="${xi}" alt="AdaPenyu map of Kuta beach showing turtle sighting pins, a date filter, and a selected sighting card" /></div>
              <img class="adapenyu-maps-detail" src="${$i}" alt="Sighting detail sheet for Adelotte with photo, date, time, location, coordinates, behavior, and notes" />
            </div>
          </figure>
        </div>
      </section>

      ${hi()}

      <section class="bocil-feature bocil-feature--focus adapenyu-mac-intro">
        <div class="bocil-feature-intro bocil-shell">
          <h2>AdaPenyu<br /><span>for macOS</span></h2>
          <p>A research tool for marine scientists to monitor sea turtle activity, explore sighting patterns, review individual records, and export collected data.</p>
        </div>
      </section>

      <section class="bocil-dark brewtime-guided adapenyu-feature adapenyu-feature--mac">
        <div class="bocil-shell brewtime-guided-grid">
          <div class="brewtime-guided-copy">
            <h2>Feature #1<br /><span>Dashboard</span></h2>
            <p>An overview of sea turtle sightings and conservation activity, bringing key metrics and visual trends together to help scientists monitor incoming records and identify patterns over time.</p>
          </div>
          <div class="brewtime-timer-panel adapenyu-mac-panel">
            <video class="adapenyu-mac-video" autoplay muted loop playsinline preload="metadata" poster="${Ci}" aria-label="AdaPenyu macOS dashboard: observed turtles, confirmed sightings, sightings over time, a map of where turtles were observed, recent resightings, and species observed"><source src="${qi}" type="video/mp4" /></video>
          </div>
        </div>
      </section>
      <section class="bocil-feature bocil-feature--focus adapenyu-mac-maps">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #2<br /><span>Maps</span></h2>
          <p>A spatial overview of recorded sightings, helping scientists explore turtle distribution, identify activity hotspots, and understand patterns across monitoring areas. The map uses both hexagonal grids and individual pins to represent sighting data at different levels of detail.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row adapenyu-mac-maps-media">
          <figure class="adapenyu-mac-maps-side"><img class="adapenyu-mac-maps-pins" src="${Si}" alt="Pin view of the macOS map: a selected turtle's sightings connected by a dashed path, with a Sighting Overview card for Cahaya 301" /></figure>
          <figure class="adapenyu-mac-maps-main">
            <video class="adapenyu-mac-video" autoplay muted loop playsinline preload="metadata" poster="${Ai}" aria-label="AdaPenyu macOS map switching to the H3 hexagon grid around Bali, then inspecting a cell's species and encounters"><source src="${Bi}" type="video/mp4" /></video>
          </figure>
        </div>
      </section>
      <section class="bocil-dark bocil-feature adapenyu-mac-list">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #3<br /><span>Sea Turtle List</span></h2>
          <p>A centralized directory of identified sea turtles, giving scientists access to individual profiles, identification details, and their recorded sighting history.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row adapenyu-mac-list-media">
          <figure class="adapenyu-mac-list-main">
            <video class="adapenyu-mac-video" data-playback-rate="1.25" autoplay muted loop playsinline preload="metadata" poster="${Ei}" aria-label="AdaPenyu macOS sea turtle list: searching and filtering 440 individuals by species, condition, and last seen"><source src="${Pi}" type="video/mp4" /></video>
          </figure>
          <figure class="adapenyu-mac-list-side"><img class="adapenyu-mac-export" src="${Mi}" alt="Export data dialog: scope, data range, fields such as profile and sighting log, and CSV, XLSX, or PDF report format" /></figure>
        </div>
      </section>
    </article>
    ${he("adapenyu")}
    ${te()}`}const Fi="/assets/sustainopia-communal-B8VwNRr5.png",zi="/assets/sustainopia-picnic-Bi48C5Gs.png",Ri="/assets/sustainopia-pet-qXH5_Nxe.png",Hi="/assets/sustainopia-birdeye-U55hHNZT.png",Oi="/assets/sustainopia-title-BlCZlE2X.png",Gi="/assets/sustainopia-hero-C8-UpBDy.png",Vi="/assets/sustainopia-header-top-view-BrwGWYkG.png",Wi="/assets/sustainopia-site-plan-B7mkyY08.png",Yi="/assets/sustainopia-challenge-1-C2Ya16jg.png",Ui="/assets/sustainopia-challenge-2-BqfA-xFQ.png",Ni="/assets/sustainopia-challenge-3-CxKvQr-v.png",Qi="/assets/sustainopia-challenge-4-TEDcQ9KV.png",Ki="/assets/sustainopia-concept-1-D_uDiaHC.png",Xi="/assets/sustainopia-concept-2-BzYtPmpp.png",Zi="/assets/sustainopia-concept-3-Cp9MD3E_.png",Ji="/assets/sustainopia-strategy-1-8-h7c8K5.png",eo="/assets/sustainopia-strategy-2-D3lZ0c54.png",to="/assets/sustainopia-strategy-3-K24FDVhf.png",so="/assets/sustainopia-strategy-4-DssrKbwj.png",ao="/assets/sustainopia-strategy-5-DxwkmFJ4.png",io="/assets/sustainopia-strategy-6-BlFbpiGN.png",oo="/assets/sustainopia-final-site-plan-CKm_sCBG.png",no="/assets/sustainopia-drawing-1-CNRsQfWQ.png",ro="/assets/sustainopia-drawing-2-uN5p68iD.png",lo="/assets/sustainopia-drawing-3-B6hoFR86.png",co="/assets/sustainopia-drawing-4-CM7vSdPH.png";function po(){const e=[[no,"01 — Rainwater Harvesting + Pond Area Details"],[ro,"02 — Vegetation and Animals Mapping"],[lo,"03 — Section 1: Cross Section"],[co,"04 — Section 2: Longitudinal Section"]];return`
    <article class="bocil-case sustainopia-case">
      <section class="bocil-hero bocil-shell">
        <figure class="bocil-hero-media sustainopia-hero-media">
          <img src="${Vi}" alt="Top view of Sustainopia’s circular public spaces, gardens, and green paths" fetchpriority="high" />
        </figure>
        <div class="bocil-overview">
          <h1>Sustainopia</h1>
          <p class="bocil-deck">An urban eco-park that brings nature, community,<br class="sustainopia-deck-break" /> and wellbeing together through sustainable design</p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>Sustainopia is an urban ecopark proposal awarded 1st place in the Hijau Jakartaku Student Design Competition 2023. Designed for Pondok Indah, Jakarta, it explores how sustainable landscape design can create healthier environments and stronger community connections.</p>
              <div class="bocil-briefs">
                <div><h2>Issue</h2><p>How might we transform an urban space into a sustainable park that supports both environmental and community needs?</p></div>
                <div><h2>Outcome</h2><p>1st Place, Hijau Jakartaku Student Design Competition 2023</p></div>
              </div>
            </div>
            <dl class="bocil-meta">
              <div><dt>Role</dt><dd>Architectural Designer</dd></div>
              <div><dt>Year</dt><dd>2023</dd></div>
              <div><dt>Timeline</dt><dd>14 days</dd></div>
              <div><dt>Team</dt><dd>2 Designers</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section class="bocil-dark sustainopia-analysis" aria-labelledby="sustainopia-analysis-title">
        <div class="bocil-shell sustainopia-analysis-grid">
          <div class="sustainopia-analysis-intro">
            <h2 id="sustainopia-analysis-title">User and Site<br /><span>Analysis</span></h2>
            <p>Located in a densely populated area of Pondok Indah, South Jakarta, the 2,294 m² site was envisioned as an urban green space for people of all ages, pets, and urban wildlife. The design aims to encourage community interaction, outdoor activities, and biodiversity within the city.</p>
          </div>
          <figure class="sustainopia-site-plan">
            <img src="${Wi}" alt="Exploded site analysis showing road access, edge vegetation, and commercial and residential buildings around the site" loading="lazy" />
          </figure>
          <ol class="sustainopia-analysis-points">
            <li><span>01</span><div><h3>Accessibility</h3><p>Connected to residential areas and main roads, with multiple access points.</p></div></li>
            <li><span>02</span><div><h3>Vegetation</h3><p>Limited greenery is mainly found along the site edges.</p></div></li>
            <li><span>03</span><div><h3>Landmarks</h3><p>Located within a residential area near commercial facilities.</p></div></li>
          </ol>
        </div>
      </section>
      <section class="sustainopia-challenges" aria-labelledby="sustainopia-challenges-title">
        <div class="bocil-feature-intro bocil-shell sustainopia-challenges-intro">
          <h2 id="sustainopia-challenges-title">Urban<br /><span>Challenges</span></h2>
          <p>The project addresses key environmental and social issues in Pondok Indah, shaping our approach to a more sustainable and inclusive urban space.</p>
        </div>
        <div class="sustainopia-challenges-band">
          <ol class="bocil-shell sustainopia-challenges-grid">
            ${[[Yi,"Limited green<br />space","Buildings and roads with very little greenery"],[Ui,"Unprocessed water<br />causes mosquito","Standing water providing a breeding ground for mosquitoes"],[Ni,"Lack of<br />Social Spaces","People isolated in separate outdoor spaces"],[Qi,"Limited<br />Pet-Friendly Areas","A pet owner facing restrictions on pets in public spaces"]].map(([a,t,i],o)=>`
              <li>
                <div class="sustainopia-challenge-art"><img src="${a}" alt="${i}" loading="lazy" /></div>
                <div class="sustainopia-challenge-caption"><span>${String(o+1).padStart(2,"0")}</span><h3>${t}</h3></div>
              </li>`).join("")}
          </ol>
        </div>
      </section>
      <section class="sustainopia-concept" aria-labelledby="sustainopia-concept-title">
        <div class="bocil-feature-intro bocil-shell sustainopia-concept-intro">
          <h2 id="sustainopia-concept-title">Design Concept:<br /><span>Nature, Community,<br />and Wellbeing</span></h2>
          <p>I wanted to create a space where nature, community, and wellbeing coexist, exploring how sustainable design could address environmental challenges while encouraging human interaction.</p>
        </div>
        <div class="sustainopia-challenges-band sustainopia-concept-band">
          <ol class="bocil-shell sustainopia-concept-grid">
            ${[[Ki,"Sustainable<br />nature","A green habitat with trees, a pond, birds, and urban wildlife"],[Xi,"Sense of<br />Community","People and pets sharing an inclusive communal space"],[Zi,"Physical<br />well being","People exercising in three connected circular spaces"]].map(([a,t,i],o)=>`
              <li>
                <div class="sustainopia-concept-art"><img src="${a}" alt="${i}" loading="lazy" /></div>
                <div class="sustainopia-challenge-caption"><span>${String(o+1).padStart(2,"0")}</span><h3>${t}</h3></div>
              </li>`).join("")}
          </ol>
        </div>
      </section>
      <section class="sustainopia-strategies" aria-labelledby="sustainopia-strategies-title">
        <div class="bocil-feature-intro bocil-shell sustainopia-concept-intro">
          <h2 id="sustainopia-strategies-title">Design<br /><span>Strategies</span></h2>
          <p>The concept was translated into practical design strategies, integrating sustainable landscape solutions with spaces for community interaction and outdoor activities.</p>
        </div>
        <div class="sustainopia-challenges-band sustainopia-strategies-band">
          <ul class="bocil-shell sustainopia-strategies-grid">
            ${[[Ji,"Natural Mosquito-<br />Repellent Plants","Planting around outdoor spaces to naturally repel mosquitoes"],[eo,"Communal<br />Area","Shaded communal seating and tables for people to gather"],[to,"Jogging<br />Track","A tree-lined jogging route connecting outdoor activities"],[so,"Rainwater<br />Harvesting","Sculptural rainwater collectors connected to underground storage"],[ao,"Pet Friendly<br />Area","An outdoor area with play equipment for pets and their owners"],[io,"Fitness<br />Ground","Outdoor fitness equipment and exercise areas among trees"]].map(([a,t,i])=>`
              <li>
                <div class="sustainopia-strategy-art"><img src="${a}" alt="${i}" loading="lazy" /></div>
                <h3>${t}</h3>
              </li>`).join("")}
          </ul>
        </div>
      </section>
      <section class="bocil-dark sustainopia-final-plan" aria-labelledby="sustainopia-plan-title">
        <div class="bocil-feature-intro bocil-shell sustainopia-plan-intro">
          <h2 id="sustainopia-plan-title">Site Plan</h2>
          <p>The final proposal brings together sustainable landscape strategies and inclusive public spaces, creating an urban park designed to support both ecological health and community wellbeing.</p>
        </div>
        <div class="sustainopia-plan-band">
          <div class="sustainopia-plan-layout">
            <figure class="sustainopia-plan-image"><img src="${oo}" alt="Sustainopia final site plan with numbered locations for entrances, communal spaces, rainwater harvesting, pet areas, paths, and fitness facilities" loading="lazy" /></figure>
            <aside class="sustainopia-plan-legend" aria-labelledby="sustainopia-legend-title">
              <h3 id="sustainopia-legend-title">SITE LEGEND</h3>
              <ol>
                <li>Main Entrance</li>
                <li>Communal Area</li>
                <li>Rainwater-harvesting Area</li>
                <li>Pet Park Area</li>
                <li>Pet-friendly Seating Area</li>
                <li>Fitness Ground</li>
                <li>Pedestrian Walkway</li>
                <li>Jogging Track</li>
                <li>Bicycle Parking &amp; Bench</li>
                <li>Picnic Ground</li>
                <li>Service Area</li>
                <li>Service Entrance/Exit</li>
              </ol>
            </aside>
          </div>
        </div>
      </section>
      <section class="sustainopia-drawings" aria-labelledby="sustainopia-drawings-title">
        <div class="bocil-feature-intro bocil-shell sustainopia-concept-intro">
          <h2 id="sustainopia-drawings-title">Technical and<br /><span>Architectural<br />Drawings</span></h2>
          <p>The drawings detail the park’s spatial layout and rainwater harvesting system, showing how technical solutions support both sustainability and everyday use.</p>
        </div>
        <div class="sustainopia-drawings-window" tabindex="0" role="region" aria-label="Architectural drawings, scrolling automatically. Hover an image or focus this gallery to pause.">
          <div class="sustainopia-drawings-track">
            ${[!1,!0].map(a=>`
              <div class="sustainopia-drawings-group"${a?' aria-hidden="true"':""}>
                ${e.map(([t,i])=>`<button class="sustainopia-zoom-trigger" type="button" data-zoom-src="${t}" data-zoom-label="${i}" aria-label="Enlarge ${i}"${a?' tabindex="-1"':""}><img src="${t}" alt="${a?"":i}" loading="eager" draggable="false" /></button>`).join("")}
              </div>`).join("")}
          </div>
        </div>
      </section>
      <section class="bocil-dark sustainopia-final" aria-labelledby="sustainopia-final-title">
        <div class="bocil-feature-intro bocil-shell sustainopia-concept-intro">
          <h2 id="sustainopia-final-title">Final<br /><span>Design</span></h2>
          <p>The final renderings showcase how Sustainopia brings nature, community, and wellbeing together through its landscape design and shared spaces.</p>
        </div>
        <div class="sustainopia-render-window" tabindex="0" role="region" aria-label="Final renderings. Hover to pause; click an image to enlarge.">
          <div class="sustainopia-render-track">
            ${[!1,!0].map(a=>`<div class="sustainopia-render-group"${a?' aria-hidden="true"':""}>
              ${[[Fi,"Communal area"],[zi,"Picnic &amp; fitness area"],[Ri,"Pet park area"],[Hi,"Bird-eye view perspective"]].map(([t,i])=>`<figure>
                <button type="button" class="sustainopia-zoom-trigger" data-zoom-src="${t}" data-zoom-label="${i}" aria-label="Enlarge ${i}"${a?' tabindex="-1"':""}><img src="${t}" alt="${i}" draggable="false" /></button>
                <figcaption>${i}</figcaption>
              </figure>`).join("")}
            </div>`).join("")}
          </div>
        </div>
        <figure class="sustainopia-ending">
          <img class="sustainopia-ending-photo" src="${Gi}" alt="Sustainopia park aerial rendering" loading="lazy" />
          <img class="sustainopia-ending-title" src="${Oi}" alt="Sustainopia" loading="lazy" />
        </figure>
      </section>
      ${te()}
      <dialog class="sustainopia-lightbox" aria-label="Enlarged project image">
        <button type="button" class="sustainopia-lightbox-close" aria-label="Close enlarged image"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg></button>
        <div class="sustainopia-lightbox-scroll"><img alt="" /></div>
        <p class="sustainopia-lightbox-caption"></p>
      </dialog>
    </article>`}const ut="/assets/art-1-1-DMsYqmLA.jpg",mt="/assets/art-1-2-C9jd9Hy6.jpg",bt="/assets/art-1-3-DTHY_fww.png",vt="/assets/art-1-4-DuFlXuSZ.png",yt="/assets/art-1-5-B9uuNBly.png",ft="/assets/art-2-1-ZcJjM_pw.jpg",_t="/assets/art-2-2-CB2Dmyjk.jpg",wt="/assets/art-2-3-DxuAZkoa.png",kt="/assets/art-2-4-BB8bE_aX.png",xt="/assets/art-2-5-D-uFg5pM.png",jt="/assets/art-3-1-uq-H8mya.png",$t="/assets/art-3-2-CvorbSOE.jpg",qt="/assets/art-3-3-PYVn45Iu.jpg",Ct="/assets/art-3-4-CEmiQy0i.png",St="/assets/art-3-5-DViYy4S-.png",Bt="/assets/art-4-1-Dr7vOGed.jpg",At="/assets/art-4-2-C_gTOPLh.jpg",Pt="/assets/art-4-3-D7DM6fFc.jpg",Et="/assets/art-4-4-WXb1DWV5.jpg",Mt="/assets/art-4-5-Dhpo0zm8.png",Dt="/assets/art-4-6-CsrqMbRR.png",Lt="/assets/travel-1-1-BC2r6JJe.jpg",Tt="/assets/travel-1-2-0bcQNBOj.jpg",It="/assets/travel-1-3-CaEblzro.jpg",Ft="/assets/travel-1-4-CjgV64cr.jpg",zt="/assets/travel-1-5-BBkrYBJx.jpg",Rt="/assets/travel-1-6-Btrjxt-7.jpg",Ht="/assets/travel-1-7-CcGcCchO.jpg",Ot="/assets/travel-2-1-Cvyw5NT0.jpg",Gt="/assets/travel-2-2-BNcnQDEj.jpg",Vt="/assets/travel-2-3-WzBGxscM.jpg",Wt="/assets/travel-2-4-BNGpoYFW.jpg",Yt="/assets/travel-2-5-OgL_v9b-.jpg",Ut="/assets/travel-2-6-DHUouH25.jpg",Nt="/assets/travel-3-1-B1ObDYTL.jpg",Qt="/assets/travel-3-2-CFQjF8or.jpg",Kt="/assets/travel-3-3-BhJEhp7n.jpg",Xt="/assets/travel-3-4-DC84oD5H.jpg",Zt="/assets/travel-3-5-jUDSYEr3.jpg",Jt="/assets/travel-3-6-io8-EuQc.jpg",es="/assets/travel-3-7-DcMOd4hH.jpg",ts="/assets/travel-3-8-BeTZMtcd.jpg",ss="/assets/travel-4-1-BBw9wvll.jpg",as="/assets/travel-4-2-CkcZ8XyC.jpg",is="/assets/travel-4-3-C7HTVnL2.jpg",os="/assets/travel-4-4-za4Pukga.jpg",ns="/assets/travel-4-5-Ca6bnA8j.jpg",rs="/assets/travel-4-6-Dyogk_8_.jpg",ls="/assets/video-instagram-flow-jRPnoT9H.jpg",cs="/assets/video-youtube-talibeng-DEGOVkAa.jpg",ps=(e,a,t,i)=>i.flatMap((o,c)=>o.map((d,h)=>({id:d.replace(/\.\w+$/,""),title:"",category:a,image:`quests/${d}`,alt:t,column:c,row:h}))),ne=(e,a,t,i=()=>"jpg")=>Array.from({length:t},(o,c)=>`${e}-${a}-${c+1}.${i(c+1)}`),ho=ps("travel","Photography","Travel photograph",[ne("travel",1,7),ne("travel",2,6),ne("travel",3,8),ne("travel",4,6)]),go=ps("art","Art","Artwork",[ne("art",1,5,e=>e>=3?"png":"jpg"),ne("art",2,5,e=>e>=3?"png":"jpg"),ne("art",3,5,e=>e===1||e>=4?"png":"jpg"),ne("art",4,6,e=>e>=5?"png":"jpg")]),uo=[{id:"video-talibeng",title:"Freelance video editing",category:"Video",image:"quests/video-youtube-talibeng.jpg",alt:"Video: Desa Talibeng, Karangasem, Bali",embed:"https://www.youtube-nocookie.com/embed/EkzWPXWKzB4?autoplay=1&rel=0",embedRatio:"16 / 9"},{id:"video-flow",title:"Personal project",category:"Video",image:"quests/video-instagram-flow.jpg",alt:"Video: Went with the flow and it paid off",embed:"https://www.instagram.com/reel/Dbk229Zxt-s/embed/",embedRatio:"9 / 17"}],Ge=e=>[...e].sort((a,t)=>a.row-t.row||a.column-t.column),$e=[...Ge(ho),...Ge(go),...uo],mo=["Photography","Art","Video"],bo=Object.assign({"../assets/quests/art-1-1.jpg":ut,"../assets/quests/art-1-2.jpg":mt,"../assets/quests/art-1-3.png":bt,"../assets/quests/art-1-4.png":vt,"../assets/quests/art-1-5.png":yt,"../assets/quests/art-2-1.jpg":ft,"../assets/quests/art-2-2.jpg":_t,"../assets/quests/art-2-3.png":wt,"../assets/quests/art-2-4.png":kt,"../assets/quests/art-2-5.png":xt,"../assets/quests/art-3-1.png":jt,"../assets/quests/art-3-2.jpg":$t,"../assets/quests/art-3-3.jpg":qt,"../assets/quests/art-3-4.png":Ct,"../assets/quests/art-3-5.png":St,"../assets/quests/art-4-1.jpg":Bt,"../assets/quests/art-4-2.jpg":At,"../assets/quests/art-4-3.jpg":Pt,"../assets/quests/art-4-4.jpg":Et,"../assets/quests/art-4-5.png":Mt,"../assets/quests/art-4-6.png":Dt,"../assets/quests/travel-1-1.jpg":Lt,"../assets/quests/travel-1-2.jpg":Tt,"../assets/quests/travel-1-3.jpg":It,"../assets/quests/travel-1-4.jpg":Ft,"../assets/quests/travel-1-5.jpg":zt,"../assets/quests/travel-1-6.jpg":Rt,"../assets/quests/travel-1-7.jpg":Ht,"../assets/quests/travel-2-1.jpg":Ot,"../assets/quests/travel-2-2.jpg":Gt,"../assets/quests/travel-2-3.jpg":Vt,"../assets/quests/travel-2-4.jpg":Wt,"../assets/quests/travel-2-5.jpg":Yt,"../assets/quests/travel-2-6.jpg":Ut,"../assets/quests/travel-3-1.jpg":Nt,"../assets/quests/travel-3-2.jpg":Qt,"../assets/quests/travel-3-3.jpg":Kt,"../assets/quests/travel-3-4.jpg":Xt,"../assets/quests/travel-3-5.jpg":Zt,"../assets/quests/travel-3-6.jpg":Jt,"../assets/quests/travel-3-7.jpg":es,"../assets/quests/travel-3-8.jpg":ts,"../assets/quests/travel-4-1.jpg":ss,"../assets/quests/travel-4-2.jpg":as,"../assets/quests/travel-4-3.jpg":is,"../assets/quests/travel-4-4.jpg":os,"../assets/quests/travel-4-5.jpg":ns,"../assets/quests/travel-4-6.jpg":rs,"../assets/quests/video-instagram-flow.jpg":ls,"../assets/quests/video-youtube-talibeng.jpg":cs}),Ve=e=>bo[`../assets/${e}`];function We(e,a,t,i){return`<button type="button" class="quest-filter${i?" is-active":""}" data-quest-filter="${a}">${e} <span class="quest-filter-count">${t}</span></button>`}const Se={all:"I've always enjoyed learning new things and seeing where they take me. Outside of work, that curiosity has led me to pick up new hobbies, explore different creative outlets, and try things I probably wouldn't have otherwise. Some turn into long-term interests, while others are simply fun things to experiment with along the way. Here are a few of my favorite side quests.",Photography:"I've always enjoyed capturing little moments, places, and things that catch my eye. Whether it's through my phone or camera, photography gives me a reason to embrace what's right in front of me, pay closer attention to my surroundings, and appreciate everyday things from a different perspective.",Art:"Drawing has always been one of my favorite ways to let my imagination wander. I mostly work in Procreate, experimenting with different styles, colors, and ideas while exploring what I'm capable of creating. Along the way, illustration has helped me develop a stronger visual sense and bring more personality and attention to detail into my product design work.",Video:"From freelance gigs to personal projects, I've always enjoyed putting different pieces together to tell a story. I use DaVinci Resolve for editing and color grading, experimenting with pacing, tones, and visuals to create the right atmosphere. Every project gives me a chance to try something new and see how far I can take an idea."};function vo(e,a){if(e.image){const{width:t,height:i}=Be[e.image],o=e.embed?` data-embed="${e.embed}" data-embed-ratio="${e.embedRatio}"`:"",c=e.column!==void 0?` data-column="${e.column}"`:"",d=e.embed?'<span class="quest-card-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg></span>':"";return`
    <article class="quest-card quest-card--photo${e.embed?" quest-card--video":""}" data-quest-card role="button" tabindex="0" data-category="${e.category}" data-title="${e.title}" data-image="${Ve(e.image)}" data-ratio="${t} / ${i}" data-alt="${e.alt}"${c}${o} style="--delay:${Math.min(a,12)*40}ms; aspect-ratio: ${t} / ${i}" aria-label="${e.embed?"Play":"View"} ${e.alt.toLowerCase()}">
      <img src="${Ve(e.image)}" alt="${e.alt}" />${d}
    </article>`}return`
    <article class="quest-card quest-card--${e.size}" data-quest-card role="button" tabindex="0" data-category="${e.category}" data-title="${e.title}"${e.description?` data-description="${e.description}"`:""} style="--delay:${a*60}ms" aria-label="View ${e.title}">
      <div class="quest-card-info">
        <span class="quest-card-title">${e.title}</span>
        <span class="quest-card-tag">${e.category}</span>
      </div>
    </article>`}function yo(){return`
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
    </dialog>`}function fo(){return`
    <section class="playground shell" id="playground" aria-labelledby="playground-title">
      <div class="work-intro reveal">
        <h1 id="playground-title">Playground</h1>
        <p class="work-lead" data-quest-lead>${Se.all}</p>
      </div>
      <div class="quest-filters" role="tablist" aria-label="Filter side quests by category" data-quest-filters>
        ${We("All","all",$e.length,!0)}
        ${mo.map(e=>We(e,e,$e.filter(a=>a.category===e).length,!1)).join("")}
      </div>
      <div class="quest-grid" data-quest-grid data-active-filter="all">
        ${$e.map(vo).join("")}
      </div>
      ${yo()}
    </section>
    ${te()}`}const _o="/assets/about-gabriella-DPTDeAYo.jpeg";function wo(){return`
    <article class="about-page" id="about" aria-labelledby="about-title">
      <section class="about-introduction about-shell">
        <div class="about-intro-grid reveal">
          <div class="about-portrait"><img src="${_o}" alt="Gabriella outdoors in Bali" width="1078" height="1438" fetchpriority="high" /></div>
          <div class="about-intro-copy">
            <h1 id="about-title">Hi there!<br /><span class="about-name-line">I’m <span class="about-name" tabindex="0" aria-label="Gabriella, or Gabby">Gabriella</span><span class="about-nickname" aria-hidden="true">or Gabby</span></span></h1>
            <p>I’m a multidisciplinary designer focused on digital products and how people experience them. I enjoy breaking down problems, shaping flows, and fine-tuning interactions to feel intuitive. Visual exploration is part of that process, bringing function and personality together in the things I make.</p>
          </div>
        </div>
        <div class="about-interests-grid reveal">
          <div>
            <h2>What I’m up to</h2>
            <p>Currently building and exploring design and code at the <strong>Apple Developer Academy</strong> in Bali. Previously, I supported merchant onboarding and designed communication materials at Grab Indonesia. My journey began in architecture at Universitas Indonesia, where I learned to consider how people experience the things we design.</p>
          </div>
          <div>
            <h2>Away from the screen</h2>
            <p>You’ll usually find me drawing, painting, running, surfing, or trying any sport that keeps me moving. I also love travelling, photography, café hopping, and spending the occasional evening lost in a game.</p>
          </div>
        </div>
      </section>

      <section class="about-segment" aria-labelledby="about-work-title">
        <div class="about-shell">
          <h2 class="about-section-title reveal" id="about-work-title">Work<br /><span>Experiences</span></h2>
          <div class="about-timeline">
            <div class="about-entry reveal">
              <p class="about-date">2026 - Now</p>
              <div><h3>Apple Developer Academy Bali</h3><p class="about-role">Product Designer</p><p>Designed and developed apps through hands-on projects, collaborating across research, UI/UX design, and coding to address real-world problems.</p></div>
            </div>
            <div class="about-entry reveal">
              <p class="about-date">2024 - 2026</p>
              <div><h3>Grab Indonesia</h3><p class="about-role">Onboarding Excellence Coordinator</p><p>Managed merchant onboarding and growth initiatives through data verification and performance analysis, while designing communication materials for merchant campaigns.</p></div>
            </div>
            <div class="about-entry reveal">
              <p class="about-date">2024</p>
              <div><h3>PT Adhi Persada Gedung</h3><p class="about-role">Quantity Surveyor Intern</p><p>Assisted with quantity calculations and cost estimation for construction work.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section class="about-segment" aria-labelledby="about-achievements-title">
        <div class="about-shell">
          <h2 class="about-section-title reveal" id="about-achievements-title">Achievements</h2>
          <div class="about-timeline">
            <div class="about-entry reveal">
              <p class="about-date">2023</p>
              <div><h3>1st Winner of Hijau Jakartaku Student Design Competition: Urban Eco Park</h3><p>Designed an urban eco park that brings sustainability into public space.</p></div>
            </div>
            <div class="about-entry reveal">
              <p class="about-date">2022</p>
              <div><h3>Top 10 Screen 6.0 Architecture Sketch Competition: Heritage</h3><p>Explored architectural heritage through hand-drawn sketches.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section class="about-segment about-education" aria-labelledby="about-education-title">
        <div class="about-shell">
          <h2 class="about-section-title reveal" id="about-education-title">Education</h2>
          <div class="about-timeline">
            <div class="about-entry reveal">
              <p class="about-date">2020–2024</p>
              <div><h3>Universitas Indonesia</h3><p class="about-role">Bachelor of Architecture</p></div>
            </div>
          </div>
        </div>
      </section>
    </article>
    ${te()}`}const ge=[[0,1,0,0],[.35,1,0,0],[1.05,1.7,-.55,.36],[4.35,1.7,-.55,.36],[5.2,1.7,.22,.36],[7.05,1.7,.22,.36],[8.15,1,0,0],[8.67,1,0,0]];function ko(e){const a=ge.findIndex(d=>d[0]>e);if(a===0||a===-1)return ge[a===0?0:ge.length-1].slice(1);const t=ge[a-1],i=ge[a],o=(e-t[0])/(i[0]-t[0]),c=o*o*(3-2*o);return t.slice(1).map((d,h)=>d+(i[h+1]-d)*c)}function xo(e){const a=document.querySelector("[data-bocil-preview-motion]"),t=a?.querySelector("video");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=a.closest(".project-visual"),o=i.querySelector(".bocil-motion-frame"),c=o?.getContext("2d");let d,h;const x=S=>{const[j,T,W]=ko(S);a.style.setProperty("--bocil-camera-zoom",j.toFixed(5)),a.style.setProperty("--bocil-camera-x",`${(T*100).toFixed(4)}%`),a.style.setProperty("--bocil-camera-y",`${(W*100).toFixed(4)}%`);const L=i.clientWidth,P=i.clientHeight,I=window.devicePixelRatio||1,R=`${S}:${L}:${P}:${I}`;if(c&&L&&P&&t.readyState>=2&&t.videoWidth&&h!==R){const H=Math.ceil(L*I),Q=Math.ceil(P*I);(o.width!==H||o.height!==Q)&&(o.width=H,o.height=Q);const Z=L*.8,oe=Z*t.videoHeight/t.videoWidth,s=Z*j,l=oe*j,g=L/2+T*Z-s/2,f=P/2+W*oe-l/2,_=10*j;try{c.setTransform(H/L,0,0,Q/P,0,0),c.clearRect(0,0,L,P),c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.save(),c.beginPath(),c.moveTo(g+_,f),c.arcTo(g+s,f,g+s,f+l,_),c.arcTo(g+s,f+l,g,f+l,_),c.arcTo(g,f+l,g,f,_),c.arcTo(g,f,g+s,f,_),c.closePath(),c.clip(),c.drawImage(t,g,f,s,l),c.restore(),i.classList.add("has-motion-frame"),h=R}catch{c.restore(),i.classList.remove("has-motion-frame")}}},A=()=>{d=void 0,!e.aborted&&(x(t.currentTime),!t.paused&&!t.ended&&(d=requestAnimationFrame(A)))},q=()=>x(t.currentTime),C=()=>{!d&&!e.aborted&&(d=requestAnimationFrame(A))};t.addEventListener("seeked",q,{signal:e}),t.addEventListener("loadeddata",q,{signal:e}),t.addEventListener("playing",C,{signal:e}),window.addEventListener("resize",q,{passive:!0,signal:e}),C(),e.addEventListener("abort",()=>{cancelAnimationFrame(d)},{once:!0}),q()}const ye=e=>e*e*(3-2*e);function jo(e,a){const t=e.findIndex(d=>d[0]>a);if(t===0)return e[0].slice(1);if(t===-1)return e[e.length-1].slice(1);const i=e[t-1],o=e[t],c=ye((a-i[0])/(o[0]-i[0]));return i.slice(1).map((d,h)=>d+(o[h+1]-d)*c)}function $o([e,a,t],i){if(i<e||i>t)return null;if(i<a){const c=i-e,d=Math.min(1,c/.2),h=1+.14*Math.sin(Math.PI*Math.min(1,c/(a-e)));return{scale:(.6+.4*ye(d))*h,opacity:d,ripple:0,rippleOpacity:0}}const o=Math.min(1,(i-a)/(t-a));return{scale:1-.22*Math.sin(Math.PI*Math.min(1,o*2)),opacity:1-ye(o),ripple:1+1.1*ye(o),rippleOpacity:.9*(1-o)}}function qo(e){const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.querySelectorAll("[data-camera-keys]").forEach(t=>{const i=t.querySelector("video");if(!i)return;let o;try{o=JSON.parse(t.dataset.cameraKeys)}catch(q){console.warn("Invalid data-camera-keys",q);return}const c=[...t.querySelectorAll("[data-tap]")].map(q=>({el:q,times:q.dataset.tap.split(",").map(Number)}));let d;const h=()=>{const q=i.currentTime;if(!a){const[C,S]=jo(o,q),j=Math.min(1,Math.max(0,C-1)/.5),T=-(S-.5)*t.offsetHeight*C*j;t.style.transform=`translateY(${T.toFixed(2)}px) scale(${C.toFixed(4)})`}c.forEach(({el:C,times:S})=>{const j=$o(S,q);C.style.opacity=j?j.opacity.toFixed(3):"0",j&&(C.style.setProperty("--tap-scale",j.scale.toFixed(4)),C.style.setProperty("--ripple-scale",j.ripple.toFixed(4)),C.style.setProperty("--ripple-opacity",j.rippleOpacity.toFixed(3)))})},x=()=>{d=void 0,!e.aborted&&(h(),!i.paused&&!i.ended&&(d=requestAnimationFrame(x)))},A=()=>{!d&&!e.aborted&&(d=requestAnimationFrame(x))};i.addEventListener("playing",A,{signal:e}),i.addEventListener("seeked",h,{signal:e}),window.addEventListener("resize",h,{passive:!0,signal:e}),e.addEventListener("abort",()=>cancelAnimationFrame(d),{once:!0}),h(),A()})}function Co(e){document.querySelectorAll("[data-video-switch]").forEach(a=>{const t=[...a.querySelectorAll("[data-video-target]")],i=[...a.querySelectorAll("video[data-video-key]")],o=[...a.querySelectorAll("[data-video-copy]")];t.forEach(c=>c.addEventListener("click",()=>{const d=c.dataset.videoTarget;t.forEach(h=>h.setAttribute("aria-selected",String(h===c))),o.forEach(h=>{h.hidden=h.dataset.videoCopy!==d}),i.forEach(h=>{const x=h.dataset.videoKey===d;x!==!h.hidden&&(h.hidden=!x,x?(h.currentTime=0,h.readyState>=2&&h.play().catch(()=>{})):h.pause())})},{signal:e}))})}let N;function So(e="home"){N?.abort(),N=new AbortController,xo(N.signal),qo(N.signal),Co(N.signal),document.querySelectorAll("video[data-playback-rate]").forEach(n=>{const r=Number(n.dataset.playbackRate);Number.isFinite(r)&&r>0&&(n.defaultPlaybackRate=r,n.playbackRate=r)}),document.querySelectorAll("[data-header-head-cycle]").forEach(n=>{const r=N.signal,y={left:n.dataset.headRight,middle:n.dataset.headMiddle,right:n.dataset.headLeft};let m="middle";const w=v=>{m===v&&n.getAttribute("src")===y[v]||(m=v,n.src=y[v])};w("middle"),Object.values(y).forEach(v=>{const u=new Image;u.src=v,u.decode().catch(()=>{})}),window.addEventListener("pointermove",v=>{if(v.pointerType==="touch")return;const u=n.getBoundingClientRect();if(u.bottom<0||u.top>window.innerHeight)return;const p=u.left+u.width*.433,b=u.width*.055;w(v.clientX<p-b?"left":v.clientX>p+b?"right":"middle")},{passive:!0,signal:r}),document.documentElement.addEventListener("pointerleave",()=>w("middle"),{signal:r}),window.addEventListener("blur",()=>w("middle"),{signal:r})});const a=document.querySelector("[data-header]");Bo(N.signal);const t=document.querySelector(".menu-button"),i=document.querySelector(".main-nav");t?.addEventListener("click",()=>{const n=a.classList.toggle("menu-open");t.setAttribute("aria-expanded",String(n)),t.querySelector(".menu-glyph").textContent=n?"−":"+"});const o=[...i?.querySelectorAll("a")??[]],c=n=>{o.forEach(r=>{const y=r===n;r.classList.toggle("is-active",y),y?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})},d=["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(e)?"work":e;c(o.find(n=>n.dataset.route===d)),o.forEach(n=>n.addEventListener("click",()=>{c(n),a.classList.remove("menu-open"),t.setAttribute("aria-expanded","false"),t.querySelector(".menu-glyph").textContent="+"}));const h=document.querySelector("[data-quest-grid]"),x=[...document.querySelectorAll("[data-quest-filter]")];if(h&&x.length){const n=[...h.querySelectorAll("[data-quest-card]")],r=[...n];for(let p=r.length-1;p>0;p-=1){const b=Math.floor(Math.random()*(p+1));[r[p],r[b]]=[r[b],r[p]]}const y=()=>h.dataset.activeFilter==="all"?r:n,m=()=>{const b=window.innerWidth<=680?1:window.innerWidth<=1050?2:4,k=(h.clientWidth-16*(b-1))/b,E=new Array(b).fill(0),B=y().filter($=>!$.hidden),D=b===4&&h.dataset.activeFilter!=="all"?B.filter($=>$.dataset.column!==void 0):[],G=D.length?[...D,...B.filter($=>!D.includes($))]:B,X=new Array(b).fill(null);if(G.forEach($=>{$.style.removeProperty("height"),$.style.setProperty("--quest-w",`${k}px`);const J=D.includes($)?Number($.dataset.column):-1,z=J>=0?J:E.indexOf(Math.min(...E)),ce=E[z];$.style.setProperty("--quest-x",`${z*(k+16)}px`),$.style.setProperty("--quest-y",`${ce}px`),E[z]=ce+$.getBoundingClientRect().height+16,X[z]=$}),h.dataset.activeFilter==="Photography"&&D.length&&D.length===G.length){const $=Math.min(...E.filter((J,z)=>X[z]));X.forEach((J,z)=>{if(!J)return;const ce=E[z]-$;ce>.5&&(J.style.height=`${J.getBoundingClientRect().height-ce}px`,E[z]=$)})}h.style.height=`${Math.max(0,...E)-16}px`,h.classList.add("is-laid-out")},w=p=>{h.dataset.activeFilter=p;const b=document.querySelector("[data-quest-lead]");b&&(b.textContent=Se[p]??Se.all),n.forEach(k=>{k.hidden=p!=="all"&&k.dataset.category!==p}),x.forEach(k=>k.classList.toggle("is-active",k.dataset.questFilter===p)),m()};x.forEach(p=>p.addEventListener("click",()=>w(p.dataset.questFilter))),m();let v;if(window.addEventListener("resize",()=>{cancelAnimationFrame(v),v=requestAnimationFrame(m)},{passive:!0,signal:N.signal}),"ResizeObserver"in window){let p=h.clientWidth;const b=new ResizeObserver(()=>{h.clientWidth!==p&&(p=h.clientWidth,cancelAnimationFrame(v),v=requestAnimationFrame(m))});b.observe(h),N.signal.addEventListener("abort",()=>b.disconnect())}const u=document.querySelector(".quest-lightbox");if(u){const p={tall:"3 / 4",medium:"1 / 1",short:"4 / 3"},b=u.querySelector("[data-quest-lightbox-media]"),k=u.querySelector("[data-quest-lightbox-tag]"),E=u.querySelector("[data-quest-lightbox-count]"),B=u.querySelector("[data-quest-lightbox-title]"),D=u.querySelector("[data-quest-lightbox-desc]"),G=u.querySelector(".quest-lightbox-prev"),X=u.querySelector(".quest-lightbox-next");let $=0;const J=()=>y().filter(Y=>!Y.hidden),z=Y=>{const ae=J();if(!ae.length)return;$=(Y+ae.length)%ae.length;const M=ae[$],bs=[...M.classList].find(U=>U.startsWith("quest-card--"))?.replace("quest-card--","");if(b.style.setProperty("--lightbox-ar",M.dataset.ratio??p[bs]??"1 / 1"),b.classList.toggle("has-image",!!M.dataset.image),b.replaceChildren(),M.dataset.embed){b.style.setProperty("--lightbox-ar",M.dataset.embedRatio);const U=document.createElement("iframe");U.src=M.dataset.embed,U.title=M.dataset.title||M.dataset.alt||"Video",U.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",U.allowFullscreen=!0,U.referrerPolicy="strict-origin-when-cross-origin",b.append(U)}else if(M.dataset.image){const U=document.createElement("img");U.src=M.dataset.image,U.alt=M.dataset.alt??"",b.append(U)}k.textContent=M.dataset.category,B.textContent=M.dataset.title,B.hidden=!M.dataset.title,D.hidden=!M.dataset.description,D.textContent=M.dataset.description??"",E.textContent=`${$+1} / ${ae.length}`;const Ee=ae.length>1;G.hidden=!Ee,X.hidden=!Ee};n.forEach(Y=>{const ae=()=>{z(J().indexOf(Y)),u.showModal()};Y.addEventListener("click",ae),Y.addEventListener("keydown",M=>{(M.key==="Enter"||M.key===" ")&&(M.preventDefault(),ae())})}),u.querySelector(".quest-lightbox-close").addEventListener("click",()=>u.close()),G.addEventListener("click",()=>z($-1)),X.addEventListener("click",()=>z($+1)),u.addEventListener("click",Y=>{Y.target===u&&u.close()}),u.addEventListener("keydown",Y=>{Y.key==="ArrowRight"&&z($+1),Y.key==="ArrowLeft"&&z($-1)}),u.addEventListener("close",()=>{document.body.classList.remove("quest-lightbox-open"),b.replaceChildren()});const ce=u.showModal.bind(u);u.showModal=()=>{document.body.classList.add("quest-lightbox-open"),ce(),u.focus()}}}const A=new IntersectionObserver(n=>{n.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-visible"),A.unobserve(r.target))})},{threshold:.12});document.querySelectorAll(".reveal").forEach(n=>A.observe(n));const q=document.querySelector("[data-year]");q&&(q.textContent=new Date().getFullYear());const C=document.querySelector("[data-loop-gallery]"),S=[...document.querySelectorAll("[data-loop-panel]")];let j=0,T=0,W;const L=()=>{j+=(T-j)*.12,S.forEach((n,r)=>{const y=((r-j)%S.length+S.length)%S.length;n.style.setProperty("--slot",y.toFixed(3)),n.style.zIndex=String(Math.round((S.length-y)*10))}),Math.abs(T-j)>.001&&(W=requestAnimationFrame(L))},P=n=>{T+=n,cancelAnimationFrame(W),W=requestAnimationFrame(L)};if(C){const n=C.querySelector("[data-gallery-title]"),r=C.querySelector("[data-gallery-chips]"),y=p=>{n&&(n.textContent=p.dataset.projectTitle),r&&(r.innerHTML=p.dataset.projectTags.split("|").map(b=>`<span>${b}</span>`).join(""),r.classList.add("is-visible"))},m=()=>{n&&(n.textContent=n.dataset.defaultTitle),r&&(r.classList.remove("is-visible"),r.innerHTML="")};let w=null;const v=p=>{w!==p&&(w?.classList.remove("is-hovered"),w=p,w?.classList.add("is-hovered"),w?y(w):m())};C.addEventListener("pointermove",p=>{const b=S.map(k=>({panel:k,rect:k.getBoundingClientRect()})).filter(({rect:k})=>p.clientX>=k.left&&p.clientX<=k.right&&p.clientY>=k.top&&p.clientY<=k.bottom).sort((k,E)=>p.clientY-k.rect.top-(p.clientY-E.rect.top));v(b[0]?.panel??null)}),C.addEventListener("pointerleave",()=>v(null)),S.forEach(p=>{p.addEventListener("focus",()=>v(p)),p.addEventListener("blur",()=>v(null))}),C.addEventListener("wheel",p=>{p.preventDefault(),v(null),P(p.deltaY*.0032)},{passive:!1});let u=0;C.addEventListener("touchstart",p=>{v(null),u=p.touches[0].clientY},{passive:!0}),C.addEventListener("touchmove",p=>{const b=p.touches[0].clientY;P((u-b)*.012),u=b},{passive:!0}),C.addEventListener("keydown",p=>{["ArrowDown","ArrowRight"].includes(p.key)&&P(.8),["ArrowUp","ArrowLeft"].includes(p.key)&&P(-.8)}),L()}const I=document.querySelector("[data-keychain-scene]"),R=document.querySelector("[data-keychain-object]");if(I&&R){const n=[...R.querySelectorAll("[data-keychain-card]")];let r=null;const y=m=>{if(r===m)return;r=m;const w=m?Number(m.dataset.cardIndex):null;n.forEach((v,u)=>{if(v.classList.toggle("is-active",v===m),!m){["--live-angle","--live-shift","--live-y","--live-z"].forEach(b=>v.style.removeProperty(b)),v.style.zIndex="";return}const p=u-w;v.style.setProperty("--live-angle",`${p*11}deg`),v.style.setProperty("--live-shift",`${p*9}px`),v.style.setProperty("--live-y",v===m?"-10px":`${Math.abs(p)*3}px`),v.style.setProperty("--live-z",v===m?"85px":`${-Math.abs(p)*12}px`),v.style.zIndex=v===m?"45":String(20-Math.abs(p))})};I.addEventListener("pointermove",m=>{const w=I.getBoundingClientRect(),v=(m.clientX-w.left)/w.width-.5,u=(m.clientY-w.top)/w.height-.5;R.style.setProperty("--key-rx",`${u*-7}deg`),R.style.setProperty("--key-ry",`${v*9}deg`);const p=document.elementFromPoint(m.clientX,m.clientY)?.closest("[data-keychain-card]");p&&R.contains(p)&&y(p)}),I.addEventListener("pointerleave",()=>{R.style.setProperty("--key-rx","0deg"),R.style.setProperty("--key-ry","0deg"),y(null)}),n.forEach(m=>{m.addEventListener("focus",()=>y(m)),m.addEventListener("blur",()=>y(null))})}const H=document.querySelector("[data-paper-deck]"),Q=[...document.querySelectorAll("[data-paper-sheet]")];let Z;const oe=()=>{const n=window.innerHeight,r=H?.getBoundingClientRect(),y=Math.max(1,(H?.offsetHeight??n)-n),m=Math.max(0,Math.min(1,-(r?.top??0)/y)),w=Math.max(n*.95,760);Q.forEach((v,u)=>{const p=u===0?1:Math.max(0,Math.min(1,m*(Q.length-1)-(u-1))),b=1-Math.pow(1-p,3),k=u%2?1:-1;v.style.setProperty("--paper-y",`${(1-b)*w}px`),v.style.setProperty("--paper-turn",`${(1-b)*k*1.1}deg`),v.style.zIndex=String(u+2)}),Z=void 0},s=()=>{Z||(Z=requestAnimationFrame(oe))};H&&Q.length&&(oe(),window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s,{passive:!0})),window.__pencilTrailAbort?.abort();const l=document.querySelector("[data-pencil-trail]"),g=window.matchMedia("(hover: hover) and (pointer: fine)").matches,f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(l&&g&&!f){const n=l.getContext("2d"),r=[],y=new AbortController;window.__pencilTrailAbort=y;let m;const w=()=>{const b=Math.min(window.devicePixelRatio||1,2);l.width=Math.round(window.innerWidth*b),l.height=Math.round(window.innerHeight*b),n.setTransform(b,0,0,b,0,0)},v=480,u=b=>{for(n.clearRect(0,0,window.innerWidth,window.innerHeight),n.lineCap="round",n.lineJoin="round";r.length&&b-r[0].born>=v;)r.shift();for(let k=1;k<r.length;k+=1){const E=r[k-1],B=r[k],D=r[k+1],G=k===1?E:{x:(E.x+B.x)/2,y:(E.y+B.y)/2},X=D?{x:(B.x+D.x)/2,y:(B.y+D.y)/2}:B,$=Math.max(0,1-(b-E.born)/v);n.strokeStyle=`rgba(255,255,255,${$*.7})`,n.lineWidth=.72+$*.38,n.beginPath(),n.moveTo(G.x,G.y),n.quadraticCurveTo(B.x,B.y,X.x,X.y),n.stroke(),n.strokeStyle=`rgba(255,255,255,${$*.22})`,n.lineWidth=.45,n.beginPath(),n.moveTo(G.x+.5,G.y-.5),n.quadraticCurveTo(B.x+.5,B.y-.5,X.x+.5,X.y-.5),n.stroke()}r.length?m=requestAnimationFrame(u):m=void 0};document.addEventListener("pointermove",b=>{if(b.pointerType==="touch")return;const k=b.getCoalescedEvents?.(),E=performance.now();for(const B of k?.length?k:[b]){const D=r.at(-1);D&&Math.hypot(B.clientX-D.x,B.clientY-D.y)<.5||r.push({x:B.clientX,y:B.clientY,born:E})}r.length>512&&r.splice(0,r.length-512),r.length&&!m&&(m=requestAnimationFrame(u))},{passive:!0,signal:y.signal});const p=()=>{cancelAnimationFrame(m),m=void 0,r.length=0,n.clearRect(0,0,window.innerWidth,window.innerHeight)};y.signal.addEventListener("abort",p,{once:!0}),document.documentElement.addEventListener("pointerleave",p,{signal:y.signal}),window.addEventListener("blur",p,{signal:y.signal}),window.addEventListener("resize",w,{passive:!0,signal:y.signal}),w()}const _=a.querySelector(".brand"),O=document.querySelector(".bocil-case .bocil-hero"),K=document.querySelector(".typelab-compose-media"),se=document.querySelector(".texture"),pe=a.querySelector(".main-nav"),re=(n,r)=>{for(const y of document.elementsFromPoint(n,r))if(!(y.closest(".site-header")||y.matches(".texture, .nav-grain, .ios-top-tint"))){for(let m=y;m&&m!==document.documentElement;m=m.parentElement){const w=getComputedStyle(m).backgroundColor.match(/rgba?\(([^)]+)\)/);if(!w)continue;const[v,u,p,b=1]=w[1].split(",").map(Number);if(b>.5)return[v,u,p]}return null}return null},hs=(n,r)=>{const y=re(n,r);return!!y&&(.2126*y[0]+.7152*y[1]+.0722*y[2])/255<.45},me=document.querySelector(".ios-top-tint"),gs=getComputedStyle(document.body).backgroundColor,us=()=>{if(me&&getComputedStyle(me).display!=="none"){const y=re(window.innerWidth/2,me.offsetHeight+2);me.style.setProperty("--top-strip",y?`rgb(${y.join(",")})`:gs)}const n=pe?.offsetParent?pe:t;if(!n)return;const r=n.getBoundingClientRect();a.classList.toggle("is-on-dark",hs(r.left+r.width/2,r.top+r.height/2))},be=document.querySelector(".nav-grain"),Ae=a.querySelector(".brand-mark"),Pe=()=>{if(!be||!Ae)return;const n=Ae.getBoundingClientRect();be.style.setProperty("--brand-x",`${n.left+n.width/2}px`),be.style.setProperty("--brand-y",`${n.top+n.height/2}px`),be.style.setProperty("--brand-r",`${n.width/2+1}px`)},_e=()=>{a.classList.toggle("is-scrolled",window.scrollY>30),requestAnimationFrame(Pe),setTimeout(Pe,350),us();const n=!!(O&&O.getBoundingClientRect().bottom<=a.getBoundingClientRect().bottom);if(_.classList.toggle("is-project-back",n),_.setAttribute("aria-label",n?"Back to Work":"Go to work"),K&&se){const r=K.getBoundingClientRect(),y=K.querySelector(".typelab-compose-style"),m=Math.min(r.top,y?.getBoundingClientRect().top??r.top),w=v=>Math.max(0,Math.min(window.innerHeight,v));se.style.setProperty("--compose-texture-top",`${w(m)}px`),se.style.setProperty("--compose-texture-bottom",`${w(r.bottom)}px`)}};window.addEventListener("scroll",_e,{passive:!0,signal:N.signal}),window.addEventListener("resize",_e,{passive:!0,signal:N.signal}),_e();const ms=[...document.querySelectorAll(".sustainopia-drawings-track, .sustainopia-render-track")],le=N.signal;ms.forEach(n=>{const r=n.parentElement,y=n.classList.contains("sustainopia-drawings-track")?150:120;let m=0,w,v,u=!1,p=!1;const b=()=>{p||(u=!0)},k=()=>{u=!1,p=!1};r.addEventListener("pointerenter",b,{signal:le}),r.addEventListener("pointerleave",k,{signal:le}),r.addEventListener("pointermove",()=>{p=!1,u=!0},{signal:le}),r.addEventListener("keydown",B=>{B.key==="Tab"&&(u=!0)},{signal:le}),r.addEventListener("focusout",B=>{r.contains(B.relatedTarget)||k()},{signal:le}),r.addEventListener("galleryresume",()=>{u=!1,p=!0,r.scrollLeft=0},{signal:le});const E=B=>{const D=w===void 0?0:Math.min((B-w)/1e3,.05);if(w=B,!u&&!document.body.classList.contains("sustainopia-modal-open")){const G=n.firstElementChild.getBoundingClientRect().width;G>0&&(m=(m+D*y)%G),n.style.setProperty("--gallery-offset",`${-m}px`)}v=requestAnimationFrame(E)};v=requestAnimationFrame(E),le.addEventListener("abort",()=>cancelAnimationFrame(v),{once:!0})});const F=document.querySelector(".sustainopia-lightbox");if(F){let n;document.querySelectorAll(".sustainopia-zoom-trigger").forEach(r=>{r.addEventListener("click",()=>{n=r,F.classList.toggle("is-render",!!r.closest(".sustainopia-render-window"));const y=F.querySelector("img");y.src=r.dataset.zoomSrc,y.alt=r.dataset.zoomLabel,F.querySelector(".sustainopia-lightbox-caption").textContent=r.dataset.zoomLabel,F.querySelector(".sustainopia-lightbox-scroll").scrollTo(0,0),F.classList.remove("is-zoomed"),F.showModal(),document.body.classList.add("sustainopia-modal-open")})}),F.querySelector(".sustainopia-lightbox-close").addEventListener("click",()=>F.close()),F.addEventListener("click",r=>{r.target===F&&F.close()}),F.querySelector("img").addEventListener("click",()=>F.classList.toggle("is-zoomed")),F.addEventListener("close",()=>{document.body.classList.remove("sustainopia-modal-open");const r=n?.closest(".sustainopia-drawings-window, .sustainopia-render-window"),y=()=>{const m=document.activeElement;(r?.contains(m)||m===r)&&m.blur()};y(),requestAnimationFrame(y),r?.dispatchEvent(new Event("galleryresume"))})}}let Ye=!1;function Bo(){if(Ye||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;Ye=!0;const e=()=>document.querySelector("[data-avatar]"),a={x:26,y:16};let t;const i=(d,h)=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>{const x=e(),A=x?.getBoundingClientRect();if(!A?.width)return;const q=x.viewBox.baseVal,C=A.width/q.width;x.querySelectorAll("[data-pupil]").forEach(S=>{const j=A.left+(Number(S.getAttribute("cx"))-q.x)*C,T=A.top+(Number(S.getAttribute("cy"))-q.y)*C,W=d-j,L=h-T,P=Math.hypot(W,L)||1,I=Math.min(1,P/260);S.style.transform=`translate(${W/P*a.x*I}px, ${L/P*a.y*I}px)`})})};window.addEventListener("pointermove",d=>i(d.clientX,d.clientY),{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>e()?.querySelectorAll("[data-pupil]").forEach(d=>{d.style.transform=""}));const o=()=>{const d=e();d&&(d.classList.add("is-blinking"),setTimeout(()=>d.classList.remove("is-blinking"),150))},c=()=>{setTimeout(()=>{o(),Math.random()<.25&&setTimeout(o,300),c()},2500+Math.random()*3500)};c()}const Ao="/assets/about-gabriella-DPTDeAYo.jpeg",Po="/assets/adapenyu-cover-bg-BqZfNiPO.png",Eo="/assets/adapenyu-cover-phone-C2FIoNqB.mp4",Mo="/assets/adapenyu-dashboard-I9Yok-xL.mp4",Do="/assets/adapenyu-detail-CZMN3y4i.png",Lo="/assets/adapenyu-filter-CsUYaqJU.png",To="/assets/adapenyu-hero-map-CUvERsBV.jpg",Io="/assets/adapenyu-icon-BMAWPwZm.png",Fo="/assets/adapenyu-mac-export-7rougEId.png",zo="/assets/adapenyu-mac-list-BmbIFl_8.mp4",Ro="/assets/adapenyu-mac-map-DM14Sn0b.mp4",Ho="/assets/adapenyu-mac-map-DrX6v3aq.png",Oo="/assets/adapenyu-map-CiqGzlQB.png",Go="/assets/adapenyu-match-BfywYgj4.mp4",Vo="/assets/adapenyu-photograph-DnbgUZoS.mp4",Wo="/assets/adapenyu-sighting-CYepLQ2i.mp4",Yo="/assets/avatar-face-C05FP-Dt.png",Uo="/assets/bocil-beach-night-DjQg919q.jpg",No="/assets/bocil-calendar-C1sdgfqM.mp4",Qo="/assets/bocil-focus-blurry-DOryg3wu.png",Ko="/assets/bocil-header-DluoAKXD.png",Xo="/assets/bocil-history-BdtmNIuU.mp4",Zo="/assets/bocil-home-screen-Drny_6mM.mp4",Jo="/assets/bocil-homepage-BpmftuHf.png",en="/assets/bocil-icon-B4C8Xt5s.png",tn="/assets/bocil-notification-D4vzl0MM.png",sn="/assets/bocil-solution-robot-CKRyj0qD.mp4",an="/assets/bocil-timer-D1rEnOip.png",on="/assets/brewtime-cover-phone-mZP_7YQ3.mp4",nn="/assets/brewtime-custom-recipe-kQXP5dBu.mp4",rn="/assets/brewtime-edit-BnEzW-M7.png",ln="/assets/brewtime-final-background-KwLpDzi5.png",cn="/assets/brewtime-final-wallpaper-DS0R5krL.jpg",pn="/assets/brewtime-home-timer-CFYkQiFd.mp4",dn="/assets/brewtime-list-BqYdrzOP.png",hn="/assets/brewtime-prototype-DbxP79uu.png",gn="/assets/brewtime-recipe-bottom-reference-BGoThO9W.png",un="/assets/brewtime-recipe-menu-BDC5Tnzv.png",mn="/assets/brewtime-timer-Bodybwni.mp4",bn="/assets/brewtime-timer-BdLNZY1J.png",vn="/assets/grab-card-1-DZK0YQ_q.png",yn="/assets/grab-card-2-CHE_D2iS.png",fn="/assets/grab-card-3-BfOkbL94.png",_n="/assets/grab-card-4-BH3NsDgJ.png",wn="/assets/grab-card-5-C6ELJf2V.png",kn="/assets/grab-comms-1-DQ2Ak-J4.png",xn="/assets/grab-comms-2-Ci5olkYB.png",jn="/assets/grab-comms-3-JRb2oaFG.png",$n="/assets/grab-comms-4-Ci9lNdHD.png",qn="/assets/grab-poster-1-BJPzq6wr.png",Cn="/assets/grab-poster-2-NfOcc-OH.png",Sn="/assets/grabmerchant-app-icon-jEvE1AIE.png",Bn="/assets/grain-panel-fH4jEz-k.jpg",An="/assets/high-hopes-character-arm-ByqoSsDR.png",Pn="/assets/high-hopes-character-hand-BJVudU66.png",En="/assets/high-hopes-character-handsUp-CTks02de.png",Mn="/assets/high-hopes-character-headLeft-THQ6TuR9.png",Dn="/assets/high-hopes-character-headRight-NKbeTAlz.png",Ln="/assets/high-hopes-character-headStraight-BsDYcu9X.png",Tn="/assets/high-hopes-character-hold-oegoJus5.png",In="/assets/high-hopes-character-jump-CY8A15ZE.png",Fn="/assets/high-hopes-character-right-D4izFGt_.png",zn="/assets/high-hopes-character-sit-C4qUvTsn.png",Rn="/assets/high-hopes-cliff1-Y1TVFThG.png",Hn="/assets/high-hopes-cliff2-DrbCC9wr.png",On="/assets/high-hopes-cliff3-DcT0s5Hu.png",Gn="/assets/high-hopes-control-poster-UdTlb_Lk.png",Vn="/assets/high-hopes-controls-CLn26D1d.mp4",Wn="/assets/high-hopes-cover-hover-DKkNKrxw.png",Yn="/assets/high-hopes-end-story-Bng7T_0N.png",Un="/assets/high-hopes-env-branch1-DxlfxKWM.png",Nn="/assets/high-hopes-env-branch2-BtqraLFS.png",Qn="/assets/high-hopes-env-branch3-CCOzyVuR.png",Kn="/assets/high-hopes-env-crack1-BeYEo9-6.png",Xn="/assets/high-hopes-env-crack2-CkBEhxxL.png",Zn="/assets/high-hopes-env-crack3-VBr3VQFS.png",Jn="/assets/high-hopes-env-leaves1-nWXf9u9s.png",er="/assets/high-hopes-env-leaves2-BWlPZsGm.png",tr="/assets/high-hopes-env-leaves3-CFJYYn_X.png",sr="/assets/high-hopes-env-leaves4-55rQaOjU.png",ar="/assets/high-hopes-env-rope1--3upIkCj.png",ir="/assets/high-hopes-env-rope2-B9AdsMRl.png",or="/assets/high-hopes-env-rope3-BoC2RPRV.png",nr="/assets/high-hopes-env-ropestone-DL5r0c43.png",rr="/assets/high-hopes-env-tree-tS1TJv_2.png",lr="/assets/high-hopes-final-forest-CzHurWv7.png",cr="/assets/high-hopes-fire-background-DKgTnc0q.png",pr="/assets/high-hopes-fire-scene-CAOBBFV2.png",dr="/assets/high-hopes-fire-ClJqeZw_.webp",hr="/assets/high-hopes-grass1-SYiW-Azg.png",gr="/assets/high-hopes-grass2-Bt9k3yjs.png",ur="/assets/high-hopes-grass3-BUP4k9KB.png",mr="/assets/high-hopes-grass4-DF5Keef3.png",br="/assets/high-hopes-grass5-Bo_t8ckK.png",vr="/assets/high-hopes-ground-Csy35h5a.png",yr="/assets/high-hopes-header-left-S0S1xR5d.png",fr="/assets/high-hopes-header-middle-CIynMj9Z.png",_r="/assets/high-hopes-header-right-DpROh7FD.png",wr="/assets/high-hopes-helicopter-sky-Buc93Xtg.png",kr="/assets/high-hopes-helicopter-CNhFGs8a.gif",xr="/assets/high-hopes-home-screen-X5OKEApP.png",jr="/assets/high-hopes-homepage-left-BMaBYnxb.png",$r="/assets/high-hopes-homepage-right-PdWiy8Tq.png",qr="/assets/high-hopes-icon-DtPmB1Ix.png",Cr="/assets/high-hopes-monkey-reference-BQI4xMtd.png",Sr="/assets/high-hopes-moss-bottom-BfzMj-i3.png",Br="/assets/high-hopes-moss-top-D_c17ovh.png",Ar="/assets/high-hopes-moss-NLpuzvkE.png",Pr="/assets/high-hopes-opening-story-CmNuFK_O.png",Er="/assets/high-hopes-scene-1-BdsD9ZWU.png",Mr="/assets/high-hopes-scene-1-DEtzidTy.webp",Dr="/assets/high-hopes-scene-2-B-1PBxh5.png",Lr="/assets/high-hopes-scene-2-0mXuk4cg.webp",Tr="/assets/high-hopes-scene-3-DjE2Rro9.png",Ir="/assets/high-hopes-scene-3-CUYCWvWQ.webp",Fr="/assets/high-hopes-sky1-Cvq9Gmko.png",zr="/assets/high-hopes-sky2-W0SCk3mY.png",Rr="/assets/high-hopes-stone1-BPYvk5l8.png",Hr="/assets/high-hopes-stone2-yPjt3c05.png",Or="/assets/high-hopes-stone3-ZCSvx2Pj.png",Gr="/assets/high-hopes-tribute-D8a1G7PO.png",Vr="/assets/high-hopes-wood-texture-DxupXKXK.jpg",Wr="/assets/adapenyu-cover-phone-BSganIkk.jpg",Yr="/assets/adapenyu-dashboard-iy938Gdn.jpg",Ur="/assets/adapenyu-mac-list-Cdw7N2IU.jpg",Nr="/assets/adapenyu-mac-map-HhBfOVKB.jpg",Qr="/assets/adapenyu-match-qfijm1w6.jpg",Kr="/assets/adapenyu-photograph-Cj2XQpYw.jpg",Xr="/assets/adapenyu-sighting-Ds5QA74C.jpg",Zr="/assets/bocil-calendar-7Zn9sGDT.jpg",Jr="/assets/bocil-history-C1kwyaDY.jpg",el="/assets/bocil-home-screen-DGEQ0Pqi.jpg",tl="/assets/bocil-solution-robot-Cue7tVoS.jpg",sl="/assets/brewtime-cover-phone-BDZYSTKM.jpg",al="/assets/brewtime-custom-recipe-7cuEkAOw.jpg",il="/assets/brewtime-home-timer-DcwOlNVX.jpg",ol="/assets/brewtime-timer-Ckh-OQko.jpg",nl="/assets/high-hopes-controls-sCrD4RaM.jpg",rl="/assets/typelab-canvas-clean-ClltznX_.jpg",ll="/assets/typelab-system-clean-CjqvAsQw.jpg",cl="/assets/brewtime-final-wallpaper-DxlsjQ-r.webp",pl="/assets/brewtime-recipe-bottom-reference-BXzhpRgG.webp",dl="/assets/grab-card-1-Dvnrhpn0.webp",hl="/assets/grab-card-2-BMw0WNAt.webp",gl="/assets/high-hopes-homepage-left-BNXgPujM.webp",ul="/assets/high-hopes-homepage-right-fcBi0nrE.webp",ml="/assets/sustainopia-cover-BScOqfuZ.webp",bl="/assets/sustainopia-birdeye-U55hHNZT.png",vl="/assets/sustainopia-challenge-1-C2Ya16jg.png",yl="/assets/sustainopia-challenge-2-BqfA-xFQ.png",fl="/assets/sustainopia-challenge-3-CxKvQr-v.png",_l="/assets/sustainopia-challenge-4-TEDcQ9KV.png",wl="/assets/sustainopia-communal-B8VwNRr5.png",kl="/assets/sustainopia-concept-1-D_uDiaHC.png",xl="/assets/sustainopia-concept-2-BzYtPmpp.png",jl="/assets/sustainopia-concept-3-Cp9MD3E_.png",$l="/assets/sustainopia-cover-BNoD2a8C.png",ql="/assets/sustainopia-drawing-1-CNRsQfWQ.png",Cl="/assets/sustainopia-drawing-2-uN5p68iD.png",Sl="/assets/sustainopia-drawing-3-B6hoFR86.png",Bl="/assets/sustainopia-drawing-4-CM7vSdPH.png",Al="/assets/sustainopia-final-site-plan-CKm_sCBG.png",Pl="/assets/sustainopia-header-top-view-BrwGWYkG.png",El="/assets/sustainopia-hero-C8-UpBDy.png",Ml="/assets/sustainopia-pet-qXH5_Nxe.png",Dl="/assets/sustainopia-picnic-Bi48C5Gs.png",Ll="/assets/sustainopia-site-plan-B7mkyY08.png",Tl="/assets/sustainopia-strategy-1-8-h7c8K5.png",Il="/assets/sustainopia-strategy-2-D3lZ0c54.png",Fl="/assets/sustainopia-strategy-3-K24FDVhf.png",zl="/assets/sustainopia-strategy-4-DssrKbwj.png",Rl="/assets/sustainopia-strategy-5-DxwkmFJ4.png",Hl="/assets/sustainopia-strategy-6-BlFbpiGN.png",Ol="/assets/sustainopia-title-BlCZlE2X.png",Gl="/assets/textureee-B0DDRNVG.png",Vl="/assets/torn-paper-BWaTL-dw.png",Wl="/assets/typelab-canvas-clean-CmtsmiEn.mp4",Yl="/assets/typelab-compose-guidelines-jE7D_rcj.png",Ul="/assets/typelab-compose-style-B1TuQ9_k.png",Nl="/assets/typelab-compose-B5ylhK3u.png",Ql="/assets/typelab-final-mockup-composited-DTaKMWwd.png",Kl="/assets/typelab-final-mockup-expanded-Lxcvmurg.png",Xl="/assets/typelab-final-screen-original-DruC6snx.png",Zl="/assets/typelab-prototype-coding-B8oBNLBW.png",Jl="/assets/typelab-system-clean-BgYkVVjA.mp4",ec="/assets/typelab-system-compare-BIkm5fJj.png",tc="/assets/typelab-system-preview-ssFIE1uV.png",sc={"high-hopes-homepage-left.png":"previews/high-hopes-homepage-left.webp","high-hopes-homepage-right.png":"previews/high-hopes-homepage-right.webp","sustainopia-cover.png":"previews/sustainopia-cover.webp","grab-card-1.png":"previews/grab-card-1.webp","grab-card-2.png":"previews/grab-card-2.webp","brewtime-recipe-bottom-reference.png":"previews/brewtime-recipe-bottom-reference.webp","brewtime-final-wallpaper.jpg":"previews/brewtime-final-wallpaper.webp"};function ac(e,a=3,t=1){const i=[];let o=0,c=0;const d=()=>{if(!e.aborted)for(i.sort((h,x)=>x.priority()-h.priority());o<a;){const h=i.findIndex(A=>!A.video||c<t);if(h<0)break;const x=i.splice(h,1)[0];o+=1,x.video&&(c+=1),Promise.resolve().then(()=>e.aborted?void 0:x.run()).catch(()=>{}).finally(()=>{o-=1,x.video&&(c-=1),d()})}};return e.addEventListener("abort",()=>{i.length=0},{once:!0}),(h,{video:x=!1,priority:A=()=>0}={})=>{e.aborted||(i.push({run:h,video:x,priority:A}),d())}}const ic=Object.assign({"../assets/about-gabriella.jpeg":Ao,"../assets/adapenyu-cover-bg.png":Po,"../assets/adapenyu-cover-phone.mp4":Eo,"../assets/adapenyu-dashboard.mp4":Mo,"../assets/adapenyu-detail.png":Do,"../assets/adapenyu-filter.png":Lo,"../assets/adapenyu-hero-map.jpg":To,"../assets/adapenyu-icon.png":Io,"../assets/adapenyu-iter-callout-after.png":Je,"../assets/adapenyu-iter-callout-before.png":et,"../assets/adapenyu-iter-capture-after-1.png":tt,"../assets/adapenyu-iter-capture-after-2.png":st,"../assets/adapenyu-iter-capture-before-1.png":at,"../assets/adapenyu-iter-capture-before-2.png":it,"../assets/adapenyu-iter-condition-after.png":ot,"../assets/adapenyu-iter-condition-before-1.png":nt,"../assets/adapenyu-iter-condition-before-2.png":rt,"../assets/adapenyu-iter-condition-sheet.png":lt,"../assets/adapenyu-iter-map-after.png":ct,"../assets/adapenyu-iter-map-before.png":pt,"../assets/adapenyu-iter-match-after.png":dt,"../assets/adapenyu-iter-match-before.png":ht,"../assets/adapenyu-mac-export.png":Fo,"../assets/adapenyu-mac-list.mp4":zo,"../assets/adapenyu-mac-map.mp4":Ro,"../assets/adapenyu-mac-map.png":Ho,"../assets/adapenyu-map.png":Oo,"../assets/adapenyu-match.mp4":Go,"../assets/adapenyu-photograph.mp4":Vo,"../assets/adapenyu-sighting.mp4":Wo,"../assets/avatar-face.png":Yo,"../assets/bocil-beach-night.jpg":Uo,"../assets/bocil-calendar.mp4":No,"../assets/bocil-focus-blurry.png":Qo,"../assets/bocil-header.png":Ko,"../assets/bocil-history.mp4":Xo,"../assets/bocil-home-screen.mp4":Zo,"../assets/bocil-homepage.png":Jo,"../assets/bocil-icon.png":en,"../assets/bocil-notification.png":tn,"../assets/bocil-solution-robot.mp4":sn,"../assets/bocil-timer.png":an,"../assets/brewtime-cover-phone.mp4":on,"../assets/brewtime-custom-recipe.mp4":nn,"../assets/brewtime-edit.png":rn,"../assets/brewtime-final-background.png":ln,"../assets/brewtime-final-wallpaper.jpg":cn,"../assets/brewtime-home-timer.mp4":pn,"../assets/brewtime-list.png":dn,"../assets/brewtime-prototype.png":hn,"../assets/brewtime-recipe-bottom-reference.png":gn,"../assets/brewtime-recipe-menu.png":un,"../assets/brewtime-timer.mp4":mn,"../assets/brewtime-timer.png":bn,"../assets/grab-card-1.png":vn,"../assets/grab-card-2.png":yn,"../assets/grab-card-3.png":fn,"../assets/grab-card-4.png":_n,"../assets/grab-card-5.png":wn,"../assets/grab-comms-1.png":kn,"../assets/grab-comms-2.png":xn,"../assets/grab-comms-3.png":jn,"../assets/grab-comms-4.png":$n,"../assets/grab-poster-1.png":qn,"../assets/grab-poster-2.png":Cn,"../assets/grabmerchant-app-icon.png":Sn,"../assets/grain-panel.jpg":Bn,"../assets/high-hopes-character-arm.png":An,"../assets/high-hopes-character-hand.png":Pn,"../assets/high-hopes-character-handsUp.png":En,"../assets/high-hopes-character-headLeft.png":Mn,"../assets/high-hopes-character-headRight.png":Dn,"../assets/high-hopes-character-headStraight.png":Ln,"../assets/high-hopes-character-hold.png":Tn,"../assets/high-hopes-character-jump.png":In,"../assets/high-hopes-character-right.png":Fn,"../assets/high-hopes-character-sit.png":zn,"../assets/high-hopes-cliff1.png":Rn,"../assets/high-hopes-cliff2.png":Hn,"../assets/high-hopes-cliff3.png":On,"../assets/high-hopes-control-poster.png":Gn,"../assets/high-hopes-controls.mp4":Vn,"../assets/high-hopes-cover-hover.png":Wn,"../assets/high-hopes-end-story.png":Yn,"../assets/high-hopes-env-branch1.png":Un,"../assets/high-hopes-env-branch2.png":Nn,"../assets/high-hopes-env-branch3.png":Qn,"../assets/high-hopes-env-crack1.png":Kn,"../assets/high-hopes-env-crack2.png":Xn,"../assets/high-hopes-env-crack3.png":Zn,"../assets/high-hopes-env-leaves1.png":Jn,"../assets/high-hopes-env-leaves2.png":er,"../assets/high-hopes-env-leaves3.png":tr,"../assets/high-hopes-env-leaves4.png":sr,"../assets/high-hopes-env-rope1.png":ar,"../assets/high-hopes-env-rope2.png":ir,"../assets/high-hopes-env-rope3.png":or,"../assets/high-hopes-env-ropestone.png":nr,"../assets/high-hopes-env-tree.png":rr,"../assets/high-hopes-final-forest.png":lr,"../assets/high-hopes-fire-background.png":cr,"../assets/high-hopes-fire-scene.png":pr,"../assets/high-hopes-fire.webp":dr,"../assets/high-hopes-grass1.png":hr,"../assets/high-hopes-grass2.png":gr,"../assets/high-hopes-grass3.png":ur,"../assets/high-hopes-grass4.png":mr,"../assets/high-hopes-grass5.png":br,"../assets/high-hopes-ground.png":vr,"../assets/high-hopes-header-left.png":yr,"../assets/high-hopes-header-middle.png":fr,"../assets/high-hopes-header-right.png":_r,"../assets/high-hopes-helicopter-sky.png":wr,"../assets/high-hopes-helicopter.gif":kr,"../assets/high-hopes-home-screen.png":xr,"../assets/high-hopes-homepage-left.png":jr,"../assets/high-hopes-homepage-right.png":$r,"../assets/high-hopes-icon.png":qr,"../assets/high-hopes-monkey-reference.png":Cr,"../assets/high-hopes-moss-bottom.png":Sr,"../assets/high-hopes-moss-top.png":Br,"../assets/high-hopes-moss.png":Ar,"../assets/high-hopes-opening-story.png":Pr,"../assets/high-hopes-scene-1.png":Er,"../assets/high-hopes-scene-1.webp":Mr,"../assets/high-hopes-scene-2.png":Dr,"../assets/high-hopes-scene-2.webp":Lr,"../assets/high-hopes-scene-3.png":Tr,"../assets/high-hopes-scene-3.webp":Ir,"../assets/high-hopes-sky1.png":Fr,"../assets/high-hopes-sky2.png":zr,"../assets/high-hopes-stone1.png":Rr,"../assets/high-hopes-stone2.png":Hr,"../assets/high-hopes-stone3.png":Or,"../assets/high-hopes-tribute.png":Gr,"../assets/high-hopes-wood-texture.jpg":Vr,"../assets/posters/adapenyu-cover-phone.jpg":Wr,"../assets/posters/adapenyu-dashboard.jpg":Yr,"../assets/posters/adapenyu-mac-list.jpg":Ur,"../assets/posters/adapenyu-mac-map.jpg":Nr,"../assets/posters/adapenyu-match.jpg":Qr,"../assets/posters/adapenyu-photograph.jpg":Kr,"../assets/posters/adapenyu-sighting.jpg":Xr,"../assets/posters/bocil-calendar.jpg":Zr,"../assets/posters/bocil-history.jpg":Jr,"../assets/posters/bocil-home-screen.jpg":el,"../assets/posters/bocil-solution-robot.jpg":tl,"../assets/posters/brewtime-cover-phone.jpg":sl,"../assets/posters/brewtime-custom-recipe.jpg":al,"../assets/posters/brewtime-home-timer.jpg":il,"../assets/posters/brewtime-timer.jpg":ol,"../assets/posters/high-hopes-controls.jpg":nl,"../assets/posters/typelab-canvas-clean.jpg":rl,"../assets/posters/typelab-system-clean.jpg":ll,"../assets/previews/brewtime-final-wallpaper.webp":cl,"../assets/previews/brewtime-recipe-bottom-reference.webp":pl,"../assets/previews/grab-card-1.webp":dl,"../assets/previews/grab-card-2.webp":hl,"../assets/previews/high-hopes-homepage-left.webp":gl,"../assets/previews/high-hopes-homepage-right.webp":ul,"../assets/previews/sustainopia-cover.webp":ml,"../assets/quests/art-1-1.jpg":ut,"../assets/quests/art-1-2.jpg":mt,"../assets/quests/art-1-3.png":bt,"../assets/quests/art-1-4.png":vt,"../assets/quests/art-1-5.png":yt,"../assets/quests/art-2-1.jpg":ft,"../assets/quests/art-2-2.jpg":_t,"../assets/quests/art-2-3.png":wt,"../assets/quests/art-2-4.png":kt,"../assets/quests/art-2-5.png":xt,"../assets/quests/art-3-1.png":jt,"../assets/quests/art-3-2.jpg":$t,"../assets/quests/art-3-3.jpg":qt,"../assets/quests/art-3-4.png":Ct,"../assets/quests/art-3-5.png":St,"../assets/quests/art-4-1.jpg":Bt,"../assets/quests/art-4-2.jpg":At,"../assets/quests/art-4-3.jpg":Pt,"../assets/quests/art-4-4.jpg":Et,"../assets/quests/art-4-5.png":Mt,"../assets/quests/art-4-6.png":Dt,"../assets/quests/travel-1-1.jpg":Lt,"../assets/quests/travel-1-2.jpg":Tt,"../assets/quests/travel-1-3.jpg":It,"../assets/quests/travel-1-4.jpg":Ft,"../assets/quests/travel-1-5.jpg":zt,"../assets/quests/travel-1-6.jpg":Rt,"../assets/quests/travel-1-7.jpg":Ht,"../assets/quests/travel-2-1.jpg":Ot,"../assets/quests/travel-2-2.jpg":Gt,"../assets/quests/travel-2-3.jpg":Vt,"../assets/quests/travel-2-4.jpg":Wt,"../assets/quests/travel-2-5.jpg":Yt,"../assets/quests/travel-2-6.jpg":Ut,"../assets/quests/travel-3-1.jpg":Nt,"../assets/quests/travel-3-2.jpg":Qt,"../assets/quests/travel-3-3.jpg":Kt,"../assets/quests/travel-3-4.jpg":Xt,"../assets/quests/travel-3-5.jpg":Zt,"../assets/quests/travel-3-6.jpg":Jt,"../assets/quests/travel-3-7.jpg":es,"../assets/quests/travel-3-8.jpg":ts,"../assets/quests/travel-4-1.jpg":ss,"../assets/quests/travel-4-2.jpg":as,"../assets/quests/travel-4-3.jpg":is,"../assets/quests/travel-4-4.jpg":os,"../assets/quests/travel-4-5.jpg":ns,"../assets/quests/travel-4-6.jpg":rs,"../assets/quests/video-instagram-flow.jpg":ls,"../assets/quests/video-youtube-talibeng.jpg":cs,"../assets/sustainopia-birdeye.png":bl,"../assets/sustainopia-challenge-1.png":vl,"../assets/sustainopia-challenge-2.png":yl,"../assets/sustainopia-challenge-3.png":fl,"../assets/sustainopia-challenge-4.png":_l,"../assets/sustainopia-communal.png":wl,"../assets/sustainopia-concept-1.png":kl,"../assets/sustainopia-concept-2.png":xl,"../assets/sustainopia-concept-3.png":jl,"../assets/sustainopia-cover.png":$l,"../assets/sustainopia-drawing-1.png":ql,"../assets/sustainopia-drawing-2.png":Cl,"../assets/sustainopia-drawing-3.png":Sl,"../assets/sustainopia-drawing-4.png":Bl,"../assets/sustainopia-final-site-plan.png":Al,"../assets/sustainopia-header-top-view.png":Pl,"../assets/sustainopia-hero.png":El,"../assets/sustainopia-pet.png":Ml,"../assets/sustainopia-picnic.png":Dl,"../assets/sustainopia-site-plan.png":Ll,"../assets/sustainopia-strategy-1.png":Tl,"../assets/sustainopia-strategy-2.png":Il,"../assets/sustainopia-strategy-3.png":Fl,"../assets/sustainopia-strategy-4.png":zl,"../assets/sustainopia-strategy-5.png":Rl,"../assets/sustainopia-strategy-6.png":Hl,"../assets/sustainopia-title.png":Ol,"../assets/textureee.png":Gl,"../assets/torn-paper.png":Vl,"../assets/typelab-canvas-clean.mp4":Wl,"../assets/typelab-compose-guidelines.png":Yl,"../assets/typelab-compose-style.png":Ul,"../assets/typelab-compose.png":Nl,"../assets/typelab-final-mockup-composited.png":Ql,"../assets/typelab-final-mockup-expanded.png":Kl,"../assets/typelab-final-screen-original.png":Xl,"../assets/typelab-prototype-coding.png":Zl,"../assets/typelab-system-clean.mp4":Jl,"../assets/typelab-system-compare.png":ec,"../assets/typelab-system-preview.png":tc}),fe=new Map(Object.entries(ic).map(([e,a])=>[e.replace("../assets/",""),a])),oc=new Map([...fe].map(([e,a])=>[a,Be[e]])),nc=new Map(Object.entries(sc).map(([e,a])=>[fe.get(e),fe.get(a)]));let Ue;function rc(e){const a=document.createElement("template");return a.innerHTML=e,a.content.querySelectorAll("img[src], video").forEach(t=>{const i=t.tagName==="VIDEO";let o=t.getAttribute("src")||t.querySelector("source[src]")?.getAttribute("src");if(!o)return;!i&&t.closest(".page-work .project-visual")&&(o=nc.get(o)||o);const c=oc.get(o);if(c&&!t.hasAttribute("width")&&!t.hasAttribute("height")&&(t.setAttribute("width",c.width),t.setAttribute("height",c.height)),c&&t.style.setProperty("--media-aspect-ratio",`${c.width} / ${c.height}`),t.dataset.mediaState="loading",t.dataset.mediaSrc=o,t.setAttribute("aria-busy","true"),t.removeAttribute("src"),i){t.dataset.mediaAutoplay=String(t.autoplay),t.removeAttribute("autoplay"),t.preload="none";const d=c?.poster&&fe.get(c.poster)||t.getAttribute("poster");d&&(t.dataset.mediaPoster=d),t.removeAttribute("poster"),t.querySelectorAll("source").forEach(h=>h.remove())}else t.decoding="async",t.loading="eager"}),a.content.querySelectorAll("[data-media-group]").forEach(t=>{t.dataset.mediaGroupState="loading",t.setAttribute("aria-busy","true")}),a.content}function lc(e){Ue?.();const a=new AbortController,{signal:t}=a,i=ac(t),o=new Map,c=new Map,d=new Set,h=new Set,x=(s,l)=>{const g=setTimeout(()=>{h.delete(g),t.aborted||s()},l);return h.add(g),g},A=s=>{const l=s.getBoundingClientRect();return!document.hidden&&l.width>0&&l.height>0&&l.bottom>0&&l.top<window.innerHeight&&l.right>0&&l.left<window.innerWidth},q=s=>{const l=s.getBoundingClientRect(),g=Math.abs(l.top+l.height/2-window.innerHeight/2);return(A(s)?100:0)+(s.fetchPriority==="high"?20:0)-g/1e3},C=s=>{const l=s.closest("[data-media-group]");if(!l)return;const g=[...l.querySelectorAll("[data-media-state]")].map(f=>f.dataset.mediaState);l.dataset.mediaGroupState=g.includes("error")?"error":g.includes("loading")?"loading":"ready",l.dataset.mediaGroupState==="loading"?l.setAttribute("aria-busy","true"):l.removeAttribute("aria-busy")},S=(s,l)=>{s.dataset.mediaState=l,l==="loading"?s.setAttribute("aria-busy","true"):s.removeAttribute("aria-busy"),C(s)},j=s=>{c.get(s)?.remove(),c.delete(s)},T=(s,l,g)=>{j(s);const f=s.closest("[data-media-group]")||s.parentElement;s.closest("[data-media-group]")&&f.querySelectorAll(":scope > .media-retry").forEach(O=>O.remove()),getComputedStyle(f).position==="static"&&(f.style.position="relative");const _=document.createElement("button");_.type="button",_.className="media-retry",_.textContent=l,_.setAttribute("aria-label",`${l}: ${s.getAttribute("alt")||s.getAttribute("aria-label")||"preview"}`),_.addEventListener("click",O=>{O.preventDefault(),O.stopPropagation(),j(s),g()},{signal:t}),f.append(_),c.set(s,_)},W=(s,l="auto")=>new Promise((g,f)=>{const _=new Image;_.decoding="async",_.fetchPriority=l;let O=!1;const K=re=>{O||(O=!0,clearTimeout(pe),d.delete(se),_.onload=_.onerror=null,re?(_.removeAttribute("src"),f(re)):g())},se=()=>K(new Error("cancelled")),pe=setTimeout(()=>K(new Error("timeout")),2e4);d.add(se),_.onload=async()=>{try{await _.decode()}catch{}K(_.naturalWidth?null:new Error("empty image"))},_.onerror=()=>K(new Error("image unavailable")),_.src=s}),L=s=>{if(t.aborted)return;const l=o.get(s);if(!l.failed){if(l.failed=!0,S(s,s.dataset.mediaPosterReady?"poster":"error"),l.video){j(s),l.started=!1;const g=l.loadRetries||0;g<3&&(l.loadRetries=g+1,x(()=>{l.failed=!1,l.near&&H(s)},1500*2**g));return}T(s,"Try again",()=>{const g=s.closest("[data-media-group]");o.forEach((f,_)=>{!f.failed||(g?_.closest("[data-media-group]")!==g:_!==s)||(j(_),f.failed=!1,f.video?(f.started=!1,H(_)):(f.queued=!1,I(_)))})})}},P=()=>{const s=[...o].filter(([g,f])=>f.video&&f.started&&!f.failed&&A(g)&&g.readyState>=2&&g.dataset.mediaAutoplay==="true");s.sort(([g],[f])=>q(f)-q(g));const l=new Set(s.map(([g])=>g));o.forEach((g,f)=>{if(!(!g.video||!g.started))if(l.has(f)){if(!f.paused||g.playPending)return;f.muted=!0,f.defaultMuted=!0,f.playsInline=!0,g.playPending=!0,f.play().catch(()=>{if(!t.aborted&&f.paused&&A(f)){const _=g.playRetries||0;_<3&&(g.playRetries=_+1,x(P,500*2**_))}}).finally(()=>{g.playPending=!1})}else f.pause()})},I=s=>{const l=o.get(s);l.queued||t.aborted||(l.queued=!0,S(s,"loading"),i(async()=>{try{if(await W(s.dataset.mediaSrc,s.fetchPriority),t.aborted)return;s.src=s.dataset.mediaSrc,S(s,"ready"),j(s)}catch{L(s)}},{priority:()=>q(s)}))},R=s=>{const l=o.get(s);l.posterQueued||!s.dataset.mediaPoster||(l.posterQueued=!0,i(async()=>{try{if(await W(s.dataset.mediaPoster,A(s)?"high":"low"),t.aborted)return;s.poster=s.dataset.mediaPoster,s.dataset.mediaPosterReady="true",s.dataset.mediaState!=="ready"&&!l.failed&&S(s,"poster")}catch{}finally{l.posterComplete=!0,!t.aborted&&l.near&&H(s)}},{priority:()=>q(s)+10}))},H=s=>{const l=o.get(s);if(!(l.started||t.aborted||l.failed)){if(s.dataset.mediaPoster&&!l.posterComplete){R(s);return}l.started=!0,i(()=>new Promise(g=>{if(!l.near){l.started=!1,g();return}let f=!1;const _=re=>{f||(f=!0,clearTimeout(pe),d.delete(se),s.removeEventListener("loadeddata",O),s.removeEventListener("error",K),t.aborted||(re?(l.failed=!1,l.loadRetries=0,S(s,"ready"),j(s),P()):(s.pause(),s.removeAttribute("src"),s.load(),L(s))),g())},O=()=>_(!0),K=()=>_(!1),se=()=>_(!1),pe=setTimeout(()=>_(!1),25e3);d.add(se),s.addEventListener("loadeddata",O),s.addEventListener("error",K),s.preload="auto",s.autoplay=!0,s.controls=!1,s.src=s.dataset.mediaSrc,s.load()}),{video:!0,priority:()=>q(s)-5})}},Q=new IntersectionObserver(s=>{s.forEach(({target:l,isIntersecting:g})=>{g&&(Q.unobserve(l),o.get(l).video?R(l):I(l))})},{rootMargin:"400px 0px"}),Z=new IntersectionObserver(s=>{s.forEach(({target:l,isIntersecting:g})=>{o.get(l).near=g,g&&H(l)}),P()},{rootMargin:"100px 0px"}),oe=new IntersectionObserver(P,{threshold:[0,.25,.5,.75,1]});e.querySelectorAll("[data-media-state]").forEach(s=>{const l=s.tagName==="VIDEO";o.set(s,{video:l,queued:!1,started:!1,failed:!1,near:!1}),l&&(s.muted=!0,s.defaultMuted=!0,s.addEventListener("canplay",P,{signal:t}),s.addEventListener("error",()=>{s.getAttribute("src")&&!o.get(s).failed&&L(s)},{signal:t}),s.addEventListener("waiting",()=>{s.dataset.mediaPosterReady&&s.readyState<2&&S(s,"poster")},{signal:t}),s.addEventListener("playing",()=>{o.get(s).playRetries=0,S(s,"ready"),j(s)},{signal:t}),Z.observe(s),oe.observe(s)),Q.observe(s),A(s)&&(l?(o.get(s).near=!0,R(s),s.dataset.mediaPoster||H(s)):I(s))}),document.addEventListener("visibilitychange",P,{signal:t}),document.addEventListener("pointerdown",P,{passive:!0,signal:t}),document.addEventListener("keydown",P,{signal:t}),window.addEventListener("pageshow",P,{signal:t}),window.addEventListener("online",()=>{o.forEach((s,l)=>{s.video&&(s.playRetries=0,s.loadRetries=0,s.failed&&(s.failed=!1,s.started=!1),s.near&&H(l))}),P()},{signal:t}),Ue=()=>{a.abort(),h.forEach(clearTimeout),Q.disconnect(),Z.disconnect(),oe.disconnect(),d.forEach(s=>s()),c.forEach(s=>s.remove()),o.forEach((s,l)=>{s.video&&(l.pause(),l.removeAttribute("src"),l.load())})}}const cc={work:()=>Es(),bocil:()=>za(),grab:()=>Ya(),"higher-hopes":()=>Ba(),typelab:()=>ni(),adapenyu:()=>Ii(),brewtime:()=>Za(),sustainopia:()=>po(),playground:()=>fo(),about:()=>wo()};function pc(){return{"#/work/higher-hopes":"higher-hopes","#/work/high-hopes":"higher-hopes","#/work/bocil":"bocil","#/work/grab":"grab","#/work/typelab":"typelab","#/work/adapenyu":"adapenyu","#/work/brewtime":"brewtime","#/work/sustainopia":"sustainopia","#/playground":"playground","#/about":"about"}[location.hash]||"work"}function ds(){const e=pc(),a=e==="work"||e==="about";document.querySelector("#app").replaceChildren(rc(`
    ${ys()}
    <main class="page page-${e}">${cc[e]()}</main>
    ${a?'<canvas class="pencil-trail" aria-hidden="true" data-pencil-trail></canvas>':""}
    <div class="texture" aria-hidden="true"></div>
    <div class="nav-grain" aria-hidden="true"></div>
    <div class="ios-top-tint" aria-hidden="true"></div>`)),document.body.dataset.route=e,window.scrollTo(0,0),lc(document.querySelector("main")),So(e)}window.addEventListener("hashchange",ds);ds();

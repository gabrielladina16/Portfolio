(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const c of n)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&o(h)}).observe(document,{childList:!0,subtree:!0});function t(n){const c={};return n.integrity&&(c.integrity=n.integrity),n.referrerPolicy&&(c.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?c.credentials="include":n.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function o(n){if(n.ep)return;n.ep=!0;const c=t(n);fetch(n.href,c)}})();function Pe(){return`
    <header class="site-header" data-header>
      <a class="brand" href="#/work" aria-label="Go to work">
        <span class="brand-mark" aria-hidden="true">
          <span class="brand-initials">GD</span>
          <svg class="brand-back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7" /></svg>
        </span>
        <span class="brand-name">Gabriella Dina Widieaster</span>
      </a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav">
        <span>Menu</span><span class="menu-glyph">+</span>
      </button>
      <nav class="main-nav" id="main-nav" aria-label="Main navigation">
        <a href="#/work" data-route="work">Work</a>
        <a href="#/about" data-route="about">About</a>
      </nav>
    </header>`}const Te=[{id:"adapenyu",number:"01",title:"AdaPenyu",status:"In progress",summary:"A sea turtle reidentification app connecting rangers and marine scientists through shared sighting records.",tags:["Product Design","UI/UX","Research"],tone:"ocean"},{id:"typelab",number:"02",title:"TypeLab",summary:"A typography playground for building type systems and exploring them in real layouts.",tags:["Product Design","Typography","UI/UX"],tone:"neutral"},{id:"higher-hopes",number:"03",title:"High Hopes",summary:"A 2D climbing game about a monkey escaping a forest fire.",tags:["Illustration","Game Art","UI/UX"],tone:"brown"},{id:"bocil",number:"04",title:"Bocil",summary:"A macOS companion app for an interactive robot designed to make working alone feel less lonely.",tags:["Product Design","UI/UX","IoT"],tone:"sky"},{id:"brewtime",number:"05",title:"BrewTime",summary:"A step-based coffee timer that guides brewers through every stage of their recipe.",tags:["UI/UX","Interaction Design","iOS"],tone:"sage"},{id:"grab",number:"06",title:"Grab Works",summary:"A collection of visual designs for Grab Indonesia, spanning campaigns, merchandise, and branding.",tags:["Visual Design","Branding","Marketing"],tone:"grab"},{id:"sustainopia",number:"07",title:"Sustainopia",summary:"An architectural project exploring how sustainable design can shape a more connected way of living.",tags:["Architecture","Urban Design","2D Design","3D Modelling"],tone:"moss"}],se=Te.filter(s=>!s.archived),Ee="/assets/high-hopes-homepage-left-BMaBYnxb.png",Le="/assets/high-hopes-homepage-right-PdWiy8Tq.png";function De(){return`
    <div class="placeholder-ui" aria-hidden="true">
      <div class="placeholder-window">
        <div class="window-bar"><i></i><i></i><i></i></div>
        <div class="window-body">
          <div class="ui-copy"><b></b><b></b><b></b></div>
          <div class="ui-image"></div>
        </div>
      </div>
    </div>`}const $e="/assets/typelab-compose-B5ylhK3u.png",xe="/assets/typelab-canvas-clean-CmtsmiEn.mp4",je="/assets/typelab-canvas-clean-ClltznX_.jpg",Se="/assets/bocil-home-screen-Drny_6mM.mp4",Me="/assets/bocil-home-screen-DGEQ0Pqi.jpg",Ie="/assets/sustainopia-cover-BNoD2a8C.png",ee="/assets/brewtime-timer-BdLNZY1J.png",ze="/assets/brewtime-home-timer-CFYkQiFd.mp4",Ce="/assets/brewtime-recipe-bottom-reference-BGoThO9W.png",pe="/assets/grab-card-1-DZK0YQ_q.png",de="/assets/grab-card-2-CHE_D2iS.png",qe="/assets/adapenyu-cover-cam-DO1FXW2V.webp",Re="/assets/adapenyu-cover-map-Ce2-SINH.webp";function Be(s,a=!1){if(s.id==="adapenyu")return`<div class="adapenyu-cover"><div class="adapenyu-cover-cam"><img src="${qe}" alt="AdaPenyu camera identifying a sea turtle from its facial scale pattern" /></div><div class="adapenyu-cover-map"><img src="${Re}" alt="" aria-hidden="true" /></div></div>`;if(s.id==="grab")return`<div class="grab-cover"><div class="grab-cover-card"><img class="grab-cover-face grab-cover-front" src="${pe}" alt="GrabMerchant e-money card featuring a merchant handing an order to a delivery driver" /><img class="grab-cover-face grab-cover-back" src="${de}" alt="" aria-hidden="true" /></div></div>`;if(s.id==="higher-hopes")return`<div class="high-hopes-home-cover"><img class="high-hopes-cover-default" src="${Ee}" alt="High Hopes monkey at the foot of a cliff during a forest fire" /><img class="high-hopes-cover-hover" src="${Le}" alt="" aria-hidden="true" /></div>`;if(s.id==="brewtime")return`<div class="brewtime-cover"><div class="brewtime-cover-timer"><video autoplay muted loop playsinline preload="metadata" poster="${ee}" aria-label="BrewTime guided brewing timer demonstration"><source src="${ze}" type="video/mp4" /></video></div><div class="brewtime-cover-recipe"><img src="${Ce}" alt="BrewTime recipe steps and editing controls" /></div></div>`;if(s.id==="sustainopia"){const o=`<img class="project-cover-photo" src="${Ie}" alt="Sustainopia architectural rendering of landscaped circular public spaces" />`;return a?`<div class="project-photo-preview">${o}</div>`:o}const t=s.id==="bocil"?`<video class="project-cover-image" width="2218" height="1392" poster="${Me}" autoplay muted loop playsinline preload="metadata" aria-label="Bocil macOS app demonstration"><source src="${Se}" type="video/mp4" /></video>`:s.id==="typelab"?a?`<video class="project-cover-image" poster="${je}" autoplay muted loop playsinline preload="metadata" aria-label="TypeLab Compose canvas demonstration"><source src="${xe}" type="video/mp4" /></video>`:`<img class="project-cover-image" src="${$e}" alt="TypeLab Compose interface with typography controls and a layout canvas" />`:De();return a&&["bocil","typelab"].includes(s.id)?`<div class="project-cover-image project-app-preview" ${s.id==="bocil"?"data-bocil-preview-motion":""}>${t.replace('class="project-cover-image"','class="project-app-media"')}</div>${s.id==="bocil"?'<canvas class="bocil-motion-frame" aria-hidden="true"></canvas>':""}`:t}function Fe(s,a){const t=["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(s.id)?`#/work/${s.id}`:"#/work";return`
    <article class="project-card reveal" data-project="${s.id}" style="--delay:${a*70}ms">
      <a href="${t}" aria-label="View ${s.title} project">
        <div class="project-visual tone-${s.tone}">
          ${Be(s,!0)}
          ${s.status?`<span class="project-status">${s.status}</span>`:""}
        </div>
        <div class="project-info">
          <div class="project-title-row">
            <h3>${s.title}</h3>
            <div class="project-chips">${s.tags.map(o=>`<span>${o}</span>`).join("")}</div>
          </div>
          <p>${s.summary}</p>
        </div>
      </a>
    </article>`}function N(){return`
    <footer class="bocil-footer">
      <p>Thanks for spending a moment here!</p>
      <p>© ${new Date().getFullYear()} Gabriella Dina Widieaster</p>
      <div class="bocil-footer-socials">
        <a href="https://www.linkedin.com/in/gabrielladinaw" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Gabriella Dina Widieaster"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.4 3.8a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0ZM1.4 7.4h3.8V22H1.4V7.4ZM8 7.4h3.6v2h.1c.5-1 1.7-2.3 3.8-2.3 4 0 4.8 2.6 4.8 6V22h-3.8v-7.9c0-1.9 0-4.3-2.6-4.3s-3 2-3 4.1V22H8V7.4Z"/></svg></a>
        <a href="mailto:gabrielladina123@gmail.com" aria-label="Email Gabriella Dina Widieaster"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg></a>
      </div>
    </footer>`}function He(){return`
    <section class="work shell" id="work" aria-labelledby="work-title">
      <div class="work-intro reveal">
        <h1 id="work-title">I’m a product designer with a multidisciplinary approach, exploring the intersection of design, technology, and art.</h1>
        <p class="work-lead">With roots in architecture, my work spans product design,<br />interaction design, visual design, and illustration.</p>
      </div>
      <div class="project-grid">
        ${se.map(Fe).join("")}
      </div>
    </section>
    ${N()}`}const Oe="/assets/high-hopes-controls-CLn26D1d.mp4",Ge="/assets/high-hopes-control-poster-UdTlb_Lk.png",he="/assets/high-hopes-character-hand-BJVudU66.png",ge="/assets/high-hopes-character-hold-oegoJus5.png",Ye="/assets/high-hopes-character-headStraight-BsDYcu9X.png",Ve="/assets/high-hopes-character-headRight-NKbeTAlz.png",We="/assets/high-hopes-character-headLeft-THQ6TuR9.png",Ue="/assets/high-hopes-character-handsUp-CTks02de.png",ue="/assets/high-hopes-character-arm-ByqoSsDR.png",Ne="/assets/high-hopes-character-jump-CY8A15ZE.png",Ke="/assets/high-hopes-character-right-D4izFGt_.png",Qe="/assets/high-hopes-character-sit-C4qUvTsn.png",Xe="/assets/high-hopes-monkey-reference-BQI4xMtd.png",me="/assets/high-hopes-header-left-S0S1xR5d.png",Je="/assets/high-hopes-header-middle-CIynMj9Z.png",Ze="/assets/high-hopes-header-right-DpROh7FD.png",et="/assets/high-hopes-moss-top-D_c17ovh.png",tt="/assets/high-hopes-moss-bottom-BfzMj-i3.png",st="/assets/high-hopes-tribute-D8a1G7PO.png",at="/assets/high-hopes-opening-story-CmNuFK_O.png",it="/assets/high-hopes-end-story-Bng7T_0N.png",ot="/assets/high-hopes-env-tree-tS1TJv_2.png",nt="/assets/high-hopes-env-branch1-DxlfxKWM.png",rt="/assets/high-hopes-env-branch2-BtqraLFS.png",lt="/assets/high-hopes-env-branch3-CCOzyVuR.png",ct="/assets/high-hopes-env-leaves1-nWXf9u9s.png",pt="/assets/high-hopes-env-leaves2-BWlPZsGm.png",dt="/assets/high-hopes-env-leaves3-CFJYYn_X.png",ht="/assets/high-hopes-env-leaves4-55rQaOjU.png",gt="/assets/high-hopes-env-rope1--3upIkCj.png",ut="/assets/high-hopes-env-rope2-B9AdsMRl.png",mt="/assets/high-hopes-env-rope3-BoC2RPRV.png",bt="/assets/high-hopes-env-ropestone-DL5r0c43.png",vt="/assets/high-hopes-env-crack1-BeYEo9-6.png",yt="/assets/high-hopes-env-crack2-CkBEhxxL.png",wt="/assets/high-hopes-env-crack3-VBr3VQFS.png",ft="/assets/high-hopes-helicopter-sky-Buc93Xtg.png",_t="/assets/high-hopes-fire-scene-CAOBBFV2.png",be="/assets/high-hopes-fire-ClJqeZw_.webp",ve="/assets/high-hopes-fire-background-DKgTnc0q.png",ne="/assets/high-hopes-helicopter-CNhFGs8a.gif",kt="/assets/high-hopes-cliff1-Y1TVFThG.png",$t="/assets/high-hopes-cliff2-DrbCC9wr.png",xt="/assets/high-hopes-cliff3-DcT0s5Hu.png",St="/assets/high-hopes-ground-Csy35h5a.png",Ct="/assets/high-hopes-stone1-BPYvk5l8.png",Bt="/assets/high-hopes-stone2-yPjt3c05.png",At="/assets/high-hopes-stone3-ZCSvx2Pj.png",Pt="/assets/high-hopes-grass1-SYiW-Azg.png",Tt="/assets/high-hopes-grass2-Bt9k3yjs.png",Et="/assets/high-hopes-grass3-BUP4k9KB.png",Lt="/assets/high-hopes-grass4-DF5Keef3.png",Dt="/assets/high-hopes-grass5-Bo_t8ckK.png",jt="/assets/high-hopes-scene-1-DEtzidTy.webp",Mt="/assets/high-hopes-scene-2-0mXuk4cg.webp",It="/assets/high-hopes-scene-3-CUYCWvWQ.webp";function J(s){const a=se.findIndex(o=>o.id===s);return`<section class="project-explorer bocil-shell" aria-label="Explore more projects">
    <h2>Keep exploring.<br /><span>See what else I’ve been working on.</span></h2>
    <div class="project-explorer-grid">
      ${(a<0?[]:[{project:se[a-1],direction:"previous"},{project:se[a+1],direction:"next"}].filter(({project:o})=>o)).map(({project:o,direction:n})=>`<a class="project-card" data-project="${o.id}" href="${["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(o.id)?`#/work/${o.id}`:"#/work"}" aria-label="Explore ${o.title}">
        <div class="project-visual tone-${o.tone}">${Be(o)}</div>
        <p>${n},<br /><strong>${o.title}</strong></p>
      </a>`).join("")}
    </div>
  </section>`}function zt(){return`
    <article class="bocil-case high-hopes-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media high-hopes-hero"><div class="bocil-image high-hopes-header-image"><img src="${me}" data-header-head-cycle data-head-left="${me}" data-head-middle="${Je}" data-head-right="${Ze}" alt="High Hopes game home screen with the monkey looking around" /></div></div>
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
        <figure class="high-hopes-reference high-hopes-reference--corner"><img src="${Xe}" alt="Bornean orangutan hanging from a rope, the reference for the game character" /><svg class="hh-reference-arrow" viewBox="0 0 90 125" fill="none" aria-hidden="true"><path d="M25 112C80 110 106 38 30 13M30 13L47 6M30 13L39 29" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg><figcaption>Character<br />Reference</figcaption></figure>
        <div class="bocil-shell high-hopes-character-grid">
          <div class="high-hopes-character-copy">
            <h2>Character<br /><span>Design</span></h2>
            <p>I designed the monkey inspired by the Bornean orangutan, a species endemic to Borneo. I emphasised its long arms and simplified body shape to make its movements easy to follow, while separating its body parts to support in-game animation.</p>
          </div>
          <div class="high-hopes-character-media hh-character-sheet">
            <div class="hh-character-parts">
              <div class="hh-character-heads"><div><img src="${We}" alt="Head facing left" loading="lazy" /><img src="${Ye}" alt="Head facing forward" loading="lazy" /><img src="${Ve}" alt="Head facing right" loading="lazy" /></div></div>
              <div class="hh-character-hands"><div><img src="${he}" alt="Open hand" loading="lazy" /><img src="${ge}" alt="Gripping hand" loading="lazy" /><img src="${he}" alt="Mirrored open hand" loading="lazy" class="hh-character-flipped" /><img src="${ge}" alt="Mirrored gripping hand" loading="lazy" class="hh-character-flipped" /></div></div>
              <div class="hh-character-arms"><div><img src="${ue}" alt="Arm segments" loading="lazy" /><img src="${ue}" alt="Mirrored arm segments" loading="lazy" class="hh-character-flipped" /></div></div>
            </div>
            <div class="hh-character-poses"><img src="${Ue}" alt="Monkey with both hands raised" loading="lazy" /><img src="${Ke}" alt="Monkey reaching right" loading="lazy" /><img src="${Ne}" alt="Monkey jumping" loading="lazy" /><img src="${Qe}" alt="Monkey sitting" loading="lazy" /></div>
          </div>
        </div>
      </section>
      <section class="bocil-dark high-hopes-story">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Visual<br /><span>Storytelling</span></h2>
          <p>I developed the visual concepts and assets for the game’s storytelling sequences, from the opening narrative to the ending scene and final tribute, helping shape the game’s identity and bring its story to life.</p>
        </div>
        <div class="bocil-shell high-hopes-story-grid">
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${at}" alt="Opening story: the monkey escapes a forest fire to find help" loading="lazy" /></figure>
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${it}" alt="Ending story: the monkey finds a rescuer while reflecting on the loss of its home" loading="lazy" /></figure>
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${st}" alt="A tribute to Kalimantan, its forests, wildlife and those who lost their home" loading="lazy" /></figure>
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
                <img width="2200" height="2207" src="${jt}" alt="High Hopes forest-fire climbing environment with cliff platforms and the monkey character" />
              </div>
            </div>
            <div class="hh-terrain-board hh-terrain-board--compact" aria-label="Cliffs, climbing stones, moss, ground and vegetation artwork">
              <img src="${xt}" alt="Cliff summit" loading="lazy" style="left:2.2%;top:6%;width:13%;height:51%;" />
              <img src="${$t}" alt="Middle cliff" loading="lazy" style="left:18.8%;top:10%;width:12%;height:47%;" />
              <img src="${kt}" alt="Lower cliff" loading="lazy" style="left:35.4%;top:15%;width:14.5%;height:42%;" />
              <img src="${Ct}" alt="Large climbing stone" loading="lazy" style="left:54.5%;top:11%;width:12%;height:16%;" />
              <img src="${Bt}" alt="Medium climbing stone" loading="lazy" style="left:72%;top:11%;width:9%;height:14%;" />
              <img src="${At}" alt="Small climbing stone" loading="lazy" style="left:86%;top:11%;width:7%;height:13%;" />
              <img src="${et}" alt="Moss variations, first row" loading="lazy" style="left:55.5%;top:37%;width:18%;height:13%;" />
              <img src="${tt}" alt="Moss variations, second row" loading="lazy" style="left:75.5%;top:37%;width:21%;height:13%;" />
              <img src="${St}" alt="Ground" loading="lazy" style="left:54.5%;top:57%;width:40.5%;height:9%;" />
              <img src="${Pt}" alt="Tall vegetation" loading="lazy" style="left:2.2%;top:61%;width:12.5%;height:32%;" />
              <img src="${Et}" alt="Broad leaf vegetation" loading="lazy" style="left:18.8%;top:65%;width:12%;height:28%;" />
              <img src="${Dt}" alt="Low vegetation" loading="lazy" style="left:32.3%;top:75%;width:27.3%;height:18%;" />
              <img src="${Tt}" alt="Small bush" loading="lazy" style="left:64.5%;top:81%;width:12.5%;height:12%;" />
              <img src="${Lt}" alt="Small foliage cluster" loading="lazy" style="left:81.3%;top:77%;width:15.8%;height:16%;" />
            </div>
            </div></div>
          </section>
          <section class="high-hopes-asset-group" aria-labelledby="environment-title">
            <h3 class="typelab-system-label" id="environment-title">02/Environmental Assets</h3>
            <div class="high-hopes-asset-surface"><div class="bocil-shell">
            <div class="high-hopes-scene high-hopes-scene-window" data-scene-pan role="region" aria-label="Climbing scene, automatically panning up and down.">
              <div class="high-hopes-scene-track" style="--scene-duration: 18s">
                <img width="2200" height="3632" src="${Mt}" alt="High Hopes second climbing environment with ropes, cliff platforms and monkey characters" />
              </div>
            </div>
            <div class="hh-environment-board" aria-label="Tree, branches, foliage, ropes and cracking stone assets">
              <img src="${ot}" alt="tree1 game asset" loading="lazy" style="left:2%;top:3%;width:12%;height:97%;" />
              <img src="${nt}" alt="Branch1 game asset" loading="lazy" style="left:13%;top:6%;width:6%;height:8%;" />
              <img src="${rt}" alt="Branch2 game asset" loading="lazy" style="left:13%;top:17%;width:5%;height:13%;" />
              <img src="${lt}" alt="Branch3 game asset" loading="lazy" style="left:13%;top:26%;width:19%;height:19%;" />
              <img src="${ct}" alt="Leaves1 game asset" loading="lazy" style="left:16%;top:53%;width:9%;height:16%;" />
              <img src="${pt}" alt="Leaves2 game asset" loading="lazy" style="left:16%;top:76%;width:8%;height:16%;" />
              <img src="${dt}" alt="Leaves3 game asset" loading="lazy" style="left:26%;top:76%;width:10%;height:17%;" />
              <img src="${ht}" alt="Leaves4 game asset" loading="lazy" style="left:27%;top:57%;width:7%;height:9%;" />
              <img src="${gt}" alt="Rope1 game asset" loading="lazy" style="left:32%;top:8%;width:33%;height:26%;" />
              <img src="${ut}" alt="Rope2 game asset" loading="lazy" style="left:37%;top:40%;width:26%;height:19%;" />
              <img src="${mt}" alt="Rope3 game asset" loading="lazy" style="left:44%;top:66%;width:3%;height:29%;" />
              <img src="${bt}" alt="RopeStone game asset" loading="lazy" style="left:54%;top:70%;width:7%;height:8%;" />
              <img src="${vt}" alt="StoneCrack1 game asset" loading="lazy" style="left:68%;top:5%;width:30%;height:20%;" />
              <img src="${yt}" alt="StoneCrack2 game asset" loading="lazy" style="left:70%;top:38%;width:22%;height:17%;" />
              <img src="${wt}" alt="StoneCrack3 game asset" loading="lazy" style="left:71%;top:68%;width:19%;height:15%;" />
            </div>
            </div></div>
          </section>
          <section class="high-hopes-asset-group" aria-labelledby="additional-title">
            <h3 class="typelab-system-label" id="additional-title">03/Additional Environment Assets</h3>
            <div class="high-hopes-asset-surface"><div class="bocil-shell">
            <div class="high-hopes-scene high-hopes-scene-window" data-scene-pan role="region" aria-label="Climbing scene, automatically panning up and down.">
              <div class="high-hopes-scene-track" style="--scene-duration: 12s">
                <img width="2200" height="2582" src="${It}" alt="High Hopes third climbing environment with the cliff summit, rope platforms and monkey character" />
                <div class="high-hopes-scene-fire" aria-hidden="true"><img class="high-hopes-scene-fire-background" src="${ve}" alt="" /><img class="high-hopes-scene-fire-animation" src="${be}" alt="" /></div>
                <div class="high-hopes-helicopter-slot" data-helicopter-slot><img src="${ne}" alt="Animated rescue helicopter flying above the cliff" /></div>
                <div class="high-hopes-helicopter-slot high-hopes-helicopter-slot--small"><img src="${ne}" alt="Smaller animated rescue helicopter in the distance" /></div>
              </div>
            </div>
            <div class="high-hopes-animation-grid">
              <div><div class="high-hopes-animation high-hopes-fire-stage">
                <img class="high-hopes-fire-scene" src="${_t}" alt="" aria-hidden="true" />
                <img class="high-hopes-fire-background" src="${ve}" alt="" aria-hidden="true" />
                <img class="high-hopes-fire-frames" src="${be}" alt="Animated fire using thirteen hand-drawn frames" />
              </div></div>
              <div><div class="high-hopes-animation high-hopes-helicopter-stage" style="background-image: url('${ft}')">
                <img src="${ne}" alt="Animated helicopter against the sky from the third game scene" />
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
            <video poster="${Ge}" autoplay muted loop playsinline preload="auto" data-controls-video src="${Oe}" aria-label="High Hopes game controls demonstration"></video>
          </div>
        </div>
      </section>
    </article>
    ${J("higher-hopes")}
    ${N()}`}const qt="/assets/bocil-header-DluoAKXD.png",Rt="/assets/bocil-history-BdtmNIuU.mp4",Ft="/assets/bocil-solution-robot-CKRyj0qD.mp4",Ht="/assets/bocil-homepage-BpmftuHf.png",Ot="/assets/bocil-notification-D4vzl0MM.png",Gt="/assets/bocil-calendar-C1sdgfqM.mp4",Yt="/assets/bocil-focus-blurry-DOryg3wu.png",Vt="/assets/bocil-timer-D1rEnOip.png";function Wt(){return`
    <article class="bocil-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media"><div class="bocil-image"><img src="${Ht}" alt="Bocil macOS application home screen" /></div></div>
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
        <img src="${qt}" alt="Bocil robot prototypes beside the macOS companion app" />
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
          <video autoplay muted loop playsinline preload="auto" aria-label="Bocil physical robot companions demonstration"><source src="${Ft}" type="video/mp4" /></video>
        </div>
      </section>

      <section class="bocil-dark bocil-feature">
        <div class="bocil-feature-intro bocil-shell">
            <h2>Feature #1<br /><span>Productivity</span></h2>
            <p>Bocil turns conversations into actions, letting users create or update calendar events simply by talking. Upcoming events are synced to the desktop app with reminders when it’s time.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row" data-grain-media>
          <figure class="bocil-notification-panel"><div class="bocil-image"><img src="${Ot}" alt="Bocil calendar reminders in Notification Center" /></div></figure>
          <figure class="bocil-calendar-panel"><div class="bocil-image"><video autoplay muted loop playsinline preload="auto" aria-label="Bocil calendar and productivity demonstration"><source src="${Gt}" type="video/mp4" /></video></div></figure>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--focus">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #2<br /><span>Focus</span></h2>
          <p>Bocam (Bocil Camera) turns Bocil into a focus companion, letting users set their own focus timer while Bocil keeps them on track. If users reach for their phone, Bocil notices and responds to bring their attention back.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row bocil-focus-media" data-grain-media>
          <figure><div class="bocil-image"><img src="${Vt}" alt="Bocil focus timer interface" /></div></figure>
          <figure><div class="bocil-image"><img src="${Yt}" alt="Bocam focus session interface with visual focus feedback" /></div></figure>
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
              <source src="${Rt}" type="video/mp4" />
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
            <video autoplay muted loop playsinline preload="auto" aria-label="Bocil macOS home screen demonstration"><source src="${Se}" type="video/mp4" /></video>
          </div>
        </div>
      </section>
    </article>
    ${J("bocil")}
    ${N()}`}const Ut="/assets/grab-poster-1-BJPzq6wr.png",Nt="/assets/grab-poster-2-NfOcc-OH.png",Kt="/assets/grab-comms-1-DQ2Ak-J4.png",Qt="/assets/grab-comms-2-Ci5olkYB.png",Xt="/assets/grab-comms-3-JRb2oaFG.png",Jt="/assets/grab-comms-4-Ci9lNdHD.png",ye="/assets/grab-card-3-BfOkbL94.png",we="/assets/grab-card-4-BH3NsDgJ.png",fe="/assets/grab-card-5-C6ELJf2V.png";function re(s,a,t){return`<div class="grab-header-card" tabindex="0" role="img" aria-label="${t}; hover or focus to see reverse">
    <div class="grab-cover-card">
      <img class="grab-cover-face" src="${s}" alt="" />
      <img class="grab-cover-face grab-cover-back" src="${a}" alt="" />
    </div>
  </div>`}function Zt(){return`
    <article class="bocil-case grab-case">
      <section class="bocil-hero bocil-shell" aria-labelledby="grab-title">
        <div class="bocil-hero-media grab-hero-media">
          <div class="grab-header-cards">
            ${re(ye,fe,"GrabMerchant restaurant card")}
            ${re(pe,de,"GrabMerchant delivery card")}
            ${re(we,fe,"GrabMerchant food card")}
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
                  <img src="${Ut}" alt="Agent Reference Merchant program poster explaining registration, training, referrals, and incentives" loading="lazy" />
                  <img src="${Nt}" alt="Four steps to start selling on GrabMerchant onboarding poster" loading="lazy" />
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
                  <img src="${Kt}" alt="UMKM GoesDigital competition promotional graphic in story format" loading="lazy" />
                  <img src="${Qt}" alt="UMKM GoesDigital competition promotional graphic in feed format" loading="lazy" />
                  <div class="grab-comms-messages">
                    <img src="${Xt}" alt="GrabMerchant welcome message inviting merchants to complete their menu and operating hours" loading="lazy" />
                    <img src="${Jt}" alt="GrabMerchant registration reminder asking merchants to answer a call from Grab" loading="lazy" />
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
                  <img src="${pe}" alt="GrabMerchant e-money card featuring a merchant handing an order to a delivery driver" loading="lazy" />
                  <img src="${de}" alt="GrabMerchant e-money card reverse with branded storefront pattern" loading="lazy" />
                  <img src="${ye}" alt="GrabMerchant e-money card featuring a restaurant serving a customer" loading="lazy" />
                  <img src="${we}" alt="GrabMerchant e-money card featuring a merchant presenting a meal" loading="lazy" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

    </article>
    ${J("grab")}
    ${N()}`}const _e="/assets/brewtime-list-BqYdrzOP.png",es="/assets/brewtime-edit-BnEzW-M7.png",ts="/assets/brewtime-timer-Bodybwni.mp4",ss="/assets/brewtime-custom-recipe-kQXP5dBu.mp4",as="/assets/brewtime-prototype-DbxP79uu.png",is="/assets/brewtime-recipe-menu-BDC5Tnzv.png";function os(){return`
    <article class="bocil-case brewtime-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media brewtime-hero-media">
          <div class="brewtime-screens">
            <img src="${_e}" alt="BrewTime recipe list with V60 selected" />
            <img src="${ee}" alt="BrewTime V60 timer guiding the Bloom brewing step" />
            <img src="${es}" alt="BrewTime recipe editor with ingredients and brewing steps" />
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
            <video data-playback-rate="0.75" autoplay muted loop playsinline preload="metadata" poster="${ee}" aria-label="BrewTime guided timer demonstration"><source src="${ts}" type="video/mp4" /></video>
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
            <video data-playback-rate="0.75" autoplay muted loop playsinline preload="metadata" poster="${ee}" aria-label="BrewTime custom recipe creation and editing demonstration"><source src="${ss}" type="video/mp4" /></video>
            <div class="brewtime-recipe-menu"><img src="${is}" alt="BrewTime menu with Edit Recipe and Add Recipe options" /></div>
          </div>
        </div>
      </section>
      <section class="bocil-feature brewtime-prototype">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Building<br /><span>the prototype</span></h2>
          <p>I focused on developing the timer in SwiftUI, exploring how to handle multiple timed steps, manage state changes, and create smooth transitions throughout the brewing process.</p>
        </div>
        <div class="bocil-history-media bocil-shell">
          <div class="bocil-image"><img src="${as}" alt="BrewTime timer prototype in Xcode showing SwiftUI code and the V60 timer preview" /></div>
        </div>
      </section>
      <section class="bocil-feature brewtime-final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final design<br /><span>&amp; coded prototype</span></h2>
          <p>The final prototype brings the recipe setup and guided timer together into a working iOS brewing experience.</p>
        </div>
        <div class="brewtime-final-showcase" aria-label="BrewTime final recipe list, guided timer, and recipe editor">
          <img class="brewtime-final-list" src="${_e}" alt="BrewTime recipe selection" />
          <img class="brewtime-final-timer" src="${ee}" alt="BrewTime guided brewing timer" />
          <div class="brewtime-final-edit"><img src="${Ce}" alt="BrewTime recipe steps 3 and 4, Add Step, total brew time, and Delete Recipe" /></div>
        </div>
      </section>
    </article>
    ${J("brewtime")}
    ${N()}`}const ns="/assets/typelab-prototype-coding-B8oBNLBW.png",rs="/assets/typelab-final-mockup-composited-DTaKMWwd.png",ls="/assets/typelab-system-preview-ssFIE1uV.png",cs="/assets/typelab-system-compare-BIkm5fJj.png",ps="/assets/typelab-compose-guidelines-jE7D_rcj.png",ds="/assets/typelab-compose-style-B1TuQ9_k.png",hs="/assets/typelab-system-clean-BgYkVVjA.mp4";function gs(){return`
    <article class="bocil-case typelab-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media typelab-hero-media"><div class="bocil-image"><img src="${$e}" alt="TypeLab Compose interface with typography controls and a layout canvas" /></div></div>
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
            <figure class="typelab-system-screenshot"><img src="${ls}" alt="TypeLab System Preview showing type hierarchy, scale, font pairing, and style controls" /></figure>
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
            <figure class="typelab-system-screenshot"><img src="${cs}" alt="TypeLab Compare showing SF Pro and Courier New side by side with controls for each text role" /></figure>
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
            <video autoplay muted loop playsinline preload="metadata" aria-label="TypeLab System Setup demonstration"><source src="${hs}" type="video/mp4" /></video>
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
            <div class="typelab-compose-guidelines"><img src="${ps}" alt="TypeLab layout guidelines menu with column, margin, and gutter controls" /></div>
            <img class="typelab-compose-style" src="${ds}" alt="TypeLab style menu with typography and alignment controls" />
          </figure>
          <figure class="typelab-compose-video">
            <video autoplay muted loop playsinline preload="metadata" aria-label="TypeLab Compose canvas demonstration"><source src="${xe}" type="video/mp4" /></video>
          </figure>
        </div>
      </section>

      <section class="bocil-dark bocil-feature bocil-feature--personal">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Building<br /><span>the prototype</span></h2>
          <p>Coding TypeLab was a big part of the exploration for me. I built the app in SwiftUI, which pushed me to translate the typography rules I had been learning into actual behaviours and controls that worked in a real product.</p>
        </div>
        <div class="bocil-history-media bocil-shell">
          <div class="bocil-image"><img src="${ns}" alt="TypeLab SwiftUI prototype in Xcode with an iPad preview of the typography system" /></div>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final design and<br /><span>coded prototype</span></h2>
          <p>The final prototype brings System Setup and Compose together, letting users build a type system and immediately experiment with it on a flexible canvas.</p>
        </div>
        <div class="bocil-final-showcase typelab-final-showcase">
          <div class="bocil-image typelab-final-image"><img src="${rs}" alt="TypeLab Compose interface on a graphite iPad beside an Apple Pencil on a gray concrete tabletop" /></div>
        </div>
      </section>
    </article>
    ${J("typelab")}
    ${N()}`}function W({cx:s,cy:a,w:t,h:o=50,lines:n,emphasis:c=!1,dashed:h=!1}){const u=s-t/2,S=a-o/2,k=o/2,_=19,P=a-(n.length-1)*_/2,T=n.map((x,M)=>`<text class="ap-node-text${M===0?" is-title":""}" x="${s}" y="${P+M*_}">${x}</text>`).join("");return`<g class="ap-node${c?" is-emphasis":""}${h?" is-dashed":""}">
    <rect class="ap-stroke" x="${u}" y="${S}" width="${t}" height="${o}" rx="${k}" />
    <rect class="ap-stroke-echo" x="${u+1.4}" y="${S+1.8}" width="${t-1}" height="${o-1}" rx="${k}" />
    ${T}
  </g>`}const X=(s,a=!1)=>`<path class="ap-arrow${a?" is-dashed":""}" d="${s}" marker-end="url(#ap-arrowhead)" />`;function us(){return`<figure class="adapenyu-flow" aria-label="AdaPenyu workflow: divers and citizen scientists take photos and import them to the Mac app to log conditions and match turtles; rangers take photos and use AdaPenyu mobile to add information and match or add a turtle, then a scientist rechecks the record. All records are exported via CSV or an optional external API.">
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
          ${X("M321 179 V258")}
          ${X("M729 153 H793")}
          ${X("M916 193 V258")}
          ${X("M321 312 V339")}
          ${X("M916 312 V342")}
          ${X("M420 370 H808")}
          <path class="ap-arrow" d="M916 396 V423 H1024 V448" marker-end="url(#ap-arrowhead)" />
          <path class="ap-arrow is-dashed" d="M916 423 H808 V448" marker-end="url(#ap-arrowhead)" />
        </g>
        <text class="ap-caption" x="614" y="358" text-anchor="middle">Records ready for export</text>

        <!-- Nodes -->
        ${W({cx:321,cy:153,w:196,lines:["Take photo"]})}
        ${W({cx:651,cy:153,w:154,lines:["Take photo"]})}
        ${W({cx:916,cy:153,w:240,h:80,lines:["AdaPenyu mobile","Add information","Match or add a turtle"],emphasis:!0})}
        ${W({cx:321,cy:286,w:196,lines:["Import photos to Mac"]})}
        ${W({cx:916,cy:286,w:210,lines:["Scientist recheck"]})}
        ${W({cx:321,cy:370,w:196,h:58,lines:["Log conditions","and match turtles"]})}
        ${W({cx:916,cy:370,w:210,h:52,lines:["Export data"],emphasis:!0})}
        ${W({cx:808,cy:476,w:168,h:54,lines:["External API","(optional)"],dashed:!0})}
        ${W({cx:1024,cy:476,w:168,h:54,lines:["CSV export","AdaPenyu macOS"]})}
      </svg>
    </div>
  </figure>`}const le=`
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,ms="/assets/adapenyu-hero-mac-B0JPar8M.webp",bs="/assets/adapenyu-hero-phone-lOIHyRYC.webp",vs="/assets/adapenyu-photograph-DnbgUZoS.mp4",ys="/assets/adapenyu-photograph-Cj2XQpYw.jpg",ws="/assets/adapenyu-match-BfywYgj4.mp4",fs="/assets/adapenyu-match-qfijm1w6.jpg",_s="/assets/adapenyu-sighting-CYepLQ2i.mp4",ks="/assets/adapenyu-sighting-Ds5QA74C.jpg",$s="/assets/adapenyu-map-CiqGzlQB.png",xs="/assets/adapenyu-filter-CsUYaqJU.png",Ss="/assets/adapenyu-detail-CZMN3y4i.png",Cs="https://apps.apple.com/id/app/adapenyu/id6804198634",Bs="https://www.adapenyu.com",As=[{outlet:"detikINET",url:"https://inet.detik.com/cyberlife/d-8778572/keren-anak-muda-ri-bikin-face-id-untuk-identifikasi-penyu"},{outlet:"kumparanTECH",url:"https://kumparan.com/kumparantekno/apple-developer-academy-dan-institute-cetak-840-talenta-digital-berkualitas-28gDMfQtxPL"},{outlet:"Suara Garut",url:"https://suaragarut.id/anak-muda-kembangkan-adapenyu"}],ce='target="_blank" rel="noopener noreferrer"';function Ps(){return`
    <article class="bocil-case adapenyu-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media adapenyu-hero-media">
          <div class="adapenyu-hero-devices">
            <img class="adapenyu-hero-mac" src="${ms}" alt="AdaPenyu macOS dashboard showing observed turtles, sightings over time, a map of sighting locations, and recent sightings" />
            <img class="adapenyu-hero-phone" src="${bs}" alt="AdaPenyu iOS app identifying a sea turtle from a photo" />
          </div>
        </div>
        <div class="bocil-overview">
          <div class="adapenyu-title-row">
            <h1>AdaPenyu <span class="adapenyu-wip">(in progress)</span></h1>
            <a class="adapenyu-status" href="${Cs}" ${ce}>Live on the App Store ${le}</a>
          </div>
          <p class="bocil-deck"><span>Connecting rangers and marine scientists through sea</span> <span>turtle reidentification and shared sighting records.</span></p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>Working with Bali Sea Turtle Society, my team and I developed AdaPenyu, a conservation tool connecting field observations with long-term research. As the team’s product designer and developer, I helped shape the experience across iOS, macOS, and web, enabling rangers to photograph turtles, review potential matches, and log sightings while giving scientists a way to revisit and manage records over time.</p>
              <div class="bocil-briefs">
                <div><h2>Website</h2>
                  <ul class="adapenyu-links">
                    <li><a href="${Bs}" ${ce}><span>adapenyu.com</span>${le}</a></li>
                  </ul>
                </div>
                <div><h2>Featured in</h2>
                  <ul class="adapenyu-links">
                    ${As.map(({outlet:s,url:a})=>`<li><a href="${a}" ${ce}><span>${s}</span>${le}</a></li>`).join("")}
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
        <div class="bocil-shell">${us()}</div>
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
              <video autoplay muted loop playsinline preload="auto" poster="${ys}" aria-label="AdaPenyu camera guiding a ranger to photograph the left and right side of a sea turtle’s head"><source src="${vs}" type="video/mp4" /></video>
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
              <video data-video-key="match" autoplay muted loop playsinline preload="metadata" poster="${fs}" aria-label="AdaPenyu possible matches: comparing facial scale patterns before confirming a turtle’s identity"><source src="${ws}" type="video/mp4" /></video>
              <video data-video-key="sighting" hidden autoplay muted loop playsinline preload="metadata" poster="${ks}" aria-label="AdaPenyu log sighting form: location, behavior, tags, measurements, and body condition"><source src="${_s}" type="video/mp4" /></video>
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
          <figure class="adapenyu-maps-side"><img class="adapenyu-maps-filter" src="${xs}" alt="Sort and filter sheet with unknown turtles, sorting, and activity on land and underwater" /></figure>
          <figure class="adapenyu-maps-main">
            <img class="adapenyu-maps-map" src="${$s}" alt="AdaPenyu map of Kuta beach showing turtle sighting pins, a date filter, and a selected sighting card" />
            <img class="adapenyu-maps-detail" src="${Ss}" alt="Sighting detail sheet for Adelotte with photo, date, time, location, coordinates, behavior, and notes" />
          </figure>
        </div>
      </section>

      <section class="bocil-dark bocil-feature adapenyu-soon">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Coming soon<br /><span>The macOS side</span></h2>
          <p>AdaPenyu is still taking shape. The macOS dashboard, where scientists review and export records, and the final product walkthrough are being documented and will land here soon.</p>
        </div>
        <div class="bocil-shell">
          <div class="adapenyu-soon-panel" role="img" aria-label="macOS dashboard preview, in progress">
            <div class="adapenyu-soon-window" aria-hidden="true">
              <div class="adapenyu-soon-bar"><i></i><i></i><i></i></div>
              <div class="adapenyu-soon-body">
                <div class="adapenyu-soon-side"><b></b><b></b><b></b><b></b></div>
                <div class="adapenyu-soon-main"><b></b><b></b><b></b></div>
              </div>
            </div>
            <span class="adapenyu-soon-chip">macOS preview · in progress</span>
          </div>
        </div>
      </section>
    </article>
    ${J("adapenyu")}
    ${N()}`}const Ts="/assets/sustainopia-communal-B8VwNRr5.png",Es="/assets/sustainopia-picnic-Bi48C5Gs.png",Ls="/assets/sustainopia-pet-qXH5_Nxe.png",Ds="/assets/sustainopia-birdeye-U55hHNZT.png",js="/assets/sustainopia-title-BlCZlE2X.png",Ms="/assets/sustainopia-hero-C8-UpBDy.png",Is="/assets/sustainopia-header-top-view-BrwGWYkG.png",zs="/assets/sustainopia-site-plan-B7mkyY08.png",qs="/assets/sustainopia-challenge-1-C2Ya16jg.png",Rs="/assets/sustainopia-challenge-2-BqfA-xFQ.png",Fs="/assets/sustainopia-challenge-3-CxKvQr-v.png",Hs="/assets/sustainopia-challenge-4-TEDcQ9KV.png",Os="/assets/sustainopia-concept-1-D_uDiaHC.png",Gs="/assets/sustainopia-concept-2-BzYtPmpp.png",Ys="/assets/sustainopia-concept-3-Cp9MD3E_.png",Vs="/assets/sustainopia-strategy-1-8-h7c8K5.png",Ws="/assets/sustainopia-strategy-2-D3lZ0c54.png",Us="/assets/sustainopia-strategy-3-B2JWUg7T.png",Ns="/assets/sustainopia-strategy-4-CSua5LLa.png",Ks="/assets/sustainopia-strategy-5-DxwkmFJ4.png",Qs="/assets/sustainopia-strategy-6-BlFbpiGN.png",Xs="/assets/sustainopia-final-site-plan-CKm_sCBG.png",Js="/assets/sustainopia-drawing-1-CNRsQfWQ.png",Zs="/assets/sustainopia-drawing-2-uN5p68iD.png",ea="/assets/sustainopia-drawing-3-B6hoFR86.png",ta="/assets/sustainopia-drawing-4-CM7vSdPH.png";function sa(){const s=[[Js,"01 — Rainwater Harvesting + Pond Area Details"],[Zs,"02 — Vegetation and Animals Mapping"],[ea,"03 — Section 1: Cross Section"],[ta,"04 — Section 2: Longitudinal Section"]];return`
    <article class="bocil-case sustainopia-case">
      <section class="bocil-hero bocil-shell">
        <figure class="bocil-hero-media sustainopia-hero-media">
          <img src="${Is}" alt="Top view of Sustainopia’s circular public spaces, gardens, and green paths" fetchpriority="high" />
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
            <img src="${zs}" alt="Exploded site analysis showing road access, edge vegetation, and commercial and residential buildings around the site" loading="lazy" />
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
            ${[[qs,"Limited green<br />space","Buildings and roads with very little greenery"],[Rs,"Unprocessed water<br />causes mosquito","Standing water providing a breeding ground for mosquitoes"],[Fs,"Lack of<br />Social Spaces","People isolated in separate outdoor spaces"],[Hs,"Limited<br />Pet-Friendly Areas","A pet owner facing restrictions on pets in public spaces"]].map(([a,t,o],n)=>`
              <li>
                <div class="sustainopia-challenge-art"><img src="${a}" alt="${o}" loading="lazy" /></div>
                <div class="sustainopia-challenge-caption"><span>${String(n+1).padStart(2,"0")}</span><h3>${t}</h3></div>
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
            ${[[Os,"Sustainable<br />nature","A green habitat with trees, a pond, birds, and urban wildlife"],[Gs,"Sense of<br />Community","People and pets sharing an inclusive communal space"],[Ys,"Physical<br />well being","People exercising in three connected circular spaces"]].map(([a,t,o],n)=>`
              <li>
                <div class="sustainopia-concept-art"><img src="${a}" alt="${o}" loading="lazy" /></div>
                <div class="sustainopia-challenge-caption"><span>${String(n+1).padStart(2,"0")}</span><h3>${t}</h3></div>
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
            ${[[Vs,"Natural Mosquito-<br />Repellent Plants","Planting around outdoor spaces to naturally repel mosquitoes"],[Ws,"Communal<br />Area","Shaded communal seating and tables for people to gather"],[Us,"Jogging<br />Track","A tree-lined jogging route connecting outdoor activities"],[Ns,"Rainwater<br />Harvesting","Sculptural rainwater collectors connected to underground storage"],[Ks,"Pet Friendly<br />Area","An outdoor area with play equipment for pets and their owners"],[Qs,"Fitness<br />Ground","Outdoor fitness equipment and exercise areas among trees"]].map(([a,t,o])=>`
              <li>
                <div class="sustainopia-strategy-art"><img src="${a}" alt="${o}" loading="lazy" /></div>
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
            <figure class="sustainopia-plan-image"><img src="${Xs}" alt="Sustainopia final site plan with numbered locations for entrances, communal spaces, rainwater harvesting, pet areas, paths, and fitness facilities" loading="lazy" /></figure>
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
                ${s.map(([t,o])=>`<button class="sustainopia-zoom-trigger" type="button" data-zoom-src="${t}" data-zoom-label="${o}" aria-label="Enlarge ${o}"${a?' tabindex="-1"':""}><img src="${t}" alt="${a?"":o}" loading="eager" draggable="false" /></button>`).join("")}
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
              ${[[Ts,"Communal area"],[Es,"Picnic &amp; fitness area"],[Ls,"Pet park area"],[Ds,"Bird-eye view perspective"]].map(([t,o])=>`<figure>
                <button type="button" class="sustainopia-zoom-trigger" data-zoom-src="${t}" data-zoom-label="${o}" aria-label="Enlarge ${o}"${a?' tabindex="-1"':""}><img src="${t}" alt="${o}" draggable="false" /></button>
                <figcaption>${o}</figcaption>
              </figure>`).join("")}
            </div>`).join("")}
          </div>
        </div>
        <figure class="sustainopia-ending">
          <img class="sustainopia-ending-photo" src="${Ms}" alt="Sustainopia park aerial rendering" loading="lazy" />
          <img class="sustainopia-ending-title" src="${js}" alt="Sustainopia" loading="lazy" />
        </figure>
      </section>
      ${N()}
      <dialog class="sustainopia-lightbox" aria-label="Enlarged project image">
        <button type="button" class="sustainopia-lightbox-close" aria-label="Close enlarged image"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg></button>
        <div class="sustainopia-lightbox-scroll"><img alt="" /></div>
        <p class="sustainopia-lightbox-caption"></p>
      </dialog>
    </article>`}const aa="/assets/about-gabriella-DPTDeAYo.jpeg";function ia(){return`
    <article class="about-page" id="about" aria-labelledby="about-title">
      <section class="about-introduction about-shell">
        <div class="about-intro-grid reveal">
          <div class="about-portrait"><img src="${aa}" alt="Gabriella outdoors in Bali" width="1078" height="1438" fetchpriority="high" /></div>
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
    ${N()}`}const Z=[[0,1,0,0],[.35,1,0,0],[1.05,1.7,-.55,.36],[4.35,1.7,-.55,.36],[5.2,1.7,.22,.36],[7.05,1.7,.22,.36],[8.15,1,0,0],[8.67,1,0,0]];function oa(s){const a=Z.findIndex(h=>h[0]>s);if(a===0||a===-1)return Z[a===0?0:Z.length-1].slice(1);const t=Z[a-1],o=Z[a],n=(s-t[0])/(o[0]-t[0]),c=n*n*(3-2*n);return t.slice(1).map((h,u)=>h+(o[u+1]-h)*c)}function na(s){const a=document.querySelector("[data-bocil-preview-motion]"),t=a?.querySelector("video");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const o=a.closest(".project-visual"),n=o.querySelector(".bocil-motion-frame"),c=n?.getContext("2d");let h,u;const S=T=>{const[x,M,F]=oa(T);a.style.setProperty("--bocil-camera-zoom",x.toFixed(5)),a.style.setProperty("--bocil-camera-x",`${(M*100).toFixed(4)}%`),a.style.setProperty("--bocil-camera-y",`${(F*100).toFixed(4)}%`);const L=o.clientWidth,C=o.clientHeight,I=window.devicePixelRatio||1,H=`${T}:${L}:${C}:${I}`;if(c&&L&&C&&t.readyState>=2&&t.videoWidth&&u!==H){const D=Math.ceil(L*I),O=Math.ceil(C*I);(n.width!==D||n.height!==O)&&(n.width=D,n.height=O);const Y=L*.8,G=Y*t.videoHeight/t.videoWidth,e=Y*x,i=G*x,p=L/2+M*Y-e/2,g=C/2+F*G-i/2,b=10*x;try{c.setTransform(D/L,0,0,O/C,0,0),c.clearRect(0,0,L,C),c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.save(),c.beginPath(),c.moveTo(p+b,g),c.arcTo(p+e,g,p+e,g+i,b),c.arcTo(p+e,g+i,p,g+i,b),c.arcTo(p,g+i,p,g,b),c.arcTo(p,g,p+e,g,b),c.closePath(),c.clip(),c.drawImage(t,p,g,e,i),c.restore(),o.classList.add("has-motion-frame"),u=H}catch{c.restore(),o.classList.remove("has-motion-frame")}}},k=()=>{h=void 0,!s.aborted&&(S(t.currentTime),!t.paused&&!t.ended&&(h=requestAnimationFrame(k)))},_=()=>S(t.currentTime),P=()=>{!h&&!s.aborted&&(h=requestAnimationFrame(k))};t.addEventListener("seeked",_,{signal:s}),t.addEventListener("loadeddata",_,{signal:s}),t.addEventListener("playing",P,{signal:s}),window.addEventListener("resize",_,{passive:!0,signal:s}),P(),s.addEventListener("abort",()=>{cancelAnimationFrame(h)},{once:!0}),_()}const ae=s=>s*s*(3-2*s);function ra(s,a){const t=s.findIndex(h=>h[0]>a);if(t===0)return s[0].slice(1);if(t===-1)return s[s.length-1].slice(1);const o=s[t-1],n=s[t],c=ae((a-o[0])/(n[0]-o[0]));return o.slice(1).map((h,u)=>h+(n[u+1]-h)*c)}function la([s,a,t],o){if(o<s||o>t)return null;if(o<a){const c=o-s,h=Math.min(1,c/.2),u=1+.14*Math.sin(Math.PI*Math.min(1,c/(a-s)));return{scale:(.6+.4*ae(h))*u,opacity:h,ripple:0,rippleOpacity:0}}const n=Math.min(1,(o-a)/(t-a));return{scale:1-.22*Math.sin(Math.PI*Math.min(1,n*2)),opacity:1-ae(n),ripple:1+1.1*ae(n),rippleOpacity:.9*(1-n)}}function ca(s){const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.querySelectorAll("[data-camera-keys]").forEach(t=>{const o=t.querySelector("video");if(!o)return;let n;try{n=JSON.parse(t.dataset.cameraKeys)}catch(_){console.warn("Invalid data-camera-keys",_);return}const c=[...t.querySelectorAll("[data-tap]")].map(_=>({el:_,times:_.dataset.tap.split(",").map(Number)}));let h;const u=()=>{const _=o.currentTime;if(!a){const[P,T]=ra(n,_),x=Math.min(1,Math.max(0,P-1)/.5),M=-(T-.5)*t.offsetHeight*P*x;t.style.transform=`translateY(${M.toFixed(2)}px) scale(${P.toFixed(4)})`}c.forEach(({el:P,times:T})=>{const x=la(T,_);P.style.opacity=x?x.opacity.toFixed(3):"0",x&&(P.style.setProperty("--tap-scale",x.scale.toFixed(4)),P.style.setProperty("--ripple-scale",x.ripple.toFixed(4)),P.style.setProperty("--ripple-opacity",x.rippleOpacity.toFixed(3)))})},S=()=>{h=void 0,!s.aborted&&(u(),!o.paused&&!o.ended&&(h=requestAnimationFrame(S)))},k=()=>{!h&&!s.aborted&&(h=requestAnimationFrame(S))};o.addEventListener("playing",k,{signal:s}),o.addEventListener("seeked",u,{signal:s}),window.addEventListener("resize",u,{passive:!0,signal:s}),s.addEventListener("abort",()=>cancelAnimationFrame(h),{once:!0}),u(),k()})}function pa(s){document.querySelectorAll("[data-video-switch]").forEach(a=>{const t=[...a.querySelectorAll("[data-video-target]")],o=[...a.querySelectorAll("video[data-video-key]")],n=[...a.querySelectorAll("[data-video-copy]")];t.forEach(c=>c.addEventListener("click",()=>{const h=c.dataset.videoTarget;t.forEach(u=>u.setAttribute("aria-selected",String(u===c))),n.forEach(u=>{u.hidden=u.dataset.videoCopy!==h}),o.forEach(u=>{const S=u.dataset.videoKey===h;S!==!u.hidden&&(u.hidden=!S,S?(u.currentTime=0,u.readyState>=2&&u.play().catch(()=>{})):u.pause())})},{signal:s}))})}let U;function da(s="home"){U?.abort(),U=new AbortController,na(U.signal),ca(U.signal),pa(U.signal),document.querySelectorAll("video[data-playback-rate]").forEach(l=>{const r=Number(l.dataset.playbackRate);Number.isFinite(r)&&r>0&&(l.defaultPlaybackRate=r,l.playbackRate=r)}),document.querySelectorAll("[data-header-head-cycle]").forEach(l=>{const r=U.signal,y={left:l.dataset.headRight,middle:l.dataset.headMiddle,right:l.dataset.headLeft};let v="middle";const f=m=>{v===m&&l.getAttribute("src")===y[m]||(v=m,l.src=y[m])};f("middle"),Object.values(y).forEach(m=>{const w=new Image;w.src=m,w.decode().catch(()=>{})}),window.addEventListener("pointermove",m=>{if(m.pointerType==="touch")return;const w=l.getBoundingClientRect();if(w.bottom<0||w.top>window.innerHeight)return;const d=w.left+w.width*.433,$=w.width*.055;f(m.clientX<d-$?"left":m.clientX>d+$?"right":"middle")},{passive:!0,signal:r}),document.documentElement.addEventListener("pointerleave",()=>f("middle"),{signal:r}),window.addEventListener("blur",()=>f("middle"),{signal:r})});const a=document.querySelector("[data-header]"),t=document.querySelector(".menu-button"),o=document.querySelector(".main-nav");t?.addEventListener("click",()=>{const l=a.classList.toggle("menu-open");t.setAttribute("aria-expanded",String(l)),t.querySelector(".menu-glyph").textContent=l?"−":"+"});const n=[...o?.querySelectorAll("a")??[]],c=l=>{n.forEach(r=>{const y=r===l;r.classList.toggle("is-active",y),y?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})},h=["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(s)?"work":s;c(n.find(l=>l.dataset.route===h)),n.forEach(l=>l.addEventListener("click",()=>{c(l),a.classList.remove("menu-open"),t.setAttribute("aria-expanded","false"),t.querySelector(".menu-glyph").textContent="+"}));const u=new IntersectionObserver(l=>{l.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-visible"),u.unobserve(r.target))})},{threshold:.12});document.querySelectorAll(".reveal").forEach(l=>u.observe(l));const S=document.querySelector("[data-year]");S&&(S.textContent=new Date().getFullYear());const k=document.querySelector("[data-loop-gallery]"),_=[...document.querySelectorAll("[data-loop-panel]")];let P=0,T=0,x;const M=()=>{P+=(T-P)*.12,_.forEach((l,r)=>{const y=((r-P)%_.length+_.length)%_.length;l.style.setProperty("--slot",y.toFixed(3)),l.style.zIndex=String(Math.round((_.length-y)*10))}),Math.abs(T-P)>.001&&(x=requestAnimationFrame(M))},F=l=>{T+=l,cancelAnimationFrame(x),x=requestAnimationFrame(M)};if(k){const l=k.querySelector("[data-gallery-title]"),r=k.querySelector("[data-gallery-chips]"),y=d=>{l&&(l.textContent=d.dataset.projectTitle),r&&(r.innerHTML=d.dataset.projectTags.split("|").map($=>`<span>${$}</span>`).join(""),r.classList.add("is-visible"))},v=()=>{l&&(l.textContent=l.dataset.defaultTitle),r&&(r.classList.remove("is-visible"),r.innerHTML="")};let f=null;const m=d=>{f!==d&&(f?.classList.remove("is-hovered"),f=d,f?.classList.add("is-hovered"),f?y(f):v())};k.addEventListener("pointermove",d=>{const $=_.map(B=>({panel:B,rect:B.getBoundingClientRect()})).filter(({rect:B})=>d.clientX>=B.left&&d.clientX<=B.right&&d.clientY>=B.top&&d.clientY<=B.bottom).sort((B,R)=>d.clientY-B.rect.top-(d.clientY-R.rect.top));m($[0]?.panel??null)}),k.addEventListener("pointerleave",()=>m(null)),_.forEach(d=>{d.addEventListener("focus",()=>m(d)),d.addEventListener("blur",()=>m(null))}),k.addEventListener("wheel",d=>{d.preventDefault(),m(null),F(d.deltaY*.0032)},{passive:!1});let w=0;k.addEventListener("touchstart",d=>{m(null),w=d.touches[0].clientY},{passive:!0}),k.addEventListener("touchmove",d=>{const $=d.touches[0].clientY;F((w-$)*.012),w=$},{passive:!0}),k.addEventListener("keydown",d=>{["ArrowDown","ArrowRight"].includes(d.key)&&F(.8),["ArrowUp","ArrowLeft"].includes(d.key)&&F(-.8)}),M()}const L=document.querySelector("[data-keychain-scene]"),C=document.querySelector("[data-keychain-object]");if(L&&C){const l=[...C.querySelectorAll("[data-keychain-card]")];let r=null;const y=v=>{if(r===v)return;r=v;const f=v?Number(v.dataset.cardIndex):null;l.forEach((m,w)=>{if(m.classList.toggle("is-active",m===v),!v){["--live-angle","--live-shift","--live-y","--live-z"].forEach($=>m.style.removeProperty($)),m.style.zIndex="";return}const d=w-f;m.style.setProperty("--live-angle",`${d*11}deg`),m.style.setProperty("--live-shift",`${d*9}px`),m.style.setProperty("--live-y",m===v?"-10px":`${Math.abs(d)*3}px`),m.style.setProperty("--live-z",m===v?"85px":`${-Math.abs(d)*12}px`),m.style.zIndex=m===v?"45":String(20-Math.abs(d))})};L.addEventListener("pointermove",v=>{const f=L.getBoundingClientRect(),m=(v.clientX-f.left)/f.width-.5,w=(v.clientY-f.top)/f.height-.5;C.style.setProperty("--key-rx",`${w*-7}deg`),C.style.setProperty("--key-ry",`${m*9}deg`);const d=document.elementFromPoint(v.clientX,v.clientY)?.closest("[data-keychain-card]");d&&C.contains(d)&&y(d)}),L.addEventListener("pointerleave",()=>{C.style.setProperty("--key-rx","0deg"),C.style.setProperty("--key-ry","0deg"),y(null)}),l.forEach(v=>{v.addEventListener("focus",()=>y(v)),v.addEventListener("blur",()=>y(null))})}const I=document.querySelector("[data-paper-deck]"),H=[...document.querySelectorAll("[data-paper-sheet]")];let D;const O=()=>{const l=window.innerHeight,r=I?.getBoundingClientRect(),y=Math.max(1,(I?.offsetHeight??l)-l),v=Math.max(0,Math.min(1,-(r?.top??0)/y)),f=Math.max(l*.95,760);H.forEach((m,w)=>{const d=w===0?1:Math.max(0,Math.min(1,v*(H.length-1)-(w-1))),$=1-Math.pow(1-d,3),B=w%2?1:-1;m.style.setProperty("--paper-y",`${(1-$)*f}px`),m.style.setProperty("--paper-turn",`${(1-$)*B*1.1}deg`),m.style.zIndex=String(w+2)}),D=void 0},Y=()=>{D||(D=requestAnimationFrame(O))};I&&H.length&&(O(),window.addEventListener("scroll",Y,{passive:!0}),window.addEventListener("resize",Y,{passive:!0})),window.__pencilTrailAbort?.abort();const G=document.querySelector("[data-pencil-trail]"),e=window.matchMedia("(hover: hover) and (pointer: fine)").matches,i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(G&&e&&!i){const l=G.getContext("2d"),r=[],y=new AbortController;window.__pencilTrailAbort=y;let v;const f=()=>{const $=Math.min(window.devicePixelRatio||1,2);G.width=Math.round(window.innerWidth*$),G.height=Math.round(window.innerHeight*$),l.setTransform($,0,0,$,0,0)},m=480,w=$=>{for(l.clearRect(0,0,window.innerWidth,window.innerHeight),l.lineCap="round",l.lineJoin="round";r.length&&$-r[0].born>=m;)r.shift();for(let B=1;B<r.length;B+=1){const R=r[B-1],A=r[B],V=r[B+1],Q=B===1?R:{x:(R.x+A.x)/2,y:(R.y+A.y)/2},te=V?{x:(A.x+V.x)/2,y:(A.y+V.y)/2}:A,oe=Math.max(0,1-($-R.born)/m);l.strokeStyle=`rgba(255,255,255,${oe*.7})`,l.lineWidth=.72+oe*.38,l.beginPath(),l.moveTo(Q.x,Q.y),l.quadraticCurveTo(A.x,A.y,te.x,te.y),l.stroke(),l.strokeStyle=`rgba(255,255,255,${oe*.22})`,l.lineWidth=.45,l.beginPath(),l.moveTo(Q.x+.5,Q.y-.5),l.quadraticCurveTo(A.x+.5,A.y-.5,te.x+.5,te.y-.5),l.stroke()}r.length?v=requestAnimationFrame(w):v=void 0};document.addEventListener("pointermove",$=>{if($.pointerType==="touch")return;const B=$.getCoalescedEvents?.(),R=performance.now();for(const A of B?.length?B:[$]){const V=r.at(-1);V&&Math.hypot(A.clientX-V.x,A.clientY-V.y)<.5||r.push({x:A.clientX,y:A.clientY,born:R})}r.length>512&&r.splice(0,r.length-512),r.length&&!v&&(v=requestAnimationFrame(w))},{passive:!0,signal:y.signal});const d=()=>{cancelAnimationFrame(v),v=void 0,r.length=0,l.clearRect(0,0,window.innerWidth,window.innerHeight)};y.signal.addEventListener("abort",d,{once:!0}),document.documentElement.addEventListener("pointerleave",d,{signal:y.signal}),window.addEventListener("blur",d,{signal:y.signal}),window.addEventListener("resize",f,{passive:!0,signal:y.signal}),f()}const p=a.querySelector(".brand"),g=document.querySelector(".bocil-case .bocil-hero"),b=document.querySelector(".typelab-compose-media"),j=document.querySelector(".texture"),z=()=>{a.classList.toggle("is-scrolled",window.scrollY>30);const l=!!(g&&g.getBoundingClientRect().bottom<=a.getBoundingClientRect().bottom);if(p.classList.toggle("is-project-back",l),p.setAttribute("aria-label",l?"Back to Work":"Go to work"),b&&j){const r=b.getBoundingClientRect(),y=b.querySelector(".typelab-compose-style"),v=Math.min(r.top,y?.getBoundingClientRect().top??r.top),f=m=>Math.max(0,Math.min(window.innerHeight,m));j.style.setProperty("--compose-texture-top",`${f(v)}px`),j.style.setProperty("--compose-texture-bottom",`${f(r.bottom)}px`)}};window.addEventListener("scroll",z,{passive:!0,signal:U.signal}),window.addEventListener("resize",z,{passive:!0,signal:U.signal}),z();const K=[...document.querySelectorAll(".sustainopia-drawings-track, .sustainopia-render-track")],q=U.signal;K.forEach(l=>{const r=l.parentElement,y=l.classList.contains("sustainopia-drawings-track")?150:120;let v=0,f,m,w=!1,d=!1;const $=()=>{d||(w=!0)},B=()=>{w=!1,d=!1};r.addEventListener("pointerenter",$,{signal:q}),r.addEventListener("pointerleave",B,{signal:q}),r.addEventListener("pointermove",()=>{d=!1,w=!0},{signal:q}),r.addEventListener("keydown",A=>{A.key==="Tab"&&(w=!0)},{signal:q}),r.addEventListener("focusout",A=>{r.contains(A.relatedTarget)||B()},{signal:q}),r.addEventListener("galleryresume",()=>{w=!1,d=!0,r.scrollLeft=0},{signal:q});const R=A=>{const V=f===void 0?0:Math.min((A-f)/1e3,.05);if(f=A,!w&&!document.body.classList.contains("sustainopia-modal-open")){const Q=l.firstElementChild.getBoundingClientRect().width;Q>0&&(v=(v+V*y)%Q),l.style.setProperty("--gallery-offset",`${-v}px`)}m=requestAnimationFrame(R)};m=requestAnimationFrame(R),q.addEventListener("abort",()=>cancelAnimationFrame(m),{once:!0})});const E=document.querySelector(".sustainopia-lightbox");if(E){let l;document.querySelectorAll(".sustainopia-zoom-trigger").forEach(r=>{r.addEventListener("click",()=>{l=r,E.classList.toggle("is-render",!!r.closest(".sustainopia-render-window"));const y=E.querySelector("img");y.src=r.dataset.zoomSrc,y.alt=r.dataset.zoomLabel,E.querySelector(".sustainopia-lightbox-caption").textContent=r.dataset.zoomLabel,E.querySelector(".sustainopia-lightbox-scroll").scrollTo(0,0),E.classList.remove("is-zoomed"),E.showModal(),document.body.classList.add("sustainopia-modal-open")})}),E.querySelector(".sustainopia-lightbox-close").addEventListener("click",()=>E.close()),E.addEventListener("click",r=>{r.target===E&&E.close()}),E.querySelector("img").addEventListener("click",()=>E.classList.toggle("is-zoomed")),E.addEventListener("close",()=>{document.body.classList.remove("sustainopia-modal-open");const r=l?.closest(".sustainopia-drawings-window, .sustainopia-render-window"),y=()=>{const v=document.activeElement;(r?.contains(v)||v===r)&&v.blur()};y(),requestAnimationFrame(y),r?.dispatchEvent(new Event("galleryresume"))})}}const ha="/assets/about-gabriella-DPTDeAYo.jpeg",ga="/assets/adapenyu-cover-cam-DO1FXW2V.webp",ua="/assets/adapenyu-cover-map-Ce2-SINH.webp",ma="/assets/adapenyu-detail-CZMN3y4i.png",ba="/assets/adapenyu-filter-CsUYaqJU.png",va="/assets/adapenyu-hero-mac-B0JPar8M.webp",ya="/assets/adapenyu-hero-phone-lOIHyRYC.webp",wa="/assets/adapenyu-map-CiqGzlQB.png",fa="/assets/adapenyu-match-BfywYgj4.mp4",_a="/assets/adapenyu-photograph-DnbgUZoS.mp4",ka="/assets/adapenyu-sighting-CYepLQ2i.mp4",$a="/assets/bocil-beach-night-DjQg919q.jpg",xa="/assets/bocil-calendar-C1sdgfqM.mp4",Sa="/assets/bocil-focus-blurry-DOryg3wu.png",Ca="/assets/bocil-header-DluoAKXD.png",Ba="/assets/bocil-history-BdtmNIuU.mp4",Aa="/assets/bocil-home-screen-Drny_6mM.mp4",Pa="/assets/bocil-homepage-BpmftuHf.png",Ta="/assets/bocil-notification-D4vzl0MM.png",Ea="/assets/bocil-solution-robot-CKRyj0qD.mp4",La="/assets/bocil-timer-D1rEnOip.png",Da="/assets/brewtime-custom-recipe-kQXP5dBu.mp4",ja="/assets/brewtime-edit-BnEzW-M7.png",Ma="/assets/brewtime-final-background-KwLpDzi5.png",Ia="/assets/brewtime-final-wallpaper-DS0R5krL.jpg",za="/assets/brewtime-home-timer-CFYkQiFd.mp4",qa="/assets/brewtime-list-BqYdrzOP.png",Ra="/assets/brewtime-prototype-DbxP79uu.png",Fa="/assets/brewtime-recipe-bottom-reference-BGoThO9W.png",Ha="/assets/brewtime-recipe-menu-BDC5Tnzv.png",Oa="/assets/brewtime-timer-Bodybwni.mp4",Ga="/assets/brewtime-timer-BdLNZY1J.png",Ya="/assets/grab-card-1-DZK0YQ_q.png",Va="/assets/grab-card-2-CHE_D2iS.png",Wa="/assets/grab-card-3-BfOkbL94.png",Ua="/assets/grab-card-4-BH3NsDgJ.png",Na="/assets/grab-card-5-C6ELJf2V.png",Ka="/assets/grab-comms-1-DQ2Ak-J4.png",Qa="/assets/grab-comms-2-Ci5olkYB.png",Xa="/assets/grab-comms-3-JRb2oaFG.png",Ja="/assets/grab-comms-4-Ci9lNdHD.png",Za="/assets/grab-poster-1-BJPzq6wr.png",ei="/assets/grab-poster-2-NfOcc-OH.png",ti="/assets/grabmerchant-app-icon-jEvE1AIE.png",si="/assets/high-hopes-character-arm-ByqoSsDR.png",ai="/assets/high-hopes-character-hand-BJVudU66.png",ii="/assets/high-hopes-character-handsUp-CTks02de.png",oi="/assets/high-hopes-character-headLeft-THQ6TuR9.png",ni="/assets/high-hopes-character-headRight-NKbeTAlz.png",ri="/assets/high-hopes-character-headStraight-BsDYcu9X.png",li="/assets/high-hopes-character-hold-oegoJus5.png",ci="/assets/high-hopes-character-jump-CY8A15ZE.png",pi="/assets/high-hopes-character-right-D4izFGt_.png",di="/assets/high-hopes-character-sit-C4qUvTsn.png",hi="/assets/high-hopes-cliff1-Y1TVFThG.png",gi="/assets/high-hopes-cliff2-DrbCC9wr.png",ui="/assets/high-hopes-cliff3-DcT0s5Hu.png",mi="/assets/high-hopes-control-poster-UdTlb_Lk.png",bi="/assets/high-hopes-controls-CLn26D1d.mp4",vi="/assets/high-hopes-cover-hover-DKkNKrxw.png",yi="/assets/high-hopes-end-story-Bng7T_0N.png",wi="/assets/high-hopes-env-branch1-DxlfxKWM.png",fi="/assets/high-hopes-env-branch2-BtqraLFS.png",_i="/assets/high-hopes-env-branch3-CCOzyVuR.png",ki="/assets/high-hopes-env-crack1-BeYEo9-6.png",$i="/assets/high-hopes-env-crack2-CkBEhxxL.png",xi="/assets/high-hopes-env-crack3-VBr3VQFS.png",Si="/assets/high-hopes-env-leaves1-nWXf9u9s.png",Ci="/assets/high-hopes-env-leaves2-BWlPZsGm.png",Bi="/assets/high-hopes-env-leaves3-CFJYYn_X.png",Ai="/assets/high-hopes-env-leaves4-55rQaOjU.png",Pi="/assets/high-hopes-env-rope1--3upIkCj.png",Ti="/assets/high-hopes-env-rope2-B9AdsMRl.png",Ei="/assets/high-hopes-env-rope3-BoC2RPRV.png",Li="/assets/high-hopes-env-ropestone-DL5r0c43.png",Di="/assets/high-hopes-env-tree-tS1TJv_2.png",ji="/assets/high-hopes-final-forest-CzHurWv7.png",Mi="/assets/high-hopes-fire-background-DKgTnc0q.png",Ii="/assets/high-hopes-fire-scene-CAOBBFV2.png",zi="/assets/high-hopes-fire-ClJqeZw_.webp",qi="/assets/high-hopes-grass1-SYiW-Azg.png",Ri="/assets/high-hopes-grass2-Bt9k3yjs.png",Fi="/assets/high-hopes-grass3-BUP4k9KB.png",Hi="/assets/high-hopes-grass4-DF5Keef3.png",Oi="/assets/high-hopes-grass5-Bo_t8ckK.png",Gi="/assets/high-hopes-ground-Csy35h5a.png",Yi="/assets/high-hopes-header-left-S0S1xR5d.png",Vi="/assets/high-hopes-header-middle-CIynMj9Z.png",Wi="/assets/high-hopes-header-right-DpROh7FD.png",Ui="/assets/high-hopes-helicopter-sky-Buc93Xtg.png",Ni="/assets/high-hopes-helicopter-CNhFGs8a.gif",Ki="/assets/high-hopes-home-screen-X5OKEApP.png",Qi="/assets/high-hopes-homepage-left-BMaBYnxb.png",Xi="/assets/high-hopes-homepage-right-PdWiy8Tq.png",Ji="/assets/high-hopes-monkey-reference-BQI4xMtd.png",Zi="/assets/high-hopes-moss-bottom-BfzMj-i3.png",eo="/assets/high-hopes-moss-top-D_c17ovh.png",to="/assets/high-hopes-moss-NLpuzvkE.png",so="/assets/high-hopes-opening-story-CmNuFK_O.png",ao="/assets/high-hopes-scene-1-BdsD9ZWU.png",io="/assets/high-hopes-scene-1-DEtzidTy.webp",oo="/assets/high-hopes-scene-2-B-1PBxh5.png",no="/assets/high-hopes-scene-2-0mXuk4cg.webp",ro="/assets/high-hopes-scene-3-DjE2Rro9.png",lo="/assets/high-hopes-scene-3-CUYCWvWQ.webp",co="/assets/high-hopes-sky1-Cvq9Gmko.png",po="/assets/high-hopes-sky2-W0SCk3mY.png",ho="/assets/high-hopes-stone1-BPYvk5l8.png",go="/assets/high-hopes-stone2-yPjt3c05.png",uo="/assets/high-hopes-stone3-ZCSvx2Pj.png",mo="/assets/high-hopes-tribute-D8a1G7PO.png",bo="/assets/high-hopes-wood-texture-DxupXKXK.jpg",vo="/assets/adapenyu-match-qfijm1w6.jpg",yo="/assets/adapenyu-photograph-Cj2XQpYw.jpg",wo="/assets/adapenyu-sighting-Ds5QA74C.jpg",fo="/assets/bocil-calendar-7Zn9sGDT.jpg",_o="/assets/bocil-history-C1kwyaDY.jpg",ko="/assets/bocil-home-screen-DGEQ0Pqi.jpg",$o="/assets/bocil-solution-robot-Cue7tVoS.jpg",xo="/assets/brewtime-custom-recipe-7cuEkAOw.jpg",So="/assets/brewtime-home-timer-DcwOlNVX.jpg",Co="/assets/brewtime-timer-Ckh-OQko.jpg",Bo="/assets/high-hopes-controls-sCrD4RaM.jpg",Ao="/assets/typelab-canvas-clean-ClltznX_.jpg",Po="/assets/typelab-system-clean-CjqvAsQw.jpg",To="/assets/brewtime-final-wallpaper-DxlsjQ-r.webp",Eo="/assets/brewtime-recipe-bottom-reference-BXzhpRgG.webp",Lo="/assets/grab-card-1-Dvnrhpn0.webp",Do="/assets/grab-card-2-BMw0WNAt.webp",jo="/assets/high-hopes-homepage-left-BNXgPujM.webp",Mo="/assets/high-hopes-homepage-right-fcBi0nrE.webp",Io="/assets/sustainopia-cover-BScOqfuZ.webp",zo="/assets/sustainopia-birdeye-U55hHNZT.png",qo="/assets/sustainopia-challenge-1-C2Ya16jg.png",Ro="/assets/sustainopia-challenge-2-BqfA-xFQ.png",Fo="/assets/sustainopia-challenge-3-CxKvQr-v.png",Ho="/assets/sustainopia-challenge-4-TEDcQ9KV.png",Oo="/assets/sustainopia-communal-B8VwNRr5.png",Go="/assets/sustainopia-concept-1-D_uDiaHC.png",Yo="/assets/sustainopia-concept-2-BzYtPmpp.png",Vo="/assets/sustainopia-concept-3-Cp9MD3E_.png",Wo="/assets/sustainopia-cover-BNoD2a8C.png",Uo="/assets/sustainopia-drawing-1-CNRsQfWQ.png",No="/assets/sustainopia-drawing-2-uN5p68iD.png",Ko="/assets/sustainopia-drawing-3-B6hoFR86.png",Qo="/assets/sustainopia-drawing-4-CM7vSdPH.png",Xo="/assets/sustainopia-final-site-plan-CKm_sCBG.png",Jo="/assets/sustainopia-header-top-view-BrwGWYkG.png",Zo="/assets/sustainopia-hero-C8-UpBDy.png",en="/assets/sustainopia-pet-qXH5_Nxe.png",tn="/assets/sustainopia-picnic-Bi48C5Gs.png",sn="/assets/sustainopia-site-plan-B7mkyY08.png",an="/assets/sustainopia-strategy-1-8-h7c8K5.png",on="/assets/sustainopia-strategy-2-D3lZ0c54.png",nn="/assets/sustainopia-strategy-3-B2JWUg7T.png",rn="/assets/sustainopia-strategy-4-CSua5LLa.png",ln="/assets/sustainopia-strategy-5-DxwkmFJ4.png",cn="/assets/sustainopia-strategy-6-BlFbpiGN.png",pn="/assets/sustainopia-title-BlCZlE2X.png",dn="/assets/textureee-B0DDRNVG.png",hn="/assets/torn-paper-BWaTL-dw.png",gn="/assets/typelab-canvas-clean-CmtsmiEn.mp4",un="/assets/typelab-compose-guidelines-jE7D_rcj.png",mn="/assets/typelab-compose-style-B1TuQ9_k.png",bn="/assets/typelab-compose-B5ylhK3u.png",vn="/assets/typelab-final-mockup-composited-DTaKMWwd.png",yn="/assets/typelab-final-mockup-expanded-Lxcvmurg.png",wn="/assets/typelab-final-screen-original-DruC6snx.png",fn="/assets/typelab-prototype-coding-B8oBNLBW.png",_n="/assets/typelab-system-clean-BgYkVVjA.mp4",kn="/assets/typelab-system-compare-BIkm5fJj.png",$n="/assets/typelab-system-preview-ssFIE1uV.png",xn={"adapenyu-match.mp4":{width:1440,height:2698,poster:"posters/adapenyu-match.jpg"},"adapenyu-photograph.mp4":{width:1440,height:2698,poster:"posters/adapenyu-photograph.jpg"},"adapenyu-sighting.mp4":{width:1440,height:2698,poster:"posters/adapenyu-sighting.jpg"},"bocil-calendar.mp4":{width:2218,height:1392,poster:"posters/bocil-calendar.jpg"},"bocil-history.mp4":{width:2218,height:1384,poster:"posters/bocil-history.jpg"},"bocil-home-screen.mp4":{width:2218,height:1392,poster:"posters/bocil-home-screen.jpg"},"bocil-solution-robot.mp4":{width:1920,height:1080,poster:"posters/bocil-solution-robot.jpg"},"brewtime-custom-recipe.mp4":{width:1440,height:2698,poster:"posters/brewtime-custom-recipe.jpg"},"brewtime-home-timer.mp4":{width:1440,height:2698,poster:"posters/brewtime-home-timer.jpg"},"brewtime-timer.mp4":{width:1440,height:2698,poster:"posters/brewtime-timer.jpg"},"high-hopes-controls.mp4":{width:3120,height:1440,poster:"posters/high-hopes-controls.jpg"},"typelab-canvas-clean.mp4":{width:1920,height:1392,poster:"posters/typelab-canvas-clean.jpg"},"typelab-system-clean.mp4":{width:1920,height:1392,poster:"posters/typelab-system-clean.jpg"},"about-gabriella.jpeg":{width:1078,height:1438},"adapenyu-cover-cam.webp":{width:576,height:1220},"adapenyu-cover-map.webp":{width:624,height:1352},"adapenyu-detail.png":{width:806,height:1392},"adapenyu-filter.png":{width:590,height:1197},"adapenyu-hero-mac.webp":{width:2400,height:1546},"adapenyu-hero-phone.webp":{width:760,height:1607},"adapenyu-map.png":{width:624,height:1352},"bocil-beach-night.jpg":{width:2400,height:1350},"bocil-focus-blurry.png":{width:1952,height:1224},"bocil-header.png":{width:3024,height:1608},"bocil-homepage.png":{width:1274,height:758},"bocil-notification.png":{width:1140,height:1130},"bocil-timer.png":{width:646,height:762},"brewtime-edit.png":{width:1206,height:2622},"brewtime-final-background.png":{width:3392,height:3392},"brewtime-final-wallpaper.jpg":{width:6016,height:6016},"brewtime-list.png":{width:1206,height:2622},"brewtime-prototype.png":{width:1922,height:1248},"brewtime-recipe-bottom-reference.png":{width:640,height:976},"brewtime-recipe-menu.png":{width:1550,height:936},"brewtime-timer.png":{width:1206,height:2622},"grab-card-1.png":{width:2022,height:1276},"grab-card-2.png":{width:2022,height:1276},"grab-card-3.png":{width:2022,height:1276},"grab-card-4.png":{width:2022,height:1276},"grab-card-5.png":{width:2022,height:1276},"grab-comms-1.png":{width:2160,height:3840},"grab-comms-2.png":{width:2160,height:2700},"grab-comms-3.png":{width:1578,height:888},"grab-comms-4.png":{width:1592,height:896},"grab-poster-1.png":{width:2160,height:3840},"grab-poster-2.png":{width:2181,height:2698},"grabmerchant-app-icon.png":{width:512,height:512},"high-hopes-character-arm.png":{width:348,height:827},"high-hopes-character-hand.png":{width:163,height:174},"high-hopes-character-handsUp.png":{width:724,height:1209},"high-hopes-character-headLeft.png":{width:321,height:270},"high-hopes-character-headRight.png":{width:321,height:270},"high-hopes-character-headStraight.png":{width:322,height:269},"high-hopes-character-hold.png":{width:152,height:153},"high-hopes-character-jump.png":{width:647,height:825},"high-hopes-character-right.png":{width:1059,height:1033},"high-hopes-character-sit.png":{width:474,height:828},"high-hopes-cliff1.png":{width:879,height:1260},"high-hopes-cliff2.png":{width:730,height:1417},"high-hopes-cliff3.png":{width:765,height:1524},"high-hopes-control-poster.png":{width:3120,height:1440},"high-hopes-cover-hover.png":{width:4194,height:5714},"high-hopes-end-story.png":{width:1748,height:804},"high-hopes-env-branch1.png":{width:304,height:210},"high-hopes-env-branch2.png":{width:250,height:314},"high-hopes-env-branch3.png":{width:1069,height:501},"high-hopes-env-crack1.png":{width:1673,height:443},"high-hopes-env-crack2.png":{width:1176,height:438},"high-hopes-env-crack3.png":{width:999,height:328},"high-hopes-env-leaves1.png":{width:459,height:398},"high-hopes-env-leaves2.png":{width:406,height:399},"high-hopes-env-leaves3.png":{width:498,height:454},"high-hopes-env-leaves4.png":{width:381,height:201},"high-hopes-env-rope1.png":{width:1847,height:676},"high-hopes-env-rope2.png":{width:1301,height:479},"high-hopes-env-rope3.png":{width:109,height:790},"high-hopes-env-ropestone.png":{width:356,height:157},"high-hopes-env-tree.png":{width:656,height:2621},"high-hopes-final-forest.png":{width:2645,height:1653},"high-hopes-fire-background.png":{width:2796,height:1290},"high-hopes-fire-scene.png":{width:4194,height:5714},"high-hopes-fire.webp":{width:1400,height:646},"high-hopes-grass1.png":{width:1037,height:1382},"high-hopes-grass2.png":{width:1014,height:398},"high-hopes-grass3.png":{width:1025,height:1208},"high-hopes-grass4.png":{width:1048,height:507},"high-hopes-grass5.png":{width:1811,height:594},"high-hopes-ground.png":{width:3002,height:352},"high-hopes-header-left.png":{width:1748,height:804},"high-hopes-header-middle.png":{width:1748,height:804},"high-hopes-header-right.png":{width:1748,height:804},"high-hopes-helicopter-sky.png":{width:4194,height:1378},"high-hopes-helicopter.gif":{width:720,height:604},"high-hopes-home-screen.png":{width:1748,height:804},"high-hopes-homepage-left.png":{width:4458,height:3134},"high-hopes-homepage-right.png":{width:4458,height:3134},"high-hopes-monkey-reference.png":{width:612,height:612},"high-hopes-moss-bottom.png":{width:1422,height:381},"high-hopes-moss-top.png":{width:1182,height:414},"high-hopes-moss.png":{width:1422,height:839},"high-hopes-opening-story.png":{width:1748,height:804},"high-hopes-scene-1.png":{width:6014,height:6032},"high-hopes-scene-1.webp":{width:2200,height:2207},"high-hopes-scene-2.png":{width:4194,height:6923},"high-hopes-scene-2.webp":{width:2200,height:3632},"high-hopes-scene-3.png":{width:4194,height:4923},"high-hopes-scene-3.webp":{width:2200,height:2582},"high-hopes-sky1.png":{width:1294,height:2340},"high-hopes-sky2.png":{width:1304,height:1777},"high-hopes-stone1.png":{width:738,height:459},"high-hopes-stone2.png":{width:540,height:386},"high-hopes-stone3.png":{width:348,height:300},"high-hopes-tribute.png":{width:1748,height:804},"high-hopes-wood-texture.jpg":{width:1200,height:2400},"posters/adapenyu-match.jpg":{width:720,height:1349},"posters/adapenyu-photograph.jpg":{width:1280,height:2398},"posters/adapenyu-sighting.jpg":{width:720,height:1349},"posters/bocil-calendar.jpg":{width:1280,height:804},"posters/bocil-history.jpg":{width:1280,height:798},"posters/bocil-home-screen.jpg":{width:1280,height:804},"posters/bocil-solution-robot.jpg":{width:1280,height:720},"posters/brewtime-custom-recipe.jpg":{width:1280,height:2398},"posters/brewtime-home-timer.jpg":{width:1280,height:2398},"posters/brewtime-timer.jpg":{width:1280,height:2398},"posters/high-hopes-controls.jpg":{width:1280,height:590},"posters/typelab-canvas-clean.jpg":{width:1280,height:928},"posters/typelab-system-clean.jpg":{width:1280,height:928},"previews/brewtime-final-wallpaper.webp":{width:1280,height:1280},"previews/brewtime-recipe-bottom-reference.webp":{width:640,height:976},"previews/grab-card-1.webp":{width:1280,height:808},"previews/grab-card-2.webp":{width:1280,height:808},"previews/high-hopes-homepage-left.webp":{width:1280,height:900},"previews/high-hopes-homepage-right.webp":{width:1280,height:900},"previews/sustainopia-cover.webp":{width:1280,height:719},"sustainopia-birdeye.png":{width:2708,height:1588},"sustainopia-challenge-1.png":{width:1004,height:704},"sustainopia-challenge-2.png":{width:1016,height:866},"sustainopia-challenge-3.png":{width:1052,height:942},"sustainopia-challenge-4.png":{width:1123,height:1093},"sustainopia-communal.png":{width:2858,height:1608},"sustainopia-concept-1.png":{width:1030,height:954},"sustainopia-concept-2.png":{width:1024,height:952},"sustainopia-concept-3.png":{width:1008,height:948},"sustainopia-cover.png":{width:1512,height:849},"sustainopia-drawing-1.png":{width:1854,height:1268},"sustainopia-drawing-2.png":{width:1812,height:1268},"sustainopia-drawing-3.png":{width:3536,height:1268},"sustainopia-drawing-4.png":{width:5004,height:1268},"sustainopia-final-site-plan.png":{width:2138,height:1449},"sustainopia-header-top-view.png":{width:3484,height:1960},"sustainopia-hero.png":{width:7017,height:3794},"sustainopia-pet.png":{width:2858,height:1608},"sustainopia-picnic.png":{width:2858,height:1608},"sustainopia-site-plan.png":{width:942,height:1432},"sustainopia-strategy-1.png":{width:1140,height:948},"sustainopia-strategy-2.png":{width:1120,height:966},"sustainopia-strategy-3.png":{width:1066,height:918},"sustainopia-strategy-4.png":{width:1068,height:1194},"sustainopia-strategy-5.png":{width:1064,height:898},"sustainopia-strategy-6.png":{width:1076,height:1024},"sustainopia-title.png":{width:3086,height:629},"textureee.png":{width:1440,height:1024},"torn-paper.png":{width:736,height:736},"typelab-compose-guidelines.png":{width:964,height:1632},"typelab-compose-style.png":{width:859,height:1832},"typelab-compose.png":{width:1616,height:1182},"typelab-final-mockup-composited.png":{width:3344,height:1882},"typelab-final-mockup-expanded.png":{width:1672,height:941},"typelab-final-screen-original.png":{width:2752,height:2064},"typelab-prototype-coding.png":{width:1936,height:1214},"typelab-system-compare.png":{width:2752,height:2064},"typelab-system-preview.png":{width:2752,height:2064}},Sn={"high-hopes-homepage-left.png":"previews/high-hopes-homepage-left.webp","high-hopes-homepage-right.png":"previews/high-hopes-homepage-right.webp","sustainopia-cover.png":"previews/sustainopia-cover.webp","grab-card-1.png":"previews/grab-card-1.webp","grab-card-2.png":"previews/grab-card-2.webp","brewtime-recipe-bottom-reference.png":"previews/brewtime-recipe-bottom-reference.webp","brewtime-final-wallpaper.jpg":"previews/brewtime-final-wallpaper.webp"};function Cn(s,a=3,t=1){const o=[];let n=0,c=0;const h=()=>{if(!s.aborted)for(o.sort((u,S)=>S.priority()-u.priority());n<a;){const u=o.findIndex(k=>!k.video||c<t);if(u<0)break;const S=o.splice(u,1)[0];n+=1,S.video&&(c+=1),Promise.resolve().then(()=>s.aborted?void 0:S.run()).catch(()=>{}).finally(()=>{n-=1,S.video&&(c-=1),h()})}};return s.addEventListener("abort",()=>{o.length=0},{once:!0}),(u,{video:S=!1,priority:k=()=>0}={})=>{s.aborted||(o.push({run:u,video:S,priority:k}),h())}}const Bn=Object.assign({"../assets/about-gabriella.jpeg":ha,"../assets/adapenyu-cover-cam.webp":ga,"../assets/adapenyu-cover-map.webp":ua,"../assets/adapenyu-detail.png":ma,"../assets/adapenyu-filter.png":ba,"../assets/adapenyu-hero-mac.webp":va,"../assets/adapenyu-hero-phone.webp":ya,"../assets/adapenyu-map.png":wa,"../assets/adapenyu-match.mp4":fa,"../assets/adapenyu-photograph.mp4":_a,"../assets/adapenyu-sighting.mp4":ka,"../assets/bocil-beach-night.jpg":$a,"../assets/bocil-calendar.mp4":xa,"../assets/bocil-focus-blurry.png":Sa,"../assets/bocil-header.png":Ca,"../assets/bocil-history.mp4":Ba,"../assets/bocil-home-screen.mp4":Aa,"../assets/bocil-homepage.png":Pa,"../assets/bocil-notification.png":Ta,"../assets/bocil-solution-robot.mp4":Ea,"../assets/bocil-timer.png":La,"../assets/brewtime-custom-recipe.mp4":Da,"../assets/brewtime-edit.png":ja,"../assets/brewtime-final-background.png":Ma,"../assets/brewtime-final-wallpaper.jpg":Ia,"../assets/brewtime-home-timer.mp4":za,"../assets/brewtime-list.png":qa,"../assets/brewtime-prototype.png":Ra,"../assets/brewtime-recipe-bottom-reference.png":Fa,"../assets/brewtime-recipe-menu.png":Ha,"../assets/brewtime-timer.mp4":Oa,"../assets/brewtime-timer.png":Ga,"../assets/grab-card-1.png":Ya,"../assets/grab-card-2.png":Va,"../assets/grab-card-3.png":Wa,"../assets/grab-card-4.png":Ua,"../assets/grab-card-5.png":Na,"../assets/grab-comms-1.png":Ka,"../assets/grab-comms-2.png":Qa,"../assets/grab-comms-3.png":Xa,"../assets/grab-comms-4.png":Ja,"../assets/grab-poster-1.png":Za,"../assets/grab-poster-2.png":ei,"../assets/grabmerchant-app-icon.png":ti,"../assets/high-hopes-character-arm.png":si,"../assets/high-hopes-character-hand.png":ai,"../assets/high-hopes-character-handsUp.png":ii,"../assets/high-hopes-character-headLeft.png":oi,"../assets/high-hopes-character-headRight.png":ni,"../assets/high-hopes-character-headStraight.png":ri,"../assets/high-hopes-character-hold.png":li,"../assets/high-hopes-character-jump.png":ci,"../assets/high-hopes-character-right.png":pi,"../assets/high-hopes-character-sit.png":di,"../assets/high-hopes-cliff1.png":hi,"../assets/high-hopes-cliff2.png":gi,"../assets/high-hopes-cliff3.png":ui,"../assets/high-hopes-control-poster.png":mi,"../assets/high-hopes-controls.mp4":bi,"../assets/high-hopes-cover-hover.png":vi,"../assets/high-hopes-end-story.png":yi,"../assets/high-hopes-env-branch1.png":wi,"../assets/high-hopes-env-branch2.png":fi,"../assets/high-hopes-env-branch3.png":_i,"../assets/high-hopes-env-crack1.png":ki,"../assets/high-hopes-env-crack2.png":$i,"../assets/high-hopes-env-crack3.png":xi,"../assets/high-hopes-env-leaves1.png":Si,"../assets/high-hopes-env-leaves2.png":Ci,"../assets/high-hopes-env-leaves3.png":Bi,"../assets/high-hopes-env-leaves4.png":Ai,"../assets/high-hopes-env-rope1.png":Pi,"../assets/high-hopes-env-rope2.png":Ti,"../assets/high-hopes-env-rope3.png":Ei,"../assets/high-hopes-env-ropestone.png":Li,"../assets/high-hopes-env-tree.png":Di,"../assets/high-hopes-final-forest.png":ji,"../assets/high-hopes-fire-background.png":Mi,"../assets/high-hopes-fire-scene.png":Ii,"../assets/high-hopes-fire.webp":zi,"../assets/high-hopes-grass1.png":qi,"../assets/high-hopes-grass2.png":Ri,"../assets/high-hopes-grass3.png":Fi,"../assets/high-hopes-grass4.png":Hi,"../assets/high-hopes-grass5.png":Oi,"../assets/high-hopes-ground.png":Gi,"../assets/high-hopes-header-left.png":Yi,"../assets/high-hopes-header-middle.png":Vi,"../assets/high-hopes-header-right.png":Wi,"../assets/high-hopes-helicopter-sky.png":Ui,"../assets/high-hopes-helicopter.gif":Ni,"../assets/high-hopes-home-screen.png":Ki,"../assets/high-hopes-homepage-left.png":Qi,"../assets/high-hopes-homepage-right.png":Xi,"../assets/high-hopes-monkey-reference.png":Ji,"../assets/high-hopes-moss-bottom.png":Zi,"../assets/high-hopes-moss-top.png":eo,"../assets/high-hopes-moss.png":to,"../assets/high-hopes-opening-story.png":so,"../assets/high-hopes-scene-1.png":ao,"../assets/high-hopes-scene-1.webp":io,"../assets/high-hopes-scene-2.png":oo,"../assets/high-hopes-scene-2.webp":no,"../assets/high-hopes-scene-3.png":ro,"../assets/high-hopes-scene-3.webp":lo,"../assets/high-hopes-sky1.png":co,"../assets/high-hopes-sky2.png":po,"../assets/high-hopes-stone1.png":ho,"../assets/high-hopes-stone2.png":go,"../assets/high-hopes-stone3.png":uo,"../assets/high-hopes-tribute.png":mo,"../assets/high-hopes-wood-texture.jpg":bo,"../assets/posters/adapenyu-match.jpg":vo,"../assets/posters/adapenyu-photograph.jpg":yo,"../assets/posters/adapenyu-sighting.jpg":wo,"../assets/posters/bocil-calendar.jpg":fo,"../assets/posters/bocil-history.jpg":_o,"../assets/posters/bocil-home-screen.jpg":ko,"../assets/posters/bocil-solution-robot.jpg":$o,"../assets/posters/brewtime-custom-recipe.jpg":xo,"../assets/posters/brewtime-home-timer.jpg":So,"../assets/posters/brewtime-timer.jpg":Co,"../assets/posters/high-hopes-controls.jpg":Bo,"../assets/posters/typelab-canvas-clean.jpg":Ao,"../assets/posters/typelab-system-clean.jpg":Po,"../assets/previews/brewtime-final-wallpaper.webp":To,"../assets/previews/brewtime-recipe-bottom-reference.webp":Eo,"../assets/previews/grab-card-1.webp":Lo,"../assets/previews/grab-card-2.webp":Do,"../assets/previews/high-hopes-homepage-left.webp":jo,"../assets/previews/high-hopes-homepage-right.webp":Mo,"../assets/previews/sustainopia-cover.webp":Io,"../assets/sustainopia-birdeye.png":zo,"../assets/sustainopia-challenge-1.png":qo,"../assets/sustainopia-challenge-2.png":Ro,"../assets/sustainopia-challenge-3.png":Fo,"../assets/sustainopia-challenge-4.png":Ho,"../assets/sustainopia-communal.png":Oo,"../assets/sustainopia-concept-1.png":Go,"../assets/sustainopia-concept-2.png":Yo,"../assets/sustainopia-concept-3.png":Vo,"../assets/sustainopia-cover.png":Wo,"../assets/sustainopia-drawing-1.png":Uo,"../assets/sustainopia-drawing-2.png":No,"../assets/sustainopia-drawing-3.png":Ko,"../assets/sustainopia-drawing-4.png":Qo,"../assets/sustainopia-final-site-plan.png":Xo,"../assets/sustainopia-header-top-view.png":Jo,"../assets/sustainopia-hero.png":Zo,"../assets/sustainopia-pet.png":en,"../assets/sustainopia-picnic.png":tn,"../assets/sustainopia-site-plan.png":sn,"../assets/sustainopia-strategy-1.png":an,"../assets/sustainopia-strategy-2.png":on,"../assets/sustainopia-strategy-3.png":nn,"../assets/sustainopia-strategy-4.png":rn,"../assets/sustainopia-strategy-5.png":ln,"../assets/sustainopia-strategy-6.png":cn,"../assets/sustainopia-title.png":pn,"../assets/textureee.png":dn,"../assets/torn-paper.png":hn,"../assets/typelab-canvas-clean.mp4":gn,"../assets/typelab-compose-guidelines.png":un,"../assets/typelab-compose-style.png":mn,"../assets/typelab-compose.png":bn,"../assets/typelab-final-mockup-composited.png":vn,"../assets/typelab-final-mockup-expanded.png":yn,"../assets/typelab-final-screen-original.png":wn,"../assets/typelab-prototype-coding.png":fn,"../assets/typelab-system-clean.mp4":_n,"../assets/typelab-system-compare.png":kn,"../assets/typelab-system-preview.png":$n}),ie=new Map(Object.entries(Bn).map(([s,a])=>[s.replace("../assets/",""),a])),An=new Map([...ie].map(([s,a])=>[a,xn[s]])),Pn=new Map(Object.entries(Sn).map(([s,a])=>[ie.get(s),ie.get(a)]));let ke;function Tn(s){const a=document.createElement("template");return a.innerHTML=s,a.content.querySelectorAll("img[src], video").forEach(t=>{const o=t.tagName==="VIDEO";let n=t.getAttribute("src")||t.querySelector("source[src]")?.getAttribute("src");if(!n)return;!o&&t.closest(".page-work .project-visual")&&(n=Pn.get(n)||n);const c=An.get(n);if(c&&!t.hasAttribute("width")&&!t.hasAttribute("height")&&(t.setAttribute("width",c.width),t.setAttribute("height",c.height)),c&&t.style.setProperty("--media-aspect-ratio",`${c.width} / ${c.height}`),t.dataset.mediaState="loading",t.dataset.mediaSrc=n,t.setAttribute("aria-busy","true"),t.removeAttribute("src"),o){t.dataset.mediaAutoplay=String(t.autoplay),t.removeAttribute("autoplay"),t.preload="none";const h=c?.poster&&ie.get(c.poster)||t.getAttribute("poster");h&&(t.dataset.mediaPoster=h),t.removeAttribute("poster"),t.querySelectorAll("source").forEach(u=>u.remove())}else t.decoding="async",t.loading="eager"}),a.content.querySelectorAll("[data-media-group]").forEach(t=>{t.dataset.mediaGroupState="loading",t.setAttribute("aria-busy","true")}),a.content}function En(s){ke?.();const a=new AbortController,{signal:t}=a,o=Cn(t),n=new Map,c=new Map,h=new Set,u=new Set,S=(e,i)=>{const p=setTimeout(()=>{u.delete(p),t.aborted||e()},i);return u.add(p),p},k=e=>{const i=e.getBoundingClientRect();return!document.hidden&&i.width>0&&i.height>0&&i.bottom>0&&i.top<window.innerHeight&&i.right>0&&i.left<window.innerWidth},_=e=>{const i=e.getBoundingClientRect(),p=Math.abs(i.top+i.height/2-window.innerHeight/2);return(k(e)?100:0)+(e.fetchPriority==="high"?20:0)-p/1e3},P=e=>{const i=e.closest("[data-media-group]");if(!i)return;const p=[...i.querySelectorAll("[data-media-state]")].map(g=>g.dataset.mediaState);i.dataset.mediaGroupState=p.includes("error")?"error":p.includes("loading")?"loading":"ready",i.dataset.mediaGroupState==="loading"?i.setAttribute("aria-busy","true"):i.removeAttribute("aria-busy")},T=(e,i)=>{e.dataset.mediaState=i,i==="loading"?e.setAttribute("aria-busy","true"):e.removeAttribute("aria-busy"),P(e)},x=e=>{c.get(e)?.remove(),c.delete(e)},M=(e,i,p)=>{x(e);const g=e.closest("[data-media-group]")||e.parentElement;e.closest("[data-media-group]")&&g.querySelectorAll(":scope > .media-retry").forEach(j=>j.remove()),getComputedStyle(g).position==="static"&&(g.style.position="relative");const b=document.createElement("button");b.type="button",b.className="media-retry",b.textContent=i,b.setAttribute("aria-label",`${i}: ${e.getAttribute("alt")||e.getAttribute("aria-label")||"preview"}`),b.addEventListener("click",j=>{j.preventDefault(),j.stopPropagation(),x(e),p()},{signal:t}),g.append(b),c.set(e,b)},F=(e,i="auto")=>new Promise((p,g)=>{const b=new Image;b.decoding="async",b.fetchPriority=i;let j=!1;const z=E=>{j||(j=!0,clearTimeout(q),h.delete(K),b.onload=b.onerror=null,E?(b.removeAttribute("src"),g(E)):p())},K=()=>z(new Error("cancelled")),q=setTimeout(()=>z(new Error("timeout")),2e4);h.add(K),b.onload=async()=>{try{await b.decode()}catch{}z(b.naturalWidth?null:new Error("empty image"))},b.onerror=()=>z(new Error("image unavailable")),b.src=e}),L=e=>{if(t.aborted)return;const i=n.get(e);if(!i.failed){if(i.failed=!0,T(e,e.dataset.mediaPosterReady?"poster":"error"),i.video){x(e),i.started=!1;const p=i.loadRetries||0;p<3&&(i.loadRetries=p+1,S(()=>{i.failed=!1,i.near&&D(e)},1500*2**p));return}M(e,"Try again",()=>{const p=e.closest("[data-media-group]");n.forEach((g,b)=>{!g.failed||(p?b.closest("[data-media-group]")!==p:b!==e)||(x(b),g.failed=!1,g.video?(g.started=!1,D(b)):(g.queued=!1,I(b)))})})}},C=()=>{const e=[...n].filter(([p,g])=>g.video&&g.started&&!g.failed&&k(p)&&p.readyState>=2&&p.dataset.mediaAutoplay==="true");e.sort(([p],[g])=>_(g)-_(p));const i=new Set(e.map(([p])=>p));n.forEach((p,g)=>{if(!(!p.video||!p.started))if(i.has(g)){if(!g.paused||p.playPending)return;g.muted=!0,g.defaultMuted=!0,g.playsInline=!0,p.playPending=!0,g.play().catch(()=>{if(!t.aborted&&g.paused&&k(g)){const b=p.playRetries||0;b<3&&(p.playRetries=b+1,S(C,500*2**b))}}).finally(()=>{p.playPending=!1})}else g.pause()})},I=e=>{const i=n.get(e);i.queued||t.aborted||(i.queued=!0,T(e,"loading"),o(async()=>{try{if(await F(e.dataset.mediaSrc,e.fetchPriority),t.aborted)return;e.src=e.dataset.mediaSrc,T(e,"ready"),x(e)}catch{L(e)}},{priority:()=>_(e)}))},H=e=>{const i=n.get(e);i.posterQueued||!e.dataset.mediaPoster||(i.posterQueued=!0,o(async()=>{try{if(await F(e.dataset.mediaPoster,k(e)?"high":"low"),t.aborted)return;e.poster=e.dataset.mediaPoster,e.dataset.mediaPosterReady="true",e.dataset.mediaState!=="ready"&&!i.failed&&T(e,"poster")}catch{}finally{i.posterComplete=!0,!t.aborted&&i.near&&D(e)}},{priority:()=>_(e)+10}))},D=e=>{const i=n.get(e);if(!(i.started||t.aborted||i.failed)){if(e.dataset.mediaPoster&&!i.posterComplete){H(e);return}i.started=!0,o(()=>new Promise(p=>{if(!i.near){i.started=!1,p();return}let g=!1;const b=E=>{g||(g=!0,clearTimeout(q),h.delete(K),e.removeEventListener("loadeddata",j),e.removeEventListener("error",z),t.aborted||(E?(i.failed=!1,i.loadRetries=0,T(e,"ready"),x(e),C()):(e.pause(),e.removeAttribute("src"),e.load(),L(e))),p())},j=()=>b(!0),z=()=>b(!1),K=()=>b(!1),q=setTimeout(()=>b(!1),25e3);h.add(K),e.addEventListener("loadeddata",j),e.addEventListener("error",z),e.preload="auto",e.autoplay=!0,e.controls=!1,e.src=e.dataset.mediaSrc,e.load()}),{video:!0,priority:()=>_(e)-5})}},O=new IntersectionObserver(e=>{e.forEach(({target:i,isIntersecting:p})=>{p&&(O.unobserve(i),n.get(i).video?H(i):I(i))})},{rootMargin:"400px 0px"}),Y=new IntersectionObserver(e=>{e.forEach(({target:i,isIntersecting:p})=>{n.get(i).near=p,p&&D(i)}),C()},{rootMargin:"100px 0px"}),G=new IntersectionObserver(C,{threshold:[0,.25,.5,.75,1]});s.querySelectorAll("[data-media-state]").forEach(e=>{const i=e.tagName==="VIDEO";n.set(e,{video:i,queued:!1,started:!1,failed:!1,near:!1}),i&&(e.muted=!0,e.defaultMuted=!0,e.addEventListener("canplay",C,{signal:t}),e.addEventListener("error",()=>{e.getAttribute("src")&&!n.get(e).failed&&L(e)},{signal:t}),e.addEventListener("waiting",()=>{e.dataset.mediaPosterReady&&e.readyState<2&&T(e,"poster")},{signal:t}),e.addEventListener("playing",()=>{n.get(e).playRetries=0,T(e,"ready"),x(e)},{signal:t}),Y.observe(e),G.observe(e)),O.observe(e),k(e)&&(i?(n.get(e).near=!0,H(e),e.dataset.mediaPoster||D(e)):I(e))}),document.addEventListener("visibilitychange",C,{signal:t}),document.addEventListener("pointerdown",C,{passive:!0,signal:t}),document.addEventListener("keydown",C,{signal:t}),window.addEventListener("pageshow",C,{signal:t}),window.addEventListener("online",()=>{n.forEach((e,i)=>{e.video&&(e.playRetries=0,e.loadRetries=0,e.failed&&(e.failed=!1,e.started=!1),e.near&&D(i))}),C()},{signal:t}),ke=()=>{a.abort(),u.forEach(clearTimeout),O.disconnect(),Y.disconnect(),G.disconnect(),h.forEach(e=>e()),c.forEach(e=>e.remove()),n.forEach((e,i)=>{e.video&&(i.pause(),i.removeAttribute("src"),i.load())})}}const Ln={work:()=>He(),bocil:()=>Wt(),grab:()=>Zt(),"higher-hopes":()=>zt(),typelab:()=>gs(),adapenyu:()=>Ps(),brewtime:()=>os(),sustainopia:()=>sa(),about:()=>ia()};function Dn(){return{"#/work/higher-hopes":"higher-hopes","#/work/high-hopes":"higher-hopes","#/work/bocil":"bocil","#/work/grab":"grab","#/work/typelab":"typelab","#/work/adapenyu":"adapenyu","#/work/brewtime":"brewtime","#/work/sustainopia":"sustainopia","#/about":"about"}[location.hash]||"work"}function Ae(){const s=Dn(),a=s==="work"||s==="about";document.querySelector("#app").replaceChildren(Tn(`
    ${Pe()}
    <main class="page page-${s}">${Ln[s]()}</main>
    ${a?'<canvas class="pencil-trail" aria-hidden="true" data-pencil-trail></canvas>':""}
    <div class="texture" aria-hidden="true"></div>`)),document.body.dataset.route=s,window.scrollTo(0,0),En(document.querySelector("main")),da(s)}window.addEventListener("hashchange",Ae);Ae();

(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const c of n)if(c.type==="childList")for(const m of c.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&i(m)}).observe(document,{childList:!0,subtree:!0});function t(n){const c={};return n.integrity&&(c.integrity=n.integrity),n.referrerPolicy&&(c.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?c.credentials="include":n.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function i(n){if(n.ep)return;n.ep=!0;const c=t(n);fetch(n.href,c)}})();function st(){return`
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
    </header>`}const at=[{id:"adapenyu",number:"01",title:"AdaPenyu",status:"In progress",summary:"A sea turtle reidentification app connecting rangers and marine scientists through shared sighting records.",tags:["Product Design","UI/UX","Research"],tone:"ocean"},{id:"typelab",number:"02",title:"TypeLab",summary:"A typography playground for building type systems and exploring them in real layouts.",tags:["Product Design","Typography","UI/UX"],tone:"neutral"},{id:"higher-hopes",number:"03",title:"High Hopes",summary:"A 2D climbing game about a monkey escaping a forest fire.",tags:["Illustration","Game Art","UI/UX"],tone:"brown"},{id:"bocil",number:"04",title:"Bocil",summary:"A macOS companion app for an interactive robot designed to make working alone feel less lonely.",tags:["Product Design","UI/UX","IoT"],tone:"sky"},{id:"brewtime",number:"05",title:"BrewTime",summary:"A step-based coffee timer that guides brewers through every stage of their recipe.",tags:["UI/UX","Interaction Design","iOS"],tone:"sage"},{id:"grab",number:"06",title:"Grab Works",summary:"A collection of visual designs for Grab Indonesia, spanning campaigns, merchandise, and branding.",tags:["Visual Design","Branding","Marketing"],tone:"grab"},{id:"sustainopia",number:"07",title:"Sustainopia",summary:"An architectural project exploring how sustainable design can shape a more connected way of living.",tags:["Architecture","Urban Design","2D Design","3D Modelling"],tone:"moss"}],pe=at.filter(s=>!s.archived),it="/assets/high-hopes-homepage-left-BMaBYnxb.png",ot="/assets/high-hopes-homepage-right-PdWiy8Tq.png";function nt(){return`
    <div class="placeholder-ui" aria-hidden="true">
      <div class="placeholder-window">
        <div class="window-bar"><i></i><i></i><i></i></div>
        <div class="window-body">
          <div class="ui-copy"><b></b><b></b><b></b></div>
          <div class="ui-image"></div>
        </div>
      </div>
    </div>`}const Te="/assets/typelab-compose-B5ylhK3u.png",Le="/assets/typelab-canvas-clean-CmtsmiEn.mp4",rt="/assets/typelab-canvas-clean-ClltznX_.jpg",Me="/assets/bocil-home-screen-Drny_6mM.mp4",lt="/assets/bocil-home-screen-DGEQ0Pqi.jpg",ct="/assets/sustainopia-cover-BNoD2a8C.png",ce="/assets/brewtime-timer-BdLNZY1J.png",pt="/assets/brewtime-home-timer-CFYkQiFd.mp4",De="/assets/brewtime-recipe-bottom-reference-BGoThO9W.png",ve="/assets/grab-card-1-DZK0YQ_q.png",ye="/assets/grab-card-2-CHE_D2iS.png",dt="/assets/adapenyu-cover-cam-DO1FXW2V.webp",ht="/assets/adapenyu-cover-map-Ce2-SINH.webp";function je(s,a=!1){if(s.id==="adapenyu")return`<div class="adapenyu-cover"><div class="adapenyu-cover-cam"><img src="${dt}" alt="AdaPenyu camera identifying a sea turtle from its facial scale pattern" /></div><div class="adapenyu-cover-map"><img src="${ht}" alt="" aria-hidden="true" /></div></div>`;if(s.id==="grab")return`<div class="grab-cover"><div class="grab-cover-card"><img class="grab-cover-face grab-cover-front" src="${ve}" alt="GrabMerchant e-money card featuring a merchant handing an order to a delivery driver" /><img class="grab-cover-face grab-cover-back" src="${ye}" alt="" aria-hidden="true" /></div></div>`;if(s.id==="higher-hopes")return`<div class="high-hopes-home-cover"><img class="high-hopes-cover-default" src="${it}" alt="High Hopes monkey at the foot of a cliff during a forest fire" /><img class="high-hopes-cover-hover" src="${ot}" alt="" aria-hidden="true" /></div>`;if(s.id==="brewtime")return`<div class="brewtime-cover"><div class="brewtime-cover-timer"><video autoplay muted loop playsinline preload="metadata" poster="${ce}" aria-label="BrewTime guided brewing timer demonstration"><source src="${pt}" type="video/mp4" /></video></div><div class="brewtime-cover-recipe"><img src="${De}" alt="BrewTime recipe steps and editing controls" /></div></div>`;if(s.id==="sustainopia"){const i=`<img class="project-cover-photo" src="${ct}" alt="Sustainopia architectural rendering of landscaped circular public spaces" />`;return a?`<div class="project-photo-preview">${i}</div>`:i}const t=s.id==="bocil"?`<video class="project-cover-image" width="2218" height="1392" poster="${lt}" autoplay muted loop playsinline preload="metadata" aria-label="Bocil macOS app demonstration"><source src="${Me}" type="video/mp4" /></video>`:s.id==="typelab"?a?`<video class="project-cover-image" poster="${rt}" autoplay muted loop playsinline preload="metadata" aria-label="TypeLab Compose canvas demonstration"><source src="${Le}" type="video/mp4" /></video>`:`<img class="project-cover-image" src="${Te}" alt="TypeLab Compose interface with typography controls and a layout canvas" />`:nt();return a&&["bocil","typelab"].includes(s.id)?`<div class="project-cover-image project-app-preview" ${s.id==="bocil"?"data-bocil-preview-motion":""}>${t.replace('class="project-cover-image"','class="project-app-media"')}</div>${s.id==="bocil"?'<canvas class="bocil-motion-frame" aria-hidden="true"></canvas>':""}`:t}function gt(s,a){const t=["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(s.id)?`#/work/${s.id}`:"#/work";return`
    <article class="project-card reveal" data-project="${s.id}" style="--delay:${a*70}ms">
      <a href="${t}" aria-label="View ${s.title} project">
        <div class="project-visual tone-${s.tone}">
          ${je(s,!0)}
          ${s.status?`<span class="project-status">${s.status}</span>`:""}
        </div>
        <div class="project-info">
          <div class="project-title-row">
            <h3>${s.title}</h3>
            <div class="project-chips">${s.tags.map(i=>`<span>${i}</span>`).join("")}</div>
          </div>
          <p>${s.summary}</p>
        </div>
      </a>
    </article>`}function ee(){return`
    <footer class="bocil-footer">
      <p>Thanks for spending a moment here!</p>
      <p>© ${new Date().getFullYear()} Gabriella Dina Widieaster</p>
      <div class="bocil-footer-socials">
        <a href="https://www.linkedin.com/in/gabrielladinaw" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Gabriella Dina Widieaster"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.4 3.8a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0ZM1.4 7.4h3.8V22H1.4V7.4ZM8 7.4h3.6v2h.1c.5-1 1.7-2.3 3.8-2.3 4 0 4.8 2.6 4.8 6V22h-3.8v-7.9c0-1.9 0-4.3-2.6-4.3s-3 2-3 4.1V22H8V7.4Z"/></svg></a>
        <a href="mailto:gabrielladina123@gmail.com" aria-label="Email Gabriella Dina Widieaster"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg></a>
      </div>
    </footer>`}function ut(){return`
    <section class="work shell" id="work" aria-labelledby="work-title">
      <div class="work-intro reveal">
        <h1 id="work-title">I’m a product designer with a multidisciplinary approach, exploring the intersection of design, technology, and art.</h1>
        <p class="work-lead">With roots in architecture, my work spans product design,<br />interaction design, visual design, and illustration.</p>
      </div>
      <div class="project-grid">
        ${pe.map(gt).join("")}
      </div>
    </section>
    ${ee()}`}const mt="/assets/high-hopes-controls-CLn26D1d.mp4",bt="/assets/high-hopes-control-poster-UdTlb_Lk.png",we="/assets/high-hopes-character-hand-BJVudU66.png",_e="/assets/high-hopes-character-hold-oegoJus5.png",vt="/assets/high-hopes-character-headStraight-BsDYcu9X.png",yt="/assets/high-hopes-character-headRight-NKbeTAlz.png",ft="/assets/high-hopes-character-headLeft-THQ6TuR9.png",wt="/assets/high-hopes-character-handsUp-CTks02de.png",ke="/assets/high-hopes-character-arm-ByqoSsDR.png",_t="/assets/high-hopes-character-jump-CY8A15ZE.png",kt="/assets/high-hopes-character-right-D4izFGt_.png",xt="/assets/high-hopes-character-sit-C4qUvTsn.png",$t="/assets/high-hopes-monkey-reference-BQI4xMtd.png",xe="/assets/high-hopes-header-left-S0S1xR5d.png",St="/assets/high-hopes-header-middle-CIynMj9Z.png",Ct="/assets/high-hopes-header-right-DpROh7FD.png",At="/assets/high-hopes-moss-top-D_c17ovh.png",Bt="/assets/high-hopes-moss-bottom-BfzMj-i3.png",Pt="/assets/high-hopes-tribute-D8a1G7PO.png",Et="/assets/high-hopes-opening-story-CmNuFK_O.png",Tt="/assets/high-hopes-end-story-Bng7T_0N.png",Lt="/assets/high-hopes-env-tree-tS1TJv_2.png",Mt="/assets/high-hopes-env-branch1-DxlfxKWM.png",Dt="/assets/high-hopes-env-branch2-BtqraLFS.png",jt="/assets/high-hopes-env-branch3-CCOzyVuR.png",It="/assets/high-hopes-env-leaves1-nWXf9u9s.png",qt="/assets/high-hopes-env-leaves2-BWlPZsGm.png",zt="/assets/high-hopes-env-leaves3-CFJYYn_X.png",Ft="/assets/high-hopes-env-leaves4-55rQaOjU.png",Rt="/assets/high-hopes-env-rope1--3upIkCj.png",Ht="/assets/high-hopes-env-rope2-B9AdsMRl.png",Ot="/assets/high-hopes-env-rope3-BoC2RPRV.png",Gt="/assets/high-hopes-env-ropestone-DL5r0c43.png",Yt="/assets/high-hopes-env-crack1-BeYEo9-6.png",Vt="/assets/high-hopes-env-crack2-CkBEhxxL.png",Wt="/assets/high-hopes-env-crack3-VBr3VQFS.png",Ut="/assets/high-hopes-helicopter-sky-Buc93Xtg.png",Nt="/assets/high-hopes-fire-scene-CAOBBFV2.png",$e="/assets/high-hopes-fire-ClJqeZw_.webp",Se="/assets/high-hopes-fire-background-DKgTnc0q.png",ge="/assets/high-hopes-helicopter-CNhFGs8a.gif",Kt="/assets/high-hopes-cliff1-Y1TVFThG.png",Qt="/assets/high-hopes-cliff2-DrbCC9wr.png",Xt="/assets/high-hopes-cliff3-DcT0s5Hu.png",Jt="/assets/high-hopes-ground-Csy35h5a.png",Zt="/assets/high-hopes-stone1-BPYvk5l8.png",es="/assets/high-hopes-stone2-yPjt3c05.png",ts="/assets/high-hopes-stone3-ZCSvx2Pj.png",ss="/assets/high-hopes-grass1-SYiW-Azg.png",as="/assets/high-hopes-grass2-Bt9k3yjs.png",is="/assets/high-hopes-grass3-BUP4k9KB.png",os="/assets/high-hopes-grass4-DF5Keef3.png",ns="/assets/high-hopes-grass5-Bo_t8ckK.png",rs="/assets/high-hopes-scene-1-DEtzidTy.webp",ls="/assets/high-hopes-scene-2-0mXuk4cg.webp",cs="/assets/high-hopes-scene-3-CUYCWvWQ.webp";function re(s){const a=pe.findIndex(i=>i.id===s);return`<section class="project-explorer bocil-shell" aria-label="Explore more projects">
    <h2>Keep exploring.<br /><span>See what else I’ve been working on.</span></h2>
    <div class="project-explorer-grid">
      ${(a<0?[]:[{project:pe[a-1],direction:"previous"},{project:pe[a+1],direction:"next"}].filter(({project:i})=>i)).map(({project:i,direction:n})=>`<a class="project-card" data-project="${i.id}" href="${["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(i.id)?`#/work/${i.id}`:"#/work"}" aria-label="Explore ${i.title}">
        <div class="project-visual tone-${i.tone}">${je(i)}</div>
        <p>${n},<br /><strong>${i.title}</strong></p>
      </a>`).join("")}
    </div>
  </section>`}function ps(){return`
    <article class="bocil-case high-hopes-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media high-hopes-hero"><div class="bocil-image high-hopes-header-image"><img src="${xe}" data-header-head-cycle data-head-left="${xe}" data-head-middle="${St}" data-head-right="${Ct}" alt="High Hopes game home screen with the monkey looking around" /></div></div>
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
        <figure class="high-hopes-reference high-hopes-reference--corner"><img src="${$t}" alt="Bornean orangutan hanging from a rope, the reference for the game character" /><svg class="hh-reference-arrow" viewBox="0 0 90 125" fill="none" aria-hidden="true"><path d="M25 112C80 110 106 38 30 13M30 13L47 6M30 13L39 29" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg><figcaption>Character<br />Reference</figcaption></figure>
        <div class="bocil-shell high-hopes-character-grid">
          <div class="high-hopes-character-copy">
            <h2>Character<br /><span>Design</span></h2>
            <p>I designed the monkey inspired by the Bornean orangutan, a species endemic to Borneo. I emphasised its long arms and simplified body shape to make its movements easy to follow, while separating its body parts to support in-game animation.</p>
          </div>
          <div class="high-hopes-character-media hh-character-sheet">
            <div class="hh-character-parts">
              <div class="hh-character-heads"><div><img src="${ft}" alt="Head facing left" loading="lazy" /><img src="${vt}" alt="Head facing forward" loading="lazy" /><img src="${yt}" alt="Head facing right" loading="lazy" /></div></div>
              <div class="hh-character-hands"><div><img src="${we}" alt="Open hand" loading="lazy" /><img src="${_e}" alt="Gripping hand" loading="lazy" /><img src="${we}" alt="Mirrored open hand" loading="lazy" class="hh-character-flipped" /><img src="${_e}" alt="Mirrored gripping hand" loading="lazy" class="hh-character-flipped" /></div></div>
              <div class="hh-character-arms"><div><img src="${ke}" alt="Arm segments" loading="lazy" /><img src="${ke}" alt="Mirrored arm segments" loading="lazy" class="hh-character-flipped" /></div></div>
            </div>
            <div class="hh-character-poses"><img src="${wt}" alt="Monkey with both hands raised" loading="lazy" /><img src="${kt}" alt="Monkey reaching right" loading="lazy" /><img src="${_t}" alt="Monkey jumping" loading="lazy" /><img src="${xt}" alt="Monkey sitting" loading="lazy" /></div>
          </div>
        </div>
      </section>
      <section class="bocil-dark high-hopes-story">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Visual<br /><span>Storytelling</span></h2>
          <p>I developed the visual concepts and assets for the game’s storytelling sequences, from the opening narrative to the ending scene and final tribute, helping shape the game’s identity and bring its story to life.</p>
        </div>
        <div class="bocil-shell high-hopes-story-grid">
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${Et}" alt="Opening story: the monkey escapes a forest fire to find help" loading="lazy" /></figure>
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${Tt}" alt="Ending story: the monkey finds a rescuer while reflecting on the loss of its home" loading="lazy" /></figure>
          <figure class="high-hopes-story-frame high-hopes-story-art"><img src="${Pt}" alt="A tribute to Kalimantan, its forests, wildlife and those who lost their home" loading="lazy" /></figure>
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
                <img width="2200" height="2207" src="${rs}" alt="High Hopes forest-fire climbing environment with cliff platforms and the monkey character" />
              </div>
            </div>
            <div class="hh-terrain-board hh-terrain-board--compact" aria-label="Cliffs, climbing stones, moss, ground and vegetation artwork">
              <img src="${Xt}" alt="Cliff summit" loading="lazy" style="left:2.2%;top:6%;width:13%;height:51%;" />
              <img src="${Qt}" alt="Middle cliff" loading="lazy" style="left:18.8%;top:10%;width:12%;height:47%;" />
              <img src="${Kt}" alt="Lower cliff" loading="lazy" style="left:35.4%;top:15%;width:14.5%;height:42%;" />
              <img src="${Zt}" alt="Large climbing stone" loading="lazy" style="left:54.5%;top:11%;width:12%;height:16%;" />
              <img src="${es}" alt="Medium climbing stone" loading="lazy" style="left:72%;top:11%;width:9%;height:14%;" />
              <img src="${ts}" alt="Small climbing stone" loading="lazy" style="left:86%;top:11%;width:7%;height:13%;" />
              <img src="${At}" alt="Moss variations, first row" loading="lazy" style="left:55.5%;top:37%;width:18%;height:13%;" />
              <img src="${Bt}" alt="Moss variations, second row" loading="lazy" style="left:75.5%;top:37%;width:21%;height:13%;" />
              <img src="${Jt}" alt="Ground" loading="lazy" style="left:54.5%;top:57%;width:40.5%;height:9%;" />
              <img src="${ss}" alt="Tall vegetation" loading="lazy" style="left:2.2%;top:61%;width:12.5%;height:32%;" />
              <img src="${is}" alt="Broad leaf vegetation" loading="lazy" style="left:18.8%;top:65%;width:12%;height:28%;" />
              <img src="${ns}" alt="Low vegetation" loading="lazy" style="left:32.3%;top:75%;width:27.3%;height:18%;" />
              <img src="${as}" alt="Small bush" loading="lazy" style="left:64.5%;top:81%;width:12.5%;height:12%;" />
              <img src="${os}" alt="Small foliage cluster" loading="lazy" style="left:81.3%;top:77%;width:15.8%;height:16%;" />
            </div>
            </div></div>
          </section>
          <section class="high-hopes-asset-group" aria-labelledby="environment-title">
            <h3 class="typelab-system-label" id="environment-title">02/Environmental Assets</h3>
            <div class="high-hopes-asset-surface"><div class="bocil-shell">
            <div class="high-hopes-scene high-hopes-scene-window" data-scene-pan role="region" aria-label="Climbing scene, automatically panning up and down.">
              <div class="high-hopes-scene-track" style="--scene-duration: 18s">
                <img width="2200" height="3632" src="${ls}" alt="High Hopes second climbing environment with ropes, cliff platforms and monkey characters" />
              </div>
            </div>
            <div class="hh-environment-board" aria-label="Tree, branches, foliage, ropes and cracking stone assets">
              <img src="${Lt}" alt="tree1 game asset" loading="lazy" style="left:2%;top:3%;width:12%;height:97%;" />
              <img src="${Mt}" alt="Branch1 game asset" loading="lazy" style="left:13%;top:6%;width:6%;height:8%;" />
              <img src="${Dt}" alt="Branch2 game asset" loading="lazy" style="left:13%;top:17%;width:5%;height:13%;" />
              <img src="${jt}" alt="Branch3 game asset" loading="lazy" style="left:13%;top:26%;width:19%;height:19%;" />
              <img src="${It}" alt="Leaves1 game asset" loading="lazy" style="left:16%;top:53%;width:9%;height:16%;" />
              <img src="${qt}" alt="Leaves2 game asset" loading="lazy" style="left:16%;top:76%;width:8%;height:16%;" />
              <img src="${zt}" alt="Leaves3 game asset" loading="lazy" style="left:26%;top:76%;width:10%;height:17%;" />
              <img src="${Ft}" alt="Leaves4 game asset" loading="lazy" style="left:27%;top:57%;width:7%;height:9%;" />
              <img src="${Rt}" alt="Rope1 game asset" loading="lazy" style="left:32%;top:8%;width:33%;height:26%;" />
              <img src="${Ht}" alt="Rope2 game asset" loading="lazy" style="left:37%;top:40%;width:26%;height:19%;" />
              <img src="${Ot}" alt="Rope3 game asset" loading="lazy" style="left:44%;top:66%;width:3%;height:29%;" />
              <img src="${Gt}" alt="RopeStone game asset" loading="lazy" style="left:54%;top:70%;width:7%;height:8%;" />
              <img src="${Yt}" alt="StoneCrack1 game asset" loading="lazy" style="left:68%;top:5%;width:30%;height:20%;" />
              <img src="${Vt}" alt="StoneCrack2 game asset" loading="lazy" style="left:70%;top:38%;width:22%;height:17%;" />
              <img src="${Wt}" alt="StoneCrack3 game asset" loading="lazy" style="left:71%;top:68%;width:19%;height:15%;" />
            </div>
            </div></div>
          </section>
          <section class="high-hopes-asset-group" aria-labelledby="additional-title">
            <h3 class="typelab-system-label" id="additional-title">03/Additional Environment Assets</h3>
            <div class="high-hopes-asset-surface"><div class="bocil-shell">
            <div class="high-hopes-scene high-hopes-scene-window" data-scene-pan role="region" aria-label="Climbing scene, automatically panning up and down.">
              <div class="high-hopes-scene-track" style="--scene-duration: 12s">
                <img width="2200" height="2582" src="${cs}" alt="High Hopes third climbing environment with the cliff summit, rope platforms and monkey character" />
                <div class="high-hopes-scene-fire" aria-hidden="true"><img class="high-hopes-scene-fire-background" src="${Se}" alt="" /><img class="high-hopes-scene-fire-animation" src="${$e}" alt="" /></div>
                <div class="high-hopes-helicopter-slot" data-helicopter-slot><img src="${ge}" alt="Animated rescue helicopter flying above the cliff" /></div>
                <div class="high-hopes-helicopter-slot high-hopes-helicopter-slot--small"><img src="${ge}" alt="Smaller animated rescue helicopter in the distance" /></div>
              </div>
            </div>
            <div class="high-hopes-animation-grid">
              <div><div class="high-hopes-animation high-hopes-fire-stage">
                <img class="high-hopes-fire-scene" src="${Nt}" alt="" aria-hidden="true" />
                <img class="high-hopes-fire-background" src="${Se}" alt="" aria-hidden="true" />
                <img class="high-hopes-fire-frames" src="${$e}" alt="Animated fire using thirteen hand-drawn frames" />
              </div></div>
              <div><div class="high-hopes-animation high-hopes-helicopter-stage" style="background-image: url('${Ut}')">
                <img src="${ge}" alt="Animated helicopter against the sky from the third game scene" />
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
            <video poster="${bt}" autoplay muted loop playsinline preload="auto" data-controls-video src="${mt}" aria-label="High Hopes game controls demonstration"></video>
          </div>
        </div>
      </section>
    </article>
    ${re("higher-hopes")}
    ${ee()}`}const ds="/assets/bocil-header-DluoAKXD.png",hs="/assets/bocil-history-BdtmNIuU.mp4",gs="/assets/bocil-solution-robot-CKRyj0qD.mp4",us="/assets/bocil-homepage-BpmftuHf.png",ms="/assets/bocil-notification-D4vzl0MM.png",bs="/assets/bocil-calendar-C1sdgfqM.mp4",vs="/assets/bocil-focus-blurry-DOryg3wu.png",ys="/assets/bocil-timer-D1rEnOip.png";function fs(){return`
    <article class="bocil-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media"><div class="bocil-image"><img src="${us}" alt="Bocil macOS application home screen" /></div></div>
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
        <img src="${ds}" alt="Bocil robot prototypes beside the macOS companion app" />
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
          <video autoplay muted loop playsinline preload="auto" aria-label="Bocil physical robot companions demonstration"><source src="${gs}" type="video/mp4" /></video>
        </div>
      </section>

      <section class="bocil-dark bocil-feature">
        <div class="bocil-feature-intro bocil-shell">
            <h2>Feature #1<br /><span>Productivity</span></h2>
            <p>Bocil turns conversations into actions, letting users create or update calendar events simply by talking. Upcoming events are synced to the desktop app with reminders when it’s time.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row" data-grain-media>
          <figure class="bocil-notification-panel"><div class="bocil-image"><img src="${ms}" alt="Bocil calendar reminders in Notification Center" /></div></figure>
          <figure class="bocil-calendar-panel"><div class="bocil-image"><video autoplay muted loop playsinline preload="auto" aria-label="Bocil calendar and productivity demonstration"><source src="${bs}" type="video/mp4" /></video></div></figure>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--focus">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Feature #2<br /><span>Focus</span></h2>
          <p>Bocam (Bocil Camera) turns Bocil into a focus companion, letting users set their own focus timer while Bocil keeps them on track. If users reach for their phone, Bocil notices and responds to bring their attention back.</p>
        </div>
        <div class="bocil-feature-media bocil-media-row bocil-focus-media" data-grain-media>
          <figure><div class="bocil-image"><img src="${ys}" alt="Bocil focus timer interface" /></div></figure>
          <figure><div class="bocil-image"><img src="${vs}" alt="Bocam focus session interface with visual focus feedback" /></div></figure>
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
              <source src="${hs}" type="video/mp4" />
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
            <video autoplay muted loop playsinline preload="auto" aria-label="Bocil macOS home screen demonstration"><source src="${Me}" type="video/mp4" /></video>
          </div>
        </div>
      </section>
    </article>
    ${re("bocil")}
    ${ee()}`}const ws="/assets/grab-poster-1-BJPzq6wr.png",_s="/assets/grab-poster-2-NfOcc-OH.png",ks="/assets/grab-comms-1-DQ2Ak-J4.png",xs="/assets/grab-comms-2-Ci5olkYB.png",$s="/assets/grab-comms-3-JRb2oaFG.png",Ss="/assets/grab-comms-4-Ci9lNdHD.png",Ce="/assets/grab-card-3-BfOkbL94.png",Ae="/assets/grab-card-4-BH3NsDgJ.png",Be="/assets/grab-card-5-C6ELJf2V.png";function ue(s,a,t){return`<div class="grab-header-card" tabindex="0" role="img" aria-label="${t}; hover or focus to see reverse">
    <div class="grab-cover-card">
      <img class="grab-cover-face" src="${s}" alt="" />
      <img class="grab-cover-face grab-cover-back" src="${a}" alt="" />
    </div>
  </div>`}function Cs(){return`
    <article class="bocil-case grab-case">
      <section class="bocil-hero bocil-shell" aria-labelledby="grab-title">
        <div class="bocil-hero-media grab-hero-media">
          <div class="grab-header-cards">
            ${ue(Ce,Be,"GrabMerchant restaurant card")}
            ${ue(ve,ye,"GrabMerchant delivery card")}
            ${ue(Ae,Be,"GrabMerchant food card")}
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
                  <img src="${ws}" alt="Agent Reference Merchant program poster explaining registration, training, referrals, and incentives" loading="lazy" />
                  <img src="${_s}" alt="Four steps to start selling on GrabMerchant onboarding poster" loading="lazy" />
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
                  <img src="${ks}" alt="UMKM GoesDigital competition promotional graphic in story format" loading="lazy" />
                  <img src="${xs}" alt="UMKM GoesDigital competition promotional graphic in feed format" loading="lazy" />
                  <div class="grab-comms-messages">
                    <img src="${$s}" alt="GrabMerchant welcome message inviting merchants to complete their menu and operating hours" loading="lazy" />
                    <img src="${Ss}" alt="GrabMerchant registration reminder asking merchants to answer a call from Grab" loading="lazy" />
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
                  <img src="${ve}" alt="GrabMerchant e-money card featuring a merchant handing an order to a delivery driver" loading="lazy" />
                  <img src="${ye}" alt="GrabMerchant e-money card reverse with branded storefront pattern" loading="lazy" />
                  <img src="${Ce}" alt="GrabMerchant e-money card featuring a restaurant serving a customer" loading="lazy" />
                  <img src="${Ae}" alt="GrabMerchant e-money card featuring a merchant presenting a meal" loading="lazy" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

    </article>
    ${re("grab")}
    ${ee()}`}const Pe="/assets/brewtime-list-BqYdrzOP.png",As="/assets/brewtime-edit-BnEzW-M7.png",Bs="/assets/brewtime-timer-Bodybwni.mp4",Ps="/assets/brewtime-custom-recipe-kQXP5dBu.mp4",Es="/assets/brewtime-prototype-DbxP79uu.png",Ts="/assets/brewtime-recipe-menu-BDC5Tnzv.png";function Ls(){return`
    <article class="bocil-case brewtime-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media brewtime-hero-media">
          <div class="brewtime-screens">
            <img src="${Pe}" alt="BrewTime recipe list with V60 selected" />
            <img src="${ce}" alt="BrewTime V60 timer guiding the Bloom brewing step" />
            <img src="${As}" alt="BrewTime recipe editor with ingredients and brewing steps" />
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
            <video data-playback-rate="0.75" autoplay muted loop playsinline preload="metadata" poster="${ce}" aria-label="BrewTime guided timer demonstration"><source src="${Bs}" type="video/mp4" /></video>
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
            <video data-playback-rate="0.75" autoplay muted loop playsinline preload="metadata" poster="${ce}" aria-label="BrewTime custom recipe creation and editing demonstration"><source src="${Ps}" type="video/mp4" /></video>
            <div class="brewtime-recipe-menu"><img src="${Ts}" alt="BrewTime menu with Edit Recipe and Add Recipe options" /></div>
          </div>
        </div>
      </section>
      <section class="bocil-feature brewtime-prototype">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Building<br /><span>the prototype</span></h2>
          <p>I focused on developing the timer in SwiftUI, exploring how to handle multiple timed steps, manage state changes, and create smooth transitions throughout the brewing process.</p>
        </div>
        <div class="bocil-history-media bocil-shell">
          <div class="bocil-image"><img src="${Es}" alt="BrewTime timer prototype in Xcode showing SwiftUI code and the V60 timer preview" /></div>
        </div>
      </section>
      <section class="bocil-feature brewtime-final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final design<br /><span>&amp; coded prototype</span></h2>
          <p>The final prototype brings the recipe setup and guided timer together into a working iOS brewing experience.</p>
        </div>
        <div class="brewtime-final-showcase" aria-label="BrewTime final recipe list, guided timer, and recipe editor">
          <img class="brewtime-final-list" src="${Pe}" alt="BrewTime recipe selection" />
          <img class="brewtime-final-timer" src="${ce}" alt="BrewTime guided brewing timer" />
          <div class="brewtime-final-edit"><img src="${De}" alt="BrewTime recipe steps 3 and 4, Add Step, total brew time, and Delete Recipe" /></div>
        </div>
      </section>
    </article>
    ${re("brewtime")}
    ${ee()}`}const Ms="/assets/typelab-prototype-coding-B8oBNLBW.png",Ds="/assets/typelab-final-mockup-composited-DTaKMWwd.png",js="/assets/typelab-system-preview-ssFIE1uV.png",Is="/assets/typelab-system-compare-BIkm5fJj.png",qs="/assets/typelab-compose-guidelines-jE7D_rcj.png",zs="/assets/typelab-compose-style-B1TuQ9_k.png",Fs="/assets/typelab-system-clean-BgYkVVjA.mp4";function Rs(){return`
    <article class="bocil-case typelab-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media typelab-hero-media"><div class="bocil-image"><img src="${Te}" alt="TypeLab Compose interface with typography controls and a layout canvas" /></div></div>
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
            <figure class="typelab-system-screenshot"><img src="${js}" alt="TypeLab System Preview showing type hierarchy, scale, font pairing, and style controls" /></figure>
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
            <figure class="typelab-system-screenshot"><img src="${Is}" alt="TypeLab Compare showing SF Pro and Courier New side by side with controls for each text role" /></figure>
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
            <video autoplay muted loop playsinline preload="metadata" aria-label="TypeLab System Setup demonstration"><source src="${Fs}" type="video/mp4" /></video>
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
            <div class="typelab-compose-guidelines"><img src="${qs}" alt="TypeLab layout guidelines menu with column, margin, and gutter controls" /></div>
            <img class="typelab-compose-style" src="${zs}" alt="TypeLab style menu with typography and alignment controls" />
          </figure>
          <figure class="typelab-compose-video">
            <video autoplay muted loop playsinline preload="metadata" aria-label="TypeLab Compose canvas demonstration"><source src="${Le}" type="video/mp4" /></video>
          </figure>
        </div>
      </section>

      <section class="bocil-dark bocil-feature bocil-feature--personal">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Building<br /><span>the prototype</span></h2>
          <p>Coding TypeLab was a big part of the exploration for me. I built the app in SwiftUI, which pushed me to translate the typography rules I had been learning into actual behaviours and controls that worked in a real product.</p>
        </div>
        <div class="bocil-history-media bocil-shell">
          <div class="bocil-image"><img src="${Ms}" alt="TypeLab SwiftUI prototype in Xcode with an iPad preview of the typography system" /></div>
        </div>
      </section>

      <section class="bocil-feature bocil-feature--final">
        <div class="bocil-feature-intro bocil-shell">
          <h2>Final design and<br /><span>coded prototype</span></h2>
          <p>The final prototype brings System Setup and Compose together, letting users build a type system and immediately experiment with it on a flexible canvas.</p>
        </div>
        <div class="bocil-final-showcase typelab-final-showcase">
          <div class="bocil-image typelab-final-image"><img src="${Ds}" alt="TypeLab Compose interface on a graphite iPad beside an Apple Pencil on a gray concrete tabletop" /></div>
        </div>
      </section>
    </article>
    ${re("typelab")}
    ${ee()}`}function Z({cx:s,cy:a,w:t,h:i=50,lines:n,emphasis:c=!1,dashed:m=!1}){const g=s-t/2,$=a-i/2,E=i/2,A=19,C=a-(n.length-1)*A/2,B=n.map((x,q)=>`<text class="ap-node-text${q===0?" is-title":""}" x="${s}" y="${C+q*A}">${x}</text>`).join("");return`<g class="ap-node${c?" is-emphasis":""}${m?" is-dashed":""}">
    <rect class="ap-stroke" x="${g}" y="${$}" width="${t}" height="${i}" rx="${E}" />
    <rect class="ap-stroke-echo" x="${g+1.4}" y="${$+1.8}" width="${t-1}" height="${i-1}" rx="${E}" />
    ${B}
  </g>`}const ne=(s,a=!1)=>`<path class="ap-arrow${a?" is-dashed":""}" d="${s}" marker-end="url(#ap-arrowhead)" />`;function Hs(){return`<figure class="adapenyu-flow" aria-label="AdaPenyu workflow: divers and citizen scientists take photos and import them to the Mac app to log conditions and match turtles; rangers take photos and use AdaPenyu mobile to add information and match or add a turtle, then a scientist rechecks the record. All records are exported via CSV or an optional external API.">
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
          ${ne("M321 179 V258")}
          ${ne("M729 153 H793")}
          ${ne("M916 193 V258")}
          ${ne("M321 312 V339")}
          ${ne("M916 312 V342")}
          ${ne("M420 370 H808")}
          <path class="ap-arrow" d="M916 396 V423 H1024 V448" marker-end="url(#ap-arrowhead)" />
          <path class="ap-arrow is-dashed" d="M916 423 H808 V448" marker-end="url(#ap-arrowhead)" />
        </g>
        <text class="ap-caption" x="614" y="358" text-anchor="middle">Records ready for export</text>

        <!-- Nodes -->
        ${Z({cx:321,cy:153,w:196,lines:["Take photo"]})}
        ${Z({cx:651,cy:153,w:154,lines:["Take photo"]})}
        ${Z({cx:916,cy:153,w:240,h:80,lines:["AdaPenyu mobile","Add information","Match or add a turtle"],emphasis:!0})}
        ${Z({cx:321,cy:286,w:196,lines:["Import photos to Mac"]})}
        ${Z({cx:916,cy:286,w:210,lines:["Scientist recheck"]})}
        ${Z({cx:321,cy:370,w:196,h:58,lines:["Log conditions","and match turtles"]})}
        ${Z({cx:916,cy:370,w:210,h:52,lines:["Export data"],emphasis:!0})}
        ${Z({cx:808,cy:476,w:168,h:54,lines:["External API","(optional)"],dashed:!0})}
        ${Z({cx:1024,cy:476,w:168,h:54,lines:["CSV export","AdaPenyu macOS"]})}
      </svg>
    </div>
  </figure>`}const Ie="/assets/adapenyu-iter-callout-after-CKNihNIe.png",qe="/assets/adapenyu-iter-callout-before-CRFLCyVh.png",ze="/assets/adapenyu-iter-capture-after-1-MmjJdLxH.png",Fe="/assets/adapenyu-iter-capture-after-2-zixdojnl.png",Re="/assets/adapenyu-iter-capture-before-1-0Utq6au4.png",He="/assets/adapenyu-iter-capture-before-2-q5sp2mrr.png",Oe="/assets/adapenyu-iter-condition-after-BMSwDa8_.png",Ge="/assets/adapenyu-iter-condition-before-1-uizc3F_3.png",Ye="/assets/adapenyu-iter-condition-before-2-DCnOxiPi.png",Ve="/assets/adapenyu-iter-condition-sheet-BwMHtMc5.png",We="/assets/adapenyu-iter-map-after-Wyb4ygEt.png",Ue="/assets/adapenyu-iter-map-before-FFU--qt7.png",Ne="/assets/adapenyu-iter-match-after-hkIUpAEr.png",Ke="/assets/adapenyu-iter-match-before-CDfOdX3y.png",Qe={"adapenyu-match.mp4":{width:1440,height:2698,poster:"posters/adapenyu-match.jpg"},"adapenyu-photograph.mp4":{width:1440,height:2698,poster:"posters/adapenyu-photograph.jpg"},"adapenyu-sighting.mp4":{width:1440,height:2698,poster:"posters/adapenyu-sighting.jpg"},"bocil-calendar.mp4":{width:2218,height:1392,poster:"posters/bocil-calendar.jpg"},"bocil-history.mp4":{width:2218,height:1384,poster:"posters/bocil-history.jpg"},"bocil-home-screen.mp4":{width:2218,height:1392,poster:"posters/bocil-home-screen.jpg"},"bocil-solution-robot.mp4":{width:1920,height:1080,poster:"posters/bocil-solution-robot.jpg"},"brewtime-custom-recipe.mp4":{width:1440,height:2698,poster:"posters/brewtime-custom-recipe.jpg"},"brewtime-home-timer.mp4":{width:1440,height:2698,poster:"posters/brewtime-home-timer.jpg"},"brewtime-timer.mp4":{width:1440,height:2698,poster:"posters/brewtime-timer.jpg"},"high-hopes-controls.mp4":{width:3120,height:1440,poster:"posters/high-hopes-controls.jpg"},"typelab-canvas-clean.mp4":{width:1920,height:1392,poster:"posters/typelab-canvas-clean.jpg"},"typelab-system-clean.mp4":{width:1920,height:1392,poster:"posters/typelab-system-clean.jpg"},"about-gabriella.jpeg":{width:1078,height:1438},"adapenyu-cover-cam.webp":{width:576,height:1220},"adapenyu-cover-map.webp":{width:624,height:1352},"adapenyu-detail.png":{width:806,height:1392},"adapenyu-filter.png":{width:590,height:1197},"adapenyu-hero-mac.webp":{width:2400,height:1546},"adapenyu-hero-phone.webp":{width:760,height:1607},"adapenyu-iter-callout-after.png":{width:815,height:1100},"adapenyu-iter-callout-before.png":{width:815,height:1100},"adapenyu-iter-capture-after-1.png":{width:664,height:1440},"adapenyu-iter-capture-after-2.png":{width:664,height:1440},"adapenyu-iter-capture-before-1.png":{width:649,height:1440},"adapenyu-iter-capture-before-2.png":{width:662,height:1440},"adapenyu-iter-condition-after.png":{width:665,height:1440},"adapenyu-iter-condition-before-1.png":{width:663,height:1440},"adapenyu-iter-condition-before-2.png":{width:663,height:1440},"adapenyu-iter-condition-sheet.png":{width:806,height:1360},"adapenyu-iter-map-after.png":{width:663,height:1440},"adapenyu-iter-map-before.png":{width:662,height:1440},"adapenyu-iter-match-after.png":{width:664,height:1440},"adapenyu-iter-match-before.png":{width:662,height:1440},"adapenyu-map.png":{width:624,height:1352},"bocil-beach-night.jpg":{width:2400,height:1350},"bocil-focus-blurry.png":{width:1952,height:1224},"bocil-header.png":{width:3024,height:1608},"bocil-homepage.png":{width:1274,height:758},"bocil-notification.png":{width:1140,height:1130},"bocil-timer.png":{width:646,height:762},"brewtime-edit.png":{width:1206,height:2622},"brewtime-final-background.png":{width:3392,height:3392},"brewtime-final-wallpaper.jpg":{width:6016,height:6016},"brewtime-list.png":{width:1206,height:2622},"brewtime-prototype.png":{width:1922,height:1248},"brewtime-recipe-bottom-reference.png":{width:640,height:976},"brewtime-recipe-menu.png":{width:1550,height:936},"brewtime-timer.png":{width:1206,height:2622},"grab-card-1.png":{width:2022,height:1276},"grab-card-2.png":{width:2022,height:1276},"grab-card-3.png":{width:2022,height:1276},"grab-card-4.png":{width:2022,height:1276},"grab-card-5.png":{width:2022,height:1276},"grab-comms-1.png":{width:2160,height:3840},"grab-comms-2.png":{width:2160,height:2700},"grab-comms-3.png":{width:1578,height:888},"grab-comms-4.png":{width:1592,height:896},"grab-poster-1.png":{width:2160,height:3840},"grab-poster-2.png":{width:2181,height:2698},"grabmerchant-app-icon.png":{width:512,height:512},"high-hopes-character-arm.png":{width:348,height:827},"high-hopes-character-hand.png":{width:163,height:174},"high-hopes-character-handsUp.png":{width:724,height:1209},"high-hopes-character-headLeft.png":{width:321,height:270},"high-hopes-character-headRight.png":{width:321,height:270},"high-hopes-character-headStraight.png":{width:322,height:269},"high-hopes-character-hold.png":{width:152,height:153},"high-hopes-character-jump.png":{width:647,height:825},"high-hopes-character-right.png":{width:1059,height:1033},"high-hopes-character-sit.png":{width:474,height:828},"high-hopes-cliff1.png":{width:879,height:1260},"high-hopes-cliff2.png":{width:730,height:1417},"high-hopes-cliff3.png":{width:765,height:1524},"high-hopes-control-poster.png":{width:3120,height:1440},"high-hopes-cover-hover.png":{width:4194,height:5714},"high-hopes-end-story.png":{width:1748,height:804},"high-hopes-env-branch1.png":{width:304,height:210},"high-hopes-env-branch2.png":{width:250,height:314},"high-hopes-env-branch3.png":{width:1069,height:501},"high-hopes-env-crack1.png":{width:1673,height:443},"high-hopes-env-crack2.png":{width:1176,height:438},"high-hopes-env-crack3.png":{width:999,height:328},"high-hopes-env-leaves1.png":{width:459,height:398},"high-hopes-env-leaves2.png":{width:406,height:399},"high-hopes-env-leaves3.png":{width:498,height:454},"high-hopes-env-leaves4.png":{width:381,height:201},"high-hopes-env-rope1.png":{width:1847,height:676},"high-hopes-env-rope2.png":{width:1301,height:479},"high-hopes-env-rope3.png":{width:109,height:790},"high-hopes-env-ropestone.png":{width:356,height:157},"high-hopes-env-tree.png":{width:656,height:2621},"high-hopes-final-forest.png":{width:2645,height:1653},"high-hopes-fire-background.png":{width:2796,height:1290},"high-hopes-fire-scene.png":{width:4194,height:5714},"high-hopes-fire.webp":{width:1400,height:646},"high-hopes-grass1.png":{width:1037,height:1382},"high-hopes-grass2.png":{width:1014,height:398},"high-hopes-grass3.png":{width:1025,height:1208},"high-hopes-grass4.png":{width:1048,height:507},"high-hopes-grass5.png":{width:1811,height:594},"high-hopes-ground.png":{width:3002,height:352},"high-hopes-header-left.png":{width:1748,height:804},"high-hopes-header-middle.png":{width:1748,height:804},"high-hopes-header-right.png":{width:1748,height:804},"high-hopes-helicopter-sky.png":{width:4194,height:1378},"high-hopes-helicopter.gif":{width:720,height:604},"high-hopes-home-screen.png":{width:1748,height:804},"high-hopes-homepage-left.png":{width:4458,height:3134},"high-hopes-homepage-right.png":{width:4458,height:3134},"high-hopes-monkey-reference.png":{width:612,height:612},"high-hopes-moss-bottom.png":{width:1422,height:381},"high-hopes-moss-top.png":{width:1182,height:414},"high-hopes-moss.png":{width:1422,height:839},"high-hopes-opening-story.png":{width:1748,height:804},"high-hopes-scene-1.png":{width:6014,height:6032},"high-hopes-scene-1.webp":{width:2200,height:2207},"high-hopes-scene-2.png":{width:4194,height:6923},"high-hopes-scene-2.webp":{width:2200,height:3632},"high-hopes-scene-3.png":{width:4194,height:4923},"high-hopes-scene-3.webp":{width:2200,height:2582},"high-hopes-sky1.png":{width:1294,height:2340},"high-hopes-sky2.png":{width:1304,height:1777},"high-hopes-stone1.png":{width:738,height:459},"high-hopes-stone2.png":{width:540,height:386},"high-hopes-stone3.png":{width:348,height:300},"high-hopes-tribute.png":{width:1748,height:804},"high-hopes-wood-texture.jpg":{width:1200,height:2400},"posters/adapenyu-match.jpg":{width:720,height:1349},"posters/adapenyu-photograph.jpg":{width:1280,height:2398},"posters/adapenyu-sighting.jpg":{width:720,height:1349},"posters/bocil-calendar.jpg":{width:1280,height:804},"posters/bocil-history.jpg":{width:1280,height:798},"posters/bocil-home-screen.jpg":{width:1280,height:804},"posters/bocil-solution-robot.jpg":{width:1280,height:720},"posters/brewtime-custom-recipe.jpg":{width:1280,height:2398},"posters/brewtime-home-timer.jpg":{width:1280,height:2398},"posters/brewtime-timer.jpg":{width:1280,height:2398},"posters/high-hopes-controls.jpg":{width:1280,height:590},"posters/typelab-canvas-clean.jpg":{width:1280,height:928},"posters/typelab-system-clean.jpg":{width:1280,height:928},"previews/brewtime-final-wallpaper.webp":{width:1280,height:1280},"previews/brewtime-recipe-bottom-reference.webp":{width:640,height:976},"previews/grab-card-1.webp":{width:1280,height:808},"previews/grab-card-2.webp":{width:1280,height:808},"previews/high-hopes-homepage-left.webp":{width:1280,height:900},"previews/high-hopes-homepage-right.webp":{width:1280,height:900},"previews/sustainopia-cover.webp":{width:1280,height:719},"sustainopia-birdeye.png":{width:2708,height:1588},"sustainopia-challenge-1.png":{width:1004,height:704},"sustainopia-challenge-2.png":{width:1016,height:866},"sustainopia-challenge-3.png":{width:1052,height:942},"sustainopia-challenge-4.png":{width:1123,height:1093},"sustainopia-communal.png":{width:2858,height:1608},"sustainopia-concept-1.png":{width:1030,height:954},"sustainopia-concept-2.png":{width:1024,height:952},"sustainopia-concept-3.png":{width:1008,height:948},"sustainopia-cover.png":{width:1512,height:849},"sustainopia-drawing-1.png":{width:1854,height:1268},"sustainopia-drawing-2.png":{width:1812,height:1268},"sustainopia-drawing-3.png":{width:3536,height:1268},"sustainopia-drawing-4.png":{width:5004,height:1268},"sustainopia-final-site-plan.png":{width:2138,height:1449},"sustainopia-header-top-view.png":{width:3484,height:1960},"sustainopia-hero.png":{width:7017,height:3794},"sustainopia-pet.png":{width:2858,height:1608},"sustainopia-picnic.png":{width:2858,height:1608},"sustainopia-site-plan.png":{width:942,height:1432},"sustainopia-strategy-1.png":{width:1140,height:948},"sustainopia-strategy-2.png":{width:1120,height:966},"sustainopia-strategy-3.png":{width:1066,height:918},"sustainopia-strategy-4.png":{width:1068,height:1194},"sustainopia-strategy-5.png":{width:1064,height:898},"sustainopia-strategy-6.png":{width:1076,height:1024},"sustainopia-title.png":{width:3086,height:629},"textureee.png":{width:1440,height:1024},"torn-paper.png":{width:736,height:736},"typelab-compose-guidelines.png":{width:964,height:1632},"typelab-compose-style.png":{width:859,height:1832},"typelab-compose.png":{width:1616,height:1182},"typelab-final-mockup-composited.png":{width:3344,height:1882},"typelab-final-mockup-expanded.png":{width:1672,height:941},"typelab-final-screen-original.png":{width:2752,height:2064},"typelab-prototype-coding.png":{width:1936,height:1214},"typelab-system-compare.png":{width:2752,height:2064},"typelab-system-preview.png":{width:2752,height:2064}},Os=Object.assign({"../assets/adapenyu-iter-callout-after.png":Ie,"../assets/adapenyu-iter-callout-before.png":qe,"../assets/adapenyu-iter-capture-after-1.png":ze,"../assets/adapenyu-iter-capture-after-2.png":Fe,"../assets/adapenyu-iter-capture-before-1.png":Re,"../assets/adapenyu-iter-capture-before-2.png":He,"../assets/adapenyu-iter-condition-after.png":Oe,"../assets/adapenyu-iter-condition-before-1.png":Ge,"../assets/adapenyu-iter-condition-before-2.png":Ye,"../assets/adapenyu-iter-condition-sheet.png":Ve,"../assets/adapenyu-iter-map-after.png":We,"../assets/adapenyu-iter-map-before.png":Ue,"../assets/adapenyu-iter-match-after.png":Ne,"../assets/adapenyu-iter-match-before.png":Ke}),Xe=s=>Os[`../assets/adapenyu-iter-${s}.png`],Gs=s=>{const{width:a,height:t}=Qe[`adapenyu-iter-${s}.png`];return`${a} / ${t}`},Ys=({top:s,bottom:a,reach:t,title:i,text:n=""})=>`
  <span class="ap-note" style="--top:${s}%;--bottom:${a}%${t?`;--reach:${t}%`:""}" aria-hidden="true">
    <span><b>${i}</b>${n}</span>
  </span>`,F=(s,a,{notes:t=[],crop:i=!1,extra:n=""}={})=>`
  <div class="ap-screen${i?" ap-screen--crop":""}${n?" ap-screen--clip":""}" style="aspect-ratio:${Gs(s)}">
    <img src="${Xe(s)}" alt="${a}" />
    ${n}
    ${t.map(Ys).join("")}
  </div>`,W=(s,a,t,{notes:i=!1,crop:n=!1}={})=>`
  <figure class="ap-iter-card is-${s}">
    <div class="ap-iter-stage${i?" has-notes":""}${n?" is-crop":""}">
      <div class="ap-iter-screens">${a}</div>
    </div>
    <figcaption><h3>${s==="before"?"Before":"After"}</h3><p>${t}</p></figcaption>
  </figure>`,Vs=`
  <span class="ap-sheet-scrim" aria-hidden="true"></span>
  <span class="ap-sheet-tap" aria-hidden="true"></span>
  <img class="ap-sheet" src="${Xe("condition-sheet")}" alt="" aria-hidden="true" />`;function Ws(){return`
    <section class="bocil-dark adapenyu-iterations">
      <div class="bocil-section-intro bocil-shell">
        <h2>Testing<br /><span>&amp; Iteration</span></h2>
        <div><p>We tested AdaPenyu with conservationists and researchers from two organisations, evaluating photo capture, potential matches, and sighting logs to identify usability improvements.</p></div>
      </div>
      <div class="bocil-shell ap-iter-list">
        ${[[W("before",F("map-before","Previous home screen with a small map overview inside a card and a weak camera button"),"The small map made sightings harder to explore, forcing users to search manually without filters. The camera also lacked visual priority.",{}),W("after",F("map-after","Redesigned full-screen map with date filter, sighting count, and a prominent camera button",{notes:[{top:8,bottom:16.5,title:"Filter controls",text:"Refined filter layout with a total sighting count."},{top:19.5,bottom:88,title:"Expanded map",text:"Expanded to full-screen view."},{top:91,bottom:97.5,title:"Highlighted camera",text:"Emphasised as the primary action."}]}),"I expanded the map, added filters for easier exploration, and highlighted the camera as the primary action.",{notes:!0})],[W("before",F("callout-before","Map callout bubble for Adelotte covering nearby pins",{crop:!0}),"The map callout obstructed nearby pins, limiting map visibility and requiring users to dismiss it before exploring other sightings.",{crop:!0}),W("after",F("callout-after","Selected sighting shown as a card above the bottom navigation, leaving map pins visible",{crop:!0,notes:[{top:37,bottom:78,reach:40,title:"Map callout",text:"Moved the card to the bottom."}]}),"I replaced the map callout with a bottom card, keeping map pins visible and allowing users to explore sightings without interruption.",{notes:!0,crop:!0})],[W("before",F("capture-before-1","Previous identify screen with separate left and right side buttons")+F("capture-before-2","Previous progress page for confirming photos before matching"),"Taking another photo required navigating to a separate page. Retake actions were unclear, while duplicated left/right controls created confusion."),W("after",F("capture-after-1","Redesigned capture screen with an inactive Match button and a single left/right control")+F("capture-after-2","Capture screen after both photos, with an active Match button, retake chip, and completed sides",{notes:[{top:5.5,bottom:20,title:"Match button",text:"Clear active/ inactive states to reduce confusion."},{top:76,bottom:83,title:"Unified selection"}]}),"I kept the entire capture flow on one screen, simplified left/right selection into a single control, clarified the Match action, and added a progress tracker to show completed photos.",{notes:!0})],[W("before",F("match-before","Previous possible matches screen with long text descriptions under each photo"),"Match results had too much text, distracting users from the photos. User testing highlighted the need for direct visual comparison."),W("after",F("match-after","Redesigned possible matches with your photo above the best match and horizontally scrolling alternatives",{notes:[{top:14.5,bottom:64,title:"Photo comparison",text:"Your photo sits right above the best match."}]}),"Prioritized photos, switched to horizontal scrolling for easier comparison, and removed unnecessary descriptions.",{notes:!0})],[W("before",F("condition-before-1","Previous log sighting form with a single body condition toggle and limited body areas")+F("condition-before-2","Previous condition form allowing one condition per body area"),"Limited condition types and body areas, making it difficult to record multiple conditions in the same location."),W("after",F("condition-after","Redesigned body condition screen: tap a spot on the turtle to open a detailed sheet with condition, commensal, notes, and image",{extra:Vs}),"Redesigned the input flow with dedicated sheets for each condition, supporting multiple entries per area and precise body selection for easier input.")]].map(a=>`<div class="ap-iter">${a.join("")}</div>`).join("")}
      </div>
    </section>`}const me=`
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,Us="/assets/adapenyu-hero-mac-B0JPar8M.webp",Ns="/assets/adapenyu-hero-phone-lOIHyRYC.webp",Ks="/assets/adapenyu-photograph-DnbgUZoS.mp4",Qs="/assets/adapenyu-photograph-Cj2XQpYw.jpg",Xs="/assets/adapenyu-match-BfywYgj4.mp4",Js="/assets/adapenyu-match-qfijm1w6.jpg",Zs="/assets/adapenyu-sighting-CYepLQ2i.mp4",ea="/assets/adapenyu-sighting-Ds5QA74C.jpg",ta="/assets/adapenyu-map-CiqGzlQB.png",sa="/assets/adapenyu-filter-CsUYaqJU.png",aa="/assets/adapenyu-detail-CZMN3y4i.png",ia="https://apps.apple.com/id/app/adapenyu/id6804198634",oa="https://www.adapenyu.com",na=[{outlet:"detikINET",url:"https://inet.detik.com/cyberlife/d-8778572/keren-anak-muda-ri-bikin-face-id-untuk-identifikasi-penyu"},{outlet:"kumparanTECH",url:"https://kumparan.com/kumparantekno/apple-developer-academy-dan-institute-cetak-840-talenta-digital-berkualitas-28gDMfQtxPL"},{outlet:"Suara Garut",url:"https://suaragarut.id/anak-muda-kembangkan-adapenyu"}],be='target="_blank" rel="noopener noreferrer"';function ra(){return`
    <article class="bocil-case adapenyu-case">
      <section class="bocil-hero bocil-shell">
        <div class="bocil-hero-media adapenyu-hero-media">
          <div class="adapenyu-hero-devices">
            <img class="adapenyu-hero-mac" src="${Us}" alt="AdaPenyu macOS dashboard showing observed turtles, sightings over time, a map of sighting locations, and recent sightings" />
            <img class="adapenyu-hero-phone" src="${Ns}" alt="AdaPenyu iOS app identifying a sea turtle from a photo" />
          </div>
        </div>
        <div class="bocil-overview">
          <div class="adapenyu-title-row">
            <h1>AdaPenyu <span class="adapenyu-wip">(in progress)</span></h1>
            <a class="adapenyu-status" href="${ia}" ${be}>Live on the App Store ${me}</a>
          </div>
          <p class="bocil-deck"><span>Connecting rangers and marine scientists through sea</span> <span>turtle reidentification and shared sighting records.</span></p>
          <div class="bocil-overview-grid">
            <div class="bocil-context">
              <p>Working with Bali Sea Turtle Society, my team and I developed AdaPenyu, a conservation tool connecting field observations with long-term research. As the team’s product designer and developer, I helped shape the experience across iOS, macOS, and web, enabling rangers to photograph turtles, review potential matches, and log sightings while giving scientists a way to revisit and manage records over time.</p>
              <div class="bocil-briefs">
                <div><h2>Website</h2>
                  <ul class="adapenyu-links">
                    <li><a href="${oa}" ${be}><span>adapenyu.com</span>${me}</a></li>
                  </ul>
                </div>
                <div><h2>Featured in</h2>
                  <ul class="adapenyu-links">
                    ${na.map(({outlet:s,url:a})=>`<li><a href="${a}" ${be}><span>${s}</span>${me}</a></li>`).join("")}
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
        <div class="bocil-shell">${Hs()}</div>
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
              <video autoplay muted loop playsinline preload="auto" poster="${Qs}" aria-label="AdaPenyu camera guiding a ranger to photograph the left and right side of a sea turtle’s head"><source src="${Ks}" type="video/mp4" /></video>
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
              <video data-video-key="match" autoplay muted loop playsinline preload="metadata" poster="${Js}" aria-label="AdaPenyu possible matches: comparing facial scale patterns before confirming a turtle’s identity"><source src="${Xs}" type="video/mp4" /></video>
              <video data-video-key="sighting" hidden autoplay muted loop playsinline preload="metadata" poster="${ea}" aria-label="AdaPenyu log sighting form: location, behavior, tags, measurements, and body condition"><source src="${Zs}" type="video/mp4" /></video>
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
          <figure class="adapenyu-maps-side"><img class="adapenyu-maps-filter" src="${sa}" alt="Sort and filter sheet with unknown turtles, sorting, and activity on land and underwater" /></figure>
          <figure class="adapenyu-maps-main">
            <div class="adapenyu-maps-group">
              <div class="ap-screen adapenyu-maps-map" style="aspect-ratio:624 / 1352"><img src="${ta}" alt="AdaPenyu map of Kuta beach showing turtle sighting pins, a date filter, and a selected sighting card" /></div>
              <img class="adapenyu-maps-detail" src="${aa}" alt="Sighting detail sheet for Adelotte with photo, date, time, location, coordinates, behavior, and notes" />
            </div>
          </figure>
        </div>
      </section>

      ${Ws()}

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
    ${re("adapenyu")}
    ${ee()}`}const la="/assets/sustainopia-communal-B8VwNRr5.png",ca="/assets/sustainopia-picnic-Bi48C5Gs.png",pa="/assets/sustainopia-pet-qXH5_Nxe.png",da="/assets/sustainopia-birdeye-U55hHNZT.png",ha="/assets/sustainopia-title-BlCZlE2X.png",ga="/assets/sustainopia-hero-C8-UpBDy.png",ua="/assets/sustainopia-header-top-view-BrwGWYkG.png",ma="/assets/sustainopia-site-plan-B7mkyY08.png",ba="/assets/sustainopia-challenge-1-C2Ya16jg.png",va="/assets/sustainopia-challenge-2-BqfA-xFQ.png",ya="/assets/sustainopia-challenge-3-CxKvQr-v.png",fa="/assets/sustainopia-challenge-4-TEDcQ9KV.png",wa="/assets/sustainopia-concept-1-D_uDiaHC.png",_a="/assets/sustainopia-concept-2-BzYtPmpp.png",ka="/assets/sustainopia-concept-3-Cp9MD3E_.png",xa="/assets/sustainopia-strategy-1-8-h7c8K5.png",$a="/assets/sustainopia-strategy-2-D3lZ0c54.png",Sa="/assets/sustainopia-strategy-3-K24FDVhf.png",Ca="/assets/sustainopia-strategy-4-DssrKbwj.png",Aa="/assets/sustainopia-strategy-5-DxwkmFJ4.png",Ba="/assets/sustainopia-strategy-6-BlFbpiGN.png",Pa="/assets/sustainopia-final-site-plan-CKm_sCBG.png",Ea="/assets/sustainopia-drawing-1-CNRsQfWQ.png",Ta="/assets/sustainopia-drawing-2-uN5p68iD.png",La="/assets/sustainopia-drawing-3-B6hoFR86.png",Ma="/assets/sustainopia-drawing-4-CM7vSdPH.png";function Da(){const s=[[Ea,"01 — Rainwater Harvesting + Pond Area Details"],[Ta,"02 — Vegetation and Animals Mapping"],[La,"03 — Section 1: Cross Section"],[Ma,"04 — Section 2: Longitudinal Section"]];return`
    <article class="bocil-case sustainopia-case">
      <section class="bocil-hero bocil-shell">
        <figure class="bocil-hero-media sustainopia-hero-media">
          <img src="${ua}" alt="Top view of Sustainopia’s circular public spaces, gardens, and green paths" fetchpriority="high" />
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
            <img src="${ma}" alt="Exploded site analysis showing road access, edge vegetation, and commercial and residential buildings around the site" loading="lazy" />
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
            ${[[ba,"Limited green<br />space","Buildings and roads with very little greenery"],[va,"Unprocessed water<br />causes mosquito","Standing water providing a breeding ground for mosquitoes"],[ya,"Lack of<br />Social Spaces","People isolated in separate outdoor spaces"],[fa,"Limited<br />Pet-Friendly Areas","A pet owner facing restrictions on pets in public spaces"]].map(([a,t,i],n)=>`
              <li>
                <div class="sustainopia-challenge-art"><img src="${a}" alt="${i}" loading="lazy" /></div>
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
            ${[[wa,"Sustainable<br />nature","A green habitat with trees, a pond, birds, and urban wildlife"],[_a,"Sense of<br />Community","People and pets sharing an inclusive communal space"],[ka,"Physical<br />well being","People exercising in three connected circular spaces"]].map(([a,t,i],n)=>`
              <li>
                <div class="sustainopia-concept-art"><img src="${a}" alt="${i}" loading="lazy" /></div>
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
            ${[[xa,"Natural Mosquito-<br />Repellent Plants","Planting around outdoor spaces to naturally repel mosquitoes"],[$a,"Communal<br />Area","Shaded communal seating and tables for people to gather"],[Sa,"Jogging<br />Track","A tree-lined jogging route connecting outdoor activities"],[Ca,"Rainwater<br />Harvesting","Sculptural rainwater collectors connected to underground storage"],[Aa,"Pet Friendly<br />Area","An outdoor area with play equipment for pets and their owners"],[Ba,"Fitness<br />Ground","Outdoor fitness equipment and exercise areas among trees"]].map(([a,t,i])=>`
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
            <figure class="sustainopia-plan-image"><img src="${Pa}" alt="Sustainopia final site plan with numbered locations for entrances, communal spaces, rainwater harvesting, pet areas, paths, and fitness facilities" loading="lazy" /></figure>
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
                ${s.map(([t,i])=>`<button class="sustainopia-zoom-trigger" type="button" data-zoom-src="${t}" data-zoom-label="${i}" aria-label="Enlarge ${i}"${a?' tabindex="-1"':""}><img src="${t}" alt="${a?"":i}" loading="eager" draggable="false" /></button>`).join("")}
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
              ${[[la,"Communal area"],[ca,"Picnic &amp; fitness area"],[pa,"Pet park area"],[da,"Bird-eye view perspective"]].map(([t,i])=>`<figure>
                <button type="button" class="sustainopia-zoom-trigger" data-zoom-src="${t}" data-zoom-label="${i}" aria-label="Enlarge ${i}"${a?' tabindex="-1"':""}><img src="${t}" alt="${i}" draggable="false" /></button>
                <figcaption>${i}</figcaption>
              </figure>`).join("")}
            </div>`).join("")}
          </div>
        </div>
        <figure class="sustainopia-ending">
          <img class="sustainopia-ending-photo" src="${ga}" alt="Sustainopia park aerial rendering" loading="lazy" />
          <img class="sustainopia-ending-title" src="${ha}" alt="Sustainopia" loading="lazy" />
        </figure>
      </section>
      ${ee()}
      <dialog class="sustainopia-lightbox" aria-label="Enlarged project image">
        <button type="button" class="sustainopia-lightbox-close" aria-label="Close enlarged image"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg></button>
        <div class="sustainopia-lightbox-scroll"><img alt="" /></div>
        <p class="sustainopia-lightbox-caption"></p>
      </dialog>
    </article>`}const ja="/assets/about-gabriella-DPTDeAYo.jpeg";function Ia(){return`
    <article class="about-page" id="about" aria-labelledby="about-title">
      <section class="about-introduction about-shell">
        <div class="about-intro-grid reveal">
          <div class="about-portrait"><img src="${ja}" alt="Gabriella outdoors in Bali" width="1078" height="1438" fetchpriority="high" /></div>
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
    ${ee()}`}const le=[[0,1,0,0],[.35,1,0,0],[1.05,1.7,-.55,.36],[4.35,1.7,-.55,.36],[5.2,1.7,.22,.36],[7.05,1.7,.22,.36],[8.15,1,0,0],[8.67,1,0,0]];function qa(s){const a=le.findIndex(m=>m[0]>s);if(a===0||a===-1)return le[a===0?0:le.length-1].slice(1);const t=le[a-1],i=le[a],n=(s-t[0])/(i[0]-t[0]),c=n*n*(3-2*n);return t.slice(1).map((m,g)=>m+(i[g+1]-m)*c)}function za(s){const a=document.querySelector("[data-bocil-preview-motion]"),t=a?.querySelector("video");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=a.closest(".project-visual"),n=i.querySelector(".bocil-motion-frame"),c=n?.getContext("2d");let m,g;const $=B=>{const[x,q,N]=qa(B);a.style.setProperty("--bocil-camera-zoom",x.toFixed(5)),a.style.setProperty("--bocil-camera-x",`${(q*100).toFixed(4)}%`),a.style.setProperty("--bocil-camera-y",`${(N*100).toFixed(4)}%`);const L=i.clientWidth,P=i.clientHeight,R=window.devicePixelRatio||1,j=`${B}:${L}:${P}:${R}`;if(c&&L&&P&&t.readyState>=2&&t.videoWidth&&g!==j){const I=Math.ceil(L*R),G=Math.ceil(P*R);(n.width!==I||n.height!==G)&&(n.width=I,n.height=G);const V=L*.8,te=V*t.videoHeight/t.videoWidth,e=V*x,o=te*x,p=L/2+q*V-e/2,b=P/2+N*te-o/2,f=10*x;try{c.setTransform(I/L,0,0,G/P,0,0),c.clearRect(0,0,L,P),c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.save(),c.beginPath(),c.moveTo(p+f,b),c.arcTo(p+e,b,p+e,b+o,f),c.arcTo(p+e,b+o,p,b+o,f),c.arcTo(p,b+o,p,b,f),c.arcTo(p,b,p+e,b,f),c.closePath(),c.clip(),c.drawImage(t,p,b,e,o),c.restore(),i.classList.add("has-motion-frame"),g=j}catch{c.restore(),i.classList.remove("has-motion-frame")}}},E=()=>{m=void 0,!s.aborted&&($(t.currentTime),!t.paused&&!t.ended&&(m=requestAnimationFrame(E)))},A=()=>$(t.currentTime),C=()=>{!m&&!s.aborted&&(m=requestAnimationFrame(E))};t.addEventListener("seeked",A,{signal:s}),t.addEventListener("loadeddata",A,{signal:s}),t.addEventListener("playing",C,{signal:s}),window.addEventListener("resize",A,{passive:!0,signal:s}),C(),s.addEventListener("abort",()=>{cancelAnimationFrame(m)},{once:!0}),A()}const de=s=>s*s*(3-2*s);function Fa(s,a){const t=s.findIndex(m=>m[0]>a);if(t===0)return s[0].slice(1);if(t===-1)return s[s.length-1].slice(1);const i=s[t-1],n=s[t],c=de((a-i[0])/(n[0]-i[0]));return i.slice(1).map((m,g)=>m+(n[g+1]-m)*c)}function Ra([s,a,t],i){if(i<s||i>t)return null;if(i<a){const c=i-s,m=Math.min(1,c/.2),g=1+.14*Math.sin(Math.PI*Math.min(1,c/(a-s)));return{scale:(.6+.4*de(m))*g,opacity:m,ripple:0,rippleOpacity:0}}const n=Math.min(1,(i-a)/(t-a));return{scale:1-.22*Math.sin(Math.PI*Math.min(1,n*2)),opacity:1-de(n),ripple:1+1.1*de(n),rippleOpacity:.9*(1-n)}}function Ha(s){const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.querySelectorAll("[data-camera-keys]").forEach(t=>{const i=t.querySelector("video");if(!i)return;let n;try{n=JSON.parse(t.dataset.cameraKeys)}catch(A){console.warn("Invalid data-camera-keys",A);return}const c=[...t.querySelectorAll("[data-tap]")].map(A=>({el:A,times:A.dataset.tap.split(",").map(Number)}));let m;const g=()=>{const A=i.currentTime;if(!a){const[C,B]=Fa(n,A),x=Math.min(1,Math.max(0,C-1)/.5),q=-(B-.5)*t.offsetHeight*C*x;t.style.transform=`translateY(${q.toFixed(2)}px) scale(${C.toFixed(4)})`}c.forEach(({el:C,times:B})=>{const x=Ra(B,A);C.style.opacity=x?x.opacity.toFixed(3):"0",x&&(C.style.setProperty("--tap-scale",x.scale.toFixed(4)),C.style.setProperty("--ripple-scale",x.ripple.toFixed(4)),C.style.setProperty("--ripple-opacity",x.rippleOpacity.toFixed(3)))})},$=()=>{m=void 0,!s.aborted&&(g(),!i.paused&&!i.ended&&(m=requestAnimationFrame($)))},E=()=>{!m&&!s.aborted&&(m=requestAnimationFrame($))};i.addEventListener("playing",E,{signal:s}),i.addEventListener("seeked",g,{signal:s}),window.addEventListener("resize",g,{passive:!0,signal:s}),s.addEventListener("abort",()=>cancelAnimationFrame(m),{once:!0}),g(),E()})}function Oa(s){document.querySelectorAll("[data-video-switch]").forEach(a=>{const t=[...a.querySelectorAll("[data-video-target]")],i=[...a.querySelectorAll("video[data-video-key]")],n=[...a.querySelectorAll("[data-video-copy]")];t.forEach(c=>c.addEventListener("click",()=>{const m=c.dataset.videoTarget;t.forEach(g=>g.setAttribute("aria-selected",String(g===c))),n.forEach(g=>{g.hidden=g.dataset.videoCopy!==m}),i.forEach(g=>{const $=g.dataset.videoKey===m;$!==!g.hidden&&(g.hidden=!$,$?(g.currentTime=0,g.readyState>=2&&g.play().catch(()=>{})):g.pause())})},{signal:s}))})}let U;function Ga(s="home"){U?.abort(),U=new AbortController,za(U.signal),Ha(U.signal),Oa(U.signal),document.querySelectorAll("video[data-playback-rate]").forEach(l=>{const r=Number(l.dataset.playbackRate);Number.isFinite(r)&&r>0&&(l.defaultPlaybackRate=r,l.playbackRate=r)}),document.querySelectorAll("[data-header-head-cycle]").forEach(l=>{const r=U.signal,w={left:l.dataset.headRight,middle:l.dataset.headMiddle,right:l.dataset.headLeft};let v="middle";const u=d=>{v===d&&l.getAttribute("src")===w[d]||(v=d,l.src=w[d])};u("middle"),Object.values(w).forEach(d=>{const y=new Image;y.src=d,y.decode().catch(()=>{})}),window.addEventListener("pointermove",d=>{if(d.pointerType==="touch")return;const y=l.getBoundingClientRect();if(y.bottom<0||y.top>window.innerHeight)return;const h=y.left+y.width*.433,_=y.width*.055;u(d.clientX<h-_?"left":d.clientX>h+_?"right":"middle")},{passive:!0,signal:r}),document.documentElement.addEventListener("pointerleave",()=>u("middle"),{signal:r}),window.addEventListener("blur",()=>u("middle"),{signal:r})});const a=document.querySelector("[data-header]"),t=document.querySelector(".menu-button"),i=document.querySelector(".main-nav");t?.addEventListener("click",()=>{const l=a.classList.toggle("menu-open");t.setAttribute("aria-expanded",String(l)),t.querySelector(".menu-glyph").textContent=l?"−":"+"});const n=[...i?.querySelectorAll("a")??[]],c=l=>{n.forEach(r=>{const w=r===l;r.classList.toggle("is-active",w),w?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})},m=["adapenyu","bocil","typelab","brewtime","sustainopia","higher-hopes","grab"].includes(s)?"work":s;c(n.find(l=>l.dataset.route===m)),n.forEach(l=>l.addEventListener("click",()=>{c(l),a.classList.remove("menu-open"),t.setAttribute("aria-expanded","false"),t.querySelector(".menu-glyph").textContent="+"}));const g=document.querySelector("[data-quest-grid]"),$=[...document.querySelectorAll("[data-quest-filter]")];if(g&&$.length){const l=[...g.querySelectorAll("[data-quest-card]")],r=()=>{const y=window.innerWidth<=680?1:window.innerWidth<=1050?2:4,h=(g.clientWidth-16*(y-1))/y,_=new Array(y).fill(0);l.forEach(k=>{if(k.hidden)return;k.style.setProperty("--quest-w",`${h}px`);const T=_.indexOf(Math.min(..._)),S=_[T];k.style.setProperty("--quest-x",`${T*(h+16)}px`),k.style.setProperty("--quest-y",`${S}px`),_[T]=S+k.getBoundingClientRect().height+16}),g.style.height=`${Math.max(0,..._)-16}px`,g.classList.add("is-laid-out")},w=d=>{g.dataset.activeFilter=d,l.forEach(y=>{y.hidden=d!=="all"&&y.dataset.category!==d}),$.forEach(y=>y.classList.toggle("is-active",y.dataset.questFilter===d)),r()};$.forEach(d=>d.addEventListener("click",()=>w(d.dataset.questFilter))),r();let v;window.addEventListener("resize",()=>{cancelAnimationFrame(v),v=requestAnimationFrame(r)},{passive:!0,signal:U.signal});const u=document.querySelector(".quest-lightbox");if(u){const d={tall:"3 / 4",medium:"1 / 1",short:"4 / 3"},y=u.querySelector("[data-quest-lightbox-media]"),h=u.querySelector("[data-quest-lightbox-tag]"),_=u.querySelector("[data-quest-lightbox-count]"),k=u.querySelector("[data-quest-lightbox-title]"),T=u.querySelector("[data-quest-lightbox-desc]"),S=u.querySelector(".quest-lightbox-prev"),H=u.querySelector(".quest-lightbox-next");let D=0;const ie=()=>l.filter(O=>!O.hidden),Q=O=>{const X=ie();if(!X.length)return;D=(O+X.length)%X.length;const J=X[D],et=[...J.classList].find(tt=>tt.startsWith("quest-card--"))?.replace("quest-card--","");y.style.setProperty("--lightbox-ar",d[et]??"1 / 1"),h.textContent=J.dataset.category,k.textContent=J.dataset.title,T.hidden=!J.dataset.description,T.textContent=J.dataset.description??"",_.textContent=`${D+1} / ${X.length}`;const fe=X.length>1;S.hidden=!fe,H.hidden=!fe};l.forEach(O=>{const X=()=>{Q(ie().indexOf(O)),u.showModal()};O.addEventListener("click",X),O.addEventListener("keydown",J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),X())})}),u.querySelector(".quest-lightbox-close").addEventListener("click",()=>u.close()),S.addEventListener("click",()=>Q(D-1)),H.addEventListener("click",()=>Q(D+1)),u.addEventListener("click",O=>{O.target===u&&u.close()}),u.addEventListener("keydown",O=>{O.key==="ArrowRight"&&Q(D+1),O.key==="ArrowLeft"&&Q(D-1)}),u.addEventListener("close",()=>document.body.classList.remove("quest-lightbox-open"));const Ze=u.showModal.bind(u);u.showModal=()=>{document.body.classList.add("quest-lightbox-open"),Ze()}}}const E=new IntersectionObserver(l=>{l.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-visible"),E.unobserve(r.target))})},{threshold:.12});document.querySelectorAll(".reveal").forEach(l=>E.observe(l));const A=document.querySelector("[data-year]");A&&(A.textContent=new Date().getFullYear());const C=document.querySelector("[data-loop-gallery]"),B=[...document.querySelectorAll("[data-loop-panel]")];let x=0,q=0,N;const L=()=>{x+=(q-x)*.12,B.forEach((l,r)=>{const w=((r-x)%B.length+B.length)%B.length;l.style.setProperty("--slot",w.toFixed(3)),l.style.zIndex=String(Math.round((B.length-w)*10))}),Math.abs(q-x)>.001&&(N=requestAnimationFrame(L))},P=l=>{q+=l,cancelAnimationFrame(N),N=requestAnimationFrame(L)};if(C){const l=C.querySelector("[data-gallery-title]"),r=C.querySelector("[data-gallery-chips]"),w=h=>{l&&(l.textContent=h.dataset.projectTitle),r&&(r.innerHTML=h.dataset.projectTags.split("|").map(_=>`<span>${_}</span>`).join(""),r.classList.add("is-visible"))},v=()=>{l&&(l.textContent=l.dataset.defaultTitle),r&&(r.classList.remove("is-visible"),r.innerHTML="")};let u=null;const d=h=>{u!==h&&(u?.classList.remove("is-hovered"),u=h,u?.classList.add("is-hovered"),u?w(u):v())};C.addEventListener("pointermove",h=>{const _=B.map(k=>({panel:k,rect:k.getBoundingClientRect()})).filter(({rect:k})=>h.clientX>=k.left&&h.clientX<=k.right&&h.clientY>=k.top&&h.clientY<=k.bottom).sort((k,T)=>h.clientY-k.rect.top-(h.clientY-T.rect.top));d(_[0]?.panel??null)}),C.addEventListener("pointerleave",()=>d(null)),B.forEach(h=>{h.addEventListener("focus",()=>d(h)),h.addEventListener("blur",()=>d(null))}),C.addEventListener("wheel",h=>{h.preventDefault(),d(null),P(h.deltaY*.0032)},{passive:!1});let y=0;C.addEventListener("touchstart",h=>{d(null),y=h.touches[0].clientY},{passive:!0}),C.addEventListener("touchmove",h=>{const _=h.touches[0].clientY;P((y-_)*.012),y=_},{passive:!0}),C.addEventListener("keydown",h=>{["ArrowDown","ArrowRight"].includes(h.key)&&P(.8),["ArrowUp","ArrowLeft"].includes(h.key)&&P(-.8)}),L()}const R=document.querySelector("[data-keychain-scene]"),j=document.querySelector("[data-keychain-object]");if(R&&j){const l=[...j.querySelectorAll("[data-keychain-card]")];let r=null;const w=v=>{if(r===v)return;r=v;const u=v?Number(v.dataset.cardIndex):null;l.forEach((d,y)=>{if(d.classList.toggle("is-active",d===v),!v){["--live-angle","--live-shift","--live-y","--live-z"].forEach(_=>d.style.removeProperty(_)),d.style.zIndex="";return}const h=y-u;d.style.setProperty("--live-angle",`${h*11}deg`),d.style.setProperty("--live-shift",`${h*9}px`),d.style.setProperty("--live-y",d===v?"-10px":`${Math.abs(h)*3}px`),d.style.setProperty("--live-z",d===v?"85px":`${-Math.abs(h)*12}px`),d.style.zIndex=d===v?"45":String(20-Math.abs(h))})};R.addEventListener("pointermove",v=>{const u=R.getBoundingClientRect(),d=(v.clientX-u.left)/u.width-.5,y=(v.clientY-u.top)/u.height-.5;j.style.setProperty("--key-rx",`${y*-7}deg`),j.style.setProperty("--key-ry",`${d*9}deg`);const h=document.elementFromPoint(v.clientX,v.clientY)?.closest("[data-keychain-card]");h&&j.contains(h)&&w(h)}),R.addEventListener("pointerleave",()=>{j.style.setProperty("--key-rx","0deg"),j.style.setProperty("--key-ry","0deg"),w(null)}),l.forEach(v=>{v.addEventListener("focus",()=>w(v)),v.addEventListener("blur",()=>w(null))})}const I=document.querySelector("[data-paper-deck]"),G=[...document.querySelectorAll("[data-paper-sheet]")];let V;const te=()=>{const l=window.innerHeight,r=I?.getBoundingClientRect(),w=Math.max(1,(I?.offsetHeight??l)-l),v=Math.max(0,Math.min(1,-(r?.top??0)/w)),u=Math.max(l*.95,760);G.forEach((d,y)=>{const h=y===0?1:Math.max(0,Math.min(1,v*(G.length-1)-(y-1))),_=1-Math.pow(1-h,3),k=y%2?1:-1;d.style.setProperty("--paper-y",`${(1-_)*u}px`),d.style.setProperty("--paper-turn",`${(1-_)*k*1.1}deg`),d.style.zIndex=String(y+2)}),V=void 0},e=()=>{V||(V=requestAnimationFrame(te))};I&&G.length&&(te(),window.addEventListener("scroll",e,{passive:!0}),window.addEventListener("resize",e,{passive:!0})),window.__pencilTrailAbort?.abort();const o=document.querySelector("[data-pencil-trail]"),p=window.matchMedia("(hover: hover) and (pointer: fine)").matches,b=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(o&&p&&!b){const l=o.getContext("2d"),r=[],w=new AbortController;window.__pencilTrailAbort=w;let v;const u=()=>{const _=Math.min(window.devicePixelRatio||1,2);o.width=Math.round(window.innerWidth*_),o.height=Math.round(window.innerHeight*_),l.setTransform(_,0,0,_,0,0)},d=480,y=_=>{for(l.clearRect(0,0,window.innerWidth,window.innerHeight),l.lineCap="round",l.lineJoin="round";r.length&&_-r[0].born>=d;)r.shift();for(let k=1;k<r.length;k+=1){const T=r[k-1],S=r[k],H=r[k+1],D=k===1?T:{x:(T.x+S.x)/2,y:(T.y+S.y)/2},ie=H?{x:(S.x+H.x)/2,y:(S.y+H.y)/2}:S,Q=Math.max(0,1-(_-T.born)/d);l.strokeStyle=`rgba(255,255,255,${Q*.7})`,l.lineWidth=.72+Q*.38,l.beginPath(),l.moveTo(D.x,D.y),l.quadraticCurveTo(S.x,S.y,ie.x,ie.y),l.stroke(),l.strokeStyle=`rgba(255,255,255,${Q*.22})`,l.lineWidth=.45,l.beginPath(),l.moveTo(D.x+.5,D.y-.5),l.quadraticCurveTo(S.x+.5,S.y-.5,ie.x+.5,ie.y-.5),l.stroke()}r.length?v=requestAnimationFrame(y):v=void 0};document.addEventListener("pointermove",_=>{if(_.pointerType==="touch")return;const k=_.getCoalescedEvents?.(),T=performance.now();for(const S of k?.length?k:[_]){const H=r.at(-1);H&&Math.hypot(S.clientX-H.x,S.clientY-H.y)<.5||r.push({x:S.clientX,y:S.clientY,born:T})}r.length>512&&r.splice(0,r.length-512),r.length&&!v&&(v=requestAnimationFrame(y))},{passive:!0,signal:w.signal});const h=()=>{cancelAnimationFrame(v),v=void 0,r.length=0,l.clearRect(0,0,window.innerWidth,window.innerHeight)};w.signal.addEventListener("abort",h,{once:!0}),document.documentElement.addEventListener("pointerleave",h,{signal:w.signal}),window.addEventListener("blur",h,{signal:w.signal}),window.addEventListener("resize",u,{passive:!0,signal:w.signal}),u()}const f=a.querySelector(".brand"),z=document.querySelector(".bocil-case .bocil-hero"),Y=document.querySelector(".typelab-compose-media"),K=document.querySelector(".texture"),se=()=>{a.classList.toggle("is-scrolled",window.scrollY>30);const l=!!(z&&z.getBoundingClientRect().bottom<=a.getBoundingClientRect().bottom);if(f.classList.toggle("is-project-back",l),f.setAttribute("aria-label",l?"Back to Work":"Go to work"),Y&&K){const r=Y.getBoundingClientRect(),w=Y.querySelector(".typelab-compose-style"),v=Math.min(r.top,w?.getBoundingClientRect().top??r.top),u=d=>Math.max(0,Math.min(window.innerHeight,d));K.style.setProperty("--compose-texture-top",`${u(v)}px`),K.style.setProperty("--compose-texture-bottom",`${u(r.bottom)}px`)}};window.addEventListener("scroll",se,{passive:!0,signal:U.signal}),window.addEventListener("resize",se,{passive:!0,signal:U.signal}),se();const oe=[...document.querySelectorAll(".sustainopia-drawings-track, .sustainopia-render-track")],ae=U.signal;oe.forEach(l=>{const r=l.parentElement,w=l.classList.contains("sustainopia-drawings-track")?150:120;let v=0,u,d,y=!1,h=!1;const _=()=>{h||(y=!0)},k=()=>{y=!1,h=!1};r.addEventListener("pointerenter",_,{signal:ae}),r.addEventListener("pointerleave",k,{signal:ae}),r.addEventListener("pointermove",()=>{h=!1,y=!0},{signal:ae}),r.addEventListener("keydown",S=>{S.key==="Tab"&&(y=!0)},{signal:ae}),r.addEventListener("focusout",S=>{r.contains(S.relatedTarget)||k()},{signal:ae}),r.addEventListener("galleryresume",()=>{y=!1,h=!0,r.scrollLeft=0},{signal:ae});const T=S=>{const H=u===void 0?0:Math.min((S-u)/1e3,.05);if(u=S,!y&&!document.body.classList.contains("sustainopia-modal-open")){const D=l.firstElementChild.getBoundingClientRect().width;D>0&&(v=(v+H*w)%D),l.style.setProperty("--gallery-offset",`${-v}px`)}d=requestAnimationFrame(T)};d=requestAnimationFrame(T),ae.addEventListener("abort",()=>cancelAnimationFrame(d),{once:!0})});const M=document.querySelector(".sustainopia-lightbox");if(M){let l;document.querySelectorAll(".sustainopia-zoom-trigger").forEach(r=>{r.addEventListener("click",()=>{l=r,M.classList.toggle("is-render",!!r.closest(".sustainopia-render-window"));const w=M.querySelector("img");w.src=r.dataset.zoomSrc,w.alt=r.dataset.zoomLabel,M.querySelector(".sustainopia-lightbox-caption").textContent=r.dataset.zoomLabel,M.querySelector(".sustainopia-lightbox-scroll").scrollTo(0,0),M.classList.remove("is-zoomed"),M.showModal(),document.body.classList.add("sustainopia-modal-open")})}),M.querySelector(".sustainopia-lightbox-close").addEventListener("click",()=>M.close()),M.addEventListener("click",r=>{r.target===M&&M.close()}),M.querySelector("img").addEventListener("click",()=>M.classList.toggle("is-zoomed")),M.addEventListener("close",()=>{document.body.classList.remove("sustainopia-modal-open");const r=l?.closest(".sustainopia-drawings-window, .sustainopia-render-window"),w=()=>{const v=document.activeElement;(r?.contains(v)||v===r)&&v.blur()};w(),requestAnimationFrame(w),r?.dispatchEvent(new Event("galleryresume"))})}}const Ya="/assets/about-gabriella-DPTDeAYo.jpeg",Va="/assets/adapenyu-cover-cam-DO1FXW2V.webp",Wa="/assets/adapenyu-cover-map-Ce2-SINH.webp",Ua="/assets/adapenyu-detail-CZMN3y4i.png",Na="/assets/adapenyu-filter-CsUYaqJU.png",Ka="/assets/adapenyu-hero-mac-B0JPar8M.webp",Qa="/assets/adapenyu-hero-phone-lOIHyRYC.webp",Xa="/assets/adapenyu-map-CiqGzlQB.png",Ja="/assets/adapenyu-match-BfywYgj4.mp4",Za="/assets/adapenyu-photograph-DnbgUZoS.mp4",ei="/assets/adapenyu-sighting-CYepLQ2i.mp4",ti="/assets/bocil-beach-night-DjQg919q.jpg",si="/assets/bocil-calendar-C1sdgfqM.mp4",ai="/assets/bocil-focus-blurry-DOryg3wu.png",ii="/assets/bocil-header-DluoAKXD.png",oi="/assets/bocil-history-BdtmNIuU.mp4",ni="/assets/bocil-home-screen-Drny_6mM.mp4",ri="/assets/bocil-homepage-BpmftuHf.png",li="/assets/bocil-notification-D4vzl0MM.png",ci="/assets/bocil-solution-robot-CKRyj0qD.mp4",pi="/assets/bocil-timer-D1rEnOip.png",di="/assets/brewtime-custom-recipe-kQXP5dBu.mp4",hi="/assets/brewtime-edit-BnEzW-M7.png",gi="/assets/brewtime-final-background-KwLpDzi5.png",ui="/assets/brewtime-final-wallpaper-DS0R5krL.jpg",mi="/assets/brewtime-home-timer-CFYkQiFd.mp4",bi="/assets/brewtime-list-BqYdrzOP.png",vi="/assets/brewtime-prototype-DbxP79uu.png",yi="/assets/brewtime-recipe-bottom-reference-BGoThO9W.png",fi="/assets/brewtime-recipe-menu-BDC5Tnzv.png",wi="/assets/brewtime-timer-Bodybwni.mp4",_i="/assets/brewtime-timer-BdLNZY1J.png",ki="/assets/grab-card-1-DZK0YQ_q.png",xi="/assets/grab-card-2-CHE_D2iS.png",$i="/assets/grab-card-3-BfOkbL94.png",Si="/assets/grab-card-4-BH3NsDgJ.png",Ci="/assets/grab-card-5-C6ELJf2V.png",Ai="/assets/grab-comms-1-DQ2Ak-J4.png",Bi="/assets/grab-comms-2-Ci5olkYB.png",Pi="/assets/grab-comms-3-JRb2oaFG.png",Ei="/assets/grab-comms-4-Ci9lNdHD.png",Ti="/assets/grab-poster-1-BJPzq6wr.png",Li="/assets/grab-poster-2-NfOcc-OH.png",Mi="/assets/grabmerchant-app-icon-jEvE1AIE.png",Di="/assets/high-hopes-character-arm-ByqoSsDR.png",ji="/assets/high-hopes-character-hand-BJVudU66.png",Ii="/assets/high-hopes-character-handsUp-CTks02de.png",qi="/assets/high-hopes-character-headLeft-THQ6TuR9.png",zi="/assets/high-hopes-character-headRight-NKbeTAlz.png",Fi="/assets/high-hopes-character-headStraight-BsDYcu9X.png",Ri="/assets/high-hopes-character-hold-oegoJus5.png",Hi="/assets/high-hopes-character-jump-CY8A15ZE.png",Oi="/assets/high-hopes-character-right-D4izFGt_.png",Gi="/assets/high-hopes-character-sit-C4qUvTsn.png",Yi="/assets/high-hopes-cliff1-Y1TVFThG.png",Vi="/assets/high-hopes-cliff2-DrbCC9wr.png",Wi="/assets/high-hopes-cliff3-DcT0s5Hu.png",Ui="/assets/high-hopes-control-poster-UdTlb_Lk.png",Ni="/assets/high-hopes-controls-CLn26D1d.mp4",Ki="/assets/high-hopes-cover-hover-DKkNKrxw.png",Qi="/assets/high-hopes-end-story-Bng7T_0N.png",Xi="/assets/high-hopes-env-branch1-DxlfxKWM.png",Ji="/assets/high-hopes-env-branch2-BtqraLFS.png",Zi="/assets/high-hopes-env-branch3-CCOzyVuR.png",eo="/assets/high-hopes-env-crack1-BeYEo9-6.png",to="/assets/high-hopes-env-crack2-CkBEhxxL.png",so="/assets/high-hopes-env-crack3-VBr3VQFS.png",ao="/assets/high-hopes-env-leaves1-nWXf9u9s.png",io="/assets/high-hopes-env-leaves2-BWlPZsGm.png",oo="/assets/high-hopes-env-leaves3-CFJYYn_X.png",no="/assets/high-hopes-env-leaves4-55rQaOjU.png",ro="/assets/high-hopes-env-rope1--3upIkCj.png",lo="/assets/high-hopes-env-rope2-B9AdsMRl.png",co="/assets/high-hopes-env-rope3-BoC2RPRV.png",po="/assets/high-hopes-env-ropestone-DL5r0c43.png",ho="/assets/high-hopes-env-tree-tS1TJv_2.png",go="/assets/high-hopes-final-forest-CzHurWv7.png",uo="/assets/high-hopes-fire-background-DKgTnc0q.png",mo="/assets/high-hopes-fire-scene-CAOBBFV2.png",bo="/assets/high-hopes-fire-ClJqeZw_.webp",vo="/assets/high-hopes-grass1-SYiW-Azg.png",yo="/assets/high-hopes-grass2-Bt9k3yjs.png",fo="/assets/high-hopes-grass3-BUP4k9KB.png",wo="/assets/high-hopes-grass4-DF5Keef3.png",_o="/assets/high-hopes-grass5-Bo_t8ckK.png",ko="/assets/high-hopes-ground-Csy35h5a.png",xo="/assets/high-hopes-header-left-S0S1xR5d.png",$o="/assets/high-hopes-header-middle-CIynMj9Z.png",So="/assets/high-hopes-header-right-DpROh7FD.png",Co="/assets/high-hopes-helicopter-sky-Buc93Xtg.png",Ao="/assets/high-hopes-helicopter-CNhFGs8a.gif",Bo="/assets/high-hopes-home-screen-X5OKEApP.png",Po="/assets/high-hopes-homepage-left-BMaBYnxb.png",Eo="/assets/high-hopes-homepage-right-PdWiy8Tq.png",To="/assets/high-hopes-monkey-reference-BQI4xMtd.png",Lo="/assets/high-hopes-moss-bottom-BfzMj-i3.png",Mo="/assets/high-hopes-moss-top-D_c17ovh.png",Do="/assets/high-hopes-moss-NLpuzvkE.png",jo="/assets/high-hopes-opening-story-CmNuFK_O.png",Io="/assets/high-hopes-scene-1-BdsD9ZWU.png",qo="/assets/high-hopes-scene-1-DEtzidTy.webp",zo="/assets/high-hopes-scene-2-B-1PBxh5.png",Fo="/assets/high-hopes-scene-2-0mXuk4cg.webp",Ro="/assets/high-hopes-scene-3-DjE2Rro9.png",Ho="/assets/high-hopes-scene-3-CUYCWvWQ.webp",Oo="/assets/high-hopes-sky1-Cvq9Gmko.png",Go="/assets/high-hopes-sky2-W0SCk3mY.png",Yo="/assets/high-hopes-stone1-BPYvk5l8.png",Vo="/assets/high-hopes-stone2-yPjt3c05.png",Wo="/assets/high-hopes-stone3-ZCSvx2Pj.png",Uo="/assets/high-hopes-tribute-D8a1G7PO.png",No="/assets/high-hopes-wood-texture-DxupXKXK.jpg",Ko="/assets/adapenyu-match-qfijm1w6.jpg",Qo="/assets/adapenyu-photograph-Cj2XQpYw.jpg",Xo="/assets/adapenyu-sighting-Ds5QA74C.jpg",Jo="/assets/bocil-calendar-7Zn9sGDT.jpg",Zo="/assets/bocil-history-C1kwyaDY.jpg",en="/assets/bocil-home-screen-DGEQ0Pqi.jpg",tn="/assets/bocil-solution-robot-Cue7tVoS.jpg",sn="/assets/brewtime-custom-recipe-7cuEkAOw.jpg",an="/assets/brewtime-home-timer-DcwOlNVX.jpg",on="/assets/brewtime-timer-Ckh-OQko.jpg",nn="/assets/high-hopes-controls-sCrD4RaM.jpg",rn="/assets/typelab-canvas-clean-ClltznX_.jpg",ln="/assets/typelab-system-clean-CjqvAsQw.jpg",cn="/assets/brewtime-final-wallpaper-DxlsjQ-r.webp",pn="/assets/brewtime-recipe-bottom-reference-BXzhpRgG.webp",dn="/assets/grab-card-1-Dvnrhpn0.webp",hn="/assets/grab-card-2-BMw0WNAt.webp",gn="/assets/high-hopes-homepage-left-BNXgPujM.webp",un="/assets/high-hopes-homepage-right-fcBi0nrE.webp",mn="/assets/sustainopia-cover-BScOqfuZ.webp",bn="/assets/sustainopia-birdeye-U55hHNZT.png",vn="/assets/sustainopia-challenge-1-C2Ya16jg.png",yn="/assets/sustainopia-challenge-2-BqfA-xFQ.png",fn="/assets/sustainopia-challenge-3-CxKvQr-v.png",wn="/assets/sustainopia-challenge-4-TEDcQ9KV.png",_n="/assets/sustainopia-communal-B8VwNRr5.png",kn="/assets/sustainopia-concept-1-D_uDiaHC.png",xn="/assets/sustainopia-concept-2-BzYtPmpp.png",$n="/assets/sustainopia-concept-3-Cp9MD3E_.png",Sn="/assets/sustainopia-cover-BNoD2a8C.png",Cn="/assets/sustainopia-drawing-1-CNRsQfWQ.png",An="/assets/sustainopia-drawing-2-uN5p68iD.png",Bn="/assets/sustainopia-drawing-3-B6hoFR86.png",Pn="/assets/sustainopia-drawing-4-CM7vSdPH.png",En="/assets/sustainopia-final-site-plan-CKm_sCBG.png",Tn="/assets/sustainopia-header-top-view-BrwGWYkG.png",Ln="/assets/sustainopia-hero-C8-UpBDy.png",Mn="/assets/sustainopia-pet-qXH5_Nxe.png",Dn="/assets/sustainopia-picnic-Bi48C5Gs.png",jn="/assets/sustainopia-site-plan-B7mkyY08.png",In="/assets/sustainopia-strategy-1-8-h7c8K5.png",qn="/assets/sustainopia-strategy-2-D3lZ0c54.png",zn="/assets/sustainopia-strategy-3-K24FDVhf.png",Fn="/assets/sustainopia-strategy-4-DssrKbwj.png",Rn="/assets/sustainopia-strategy-5-DxwkmFJ4.png",Hn="/assets/sustainopia-strategy-6-BlFbpiGN.png",On="/assets/sustainopia-title-BlCZlE2X.png",Gn="/assets/textureee-B0DDRNVG.png",Yn="/assets/torn-paper-BWaTL-dw.png",Vn="/assets/typelab-canvas-clean-CmtsmiEn.mp4",Wn="/assets/typelab-compose-guidelines-jE7D_rcj.png",Un="/assets/typelab-compose-style-B1TuQ9_k.png",Nn="/assets/typelab-compose-B5ylhK3u.png",Kn="/assets/typelab-final-mockup-composited-DTaKMWwd.png",Qn="/assets/typelab-final-mockup-expanded-Lxcvmurg.png",Xn="/assets/typelab-final-screen-original-DruC6snx.png",Jn="/assets/typelab-prototype-coding-B8oBNLBW.png",Zn="/assets/typelab-system-clean-BgYkVVjA.mp4",er="/assets/typelab-system-compare-BIkm5fJj.png",tr="/assets/typelab-system-preview-ssFIE1uV.png",sr={"high-hopes-homepage-left.png":"previews/high-hopes-homepage-left.webp","high-hopes-homepage-right.png":"previews/high-hopes-homepage-right.webp","sustainopia-cover.png":"previews/sustainopia-cover.webp","grab-card-1.png":"previews/grab-card-1.webp","grab-card-2.png":"previews/grab-card-2.webp","brewtime-recipe-bottom-reference.png":"previews/brewtime-recipe-bottom-reference.webp","brewtime-final-wallpaper.jpg":"previews/brewtime-final-wallpaper.webp"};function ar(s,a=3,t=1){const i=[];let n=0,c=0;const m=()=>{if(!s.aborted)for(i.sort((g,$)=>$.priority()-g.priority());n<a;){const g=i.findIndex(E=>!E.video||c<t);if(g<0)break;const $=i.splice(g,1)[0];n+=1,$.video&&(c+=1),Promise.resolve().then(()=>s.aborted?void 0:$.run()).catch(()=>{}).finally(()=>{n-=1,$.video&&(c-=1),m()})}};return s.addEventListener("abort",()=>{i.length=0},{once:!0}),(g,{video:$=!1,priority:E=()=>0}={})=>{s.aborted||(i.push({run:g,video:$,priority:E}),m())}}const ir=Object.assign({"../assets/about-gabriella.jpeg":Ya,"../assets/adapenyu-cover-cam.webp":Va,"../assets/adapenyu-cover-map.webp":Wa,"../assets/adapenyu-detail.png":Ua,"../assets/adapenyu-filter.png":Na,"../assets/adapenyu-hero-mac.webp":Ka,"../assets/adapenyu-hero-phone.webp":Qa,"../assets/adapenyu-iter-callout-after.png":Ie,"../assets/adapenyu-iter-callout-before.png":qe,"../assets/adapenyu-iter-capture-after-1.png":ze,"../assets/adapenyu-iter-capture-after-2.png":Fe,"../assets/adapenyu-iter-capture-before-1.png":Re,"../assets/adapenyu-iter-capture-before-2.png":He,"../assets/adapenyu-iter-condition-after.png":Oe,"../assets/adapenyu-iter-condition-before-1.png":Ge,"../assets/adapenyu-iter-condition-before-2.png":Ye,"../assets/adapenyu-iter-condition-sheet.png":Ve,"../assets/adapenyu-iter-map-after.png":We,"../assets/adapenyu-iter-map-before.png":Ue,"../assets/adapenyu-iter-match-after.png":Ne,"../assets/adapenyu-iter-match-before.png":Ke,"../assets/adapenyu-map.png":Xa,"../assets/adapenyu-match.mp4":Ja,"../assets/adapenyu-photograph.mp4":Za,"../assets/adapenyu-sighting.mp4":ei,"../assets/bocil-beach-night.jpg":ti,"../assets/bocil-calendar.mp4":si,"../assets/bocil-focus-blurry.png":ai,"../assets/bocil-header.png":ii,"../assets/bocil-history.mp4":oi,"../assets/bocil-home-screen.mp4":ni,"../assets/bocil-homepage.png":ri,"../assets/bocil-notification.png":li,"../assets/bocil-solution-robot.mp4":ci,"../assets/bocil-timer.png":pi,"../assets/brewtime-custom-recipe.mp4":di,"../assets/brewtime-edit.png":hi,"../assets/brewtime-final-background.png":gi,"../assets/brewtime-final-wallpaper.jpg":ui,"../assets/brewtime-home-timer.mp4":mi,"../assets/brewtime-list.png":bi,"../assets/brewtime-prototype.png":vi,"../assets/brewtime-recipe-bottom-reference.png":yi,"../assets/brewtime-recipe-menu.png":fi,"../assets/brewtime-timer.mp4":wi,"../assets/brewtime-timer.png":_i,"../assets/grab-card-1.png":ki,"../assets/grab-card-2.png":xi,"../assets/grab-card-3.png":$i,"../assets/grab-card-4.png":Si,"../assets/grab-card-5.png":Ci,"../assets/grab-comms-1.png":Ai,"../assets/grab-comms-2.png":Bi,"../assets/grab-comms-3.png":Pi,"../assets/grab-comms-4.png":Ei,"../assets/grab-poster-1.png":Ti,"../assets/grab-poster-2.png":Li,"../assets/grabmerchant-app-icon.png":Mi,"../assets/high-hopes-character-arm.png":Di,"../assets/high-hopes-character-hand.png":ji,"../assets/high-hopes-character-handsUp.png":Ii,"../assets/high-hopes-character-headLeft.png":qi,"../assets/high-hopes-character-headRight.png":zi,"../assets/high-hopes-character-headStraight.png":Fi,"../assets/high-hopes-character-hold.png":Ri,"../assets/high-hopes-character-jump.png":Hi,"../assets/high-hopes-character-right.png":Oi,"../assets/high-hopes-character-sit.png":Gi,"../assets/high-hopes-cliff1.png":Yi,"../assets/high-hopes-cliff2.png":Vi,"../assets/high-hopes-cliff3.png":Wi,"../assets/high-hopes-control-poster.png":Ui,"../assets/high-hopes-controls.mp4":Ni,"../assets/high-hopes-cover-hover.png":Ki,"../assets/high-hopes-end-story.png":Qi,"../assets/high-hopes-env-branch1.png":Xi,"../assets/high-hopes-env-branch2.png":Ji,"../assets/high-hopes-env-branch3.png":Zi,"../assets/high-hopes-env-crack1.png":eo,"../assets/high-hopes-env-crack2.png":to,"../assets/high-hopes-env-crack3.png":so,"../assets/high-hopes-env-leaves1.png":ao,"../assets/high-hopes-env-leaves2.png":io,"../assets/high-hopes-env-leaves3.png":oo,"../assets/high-hopes-env-leaves4.png":no,"../assets/high-hopes-env-rope1.png":ro,"../assets/high-hopes-env-rope2.png":lo,"../assets/high-hopes-env-rope3.png":co,"../assets/high-hopes-env-ropestone.png":po,"../assets/high-hopes-env-tree.png":ho,"../assets/high-hopes-final-forest.png":go,"../assets/high-hopes-fire-background.png":uo,"../assets/high-hopes-fire-scene.png":mo,"../assets/high-hopes-fire.webp":bo,"../assets/high-hopes-grass1.png":vo,"../assets/high-hopes-grass2.png":yo,"../assets/high-hopes-grass3.png":fo,"../assets/high-hopes-grass4.png":wo,"../assets/high-hopes-grass5.png":_o,"../assets/high-hopes-ground.png":ko,"../assets/high-hopes-header-left.png":xo,"../assets/high-hopes-header-middle.png":$o,"../assets/high-hopes-header-right.png":So,"../assets/high-hopes-helicopter-sky.png":Co,"../assets/high-hopes-helicopter.gif":Ao,"../assets/high-hopes-home-screen.png":Bo,"../assets/high-hopes-homepage-left.png":Po,"../assets/high-hopes-homepage-right.png":Eo,"../assets/high-hopes-monkey-reference.png":To,"../assets/high-hopes-moss-bottom.png":Lo,"../assets/high-hopes-moss-top.png":Mo,"../assets/high-hopes-moss.png":Do,"../assets/high-hopes-opening-story.png":jo,"../assets/high-hopes-scene-1.png":Io,"../assets/high-hopes-scene-1.webp":qo,"../assets/high-hopes-scene-2.png":zo,"../assets/high-hopes-scene-2.webp":Fo,"../assets/high-hopes-scene-3.png":Ro,"../assets/high-hopes-scene-3.webp":Ho,"../assets/high-hopes-sky1.png":Oo,"../assets/high-hopes-sky2.png":Go,"../assets/high-hopes-stone1.png":Yo,"../assets/high-hopes-stone2.png":Vo,"../assets/high-hopes-stone3.png":Wo,"../assets/high-hopes-tribute.png":Uo,"../assets/high-hopes-wood-texture.jpg":No,"../assets/posters/adapenyu-match.jpg":Ko,"../assets/posters/adapenyu-photograph.jpg":Qo,"../assets/posters/adapenyu-sighting.jpg":Xo,"../assets/posters/bocil-calendar.jpg":Jo,"../assets/posters/bocil-history.jpg":Zo,"../assets/posters/bocil-home-screen.jpg":en,"../assets/posters/bocil-solution-robot.jpg":tn,"../assets/posters/brewtime-custom-recipe.jpg":sn,"../assets/posters/brewtime-home-timer.jpg":an,"../assets/posters/brewtime-timer.jpg":on,"../assets/posters/high-hopes-controls.jpg":nn,"../assets/posters/typelab-canvas-clean.jpg":rn,"../assets/posters/typelab-system-clean.jpg":ln,"../assets/previews/brewtime-final-wallpaper.webp":cn,"../assets/previews/brewtime-recipe-bottom-reference.webp":pn,"../assets/previews/grab-card-1.webp":dn,"../assets/previews/grab-card-2.webp":hn,"../assets/previews/high-hopes-homepage-left.webp":gn,"../assets/previews/high-hopes-homepage-right.webp":un,"../assets/previews/sustainopia-cover.webp":mn,"../assets/sustainopia-birdeye.png":bn,"../assets/sustainopia-challenge-1.png":vn,"../assets/sustainopia-challenge-2.png":yn,"../assets/sustainopia-challenge-3.png":fn,"../assets/sustainopia-challenge-4.png":wn,"../assets/sustainopia-communal.png":_n,"../assets/sustainopia-concept-1.png":kn,"../assets/sustainopia-concept-2.png":xn,"../assets/sustainopia-concept-3.png":$n,"../assets/sustainopia-cover.png":Sn,"../assets/sustainopia-drawing-1.png":Cn,"../assets/sustainopia-drawing-2.png":An,"../assets/sustainopia-drawing-3.png":Bn,"../assets/sustainopia-drawing-4.png":Pn,"../assets/sustainopia-final-site-plan.png":En,"../assets/sustainopia-header-top-view.png":Tn,"../assets/sustainopia-hero.png":Ln,"../assets/sustainopia-pet.png":Mn,"../assets/sustainopia-picnic.png":Dn,"../assets/sustainopia-site-plan.png":jn,"../assets/sustainopia-strategy-1.png":In,"../assets/sustainopia-strategy-2.png":qn,"../assets/sustainopia-strategy-3.png":zn,"../assets/sustainopia-strategy-4.png":Fn,"../assets/sustainopia-strategy-5.png":Rn,"../assets/sustainopia-strategy-6.png":Hn,"../assets/sustainopia-title.png":On,"../assets/textureee.png":Gn,"../assets/torn-paper.png":Yn,"../assets/typelab-canvas-clean.mp4":Vn,"../assets/typelab-compose-guidelines.png":Wn,"../assets/typelab-compose-style.png":Un,"../assets/typelab-compose.png":Nn,"../assets/typelab-final-mockup-composited.png":Kn,"../assets/typelab-final-mockup-expanded.png":Qn,"../assets/typelab-final-screen-original.png":Xn,"../assets/typelab-prototype-coding.png":Jn,"../assets/typelab-system-clean.mp4":Zn,"../assets/typelab-system-compare.png":er,"../assets/typelab-system-preview.png":tr}),he=new Map(Object.entries(ir).map(([s,a])=>[s.replace("../assets/",""),a])),or=new Map([...he].map(([s,a])=>[a,Qe[s]])),nr=new Map(Object.entries(sr).map(([s,a])=>[he.get(s),he.get(a)]));let Ee;function rr(s){const a=document.createElement("template");return a.innerHTML=s,a.content.querySelectorAll("img[src], video").forEach(t=>{const i=t.tagName==="VIDEO";let n=t.getAttribute("src")||t.querySelector("source[src]")?.getAttribute("src");if(!n)return;!i&&t.closest(".page-work .project-visual")&&(n=nr.get(n)||n);const c=or.get(n);if(c&&!t.hasAttribute("width")&&!t.hasAttribute("height")&&(t.setAttribute("width",c.width),t.setAttribute("height",c.height)),c&&t.style.setProperty("--media-aspect-ratio",`${c.width} / ${c.height}`),t.dataset.mediaState="loading",t.dataset.mediaSrc=n,t.setAttribute("aria-busy","true"),t.removeAttribute("src"),i){t.dataset.mediaAutoplay=String(t.autoplay),t.removeAttribute("autoplay"),t.preload="none";const m=c?.poster&&he.get(c.poster)||t.getAttribute("poster");m&&(t.dataset.mediaPoster=m),t.removeAttribute("poster"),t.querySelectorAll("source").forEach(g=>g.remove())}else t.decoding="async",t.loading="eager"}),a.content.querySelectorAll("[data-media-group]").forEach(t=>{t.dataset.mediaGroupState="loading",t.setAttribute("aria-busy","true")}),a.content}function lr(s){Ee?.();const a=new AbortController,{signal:t}=a,i=ar(t),n=new Map,c=new Map,m=new Set,g=new Set,$=(e,o)=>{const p=setTimeout(()=>{g.delete(p),t.aborted||e()},o);return g.add(p),p},E=e=>{const o=e.getBoundingClientRect();return!document.hidden&&o.width>0&&o.height>0&&o.bottom>0&&o.top<window.innerHeight&&o.right>0&&o.left<window.innerWidth},A=e=>{const o=e.getBoundingClientRect(),p=Math.abs(o.top+o.height/2-window.innerHeight/2);return(E(e)?100:0)+(e.fetchPriority==="high"?20:0)-p/1e3},C=e=>{const o=e.closest("[data-media-group]");if(!o)return;const p=[...o.querySelectorAll("[data-media-state]")].map(b=>b.dataset.mediaState);o.dataset.mediaGroupState=p.includes("error")?"error":p.includes("loading")?"loading":"ready",o.dataset.mediaGroupState==="loading"?o.setAttribute("aria-busy","true"):o.removeAttribute("aria-busy")},B=(e,o)=>{e.dataset.mediaState=o,o==="loading"?e.setAttribute("aria-busy","true"):e.removeAttribute("aria-busy"),C(e)},x=e=>{c.get(e)?.remove(),c.delete(e)},q=(e,o,p)=>{x(e);const b=e.closest("[data-media-group]")||e.parentElement;e.closest("[data-media-group]")&&b.querySelectorAll(":scope > .media-retry").forEach(z=>z.remove()),getComputedStyle(b).position==="static"&&(b.style.position="relative");const f=document.createElement("button");f.type="button",f.className="media-retry",f.textContent=o,f.setAttribute("aria-label",`${o}: ${e.getAttribute("alt")||e.getAttribute("aria-label")||"preview"}`),f.addEventListener("click",z=>{z.preventDefault(),z.stopPropagation(),x(e),p()},{signal:t}),b.append(f),c.set(e,f)},N=(e,o="auto")=>new Promise((p,b)=>{const f=new Image;f.decoding="async",f.fetchPriority=o;let z=!1;const Y=oe=>{z||(z=!0,clearTimeout(se),m.delete(K),f.onload=f.onerror=null,oe?(f.removeAttribute("src"),b(oe)):p())},K=()=>Y(new Error("cancelled")),se=setTimeout(()=>Y(new Error("timeout")),2e4);m.add(K),f.onload=async()=>{try{await f.decode()}catch{}Y(f.naturalWidth?null:new Error("empty image"))},f.onerror=()=>Y(new Error("image unavailable")),f.src=e}),L=e=>{if(t.aborted)return;const o=n.get(e);if(!o.failed){if(o.failed=!0,B(e,e.dataset.mediaPosterReady?"poster":"error"),o.video){x(e),o.started=!1;const p=o.loadRetries||0;p<3&&(o.loadRetries=p+1,$(()=>{o.failed=!1,o.near&&I(e)},1500*2**p));return}q(e,"Try again",()=>{const p=e.closest("[data-media-group]");n.forEach((b,f)=>{!b.failed||(p?f.closest("[data-media-group]")!==p:f!==e)||(x(f),b.failed=!1,b.video?(b.started=!1,I(f)):(b.queued=!1,R(f)))})})}},P=()=>{const e=[...n].filter(([p,b])=>b.video&&b.started&&!b.failed&&E(p)&&p.readyState>=2&&p.dataset.mediaAutoplay==="true");e.sort(([p],[b])=>A(b)-A(p));const o=new Set(e.map(([p])=>p));n.forEach((p,b)=>{if(!(!p.video||!p.started))if(o.has(b)){if(!b.paused||p.playPending)return;b.muted=!0,b.defaultMuted=!0,b.playsInline=!0,p.playPending=!0,b.play().catch(()=>{if(!t.aborted&&b.paused&&E(b)){const f=p.playRetries||0;f<3&&(p.playRetries=f+1,$(P,500*2**f))}}).finally(()=>{p.playPending=!1})}else b.pause()})},R=e=>{const o=n.get(e);o.queued||t.aborted||(o.queued=!0,B(e,"loading"),i(async()=>{try{if(await N(e.dataset.mediaSrc,e.fetchPriority),t.aborted)return;e.src=e.dataset.mediaSrc,B(e,"ready"),x(e)}catch{L(e)}},{priority:()=>A(e)}))},j=e=>{const o=n.get(e);o.posterQueued||!e.dataset.mediaPoster||(o.posterQueued=!0,i(async()=>{try{if(await N(e.dataset.mediaPoster,E(e)?"high":"low"),t.aborted)return;e.poster=e.dataset.mediaPoster,e.dataset.mediaPosterReady="true",e.dataset.mediaState!=="ready"&&!o.failed&&B(e,"poster")}catch{}finally{o.posterComplete=!0,!t.aborted&&o.near&&I(e)}},{priority:()=>A(e)+10}))},I=e=>{const o=n.get(e);if(!(o.started||t.aborted||o.failed)){if(e.dataset.mediaPoster&&!o.posterComplete){j(e);return}o.started=!0,i(()=>new Promise(p=>{if(!o.near){o.started=!1,p();return}let b=!1;const f=oe=>{b||(b=!0,clearTimeout(se),m.delete(K),e.removeEventListener("loadeddata",z),e.removeEventListener("error",Y),t.aborted||(oe?(o.failed=!1,o.loadRetries=0,B(e,"ready"),x(e),P()):(e.pause(),e.removeAttribute("src"),e.load(),L(e))),p())},z=()=>f(!0),Y=()=>f(!1),K=()=>f(!1),se=setTimeout(()=>f(!1),25e3);m.add(K),e.addEventListener("loadeddata",z),e.addEventListener("error",Y),e.preload="auto",e.autoplay=!0,e.controls=!1,e.src=e.dataset.mediaSrc,e.load()}),{video:!0,priority:()=>A(e)-5})}},G=new IntersectionObserver(e=>{e.forEach(({target:o,isIntersecting:p})=>{p&&(G.unobserve(o),n.get(o).video?j(o):R(o))})},{rootMargin:"400px 0px"}),V=new IntersectionObserver(e=>{e.forEach(({target:o,isIntersecting:p})=>{n.get(o).near=p,p&&I(o)}),P()},{rootMargin:"100px 0px"}),te=new IntersectionObserver(P,{threshold:[0,.25,.5,.75,1]});s.querySelectorAll("[data-media-state]").forEach(e=>{const o=e.tagName==="VIDEO";n.set(e,{video:o,queued:!1,started:!1,failed:!1,near:!1}),o&&(e.muted=!0,e.defaultMuted=!0,e.addEventListener("canplay",P,{signal:t}),e.addEventListener("error",()=>{e.getAttribute("src")&&!n.get(e).failed&&L(e)},{signal:t}),e.addEventListener("waiting",()=>{e.dataset.mediaPosterReady&&e.readyState<2&&B(e,"poster")},{signal:t}),e.addEventListener("playing",()=>{n.get(e).playRetries=0,B(e,"ready"),x(e)},{signal:t}),V.observe(e),te.observe(e)),G.observe(e),E(e)&&(o?(n.get(e).near=!0,j(e),e.dataset.mediaPoster||I(e)):R(e))}),document.addEventListener("visibilitychange",P,{signal:t}),document.addEventListener("pointerdown",P,{passive:!0,signal:t}),document.addEventListener("keydown",P,{signal:t}),window.addEventListener("pageshow",P,{signal:t}),window.addEventListener("online",()=>{n.forEach((e,o)=>{e.video&&(e.playRetries=0,e.loadRetries=0,e.failed&&(e.failed=!1,e.started=!1),e.near&&I(o))}),P()},{signal:t}),Ee=()=>{a.abort(),g.forEach(clearTimeout),G.disconnect(),V.disconnect(),te.disconnect(),m.forEach(e=>e()),c.forEach(e=>e.remove()),n.forEach((e,o)=>{e.video&&(o.pause(),o.removeAttribute("src"),o.load())})}}const cr={work:()=>ut(),bocil:()=>fs(),grab:()=>Cs(),"higher-hopes":()=>ps(),typelab:()=>Rs(),adapenyu:()=>ra(),brewtime:()=>Ls(),sustainopia:()=>Da(),about:()=>Ia()};function pr(){return{"#/work/higher-hopes":"higher-hopes","#/work/high-hopes":"higher-hopes","#/work/bocil":"bocil","#/work/grab":"grab","#/work/typelab":"typelab","#/work/adapenyu":"adapenyu","#/work/brewtime":"brewtime","#/work/sustainopia":"sustainopia","#/about":"about"}[location.hash]||"work"}function Je(){const s=pr(),a=s==="work"||s==="about";document.querySelector("#app").replaceChildren(rr(`
    ${st()}
    <main class="page page-${s}">${cr[s]()}</main>
    ${a?'<canvas class="pencil-trail" aria-hidden="true" data-pencil-trail></canvas>':""}
    <div class="texture" aria-hidden="true"></div>`)),document.body.dataset.route=s,window.scrollTo(0,0),lr(document.querySelector("main")),Ga(s)}window.addEventListener("hashchange",Je);Je();

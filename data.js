// Shared content for both design proposals.
window.SITE = {
  name: "Jacopo Salvatori",
  tagline: "Composer & pianist",
  email: "jacopo@jacoposalvatori.com",

  player: [
    { title: "Lullaby", info: "Jacopo Salvatori, piano · unreleased", src: "assets/lullaby.m4a" }
  ],

  labels: { "OnClassical": "https://onclassical.com/", "Piano Classics": "https://www.piano-classics.com/" },
  quotes: [
    { text: "Jacopo Salvatori’s music proved a real gift.", source: "tanznetz / Access to Dance, 2017", url: "https://accesstodance.de/de/article/2017/heinz-bosl-stiftung-nationaltheater-muenchen-liska", note: "translated from German" },
    { text: "…his ability to highlight all aspects of the music, especially the polyphonic elements.", source: "MusicWeb International, 2024", url: "https://musicwebinternational.com/2024/02/lekeu-complete-piano-works-piano-classics/" },
    { text: "Salvatori gives me enough definition to hear the layers while preserving that constant movement underneath.", source: "Audiophile Streaming", url: "https://www.audiophile-streaming.com/onclassical" },
    { text: "A profound poetic sense and a proper timbre research.", source: "OnClassical", url: "https://onclassical.com/artists/salvatori/debussy-i/" }
  ],

  latest: { title: "Nino Rota – Piano Works", label: "OnClassical", year: 2026, cover: "assets/covers/79YXPGRRrCr0orPHEXrmet.jpg",
    spotify: "https://open.spotify.com/album/79YXPGRRrCr0orPHEXrmet", apple: "https://music.apple.com/de/album/rota-piano-works/1847976284" },

  compositions: [
    { id: "we-wish-to-inform-you", title: "we wish to inform you that we have heard that tomorrow we shall die with our families", year: "2021",
      scoring: "Voice & piano", yt: "aNwGFzqdM5k", award: "1st Prize, Oper Leipzig Composition Competition 2021",
      credits: "Karin Lovelius, soprano · Paulo Almeida, piano · Laureates’ concert, Oper Leipzig",
      text: "A song cycle dedicated to everyone who, because of political or social circumstances, is not allowed to speak their voice or their truth. It sets texts written by victims of oppression and totalitarianism shortly before their death or in the midst of conflict: Víctor Jara in Pinochet’s Chile, Sophal Leng Stagg, a survivor of the Khmer Rouge, and seven Rwandan pastors during the 1994 genocide." },
    { id: "the-origin-of-the-birds", title: "The Origin of the Birds", year: "2025", scoring: "Large chamber ensemble", yt: "22eC08nwmvY",
      credits: "Ensemble risonanze erranti · Peter Tilling, conductor · Schwere Reiter, Munich, January 2025",
      text: "Inspired by Italo Calvino’s short story of the same name. The piece contains no transcribed birdsong; instead it is built on structural elements of bird communication – rhythms, sequences, the alternation of tone and noise. Field recordings were processed with IRCAM’s orchestration software Orchidea and became the raw material of the composition." },
    { id: "cumulonimbus", title: "Cumulonimbus", year: "2020", scoring: "Piano, cello & 2 clarinets", yt: "HAlSDr6fG3U",
      credits: "Ensemble hartmann21 · Karl Amadeus Hartmann Society, Munich, 14 October 2020 · live recording",
      text: "Named after the towering thundercloud, whose life unfolds in three phases – development, maturity, dissipation – before the cycle begins again. The Atharva Veda already described this process more than three thousand years ago, as the work of the sky gods Varuna and Indra. The three movements, played without a break, follow the three stages of the cloud." },
    { id: "stimmenstrahl", title: "Stimmenstrahl Trio", year: "2017", scoring: "Ballet · dancers & electronics", yt: "BwiBDa_y8fE",
      credits: "Choreography Maged Mohamed · Bavarian State Opera, Nationaltheater Munich, 19 November 2017",
      quote: "“Jacopo Salvatori’s music proved a real gift.” — tanznetz, 2017",
      text: "An electronic ballet created with Egyptian choreographer Maged Mohamed. The music is one long suspended moment: it freezes the held breath before the first, angelic bars of Rachmaninov’s a cappella Bogoroditse Devo, which it finally opens into." },
    { id: "vogelsprachen", title: "Vogelsprachen: Shijukara", year: "2019", scoring: "Audiovisual installation · 4 projections & live piano", yt: "jUPsGIrUZic",
      credits: "Villa Kamogawa, Kyoto, 14 December 2019 · Goethe-Institut",
      text: "An audiovisual installation born from fieldwork in Japan with ethologist Toshitaka Suzuki, who discovered that the Japanese tit combines calls into a rudimentary syntax. Rather than imitating birdsong, the piece turns the structure of these “sentences” into a system for composing." },
    { id: "morgenblumen", title: "Morgenblumen", year: "2017", scoring: "Piano trio", yt: "1Asir0i5Igo",
      credits: "Gutfreund Trio · Staatstheater Mainz, 4 December 2017 · commissioned by Freunde junger Musiker Deutschland" },
    { id: "pixels", title: "Pixels", year: "2014–16", scoring: "String quartet", yt: "3X79W-GrbtM",
      credits: "Felix Key Weber, Anna-Maija Hirvonen, Christa Jardine, Anna Khubashvili",
      text: "The rough, colourful pixel art of 1980s and early-90s computer games – a kind of digital impressionism – rendered in sound: a strongly pixelated image whose units keep shifting and regrouping into shapes that emerge from the background." },
    { id: "201q", title: "201Q", year: "2020–21", scoring: "Solo violin", bandcamp: "https://ronjasophieputz.bandcamp.com/track/201q",
      credits: "Ronja Sophie Putz, violin · from the album sogno/suono" },
    { id: "le-citta-continue", title: "Le città continue", year: "2016", scoring: "Piano quartet", yt: "tJLOj1cl0xw",
      credits: "Premiered by the Notos Quartet, Teatro La Fenice, Venice · commissioned by Freunde junger Musiker",
      text: "Inspired by Calvino’s Invisible Cities: Marco Polo remembers Venice while visiting the cities of Kublai Khan’s empire. Venetian popular tunes, late-Renaissance and early-Baroque music and choral pieces by Andrea Gabrieli are woven into a single narrative movement." },
    { id: "icons", title: "Icons", year: "2013–14", scoring: "Mixed ensemble", yt: "1bWe5h7y3ng",
      credits: "Breakout Ensemble · Hochschule für Musik und Theater München, May 2014" }
  ],
  showreel: { title: "Music for stage, media & installations", yt: "Dh2yAsCjHs0" },

  recordings: [
    { id: "rota-piano-works", title: "Nino Rota – Piano Works", label: "OnClassical", year: "2026", sp: "album/79YXPGRRrCr0orPHEXrmet", apple: "https://music.apple.com/de/album/rota-piano-works/1847976284",
      text: "Piano music by the composer of La dolce vita and The Godfather, far from the screen." },
    { id: "lekeu", title: "Guillaume Lekeu – Complete Piano Works", label: "Piano Classics", year: "2023", sp: "album/18CHNOFtvwJPz9VgC86ERk", apple: "https://music.apple.com/de/album/lekeu-complete-piano-works/1713134028",
      text: "The most complete collection of Lekeu’s piano music on record, including manuscripts traced by Salvatori himself.",
      quote: "“…his ability to highlight all aspects of the music, especially the polyphonic elements.” — MusicWeb International" },
    { id: "minimal-piano", title: "Minimal Piano Music Collection", label: "OnClassical", year: "2023", own: true, sp: "album/63dddJaTSBZ7O12sIdMiH1", apple: "https://music.apple.com/de/album/minimal-piano-music-collection/1714663970",
      text: "Original piano music by Jacopo Salvatori and Alessandro Simonetto." },
    { id: "glass-metamorphosis", title: "Philip Glass – Metamorphosis & Other Piano Works", label: "OnClassical", year: "2023", sp: "album/6OOFoi55yZSLoW5x36LWzY", apple: "https://music.apple.com/de/album/philip-glass-metamorphosis-other-works-br%C3%BCel-kj%C3%A6r-4004-06/1697342493" },
    { id: "diurne", title: "Diurne", label: "OnClassical", year: "2022", own: true, single: true, sp: "album/4G2KjwMJPv6pV3fCBImITo", apple: "https://music.apple.com/album/1806604209?i=1806604499" },
    { id: "mendelssohn", title: "Mendelssohn – Songs without Words, Vol. 1 & 2", label: "OnClassical", year: "2022", sp: "album/1UrW0p8AbCnij85pmQw6g3", apple: "https://music.apple.com/de/album/mendelssohn-songs-without-words/1613812569",
      volumes: [
        { title: "Vol. 1", sp: "album/1UrW0p8AbCnij85pmQw6g3", apple: "https://music.apple.com/de/album/mendelssohn-songs-without-words/1613812569" },
        { title: "Vol. 2", sp: "album/5hnRa7Y3af33HOI1IUldS3", apple: "https://music.apple.com/de/album/mendelssohn-songs-without-words-vol-2/1617708746" } ] },
    { id: "valse-triste", title: "Valse Triste", label: "OnClassical", year: "2019", own: true, single: true, sp: "album/1FG2HQuMjicseCv2qLRQrO", apple: "https://music.apple.com/de/song/valse-triste/1805561600" },
    { id: "glass-etudes", title: "Philip Glass – Études", label: "OnClassical", year: "2018", sp: "album/2c1EJWjicRkCOqQvYjeyky", apple: "https://music.apple.com/de/album/philip-glass-%C3%A9tudes/1432679988" },
    { id: "debussy", title: "Claude Debussy – Complete Piano Works", label: "OnClassical", year: "2009–2021", sp: "album/0PRRdo7vERJiMgTOmiq3bj", playlist: "https://open.spotify.com/playlist/7HcXNOzDMkOvYcAk1qPAid",
      text: "The complete piano music in six albums, recorded over twelve years on Fazioli and Steinway.",
      volumes: [
        { title: "Vol. 1 – Images, Suite bergamasque, L’isle joyeuse (2019)", sp: "album/3hpUPX003Zk6MIvw4tz8Km", apple: "https://music.apple.com/de/album/debussy-piano-works-vol-1/1481903483" },
        { title: "Vol. 2 – Estampes, Children’s Corner (2016)", sp: "album/471x82jCxj8fLEbypmircT", apple: "https://music.apple.com/de/album/debussy-piano-works-vol-2-estampes-childrens-corner/1175147810" },
        { title: "Vol. 3 – Images oubliées, Arabesques, Rêverie (2017)", sp: "album/5XtGsY1ejaSxrhYiYRkmd2", apple: "https://music.apple.com/de/album/debussy-piano-works-vol-3-images-oubli%C3%A9es-arabesques/1216448547" },
        { title: "Vol. 4 – Préludes, Books 1 & 2 (2020)", sp: "album/0PRRdo7vERJiMgTOmiq3bj", apple: "https://music.apple.com/de/album/debussy-piano-works-vol-4-pr%C3%A9ludes-books-1-2/1533284198" },
        { title: "Vol. 5 – Six épigraphes antiques, La boîte à joujoux (2021)", sp: "album/1RnnjixzGJnNRpfHo7esRP", apple: "https://music.apple.com/de/album/debussy-piano-works-vol-5-6-%C3%A9pigraphes-antiques-la/1558512995" },
        { title: "On Fazioli – Images I–II, Suite bergamasque, L’isle joyeuse (2009–14)", sp: "album/6NtwiIm4c97HfW4PzrRVik", apple: "https://music.apple.com/de/album/debussy-images-i-ii-suite-bergamasque-lisle-joyeuse/810330005" } ] },
    { id: "rota-preludes", title: "Nino Rota – 15 Preludes, Nos. 2, 9 & 13", label: "OnClassical", year: "2022", single: true, sp: "album/1G6Tnrj9FdxY7UT1J3Q8Nv", apple: "https://music.apple.com/de/album/rota-15-preludes-for-piano-nos-2-9-13-single/1640554858" }
  ],

  bioShort: "Jacopo Salvatori is an Italian composer and pianist based in Germany. He moves freely between Debussy and Philip Glass, opera houses and experimental stages – as at home recording the classical repertoire as he is writing for the voice, the dance and the theatre.",
  bio: [
    "Jacopo Salvatori is an Italian composer and pianist based in Germany, moving freely between the classical repertoire and the outer edges of new music.",
    "As a composer, he writes for the stage as readily as for the concert hall. His work includes the opera <em>How to Kill Your Mother. Projekt Elektra</em> (<a href=\"https://www.operabase.com/how-to-kill-your-mother-projekt-elektra-salvatori-jacopo/cs\">Staatstheater Braunschweig</a>), new versions of Verdi and Puccini in <em>La Traviata Remixed</em> and <em>Turning Turandot</em>, a musical, the ballet <em>Stimmenstrahl</em> for the Bavarian State Opera, music for theatre and installations, and the soundtrack to the virtual-reality game <em>Brushwork</em>. His piece <em>we wish to inform you that we have heard that tomorrow we shall die with our families</em> won First Prize at the <a href=\"https://www.zeit.de/news/2021-07/02/italiener-gewinnen-beim-kompositionswettbewerb-der-oper\">Oper Leipzig International Composition Competition</a> in 2021.",
    "As a pianist, he has recorded more than ten studio albums since 2014. For <a href=\"https://onclassical.com/\">OnClassical</a>, by <a href=\"https://onclassical.com/production/engineer/\">Alessandro Simonetto</a>, distributed by Naxos of America, he has recorded Debussy’s complete piano works, Philip Glass’s Études, Mendelssohn’s <em>Songs without Words</em> and, most recently, the piano music of Nino Rota, as well as albums of his own piano music – recordings that have reached several million listeners. His album of Guillaume Lekeu’s piano works for <a href=\"https://www.piano-classics.com/\">Piano Classics</a>, which includes manuscripts he traced himself, is the most complete collection of Lekeu’s piano music ever recorded.",
    "Alongside solo and chamber recitals with instrumentalists and singers, he is a committed performer of contemporary music, with more than a hundred world premieres to his name and appearances in contemporary opera productions. He works regularly with the Berlin music-theatre company <a href=\"https://novoflot.de/en/\">Novoflot</a> as pianist, performer, composer and arranger. In 2016 he performed Steve Reich’s <em>Music for 18 Musicians</em> in the presence of the composer, during Reich’s 80th-birthday visit to Europe.",
    "His concerts have been broadcast by ARD, BR and Sky Arte, and his music and interviews by Deutschlandfunk Kultur and Japan’s NHK. His fellowships include the <a href=\"https://www.goethe.de/ins/jp/en/sta/kyo.html\">Villa Kamogawa</a> in Kyoto (Goethe-Institut), <a href=\"https://www.villamassimo.de/it/informazioni/casa-baldi\">Casa Baldi</a> of the German Academy Rome Villa Massimo, and a residency at the <a href=\"https://www.citeinternationaledesarts.fr/en/page-daccueil/\">Cité internationale des arts</a> in Paris. He studied piano and composition at the <a href=\"https://hmtm.de/\">University of Music and Performing Arts Munich</a>."
  ],

  social: [
    { name: "Instagram", url: "https://www.instagram.com/jacopo_salvatori/" },
    { name: "YouTube", url: "https://www.youtube.com/@jacopo_salvatori" },
    { name: "Spotify", url: "https://open.spotify.com/artist/3o81sUn0mmVrpTq3EB60Gi" },
    { name: "Apple Music", url: "https://music.apple.com/de/artist/jacopo-salvatori/429367783" },
    { name: "Bandcamp", url: "https://jacoposalvatori.bandcamp.com/" },
    { name: "SoundCloud", url: "https://soundcloud.com/jacopo-salvatori" }
  ]
};

// Shared helpers
window.SITEKIT = {
  esc: s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])),
  cover: sp => "assets/covers/" + sp.split("/")[1] + ".jpg",
  // Click-to-load: nothing from YouTube/Spotify loads until the visitor clicks.
  ytFacade(id, title) {
    return `<button class="facade" data-yt="${id}" aria-label="Play video: ${this.esc(title)}">
      <img src="assets/video/${id}.jpg" alt="" loading="lazy">
      <span class="facade-play" aria-hidden="true"></span>
      <span class="facade-note">Plays from YouTube</span></button>`;
  },
  spFacade(sp, title) {
    return `<button class="facade facade-sp" data-sp="${sp}" aria-label="Load Spotify player: ${this.esc(title)}">
      <img src="${this.cover(sp)}" alt="" loading="lazy">
      <span class="facade-play" aria-hidden="true"></span>
      <span class="facade-note">Listen on Spotify</span></button>`;
  },
  wireFacades(root) {
    root.addEventListener("click", e => {
      const f = e.target.closest(".facade");
      if (!f) return;
      const ifr = document.createElement("iframe");
      ifr.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
      ifr.loading = "lazy";
      if (f.dataset.yt) {
        ifr.src = `https://www.youtube-nocookie.com/embed/${f.dataset.yt}?autoplay=1&rel=0`;
        ifr.className = "embed-yt";
      } else {
        ifr.src = `https://open.spotify.com/embed/${f.dataset.sp}?theme=0`;
        ifr.className = "embed-sp";
      }
      ifr.title = f.getAttribute("aria-label");
      f.replaceWith(ifr);
    });
  },
  // Native audio player
  player(root) {
    const t = SITE.player[0], audio = new Audio(t.src);
    audio.preload = "metadata";
    const btn = root.querySelector("[data-play]"), bar = root.querySelector("[data-bar]"), time = root.querySelector("[data-time]");
    const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
    const upd = () => { bar.style.setProperty("--p", audio.duration ? audio.currentTime / audio.duration : 0); time.textContent = fmt(audio.duration ? audio.duration - audio.currentTime : 0); };
    btn.addEventListener("click", () => audio.paused ? audio.play() : audio.pause());
    audio.addEventListener("play", () => root.classList.add("playing"));
    audio.addEventListener("pause", () => root.classList.remove("playing"));
    audio.addEventListener("timeupdate", upd);
    audio.addEventListener("loadedmetadata", upd);
    root.querySelector("[data-track]").addEventListener("click", e => {
      const r = e.currentTarget.getBoundingClientRect();
      if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
    });
  }
};

// Small switcher between proposals, fixed bottom-right on every page.
SITEKIT.switcher = function (current) {
  const items = [["b", "B · Columns"], ["c", "C · Poster"], ["d", "D · Elegant"], ["e", "E · Centre"]];
  const nav = document.createElement("nav");
  nav.className = "proposals";
  nav.setAttribute("aria-label", "Design proposals");
  nav.innerHTML = items.map(([k, l]) => `<a href="${k}.html"${k === current ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  const st = document.createElement("style");
  st.textContent = `.proposals{position:fixed;right:14px;bottom:14px;z-index:999;display:flex;background:#111;padding:3px;border-radius:999px;font:500 11px/1 ui-monospace,Menlo,monospace;box-shadow:0 6px 24px rgba(0,0,0,.25)}
  .proposals a{color:#bbb;text-decoration:none;padding:7px 11px;border-radius:999px;white-space:nowrap}
  .proposals a:hover{color:#fff;text-decoration:none}
  .proposals a[aria-current]{background:#f4f2ed;color:#111}
  @media (max-width:600px){.proposals{left:50%;right:auto;transform:translateX(-50%);bottom:10px}.proposals a{padding:7px 8px}}`;
  document.head.append(st);
  document.body.append(nav);
};

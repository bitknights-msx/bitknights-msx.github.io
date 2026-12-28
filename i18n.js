/*
 * Internacionalización ES (por defecto) / EN para la web de Bit Knights.
 */
(function () {
  var EN = {
    // Navegación y pie comunes
    nav_noticias: "News",
    nav_giles: "Giles' Odyssey",
    nav_bitnix: "BitNix",
    footer_home: "&copy; 2026 Bit Knights &middot; Indie development for MSX2",
    footer_giles: "&copy; 2026 Bit Knights &middot; Giles' Odyssey",

    // Portada (index.html)
    title_home: "Bit Knights — News and indie development for MSX2",
    home_kicker: "INDIE STUDIO &middot; Z80 &middot; MSX2",
    home_lema: "News, progress updates and releases from our MSX2 projects.",
    home_giles_tag: "VIDEO GAME &middot; MSX2",
    home_giles_desc: "Synopsis, character sheets, real openMSX screenshots and playable demo.",
    home_bitnix_tag: "CLASSIFIED PROJECT &middot; MSX",
    home_bitnix_desc: "Something big is waking up on your MSX. Live reveal at the next RU.",
    home_news_tag: "LATEST",
    home_news_h2: "News and updates",
    home_news_sub: "Latest milestones, releases and updates from BitNix and Giles' Odyssey.",
    filter_all: "All",
    noscript_news_h3: "New multi-page Bit Knights website",
    noscript_news_p: "Visit the <a href=\"giles-odyssey.html\">Giles' Odyssey</a> and <a href=\"bitnix.html\">BitNix</a> pages.",

    // Giles' Odyssey (giles-odyssey.html)
    title_giles: "Giles' Odyssey — Bit Knights (MSX2)",
    giles_kicker: "ACTION &amp; EXPLORATION &middot; MSX2",
    giles_b_dev: "In development",
    giles_b_demo: "Playable demo ES / EN",
    giles_hero_desc: "Join explorer <strong>Giles</strong> and the AI <strong>LYRA</strong> aboard the <em>Odyssey</em> on a mysterious assignment across distant planets to recover the fragments of an ancient medallion.",
    giles_cta_play: "Play in browser (WebMSX)",
    giles_cta_es: "ES Demo (.zip)",
    giles_cta_en: "EN Demo (.zip)",
    giles_sub_story: "The story",
    giles_sub_cast: "Characters &amp; ship",
    giles_sub_shots: "Real screenshots",
    giles_sub_ctrl: "Controls &amp; how to play",
    giles_story_tag: "SYNOPSIS",
    giles_story_h2: "An assignment shrouded in mystery",
    giles_story_p1: "It all starts with a seemingly simple job: recover the fragments of an ancient medallion scattered across the far reaches of the galaxy. It is just the kind of work that draws <strong>Giles</strong>, an explorer used to risking his neck when there is a solid reward on the line.",
    giles_story_p2: "Yet from his very first meeting with an enigmatic sorceress, it becomes clear that far more is at stake than anyone admits. Nobody tells the whole truth about the relic, and every clue leads to even more unsettling questions.",
    giles_story_p3: "Alongside <strong>LYRA</strong>, the artificial intelligence of the <em>Odyssey</em>, Giles will venture into hostile, desolate worlds where nothing is quite what it seems. What secret does the medallion truly hold, and what awaits at the end of the journey? You will have to find out for yourself.",
    giles_quote: "“You claim to seek only a reward, yet I see something more in you. A latent power, a future of glory and darkness...”",
    giles_quote_cite: "— The Sorceress, opening scene",
    giles_quote_note: "The current demo includes MSX2 cinematic cutscenes, platforming, ranged combat, exploration and inventory across the first icy planet of the adventure.",
    giles_cast_tag: "ODYSSEY EXPEDITION",
    giles_cast_h2: "Characters and ship",
    giles_cast_sub: "Click any sheet to enlarge it and read the full details.",
    giles_cast_giles_p: "Clever, determined Earth explorer driven by curiosity and sharp survival instincts.",
    giles_cast_lyra_p: "Advanced AI aboard the Odyssey. Analytical, resourceful and witty, she guides and supports Giles on every mission.",
    giles_cast_ship_h3: "Odyssey Ship",
    giles_cast_ship_p: "Exploration vessel built for orbital jumps and landings on hostile worlds. Crew: 1 pilot + AI.",
    giles_shots_tag: "RUNNING ON MSX2",
    giles_shots_h2: "Real screenshots in openMSX",
    giles_shots_sub: "Captured directly while running and playing the <code>giles_es.dsk</code> demo in openMSX. Click any image to enlarge it.",
    giles_shot1_cap: "Opening area on the icy planet with the <code>LIFE</code> bar, weapon and inventory",
    giles_shot2_cap: "Frozen waterfalls and icy ledges mid-level",
    giles_shot3_cap: "Burning wreckage after the orbital drop",
    giles_shot4_cap: "Intro: fragments of the medallion",
    giles_shot5_cap: "Intro: orbital approach of the Odyssey",
    giles_shot6_cap: "Intro: landing capsule descending onto the snow",
    giles_tech_tag: "TECH SHEET",
    giles_tech_h2: "Controls and how to play",
    giles_ctrl_h3: "Controls on MSX2 and WebMSX",
    giles_ctrl_th1: "Action",
    giles_ctrl_th2: "Keyboard",
    giles_ctrl_move: "Move",
    giles_ctrl_move_k: "Arrow keys",
    giles_ctrl_fire: "Shoot / confirm",
    giles_ctrl_fire_k: "<code>SPACE</code> or <code>Z</code>",
    giles_ctrl_jump: "Jump",
    giles_ctrl_jump_k: "<code>M</code> or <code>SHIFT</code>",
    giles_ctrl_pause: "Pause",
    giles_ctrl_menu: "Menu",
    giles_ctrl_note: "Also compatible with MSX joysticks and USB gamepads in WebMSX.",
    giles_req_h3: "Demo requirements",
    giles_req_comp: "Computer",
    giles_req_comp_v: "MSX2 (or openMSX / WebMSX emulator)",
    giles_req_ram: "RAM",
    giles_req_ram_v: "512 KB recommended",
    giles_req_disk: "Disk",
    giles_req_disk_v: "Virtual hard disk (<code>giles_es.dsk</code> / <code>giles_en.dsk</code>) with Sunrise ATA-IDE",
    giles_req_vid: "Video",
    giles_req_vid_v: "V9938 &middot; SCREEN 4 (gameplay) and SCREEN 5/7 (cutscenes)",
    giles_req_aud: "Audio",
    giles_req_aud_v: "PSG and MSX-MUSIC (FM-PAC) support",
    giles_req_lang: "Languages",
    giles_req_lang_v: "Spanish and English",
    giles_cta_h3: "Ready to start the expedition?",
    giles_cta_p: "Try the demo right now in your browser with no installation, or download the disk to play on your emulator or MSX2.",
    giles_cta_open: "Open in WebMSX",
    giles_cta_dl: "Download ES",

    // BitNix teaser (bitnix.html)
    title_sec: "BitNix — ??? | Bit Knights",
    sec_tag: "CLASSIFIED TRANSMISSION &middot; BIT KNIGHTS",
    sec_l1: "> VERIFYING MSX HARDWARE... OK",
    sec_l2: "> LOADING BITNIX [CLASSIFIED]...",
    sec_l3: "> ACCESS LEVEL: RESTRICTED",
    sec_l4: "> REVEAL: NEXT MSX USER MEETING",
    sec_h1: "BitNix: something big is waking up on your MSX.",
    sec_p: "We have spent months working in secret on our most ambitious project yet. We are not saying what it is just yet — only one thing: once you see it running live, it will change what you thought was possible on this machine.",
    sec_k1: "PROJECT",
    sec_v1: "BITNIX [ ??? ]",
    sec_k2: "TARGET",
    sec_v2: "MSX2 / NEXT GEN",
    sec_k3: "PREMIERE",
    sec_v3: "LIVE AT THE RU",
    sec_cta: "Meanwhile, play Giles' Odyssey",
    sec_cta_news: "Back to news",
    sec_foot: "&copy; 2026 Bit Knights &middot; BitNix"
  };

  var origText = {};
  var origHtml = {};
  var origTitle = document.title;

  function detectaIdioma() {
    try {
      var m = /[?&]lang=(es|en)\b/i.exec(window.location.search);
      if (m) return m[1].toLowerCase();
    } catch (e) {}
    try {
      var saved = window.localStorage.getItem("bk_lang");
      if (saved === "es" || saved === "en") return saved;
    } catch (e) {}
    return "es";
  }

  function guardaOriginales() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (origText[k] === undefined) origText[k] = el.textContent;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (origHtml[k] === undefined) origHtml[k] = el.innerHTML;
    });
  }

  function aplicaIdioma(lang) {
    lang = lang === "en" ? "en" : "es";
    window.BITKNIGHTS_LANG = lang;
    document.documentElement.lang = lang;

    var tKey = document.documentElement.getAttribute("data-title-key");
    if (lang === "en" && tKey && EN[tKey]) {
      document.title = EN[tKey];
    } else {
      document.title = origTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (lang === "en" && EN[k] !== undefined) {
        el.textContent = EN[k];
      } else if (origText[k] !== undefined) {
        el.textContent = origText[k];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (lang === "en" && EN[k] !== undefined) {
        el.innerHTML = EN[k];
      } else if (origHtml[k] !== undefined) {
        el.innerHTML = origHtml[k];
      }
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var activo = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-pressed", activo ? "true" : "false");
    });

    try {
      window.localStorage.setItem("bk_lang", lang);
    } catch (e) {}

    if (typeof window.BITKNIGHTS_ON_LANG === "function") {
      window.BITKNIGHTS_ON_LANG(lang);
    }
  }

  guardaOriginales();
  window.BITKNIGHTS_I18N_EN = EN;
  window.BITKNIGHTS_SET_LANG = aplicaIdioma;

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      aplicaIdioma(btn.getAttribute("data-lang"));
    });
  });

  aplicaIdioma(detectaIdioma());
})();

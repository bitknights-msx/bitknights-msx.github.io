/*
 * Noticias y avances de Bit Knights.
 *
 * Para añadir una noticia nueva, copia uno de estos bloques al PRINCIPIO
 * del array BITKNIGHTS_NOTICIAS:
 *
 *   {
 *     fecha: "28/12/2026",
 *     proyecto: "BitNix", // "BitNix", "Giles' Odyssey" o "Bit Knights"
 *     titulo: "Título breve de la noticia",
 *     titulo_en: "Short news title",
 *     resumen: "Texto corto explicando el avance o lanzamiento.",
 *     resumen_en: "Short text explaining the update or release.",
 *     imagen: "img/giles-bitknights-msx.png", // opcional
 *     imagenPixel: true,                      // opcional (pixel art MSX2)
 *     enlace: "bitnix.html",                  // opcional
 *     enlaceTexto: "Ver detalles",            // opcional
 *     enlaceTexto_en: "View details"          // opcional
 *   },
 */
var BITKNIGHTS_NOTICIAS = [
  {
    fecha: "2026",
    proyecto: "Giles' Odyssey",
    titulo: "Lanzamiento de la demo jugable de Giles' Odyssey",
    titulo_en: "Playable demo release of Giles' Odyssey",
    resumen: "Ya puedes probar la primera demo jugable de Giles' Odyssey para MSX2, disponible en español e inglés. Juega al instante en el navegador con WebMSX o descárgala para tu emulador o MSX2 y adéntrate en su primer mundo helado.",
    resumen_en: "You can now try the first playable demo of Giles' Odyssey for MSX2, available in Spanish and English. Play instantly in your browser with WebMSX or download it for your emulator or MSX2 and explore its first icy world.",
    imagen: "img/giles-titulo.png",
    imagenPixel: true,
    enlace: "giles-odyssey.html",
    enlaceTexto: "Ver Giles' Odyssey y probar la demo",
    enlaceTexto_en: "View Giles' Odyssey & try the demo"
  },
  {
    fecha: "2026",
    proyecto: "BitNix",
    titulo: "Proyecto clasificado: BitNix se desvelará en la próxima RU de Sevilla",
    titulo_en: "Classified project: BitNix will be revealed at the next Seville RU",
    resumen: "Llevamos meses trabajando en secreto en nuestro proyecto más ambicioso para MSX. Por ahora no podemos contar nada más... solo que cuando lo veas en directo, va a dar mucho que hablar.",
    resumen_en: "We have been working in secret for months on our most ambitious MSX project yet. We cannot say anything else for now — only that once you see it live, it will give people plenty to talk about.",
    imagen: "img/giles-bitknights-msx.png",
    imagenPixel: true,
    enlace: "bitnix.html",
    enlaceTexto: "Abrir expediente BitNix",
    enlaceTexto_en: "Open BitNix file"
  }
];

(function () {
  var lista = document.getElementById("listaNoticias");
  var filtros = document.querySelectorAll(".filtro-btn");
  var filtroActual = "todas";

  function escapa(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pintaNoticias(filtro) {
    if (!lista) return;
    filtroActual = filtro;
    var en = window.BITKNIGHTS_LANG === "en";
    var items = BITKNIGHTS_NOTICIAS.filter(function (n) {
      return filtro === "todas" || n.proyecto === filtro;
    });
    if (!items.length) {
      lista.innerHTML = '<p class="subtitulo">' +
        (en ? "No news in this category yet." : "No hay noticias en esta categoría todavía.") +
        '</p>';
      return;
    }
    lista.innerHTML = items.map(function (n) {
      var titulo = (en && n.titulo_en) ? n.titulo_en : n.titulo;
      var resumen = (en && n.resumen_en) ? n.resumen_en : n.resumen;
      var enlaceTexto = (en && n.enlaceTexto_en) ? n.enlaceTexto_en : (n.enlaceTexto || (en ? "Read more" : "Leer más"));

      var imgHtml = "";
      if (n.imagen) {
        var href = n.enlace || "#";
        var extImg = /^https?:\/\//.test(href) ? ' target="_blank" rel="noopener"' : "";
        var cls = n.imagenPixel ? ' class="pixel"' : "";
        imgHtml =
          '<a class="noticia-img-link" href="' + escapa(href) + '"' + extImg + '>' +
            '<img' + cls + ' src="' + escapa(n.imagen) + '" alt="' + escapa(titulo) + '">' +
          '</a>';
      }
      var enlaceHtml = "";
      if (n.enlace) {
        var ext = /^https?:\/\//.test(n.enlace) ? ' target="_blank" rel="noopener"' : "";
        enlaceHtml = '<a class="noticia-enlace" href="' + escapa(n.enlace) + '"' + ext + '>' +
          escapa(enlaceTexto) + " &rarr;</a>";
      }
      return (
        '<article class="noticia-card">' +
          imgHtml +
          '<div class="noticia-cuerpo">' +
            '<p class="noticia-meta">' +
              '<span>' + escapa(n.fecha) + '</span>' +
              '<span class="noticia-tag" data-proj="' + escapa(n.proyecto) + '">' + escapa(n.proyecto) + '</span>' +
            '</p>' +
            '<h3>' + escapa(titulo) + '</h3>' +
            '<p>' + escapa(resumen) + '</p>' +
            enlaceHtml +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  if (lista) {
    filtros.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filtros.forEach(function (b) { b.classList.remove("activo"); });
        btn.classList.add("activo");
        pintaNoticias(btn.getAttribute("data-filtro"));
      });
    });
    pintaNoticias(filtroActual);
  }

  window.BITKNIGHTS_ON_LANG = function () {
    pintaNoticias(filtroActual);
  };

  // Menú móvil
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("navPrincipal");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var abierto = nav.classList.toggle("abierto");
      menuBtn.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("abierto");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Lightbox de capturas y fichas
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbCap = document.getElementById("lightboxCap");
  var lbCerrar = document.getElementById("lightboxCerrar");

  function cierraLightbox() {
    if (!lb) return;
    lb.hidden = true;
    lbImg.src = "";
    document.body.style.overflow = "";
  }

  if (lb && lbImg && lbCap) {
    document.querySelectorAll(".lightbox-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cap = (window.BITKNIGHTS_LANG === "en" && btn.getAttribute("data-caption-en"))
          ? btn.getAttribute("data-caption-en")
          : (btn.getAttribute("data-caption") || "");
        lbImg.src = btn.getAttribute("data-src") || "";
        lbImg.alt = cap;
        if (btn.getAttribute("data-pixel") === "false") {
          lbImg.classList.remove("pixel");
        } else {
          lbImg.classList.add("pixel");
        }
        lbCap.textContent = cap;
        lb.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });
    if (lbCerrar) lbCerrar.addEventListener("click", cierraLightbox);
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb) cierraLightbox();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !lb.hidden) cierraLightbox();
    });
  }
})();

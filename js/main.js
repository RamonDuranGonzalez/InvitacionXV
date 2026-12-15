/**
 * ============================================================
 *  LÓGICA PRINCIPAL — MIS XV AÑOS · JOCELYN YARITZI
 *  Vanilla JS: Sobre 3D con salto directo, Música, Cuenta Regresiva,
 *  Itinerario, Calendario (.ics), Galería Lightbox y WhatsApp RSVP.
 * ============================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initEnvelopeIntro();
  initMusicPlayer();
  initCountdown();
  renderItinerary();
  renderGallery();
  initCalendarDownload();
  initWhatsAppRSVP();
  initClosingPhotoVariant();
  initScrollReveal();
});

/* ------------------------------------------------------------
   1. ANIMACIÓN DE SOBRE 3D -> SALTO DIRECTO A LA INVITACIÓN
   ------------------------------------------------------------ */
let audioController = null;

function initEnvelopeIntro() {
  const overlay = document.getElementById("intro-overlay");
  const envelopeStage = document.getElementById("envelope-stage");
  const invitation = document.getElementById("invitation");
  const floatingMusic = document.getElementById("floating-music-btn");

  let envelopeOpened = false;

  const openEnvelopeAndEnter = () => {
    if (envelopeOpened) return;
    envelopeOpened = true;

    // 1) Abrir solapa 3D, romper sello y sacar la tarjeta del sobre
    envelopeStage.classList.add("is-open");
    overlay.classList.add("is-opened");

    // 2) Iniciar música suavemente con la interacción del usuario
    if (audioController) {
      audioController.playWithFade();
    }

    // 3) Saltar directamente a la invitación tras completar la animación del sobre
    setTimeout(() => {
      overlay.classList.add("is-hidden");
      document.body.classList.remove("locked");
      invitation.classList.add("is-visible");
      window.scrollTo({ top: 0, behavior: "instant" });

      if (audioController && !audioController.userPaused && audioController.audio.paused) {
        audioController.playWithFade();
      }

      setTimeout(() => {
        floatingMusic.classList.add("is-visible");
      }, 500);
    }, 1550);
  };

  envelopeStage.addEventListener("click", openEnvelopeAndEnter);
  envelopeStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelopeAndEnter();
    }
  });
}

/* ------------------------------------------------------------
   2. REPRODUCTOR DE MÚSICA (INLINE + BOTÓN FLOTANTE)
   ------------------------------------------------------------ */
function initMusicPlayer() {
  const audio = document.getElementById("bg-music");
  const playBtn = document.getElementById("music-play-btn");
  const floatingBtn = document.getElementById("floating-music-btn");
  const eqBars = document.getElementById("eq-bars");
  const progressBar = document.getElementById("music-progress-bar");
  const progressFill = document.getElementById("music-progress-fill");
  const timeDisplay = document.getElementById("music-time");
  const titleEl = document.getElementById("music-title");
  const artistEl = document.getElementById("music-artist");

  audio.src = EVENT_CONFIG.music.src;
  audio.volume = EVENT_CONFIG.music.volume ?? 0.65;
  const startSec = EVENT_CONFIG.music.startTime || 0;

  if (startSec > 0) {
    const applyStartTime = () => {
      try {
        if (audio.currentTime < startSec) {
          audio.currentTime = startSec;
        }
      } catch (err) {}
    };
    audio.addEventListener("loadedmetadata", applyStartTime, { once: true });
    audio.addEventListener("canplay", applyStartTime, { once: true });
  }

  if (titleEl) titleEl.textContent = EVENT_CONFIG.music.title;
  if (artistEl) artistEl.textContent = EVENT_CONFIG.music.artist;

  const iconPlay = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>`;
  const iconPause = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`;

  const controller = {
    audio,
    userPaused: false,
    updateUI(isPlaying) {
      playBtn.innerHTML = isPlaying ? iconPause : iconPlay;
      floatingBtn.innerHTML = isPlaying ? iconPause : iconPlay;
      playBtn.setAttribute("aria-label", isPlaying ? "Pausar canción" : "Reproducir canción");
      floatingBtn.setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
      eqBars.classList.toggle("is-playing", isPlaying);
    },
    playWithFade() {
      const targetVol = EVENT_CONFIG.music.volume ?? 0.65;
      if (startSec > 0 && (audio.currentTime === 0 || audio.currentTime < startSec)) {
        try {
          audio.currentTime = startSec;
        } catch (err) {}
      }
      audio.volume = 0.05;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            controller.updateUI(true);
            let vol = 0.05;
            const fade = setInterval(() => {
              vol = Math.min(targetVol, vol + 0.05);
              audio.volume = vol;
              if (vol >= targetVol) clearInterval(fade);
            }, 80);
          })
          .catch(() => {
            controller.updateUI(false);
          });
      }
    },
    toggle() {
      if (audio.paused) {
        controller.userPaused = false;
        if (startSec > 0 && (audio.currentTime === 0 || audio.currentTime < startSec)) {
          try {
            audio.currentTime = startSec;
          } catch (err) {}
        }
        audio.play().then(() => controller.updateUI(true)).catch(() => {});
      } else {
        controller.userPaused = true;
        audio.pause();
        controller.updateUI(false);
      }
    },
  };

  audioController = controller;
  controller.updateUI(false);

  playBtn.addEventListener("click", controller.toggle);
  floatingBtn.addEventListener("click", controller.toggle);

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${pct}%`;
    timeDisplay.textContent = formatTime(audio.currentTime);
  });

  progressBar.addEventListener("click", (e) => {
    if (!audio.duration) return;
    const rect = progressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * audio.duration;
  });
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* ------------------------------------------------------------
   3. CUENTA REGRESIVA EN TIEMPO REAL
   ------------------------------------------------------------ */
function initCountdown() {
  const target = new Date(EVENT_CONFIG.eventDateISO).getTime();
  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMins = document.getElementById("cd-mins");
  const elSecs = document.getElementById("cd-secs");
  const labelEl = document.getElementById("countdown-label");

  const tick = () => {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      elDays.textContent = "00";
      elHours.textContent = "00";
      elMins.textContent = "00";
      elSecs.textContent = "00";
      if (labelEl) labelEl.textContent = "¡HOY SON MIS XV AÑOS!";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    elDays.textContent = String(days).padStart(2, "0");
    elHours.textContent = String(hours).padStart(2, "0");
    elMins.textContent = String(mins).padStart(2, "0");
    elSecs.textContent = String(secs).padStart(2, "0");
  };

  tick();
  setInterval(tick, 1000);
}

/* ------------------------------------------------------------
   4. ITINERARIO EN CÓDIGO (DINÁMICO Y FÁCIL DE EDITAR)
   ------------------------------------------------------------ */
const ITINERARY_ICONS = {
  church: `
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M40 8v10M36 12h8"/>
      <path d="M32 24l8-6 8 6v10H32V24z"/>
      <path d="M16 42l24-12 24 12"/>
      <path d="M20 40v28h40V40"/>
      <path d="M33 68V52a7 7 0 0 1 14 0v16"/>
      <circle cx="40" cy="30" r="3"/>
      <path d="M25 48h4v10h-4zM51 48h4v10h-4z"/>
      <path d="M12 68h56"/>
    </svg>`,
  crown: `
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 54l-4-24 16 12 14-20 14 20 16-12-4 24H14z"/>
      <path d="M14 62h52"/>
      <circle cx="10" cy="26" r="2.5" fill="currentColor"/>
      <circle cx="40" cy="18" r="3" fill="currentColor"/>
      <circle cx="70" cy="26" r="2.5" fill="currentColor"/>
      <path d="M32 46l8-6 8 6"/>
    </svg>`,
  camera: `
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 28h12l5-8h18l5 8h12a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V32a4 4 0 0 1 4-4z"/>
      <circle cx="40" cy="45" r="12"/>
      <circle cx="40" cy="45" r="7"/>
      <circle cx="58" cy="35" r="2" fill="currentColor"/>
      <path d="M20 28v-3h6v3"/>
    </svg>`,
  dinner: `
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="40" cy="42" r="18"/>
      <circle cx="40" cy="42" r="12" stroke-dasharray="3 3"/>
      <path d="M14 22v16a4 4 0 0 0 4 4v20"/>
      <path d="M18 22v14M10 22v14a4 4 0 0 0 4 4"/>
      <path d="M66 22c3 4 3 16 0 22v18"/>
      <path d="M66 22v40"/>
      <path d="M34 40c2-3 10-3 12 0M36 45c2 2 6 2 8 0"/>
    </svg>`,
  music: `
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M36 52V22l22-5v28"/>
      <circle cx="31" cy="54" r="5"/>
      <circle cx="53" cy="47" r="5"/>
      <path d="M36 30l22-5"/>
      <path d="M18 58c4-10 8-16 14-18 4 6 10 10 20 12 4 1 6 3 6 6H18z" stroke-opacity="0.75"/>
      <path d="M21 58v7M53 20l4-4M17 30l3-2"/>
    </svg>`,
  sparkles: `
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M40 12l5 18 18 5-18 5-5 18-5-18-18-5 18-5 5-18z"/>
      <path d="M62 50l2.5 7.5 7.5 2.5-7.5 2.5L62 70l-2.5-7.5L52 60l7.5-2.5L62 50z"/>
      <path d="M20 52l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"/>
    </svg>`,
};

function renderItinerary() {
  const container = document.getElementById("itinerary-timeline");
  if (!container) return;

  container.innerHTML = EVENT_CONFIG.itinerary
    .map((item, idx) => {
      const iconHtml = ITINERARY_ICONS[item.icon] || ITINERARY_ICONS.crown;
      const isEven = idx % 2 === 0;

      const iconBlock = `<div class="timeline-icon-box">${iconHtml}</div>`;
      const textBlock = `
        <div class="timeline-time">${item.time}</div>
        <div class="timeline-title">${item.title}</div>
        ${item.subtitle ? `<div class="timeline-sub">${item.subtitle}</div>` : ""}
      `;

      return `
        <article class="timeline-item reveal-on-scroll">
          <div class="timeline-side timeline-side--left">
            ${isEven ? iconBlock : textBlock}
          </div>
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-side timeline-side--right">
            ${isEven ? textBlock : iconBlock}
          </div>
        </article>
      `;
    })
    .join("");
}

/* ------------------------------------------------------------
   5. GALERÍA INTERACTIVA CON LIGHTBOX
   ------------------------------------------------------------ */
function renderGallery() {
  const section = document.getElementById("gallery-section");
  const grid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  if (!grid || !lightbox) return;

  const photos = EVENT_CONFIG.gallery || [];
  if (photos.length === 0) {
    if (section) section.style.display = "none";
    return;
  }

  let currentIdx = 0;

  grid.innerHTML = photos
    .map(
      (p, i) => `
      <div class="gallery-thumb ${p.span === "wide" ? "gallery-thumb--wide" : ""} reveal-on-scroll" data-index="${i}" role="button" tabindex="0" aria-label="Ver foto ${i + 1}">
        <img src="${p.src}" alt="${p.alt}" loading="lazy" />
        <div class="gallery-thumb-overlay" aria-hidden="true">
          <svg class="gallery-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.5" y2="16.5"></line>
            <line x1="11" y1="8" x2="11" y2="14"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
        </div>
      </div>
    `
    )
    .join("");

  const openLightbox = (index) => {
    currentIdx = (index + photos.length) % photos.length;
    lbImg.src = photos[currentIdx].src;
    lbImg.alt = photos[currentIdx].alt;
    lightbox.classList.add("is-open");
  };

  const closeLightbox = () => lightbox.classList.remove("is-open");

  grid.addEventListener("click", (e) => {
    const thumb = e.target.closest(".gallery-thumb");
    if (thumb) openLightbox(Number(thumb.dataset.index));
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const thumb = e.target.closest(".gallery-thumb");
      if (thumb) {
        e.preventDefault();
        openLightbox(Number(thumb.dataset.index));
      }
    }
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => openLightbox(currentIdx - 1));
  lbNext.addEventListener("click", () => openLightbox(currentIdx + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) {
      openLightbox(dx < 0 ? currentIdx + 1 : currentIdx - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentIdx - 1);
    if (e.key === "ArrowRight") openLightbox(currentIdx + 1);
  });
}

/* ------------------------------------------------------------
   6. BOTÓN "AGREGAR AL CALENDARIO" (.ICS)
   ------------------------------------------------------------ */
function initCalendarDownload() {
  const btn = document.getElementById("add-to-calendar-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Jocelyn Yaritzi//XV Anos 2027//ES",
      "BEGIN:VEVENT",
      "UID:xv-jocelyn-yaritzi-2027@invitacion",
      "DTSTAMP:20261214T120000Z",
      "DTSTART:20270116T190000Z",
      "DTEND:20270117T070000Z",
      "SUMMARY:XV Años de Jocelyn Yaritzi Valdez Valdez",
      "DESCRIPTION:Misa 1:00 PM en Iglesia Santiago Apóstol. Recepción en Salón Monteluna, Santa Ana. Código de vestimenta: Evitar color rosa en todas sus tonalidades.",
      "LOCATION:Iglesia Santiago Apóstol / Salón Monteluna, Santa Ana",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "XV-Jocelyn-Yaritzi.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
}

/* ------------------------------------------------------------
   7. CONFIRMACIÓN POR WHATSAPP
   ------------------------------------------------------------ */
function initWhatsAppRSVP() {
  const form = document.getElementById("rsvp-form");
  const nameInput = document.getElementById("rsvp-name");
  const guestsSelect = document.getElementById("rsvp-guests");

  if (!form) return;

  const handleRSVP = (e) => {
    if (e) e.preventDefault();
    const guestName = nameInput ? nameInput.value.trim() : "";
    const guestsCount = guestsSelect ? guestsSelect.value : "1 persona";

    let message = "";
    if (typeof EVENT_CONFIG.whatsapp.buildMessage === "function") {
      message = EVENT_CONFIG.whatsapp.buildMessage(guestName, guestsCount);
    } else {
      const nombreTexto = guestName ? `\u{1F464} Nombre: ${guestName}\n` : "";
      message = `¡Hola! Confirmo con mucho gusto mi asistencia a los XV Años de Jocelyn Yaritzi el 16 de enero de 2027.\n\n${nombreTexto}\u{1F465} Asistencia: ${guestsCount}`;
    }

    const cleanPhone = (EVENT_CONFIG.whatsapp.phone || "").replace(/\D/g, "");
    const phoneQuery = cleanPhone ? `phone=${cleanPhone}&` : "";
    const url = `https://api.whatsapp.com/send?${phoneQuery}text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  form.addEventListener("submit", handleRSVP);
}

/* ------------------------------------------------------------
   8. VARIANTE BLANCO Y NEGRO EN LA FOTO FINAL
   ------------------------------------------------------------ */
function initClosingPhotoVariant() {
  const wrap = document.getElementById("closing-photo-wrap");
  if (!wrap) return;

  const cfg = EVENT_CONFIG.closingPhoto || {};
  const isBW = cfg.blackAndWhite !== false;
  wrap.classList.toggle("closing-photo-wrap--bw", isBW);

  if (cfg.src) {
    const img = wrap.querySelector("img");
    if (img) img.src = cfg.src;
  }
}

/* ------------------------------------------------------------
   9. SCROLL REVEAL SUAVE CON INTERSECTION OBSERVER
   ------------------------------------------------------------ */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
}

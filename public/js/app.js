import {
  DAY_NAMES,
  isOpen,
  formatMinutes,
  buildWaLink,
  mapsRouteUrl,
} from "./status.js";

// ============================================================
// DATA — ganti bagian ini dengan data asli sebelum deploy.
// ============================================================
const CONFIG = {
  // TODO: ganti dengan nomor WhatsApp asli (format 62…, tanpa + atau spasi)
  waNumber: "6281234567890",
  // TODO: ganti dengan nomor telepon asli
  phone: "+6281234567890",
  destination:
    "Mie Ayam Solo Wonogiri Mas Bejo, Jl. Pabean No. 120, Bintaro, Ampenan, Mataram",
  // TODO: kosongkan array ini jika belum ada ulasan asli yang mau ditampilkan
  reviews: [],
};

// TODO: konfirmasi jam buka asli. Menit dari 00.00; 1440 = tutup pukul 00.00.
// `null` = tutup sepanjang hari. close <= open berarti lewat tengah malam.
const SCHEDULE = {
  0: { open: 10 * 60, close: 24 * 60 },
  1: { open: 10 * 60, close: 24 * 60 },
  2: { open: 10 * 60, close: 24 * 60 },
  3: { open: 10 * 60, close: 24 * 60 },
  4: { open: 10 * 60, close: 24 * 60 },
  5: { open: 10 * 60, close: 24 * 60 },
  6: { open: 10 * 60, close: 24 * 60 },
};

const PLACEHOLDER_WA = "6281234567890";

// ============================================================
// Logika halaman
// ============================================================
function renderStatus() {
  const badge = document.getElementById("status-badge");
  const text = document.getElementById("status-text");
  if (!badge || !text) return;

  const status = isOpen(new Date(), SCHEDULE);
  badge.dataset.state = status.open ? "open" : "closed";

  if (status.at == null) {
    text.textContent = "Jam buka belum tersedia";
    badge.dataset.state = "closed";
    return;
  }

  text.textContent = status.open
    ? `Buka · Tutup pukul ${formatMinutes(status.at)}`
    : `Tutup · Buka pukul ${formatMinutes(status.at)}`;
}

function renderHours() {
  const list = document.getElementById("hours-list");
  if (!list) return;

  const today = new Date().getDay();
  list.innerHTML = "";

  // Urut Senin -> Minggu
  [1, 2, 3, 4, 5, 6, 0].forEach((dayIndex) => {
    const shift = SCHEDULE[dayIndex];
    const row = document.createElement("li");
    row.className = "hours-row" + (dayIndex === today ? " is-today" : "");

    const name = document.createElement("span");
    name.textContent = DAY_NAMES[dayIndex] + (dayIndex === today ? " · hari ini" : "");

    const time = document.createElement("span");
    time.textContent = shift
      ? `${formatMinutes(shift.open)} – ${formatMinutes(shift.close)}`
      : "Tutup";

    row.append(name, time);
    list.append(row);
  });
}

function renderReviews() {
  const section = document.getElementById("ulasan");
  const list = document.getElementById("reviews-list");
  if (!section || !list || CONFIG.reviews.length === 0) return;

  list.innerHTML = "";
  CONFIG.reviews.forEach((review) => {
    const card = document.createElement("article");
    card.className = "card-lift rounded-2xl p-6";

    const stars = document.createElement("p");
    stars.className = "text-marigold";
    stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    stars.setAttribute("aria-label", `${review.rating} dari 5 bintang`);

    const quote = document.createElement("p");
    quote.className = "mt-3 text-ink";
    quote.textContent = `"${review.text}"`;

    const author = document.createElement("p");
    author.className = "mt-4 text-sm font-bold text-forest";
    author.textContent = review.author;

    card.append(stars, quote, author);
    list.append(card);
  });

  section.hidden = false;
}

function wireLinks() {
  const waPlaceholder = CONFIG.waNumber === PLACEHOLDER_WA;

  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", buildWaLink(CONFIG.waNumber, el.dataset.wa));
    if (waPlaceholder) {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        window.alert(
          "Nomor WhatsApp belum diatur. Isi CONFIG.waNumber di public/js/app.js terlebih dahulu.",
        );
      });
    }
  });

  document.querySelectorAll("[data-rute]").forEach((el) => {
    el.setAttribute("href", mapsRouteUrl(CONFIG.destination));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.querySelectorAll("[data-telp]").forEach((el) => {
    el.setAttribute("href", `tel:${CONFIG.phone.replace(/[^\d+]/g, "")}`);
    el.querySelectorAll("[data-telp-text]").forEach((span) => {
      span.textContent = CONFIG.phone;
    });
  });
}

function renderYear() {
  const el = document.getElementById("tahun");
  if (el) el.textContent = String(new Date().getFullYear());
}

// Reveal saat scroll — elemen tetap terlihat jika JS mati atau pengguna memilih reduced motion.
function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("js-reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
}

renderStatus();
renderHours();
renderReviews();
wireLinks();
renderYear();
initReveal();
setInterval(renderStatus, 60_000);

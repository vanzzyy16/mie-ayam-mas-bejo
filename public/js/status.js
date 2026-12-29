// Logika murni (tanpa DOM) — dipakai public/js/app.js dan diuji di tests/status.test.mjs.

export const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export function minutesOfDay(date) {
  return date.getHours() * 60 + date.getMinutes();
}

/** 1440 -> "00.00", 600 -> "10.00" */
export function formatMinutes(minutes) {
  const m = ((minutes % 1440) + 1440) % 1440;
  const hh = String(Math.floor(m / 60)).padStart(2, "0");
  const mm = String(m % 60).padStart(2, "0");
  return `${hh}.${mm}`;
}

/** Waktu buka berikutnya (menit dari 00.00), atau null jika tidak ada jadwal. */
export function nextOpen(date, schedule) {
  const now = minutesOfDay(date);
  const today = date.getDay();
  for (let offset = 0; offset <= 7; offset++) {
    const day = schedule[(today + offset) % 7];
    if (!day) continue;
    if (offset === 0 && now >= day.open) continue;
    return day.open;
  }
  return null;
}

/**
 * Cek status buka pada `date` berdasarkan `schedule` ({ [0..6]: { open, close } | null }).
 * `close <= open` berarti tutup lewat tengah malam (mis. 18.00 -> 02.00).
 * Hasil: { open, at } — `at` = jam tutup (jika buka) atau jam buka berikutnya (jika tutup).
 */
export function isOpen(date, schedule) {
  const now = minutesOfDay(date);
  const today = date.getDay();
  const shift = schedule[today];
  const yesterday = schedule[(today + 6) % 7];

  // sisa shift malam kemarin (tutup lewat tengah malam)
  if (yesterday && yesterday.close <= yesterday.open && now < yesterday.close) {
    return { open: true, at: yesterday.close };
  }

  if (shift && shift.close > shift.open) {
    if (now >= shift.open && now < shift.close) {
      return { open: true, at: shift.close };
    }
  } else if (shift) {
    // shift malam: buka hari ini, tutup lewat tengah malam
    if (now >= shift.open) return { open: true, at: shift.close };
  }

  return { open: false, at: nextOpen(date, schedule) };
}

export function buildWaLink(number, message) {
  const digits = String(number).replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function mapsRouteUrl(destination) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

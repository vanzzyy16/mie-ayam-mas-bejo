import test from "node:test";
import assert from "node:assert/strict";
import {
  isOpen,
  formatMinutes,
  nextOpen,
  buildWaLink,
  mapsRouteUrl,
} from "../public/js/status.js";

// Senin 30 Des 2026, jam 12.00
const at = (day, hour, minute = 0) => new Date(2026, 11, 27 + day, hour, minute);

const normal = Object.fromEntries(
  [0, 1, 2, 3, 4, 5, 6].map((d) => [d, { open: 600, close: 1440 }]),
);

test("formatMinutes memutar 1440 ke 00.00", () => {
  assert.equal(formatMinutes(1440), "00.00");
  assert.equal(formatMinutes(600), "10.00");
  assert.equal(formatMinutes(90), "01.30");
});

test("buka di tengah jam operasional", () => {
  assert.deepEqual(isOpen(at(1, 12), normal), { open: true, at: 1440 });
});

test("tutup sebelum jam buka", () => {
  assert.deepEqual(isOpen(at(1, 9, 59), normal), { open: false, at: 600 });
});

test("tepat pukul 00.00 sudah tutup", () => {
  assert.deepEqual(isOpen(at(2, 0), normal), { open: false, at: 600 });
});

test("tepat pukul 10.00 sudah buka", () => {
  assert.deepEqual(isOpen(at(1, 10), normal), { open: true, at: 1440 });
});

test("shift lewat tengah malam: Jumat 18.00 - Sabtu 02.00", () => {
  const overnight = { ...normal, 5: { open: 1080, close: 120 } };
  assert.deepEqual(isOpen(at(5, 23), overnight), { open: true, at: 120 });
  assert.deepEqual(isOpen(at(6, 1), overnight), { open: true, at: 120 });
  assert.deepEqual(isOpen(at(6, 2), overnight), { open: false, at: 600 });
});

test("hari tutup -> buka berikutnya", () => {
  const withClosedDay = { ...normal, 2: null };
  assert.deepEqual(isOpen(at(2, 12), withClosedDay), { open: false, at: 600 });
});

test("nextOpen melewati hari tutup", () => {
  const withClosedDay = { ...normal, 2: null };
  // Selasa 12.00 -> Rabu 10.00
  assert.equal(nextOpen(at(2, 12), withClosedDay), 600);
});

test("buildWaLink meng-encode pesan dan membersihkan nomor", () => {
  assert.equal(
    buildWaLink("+62 812-3456-7890", "Halo Mas Bejo, mau pesan!"),
    "https://wa.me/6281234567890?text=Halo%20Mas%20Bejo%2C%20mau%20pesan!",
  );
});

test("mapsRouteUrl meng-encode tujuan", () => {
  assert.equal(
    mapsRouteUrl("Jl. Pabean No. 120"),
    "https://www.google.com/maps/dir/?api=1&destination=Jl.%20Pabean%20No.%20120",
  );
});

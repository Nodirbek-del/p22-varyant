import assert from "node:assert/strict";
import { createBooking } from "../src/booking.mjs";

const orders = [];

// T01 — Qabul holati (AC01): Bo'sh slotga yangi buyurtma
const res1 = createBooking(orders, {
  specialistId: "sp-1",
  date: "2026-12-10",
  slot: "09:00-11:00",
  clientName: "Alisher Karimov",
  phone: "+998901234567",
  service: "Santexnika ta'mirlash",
});

assert.equal(res1.ok, true);
assert.equal(res1.status, 201);
assert.equal(res1.code, "BOOKING_CREATED");
assert.equal(orders.length, 1);
console.log(
  `T01 PASS | Qabul (Bo'sh slot) -> ${res1.status} ${res1.code} (${res1.order.id}) | Yozuvlar: ${orders.length}`
);

// T02 — Rad etish holati (AC02 / B01): Band slotga takroriy buyurtma
const res2 = createBooking(orders, {
  specialistId: "sp-1",
  date: "2026-12-10",
  slot: "09:00-11:00",
  clientName: "Dilshod Tursunov",
  phone: "+998937654321",
  service: "Santexnika ta'mirlash",
});

assert.equal(res2.ok, false);
assert.equal(res2.status, 409);
assert.equal(res2.code, "SLOT_TAKEN");
assert.equal(orders.length, 1);
assert.ok(res2.alternatives.includes("11:00-13:00"));
console.log(
  `T02 PASS | Rad (Band slot)    -> ${res2.status} ${res2.code} | Yozuvlar o'zgarmadi: ${orders.length} | Muqobil: ${res2.alternatives.join(", ")}`
);

console.log("\nALL TESTS PASSED (2/2)");

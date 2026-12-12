export const SLOTS = ["09:00-11:00", "11:00-13:00", "14:00-16:00", "16:00-18:00"];
export const ACTIVE_STATUSES = new Set([
  "Tasdiqlandi",
  "Jarayonda",
  "Tasdiqlash kutilmoqda",
]);

/**
 * P22 (UstaTop) — B01 biznes qoidasi:
 * Bir mutaxassisning bitta sana va vaqt sloti faqat 1 ta faol buyurtmaga ajratiladi.
 */
export function createBooking(orders, request) {
  const { specialistId, date, slot, clientName, phone, service } = request;

  if (!specialistId || !date || !SLOTS.includes(slot) || !clientName || !phone) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_INPUT",
      error: "Majburiy maydonlar to'liq yoki to'g'ri kiritilmagan.",
    };
  }

  const conflict = orders.find(
    (o) =>
      o.specialistId === specialistId &&
      o.date === date &&
      o.slot === slot &&
      ACTIVE_STATUSES.has(o.status)
  );

  if (conflict) {
    const busySlots = new Set(
      orders
        .filter(
          (o) =>
            o.specialistId === specialistId &&
            o.date === date &&
            ACTIVE_STATUSES.has(o.status)
        )
        .map((o) => o.slot)
    );
    const alternatives = SLOTS.filter((s) => !busySlots.has(s));

    return {
      ok: false,
      status: 409,
      code: "SLOT_TAKEN",
      error: "Tanlangan vaqt sloti allaqachon band qilingan.",
      alternatives,
    };
  }

  const order = {
    id: `ORD-${String(orders.length + 1001)}`,
    specialistId,
    date,
    slot,
    clientName,
    phone,
    service: service || "Umumiy xizmat",
    status: "Tasdiqlandi",
  };

  orders.push(order);

  return {
    ok: true,
    status: 201,
    code: "BOOKING_CREATED",
    order,
  };
}

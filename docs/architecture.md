# P22 — UstaTop: Arxitektura va ekranlar xaritasi

## 1. Tanlangan arxitektura — Modulli monolit
- **Client UI (`index.html`):** Buyurtmachi, Mutaxassis (PIN) va Admin (PIN) interfeyslari.
- **Biznes mantiq (`src/booking.mjs`):** `B01` slot bandligi tekshiruvi, validatsiya va muqobil bo‘sh vaqtlar taklifi.
- **Ma’lumot manbai:** Prototipda `localStorage` (`p22db_v3`); keyingi relizda SQLite/PostgreSQL (`UNIQUE(specialist_id, date, slot)`).

## 2. Bitta buyurtma so‘rovi oqimi (B01)
1. Buyurtmachi mutaxassis profilida bo‘sh slotni tanlaydi (`W02 → W03`).
2. `createBooking(orders, request)` funksiyasi shu `specialistId + date + slot` bo‘yicha faol buyurtma bor-yo‘qligini tekshiradi.
3. **Bo‘sh bo‘lsa (`201 BOOKING_CREATED`):** buyurtma saqlanadi, `ORD-XXXX` kodi beriladi va slot `Band` bo‘ladi.
4. **Band bo‘lsa (`409 SLOT_TAKEN`):** yozuv saqlanmaydi, aniq sabab va qolgan bo‘sh slotlar qaytariladi.

## 3. Interfeys sxemalari (W01–W06)
- **W01:** Mutaxassislar katalogi va ko‘p mezonli filtrlar (`F01`)
- **W02:** Mutaxassis profili, narxnoma, portfolio va 7 kunlik slot jadvali (`F02`)
- **W03:** Buyurtma arizasi shakli va foto yuklash (`F03`)
- **W04:** Natija ekrani — Qabul (`AC01`) va Rad etish (`AC02`)
- **W05:** «Usta bo‘lish» arizasi va PIN-himoyalangan Mutaxassis paneli (`F07–F08`)
- **W06:** PIN-himoyalangan Admin paneli va audit jurnali (`F09`)

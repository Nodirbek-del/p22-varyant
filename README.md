# P22 — UstaTop

**Talaba:** Normo‘minov Nodirbek  
**Guruh:** SWE25_101B  
**Fan:** DIK1305 — Dasturiy injiniringga kirish  
**Jonli prototip:** https://nodirbek-del.github.io/p22-varyant/

## Muammo va vazifa
Mahalliy maishiy xizmatlar bozorida buyurtmachilar va mutaxassislar o‘rtasidagi kelishuvlar ko‘pincha og‘zaki kechadi, bu esa bir vaqt slotiga ikki buyurtma tushib qolishiga olib keladi. **UstaTop (P22)** katalogni filtrlash, 7 kunlik slot jadvali va qat’iy bandlov nazorati orqali ushbu muammoni hal qiladi.

## Asosiy biznes qoidasi (B01)
> **B01 — Slot bandligi:** Bir mutaxassisning bitta sana va vaqt sloti faqat **1 ta faol buyurtmaga** (`Tasdiqlandi`, `Jarayonda`, `Tasdiqlash kutilmoqda`) ajratiladi. Band slotga kelgan takroriy so‘rov **`409 SLOT_TAKEN`** xatosi bilan rad etiladi va yozuv saqlanmaydi.

## Loyiha tuzilmasi
- `index.html` — interaktiv HTML/CSS/JS prototip (GitHub Pages)
- `docs/architecture.md` — 01-topshiriq arxitekturasi va ekranlar xaritasi (`W01–W06`)
- `src/booking.mjs` — `B01` biznes qoidasi moduli
- `tests/booking.test.mjs` — `T01` (qabul) va `T02` (rad etish) avtomatik sinovlari

## Ishga tushirish va sinov
1. **Interaktiv prototip:** `index.html` faylini brauzerda oching yoki [jonli sahifaga](https://nodirbek-del.github.io/p22-varyant/) kiring.
2. **Avtomatik testlarni ishga tushirish (Node.js 18+):**
```bash
node tests/booking.test.mjs
```

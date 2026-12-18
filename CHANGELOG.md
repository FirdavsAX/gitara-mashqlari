# CHANGELOG

Format: [Keep a Changelog](https://keepachangelog.com/), versiyalar: [SemVer](https://semver.org/).
Ma'lumot sxemasi (`schema`) alohida raqamlanadi va faqat saqlanadigan ma'lumot shakli o'zgarganda oshadi.

## [1.9.0] - 2026-12-18
### Qo'shildi
- `routines.json`: o'rnatilgan mashqlar (Practise 3-5) ro'yxati repo'da. Mashqning `version` raqami oshirilsa, ilova "Mashqlar yangilandi" bannerini ko'rsatadi va import farqlari oynasida nima o'zgarishini ko'rsatadi.
- Yangi mashq `routines.json` ga qo'shilsa, u ham taklif qilinadi. O'chirilgan mashqlar qayta taklif qilinmaydi.
- Fayllar → Ilova: "Mashqlar yangilanishini tekshirish" tugmasi.
- Service worker `routines.json` ni avval tarmoqdan oladi (ilovani yangilamasdan mashqlar yangilanadi), oflayn bo'lsa keshdan.
- CI `routines.json` ni tekshiradi: format, takrorlanmagan id, version, vazifa maydonlari.

### O'zgarmadi
- Ma'lumot sxemasi v2. `cfg` ga `rjBase` (har mashqning oxirgi ko'rilgan versiyasi) qo'shildi.

## [1.8.0] - 2026-12-17
### Qo'shildi
- PWA: `manifest.webmanifest`, ikonkalar, `sw.js` service worker. Ilova telefonga o'rnatiladi va internetsiz ochiladi.
- "Yangi versiya tayyor" xabari: yangilanish faqat "Yangilash" bosilganda qo'llanadi, ochiq sessiya paytida chiqmaydi.
- Fayllar bo'limida "Ilova" kartasi: versiya, o'rnatish tugmasi (iPhone uchun yo'riqnoma), yangilanishni tekshirish.
- `schema: 2` va `migrate()`. Migratsiyadan oldin eski ma'lumot `gitara.v1.bak` kalitiga zaxiralanadi.
- Noma'lum maydonlar saqlanib qoladi (yangi versiya yozgan ma'lumotni eski versiya o'chirib yubormaydi).
- GitHub Pages deploy workflow, versiyalar mosligini tekshirish.

### O'zgarmadi
- `localStorage` kaliti `gitara.v1`, bulut hujjatlari (`cfg`, `r_<id>`, `c_<sana>`, `lists/logs/<id>`), seed id'lar.

## [1.7.0] - 2026-12-17
### Qo'shildi
- Ovoz va tebranish: 4 xil signal, signal va metronom balandligi, 1/3/5 marta yoki "Takror", 10 soniya ogohlantirish, ekran miltillashi, tebranish kuchi.
- Ekran yoniq turishi: taymer ketganda / sessiyada / sessiya + 5 daqiqa.

## [1.6.0] - 2026-12-17
### Qo'shildi
- Haftalik reja (kun bo'yicha mashq yoki dam olish), bugungi mashqni avtomatik tanlash.
- Ilova ichidagi eslatma (banner, signal, 30 daqiqaga kechiktirish) va `.ics` kalendar fayli.

## [1.5.0] - 2026-12-17
### Qo'shildi
- Statistika: haftalik maqsad, eng yaxshi kun, 14 kunlik grafik maqsad chizig'i bilan, vazifalar trendi, OMC grafigi, motivatsion xabarlar.

## [1.4.0] - 2026-12-17
### Qo'shildi
- Mavzu (avto/yorug'/qorong'i), shrift o'lchami, yuqori kontrast, kamroq animatsiya, a11y yaxshilanishlari, sessiyada sozlash tonlari.

## [1.3.0] - 2026-12-17
### Qo'shildi
- Muharrirda drag bilan tartiblash, vazifa va mashq nusxasi, import oldidan farqlar ko'rinishi.

## [1.2.0] - 2026-12-17
### Qo'shildi
- Mashq tanlash ro'yxati, tanishuv (onboarding), bo'sh holatlar, swipe bilan belgilash va bekor qilish, sheet'ni pastga tortib yopish.

## [1.1.0] - 2026-12-17
### Qo'shildi
- Yangi sessiya ekrani (katta taymer, fret progress, pastki boshqaruv) va "Bugun" ekrani (keyingi vazifa, bajarilganlar).

## [1.0.0] - 2026-12-17
- Birinchi versiya.

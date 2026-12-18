# Gitara mashqlari

Boshlovchi gitarachilar uchun kunlik mashq yordamchisi: vazifama-vazifa taymer, belgilar, haftalik reja, eslatma va statistika.
Bitta `index.html`, tashqi kutubxonalarsiz (faqat Google Fonts). PWA sifatida telefonga o'rnatiladi va internetsiz ishlaydi.

Kurs materiallaridan faqat dars sarlavhalari va havolalar ishlatiladi, matn, tab yoki to'liq darslar ko'chirilmaydi.

## Tuzilma

```
index.html             ilova (HTML + CSS + JS)
sw.js                  service worker: oflayn kesh, yangilanish
manifest.webmanifest   PWA manifest
icons/                 ikonkalar (192, 512, maskable, apple-touch, svg)
CHANGELOG.md           versiyalar tarixi
.github/workflows/     GitHub Pages deploy
```

## Lokal ishga tushirish

Service worker faqat `https` yoki `localhost` da ishlaydi, shuning uchun faylni to'g'ridan-to'g'ri ochmang:

```
python -m http.server 8080
```

Keyin brauzerda `http://localhost:8080` ni oching.

## Deploy (GitHub Pages)

1. Repo'ni GitHub'ga push qiling.
2. Settings → Pages → Source: **GitHub Actions**.
3. `main` ga har push'da `.github/workflows/pages.yml` saytni yangilaydi.

Manzil: `https://<user>.github.io/<repo>/`. Barcha yo'llar nisbiy, shuning uchun istalgan papka nomida ishlaydi.

## Yangi versiya chiqarish

1. `index.html` dagi `APP_VERSION` va `sw.js` dagi `VERSION` ni bir xil qilib oshiring (CI tekshiradi).
2. `CHANGELOG.md` ga yozing.
3. Saqlanadigan ma'lumot shakli o'zgargan bo'lsa: `SCHEMA` ni oshiring va `migrate()` ga yangi qadam qo'shing.
4. Commit, tag (`git tag v1.8.0`), push.

Foydalanuvchilarda "Yangi versiya tayyor" xabari chiqadi. Yangilanish ular "Yangilash" ni bosganda qo'llanadi.

## Ma'lumotlar

- `localStorage` kaliti: `gitara.v1` (o'zgarmaydi). Ichida `schema` raqami bor.
- Migratsiyadan oldin eski nusxa `gitara.v1.bak` ga saqlanadi.
- Claude artifact ichida ma'lumot bulutda ham saqlanadi. PWA versiyasida faqat qurilmada. Ko'chirish: Fayllar → Eksport, keyin boshqa joyda Import.

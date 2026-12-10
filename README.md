# Okul Dergileri

Okul seçilen, sayı sayı hazırlanan dijital ve basılı dergi.
Adres: https://karadenizmehmet-debug.github.io/okul-dergisi/

- `veri/liste.json`: okullar ve yayındaki sayılar
- `veri/<okul>-<no>.json`: bir sayının yazıları ve görsel listesi
- `js/sayfalar.js`: 24 basılı sayfa (A4 + 3 mm taşma), `js/oku.js`: telefon görünümü
- `js/depo.js`: cihazdaki taslaklar, yedek ve yayınlama, `js/panel.js`: düzenleme pencereleri
- Sürüm artırırken `js/app.js` içindeki `APP_VERSION`, `sw.js` içindeki `CACHE` ve `index.html` içindeki `?v=` birlikte değişir.

Yazı tipleri: Libre Franklin, Source Serif 4, Barlow Condensed (SIL Open Font License 1.1).

© Mehmet Karadeniz, 2026-2027

# Okul Dergileri

Okul seçilen, sayı sayı hazırlanan dijital ve basılı dergi.
Adres: https://karadenizmehmet-debug.github.io/okul-dergisi/

- `veri/liste.json`: okullar ve yayındaki sayılar
- `veri/<okul>-<no>.json`: bir sayının yazıları ve görsel listesi
- `js/sayfalar.js`: 24 basılı sayfa (A4 + 3 mm taşma), `js/oku.js`: telefon görünümü
- `js/tasarim.js`: on tasarım; her birinin kapağı, sayfa düzenleri, yazı tipi ve rengi
- `js/depo.js`: cihazdaki taslaklar, yedek ve yayınlama, `js/panel.js`: düzenleme pencereleri
- Sürüm artırırken `js/app.js` içindeki `APP_VERSION`, `sw.js` içindeki `CACHE` ve `index.html` içindeki `?v=` birlikte değişir.

Yazı tipleri: Libre Franklin, Source Serif 4, Barlow Condensed, Inter Tight, Playfair Display, Cormorant Garamond, Unbounded, Marcellus, Patrick Hand ve Caprasimo'dan Türkçe harfler eklenerek türetilen Maya Baslik (hepsi SIL Open Font License 1.1).

© Mehmet Karadeniz, 2026-2027

## Sohbetten içerik ekleme

Panel ile repo aynı anda değişebilir; panel iki tarafı alan alan birleştirir, aynı alanda çakışma olursa paneldeki kalır. Repodan elle değişiklik yaparken:

1. Önce `git pull`.
2. Yazılar `veri/<okul>-<no>.json` içinde. Okula ait bilgiler (künye, müdür, editör, 6-7. sayfalar) `veri/liste.json` içindeki okulda.
3. Görseller en çok 2600 piksel JPG olarak `veri/<okul>-<no>/` altına, yolu `g.<çerçeve>.src` alanına. Dosya adı küçük harf, rakam, `-`.
4. Sayının `zaman` alanını hem kendi dosyasında hem `veri/liste.json` satırında aynı yeni UTC zamanına getir (okul değiştiyse okulun `zaman` alanını da). Bu yapılmazsa cihazlar yeniliği görmez.
5. `veri/ilk/` klasörüne dokunma: v0.3.0 taslaklarını birleştirmek için gerekli.

Sayfa ve alan adlarının karşılığı `js/sayfalar.js` içinde (`T('alan')`, `M('alan')`, `R(..., 'çerçeve')`).

## Canva'dan gelen sayı

`sck-1` sayısı `canva` tasarımını kullanır: sayfalar `js/canva.js` içindedir ve Canva'daki tasarımdan üretilir, elle değiştirilmez. Değişiklik önce Canva'da yapılır, sonra dosya `arac/canva-uret.py` ile yeniden üretilir: `python3 arac/canva-uret.py canva.json` (`canva.json`: Canva bağlayıcısının `read-design` çıktısı). Yeni görsel eklenirse betikteki görsel eşlemesine ve `gorsel/yanki/` klasörüne eklenir. Ardından sürüm ve `zaman` alanları artırılır.

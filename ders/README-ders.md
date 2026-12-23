# Yeni dersler (dört beceri)
- `seviyeler.js`: seviyeler, konu sırası, deneme sayısı ve zorluk ayarları.
- `<dil>-<seviye>/<konu>.js`: `K({...})` kısa biçimi. Satırlar `|`, şıklar ve kabul edilen cevaplar `;` ile ayrılır.
  w kelime grupları (boş satırla ayrılır, ilk satır `başlık|sahne`), g gramer, c cümle, r okuma (soru|doğru|yanlışlar|metindeki kanıt), l dinleme (`Ad f: cümle|Türkçesi`, soru|doğru|yanlışlar|satır no), s konuşma, y yazma, t konu testi.
- `denemeN.js`: `E({...})` seviye sonu denemesi.
- Denemek için bütün kilitleri açan adres: `/prova/?acik=1#k-en-a1` (dersler Akademi'nin içinde, app.js `renderYeni`)
- İlerleme `prova.ders` anahtarında durur; app.js `syncDers` ile hesaba gider (account.js `mergeDers`).
- Yeni konu ya da seviye ekleyince `seviyeler.js`'e yaz, `node araclar/ders-dizin.js` çalıştır (soldaki ders listesi `dizin.js`'ten gelir) ve sw.js `CACHE` sayısını artır.

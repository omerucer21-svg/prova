# Yeni dersler (dört beceri)
- `seviyeler.js`: seviyeler, konu sırası, deneme sayısı ve zorluk ayarları.
- `<dil>-<seviye>/<konu>.js`: `K({...})` kısa biçimi. Satırlar `|`, şıklar ve kabul edilen cevaplar `;` ile ayrılır.
  w kelime grupları (boş satırla ayrılır, ilk satır `başlık|sahne`), g gramer, c cümle, r okuma (soru|doğru|yanlışlar|metindeki kanıt), l dinleme (`Ad f: cümle|Türkçesi`, soru|doğru|yanlışlar|satır no), s konuşma, y yazma, t konu testi.
- `denemeN.js`: `E({...})` seviye sonu denemesi.
- Denemek için bütün kilitleri açan adres: `ders/?acik=1#en-a1`
- İlerleme `prova.ders` anahtarında durur; app.js `syncDers` ile hesaba gider (account.js `mergeDers`).
- Yeni seviye eklerken app.js içindeki `DERS_LV` listesine de yaz.

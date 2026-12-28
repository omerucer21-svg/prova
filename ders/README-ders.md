# Yeni dersler (dört beceri)
- `seviyeler.js`: seviyeler, konu sırası, deneme sayısı ve zorluk ayarları.
- `<dil>-<seviye>/<konu>.js`: `K({...})` kısa biçimi. Satırlar `|`, şıklar ve kabul edilen cevaplar `;` ile ayrılır.
  w kelime grupları (boş satırla ayrılır, ilk satır `başlık|sahne`), g gramer, c cümle, r okuma (soru|doğru|yanlışlar|metindeki kanıt), l dinleme (`Ad f: cümle|Türkçesi`, soru|doğru|yanlışlar|satır no), s konuşma, y yazma, t konu testi.
- `denemeN.js`: `E({...})` seviye sonu denemesi.
- Denemek için bütün kilitleri açan adres: `/prova/?acik=1#k-en-a1` (dersler Akademi'nin içinde, app.js `renderYeni`)
- İlerleme `prova.ders` anahtarında durur; app.js `syncDers` ile hesaba gider (account.js `mergeDers`).
- Yeni konu ya da seviye ekleyince `seviyeler.js`'e yaz, `node araclar/ders-dizin.js` çalıştır (soldaki ders listesi `dizin.js`'ten gelir) ve sw.js `CACHE` sayısını artır.
- Dile bağlı ayarlar (ses, konuşma tanıma, yazılar, cevap karşılaştırma) `ders.js` içindeki `LX`, `ART`, `KEYS`, `normEn` / `normDe` / `normR` (İtalyanca, İspanyolca, Fransızca). Almancada isimler artikeliyle yazılır (`die Mutter|anne|…`); kelime, `words/de-*.js` destesindeki tek hâliyle aynı olmalı ki eski ilerleme taşınsın.
- İngilizce anlatım: `ders/<seviye>/en.json` (konu → {Türkçe metin: İngilizcesi}). Konuda Türkçe bir metni değiştirirsen en.json'daki karşılığını da değiştir, sonra `node araclar/ders-en.js` ve `node araclar/ders-dizin.js` çalıştır. en.json'u olan seviye İngilizce arayüzde yeni düzende açılır, olmayan eski derslerle kalır.
- Tarayıcı çevirisi: İngilizce anlatımın içinde geçen öğretilen dildeki parçalar `ders/<seviye>/en-isaret.json`'da ⟦…⟧ ile işaretlidir ve çevrilmez. en.json'a içinde Almanca geçen bir açıklama eklersen buraya işaretli hâlini de ekle.
- Arapça anlatım: `ders/<seviye>/ar.json` (en.json ile aynı düzen). Yeni seviyeye `node araclar/ders-cikar.js liste <seviye>` ile başla. Latin harfli parçalar kendiliğinden işaretlenir. Kaynağı değiştirince `node araclar/ders-ar-kontrol.js <seviye>` (HATA 0 olmalı), `node araclar/ders-ar.js`, `node araclar/ders-dizin.js` çalıştır. ar.json'u olmayan seviye Arapça arayüzde eski derslerle açılır.
- Yayından önce `node araclar/ders-kontrol.js <seviye>` çalıştır: eksik kelime, metinde olmayan kanıt, bozuk şık ve satır numaralarını bulur (HATA 0 olmalı).
- Uzun metin `ders.js` içindeki `chop` ile cümlelere bölünerek okunur (Chrome uzun parçayı keser); `say` çağrılarına paragraf olduğu gibi verilebilir.
- Konu testi ve denemedeki konuşma cümlelerinde (`t.s`, deneme `s`) eşanlamlı cevaplar `;` ile yazılır; ilki örnek olarak gösterilir, hangisi söylenirse kabul edilir.

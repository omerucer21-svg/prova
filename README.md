# Prova · Dil sınavı denemesi

Almanca, İtalyanca, Fransızca ve İspanyolca dil sınavları için deneme sitesi.
Önce dil, sonra seviye seçilir; tek modül ya da tam sınav gerçek sürelerle çözülür,
sonunda puan, geçme sınırına uzaklık ve hata analizi verilir. Geçmiş tarayıcıda saklanır.

- Şu an hazır: Almanca, İngilizce, İtalyanca, İspanyolca ve Fransızca Akademi (A1–C1); Goethe A1, A2 ve B1, IELTS General Training, CILS A1 ve A2, DELE A1 ve A2, DELF A1 ve A2 denemeleri
- Telefona ve bilgisayara uygulama olarak kurulabilir (PWA)

Prova bağımsız bir alıştırma sitesidir. Goethe-Institut, France Éducation international,
Instituto Cervantes ya da İtalyan üniversiteleriyle bağlantısı yoktur; sorular resmi sınav materyali değildir.

## Dosyalar

- `index.html` — sayfa ve görünüm
- `app.js` — sınav motoru (formattan bağımsız)
- `dil/ar.js` — Arapça arayüz sözlüğü, `dil/ar-kelime.js` — Arapça kelime anlamları, `dil/ar-kural.js` — Arapça gramer kuralları (yalnızca site Arapçayken yüklenir; denetim: `node araclar/dil-ar.js`)
- `i18n.js` — site dili (Türkçe, İngilizce ve Arapça; cihaz dilinden seçilir). Arayüz metinleri `_("Türkçe metin")` ile yazılır; sözlükte karşılığı yoksa Türkçe görünür. Sınavın kendisi kendi dilinde kalır.
- `plan.js` — ücretsiz / premium ayrımı; anahtarı `config.js` içinde (`acik: true` iken her şey herkese açık), üyelik tablosu `supabase/uyelik.sql`
- `hesap-sil.html` — hesap silme sayfası (Google Play bu adresi ister)
- `platform.js` — cihaz uyumu: uygulama içi tarayıcıda giriş yönlendirmesi, Apple sesleri, dinlerken ekranı açık tutma, kurulum sırası
- Misafir: giriş yapmayan biri her dilin A1 ilk dersini çözebilir (`app.js` `guestOk`, `yGate`); ders bitince hesap istenir, ilerlemesi girişte hesaba eklenir
- `eposta.js` — e-postaya gelen kodla giriş penceresi; `config.js` içindeki `providers` listesinde `"email"` varsa görünür
- `feedback.js` — her ekranda duran geri bildirim balonu; ayarı `config.js` içinde
- `analytics.js` — Google Analytics 4 ziyaret ölçümü; kimliği `config.js` içinde
- `hatirlat.js` — günlük hatırlatma (bildirim); sunucu tarafı `supabase/hatirlatma.sql` ve `supabase/functions/hatirlat`
- `calisma.js` — kişisel çalışma planı ve ana sayfadaki "Bugünün dersleri" kutusu; ders sırası `app.js` `planSteps`
- `foto.js` — telefondan ya da bilgisayardan yüklenen profil fotoğrafı; sunucu tarafı `supabase/foto.sql`
- `arkadas.js` — girişten sonraki kayıt adımları (profil resmi, kullanıcı adı, öğrenilen dil) ve arkadaşlar; sunucu tarafı `supabase/arkadas.sql`
- `bayram.js` — Ramazan ve Kurban Bayramı süsü; bayramdan bir hafta önce açılır, son gün kapanır. Tarih listesi dosyanın başında (2027–2040); yılbaşı ve paskalyayla çakışırsa öncelik bayramda, bu yüzden onlardan önce yüklenir
- `yilbasi.js` — yılbaşı süsü; 15 Aralık – 7 Ocak arası kendiliğinden görünür, ders ve sınav ekranlarında kapalıdır
- `paskalya.js` — paskalya süsü; her yıl paskalyadan iki hafta önce açılır, paskalya pazartesisinden sonra kapanır
- `araclar/sinav-sayfalari.js` — girişsiz sınav sayfalarını (`goethe-a1-deneme/` vb.) ve `sitemap.xml`'i üretir; görünüm `sinav.css`
- `araclar/seo-uygula.js` — Prova Panel'de kaydedilen başlık, açıklama ve ek metni sayfalara işler (`.github/workflows/seo.yml`, 15 dakikada bir); tablolar `supabase/seo.sql`. `sinav-sayfalari.js` ya da `ders-sayfalari.js` çalıştırıldıktan sonra bu da çalıştırılır
- `yukle.js` — deneme ve kelime dosyalarını seçerek yükler: üyeye hepsi, hesapsız ziyaretçiye giriş sayfasında hiçbiri, bir dilin adresinde yalnızca o dil. Yeni dosya `index.html` içindeki `<template id="setler">` listesine ve `sw.js`'e eklenir
- `araclar/dil-sayfalari.js` — İngilizce ve Arapça tanıtım sayfalarını (`en/`, `ar/`) üretir
- `sets/` — deneme setleri; her set kendi sınavının formatını (bölümler, süreler, puanlama) taşır
- `manifest.webmanifest`, `sw.js`, `icons/` — uygulama olarak kurulum ve çevrimdışı çalışma

# Prova · hesap sistemi kurulumu (Supabase)

Proje: `prova` · bölge Frankfurt (eu-central-1) · ücretsiz plan
Adres: https://genxykymagiytlnckppg.supabase.co

## 1. Veritabanı
Supabase › SQL Editor › New query: `schema.sql` dosyasının tamamını yapıştır, **Run**.
Tablolar: `profiles`, `user_state`, `attempts`. Hepsinde Row Level Security açık: her kullanıcı sadece kendi satırlarını görür.

## 2. Giriş dönüş adresleri
Supabase › Authentication › URL Configuration
- Site URL: `https://omerucer21-svg.github.io/prova/`
- Redirect URLs: `https://omerucer21-svg.github.io/prova/**`

## 3. Google ile giriş
1. console.cloud.google.com › yeni proje “Prova”.
2. Google Auth Platform (OAuth consent screen): uygulama adı Prova, destek e-postası, kitle **External**.
3. Clients › Create client › **Web application**
   - Authorized JavaScript origins: `https://omerucer21-svg.github.io`
   - Authorized redirect URIs: `https://genxykymagiytlnckppg.supabase.co/auth/v1/callback`
4. Client ID ve Client Secret'ı Supabase › Authentication › Sign In / Providers › **Google** içine yapıştır, aç, kaydet.
   Client Secret'ı kimseyle paylaşma, sadece Supabase'e gir.
5. `config.js` içinde `providers: ["google"]` yap.

## Neden e-posta ile giriş yok?
Supabase'in hazır e-posta servisi sadece proje ekibine ve saatte birkaç e-posta gönderiyor. Herkese e-posta göndermek için kendi e-posta servisini (SMTP) bağlamak gerekiyor; bunun için de bir alan adı lazım. O zamana kadar sadece Google ile giriş var.

## Ücretsiz planın sınırları
50.000 aylık aktif kullanıcı, 500 MB veritabanı. Bir hafta hiç kullanılmayan proje uykuya alınır; panelden tek tıkla geri açılır. Proje uyurken site çalışmaya devam eder, sadece eşitleme durur.

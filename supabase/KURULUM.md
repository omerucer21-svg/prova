# Prova · hesap sistemi kurulumu (Supabase)

Proje: `prova` · bölge Frankfurt (eu-central-1) · ücretsiz plan
Adres: https://genxykymagiytlnckppg.supabase.co

## 1. Veritabanı
Supabase › SQL Editor › New query: `schema.sql` dosyasının tamamını yapıştır, **Run**.
Tablolar: `profiles`, `user_state`, `attempts`. Hepsinde Row Level Security açık: her kullanıcı sadece kendi satırlarını görür.

## 2. Giriş dönüş adresleri
Supabase › Authentication › URL Configuration
- Site URL: `https://provaday.com/`
- Redirect URLs: `https://provaday.com/**`

## 3. Google ile giriş
1. console.cloud.google.com › yeni proje “Prova”.
2. Google Auth Platform (OAuth consent screen): uygulama adı Prova, destek e-postası, kitle **External**.
3. Clients › Create client › **Web application**
   - Authorized JavaScript origins: `https://provaday.com`
   - Authorized redirect URIs: `https://genxykymagiytlnckppg.supabase.co/auth/v1/callback`
4. Client ID ve Client Secret'ı Supabase › Authentication › Sign In / Providers › **Google** içine yapıştır, aç, kaydet.
   Client Secret'ı kimseyle paylaşma, sadece Supabase'e gir.
5. `config.js` içinde `providers: ["google"]` yap.

## 4. E-posta ile kodlu giriş
Supabase'in hazır e-posta servisi herkese e-posta göndermez, kendi gönderim servisimiz gerekir. Zoho Mail'in ücretsiz planında SMTP yoktur; bu yüzden Resend kullanılır (ücretsiz: günde 100, ayda 3.000 e-posta).
1. resend.com › Domains › `provaday.com` ekle, verdiği DNS kayıtlarını alan adının yönetim paneline gir, doğrulanmasını bekle. Zoho'nun MX kayıtlarına dokunma.
2. Resend › API Keys › sadece gönderme (Sending access) izinli bir anahtar aç. Anahtarı kimseyle paylaşma, siteye yazma.
3. Supabase › Authentication › SMTP: gönderen `info@provaday.com`, ad `Prova`, sunucu `smtp.resend.com`, port `465`, kullanıcı `resend`, şifre = API anahtarı.
4. Supabase › Authentication › Email Templates: hem **Magic link or OTP** hem **Confirm sign up** şablonuna `kod-eposta.html` içeriğini yapıştır; konu: `Prova giriş kodun: {{ .Token }}`. İkisi de gerekir: ilk kez gelen kişiye Confirm sign up gider.
5. Rate Limits bölümünde saatlik e-posta sınırını kontrol et.
6. `config.js` içinde `providers: ["google", "email"]` yap, `sw.js` içindeki önbellek sürümünü artır.

## Ücretsiz planın sınırları
50.000 aylık aktif kullanıcı, 500 MB veritabanı. Bir hafta hiç kullanılmayan proje uykuya alınır; panelden tek tıkla geri açılır. Proje uyurken site çalışmaya devam eder, sadece eşitleme durur.

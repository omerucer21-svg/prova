/* Prova · hesap bağlantısı (Supabase).
   url ve anonKey (Supabase'in "publishable / anon" anahtarı) herkese açık olabilir: veriler veritabanındaki
   Row Level Security kurallarıyla korunur, her kullanıcı sadece kendi satırlarını görür (supabase/schema.sql).
   service_role ya da secret anahtarını ASLA buraya yazma.
   İkisi de boşsa hesap özelliği kapalıdır; site eskisi gibi sadece cihazda çalışır. */
window.PROVA_SUPABASE = window.PROVA_SUPABASE || {
  url: "https://genxykymagiytlnckppg.supabase.co",
  anonKey: "sb_publishable__bwJW-tFT092L9Fa0nqYjg_O4Do31u-",
  providers: ["google"]
};

/* Geri bildirim balonu (feedback.js). key: web3forms.com'dan alınan "Access Key"; sayfada görünmesi normaldir, sadece sana mail attırır.
   mail: gönderim başarısız olursa çıkan "E-posta ile gönder" bağlantısının adresi (herkes görebilir; boşsa bağlantı çıkmaz).
   key boşsa balon görünmez. */
window.PROVA_FEEDBACK = window.PROVA_FEEDBACK || {
  key: "f4bcadc7-fc53-4bb1-9ed2-a8b9b7ace1a6",
  mail: ""
};

/* Google Analytics ölçüm kimliği (analytics.js). Sayfada görünmesi normaldir. Boş bırakılırsa ölçüm kapanır. */
window.PROVA_GA_ID = "G-NFLZPXML4Y";

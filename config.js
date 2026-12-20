/* Prova · hesap bağlantısı (Supabase).
   url ve anonKey (Supabase'in "publishable / anon" anahtarı) herkese açık olabilir: veriler veritabanındaki
   Row Level Security kurallarıyla korunur, her kullanıcı sadece kendi satırlarını görür (supabase/schema.sql).
   service_role ya da secret anahtarını ASLA buraya yazma.
   İkisi de boşsa hesap özelliği kapalıdır; site eskisi gibi sadece cihazda çalışır. */
window.PROVA_SUPABASE = window.PROVA_SUPABASE || {
  url: "https://genxykymagiytlnckppg.supabase.co",
  anonKey: "sb_publishable__bwJW-tFT092L9Fa0nqYjg_O4Do31u-",
  providers: [] /* Google girişi Supabase'te açılınca ["google"] yapılacak */
};

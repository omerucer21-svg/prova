/* Prova · günlük hatırlatma gönderici. Zamanlayıcı (pg_cron) vakti gelen biri olunca çağırır; x-cron-key tutmazsa hiçbir şey yapmaz.
   Bildirim anahtarları ilk çağrıda burada üretilir ve sadece sunucunun okuyabildiği push_config tablosunda durur. */
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const SITE = "https://provaday.com/";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
type Due = { endpoint: string; p256dh: string; auth: string; lang: "tr" | "en"; weak: number; streak: number; sent: number; idle: number; study: string | null };
const DIL: Record<string, [string, string]> = { de: ["Almancan", "German"], en: ["İngilizcen", "English"], it: ["İtalyancan", "Italian"], es: ["İspanyolcan", "Spanish"], fr: ["Fransızcan", "French"] };
/* Siteyi kaç gündür açmadığına göre metin: 1. gün, 2. gün, 3-6. gün, 7. gün ve sonrası */
function away(s: Due): [string, string] {
  const tr = s.lang === "tr", n = s.streak, d = DIL[s.study || ""];
  if (s.idle >= 7) return tr ? ["Seni özledik", "5 dakikalık bir dersle geri dön. Derslerin bıraktığın yerde duruyor."]
    : ["We've missed you", "Come back with a 5-minute lesson. Everything is where you left it."];
  if (s.idle >= 3) return tr ? [`${d ? d[0] : "Dil öğrenimin"} yarıda kaldı`, "Kaldığın yerden devam et, kısa bir ders yeter."]
    : [`Your ${d ? d[1] : "language course"} is only half done`, "Pick up where you left off. One short lesson is enough."];
  if (s.idle === 2) return tr ? ["Derse geç kaldın", "Dün de gelmedin. Bugün kısa bir dersle devam edelim."]
    : ["You're late for class", "You missed yesterday too. Let's carry on with a short lesson today."];
  return tr ? ["Bugün gelmedin, seni bekliyoruz", n > 1 ? `${n} günlük serin bugün bitmesin, kısa bir ders yeter.` : "Bugünkü dersin hazır, birkaç dakika yeter."]
    : ["You haven't come today, we're waiting", n > 1 ? `Don't let your ${n}-day streak end today. One short lesson is enough.` : "Today's lesson is ready. A few minutes is enough."];
}
/* Bugün siteyi açmış ama çalışmamış olana uyan metinlerden biri; her gönderimde sıradaki gelir, aynı cümle üst üste gelmesin */
function text(s: Due) {
  if (s.idle >= 1) { const [title, body] = away(s); return { title, body }; }
  const tr = s.lang === "tr", w = s.weak, n = s.streak, o: [string, string][] = [];
  if (w > 0) o.push(tr ? ["Zayıf kelimelerin bekliyor", `Bugün ${w} zayıf kelimen seni bekliyor. Her doğru cevap 2 kat XP.`]
    : ["Your weak words are waiting", `${w} weak ${w === 1 ? "word is" : "words are"} waiting for you today. Each right answer earns double XP.`]);
  if (n > 1) o.push(tr ? [`${n} günlük serin sürüyor`, "Bugün henüz çalışmadın. Kısa bir ders seriyi korur."]
    : [`You're on a ${n}-day streak`, "You haven't studied yet today. One short lesson keeps it going."]);
  o.push(tr ? ["Bugünkü dersin hazır", "Bugün henüz çalışmadın. Kısa bir ders yeter."]
    : ["Today's lesson is ready", "You haven't studied yet today. One short lesson is enough."]);
  if (o.length < 3) o.push(tr ? ["Birkaç dakikan var mı?", "Kaldığın yerden devam et, birkaç yeni kelime öğren."]
    : ["Got a few minutes?", "Pick up where you left off and learn a few new words."]);
  const [title, body] = o[(s.sent - 1) % o.length];
  return { title, body };
}
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  const { data: c, error } = await db.from("push_config").select("*").single();
  if (error || !c) return json({ error: "config" }, 500);
  if (req.headers.get("x-cron-key") !== c.cron_key) return json({ error: "forbidden" }, 403);

  if (!c.private_key) {
    const k = webpush.generateVAPIDKeys();
    const { error: e } = await db.from("push_config").update({ public_key: k.publicKey, private_key: k.privateKey }).eq("id", true).is("private_key", null);
    if (e) return json({ error: "keys" }, 500);
    return json({ ready: true });
  }

  const { data: due, error: e2 } = await db.rpc("prova_push_due");
  if (e2) return json({ error: "due" }, 500);
  let sent = 0, gone = 0, failed = 0;
  const one = async (s: Due) => {
    try {
      const r = webpush.generateRequestDetails({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify(text(s)),
        { vapidDetails: { subject: SITE, publicKey: c.public_key, privateKey: c.private_key }, TTL: 4 * 3600, contentEncoding: "aes128gcm" });
      const res = await fetch(r.endpoint, { method: "POST", headers: r.headers as Record<string, string>, body: r.body, redirect: "error" });
      await res.body?.cancel();
      if (res.ok) sent++;
      else if (res.status === 404 || res.status === 410) { gone++; await db.from("push_subs").delete().eq("endpoint", s.endpoint); }
      else { failed++; console.error("push", res.status, new URL(s.endpoint).host); }
    } catch (e) { failed++; console.error("push", String(e)); }
  };
  const list = due || [];
  for (let i = 0; i < list.length; i += 20) await Promise.all(list.slice(i, i + 20).map(one));
  return json({ sent, gone, failed });
});

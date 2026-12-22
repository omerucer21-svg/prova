/* Prova · günlük hatırlatma gönderici. Zamanlayıcı (pg_cron) saat başı çağırır; x-cron-key tutmazsa hiçbir şey yapmaz.
   Bildirim anahtarları ilk çağrıda burada üretilir ve sadece sunucunun okuyabildiği push_config tablosunda durur. */
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const SITE = "https://omerucer21-svg.github.io/prova/";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const TEXT = {
  tr: (xp: number) => xp > 0
    ? { title: "Hedefe az kaldı", body: `Bugünkü hedefine ${50 - xp} XP kaldı. Kısa bir ders yeter.` }
    : { title: "Bugünkü dersin hazır", body: "Bugün henüz çalışmadın. Kısa bir dersle serini sürdür." },
  en: (xp: number) => xp > 0
    ? { title: "Almost there", body: `${50 - xp} XP left to today's goal. One short lesson will do it.` }
    : { title: "Today's lesson is ready", body: "You haven't studied yet today. Keep your streak with one short lesson." },
};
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
  const one = async (s: { endpoint: string; p256dh: string; auth: string; lang: "tr" | "en"; xp: number }) => {
    try {
      const r = webpush.generateRequestDetails({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify((TEXT[s.lang] || TEXT.en)(s.xp)),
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

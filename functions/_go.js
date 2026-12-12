// קישורים קצרים בדומיין שלנו (sapirfamily.co.il/<שם>) שמפנים לאתר חיצוני ונספרים.
// להוספת קישור: שורה חדשה ב-LINKS וקובץ functions/<שם>.js עם שורה אחת (ראו rishon.js).
export const LINKS = {
  rishon: {
    title: "קסם של פסטיבל, ראשון לציון: כרטיסים",
    url: "https://www.eventim.co.il/artist/%D7%A7%D7%A1%D7%9D%D7%A9%D7%9C%D7%A4%D7%A1%D7%98%D7%99%D7%91%D7%9C/?cityname=%D7%A8%D7%90%D7%A9%D7%95%D7%9F%20%D7%9C%D7%A6%D7%99%D7%95%D7%9F",
  },
  q: {
    title: "מדבקות QR: דף כל הקישורים",
    url: "https://sapirfamily.co.il/links/",
  },
};

const BOT = /bot|crawl|spider|preview|facebookexternalhit|WhatsApp|TelegramBot|Slack|Discord|Twitterbot|LinkedIn|Google-|curl|wget|python|headless/i;

function dayIL() { return new Date(Date.now() + 2 * 3600e3).toISOString().slice(0, 10); }

async function bump(kv, key) {
  if (!kv) return;
  const n = parseInt((await kv.get(key)) || "0", 10) + 1;
  await kv.put(key, String(n));
}

export function go(name) {
  return async ({ request, env, waitUntil }) => {
    const link = LINKS[name];
    if (!link) return new Response("Not found", { status: 404 });
    const url = new URL(request.url);
    // מקור התנועה: ?s=instagram / ?s=story / ?s=youtube ... (ברירת מחדל: direct)
    const src = (url.searchParams.get("s") || "direct").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 24) || "direct";
    const ua = request.headers.get("user-agent") || "";
    if (!BOT.test(ua) && env.PUSH) {
      const kv = env.PUSH, d = dayIL();
      waitUntil(Promise.all([bump(kv, `go:${name}:total`), bump(kv, `go:${name}:d:${d}`), bump(kv, `go:${name}:s:${src}`)]).catch(() => {}));
    }
    const dest = new URL(link.url);
    if (dest.hostname === "sapirfamily.co.il") { dest.searchParams.set("s", name === "q" ? "qr" : src); return new Response(null, { status: 302, headers: { location: dest.toString(), "cache-control": "no-store", "x-robots-tag": "noindex" } }); }
    dest.searchParams.set("utm_source", "sapirfamily");
    dest.searchParams.set("utm_medium", src);
    dest.searchParams.set("utm_campaign", name);
    return new Response(null, { status: 302, headers: { location: dest.toString(), "cache-control": "no-store", "x-robots-tag": "noindex" } });
  };
}

// ספירת לחיצות על הכפתורים בדף /links (בלי עוגיות ובלי מידע אישי). התוצאות ב-/api/links תחת "buttons".
const OK = /^[a-z0-9-]{1,32}$/;
const BOT = /bot|crawl|spider|preview|headless/i;
function dayIL() { return new Date(Date.now() + 2 * 3600e3).toISOString().slice(0, 10); }
export async function onRequestPost({ request, env, waitUntil }) {
  const url = new URL(request.url);
  const k = (url.searchParams.get("k") || "").toLowerCase(), s = (url.searchParams.get("s") || "direct").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 24) || "direct";
  if (!OK.test(k) || BOT.test(request.headers.get("user-agent") || "") || !env.PUSH) return new Response(null, { status: 204 });
  const kv = env.PUSH;
  const bump = async (key) => kv.put(key, String(parseInt((await kv.get(key)) || "0", 10) + 1));
  waitUntil(Promise.all([bump(`hit:${k}:total`), bump(`hit:${k}:d:${dayIL()}`), bump(`hit:${k}:s:${s}`)]).catch(() => {}));
  return new Response(null, { status: 204 });
}

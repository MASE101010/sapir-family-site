// סטטיסטיקה של הקישורים הקצרים: /api/links (סה"כ, לפי יום ולפי מקור)
import { LINKS } from "../_go.js";
export async function onRequest({ env }) {
  const kv = env.PUSH, out = {};
  for (const name of Object.keys(LINKS)) {
    const list = kv ? (await kv.list({ prefix: `go:${name}:` })).keys : [];
    const r = { total: 0, days: {}, sources: {} };
    for (const k of list) {
      const v = parseInt((await kv.get(k.name)) || "0", 10), p = k.name.split(":");
      if (p[2] === "total") r.total = v; else if (p[2] === "d") r.days[p[3]] = v; else if (p[2] === "s") r.sources[p[3]] = v;
    }
    out[name] = { title: LINKS[name].title, link: `https://sapirfamily.co.il/${name}`, ...r };
  }
  // לחיצות על כפתורי /links
  const buttons = {};
  for (const k of kv ? (await kv.list({ prefix: "hit:" })).keys : []) {
    const p = k.name.split(":"), v = parseInt((await kv.get(k.name)) || "0", 10);
    const b = buttons[p[1]] ||= { total: 0, days: {}, sources: {} };
    if (p[2] === "total") b.total = v; else if (p[2] === "d") b.days[p[3]] = v; else if (p[2] === "s") b.sources[p[3]] = v;
  }
  out.buttons = buttons;
  return new Response(JSON.stringify(out, null, 2), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}

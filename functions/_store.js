// קישורי הורדה חכמים: sapirfamily.co.il/<שם> שולח כל מכשיר לחנות שלו.
// אייפון/אייפד → App Store, אנדרואיד → Google Play, מחשב → דף עם שני הכפתורים (או הדף של המשחק אם יש כזה).
// להוספת משחק: שורה חדשה ב-APPS וקובץ functions/<שם>.js עם שורה אחת (ראו tycoon.js).
export const APPS = {
  minifighter: { title: "מיני פייטר", text: "משחק מכות עם יותר מ-20 לוחמים וקרבות אונליין עם חברים. להורדה בחינם.",
    ios: "6832263179", android: "com.sapirproductions.minifighter", image: "/assets/img/games/mini-fighter-banner.jpg", icon: "/assets/img/games/mini-fighter.jpg" },
  tycoon: { title: "טייקון ישראלי", text: "משחק הנדל\"ן של ישראל: קונים, בונים ומנצחים. אונליין, מול המחשב או עם חברים. להורדה בחינם.",
    ios: "6841907170", android: "com.sapirproductions.tycoon", image: "/assets/img/games/tycoon-banner.webp", icon: "/assets/img/games/tycoon-icon.png" },
  virus: { title: "פלישת הוירוסים", text: "מאה שלבים בכל מערכת השמש, בוסים, נשקים מיוחדים וחלליות של כל המשפחה. להורדה בחינם.",
    ios: "6841899481", android: "com.sapirproductions.virusinvasion", image: "/assets/img/games/virus-banner.webp", icon: "/assets/img/games/virus-icon.png" },
  soundboard: { title: "SoundBoard: מנהלי הצגה ומופעים", text: "לוח סאונד למופעים חיים: שירים, קיואים ואפקטים בלחיצה אחת. להורדה בחינם.",
    ios: "6851725534", android: "com.soundboardforartists.app", image: "/assets/img/apps/soundboard-banner.webp", icon: "/assets/img/apps/soundboard-icon.png" },
  tzmarmoret: { title: "צמרמורת", text: "פורמים כדורי צמר, ממיינים לפי צבע ונרגעים. פאזל תלת ממדי עם אתגר חדש בכל יום. להורדה בחינם.",
    ios: "6852046864", android: "com.sapirproductions.tzmarmoret", image: "/assets/img/games/tzmarmoret-banner.webp", icon: "/assets/img/games/tzmarmoret-icon.png" },
  nahesh: { title: "נחש את המילה", text: "חמש אותיות, שישה ניסיונות. כמה מילים ברצף תצליחו לנחש? להורדה בחינם.",
    ios: "6841690573", android: "com.sapirproductions.nahesh", image: "/assets/img/games/nahesh-banner.webp", icon: "/assets/img/games/nahesh-icon.png", page: true },
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function store(name) {
  return async ({ request, env }) => {
    const app = APPS[name];
    if (!app) return new Response("Not found", { status: 404 });
    const ua = request.headers.get("user-agent") || "";
    const url = new URL(request.url);
    const src = (url.searchParams.get("s") || name + "-link").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40) || name + "-link";
    const IOS = `https://apps.apple.com/app/id${app.ios}?ct=${encodeURIComponent(src)}&mt=8`;
    const ANDROID = `https://play.google.com/store/apps/details?id=${app.android}&referrer=${encodeURIComponent("utm_source=" + src)}`;
    const MARKET = `market://details?id=${app.android}&referrer=${encodeURIComponent("utm_source=" + src)}`;
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && /Mobile/i.test(ua));
    const isAndroid = /Android/i.test(ua);
    const inApp = /Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview/i.test(ua);

    if (isIOS && !inApp) return Response.redirect(IOS, 302);
    if (isAndroid && !inApp) return Response.redirect(ANDROID, 302);
    // מחשב: אם למשחק יש דף משלו באתר, מציגים אותו
    if (!isIOS && !isAndroid && app.page && env.ASSETS) return env.ASSETS.fetch(request);

    // מחשב, או דפדפן פנימי של אינסטגרם/טיקטוק (שם הפניה ישירה לחנות לפעמים נחסמת): דף קטן עם כפתורים
    const target = isIOS ? IOS : isAndroid ? ANDROID : "";
    const html = `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(app.title)} | להורדה</title>
<meta name="robots" content="noindex">
<meta property="og:title" content="${esc(app.title)}">
<meta property="og:description" content="${esc(app.text)}">
<meta property="og:image" content="https://sapirfamily.co.il${app.image}">
<link rel="icon" href="${app.icon}">
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 0%,#2a1a6e 0%,#0b0d2e 60%);color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Heebo,Arial,sans-serif;padding:max(24px,env(safe-area-inset-top)) 24px max(24px,env(safe-area-inset-bottom))}
.card{max-width:440px;width:100%;text-align:center}
img.banner{width:100%;height:auto;border-radius:20px;display:block;margin-bottom:16px;box-shadow:0 20px 50px -20px #000}
h1{font-size:28px;margin:8px 0}
p{opacity:.82;line-height:1.6;margin:0 0 22px}
a.btn{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0;padding:16px;border-radius:16px;background:#fff;color:#0b0d2e;font-weight:800;font-size:18px;text-decoration:none}
a.btn.alt{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25)}
small{display:block;margin-top:20px;opacity:.65;line-height:1.5}
</style></head><body><div class="card">
<img class="banner" src="${app.image}" alt="${esc(app.title)}" width="1024" height="500">
<h1>${esc(app.title)}</h1>
<p>${esc(app.text)}</p>
${isAndroid ? "" : `<a class="btn" href="${IOS}">להורדה ב-App Store (אייפון ואייפד)</a>`}
${isIOS ? "" : `<a class="btn" href="${ANDROID}">להורדה ב-Google Play (אנדרואיד)</a>`}
<a class="btn alt" href="/apps">כל המשחקים והאפליקציות שלנו</a>
${inApp ? '<small>אם החנות לא נפתחה, לחצו על שלוש הנקודות למעלה ואז על "פתח בדפדפן"</small>' : ""}
</div>
${target ? `<script>setTimeout(function(){location.href=${JSON.stringify(isAndroid ? MARKET : target)};},150);${isAndroid ? `setTimeout(function(){location.href=${JSON.stringify(ANDROID)};},1500);` : ""}</script>` : ""}
</body></html>`;
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
  };
}

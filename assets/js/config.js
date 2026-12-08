/* =========================================================
   הגדרות האתר - כאן מחליפים את נתוני הדמה בנתונים אמיתיים
   ========================================================= */
window.SAPIR = {
  siteName: "משפחת ספיר",
  domain: "https://www.sapirfamily.co.il",   // דמה - נחליף לדומיין האמיתי
  email: "social@sapirfamily.co.il",
  phone: "053-338-4144",
  contactName: "משפחת ספיר",
  shopUrl: "shop.html",
  shopExternalUrl: "https://www.merchadvice.com/artist/%d7%a1%d7%a4%d7%99%d7%a8/",
  stats: {
    total: "3M+",
    youtube: "1.3M",
    instagram: "1M+",
    tiktok: "700K+"
  },
  social: [
    { id: "youtube",   label: "יוטיוב",   url: "https://www.youtube.com/@SapirFamily" },
    { id: "instagram", label: "אינסטגרם", url: "https://www.instagram.com/michaelsapir/" },
    { id: "tiktok",    label: "טיקטוק",   url: "https://www.tiktok.com/@sapir_family" }
  ],
  /* כל החשבונות ברשתות, לפי בן משפחה (לעמוד "מי אנחנו" ולצור קשר) */
  socialAll: [
    { who: "משפחת ספיר", net: "tiktok", url: "https://www.tiktok.com/@sapir_family" },
    { who: "מיכאל", net: "instagram", url: "https://www.instagram.com/michaelsapir/" },
    { who: "מיכאל", net: "tiktok", url: "https://www.tiktok.com/@michaelsapir" },
    { who: "שירן", net: "instagram", url: "https://www.instagram.com/shiransapir1/" },
    { who: "שירן", net: "tiktok", url: "https://www.tiktok.com/@shiransapir10" },
    { who: "אלין", net: "instagram", url: "https://www.instagram.com/alinsapir1/" },
    { who: "אלרועי", net: "instagram", url: "https://www.instagram.com/elroeysapir/" }
  ],
  /* ערוצי יוטיוב - לכל ערוץ מכניסים playlistId (פלייליסט של היוטיוב).
     כשהשדה ריק האתר מציג כרטיס "בקרוב" במקום הנגן. */
  channels: [
    { id: "family",   name: "משפחת ספיר",     who: "הערוץ הראשי",             color: "#7b5cff", initial: "מ", avatar: "assets/img/ch/family.png",  url: "https://www.youtube.com/@SapirFamily",  subs: "",     playlistId: "UU6BbNPu5iGeIWt13nHucI5Q" },
    { id: "michael",  name: "Michael Sapir",  who: "מיכאל ספיר",              color: "#28d7ff", initial: "M", avatar: "assets/img/ch/michael.png", url: "https://www.youtube.com/@MichaelSapir", subs: "416K", playlistId: "UUcF1neMo_jLGqiCVTx9c1eA" },
    { id: "alin",     name: "Alin Sapir",     who: "אלין ספיר",               color: "#ffb84d", initial: "A", avatar: "assets/img/ch/alin.png",    url: "https://www.youtube.com/@AlinSapir",    subs: "317K", playlistId: "UUHo8nq8KJtHaeyaGvkFRbhA" },
    { id: "shiran",   name: "Shiran Sapir",   who: "שירן ספיר",               color: "#ff4fd1", initial: "S", avatar: "assets/img/ch/shiran.png",  url: "https://www.youtube.com/@ShiranSapir",  subs: "238K", playlistId: "UUjh-baaLTpw3vu3nXlln5ZA" },
    { id: "elroei",   name: "Elroey Sapir",   who: "אלרועי ספיר",             color: "#4df5c3", initial: "E", avatar: "assets/img/ch/elroei.png",  url: "https://www.youtube.com/@ElroeySapir",  subs: "139K", playlistId: "UUSvC41R0WhgYh6bYabdVKOQ" },
    { id: "sapirtv",  name: "Sapir TV",       who: "ספיר שורטס",              color: "#ff2d55", initial: "S", avatar: "assets/img/ch/sapirtv.png", url: "https://www.youtube.com/@SapirShorts",  subs: "164K", playlistId: "UU9XD0cOXc-_yXfYw-xbO6vw" },
    { id: "tuli",     name: "תולי האריה",     who: "Tuli the Lion, לילדים",   color: "#ffd166", initial: "ת", avatar: "assets/img/ch/tuli.png",    url: "https://www.youtube.com/@Tulilion",     subs: "",     playlistId: "UUtwxMzw0JZzwz58shhzYLbQ" }
  ],
  /* פלייליסט ההעלאות של הערוץ הראשי: הסרטון הראשון בו הוא תמיד החדש ביותר */
  featuredPlaylistId: "UU6BbNPu5iGeIWt13nHucI5Q",

  /* הסרטון שמוצג בבית ב"חדש היום" - מזהה סרטון יוטיוב (ריק = כרטיס דמה) */
  featuredVideoId: "",
  /* פלייליסטים ביוטיוב שהופכים לשורות ב-VOD: סדרות (לפי סדר הפרקים) ושירים. התוכן נמשך אוטומטית. */
  playlists: [
    { id: "PLJEL3F91QLY0", key: "family-series", title: "המשפחה שלנו, הסדרה", kind: "series" },
    { id: "PLEaiHPi_qoX0", key: "tuli-series", title: "תולי האריה וחבריו הנהדרים", kind: "series" },
    { id: "PLxwc9VGoFHq13HiTsDK_zbMCD1_BwLByZ", key: "songs", title: "השירים שלנו", kind: "songs" }
  ],
  /* משחקים: באתר רק הורדת האפליקציות (play = Google Play, appStore = App Store), בלי משחק בדפדפן.
     משחק בלי אף חנות מוצג כ"בקרוב באפליקציה". image = תמונה/אייקון של המשחק. */
  games: [
    {
      id: "mini-fighter", name: "מיני פייטר", kind: "משחק לחימה", tile: "tile-fighter", status: "live", icon: "fist", image: "assets/img/games/mini-fighter.jpg", banner: "assets/img/games/mini-fighter-banner.jpg",
      blurb: "משחק לחימה 2.5D עם יותר מעשרים לוחמים, עשר זירות, מצב סיפור, קרבות אחד על אחד ומולטיפלייר אונליין. מיכאל, שירן, הילדים ותולי בתוך המשחק.",
      play: "https://play.google.com/store/apps/details?id=com.sapirproductions.minifighter",
      appStore: "https://apps.apple.com/app/id6832263179", orientation: "landscape"
    },
    {
      id: "race-top", name: "המירוץ לפסגה", kind: "קפיצות עם תולי", tile: "tile-tower", status: "live", icon: "arrow-up", image: "assets/img/games/race-top.jpg",
      blurb: "קופצים כמה שיותר גבוה עם תולי וחבריו. פשוט ללמוד, קשה להפסיק. מי יגיע הכי גבוה במשפחה?",
      play: "https://play.google.com/store/apps/details?id=com.base69af0e012f86163366dab407.app", orientation: "portrait"
    },
    {
      id: "race-kingdom", name: "המירוץ לממלכה", kind: "ריצה עם תולי", tile: "tile-run", status: "live", icon: "run", image: "assets/img/games/race-kingdom.jpg",
      blurb: "תולי בורח מהוירוס דרך הממלכה האבודה. רצים, קופצים, אוספים מטבעות ונזהרים מהמלכודות.",
      play: "", orientation: "portrait"
    },
    {
      id: "nahesh", name: "נחש את המילה", kind: "מילים", tile: "tile-word", status: "live", icon: "abc", image: "assets/img/games/nahesh-icon.png", banner: "assets/img/games/nahesh-banner.webp",
      blurb: "מנחשים מילה בעברית בשש ניסיונות ובונים את הרצף הכי ארוך. משחק לכל המשפחה, לכל גיל.",
      play: "https://play.google.com/store/apps/details?id=com.sapirproductions.nahesh",
      appStore: "https://apps.apple.com/app/id6841690573",
      orientation: "portrait"
    },
    {
      id: "virus", name: "פלישת הוירוסים", kind: "חלליות", tile: "tile-virus", status: "live", icon: "rocket", image: "assets/img/games/virus.jpg", banner: "assets/img/games/virus-banner.webp",
      blurb: "מאה שלבים בכל כוכבי הלכת, בוסים, נשקים מיוחדים, וחלליות של כל בני המשפחה. הוירוס הגדול מחכה בסוף.",
      play: "https://play.google.com/store/apps/details?id=com.sapirproductions.virusinvasion",
      appStore: "https://apps.apple.com/app/id6841899481", orientation: "portrait"
    },
    {
      id: "tycoon", name: "טייקון ישראלי", kind: "משחק לוח", tile: "tile-word", status: "live", icon: "abc", image: "assets/img/games/tycoon-icon.png", banner: "assets/img/games/tycoon-banner.webp",
      blurb: "משחק הנדל\"ן של ישראל: מטילים קוביות, קונים מקומות מהנגב ועד הגליל, בונים בתים ומלונות ומנצחים את החברים. אונליין, מול המחשב או על אותו מכשיר.",
      play: "https://play.google.com/store/apps/details?id=com.sapirproductions.tycoon",
      appStore: "https://apps.apple.com/app/id6841907170", orientation: "portrait"
    }
  ]
};

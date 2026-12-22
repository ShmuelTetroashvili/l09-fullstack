# AI Usage Log — L09 Class Exercise

## סוכן שבו נעשה שימוש
- **סוכן:** Antigravity (מבוסס Gemini)

## חלוקת העבודה לפי שלבים

| שלב | מה הסוכן עשה | מה הסטודנט (שמואל) עשה |
|---|---|---|
| **B0 — הכנה ו-GitHub** | הוריד את `cloudflared.exe` מהמהדורה הרשמית ב-GitHub (`2026.12.2`), אימת SHA-256, בדק את מוכנות הכלים בסביבה (`git`, `py`, `uv`, `node`), יצר את `.gitignore` (כולל החרגת `cloudflared.exe`, `.env`, `*.log`, `.wrangler/`), פתח את המאגר `l09-fullstack` ב-GitHub ודחף את ה-commit הראשוני. | אישר כיוון עבודה, בחר פתיחת המאגר והנחה את שלבי ההתקדמות. |
| **B1 — Frontend (`site/index.html`)** | בנה את דף כרטיס הסוכן בעברית (RTL) מותאם לתחום **תקשורת שיווקית** עם CSS פנימי בלבד, העלה אותו ל-Cloudflare Workers באמצעות `npx.cmd -y wrangler deploy --assets site --name agent-card-shmuel`. | אישר התחברות OAuth ל-Cloudflare בדפדפן, בדק את האתר בטלפון בגלישה סלולרית וצילם את `screens/01-site-mobile.jpg`. |
| **B2 — Backend (`worker/worker.js`)** | כתב את קוד ה-Worker של השף (3 מנות בעברית, תשובות JSON, טיפול בשגיאה וכותרת `Access-Control-Allow-Origin: *`), פרס אותו כ-`chef-kitchen-shmuel` ובדק את כל הנתיבים (`?dish=1..3`, `?dish=99`). | פתח את כתובת ה-Worker בטלפון, וידא את תקינות פלט ה-JSON וצילם את `screens/02-worker-json.jpg`. |
| **B3 — Full-Stack + `diagram.md`** | הוסיף ל-`site/index.html` את התפריט וכפתורי "יש בזה אגוזים?" המחוברים ל-Worker באמצעות `fetch`, יצר את תרשים ה-Mermaid ב-`diagram.md` והעלה מחדש את האתר ל-Cloudflare. | בדק את שלושת הכפתורים באתר הציבורי בטלפון, וידא את התשובות מהשף וצילם את `screens/03-fullstack-working.jpg`. |
| **B4 — Tunnel (`local/hello.html`)** | יצר את `local/hello.html` עם שעון חי ב-JavaScript, הריץ את השרת המקומי (`py -m http.server 8080 --bind 127.0.0.1`) ואת המנהרה (`cloudflared.exe`), איבחן את עיכוב ה-DNS של `trycloudflare.com`, ולאחר קבלת צילום המסך כיבה את המנהרה ואימת `HTTP 530 / Error 1033`. | פתח את כתובת המנהרה בטלפון בגלישה סלולרית, צילם את `screens/04-tunnel-open.jpg`, רענן לאחר הסגירה וצילם את `screens/05-tunnel-closed.jpg`. |
| **B5 — אריזה, בדיקה והגשה** | ארגן את 5 צילומי המסך ב-`screens/`, כתב את `README.md` ו-`ai-usage.md`, ביצע בדיקת אבטחה שאין סודות ושאין `cloudflared.exe` במאגר, ודחף את הגרסה הסופית ל-GitHub. | סקר את התוצרים ומגיש את קישור המאגר במודל. |

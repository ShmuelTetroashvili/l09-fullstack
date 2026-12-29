# AI Usage Log & Prompts — L09 Class Exercise

## סוכן שבו נעשה שימוש
- **סוכן:** Antigravity (מבוסס Gemini)
- **אופן העבודה:** ניהול שלב-אחר-שלב לפי מצגת השיעור (`B0–B5`), כאשר הסוכן כותב ומריץ פקודות בסביבת `Windows PowerShell 7`, והסטודנט מאמת כל תוצר בזמן אמת (דפדפן, טלפון בגלישה סלולרית, בדיקת אבטחה וביקורת איכות).

---

## חלוקת העבודה לפי שלבים

| שלב | מה הסוכן עשה | מה הסטודנט (שמואל) עשה |
|---|---|---|
| **B0 — הכנה ו-GitHub** | הוריד את `cloudflared.exe` (`2026.12.2`) מ-GitHub Releases, אימת SHA-256, הריץ בדיקת מוכנות (`git`, `py`, `uv`, `node`), יצר `.gitignore` (מחריג `cloudflared.exe`, `.env`, `*.log`, `.wrangler/`) ודחף commit התחלתי. | בחר סביבת עבודה, אישר את בדיקת המוכנות ואימות ה-SHA-256, פיקח על הקמת המאגר ועל מניעת הכנסת קבצים בינאריים וסודות ל-Git. |
| **B1 — Frontend (`site/index.html`)** | בנה את דף כרטיס הסוכן בעברית (RTL) מותאם לתחום **תקשורת שיווקית** עם CSS פנימי בלבד, ופרס אותו עם `npx.cmd -y wrangler deploy --assets site --name agent-card-shmuel`. | הגדיר את תחום הלימודים ו-3 הכלים של הסוכן, אישר התחברות OAuth ל-Cloudflare בדפדפן, פתח את האתר בטלפון בגלישה סלולרית (`4G+`) וצילם את `screens/01-site-mobile.jpg`. |
| **B2 — Backend (`worker/worker.js`)** | כתב את קוד ה-Worker של השף (3 מנות בעברית, תשובות JSON, טיפול ב-`OPTIONS` וב-`404`, וכותרת `Access-Control-Allow-Origin: *`) ופרס אותו ל-`chef-kitchen-shmuel.l09.workers.dev`. | בדק את כתובות `?dish=1..3` ו-`?dish=99`, אימת את תקינות פלט ה-JSON וכותרות ה-CORS וצילם את `screens/02-worker-json.png` ו-`screens/02b-worker-json-dish2.png`. |
| **B3 — Full-Stack + `diagram.md`** | הוסיף ל-`site/index.html` תפריט עם כפתורי "יש בזה אגוזים?" הקוראים ל-Worker ב-`fetch`, יצר את תרשים ה-Mermaid ב-`diagram.md`, תיקן בו את תחביר המירכאות ב-`sequenceDiagram`, ופרס מחדש את האתר. | בדק את שלושת הכפתורים באתר הציבורי, אימת שהתשובות חוזרות מהענן ולא מ-`localhost` וצילם את `screens/03-fullstack-working.png`. |
| **B4 — Tunnel (`local/hello.html`)** | יצר את `local/hello.html` עם שעון חי ב-JS, הריץ את `py -m http.server 8080 --bind 127.0.0.1` ואת `cloudflared.exe`, איבחן את עיכוב הפצת ה-DNS, סגר את המנהרה לאימות `Error 1033`, והריץ ניסוי הפעלה מחדש להוכחת קבלת כתובת חדשה. | פתח את כתובת המנהרה בטלפון בגלישה סלולרית (`4G+`), צילם לפני הסגירה (`04-tunnel-open.jpg`), רענן אחרי `Ctrl+C` וצילם `Error 1033` (`05-tunnel-closed.jpg`). |
| **B5 — תיעוד, ביקורת ושיפורים** | ארגן את `screens/`, כתב והרחיב את `README.md` (כולל הוראות הרצה/פריסה וניסוי ההפעלה מחדש) ואת `ai-usage.md`, ואימת ניקיון היסטוריית Git מסודות ומ-`cloudflared.exe`. | יזם ביקורת עצמית קפדנית בסגנון המרצה מול התדריך והמשובים הקודמים (`Ex01–Ex03`), הנחה את התיקונים שלב-אחר-שלב, ובדק כל שינוי לפני הדחיפה. |

---

## רצף הפרומפטים וההכוונה לסוכן

1. **B0 · הורדת `cloudflared` ובדיקת מוכנות:**
   > Download the official Cloudflare tunnel program for Windows (`cloudflared-windows-amd64.exe`), verify SHA-256 against the release page, run `--version`, and run a pre-flight check for `cloudflared`, `git`, `python`/`py`, `uv`, `node`, and the current folder path.
   - *תיקון והכוונה במהלך הריצה:* כש-`python` הפנה ל-Microsoft Store ו-`npx` נחסם ע"י PowerShell Execution Policy, הוחלט לעבור ל-`py` ול-`npx.cmd`.

2. **B0 · אתחול Git ו-`.gitignore`:**
   > Run `git init` (branch `main`), create `.gitignore` excluding `cloudflared.exe`, `.env`, `*.log`, `.wrangler/`, and local slide/demo files. Create initial `README.md`, commit, and push to origin.

3. **B1 · בניית כרטיס הסוכן (`site/index.html`) ופריסה:**
   > Create `site/index.html`: a Hebrew RTL single page titled "הסוכן שלי" for Shmuel studying Marketing Communications (תקשורת שיווקית), describing what the future AI agent will do and 3 tools it needs, with internal CSS only and no external libraries. Deploy to Cloudflare Workers Static Assets as `agent-card-shmuel`.

4. **B2 · בניית השף ב-Worker (`worker/worker.js`) ופריסה:**
   > Create `worker/worker.js` (`export default { fetch }`) for 3 Hebrew dishes with `nuts` true/false and a one-line Hebrew answer for `?dish=1..3`, Hebrew 404 JSON error for unknown dishes, and `Access-Control-Allow-Origin: *`. Deploy as `chef-kitchen-shmuel` and verify live responses.

5. **B3 · חיבור Full-Stack + `diagram.md`:**
   > Add a menu with the same 3 dishes and "יש בזה אגוזים?" buttons in `site/index.html` calling `https://chef-kitchen-shmuel.l09.workers.dev/?dish=N` via `fetch`, re-deploy `site`, and write `diagram.md` with a Mermaid diagram of the round trip phone → Pages → Worker → back.

6. **B4 · דף מקומי ומנהרת Quick Tunnel:**
   > Create `local/hello.html` displaying "You are now inside my laptop" with a live JS clock, serve only `local/` on `127.0.0.1:8080`, open a Cloudflare Quick Tunnel to `http://127.0.0.1:8080`, wait for DNS propagation instead of restarting in a loop, verify `Error 1033` after stopping, and run a restart test to confirm a new random URL is issued.

7. **B5 · ביקורת איכות ותיקונים לפני סגירה:**
   > ערוך ביקורת קפדנית על המאגר מול תדריך L09 ומול המשובים הקודמים (`Ex01–Ex03`), והנחה אותי צעד-אחר-שלב בתיקון הפערים: תיקון תחביר Mermaid ב-`diagram.md`, השלמת ניסוי הפעלה מחדש של המנהרה, הוספת הוראות הרצה ופריסה ל-`README.md`, תיעוד הפרומפטים ב-`ai-usage.md`, שיפור צילומי המסך `B2`/`B3`, וביצוע commits הדרגתיים וברורים.

# L09 — Servers, Tunnels & Full-Stack on Cloudflare

**מגיש:** שמואל טטרואשווילי (`ShmuelTetroashvili`) — תחום לימודים: **תקשורת שיווקית**  
*(המטלה בוצעה ביחידות באישור המרצה).*

---

## כתובות חיות בענן (Cloudflare)

| רכיב | תפקיד | כתובת ציבורית חיה |
|---|---|---|
| **Frontend (Pages / Static Worker)** | כרטיס הסוכן + תפריט המסעדה (`site/index.html`) | https://agent-card-shmuel.l09.workers.dev |
| **Backend (Worker · השף)** | API שמחזיר JSON לשאלת אגוזים (`worker/worker.js`) | https://chef-kitchen-shmuel.l09.workers.dev |

דוגמאות לקריאה ישירה ל-Worker:
- https://chef-kitchen-shmuel.l09.workers.dev/?dish=1 — עוגת גזר (`nuts: true`)
- https://chef-kitchen-shmuel.l09.workers.dev/?dish=2 — סלט ירקות (`nuts: false`)
- https://chef-kitchen-shmuel.l09.workers.dev/?dish=3 — פסטה ברוטב פסטו (`nuts: true`)

תרשים מסלול הבקשה והתשובה (`טלפון ← Pages ← Worker ← חזרה`) נמצא בקובץ [diagram.md](diagram.md).

---

## Tunnel (מנהרה מהמחשב המקומי)

- **קובץ שהוגש מקומית:** `local/hello.html` (על שרת מקומי `py -m http.server 8080 --bind 127.0.0.1`)
- **כתובת המנהרה שהתקבלה:** `https://sas-mailing-chair-speaker.trycloudflare.com/hello.html`
- **מועד הביצוע:** `2026-12-22`
  - פתיחת המנהרה (`cloudflared.exe tunnel --url http://127.0.0.1:8080`): **`19:00`** (`17:00 UTC`)
  - אימות פתיחה בטלפון בגלישה סלולרית (4G+): **`19:12:43`**
  - סגירת המנהרה ואימות היעלמות הדף (`Error 1033`): **`19:15`** (`17:15:06 UTC`, Ray ID `a6e0c446ccbed0ed`)

---

## שגיאות שנתקלנו בהן ואיך פתרנו אותן

1. **חסימת Execution Policy בהרצת `npx wrangler` ב-PowerShell:**  
   הרצת `npx` נכשלה בשגיאת `UnauthorizedAccess` כי `npx.ps1` חסום להרצה.  
   **הפתרון:** הפעלת `npx.cmd -y wrangler ...` במקום `npx`.
2. **הפקודה `python` הפנתה ל-Microsoft Store:**  
   בבדיקת המוכנות `python` לא נמצא, אך Python 3.14.5 היה מותקן תחת `py`.  
   **הפתרון:** הפעלת השרת המקומי ב-`B4` עם `py -m http.server 8080 --bind 127.0.0.1` וחיבור המנהרה אל `http://127.0.0.1:8080` (כדי למנוע ניסיון חיבור ל-IPv6 `[::1]`).
3. **עיכוב הפצת DNS ותעודת TLS ב-Cloudflare (`NXDOMAIN` / `SSL handshake`):**  
   מיד לאחר רישום תת-הדומיין החדש `l09.workers.dev` הופיעה שגיאת TLS למשך כ-2 דקות עד להנפקת התעודה, ומיד לאחר פתיחת ה-Quick Tunnel הופיעה שגיאת `NXDOMAIN` למשך מספר דקות.  
   **הפתרון:** אימות דרך `1.1.1.1` / `8.8.8.8`, הימנעות מהפעלה מחדש בלולאה, והמתנה להשלמת הפצת ה-DNS עד שהכתובת נפתחה בהצלחה בטלפון.

---

## מה לעולם לא אחשוף דרך מנהרה או אינטרנט — ולמה

לעולם לא אחשוף דרך מנהרה או כתובת ציבורית את תיקיית הבית שלי, קובצי `.env`, מפתחות API או מסמכים אישיים — משום שברגע שנפתחת כתובת ציבורית ברשת, כל מי שיש לו את הקישור (או סורק אוטומטי) יכול לקרוא או לנצל מידע רגיש ללא הרשאה וללא שומר סף.

---

## צילומי מסך (`screens/`)

### 1. אתר כרטיס הסוכן בטלפון בגלישה סלולרית (`B1`)
![B1 - Site on mobile](screens/01-site-mobile.jpg)

### 2. תשובת JSON מהשף ב-Worker (`B2`)
![B2 - Worker JSON response](screens/02-worker-json.jpg)

### 3. חיבור Full-Stack — כפתורי "יש בזה אגוזים?" עובדים באתר הציבורי (`B3`)
![B3 - Full-Stack working](screens/03-fullstack-working.jpg)

### 4. דף המנהרה (`local/hello.html`) נפתח מהמחשב בטלפון (`B4` — פתוח)
![B4 - Tunnel open on mobile](screens/04-tunnel-open.jpg)

### 5. הדף נעלם לאחר סגירת המנהרה — `Error 1033` (`B4` — סגור)
![B4 - Tunnel closed Error 1033](screens/05-tunnel-closed.jpg)

---

## תיעוד שימוש בסוכני AI
פירוט מלא של חלוקת העבודה מול סוכן ה-AI נמצא בקובץ [ai-usage.md](ai-usage.md).

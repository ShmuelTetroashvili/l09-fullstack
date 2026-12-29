# L09 — Servers, Tunnels & Full-Stack on Cloudflare

**מגיש:** שמואל טטרואשווילי (`ShmuelTetroashvili`) — תחום לימודים: **תקשורת שיווקית**  
*(המטלה בוצעה ביחידות, והמאגר נשאר ציבורי — באישור המרצה).*

---

## כתובות חיות בענן (Cloudflare)

| רכיב | תפקיד | כתובת ציבורית חיה |
|---|---|---|
| **Frontend (Static Worker / Pages)** | כרטיס הסוכן + תפריט המסעדה (`site/index.html`) | https://agent-card-shmuel.l09.workers.dev |
| **Backend (Worker · השף)** | API שמחזיר JSON לשאלת אגוזים (`worker/worker.js`) | https://chef-kitchen-shmuel.l09.workers.dev |

דוגמאות לקריאה ישירה ל-Worker (כולל בדיקת שגיאה):
- https://chef-kitchen-shmuel.l09.workers.dev/?dish=1 — עוגת גזר (`200 OK`, `nuts: true`)
- https://chef-kitchen-shmuel.l09.workers.dev/?dish=2 — סלט ירקות (`200 OK`, `nuts: false`)
- https://chef-kitchen-shmuel.l09.workers.dev/?dish=3 — פסטה ברוטב פסטו (`200 OK`, `nuts: true`)
- https://chef-kitchen-shmuel.l09.workers.dev/?dish=99 — מנה לא מוכרת (`404 Not Found` + הודעת שגיאה בעברית)

תרשים מסלול הבקשה והתשובה (`טלפון ← Pages ← Worker ← חזרה`) נמצא בקובץ [diagram.md](diagram.md).

---

## Tunnel (מנהרה מהמחשב המקומי · B4)

- **קובץ שהוגש מקומית:** `local/hello.html` (הקובץ היחיד בתיקייה `local/`, דרך `py -m http.server 8080 --bind 127.0.0.1`)
- **הפעלה 1 — כתובת המנהרה שהתקבלה:** `https://sas-mailing-chair-speaker.trycloudflare.com/hello.html`
- **מועד הביצוע (הפעלה 1):** `2026-12-22`
  - פתיחת המנהרה (`.\cloudflared.exe tunnel --url http://127.0.0.1:8080`): **`19:00`** (`17:00 UTC`)
  - אימות פתיחה בטלפון בגלישה סלולרית (`4G+`): **`19:12:43`**
  - סגירת המנהרה (`Ctrl+C`) ואימות היעלמות הדף (`Error 1033`): **`19:15`** (`17:15:06 UTC`, Ray ID `a6e0c446ccbed0ed`)
- **ניסוי הפעלה מחדש (אימות קבלת כתובת חדשה):** `2026-12-30 00:21` (`2026-12-29 22:21 UTC`)
  - בהרצה מחדש של `.\cloudflared.exe tunnel --url http://127.0.0.1:8080` התקבלה **כתובת אקראית חדשה לגמרי**: `https://avenue-bath-realm-wage.trycloudflare.com` (שונה מ-`sas-mailing-chair-speaker.trycloudflare.com`), מה שמוכיח ש-Quick Tunnel הוא זמני לחלוטין ואינו שומר כתובת קבועה לאחר סגירה.

---

## הוראות הרצה, בדיקה ופריסה (How to Run & Deploy)

### 1. הרצה מקומית (Windows PowerShell 7)
```powershell
# טרמינל 1 — הפעלת שרת מקומי עבור local/hello.html בלבד
cd local
py -m http.server 8080 --bind 127.0.0.1

# טרמינל 2 — פתיחת Quick Tunnel מתיקיית השורש
.\cloudflared.exe tunnel --url http://127.0.0.1:8080
```

### 2. פריסה לענן Cloudflare (בונוס Wrangler CLI)
```powershell
# פריסת ה-Frontend (site/)
npx.cmd -y wrangler deploy --assets site --name agent-card-shmuel

# פריסת ה-Backend (worker/worker.js)
npx.cmd -y wrangler deploy worker/worker.js --name chef-kitchen-shmuel
```

### 3. אימות ה-API וכותרות CORS
```powershell
curl.exe -i "https://chef-kitchen-shmuel.l09.workers.dev/?dish=1"
curl.exe -i "https://chef-kitchen-shmuel.l09.workers.dev/?dish=2"
curl.exe -i "https://chef-kitchen-shmuel.l09.workers.dev/?dish=99"
```

---

## שגיאות שנתקלנו בהן ואיך פתרנו אותן

1. **חסימת Execution Policy בהרצת `npx wrangler` ב-PowerShell:**  
   הרצת `npx` נכשלה בשגיאת `UnauthorizedAccess` כי `npx.ps1` חסום להרצה.  
   **הפתרון:** הפעלת `npx.cmd -y wrangler ...` במקום `npx`.
2. **הפקודה `python` הפנתה ל-Microsoft Store:**  
   בבדיקת המוכנות `python` לא נמצא, אך Python 3.14.5 היה מותקן תחת `py`.  
   **הפתרון:** הפעלת השרת המקומי ב-`B4` עם `py -m http.server 8080 --bind 127.0.0.1` וחיבור המנהרה אל `http://127.0.0.1:8080` (כדי למנוע ניסיון חיבור ל-IPv6 `[::1]` שגורם ל-`actively refused`).
3. **עיכוב הפצת DNS ותעודת TLS ב-Cloudflare (`NXDOMAIN` / `SSL handshake`):**  
   מיד לאחר רישום תת-הדומיין החדש `l09.workers.dev` הופיעה שגיאת TLS למשך כ-2 דקות עד להנפקת התעודה, ומיד לאחר פתיחת ה-Quick Tunnel הופיעה שגיאת `NXDOMAIN` למשך מספר דקות.  
   **הפתרון:** אימות דרך `1.1.1.1` / `8.8.8.8`, הימנעות מהפעלה מחדש בלולאה, והמתנה להשלמת הפצת ה-DNS עד שהכתובת נפתחה בהצלחה בטלפון.

---

## מה לעולם לא אחשוף דרך מנהרה או אינטרנט — ולמה

לעולם לא אחשוף דרך מנהרה או כתובת ציבורית גישה לתיבת הדואר (Gmail), ליומן (Calendar), לטרמינל, לתיקיית הבית ולקבצים אישיים, לקובצי `.env` או למפתחות API — ובפרט לא שרת MCP ללא טוקן ושומרי סף — משום שברגע שנפתחת כתובת ציבורית ברשת, כל מי שמחזיק בקישור (כולל סוכן AI אוטומטי שרץ עם `--dangerously-skip-permissions` ללא אישור אנושי) יכול לקרוא מידע רגיש או לבצע פעולות הרסניות ישירות על המחשב שלי.

---

## צילומי מסך (`screens/`)

### 1. אתר כרטיס הסוכן בטלפון בגלישה סלולרית (`B1`)
![B1 - Site on mobile](screens/01-site-mobile.jpg)

### 2. תשובות JSON מהשף ב-Worker (`B2`) — `?dish=1` ו-`?dish=2`
**`https://chef-kitchen-shmuel.l09.workers.dev/?dish=1`**
![B2 - Worker JSON dish 1](screens/02-worker-json.png)

**`https://chef-kitchen-shmuel.l09.workers.dev/?dish=2`**
![B2 - Worker JSON dish 2](screens/02b-worker-json-dish2.png)

### 3. חיבור Full-Stack — כפתורי "יש בזה אגוזים?" עובדים באתר הציבורי (`B3`)
**`https://agent-card-shmuel.l09.workers.dev`**
![B3 - Full-Stack working](screens/03-fullstack-working.png)

### 4. דף המנהרה (`local/hello.html`) נפתח מהמחשב בטלפון (`B4` — פתוח)
![B4 - Tunnel open on mobile](screens/04-tunnel-open.jpg)

### 5. הדף נעלם לאחר סגירת המנהרה — `Error 1033` (`B4` — סגור)
![B4 - Tunnel closed Error 1033](screens/05-tunnel-closed.jpg)

---

## תיעוד שימוש בסוכני AI ופרומפטים
פירוט מלא של חלוקת העבודה, רצף הפרומפטים וההכוונה מול סוכן ה-AI נמצא בקובץ [ai-usage.md](ai-usage.md).

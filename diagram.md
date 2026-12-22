# מסלול הבקשה והתשובה — Full-Stack (B3)

תרשים זה מתאר את המסלול המלא כאשר המשתמש פותח את האתר בטלפון ולוחץ על **"יש בזה אגוזים?"**:

```mermaid
sequenceDiagram
    actor Phone as "טלפון (דפדפן הלקוח)"
    participant Pages as "Cloudflare Pages / Static Worker<br/>(agent-card-shmuel.l09.workers.dev)"
    participant Worker as "Cloudflare Worker · השף<br/>(chef-kitchen-shmuel.l09.workers.dev)"

    Phone->>Pages: GET / (פתיחת האתר)
    Pages-->>Phone: 200 OK · site/index.html (כרטיס הסוכן + תפריט)
    Note over Phone: המשתמש לוחץ על "יש בזה אגוזים?" ליד מנה 1
    Phone->>Worker: fetch("https://chef-kitchen-shmuel.l09.workers.dev/?dish=1")
    Worker-->>Phone: 200 OK · JSON + Access-Control-Allow-Origin: *<br/>{"dish":"עוגת גזר","nuts":true,"answer":"כן — יש בה אגוזי מלך."}
    Note over Phone: הדפדפן מציג את תשובת השף ליד המנה
```

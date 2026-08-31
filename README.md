# ArthIQ — Poori Jaankari (README)

Bhai/Team, ye README thoda lamba hai but isko ek baar poora padh lena. Maine iska ek ek line likha hai taaki koi bhi (chahe usko React, TypeScript kuch bhi na aata ho) samajh jaye ki:

1. Maine (frontend) kya banaya hai
2. Kis cheez se banaya hai (tech stack) — aur wo cheez hota kya hai, simple bhasha mein
3. Project ko apne laptop mein kaise chalana hai
4. GitHub pe is project ko team ke saath kaise use karna hai (agar pehle kabhi GitHub use nahi kiya toh bhi chalega, sab bataya hai)
5. Ab backend, database, AI/ML aur Power BI wale bhaiyon ko kya karna hai, aur kaise mere frontend ke saath jodna hai

Agar kahin bhi confusion ho, seedha group mein pooch lena, but pehle ye poora padh lena — 90% doubts yahin clear ho jayenge.

---

## 0. Sabse pehle — ye project hai kya

**ArthIQ** ek aisi website/app hai jo bande ke saare paison ko ek jagah dikhati hai — savings account, FD, RD, mutual funds, stocks, bonds, ETF, gold — sab kuch ek hi jagah pe. User yahan par:

- Alag-alag investment products ko compare kar sakta hai (ye FD better hai ya wo mutual fund?)
- Apne goals plan kar sakta hai (jaise "mujhe 10 saal mein ghar ke liye 25 lakh chahiye")
- Apna poora portfolio analyze kar sakta hai (kitna profit/loss hua, risk kitna hai)
- Future scenarios simulate kar sakta hai (agar market 20% gir gaya toh mera paisa kitna reh jayega)
- Aur ek AI engine use kar ke usko samjhaya jayega ki "tumhe ye karna chahiye" — wo bhi reason ke saath, sirf "black box" advice nahi.

Isme humari team 4 hisso mein kaam kar rahi hai:
- **Frontend** (maine banaya hai — jo user dekhta hai, jis pe click karta hai)
- **Backend** (jo data store karega, login/signup handle karega, APIs banayega)
- **AI/ML** (jo smart suggestions/insights generate karega)
- **SQL + Power BI** (jo analytics/reports/dashboards banayega)

Ye README sirf **frontend** ke baare mein hai — maine kya banaya hai, aur baaki logon ko kya karna hai taaki sab kuch aapas mein jud jaye.

---

## 1. Maine (Frontend) Kya Banaya Hai — Ek Ek Cheez

Poora application ek **single-page app** hai (matlab page reload nahi hota, sab kuch smoothly switch hota hai). Isme ye saare pages/screens bane hue hain:

### 1.1 Landing Page (jab koi pehli baar site kholta hai)
- Ek marketing type ka homepage hai
- Upar ek animated graphic hai jisme saare products (savings, FD, stocks, gold, etc.) ek center "AI Engine" se connect hote dikhte hain — ye hamara signature/branding element hai
- Live stock market ticker (Nifty, Sensex, Gold rate, USD/INR) — **ab ye ek marquee ki tarah continuously scroll hota hai** (jaise news channel ke neeche wali breaking news patti), hover karoge toh ruk jaayega taaki padh sako. Abhi ye numbers fake/dummy hain, real API se baad mein aayenge
- "Get Started" aur "Log in" button hai jo Signup/Login page pe le jaate hain
- Neeche capabilities section hai (Compare, Plan Goals, Analyze Portfolio, Simulate) aur ek "AI insight example" card
- Upar nav mein "Capabilities", "AI Engine", "Get Started" links hain — click karne pe **smooth scroll** hoke us section tak le jaate hain (pehle isme bug tha, ek link kaam nahi karta tha, ab fix hai)

### 1.2 Login Page aur Signup Page
- Normal email-password wala form hai
- Form mein validation lagi hui hai (matlab agar koi galat email daalega ya password chota hoga toh error dikhega) — ye **Zod** naam ki library se ho raha hai (isके baare में neeche batayenge)
- Submit karne pe ek **toast notification** (chhota popup neeche-right corner mein) dikhta hai "Welcome back!" ya "Account created" bol ke
- **IMPORTANT:** Abhi ye sirf frontend pe form check karta hai, real backend login/signup nahi karwata — kyunki backend hi nahi bana abhi. Par ab isme ek "fake session" bhi ban jaata hai (neeche point 1.10 mein samjhaungi "Auth Guard" ka concept)

### 1.3 Dashboard (jo andar aane ke baad sabse pehle dikhta hai — `/app`)
Ye main hub hai, isme:
- 4 bade cards hain jisme "Current Value", "Total Invested", "Total Returns", "XIRR" (yani annual return %) dikhta hai
- Ek line/area graph hai jo pichle 7 mahine mein portfolio ki value kaise badhi wo dikhata hai
- Ek circular gauge (jaise speedometer) hai jisme "Portfolio Health Score" dikhta hai (0-100)
- Ek pie chart hai jisme dikhta hai paisa kis product mein kitna % laga hai (Mutual Fund, Stock, Gold, etc.)
- AI Insights ka ek chhota preview list hai (jaise "Aapka equity allocation target se 8% kam hai")
- Sabse neeche goals ki progress bars hain (kaunsa goal kitna complete hua)
- **Page khulte hi thodi der ke liye "skeleton loading" dikhta hai** (grey blocks jo pulse karte hain) — ye isliye taaki jab real backend aayega aur data lene mein 1-2 second lage, tab bhi UI blank na dikhe. Ye pattern (`components/dashboard/dashboard-skeleton.tsx`) baaki pages mein bhi copy kar sakte ho jab unko bhi real API se connect karoge

**Abhi ye saara data FAKE/DUMMY hai** — maine khud se numbers banaye hain taaki design dikh sake. Real data backend se aayega (isko "MOCK data" bolte hain, neeche detail mein samjhaungi).

### 1.4 Compare Products Page (`/app/compare`)
- Yahan saare financial products (Savings, FD, RD, Mutual Fund, Stock, Bond, ETF, Gold) cards ke form mein dikhte hain
- Upar search box hai (naam se dhoondh sakte ho)
- Category ke hisaab se filter bhi kar sakte ho (sirf FD dikhao, sirf Gold dikhao, etc.)
- Har card pe "+" button hai — usse click karke 4 products tak select kar sakte ho compare karne ke liye
- **"Compare Selected" button ab kaam karta hai** — click karo toh ek popup khulta hai jisme selected products ek dusre ke bagal mein table format mein dikhte hain (Issuer, Return, Risk, Min Investment, Lock-in, Liquidity — sab ek saath compare ho jaata hai)

### 1.5 Goal Planner (`/app/goals`) — Poori Tarah Kaam Karta Hai
Ye ek real feature hai jo abhi bhi kaam karta hai (bina backend ke bhi):
- "New Goal" button pe click karo toh ek form khulta hai — Goal ka naam, target amount, kitna already bacha hai, target date, expected return %, priority (high/medium/low)
- Jaise hi form bharte ho, **turant neeche dikh jaata hai ki har mahine kitna paisa bachaana padega goal complete karne ke liye** — ye calculation maine khud likha hai (SIP formula use karke — same formula jo mutual fund calculators use karte hain)
- Goal create karne ke baad ek card ban jaata hai jisme progress bar dikhta hai, aur ek "goal create ho gaya" toast bhi dikhta hai
- Card pe click karo toh ek popup khulta hai jisme graph dikhta hai — ki agar isi tarah paisa dalte rahe toh future mein value kaise badhegi, aur target tak pahunchoge ya nahi
- Delete karne pe bhi confirmation toast aata hai

### 1.6 Portfolio Analyzer (`/app/portfolio`)
- Poora holdings table hai — sab kuch column-wise sort kar sakte ho (naam se, invested amount se, profit/loss se, allocation % se)
- Ek bar chart hai jisme category-wise (Savings/FD/Stock/etc.) kitna % paisa laga hai wo dikhta hai
- Concentration risk check hota hai — agar koi ek investment 25% se zyada hai poore portfolio ka, toh warning dikhata hai
- Rebalancing suggestions ka ek list hai (jaise "Stock thoda kam karo, Mutual Fund thoda badhao")

### 1.7 Scenario Simulator (`/app/simulator`)
- Yahan sliders hain jinse tum control kar sakte ho: starting amount, monthly SIP, expected return %, kitne saal ke liye, market drawdown/crash kitne % ka, wo crash kitne saal baad aayega, aur crash ke baad kitne mahine SIP rukega
- Jaise hi slider move karte ho, **turant neeche graph update ho jaata hai** — dikhata hai ki normal scenario (baseline) mein kitna paisa banega vs agar beech mein market crash ho jaye toh kitna kam banega
- Sara calculation frontend mein hi ho raha hai (JavaScript se), koi backend nahi chahiye isko chalne ke liye

### 1.8 AI Insights (`/app/insights`)
- Saare AI-generated insights ka poora list — filter kar sakte ho type se (Risk, Allocation, Opportunity, Warning)
- Har insight ke saath ek "confidence %" dikhta hai (AI kitna sure hai apni baat pe)
- Thumbs up/down button hai — user bata sakta hai ki insight useful tha ya nahi (ye feedback baad mein AI/ML team ko bhejna hoga taaki unka model better ho)

### 1.9 Settings (`/app/settings`)
5 tabs hain:
- **Profile** — naam, email, phone, PAN number daalne ka form. "Save changes" pe toast dikhta hai
- **Risk Profile** — 5 sawaalon ka ek quiz hai (jaise "agar market 20% gir jaye toh tum kya karoge?"). Jaise-jaise answer select karte ho, side mein ek circular gauge live update hota hai jisme risk score dikhta hai (Low/Moderate/High)
- **Linked Accounts** — bank/demat accounts connect karne ka UI (abhi sirf dikhava hai, real connection nahi hai)
- **Notifications** — on/off toggle switches (kis cheez ka notification chahiye)
- **Security** — password change karne ka form, 2FA (abhi UI only hai)

### 1.10 Mobile Navigation — Phone Pe Poora Chalta Hai
Pehle bug tha: mobile/chhote screen pe sidebar hi gayab ho jaata tha aur koi navigation hi nahi tha — user phone pe login karke andar toh aa jaata tha but kahin ja hi nahi sakta tha. Ab fix hai:
- Top-left mein hamburger icon (☰) hai jo sirf mobile/tablet pe dikhta hai
- Click karne pe left se ek drawer slide hoke aata hai, usme wahi saare nav options hain jo desktop sidebar mein hain
- Kisi bhi option pe click karte hi drawer apne aap band ho jaata hai
- Ye desktop sidebar wali hi list use karta hai (`constants/nav-items.ts` se), taaki dono kabhi ek dusre se mismatch na ho

### 1.11 Login System (Fake/Temporary) — "Auth Guard"
Chunki abhi real backend nahi hai, maine ek **temporary/fake login system** bana diya hai taaki app real jaisa feel ho:
- Jab tum Login ya Signup form submit karte ho, browser mein ek "session" save ho jaata hai (Zustand library se, jo `localStorage` mein bhi save hota hai — matlab browser band karke wapas khologe toh bhi login yaad rahega)
- Agar koi bina login kiye seedha `/app` wala URL kholne ki koshish karega, wo automatically `/login` pe bhej diya jaayega
- Login karne ke baad wapas usi page pe le jaayega jahan jaana chahta tha
- Topbar ke profile icon pe click karoge toh dropdown khulega jisme "Log out" ka option hai

**Backend team ke liye zaroori baat:** Jab real login API ban jaaye, `src/store/auth-store.ts` file mein sirf itna change karna hai — fake `login()` function ki jagah real `/api/auth/login` API call daalni hai jo JWT token de. Baaki poora "agar login nahi hai toh redirect karo" wala logic already kaam kar raha hai, usko touch karne ki zaroorat nahi.

### 1.12 Toast Notifications — Chhote Popup Messages
Jab bhi koi action hota hai (goal banana, settings save karna, login/logout), neeche-right corner mein ek chhota sa message popup hota hai 2-3 second ke liye — isse user ko pata chalta hai ki uska action successfully ho gaya. Isko **"toast"** bolte hain (ye ek common UI pattern hai, `sonner` library se bana hai).

### 1.13 Chhoti-Chhoti Polish Cheezein
- Jab bhi ek page se dusre page pe jaate ho andar wale app mein, ek halka sa fade/slide animation hota hai — thoda professional feel deta hai
- Product Compare page mein agar 4 se zyada products select karne ki koshish karo, toh toast message aata hai "aap 4 tak hi compare kar sakte ho"

---

## 2. Tech Stack — Maine Kya Use Kiya Hai (Aur Wo Hota Kya Hai)

Tum logon ko pata nahi hai maine kya use kiya hai, toh yahan har cheez ko simple bhasha mein samjha rahi hoon:

| Cheez | Ye Hota Kya Hai | Maine Kyu Use Kiya |
|---|---|---|
| **React** | Ek JavaScript library hai jisse website banate hain. Website ko chhote-chhote "components" (jaise LEGO blocks) mein todkar banate hain — ek button ka component, ek card ka component, phir sabko jod ke poora page banta hai | Ye sabse popular tareeka hai website banane ka, aur reusable hai |
| **TypeScript** | JavaScript ka hi ek advanced version hai, bas isme "type checking" hoti hai — matlab agar main kisi variable mein number expect kar rahi hoon aur koi text daal de, toh code likhte waqt hi error dikha dega, run karne se pehle hi galti pakad leta hai | Bugs kam hote hain, especially jab team badi ho |
| **Vite** | Ye ek tool hai jo code ko run karta hai aur "build" (final website files) banata hai. Bahut fast hai | Development fast hoti hai isse |
| **Tailwind CSS** | Ye styling (colors, spacing, fonts) karne ka tareeka hai. Normal CSS mein alag file mein style likhte hain, Tailwind mein directly HTML/component ke andar hi likh dete hain chhote-chhote "classes" use karke | Fast hai aur poore project mein design consistent rehta hai |
| **React Router** | Jab tum "Goals" pe click karte ho toh URL `/app/goals` ho jaata hai bina page reload kiye — ye library yahi karti hai, alag-alag pages ke beech switch karna | Multi-page feel deta hai single page app mein |
| **React Hook Form + Zod** | Form banane aur usko validate karne (check karna ki sahi data bhara hai ya nahi) ke liye. Zod batata hai "email sahi format mein hai ya nahi", "password 8 letters se chhota toh nahi" | Login/Signup/Goal forms isi se bane hain |
| **Recharts** | Graph/chart banane ki library — line chart, bar chart, pie chart, area chart sab isi se bane hain | Dashboard, Portfolio, Simulator ke saare graphs isi se hain |
| **Lucide Icons** | Chhote-chhote icons (jaise wallet icon, bell icon) — isi se aaye hain | UI ko clean aur professional dikhane ke liye |
| **Radix UI** | Ye "invisible" components deta hai jaise Dialog (popup), Dropdown, Slider, Tabs — inka structure/behavior ye deta hai (jaise keyboard se close hona, accessibility) aur maine upar se apna design/colors laga diye | Popup forms, tabs, sliders, profile dropdown menu, mobile nav drawer isi se bane hain |
| **Zustand** | "State management" library hai — matlab agar kisi data ko multiple pages mein use karna ho (jaise "user login hai ya nahi") toh isse store kar sakte hain. **Ab use ho raha hai** — fake login/logout session isi se manage ho raha hai (`src/store/auth-store.ts`) | Login state, aur future mein aur bhi shared data isi se manage hoga |
| **sonner** | Toast notifications (chhote popup messages jaise "Goal created") dikhane ki library | Jab bhi koi action successful hota hai, feedback dene ke liye |
| **Axios** | Backend se data mangwane (API call karne) ke liye library hai. **Abhi install hai but use nahi ho raha** kyunki backend hi nahi bana. Jaise hi backend ban jaayega, isी se connect karenge | Backend ke saath baat karne ke liye |

**Simple shabdon mein:** Maine React + TypeScript se poora UI banaya, Tailwind se usko sundar banaya, Recharts se graphs banaye, aur Radix se popups/forms/tabs banaye. Sab kuch abhi "dummy data" pe chal raha hai kyunki backend nahi bana hai.

---

## 3. Project Ko Apne Laptop Mein Kaise Chalayein (Step by Step)

Agar tumhare paas pehle se Node.js install nahi hai, pehle wo install karo (nodejs.org se, LTS version). Uske baad:

```bash
# Step 1: Project folder ke andar jao
cd arthiq-frontend

# Step 2: Saari libraries install karo (ye ek baar karna hai)
npm install

# Step 3: Development server chalu karo
npm run dev
```

Isके baad terminal mein ek link dikhega jaise `http://localhost:5173` — usko browser mein khol lo, project chal jaayega. Jab bhi code mein kuch change karoge, browser khud-ba-khud refresh ho jaayega.

**Production build banane ke liye** (jab final files chahiye deploy karne ke liye):
```bash
npm run build
```
Ye `dist` naam ka folder banayega jisme final website files hongi.

---

## 4. GitHub Kya Hai Aur Hum Isse Kaise Kaam Karenge (Team Collaboration)

Ye project GitHub pe daala jaayega taaki sab log (backend, ML, BI) usi code pe kaam kar sakein aur apna-apna kaam add kar sakein. Bahut logon ne pehle GitHub use nahi kiya hoga, isliye bilkul shuru se samjhati hoon.

### 4.1 GitHub hota kya hai — 2 line mein

GitHub ek website hai jahan hum apna code "store" karte hain online, taaki:
- Sabke paas code ka latest version rahe
- Alag-alag log ek hi project pe alag-alag hisso mein kaam kar sakein bina ek-dusre ka kaam kharab kiye
- Agar kisi se galti ho jaaye, purana version wapas la sakte hain

Iske peeche jo tool kaam karta hai use **Git** bolte hain (ye tumhare computer pe install hota hai), aur **GitHub** us Git code ko online rakhne ki website hai.

### 4.2 Sabse pehle apne computer mein Git install karo

- Windows: [git-scm.com](https://git-scm.com/) se download kar ke install kar lo (sab "Next-Next" karte jaana)
- Mac: Terminal khol ke `git --version` type karo, agar nahi hai toh khud install karne ka poochega
- Check karne ke liye: `git --version` — agar version number dikhe toh ho gaya

Ek GitHub account bhi bana lo (agar nahi hai) — [github.com](https://github.com) pe free mein.

### 4.3 Repository (Repo) Kya Hoti Hai

Repo matlab ek project ka poora folder jo GitHub pe store hota hai. Maine ye `arthiq-frontend` folder GitHub pe daal diya hai (ya daalne wali hoon) — us repo ka link tumhe group mein milega.

### 4.4 Sabse Pehla Kaam — Repo Ko Apne Laptop Mein "Clone" Karna

Clone karna matlab GitHub se poora code apne laptop mein download karna. Terminal khol ke:

```bash
git clone <repo-ka-link-jo-milega>
cd arthiq-frontend
npm install
```

Bas, ab tumhare laptop mein poora project aa gaya. `npm install` se saari libraries install ho jaayengi (upar Section 3 mein bataya hai).

### 4.5 Branch Kya Hoti Hai Aur Kyu Zaroori Hai

**Ye sabse important concept hai, dhyan se padho.**

Socho `main` branch ek "final, working" version hai project ka. Agar sab log seedha isी pe kaam karenge, toh agar kisi ka code galat hua toh poora project kharab ho sakta hai sabke liye.

Isliye jab bhi koi naya kaam karta hai (jaise "login API banana"), wo apni ek **alag branch** banata hai, usme kaam karta hai, aur jab kaam ho jaaye aur sahi se test ho jaaye, tab use `main` mein "merge" (jodna) karta hai.

**Naya kaam shuru karne se pehle, hamesha ye karo:**

```bash
# main branch pe jao aur latest code khinch lo
git checkout main
git pull origin main

# apni naya branch banao (naam meaningful rakho)
git checkout -b backend/login-api
```

Branch naam ka pattern rakh sakte hain: `backend/kaam-ka-naam`, `ml/kaam-ka-naam`, `bi/kaam-ka-naam` — isse pata chalega kisne kya banaya.

### 4.6 Kaam Karne Ke Baad — Save Aur Upload Kaise Karein

Jab tumne kuch code likh liya aur test bhi kar liya ki chal raha hai:

```bash
# dekho kya-kya change hua hai
git status

# saare changed files ko "staging" mein daalo
git add .

# ek message ke saath save karo (commit) — batao kya kiya
git commit -m "login API bana diya"

# apni branch ko GitHub pe upload karo
git push origin backend/login-api
```

### 4.7 Pull Request (PR) Kya Hota Hai

Jab tumne apni branch push kar di, GitHub ki website pe jaake ek **"Pull Request"** banao (GitHub khud button dikha dega "Compare & pull request"). Isका matlab hai:

> "Maine ye kaam kiya hai apni branch mein, ise `main` branch mein jodne (merge) ki permission do"

Ismein baaki log tumhara code dekh sakte hain, comment kar sakte hain, aur jab sab OK lage, "Merge" button dabaenge — tab tumhara code `main` mein chala jaayega.

**Isse fayda ye hai:** koi galti se seedha `main` kharab nahi kar sakta, aur sabko pata rehta hai kaunsa code kab aaya.

### 4.8 Roz Ka Kaam Karne Ka Tareeka (Summary)

```bash
# Din shuru karte waqt — latest code lao
git checkout main
git pull origin main
git checkout -b apni/nayi-branch

# ... kaam karo ...

# Kaam ho jaane pe
git add .
git commit -m "jo bhi kiya uska short description"
git push origin apni/nayi-branch

# Fir GitHub website pe jaake Pull Request bana do
```

### 4.9 Agar Confusion/Conflict Ho Jaaye

Kabhi-kabhi jab do log ek hi file ke ek hi jagah pe kaam kar dete hain, GitHub bolta hai **"merge conflict"**. Ghabrana nahi — group mein bata dena, milke solve kar lenge. Ye normal cheez hai team projects mein.

**Golden Rule:** Seedha `main` branch pe kaam kabhi mat karo. Hamesha apni branch banao, kaam karo, phir Pull Request se jodo.

---

## 5. Folder Structure — Kahan Kya Milega

```
arthiq-frontend/
├── src/
│   ├── App.tsx              👉 Yahan saare "routes/URLs" define hain (kaunsa URL kaunsa page kholega)
│   ├── main.tsx              👉 App shuru yahi se hoti hai
│   ├── index.css              👉 Sare colors, fonts (design system) yahan define hain
│   │
│   ├── components/
│   │   ├── ui/                👉 Chhote reusable pieces — Button, Card, Input, Dialog(popup), Select(dropdown), Tabs, Slider, DropdownMenu, Skeleton
│   │   ├── layout/             👉 Sidebar, Topbar, MobileNav (hamburger drawer), ProtectedRoute (login check) — jo har andar wale page pe dikhta hai
│   │   ├── auth/                👉 Login/Signup ka common design
│   │   ├── dashboard/            👉 Dashboard ke chhote pieces (stat card, skeleton loader)
│   │   ├── goals/                 👉 Goal Planner ke pieces (form, card, popup)
│   │   ├── portfolio/              👉 Portfolio Analyzer ke pieces (table, suggestions)
│   │   ├── simulator/               👉 Simulator ke sliders wala panel
│   │   ├── settings/                 👉 Risk quiz wala component
│   │   ├── compare/                   👉 Compare Selected products ka popup table
│   │   └── shared/                     👉 Logo, animated graphics, loading spinner, marquee ticker — jo kahin bhi use ho sakte hain
│   │
│   ├── pages/                  👉 Har ek full page yahan hai (landing.tsx, dashboard.tsx, goals.tsx, etc.) — jitne bhi URL hain sab yahan
│   │
│   ├── types/
│   │   └── finance.ts           👉 SABSE IMPORTANT FILE backend/ML team ke liye — isme likha hai data kis "shape" mein aana chahiye (neeche detail mein samjhaungi)
│   │
│   ├── constants/
│   │   ├── mock-data.ts          👉 SAARA FAKE/DUMMY DATA yahan hai — jab backend ban jaaye, isko replace karna hai
│   │   ├── category-meta.ts       👉 Har product category (Savings/FD/etc.) ka color aur icon
│   │   └── nav-items.ts            👉 Navigation list — sidebar aur mobile drawer dono yahi list use karte hain
│   │
│   ├── store/
│   │   └── auth-store.ts          👉 Fake login/logout session yahan manage hota hai (Zustand). Backend aane pe yahi file update karni hai
│   │
│   ├── lib/
│   │   ├── utils.ts                👉 Chhote helper functions — jaise ₹ format karna
│   │   └── finance-calc.ts          👉 SIP calculator, return calculator jaisa financial maths yahan hai
│   │
│   ├── services/                    👉 ABHI KHALI HAI — yahan backend se baat karne wala code aayega (Axios wala)
│   └── hooks/                         👉 ABHI KHALI HAI — koi common reusable logic yahan aa sakta hai
│
├── README.md                  👉 Yahi file jo tum abhi padh rahe ho
└── package.json                 👉 Isme likha hai konsi libraries install hain
```

---

## 6. Design System — Colors, Fonts, Logo

Poori site ka look ek jagah `src/index.css` mein define hai. Agar koi color change karna ho, wahin se hoga poori site mein automatically.

**Colors:**
- Background: gehra navy/black (`canvas`)
- Mint green (`signal`) — profit, growth, main buttons ke liye
- Blue-purple (`intel`) — AI wale insights ke liye
- Gold — sirf Gold investment category ke liye
- Red (`alert`) — loss, warning ke liye

**Fonts:**
- Heading ke liye: Space Grotesk
- Normal text ke liye: Inter
- Numbers/data ke liye: JetBrains Mono (isse numbers align achhe se hote hain, jaise calculator mein dikhta hai)

**Logo:** Jo tumne bheja tha wahi official logo hai — maine usko SVG code se dobara bana diya hai (`src/components/shared/logo-mark.tsx`) taaki wo sharp dikhe har size mein, image file load nahi karni padegi.

---

## 7. "MOCK DATA" Kya Hota Hai — Sabse Important Cheez Samjho

Jab bhi maine kisi jagah `MOCK:` likha hai code mein (comment ke roop mein), iska matlab hai:

> **"Ye data abhi fake hai, maine khud se numbers bana diye hain. Jab backend ban jaayega, isko real API call se replace karna hai."**

Saara fake data ek hi jagah hai: **`src/constants/mock-data.ts`**

Isme dekhoge:
- `MOCK_PORTFOLIO_SUMMARY` — Dashboard ke top cards ka data
- `MOCK_HOLDINGS` — user ke paas kya-kya investments hain
- `MOCK_GOALS` — user ke financial goals
- `MOCK_AI_INSIGHTS` — AI ke suggestions
- `MOCK_PRODUCTS` — Compare page ke saare products
- `MOCK_REBALANCE_SUGGESTIONS` — Portfolio Analyzer ke suggestions
- `MOCK_RISK_PROFILE` — user ka risk score

Backend/ML team ka kaam hoga ki wo real API banaye jo bilkul isi tarah ka data bheje (same fields, same naam), taaki maine jo UI banaya hai wo bina tod-phod ke kaam kar jaaye.

---

## 8. AB BAAKI TEAM KO KYA KARNA HAI — Poora Plan

Ye section sabse important hai. Yahan par step by step likha hai ki backend, AI/ML, aur SQL/Power BI wale bhai kya karein aur mere frontend se kaise jode.

### 7.1 Backend Team (Node.js + Express) Ke Liye

**Sabse pehle samjho:** `src/types/finance.ts` file khol ke dekho. Usme maine jo bhi "interface" (data ka structure) likha hai, backend ka response bilkul waisa hi hona chahiye. Jaise:

```ts
interface FinancialProduct {
  id: string;
  name: string;
  issuer: string;
  category: 'savings' | 'fd' | 'rd' | 'mutual_fund' | 'stock' | 'bond' | 'etf' | 'gold';
  expectedReturnMin: number;
  expectedReturnMax: number;
  riskLevel: 'low' | 'moderate' | 'high';
  minInvestment: number;
  lockInMonths: number;
  liquidity: 'high' | 'medium' | 'low';
  tags?: string[];
}
```

Iska matlab: jab tum `/api/products` API banaoge, uska response bilkul isi tarah ke fields ke saath aana chahiye — `id`, `name`, `issuer` wagera. Agar field ka naam alag rakha (jaise `productName` ki jagah `name`), toh mere frontend mein error aayega, kyunki maine `name` field expect kar rakha hai.

**Ye saari APIs banani hain (recommend kar rahi hoon, tum log discuss karke finalize kar sakte ho):**

| API | Method | Kis liye |
|---|---|---|
| `/api/auth/signup` | POST | Naya account banane ke liye. Body mein `{ fullName, email, password }` bhejna, response mein JWT token dena |
| `/api/auth/login` | POST | Login ke liye. Body mein `{ email, password }`, response mein JWT token |
| `/api/products` | GET | Compare page ke saare products, `FinancialProduct[]` shape mein |
| `/api/portfolio/summary` | GET | Dashboard ke top cards ke liye — invested amount, current value, returns %, XIRR |
| `/api/portfolio/holdings` | GET | Portfolio Analyzer aur Dashboard ke liye — saari holdings ka list |
| `/api/portfolio/timeline` | GET | Dashboard ke graph ke liye — `{ month, value }[]` |
| `/api/goals` | GET aur POST | Goals ka CRUD (create, read) |
| `/api/risk-profile` | GET aur POST | Settings ke risk quiz ka data save/fetch karne ke liye |

**Auth kaise kaam karega (JWT):**
1. User signup/login karega → backend JWT token bhejega
2. Frontend us token ko save karega (localStorage ya cookie mein — ye decide karna hoga)
3. Har API call ke saath frontend us token ko header mein bhejega: `Authorization: Bearer <token>`
4. Backend har request pe token check karega ki valid hai ya nahi

**Frontend mein ye connect kaise hoga (jab tum ready ho):**
Maine ek jagah bana rakhi hai `src/services/` — abhi khali hai. Wahan is tarah ka file banaungi:
```ts
// src/services/api.ts
import axios from 'axios'
export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL })
```
Bas mujhe apna backend ka URL de dena (jaise `http://localhost:8000` ya jo bhi deploy karoge), main isko `.env` file mein daal dungi aur saara `MOCK_*` data hata ke real API call laga dungi.

### 7.2 AI/ML Team (Python + FastAPI) Ke Liye

Tumhara sabse important kaam hai **AI Insights** ka data generate karna. Iska structure dekho:

```ts
interface AIInsight {
  id: string;
  type: 'risk' | 'allocation' | 'opportunity' | 'warning';
  title: string;        // chhota heading, jaise "Equity allocation kam hai"
  explanation: string;  // POORA REASON, jo user ko dikhega
  confidence: number;   // 0 se 100 ke beech, AI kitna sure hai
}
```

**Bahut Important Baat:** `explanation` field mein jo bhi likhoge wo **seedha user ko dikhega**. Isliye generic/template jaisa text mat likhna (jaise "Consider reviewing your portfolio"). Real specific reason likhna jaisa maine mock data mein likha hai:

> "Two holdings account for 41% of your direct equity allocation. Diversifying across 8-10 names or shifting a portion to an index fund would reduce single-stock risk."

Poora product ka concept hi ye hai ki AI "black box" nahi hai — har suggestion ka reason dikhta hai.

**Tumhe ye modules banane hain (jaise project description mein likha tha):**
1. **Investor Risk Profiling** — Settings ke risk quiz ka data lekar risk score nikalna (abhi maine frontend mein simple formula se dummy score banaya hai, real mein ML model se banega)
2. **Portfolio Recommendation** — kaunse products suggest karne hain user ko
3. **Portfolio Health Analysis** — Dashboard aur Portfolio Analyzer ke "Health Score" (0-100) ke liye
4. **Financial Scenario Prediction** — Simulator page abhi simple compound-interest formula use kar raha hai (`src/lib/finance-calc.ts` mein), real mein isko Monte Carlo simulation ya ML model se replace kar sakte ho, `/api/simulate` naam ke endpoint se

**Feedback loop:** AI Insights page pe maine thumbs-up/thumbs-down button laga rakha hai — jab user click karega, wo feedback tumhare model tak bhejna hoga taaki wo improve ho sake. API endpoint tum decide kar lo (jaise `/api/insights/:id/feedback`).

### 7.3 SQL + Power BI Team Ke Liye

Abhi frontend mein Power BI ka koi direct integration nahi hai. Do tareeke ho sakte hain:
1. **Power BI ka dashboard embed karna** — ek naya route bana denge jaise `/app/analytics` jisme Power BI ka iframe/embed code daal denge
2. **Ya phir** tum log SQL se data ready karke pre-calculated JSON bana do (jaise portfolio summary), aur wo hamare `/api/portfolio/summary` jaisi API se hi frontend tak aa jaaye — is case mein frontend already ready hai charts dikhane ke liye (Recharts se)

Jab tum decide kar lo kis tareeke se karna hai, mujhe bata dena, main us hisaab se route/component bana dungi.

---

## 9. Zaroori Baatein — Dhyan Rakhna

- **Naam kahin mat likhna:** README ya code mein kisi bhi team member ka personal naam nahit hona chahiye — professional/generic rakha hai jaan-boojh kar
- **`src/types/finance.ts` ko sabse pehle padhna** — ye file backend/ML dono ke liye "contract" hai. Agar field ka naam ya type change karna ho, pehle group mein baat karo, kyunki frontend usi structure pe depend karta hai
- **`MOCK:` word dhoondo** — VS Code mein `Ctrl+Shift+F` (ya Mac pe `Cmd+Shift+F`) daba ke "MOCK:" search karo, har jagah dikh jaayega kahan-kahan real API lagani hai
- Koi bhi doubt ho, seedha frontend wale se poochna — file kaunsi hai, kya matlab hai, sab bata dungi

---

## 10. Ek Line Mein Summary (TL;DR)

Maine poora UI/UX bana diya hai — 10 pages, sab design ke sath, mobile pe bhi poori tarah kaam karta hai (hamburger nav), fake login/logout system bhi hai (Zustand se), har action pe toast feedback milta hai. Kuch pages (Goals, Simulator) mein toh real calculation bhi lagi hui hai (bina backend ke bhi kaam karta hai). Abhi sab **fake/dummy data** pe chal raha hai. Backend team ko `/api/*` routes banane hain jo `src/types/finance.ts` jaisa data bhejein. ML team ko AI Insights aur risk scoring ka real logic banana hai. Jaise hi APIs ready hongi, main `src/constants/mock-data.ts` ka fake data hata ke real Axios calls laga dungi, aur `src/store/auth-store.ts` ka fake login real JWT se replace kar dungi — poora app tab live ho jaayega.

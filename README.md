# NCEI Lebanon Portal
**National Council for Entrepreneurship & Innovation — Reg. 2220**

> A full-featured NGO portal for Lebanon's national entrepreneurship and innovation ecosystem.

---

## Pages & Features

| Route | Page | Description |
|---|---|---|
| `/` | Sign In / Sign Up | Auth with 20% training acknowledgement on registration |
| `/dashboard` | Dashboard | Priority actions, cohort status, training tracker |
| `/services` | Yellow Pages | 10 service categories + 25 verified providers |
| `/incubator` | Incubator Apply | 5-step application form with 20% mandate tracking |
| `/network` | Ground Network | 8 hubs across Lebanon with map + desk booking |
| `/tor` | ToR Hub | 8 official documents — searchable, downloadable, signable |
| `/community` | Community | Activity feed + member directory with mentor matching |
| `/about` | About NCEI | Mission, vision, board, timeline, legal identity |

---

## Deploy to Vercel

### Option A — Drag & Drop
1. Go to [vercel.com/new](https://vercel.com/new)
2. Drag this zip file onto the import zone
3. Framework auto-detects as **Vite**
4. Click **Deploy** — live in ~45 seconds

### Option B — CLI
```bash
unzip ncei-portal-vercel.zip
cd ncei-portal
npm install
npm i -g vercel
vercel
```

### Option C — GitHub Auto-deploy
```bash
cd ncei-portal
git init && git add . && git commit -m "NCEI Portal launch"
# Push to GitHub → import at vercel.com/new → every push auto-deploys
```

---

## Local Development
```bash
npm install
npm run dev        # http://localhost:5173
```

## Demo Login
- Any email + any 8-character password
- Admin account: `admin@ncei.lb` + any 8-char password

---

## Customisation

### Add a service provider (Yellow Pages)
In `src/data/index.js`, append to `PROVIDERS`:
```js
{
  id: 26,
  name: 'Your Organisation',
  service: 'legal',   // matches SERVICES[].id
  area: 'Hamra, Beirut',
  contact: '+961 1 000 000',
  email: 'info@yourorg.lb',
  verified: true,
  rating: 4.5,
  desc: 'Short description of your services.',
},
```

### Add a cohort programme
In `src/data/index.js`, append to `COHORT_PROGRAMS`:
```js
{
  id: 'newcohort2026',
  title: 'Your Cohort Name',
  deadline: '2026-06-30',
  duration: '6 months',
  seats: 15,
  filled: 0,
  focus: 'Your focus area',
  training20pct: true,
  stipend: 'USD 1,000/mo',
  status: 'upcoming',   // open | full | upcoming
},
```

### Add a ToR document
In `src/data/index.js`, append to `TOR_DOCS`:
```js
{
  id: 9,
  title: 'Document Title',
  version: 'v1.0',
  date: '2025-01-01',
  category: 'Governance',   // Incubation | Mentorship | Partnership | Governance | Investment
  status: 'active',
  signable: true,
  desc: 'Document description.',
},
```

---

## Tech Stack
- React 18 + Vite 5
- React Router v6
- lucide-react icons
- Pure CSS-in-JS (no Tailwind)
- Playfair Display + DM Sans + DM Mono (Google Fonts)

## License
MIT — © NCEI Lebanon 2025

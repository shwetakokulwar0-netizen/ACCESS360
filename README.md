# ACCESS360 — Know the space. Navigate with confidence.

Full-stack accessibility network for **Nanded, Maharashtra**, built with **React, Vite, TypeScript, Express, Tailwind CSS v4, Leaflet + OpenStreetMap, Framer Motion, Recharts, Lucide icons, and server-side `@google/genai`**.

Works locally with **no API key required** — the Express REST API persists data to `.data/access360.json` (with `localStorage` fallback), photos live in `IndexedDB`, and AI routes automatically fall back to local logic when `GEMINI_API_KEY` is not set.

---

## Run in Visual Studio Code (VS Code)

### Requirements
- **Node.js 18+** (recommended: Node.js 22 LTS) — verify with `node -v`
- **Visual Studio Code**

### Steps
1. Extract this ZIP file to a folder on your computer.
2. Open **Visual Studio Code** → **File → Open Folder…** → select the extracted folder (containing `package.json`).
3. Open the integrated terminal (**Terminal → New Terminal** or ``Ctrl+` ``).
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the full-stack server (Express API + Vite frontend on one port):
   ```bash
   npm run dev
   ```
6. Open **http://localhost:3000** in your browser.

### Optional: Enable Live Gemini AI Endpoints
If you want live Gemini AI responses in **Report AI Suggest** and **Accessibility Chat** while running locally:
1. Copy `.env.example` to `.env`.
2. Set your `GEMINI_API_KEY` inside `.env` (never commit `.env`).
3. Restart `npm run dev`.

### API Endpoints (`server.ts`)
- `GET /api/health` — Server and AI configuration status
- `GET /api/bootstrap` / `POST /api/bootstrap/seed` — Load or seed initial data
- `GET /api/places`, `GET /api/places/:id` — List or fetch places
- `PATCH /api/places/:id/audit` — Save a facility audit
- `PATCH /api/places/:id/pin` — Move or confirm a map pin
- `GET /api/reports`, `POST /api/reports` — List or submit barrier reports
- `POST /api/reports/:id/vote` — Community vote (auto-verifies at 3 Yes votes and updates the linked place)
- `PATCH /api/reports/:id/status` — Update report status and add manager replies
- `POST /api/reset` — Reset demo data on the server
- `POST /api/ai/analyze-barrier` — Server-side Gemini barrier classification (with local fallback)
- `POST /api/ai/chat` — Server-side Gemini grounded accessibility assistant (with local fallback)

### Other Commands
- **Type-check:** `npm run lint`
- **Production build:** `npm run build`
- **Start production server (Node 22+):** `NODE_ENV=production npm start`

---

## Adding Your Own Place Photos or How-To Videos
- Add photos via **Passport → Add Photo** or place shared files inside `public/photos/<place-slug>/1.jpg` (up to `3.jpg`).
- Optional local tutorial videos go in `public/videos/` (`finding-a-place.mp4`, `reading-passport.mp4`, `report-problem.mp4`, `ramp-check.mp4`).

---

## Troubleshooting in VS Code
- **PowerShell script error on Windows:** Use Command Prompt (`cmd`) or run `npm.cmd install` / `npm.cmd run dev`.
- **Port 3000 already in use:** Set `PORT=5173` before starting, e.g. `PORT=5173 npm run dev`.
- **Map tiles need internet:** OpenStreetMap tiles load from `tile.openstreetmap.org` when online.

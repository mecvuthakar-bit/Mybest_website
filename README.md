# Girlfriend Day — Full MERN Website ❤️‍🔥

This ZIP contains both parts:

```text
girlfriend-day-fullstack/
├── frontend/   React + Vite + normal CSS
└── backend/    Node.js + Express + MongoDB/Mongoose
```

## Features

- Dark romantic animated frontend
- Moving `NO` button exists only inside the active question answer box; it never floats over gifts, music, garden, or other sections
- Original 48-second romantic instrumental included locally (no internet needed)
- Animated vinyl player, play/pause controls, and synchronized original romantic lyric lines
- Romantic quiz with answers saved to MongoDB
- Animated gift popups with gift-open events saved
- Pickup-line generator
- Touch/click flower-growing garden
- Live relationship counter
- Secret reply form saved to MongoDB
- Backend-loaded names, messages, gifts, pickup lines, and questions
- Protected admin endpoints for viewing messages/statistics and updating content
- No Tailwind CSS

## Setup on Windows (without `.bat` files)

Install Node.js and MongoDB Community Server, then start MongoDB. Open two PowerShell terminals inside the extracted project folder.

### Terminal 1 — Backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

### Terminal 2 — Frontend

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

For Command Prompt, use `copy .env.example .env`. On macOS/Linux, use `cp .env.example .env`.

## Backend environment

`backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/girlfriend_day
FRONTEND_URL=http://localhost:5173
ADMIN_KEY=choose-a-private-key
```

`frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

## Personalize the website

Before the first backend run, edit:

```text
backend/config/defaultContent.js
```

Change:

- `girlfriendName`
- `yourName`
- `relationshipStart`
- `heroMessage`
- pickup lines
- gifts
- questions
- `songTitle`
- `songLyrics`

The included instrumental file is:

```text
frontend/public/music/ours-forever.mp3
```

You may replace it with another audio file, but keep the same filename or update the audio `src` in `frontend/src/App.jsx`.

The first API request creates this content in MongoDB. After it has been created, update it with Postman:

```http
PUT http://localhost:5000/api/v1/site
x-admin-key: your ADMIN_KEY
Content-Type: application/json
```

Example body:

```json
{
  "girlfriendName": "Her Nickname",
  "yourName": "Your Name",
  "relationshipStart": "2024-09-15T00:00:00.000Z",
  "heroMessage": "My personal message for you."
}
```

## Main REST APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/health` | Backend health check |
| GET | `/api/v1/site` | Load website content |
| PUT | `/api/v1/site` | Update content; admin key required |
| POST | `/api/v1/interactions/visit` | Save visit |
| POST | `/api/v1/interactions/gift` | Save gift open |
| POST | `/api/v1/interactions/quiz` | Save quiz answer |
| POST | `/api/v1/interactions/quiz-complete` | Save quiz completion |
| GET | `/api/v1/interactions/summary` | View counts; admin key required |
| POST | `/api/v1/messages` | Save girlfriend's secret reply |
| GET | `/api/v1/messages` | Read replies; admin key required |

For protected GET/PUT routes, send this header:

```text
x-admin-key: the value from backend/.env
```

## MongoDB collections

- `sitecontents` — website text, gifts, questions, pickup lines, song title, and lyrics
- `interactions` — visits, opened gifts, and quiz answers
- `lovemessages` — secret replies submitted from the website

## If the frontend says LOCAL MODE

Check these three things:

1. MongoDB is running.
2. Backend terminal shows `MongoDB connected` and port `5000`.
3. `frontend/.env` contains `VITE_API_URL=http://localhost:5000/api/v1`.

Restart Vite after changing `.env`.


## Black-screen fix / clean restart
If an older `node_modules` folder exists, delete it before installing:

```powershell
cd frontend
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue
npm install
npm run dev
```

The frontend uses stable React 18 + Vite 5 with the official React plugin.

---

## One-project Vercel deployment (recommended)

This copy is prepared so the Vite frontend and Express API use the same Vercel domain.

Required Vercel environment variables:

```env
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/girlfriend_day?retryWrites=true&w=majority
ADMIN_KEY=choose-a-long-private-key
FRONTEND_URL=http://localhost:5173
```

`VITE_API_URL` is not required on Vercel because production requests use `/api/v1` on the same domain.

Vercel settings:

- Root Directory: leave blank / repository root
- Framework Preset: Other (or let Vercel auto-detect)
- Build Command: taken from `vercel.json`
- Output Directory: taken from `vercel.json`

After deployment test:

```text
https://YOUR-SITE.vercel.app/api/v1/health
https://YOUR-SITE.vercel.app/api/v1/site
```

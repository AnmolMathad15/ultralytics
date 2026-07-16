# NeuroVision AI

Real-time AI object detection app with a React/Vite frontend and a FastAPI + YOLOv8 backend.

## Stack

- **Frontend**: React 18 + Vite + Tailwind CSS + Framer Motion (port 5000)
- **Backend**: FastAPI + Ultralytics YOLOv8m (port 8000)
- **Detection**: Webcam frames sent to backend; YOLOv8m detects objects (person, bottle, cup, chair, laptop, phone, etc.)
- **Voice**: Optional voice announcements via `pyttsx3` (gracefully disabled if audio libraries unavailable)

## How to run

Two workflows must be running simultaneously:

1. **Start application** — `cd frontend && npm run dev` (Vite dev server on port 5000)
2. **Backend API** — `cd backend && python3 -m uvicorn main:app --host localhost --port 8000 --reload`

The frontend proxies `/api/*` requests to the backend at `localhost:8000`.

## Project structure

```
frontend/      React + Vite app (UI, webcam capture, detection overlay)
backend/       FastAPI server
  main.py      API routes (/status, /detect, /objects, /voice)
  detector.py  YOLOv8m inference wrapper
  voice.py     pyttsx3 TTS voice feedback (optional)
docker/        Dockerfiles for self-hosted / GPU deployments
```

## Vercel deployment (frontend)

The frontend deploys to Vercel with zero configuration — `vercel.json` at the project root handles everything.

```
vercel deploy
```

**Required Vercel environment variable:**

| Variable | Value |
|---|---|
| `VITE_API_URL` | Root URL of your deployed backend, e.g. `https://my-neurovision-backend.onrender.com` |

Set this in Vercel → Project → Settings → Environment Variables before deploying so the frontend knows where to send API requests.

SPA routing is handled by the `rewrites` rule in `vercel.json` — all paths correctly serve `index.html`.

## Backend deployment (Render / Railway / Fly.io)

The backend cannot run on Vercel because PyTorch + YOLOv8 exceed Vercel's 250 MB serverless function limit. Deploy it as a persistent web service on Render, Railway, or Fly.io.

Start command:
```
cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
```

The YOLOv8m model (~50 MB) is downloaded automatically on first startup. Pin it to a persistent disk if your platform supports it so it isn't re-downloaded on every deploy.

## Notes

- Voice feedback (`pyttsx3`) is disabled by default and degrades gracefully if system audio is unavailable.
- Confidence threshold for detections: 55% (set in `backend/detector.py`).
- `frontend/.env.example` documents the `VITE_API_URL` variable for local overrides.

## User preferences

_(none yet)_

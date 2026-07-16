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

## Vercel deployment (full-stack — no separate backend needed)

The entire app runs on Vercel as a pure static site. Detection runs **in the browser** via `onnxruntime-web` (WebAssembly) — no server-side ML compute required.

```
vercel deploy
```

`vercel.json` at the project root handles the build and SPA routing automatically. No environment variables are required.

**What Vercel deploys:**

| File | Role |
|---|---|
| `frontend/dist/index.html` + assets | React SPA |
| `frontend/dist/models/yolov8n.onnx` | YOLOv8n model (~12 MB, served as static asset) |
| `frontend/dist/ort-wasm-simd-threaded.jsep.wasm` | ONNX Runtime WASM binary (~26 MB) |
| `frontend/dist/ort-wasm-simd-threaded.jsep.mjs` | ONNX Runtime JS glue |
| `api/status.py`, `api/voice.py` | Minimal serverless stubs (no ML deps) |

**How detection works on Vercel:**
1. Browser loads the SPA
2. `onnxruntime-web` fetches the WASM runtime and `yolov8n.onnx` model (once, then cached)
3. Each webcam frame is preprocessed (letterbox → float32 tensor) entirely in the browser
4. YOLOv8n inference runs via WebAssembly — no network call, no server needed
5. Results (bounding boxes, labels, confidence) are drawn on the canvas

**First load latency**: ~3–5 s to download the 12 MB model + 26 MB WASM. Subsequent loads are instant (browser cache).

## How the WASM files get into the build

`frontend/scripts/copy-ort-wasm.js` (run by `postinstall`) copies the WASM binaries from `node_modules/onnxruntime-web/dist/` to `frontend/public/`. A custom Vite plugin (`serveOrtPlugin` in `vite.config.ts`) serves the companion `.mjs` glue files in dev mode and copies them to `dist/` at build time. Both are in `.gitignore` — they are regenerated automatically by `npm install`.

## Notes

- Voice feedback (`pyttsx3`) is disabled by default and degrades gracefully if system audio is unavailable.
- Confidence threshold for detections: 55% (set in `backend/detector.py`).
- `frontend/.env.example` documents the `VITE_API_URL` variable for local overrides.

## User preferences

_(none yet)_

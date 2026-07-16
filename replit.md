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

## Notes

- The YOLOv8m model (`yolov8m.pt`, ~50 MB) is downloaded automatically on first backend startup.
- Voice feedback is disabled by default and requires system audio — it degrades gracefully on Replit.
- Confidence threshold for detections is 55% (set in `backend/detector.py`).

## User preferences

_(none yet)_

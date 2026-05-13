from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

from detector import detector
from voice import voice

app = FastAPI(title="NeuroVision AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class VoiceConfig(BaseModel):
    enabled: bool


@app.on_event("startup")
async def startup_event():
    print("[NeuroVision] Server starting — pre-loading model...")
    detector.load_model()
    print("[NeuroVision] Ready.")


@app.get("/status")
async def status():
    return {
        "online": True,
        "model_loaded": detector.model is not None,
        "voice_enabled": voice.enabled,
    }


@app.post("/detect")
async def detect_frame(file: UploadFile = File(...)):
    contents = await file.read()
    if not contents:
        raise HTTPException(status_code=400, detail="Empty file")
    result = detector.infer_frame(contents)
    if voice.enabled:
        for d in result.get("detections", []):
            voice.announce(d["label"])
    return result


@app.get("/objects")
async def get_objects():
    return {"detections": []}


@app.post("/voice")
async def set_voice(config: VoiceConfig):
    voice.set_enabled(config.enabled)
    return {"voice_enabled": voice.enabled}


if __name__ == "__main__":
    uvicorn.run("main:app", host="localhost", port=8000, reload=False)

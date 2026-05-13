import cv2
import numpy as np
import base64
from typing import Optional
from ultralytics import YOLO

TARGET_CLASSES = {
    0: "person",
    39: "bottle",
    41: "cup",
    56: "chair",
    62: "remote",
    63: "laptop",
    64: "mouse",
    66: "keyboard",
    67: "phone",
    73: "book",
    24: "bag",
    76: "scissors",
}

CONFIDENCE_THRESHOLD = 0.55


class ObjectDetector:
    def __init__(self):
        self.model: Optional[YOLO] = None

    def load_model(self):
        if self.model is None:
            print("[NeuroVision] Loading YOLOv8m model...")
            self.model = YOLO("yolov8m.pt")
            print("[NeuroVision] Model loaded.")

    def infer_frame(self, image_bytes: bytes) -> dict:
        self.load_model()

        nparr = np.frombuffer(image_bytes, np.uint8)
        frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if frame is None:
            return {"detections": [], "error": "Could not decode image"}

        h, w = frame.shape[:2]
        results = self.model(frame, conf=CONFIDENCE_THRESHOLD, verbose=False)[0]

        detections = []
        for box in results.boxes:
            cls_id = int(box.cls[0])
            if cls_id not in TARGET_CLASSES:
                continue
            conf = float(box.conf[0])
            x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
            label = TARGET_CLASSES[cls_id]
            detections.append({
                "id": cls_id,
                "label": label,
                "confidence": round(conf * 100, 1),
                "bbox": {
                    "x": x1,
                    "y": y1,
                    "w": x2 - x1,
                    "h": y2 - y1,
                    "x2": x2,
                    "y2": y2,
                },
                "frame_w": w,
                "frame_h": h,
            })

        return {"detections": detections}


detector = ObjectDetector()

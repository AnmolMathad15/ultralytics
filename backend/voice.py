import threading
import time
from typing import Set

try:
    import pyttsx3
    TTS_AVAILABLE = True
except Exception:
    TTS_AVAILABLE = False


class VoiceFeedback:
    def __init__(self):
        self.enabled = False
        self._cooldowns: dict = {}
        self._cooldown_seconds = 8
        self._engine = None
        self._lock = threading.Lock()
        self._queue: list = []
        self._thread = threading.Thread(target=self._worker, daemon=True)
        self._thread.start()

    def _get_engine(self):
        if not TTS_AVAILABLE:
            return None
        try:
            engine = pyttsx3.init()
            engine.setProperty("rate", 165)
            engine.setProperty("volume", 0.9)
            return engine
        except Exception:
            return None

    def _worker(self):
        engine = self._get_engine()
        while True:
            if self.enabled and self._queue:
                with self._lock:
                    text = self._queue.pop(0) if self._queue else None
                if text and engine:
                    try:
                        engine.say(text)
                        engine.runAndWait()
                    except Exception:
                        pass
            time.sleep(0.1)

    def announce(self, label: str):
        if not self.enabled:
            return
        now = time.time()
        last = self._cooldowns.get(label, 0)
        if now - last < self._cooldown_seconds:
            return
        self._cooldowns[label] = now
        text = f"{label} detected"
        with self._lock:
            if text not in self._queue:
                self._queue.append(text)

    def set_enabled(self, enabled: bool):
        self.enabled = enabled


voice = VoiceFeedback()

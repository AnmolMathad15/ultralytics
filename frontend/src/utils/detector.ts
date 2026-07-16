import * as ort from 'onnxruntime-web'
import { Detection } from './api'

// WASM binaries are output to the dist root (no hash) by vite.config.ts
// so they're served locally — no CDN dependency needed.
ort.env.wasm.wasmPaths = '/'
ort.env.wasm.numThreads = 1   // single-thread: no COOP/COEP headers needed

const MODEL_URL = '/models/yolov8n.onnx'
const INPUT_SIZE = 640
const CONF_THRESHOLD = 0.45
const IOU_THRESHOLD = 0.45

// Mirror the same target classes as backend/detector.py
const TARGET_CLASSES: Record<number, string> = {
  0:  'person',
  24: 'bag',
  39: 'bottle',
  41: 'cup',
  56: 'chair',
  62: 'remote',
  63: 'laptop',
  64: 'mouse',
  66: 'keyboard',
  67: 'phone',
  73: 'book',
  76: 'scissors',
}

// Singleton session promise — created once, reused across all infer() calls
let _sessionPromise: Promise<ort.InferenceSession> | null = null

export function loadModel(): Promise<ort.InferenceSession> {
  if (!_sessionPromise) {
    _sessionPromise = ort.InferenceSession.create(MODEL_URL, {
      executionProviders: ['wasm'],
    })
  }
  return _sessionPromise
}

export async function isModelReady(): Promise<boolean> {
  try {
    await loadModel()
    return true
  } catch {
    return false
  }
}

// ── Preprocessing ────────────────────────────────────────────────────────────

/** Letterbox-resize image into a square INPUT_SIZE canvas (gray fill).
 *  Returns CHW float32 tensor data + the scale/padding used to reverse-project. */
function letterbox(
  bitmap: ImageBitmap,
  targetSize: number,
): { data: Float32Array; scale: number; padX: number; padY: number } {
  const { width: srcW, height: srcH } = bitmap
  const scale = Math.min(targetSize / srcW, targetSize / srcH)
  const newW = Math.round(srcW * scale)
  const newH = Math.round(srcH * scale)
  const padX = (targetSize - newW) / 2
  const padY = (targetSize - newH) / 2

  const canvas = new OffscreenCanvas(targetSize, targetSize)
  const ctx = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D
  // Gray fill (114 = standard YOLO letterbox colour)
  ctx.fillStyle = 'rgb(114,114,114)'
  ctx.fillRect(0, 0, targetSize, targetSize)
  ctx.drawImage(bitmap, padX, padY, newW, newH)

  const { data } = ctx.getImageData(0, 0, targetSize, targetSize)
  const n = targetSize * targetSize
  const float32 = new Float32Array(3 * n)
  for (let i = 0; i < n; i++) {
    float32[i]           = data[i * 4]     / 255  // R
    float32[n + i]       = data[i * 4 + 1] / 255  // G
    float32[2 * n + i]   = data[i * 4 + 2] / 255  // B
  }
  return { data: float32, scale, padX, padY }
}

// ── NMS ──────────────────────────────────────────────────────────────────────

function iou(a: number[], b: number[]): number {
  const x1 = Math.max(a[0], b[0]), y1 = Math.max(a[1], b[1])
  const x2 = Math.min(a[2], b[2]), y2 = Math.min(a[3], b[3])
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1)
  if (inter === 0) return 0
  const aA = (a[2] - a[0]) * (a[3] - a[1])
  const bA = (b[2] - b[0]) * (b[3] - b[1])
  return inter / (aA + bA - inter)
}

function nms(boxes: number[][], scores: number[], iouThreshold: number): number[] {
  const order = scores
    .map((s, i) => ({ s, i }))
    .sort((a, b) => b.s - a.s)
  const suppressed = new Set<number>()
  const keep: number[] = []
  for (const { i } of order) {
    if (suppressed.has(i)) continue
    keep.push(i)
    for (const { i: j } of order) {
      if (j === i || suppressed.has(j)) continue
      if (iou(boxes[i], boxes[j]) > iouThreshold) suppressed.add(j)
    }
  }
  return keep
}

// ── Inference ─────────────────────────────────────────────────────────────────

export async function infer(blob: Blob): Promise<Detection[]> {
  const session = await loadModel()

  const bitmap = await createImageBitmap(blob)
  const origW = bitmap.width
  const origH = bitmap.height
  const { data, scale, padX, padY } = letterbox(bitmap, INPUT_SIZE)
  bitmap.close()

  const tensor = new ort.Tensor('float32', data, [1, 3, INPUT_SIZE, INPUT_SIZE])
  const results = await session.run({ images: tensor })

  // Output shape: [1, 84, 8400]  — layout: [channel * 8400 + pred_idx]
  const outputName = Object.keys(results)[0]
  const raw = results[outputName].data as Float32Array
  const N = 8400

  // Collect candidates
  interface Candidate { classId: number; conf: number; box: number[] }
  const candidates: Candidate[] = []

  for (let i = 0; i < N; i++) {
    const cx = raw[0 * N + i]
    const cy = raw[1 * N + i]
    const w  = raw[2 * N + i]
    const h  = raw[3 * N + i]

    let maxConf = 0, maxCls = -1
    for (let c = 0; c < 80; c++) {
      const s = raw[(4 + c) * N + i]
      if (s > maxConf) { maxConf = s; maxCls = c }
    }
    if (maxConf < CONF_THRESHOLD) continue
    if (!(maxCls in TARGET_CLASSES)) continue

    candidates.push({
      classId: maxCls,
      conf: maxConf,
      box: [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2],
    })
  }

  if (candidates.length === 0) return []

  // NMS per class, then map back to original image coordinates
  const detections: Detection[] = []
  const seenClasses = [...new Set(candidates.map((c) => c.classId))]

  for (const cls of seenClasses) {
    const group = candidates.filter((c) => c.classId === cls)
    const kept = nms(group.map((g) => g.box), group.map((g) => g.conf), IOU_THRESHOLD)

    for (const idx of kept) {
      const { box, conf } = group[idx]
      const x1 = Math.max(0,     (box[0] - padX) / scale)
      const y1 = Math.max(0,     (box[1] - padY) / scale)
      const x2 = Math.min(origW, (box[2] - padX) / scale)
      const y2 = Math.min(origH, (box[3] - padY) / scale)

      detections.push({
        id: cls,
        label: TARGET_CLASSES[cls],
        confidence: Math.round(conf * 1000) / 10,
        bbox: {
          x: Math.round(x1), y: Math.round(y1),
          w: Math.round(x2 - x1), h: Math.round(y2 - y1),
          x2: Math.round(x2), y2: Math.round(y2),
        },
        frame_w: origW,
        frame_h: origH,
      })
    }
  }

  return detections
}

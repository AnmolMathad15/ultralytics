import { useState, useEffect, useRef, useCallback } from 'react'
import { Detection } from '../utils/api'
import { loadModel, infer } from '../utils/detector'

interface DetectionState {
  detections: Detection[]
  fps: number
  isRunning: boolean
  isLoading: boolean
  error: string | null
  modelReady: boolean
  inferenceMs: number
}

export function useDetection(
  captureFrame: () => Promise<Blob | null>,
  webcamActive: boolean,
) {
  const [state, setState] = useState<DetectionState>({
    detections: [],
    fps: 0,
    isRunning: false,
    isLoading: false,
    error: null,
    modelReady: false,
    inferenceMs: 0,
  })

  const runningRef      = useRef(false)
  const webcamActiveRef = useRef(webcamActive)
  const frameCountRef   = useRef(0)
  const fpsTimerRef     = useRef(Date.now())
  const mountedRef      = useRef(true)
  const fpsRef          = useRef(0)

  useEffect(() => { webcamActiveRef.current = webcamActive }, [webcamActive])
  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  // Pre-load the ONNX model in the background on mount
  useEffect(() => {
    let cancelled = false
    setState((p) => ({ ...p, isLoading: true }))
    loadModel()
      .then(() => {
        if (!cancelled && mountedRef.current) {
          setState((p) => ({ ...p, modelReady: true, isLoading: false, error: null }))
        }
      })
      .catch((err) => {
        if (!cancelled && mountedRef.current) {
          setState((p) => ({
            ...p,
            modelReady: false,
            isLoading: false,
            error: `Failed to load model: ${err?.message ?? err}`,
          }))
        }
      })
    return () => { cancelled = true }
  }, [])

  const inferenceLoop = useCallback(async () => {
    while (runningRef.current) {
      if (!webcamActiveRef.current) { await sleep(100); continue }

      const t0 = performance.now()
      try {
        const blob = await captureFrame()
        if (!blob) { await sleep(100); continue }

        const detections = await infer(blob)
        const ms = Math.round(performance.now() - t0)

        frameCountRef.current++
        const now     = Date.now()
        const elapsed = (now - fpsTimerRef.current) / 1000
        if (elapsed >= 1) {
          fpsRef.current      = Math.round(frameCountRef.current / elapsed)
          frameCountRef.current = 0
          fpsTimerRef.current = now
        }

        if (mountedRef.current) {
          setState((p) => ({
            ...p,
            detections,
            fps: fpsRef.current,
            inferenceMs: ms,
          }))
        }
      } catch {
        await sleep(500)
      }
    }
  }, [captureFrame])

  const start = useCallback(async () => {
    if (runningRef.current) return
    runningRef.current = true
    setState((p) => ({ ...p, isRunning: true, error: null }))
    inferenceLoop()
  }, [inferenceLoop])

  const stop = useCallback(() => {
    runningRef.current = false
    setState((p) => ({ ...p, isRunning: false, detections: [], fps: 0 }))
  }, [])

  useEffect(() => {
    if (!webcamActive && runningRef.current) stop()
  }, [webcamActive, stop])

  return { ...state, start, stop }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

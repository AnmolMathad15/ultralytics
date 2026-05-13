import { useState, useEffect, useRef, useCallback } from 'react'
import { Detection, sendFrame, getStatus } from '../utils/api'

interface DetectionState {
  detections: Detection[]
  fps: number
  isRunning: boolean
  isLoading: boolean
  error: string | null
  backendOnline: boolean
  inferenceMs: number
}

export function useDetection(
  captureFrame: () => Promise<Blob | null>,
  webcamActive: boolean
) {
  const [state, setState] = useState<DetectionState>({
    detections: [],
    fps: 0,
    isRunning: false,
    isLoading: false,
    error: null,
    backendOnline: false,
    inferenceMs: 0,
  })

  const runningRef = useRef(false)
  const webcamActiveRef = useRef(webcamActive)
  const frameCountRef = useRef(0)
  const fpsTimerRef = useRef(Date.now())
  const mountedRef = useRef(true)
  const fpsRef = useRef(0)

  useEffect(() => {
    webcamActiveRef.current = webcamActive
  }, [webcamActive])

  const checkBackend = useCallback(async () => {
    try {
      const res = await getStatus()
      if (mountedRef.current) {
        setState((prev) => ({ ...prev, backendOnline: res.data.online, error: null }))
      }
    } catch {
      if (mountedRef.current) {
        setState((prev) => ({
          ...prev,
          backendOnline: false,
          error: 'Backend offline — start the Python server.',
        }))
      }
    }
  }, [])

  useEffect(() => {
    checkBackend()
    const t = setInterval(checkBackend, 4000)
    return () => clearInterval(t)
  }, [checkBackend])

  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  const inferenceLoop = useCallback(async () => {
    while (runningRef.current) {
      if (!webcamActiveRef.current) {
        await sleep(100)
        continue
      }

      const t0 = performance.now()
      try {
        const blob = await captureFrame()
        if (!blob) { await sleep(100); continue }

        const result = await sendFrame(blob)
        const ms = Math.round(performance.now() - t0)

        frameCountRef.current++
        const now = Date.now()
        const elapsed = (now - fpsTimerRef.current) / 1000
        if (elapsed >= 1) {
          fpsRef.current = Math.round(frameCountRef.current / elapsed)
          frameCountRef.current = 0
          fpsTimerRef.current = now
        }

        if (mountedRef.current) {
          setState((prev) => ({
            ...prev,
            detections: result.detections ?? [],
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
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    runningRef.current = true
    setState((prev) => ({ ...prev, isRunning: true, isLoading: false }))
    inferenceLoop()
  }, [inferenceLoop])

  const stop = useCallback(() => {
    runningRef.current = false
    setState((prev) => ({ ...prev, isRunning: false, detections: [], fps: 0 }))
  }, [])

  useEffect(() => {
    if (!webcamActive && runningRef.current) {
      stop()
    }
  }, [webcamActive, stop])

  return { ...state, start, stop }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

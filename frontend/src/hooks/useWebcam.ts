import { useState, useRef, useCallback, useEffect } from 'react'

export interface WebcamState {
  isActive: boolean
  error: string | null
  hasPermission: boolean | null
}

export function useWebcam(videoRef: React.RefObject<HTMLVideoElement>) {
  const [state, setState] = useState<WebcamState>({
    isActive: false,
    error: null,
    hasPermission: null,
  })
  const streamRef = useRef<MediaStream | null>(null)

  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setState({ isActive: true, error: null, hasPermission: true })
    } catch (err: any) {
      const msg =
        err.name === 'NotAllowedError'
          ? 'Camera permission denied. Please allow camera access and try again.'
          : err.name === 'NotFoundError'
          ? 'No camera found on this device.'
          : `Camera error: ${err.message}`
      setState({ isActive: false, error: msg, hasPermission: false })
    }
  }, [videoRef])

  const stop = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setState({ isActive: false, error: null, hasPermission: null })
  }, [videoRef])

  const captureFrame = useCallback((quality = 0.7): Promise<Blob | null> => {
    return new Promise((resolve) => {
      const video = videoRef.current
      if (!video || !streamRef.current) return resolve(null)
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth || 640
      canvas.height = video.videoHeight || 480
      const ctx = canvas.getContext('2d')
      if (!ctx) return resolve(null)
      ctx.drawImage(video, 0, 0)
      canvas.toBlob((blob) => resolve(blob), 'image/jpeg', quality)
    })
  }, [videoRef])

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
      }
    }
  }, [])

  return { ...state, start, stop, captureFrame }
}

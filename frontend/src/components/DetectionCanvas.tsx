import { useEffect, useRef } from 'react'
import { Detection } from '../utils/api'

interface Props {
  detections: Detection[]
  videoWidth: number
  videoHeight: number
  className?: string
}

const LABEL_COLORS: Record<string, string> = {
  person: '#00BFFF',
  laptop: '#38BDF8',
  phone: '#14B8A6',
  mouse: '#60A5FA',
  keyboard: '#818CF8',
  bottle: '#34D399',
  cup: '#FBBF24',
  book: '#F472B6',
  chair: '#A78BFA',
  bag: '#FB923C',
  scissors: '#F87171',
}

function getColor(label: string) {
  return LABEL_COLORS[label] ?? '#00BFFF'
}

export default function DetectionCanvas({ detections, videoWidth, videoHeight, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame = 0
    const draw = (ts: number) => {
      timeRef.current = ts
      frame++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (!videoWidth || !videoHeight) {
        animRef.current = requestAnimationFrame(draw)
        return
      }

      const scaleX = canvas.width / videoWidth
      const scaleY = canvas.height / videoHeight

      detections.forEach((det) => {
        const { x, y, w, h } = det.bbox
        const sx = x * scaleX
        const sy = y * scaleY
        const sw = w * scaleX
        const sh = h * scaleY

        const color = getColor(det.label)
        const pulse = 0.7 + 0.3 * Math.sin(ts / 400 + det.id)
        const alpha = Math.round(pulse * 255).toString(16).padStart(2, '0')

        ctx.strokeStyle = color + alpha
        ctx.lineWidth = 2
        ctx.shadowBlur = 12
        ctx.shadowColor = color
        ctx.strokeRect(sx, sy, sw, sh)

        ctx.shadowBlur = 0
        const cSize = 10
        ctx.lineWidth = 3
        ctx.strokeStyle = color

        const corners = [
          [sx, sy, sx + cSize, sy, sx, sy + cSize],
          [sx + sw - cSize, sy, sx + sw, sy, sx + sw, sy + cSize],
          [sx, sy + sh - cSize, sx, sy + sh, sx + cSize, sy + sh],
          [sx + sw - cSize, sy + sh, sx + sw, sy + sh, sx + sw, sy + sh - cSize],
        ]
        corners.forEach(([x1, y1, x2, y2, x3, y3]) => {
          ctx.beginPath()
          ctx.moveTo(x1, y1)
          ctx.lineTo(x2, y2)
          ctx.lineTo(x3, y3)
          ctx.stroke()
        })

        const label = `${det.label}  ${det.confidence}%`
        const padding = 5
        const fontSize = 11
        ctx.font = `bold ${fontSize}px monospace`
        const tw = ctx.measureText(label).width

        ctx.fillStyle = color + 'DD'
        ctx.shadowBlur = 8
        ctx.shadowColor = color
        ctx.fillRect(sx, sy - fontSize - padding * 2, tw + padding * 2, fontSize + padding * 2)

        ctx.shadowBlur = 0
        ctx.fillStyle = '#000000EE'
        ctx.fillText(label, sx + padding, sy - padding)
      })

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animRef.current)
  }, [detections, videoWidth, videoHeight])

  return (
    <canvas
      ref={canvasRef}
      width={videoWidth || 640}
      height={videoHeight || 480}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ zIndex: 10 }}
    />
  )
}

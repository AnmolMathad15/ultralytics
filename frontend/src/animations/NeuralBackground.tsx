import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  pulseOffset: number
  pulseSpeed: number
  layer: number
}

interface Connection {
  a: number
  b: number
}

const COLORS = {
  node: '#00BFFF',
  nodeDim: '#1a6fa8',
  line: '#00BFFF',
  burst: '#00BFFF',
}

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let t = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight * 3
    }
    resize()
    window.addEventListener('resize', resize)

    const W = () => canvas.width
    const H = () => canvas.height

    // Create neural nodes distributed across the full page
    const NODE_COUNT = 90
    const nodes: Node[] = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 3 + 1.5,
      opacity: Math.random() * 0.5 + 0.3,
      pulseOffset: Math.random() * Math.PI * 2,
      pulseSpeed: 0.01 + Math.random() * 0.02,
      layer: Math.floor(Math.random() * 3), // 0=deep, 1=mid, 2=close
    }))

    // Central "burst" nodes — brighter, larger, in the hero area
    const BURST_COUNT = 6
    for (let i = 0; i < BURST_COUNT; i++) {
      const angle = (i / BURST_COUNT) * Math.PI * 2
      const dist = 80 + Math.random() * 140
      nodes.push({
        x: W() / 2 + Math.cos(angle) * dist,
        y: H() * 0.18 + Math.sin(angle) * dist * 0.5,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        radius: 3 + Math.random() * 2,
        opacity: 0.7 + Math.random() * 0.3,
        pulseOffset: angle,
        pulseSpeed: 0.015 + Math.random() * 0.015,
        layer: 2,
      })
    }

    const CONNECTION_DIST = 180
    const CONNECTION_DIST_SQ = CONNECTION_DIST * CONNECTION_DIST

    const draw = () => {
      t++
      ctx.clearRect(0, 0, W(), H())

      // --- Radial energy burst at hero center ---
      const bx = W() / 2
      const by = H() * 0.18
      const burstRadius = 300 + 50 * Math.sin(t * 0.018)

      const radGrad = ctx.createRadialGradient(bx, by, 0, bx, by, burstRadius)
      radGrad.addColorStop(0, 'rgba(0,191,255,0.07)')
      radGrad.addColorStop(0.4, 'rgba(0,100,200,0.04)')
      radGrad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = radGrad
      ctx.beginPath()
      ctx.arc(bx, by, burstRadius, 0, Math.PI * 2)
      ctx.fill()

      // Secondary soft energy bloom
      const bloom = ctx.createRadialGradient(bx, by, 0, bx, by, 160)
      bloom.addColorStop(0, 'rgba(0,191,255,0.05)')
      bloom.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = bloom
      ctx.beginPath()
      ctx.arc(bx, by, 160, 0, Math.PI * 2)
      ctx.fill()

      // --- Update node positions ---
      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy
        if (node.x < -50) node.x = W() + 50
        if (node.x > W() + 50) node.x = -50
        if (node.y < -50) node.y = H() + 50
        if (node.y > H() + 50) node.y = -50
      }

      // --- Draw connections ---
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy

          if (distSq < CONNECTION_DIST_SQ) {
            const dist = Math.sqrt(distSq)
            const proximity = 1 - dist / CONNECTION_DIST
            const layerFactor = (a.layer + b.layer) / 4 + 0.25

            // Base opacity driven by proximity and layer
            const lineOpacity = proximity * proximity * layerFactor * 0.55

            // Electric pulse traveling along the line
            const pulse = 0.5 + 0.5 * Math.sin(t * 0.04 + i * 0.7 + j * 0.3)

            ctx.save()
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)

            // Glow pass
            ctx.shadowBlur = 6 * pulse * layerFactor
            ctx.shadowColor = COLORS.line
            ctx.strokeStyle = `rgba(0,191,255,${lineOpacity * (0.6 + 0.4 * pulse)})`
            ctx.lineWidth = 0.6 + proximity * 0.8
            ctx.stroke()
            ctx.restore()
          }
        }
      }

      // --- Draw nodes ---
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        const pulse = 0.7 + 0.3 * Math.sin(t * node.pulseSpeed + node.pulseOffset)
        const r = node.radius * (0.85 + 0.15 * pulse)
        const alpha = node.opacity * pulse

        ctx.save()

        // Outer glow halo
        const halo = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 5)
        halo.addColorStop(0, `rgba(0,191,255,${alpha * 0.5})`)
        halo.addColorStop(0.4, `rgba(0,150,220,${alpha * 0.2})`)
        halo.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(node.x, node.y, r * 5, 0, Math.PI * 2)
        ctx.fill()

        // Core dot
        ctx.shadowBlur = 10 * pulse
        ctx.shadowColor = COLORS.node
        ctx.fillStyle = `rgba(0,191,255,${alpha})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2)
        ctx.fill()

        // Bright center
        ctx.fillStyle = `rgba(180,240,255,${alpha * 0.8})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, r * 0.35, 0, Math.PI * 2)
        ctx.fill()

        ctx.restore()
      }

      // --- Radiating neural arms from hero center ---
      const armCount = 12
      for (let i = 0; i < armCount; i++) {
        const angle = (i / armCount) * Math.PI * 2 + t * 0.002
        const armLen = 120 + 60 * Math.sin(t * 0.01 + i)
        const segments = 4
        ctx.save()

        let cx = bx
        let cy = by
        const spreadAngle = angle + (Math.sin(t * 0.015 + i * 1.3) * Math.PI) / 8

        ctx.beginPath()
        ctx.moveTo(cx, cy)

        for (let s = 0; s < segments; s++) {
          const segLen = (armLen / segments) * (1 - s * 0.15)
          const jitter = ((Math.sin(t * 0.02 + i + s * 2.1) * Math.PI) / 12) * (s + 1)
          const segAngle = spreadAngle + jitter
          cx += Math.cos(segAngle) * segLen
          cy += Math.sin(segAngle) * segLen
          ctx.lineTo(cx, cy)
        }

        const armPulse = 0.5 + 0.5 * Math.sin(t * 0.03 + i * 0.8)
        ctx.shadowBlur = 8 * armPulse
        ctx.shadowColor = COLORS.burst
        ctx.strokeStyle = `rgba(0,191,255,${0.12 * armPulse})`
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.restore()
      }

      // --- Bokeh / soft orbs ---
      const orbs = [
        { x: W() * 0.1, y: H() * 0.05, r: 60 },
        { x: W() * 0.88, y: H() * 0.08, r: 45 },
        { x: W() * 0.25, y: H() * 0.32, r: 35 },
        { x: W() * 0.78, y: H() * 0.28, r: 50 },
        { x: W() * 0.5, y: H() * 0.55, r: 40 },
        { x: W() * 0.15, y: H() * 0.65, r: 30 },
        { x: W() * 0.85, y: H() * 0.72, r: 38 },
      ]

      for (const orb of orbs) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.008 + orb.r)
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r * (1 + 0.3 * pulse))
        g.addColorStop(0, `rgba(0,191,255,${0.06 * pulse})`)
        g.addColorStop(0.5, `rgba(0,100,180,${0.03 * pulse})`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.r * (1 + 0.3 * pulse), 0, Math.PI * 2)
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  )
}

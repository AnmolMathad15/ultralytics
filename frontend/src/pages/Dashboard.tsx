import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Play, Square, Mic, MicOff, ArrowLeft, Activity, Cpu, Camera, Zap, Loader } from 'lucide-react'
import { useWebcam } from '../hooks/useWebcam'
import { useDetection } from '../hooks/useDetection'
import { useVoice } from '../hooks/useVoice'
import DetectionCard from '../components/DetectionCard'
import GlassCard from '../components/GlassCard'
import Waveform from '../animations/Waveform'
import ParticleField from '../animations/particles'
import NeuralSpinner from '../animations/NeuralSpinner'
import DetectionCanvas from '../components/DetectionCanvas'

const LOG_INIT = [
  'NeuroVision AI initializing...',
  'Loading YOLOv8n model (browser)...',
  'Confidence threshold: 45%',
  'NMS filtering enabled',
  'Awaiting camera stream...',
]

export default function Dashboard() {
  const navigate = useNavigate()
  const videoRef = useRef<HTMLVideoElement>(null)
  const logsRef = useRef<HTMLDivElement>(null)

  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [logs, setLogs] = useState<string[]>([])
  const [videoDims, setVideoDims] = useState({ w: 640, h: 480 })

  const addLog = useCallback((msg: string) => {
    const ts = new Date().toLocaleTimeString()
    setLogs((prev) => [...prev.slice(-60), `[${ts}] ${msg}`])
  }, [])

  const webcam = useWebcam(videoRef)
  const { detections, fps, isRunning, isLoading, error, modelReady, inferenceMs, start, stop } =
    useDetection(webcam.captureFrame, webcam.isActive)
  const voice = useVoice(voiceEnabled)

  const handleToggle = useCallback(async () => {
    if (isRunning) {
      stop()
      webcam.stop()
      addLog('Detection stopped.')
    } else {
      addLog('Starting camera...')
      try {
        await webcam.start()
        addLog('Camera connected.')
        start()
        addLog('Detection running.')
      } catch {
        addLog('⚠ Failed to start camera.')
      }
    }
  }, [isRunning, stop, start, webcam, addLog])

  const toggleVoice = () => {
    const next = !voiceEnabled
    setVoiceEnabled(next)
    if (!next) voice.cancel()
    addLog(`Voice feedback ${next ? 'enabled' : 'disabled'}.`)
  }

  useEffect(() => {
    LOG_INIT.forEach((msg, i) =>
      setTimeout(() => addLog(msg), i * 300)
    )
  }, [])

  useEffect(() => {
    if (webcam.error) addLog(`⚠ ${webcam.error}`)
  }, [webcam.error])

  useEffect(() => {
    if (error) addLog(`⚠ ${error}`)
  }, [error])

  useEffect(() => {
    if (detections.length > 0) {
      detections.slice(0, 3).forEach((d) => {
        addLog(`Detected: ${d.label} (${d.confidence}%) — ${inferenceMs}ms`)
        voice.announce(d.label)
      })
    }
  }, [detections.length, inferenceMs])

  useEffect(() => {
    if (logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight
    }
  }, [logs])

  const onVideoReady = () => {
    const v = videoRef.current
    if (v) setVideoDims({ w: v.videoWidth || 640, h: v.videoHeight || 480 })
  }

  const canStart = modelReady && !isLoading
  const btnRunning = isRunning && webcam.isActive

  return (
    <div className="min-h-screen bg-[#050816] relative overflow-hidden">
      <ParticleField />
      <div className="neural-grid absolute inset-0 pointer-events-none z-[1]" />
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,191,255,0.06), transparent 60%)' }}
      />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass border-b border-[#00BFFF18] px-6 h-14 flex items-center gap-4 flex-shrink-0"
        >
          <button
            onClick={() => { webcam.stop(); navigate('/') }}
            className="flex items-center gap-2 text-slate-400 hover:text-[#00BFFF] transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <div className="h-4 w-px bg-[#00BFFF22]" />

          <div className="flex items-center gap-2">
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
              <Cpu className="w-4 h-4 text-[#00BFFF]" />
            </motion.div>
            <span className="font-bold text-sm text-white">
              NeuroVision <span className="text-[#00BFFF]">Dashboard</span>
            </span>
          </div>

          <div className="ml-auto flex items-center gap-4">
            {/* Model status */}
            <div className="flex items-center gap-1.5">
              {modelReady
                ? <Zap className="w-3.5 h-3.5 text-green-400" />
                : <Loader className="w-3.5 h-3.5 text-yellow-400 animate-spin" />}
              <span className={`text-xs font-mono ${modelReady ? 'text-green-400' : 'text-yellow-400'}`}>
                {modelReady ? 'AI Model Ready' : 'Loading Model…'}
              </span>
            </div>

            {/* FPS */}
            {isRunning && (
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#14B8A6]">
                <Activity className="w-3.5 h-3.5" />
                {fps} FPS · {inferenceMs}ms
              </div>
            )}

            {/* Voice toggle */}
            <motion.button
              onClick={toggleVoice}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                voiceEnabled
                  ? 'bg-[#14B8A6]22 border-[#14B8A6] text-[#14B8A6]'
                  : 'border-[#00BFFF33] text-slate-400'
              }`}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            >
              {voiceEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
              Voice {voiceEnabled ? 'ON' : 'OFF'}
            </motion.button>
          </div>
        </motion.header>

        {/* Main Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4 p-4 overflow-hidden">

          {/* LEFT — Camera */}
          <div className="flex flex-col gap-4">
            <GlassCard className="flex-1 flex flex-col min-h-0" glow>
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#00BFFF]" />
                  <span className="text-sm font-semibold text-white">Live Camera Feed</span>
                </div>
                <div className="flex items-center gap-3">
                  {webcam.isActive && (
                    <motion.span
                      className="text-xs text-red-400 font-mono flex items-center gap-1"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      ● LIVE
                    </motion.span>
                  )}
                  <span className="text-xs text-slate-500 font-mono">
                    {detections.length} object{detections.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {/* Video container */}
              <div className="relative flex-1 rounded-lg overflow-hidden bg-black/50 border border-[#00BFFF22] min-h-[280px]">
                {/* Hidden video element for webcam */}
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  playsInline
                  muted
                  onLoadedMetadata={onVideoReady}
                  style={{ display: webcam.isActive ? 'block' : 'none' }}
                />

                {/* Detection bounding boxes canvas */}
                {webcam.isActive && (
                  <DetectionCanvas
                    detections={detections}
                    videoWidth={videoDims.w}
                    videoHeight={videoDims.h}
                  />
                )}

                {/* Idle / loading overlay */}
                <AnimatePresence>
                  {!webcam.isActive && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-4"
                    >
                      {isLoading ? (
                        <>
                          <NeuralSpinner size={110} />
                          <p className="text-[#00BFFF] text-sm font-mono animate-pulse">
                            Loading YOLOv8m…
                          </p>
                        </>
                      ) : (
                        <>
                          <NeuralSpinner size={110} />
                          <p className="text-slate-400 text-sm font-mono text-center px-4">
                            {!modelReady
                              ? 'Loading YOLOv8n model in browser…'
                              : webcam.error
                              ? `⚠ ${webcam.error}`
                              : 'Press Start Detection to activate camera'}
                          </p>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Corner HUD brackets */}
                {(['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'] as const).map((pos, i) => (
                  <div
                    key={i}
                    className={`absolute ${pos} w-5 h-5 border-[#00BFFF] opacity-50`}
                    style={{
                      borderTopWidth: i < 2 ? 2 : 0,
                      borderBottomWidth: i >= 2 ? 2 : 0,
                      borderLeftWidth: i % 2 === 0 ? 2 : 0,
                      borderRightWidth: i % 2 === 1 ? 2 : 0,
                    }}
                  />
                ))}

                {/* Scan line */}
                {webcam.isActive && isRunning && (
                  <motion.div
                    className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00BFFF66] to-transparent pointer-events-none"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </div>

              {/* Start / Stop button */}
              <div className="flex items-center gap-3 mt-3 flex-shrink-0">
                <motion.button
                  onClick={handleToggle}
                  disabled={isLoading || !modelReady}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all flex-1 justify-center ${
                    btnRunning
                      ? 'bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500/30'
                      : 'bg-[#00BFFF] text-black hover:bg-[#38BDF8]'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                  whileHover={canStart ? { scale: 1.02 } : {}}
                  whileTap={canStart ? { scale: 0.97 } : {}}
                  style={btnRunning ? {} : { boxShadow: canStart ? '0 0 20px #00BFFF44' : 'none' }}
                >
                  {isLoading ? (
                    <motion.div
                      className="w-4 h-4 border-2 border-black border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                  ) : btnRunning ? (
                    <Square className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  {!modelReady ? 'Loading Model…' : isLoading ? 'Initializing…' : btnRunning ? 'Stop Detection' : 'Start Detection'}
                </motion.button>
              </div>

              {webcam.error && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-400 mt-2 font-mono">
                  ⚠ {webcam.error}
                </motion.p>
              )}
            </GlassCard>

            {/* AI Pulse / Waveform */}
            <GlassCard className="py-3 flex-shrink-0">
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-500 font-mono whitespace-nowrap">AI PULSE</span>
                <div className="flex-1">
                  <Waveform active={isRunning && webcam.isActive} bars={52} color={voiceEnabled ? '#14B8A6' : '#00BFFF'} />
                </div>
                <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
                  {isRunning ? `${fps} FPS` : '—'}
                </span>
              </div>
            </GlassCard>
          </div>

          {/* RIGHT — Side panel */}
          <div className="flex flex-col gap-4 overflow-hidden">
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 flex-shrink-0">
              {[
                { label: 'Objects', value: detections.length, color: '#00BFFF' },
                { label: 'FPS', value: fps || '—', color: '#38BDF8' },
                { label: 'Latency', value: isRunning ? `${inferenceMs}ms` : '—', color: '#14B8A6' },
              ].map((s) => (
                <GlassCard key={s.label} className="text-center py-2 px-1" hover={false}>
                  <p className="text-xl font-black" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">{s.label}</p>
                </GlassCard>
              ))}
            </div>

            {/* Detected Objects */}
            <GlassCard className="flex flex-col overflow-hidden" style={{ flex: '1 1 0', minHeight: 0 }} glow>
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <span className="text-sm font-semibold text-white">Detected Objects</span>
                <motion.span
                  className="text-xs font-mono text-[#00BFFF]"
                  animate={detections.length > 0 ? { opacity: [0.6, 1, 0.6] } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  {detections.length} active
                </motion.span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-0">
                <AnimatePresence mode="popLayout">
                  {detections.length === 0 ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-36 gap-3"
                    >
                      <NeuralSpinner size={56} />
                      <p className="text-xs text-slate-500 font-mono">
                        {isRunning ? 'Scanning environment…' : 'Detection inactive'}
                      </p>
                    </motion.div>
                  ) : (
                    detections.map((det, i) => (
                      <DetectionCard key={`${det.label}-${det.id}`} detection={det} index={i} />
                    ))
                  )}
                </AnimatePresence>
              </div>
            </GlassCard>

            {/* AI Logs */}
            <GlassCard className="flex flex-col flex-shrink-0" style={{ maxHeight: 190 }}>
              <div className="flex items-center gap-2 mb-2 flex-shrink-0">
                <Activity className="w-3.5 h-3.5 text-[#00BFFF]" />
                <span className="text-xs font-semibold text-white">AI Logs</span>
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-[#00BFFF] ml-auto"
                  animate={isRunning ? { opacity: [1, 0.2, 1] } : { opacity: 0.3 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>
              <div
                ref={logsRef}
                className="overflow-y-auto space-y-0.5 font-mono text-[10px] min-h-0"
                style={{ maxHeight: 140 }}
              >
                {logs.map((log, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-[#38BDF888] leading-relaxed"
                  >
                    {log}
                  </motion.p>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}

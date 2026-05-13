import { useRef, useCallback, useEffect } from 'react'

const COOLDOWN_MS = 8000

export function useVoice(enabled: boolean) {
  const cooldowns = useRef<Map<string, number>>(new Map())
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    if (!supported) return
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [supported])

  const announce = useCallback((label: string) => {
    if (!enabled || !supported) return

    const now = Date.now()
    const last = cooldowns.current.get(label) ?? 0
    if (now - last < COOLDOWN_MS) return

    cooldowns.current.set(label, now)

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(`${label} detected`)
    utterance.rate = 1.05
    utterance.pitch = 1.0
    utterance.volume = 0.9

    const voices = window.speechSynthesis.getVoices()
    const preferred = voices.find(
      (v) => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Female'))
    )
    if (preferred) utterance.voice = preferred

    window.speechSynthesis.speak(utterance)
  }, [enabled, supported])

  const cancel = useCallback(() => {
    if (supported) window.speechSynthesis.cancel()
  }, [supported])

  return { announce, cancel, supported }
}

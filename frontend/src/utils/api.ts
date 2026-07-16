import axios from 'axios'

// In production (Vercel), set VITE_API_URL to your backend root URL,
// e.g. https://my-neurovision-backend.onrender.com
// In local dev the Vite proxy forwards /api → localhost:8000 automatically.
const BASE_URL = import.meta.env.VITE_API_URL
  ? String(import.meta.env.VITE_API_URL).replace(/\/$/, '')
  : '/api'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
})

export interface Detection {
  id: number
  label: string
  confidence: number
  bbox: { x: number; y: number; w: number; h: number; x2: number; y2: number }
  frame_w: number
  frame_h: number
}

export interface DetectResponse {
  detections: Detection[]
  error?: string
}

export interface StatusResponse {
  online: boolean
  model_loaded: boolean
  voice_enabled: boolean
}

export async function sendFrame(blob: Blob): Promise<DetectResponse> {
  const form = new FormData()
  form.append('file', blob, 'frame.jpg')
  const res = await api.post<DetectResponse>('/detect', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}

export const getStatus = (): Promise<{ data: StatusResponse }> => api.get('/status')
export const setVoice = (enabled: boolean) => api.post('/voice', { enabled })

export default api

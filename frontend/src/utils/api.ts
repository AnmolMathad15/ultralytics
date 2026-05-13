import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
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

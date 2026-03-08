import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
)

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.detail || error.message || 'An error occurred'
    return Promise.reject(new Error(message))
  }
)

// ─── Voice ───────────────────────────────────────────────────────────────────
export const sendVoiceTranscript = (transcript) =>
  api.post('/voice', { transcript })

// ─── Lessons ─────────────────────────────────────────────────────────────────
export const fetchLessons = () =>
  api.get('/lessons')

export const fetchLesson = (id) =>
  api.get(`/lessons/${id}`)

// ─── Quiz ─────────────────────────────────────────────────────────────────────
export const fetchQuiz = (lessonId) =>
  api.get(`/quiz${lessonId ? `?lesson_id=${lessonId}` : ''}`)

export const submitQuizAnswer = (questionId, answer) =>
  api.post('/quiz/answer', { question_id: questionId, answer })

// ─── Progress ────────────────────────────────────────────────────────────────
export const fetchProgress = () =>
  api.get('/progress')

// ─── Teacher Portal ──────────────────────────────────────────────────────────
export const uploadLesson = (formData) =>
  api.post('/teacher/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

export default api

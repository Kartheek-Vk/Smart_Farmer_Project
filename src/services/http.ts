import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const aiClient = axios.create({
  baseURL: import.meta.env.VITE_AI_BASE_URL ?? 'http://localhost:8000/api',
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function mockDelay<T>(data: T, message = 'OK', delay = 300) {
  await new Promise((resolve) => {
    window.setTimeout(resolve, delay)
  })

  return {
    success: true,
    message,
    data,
  }
}

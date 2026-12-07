import axios from 'axios'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
})

// Turn any axios failure into a plain Error with a readable message,
// so ViewModels never have to know about axios.
http.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'Something went wrong. Please try again.'

    if (error.code === 'ECONNABORTED') message = 'The request timed out.'
    else if (!error.response) message = 'Network error. Check your connection.'
    else if (error.response.status === 404) message = 'We could not find that.'
    else if (error.response.status >= 500) message = 'The server had a problem. Try again soon.'

    return Promise.reject(new Error(message))
  },
)
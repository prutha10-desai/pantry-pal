const DEFAULT_API_BASE = 'https://pantry-pal-xeb6.onrender.com/api'

function isLocalhostUrl(value) {
  return /^(https?:\/\/)?(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(value)
}

export function getApiBase() {
  const configured = import.meta.env.VITE_API_BASE?.trim()

  if (configured && (!import.meta.env.PROD || !isLocalhostUrl(configured))) {
    return configured.replace(/\/$/, '')
  }

  return DEFAULT_API_BASE
}

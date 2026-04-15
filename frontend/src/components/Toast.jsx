import { useEffect } from 'react'

export default function Toast({ message, type = 'info', onClose }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => onClose?.(), 2500)
    return () => clearTimeout(t)
  }, [message, onClose])

  if (!message) return null

  const styles = {
    success: 'bg-green-500/10 border-green-500/30 text-green-300',
    error: 'bg-red-500/10 border-red-500/30 text-red-300',
    info: 'bg-gray-800 border-gray-700 text-gray-200',
  }[type] || 'bg-gray-800 border-gray-700 text-gray-200'

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className={`px-4 py-3 rounded-xl border shadow-xl ${styles}`}>
        <div className="flex items-start gap-3">
          <p className="text-sm">{message}</p>
          <button
            onClick={() => onClose?.()}
            className="text-xs opacity-70 hover:opacity-100 transition"
            aria-label="Close notification"
            type="button"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}


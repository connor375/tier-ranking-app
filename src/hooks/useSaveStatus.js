import { useCallback, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient.js'

function isAuthError(error) {
  if (!error) return false
  if (error.status === 401) return true
  const code = String(error.code ?? '').toUpperCase()
  if (code === 'PGRST301') return true
  const message = String(error.message ?? '').toLowerCase()
  return message.includes('jwt') ||
    message.includes('expired token') ||
    message.includes('invalid token') ||
    message.includes('not authenticated')
}

export default function useSaveStatus() {
  const [failedWrites, setFailedWrites] = useState([])
  const failedWritesRef = useRef([])
  const navigate = useNavigate()

  const updateFailedWrites = useCallback((next) => {
    failedWritesRef.current = next
    setFailedWrites(next)
  }, [])

  const handleAuthError = useCallback(async () => {
    updateFailedWrites([])
    try {
      await supabase.auth.signOut()
    } catch {
      // Navigation still needs to occur if sign-out itself is blocked by the network.
    }
    navigate('/', { replace: true })
  }, [navigate, updateFailedWrites])

  const runSave = useCallback(async (saveFn) => {
    try {
      return await saveFn()
    } catch (error) {
      if (isAuthError(error)) {
        await handleAuthError()
        return undefined
      }
      const entry = {
        id: crypto.randomUUID(),
        retry: saveFn,
      }
      updateFailedWrites([...failedWritesRef.current, entry])
      return undefined
    }
  }, [handleAuthError, updateFailedWrites])

  const retryAll = useCallback(async () => {
    const entries = [...failedWritesRef.current]
    const remaining = []

    for (const entry of entries) {
      try {
        await entry.retry()
      } catch (error) {
        if (isAuthError(error)) {
          await handleAuthError()
          return
        }
        remaining.push(entry)
      }
    }

    const entryIds = new Set(entries.map((entry) => entry.id))
    const newlyAdded = failedWritesRef.current.filter((entry) => !entryIds.has(entry.id))
    updateFailedWrites([...newlyAdded, ...remaining])
  }, [handleAuthError, updateFailedWrites])

  const dismiss = useCallback(() => {
    updateFailedWrites([])
  }, [updateFailedWrites])

  return {
    failedCount: failedWrites.length,
    runSave,
    retryAll,
    dismiss,
  }
}

import { createContext } from 'react'
import { Outlet } from 'react-router-dom'
import Toast from '../components/ui/Toast.jsx'
import useSaveStatus from '../hooks/useSaveStatus.js'

export const SaveStatusContext = createContext(null)

export function SaveStatusProvider() {
  const saveStatus = useSaveStatus()

  return (
    <SaveStatusContext value={saveStatus}>
      <Outlet />
      <Toast
        message={saveStatus.failedCount > 0 ? "Couldn't save" : ''}
        onDismiss={saveStatus.dismiss}
        onRetry={saveStatus.retryAll}
      />
    </SaveStatusContext>
  )
}

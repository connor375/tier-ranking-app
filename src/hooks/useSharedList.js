import { useEffect, useState } from 'react'
import { fetchSharedList } from '../lib/listsApi.js'
import { buildSharedView } from '../utils/boards.js'

function useSharedList(shareId) {
  const [status, setStatus] = useState('loading')
  const [data, setData] = useState(null)

  useEffect(() => {
    let active = true
    setStatus('loading')
    setData(null)
    fetchSharedList(shareId)
      .then((raw) => {
        if (!active) return
        setData(buildSharedView(raw))
        setStatus('ready')
      })
      .catch((error) => {
        if (!active) return
        console.error(error)
        setStatus('error')
      })
    return () => { active = false }
  }, [shareId])

  return { status, data }
}

export default useSharedList

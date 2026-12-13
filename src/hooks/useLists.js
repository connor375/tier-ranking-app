import { use, useEffect, useState } from 'react'
import useAuth from './useAuth.js'
import * as listsApi from '../lib/listsApi.js'
import { trimValue } from '../utils/validation.js'
import { SaveStatusContext } from '../context/SaveStatusContext.jsx'

function useLists() {
  const { user } = useAuth()
  const { runSave } = use(SaveStatusContext)
  const [lists, setLists] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    setStatus('loading')
    listsApi.fetchLists()
      .then((rows) => {
        if (!active) return
        setLists(rows)
        setStatus('ready')
      })
      .catch((error) => {
        if (!active) return
        console.error(error)
        setStatus('error')
      })
    return () => { active = false }
  }, [])

  async function createList(title) {
    const nextTitle = trimValue(title)
    if (!nextTitle) return null
    const list = await runSave(async () => {
      const created = await listsApi.createList(nextTitle, user.id)
      setLists((current) => current.some((item) => item.id === created.id)
        ? current
        : [...current, created])
      return created
    })
    return list?.id ?? null
  }

  function renameList(id, title) {
    const nextTitle = trimValue(title)
    if (!nextTitle) return
    setLists((current) => current.map((list) => list.id === id ? { ...list, title: nextTitle } : list))
    runSave(() => listsApi.renameList(id, nextTitle))
  }

  function deleteList(id) {
    setLists((current) => current.filter((list) => list.id !== id))
    runSave(() => listsApi.deleteList(id))
  }

  return { lists, status, createList, renameList, deleteList }
}

export default useLists

import { use, useEffect, useState } from 'react'
import * as boardApi from '../lib/boardApi.js'
import * as listsApi from '../lib/listsApi.js'
import { buildBoard } from '../utils/boards.js'
import { buildItemRows, getChangedContainerIds } from '../utils/reorder.js'
import { POOL_ID } from '../utils/constants.js'
import { trimValue } from '../utils/validation.js'
import { SaveStatusContext } from '../context/SaveStatusContext.jsx'

function useTierList(listId) {
  const { runSave } = use(SaveStatusContext)
  const [status, setStatus] = useState('loading')
  const [list, setList] = useState(null)
  const [tiers, setTiers] = useState([])
  const [itemsById, setItemsById] = useState({})
  const [containers, setContainersState] = useState({ [POOL_ID]: [] })

  useEffect(() => {
    let active = true
    setStatus('loading')
    setList(null)
    boardApi.fetchBoard(listId)
      .then((row) => {
        if (!active) return
        if (!row) {
          setStatus('not-found')
          return
        }
        const board = buildBoard(row)
        setList(board.list)
        setTiers(board.tiers)
        setItemsById(board.itemsById)
        setContainersState(board.containers)
        setStatus('ready')
      })
      .catch((error) => {
        if (!active) return
        console.error(error)
        setStatus('error')
      })
    return () => { active = false }
  }, [listId])

  function setContainers(valueOrUpdater) {
    setContainersState((current) => typeof valueOrUpdater === 'function' ? valueOrUpdater(current) : valueOrUpdater)
  }

  async function persistContainers(next, prev) {
    const changed = getChangedContainerIds(prev, next)
    const rows = buildItemRows(listId, changed, next, itemsById)
    await runSave(() => boardApi.upsertItems(rows))
  }

  async function addItem(value) {
    const name = trimValue(value)
    if (!name) return
    const id = crypto.randomUUID()
    const position = containers[POOL_ID]?.length ?? 0
    setItemsById((current) => ({ ...current, [id]: { id, name } }))
    setContainersState((current) => ({
      ...current,
      [POOL_ID]: [...(current[POOL_ID] ?? []), id]
    }))
    await runSave(() => boardApi.insertItem({
      id,
      list_id: listId,
      tier_id: null,
      name,
      position,
    }))
  }

  async function updateItemName(id, value) {
    const name = trimValue(value)
    if (!name) return
    setItemsById((current) => current[id] ? { ...current, [id]: { ...current[id], name } } : current)
    await runSave(() => boardApi.updateItemName(id, name))
  }

  async function deleteItem(id) {
    const prev = containers
    const next = Object.fromEntries(Object.entries(containers).map(([containerId, itemIds]) => [
      containerId,
      itemIds.filter((itemId) => itemId !== id)
    ]))
    setItemsById((current) => {
      const copy = { ...current }
      delete copy[id]
      return copy
    })
    setContainersState(next)
    await runSave(() => boardApi.deleteItem(id))
    await persistContainers(next, prev)
  }

  async function updateTier(id, updates) {
    setTiers((current) => current.map((tier) => tier.id === id ? { ...tier, ...updates } : tier))
    await runSave(() => boardApi.updateTier(id, updates))
  }

  async function renameList(title) {
    const nextTitle = trimValue(title)
    if (!nextTitle) return
    setList((current) => current ? { ...current, title: nextTitle } : current)
    await runSave(() => listsApi.renameList(list.id, nextTitle))
  }

  async function setShared(isShared) {
    setList((current) => current ? { ...current, isShared } : current)
    await runSave(() => listsApi.setListShared(list.id, isShared))
  }

  return {
    status, list, tiers, itemsById, containers, setContainers, persistContainers,
    addItem, updateItemName, deleteItem, updateTier, renameList, setShared
  }
}

export default useTierList
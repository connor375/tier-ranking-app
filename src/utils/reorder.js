import { arrayMove } from '@dnd-kit/sortable'
import { POOL_ID } from './constants.js'

export function buildContainerMap(tiers, items) {
  const containers = {
    [POOL_ID]: [],
    ...Object.fromEntries(tiers.map((tier) => [tier.id, []])),
  }

  for (const item of items) {
    const containerId = item.tierId ?? POOL_ID
    containers[containerId]?.push(item.id)
  }

  return containers
}

export function findContainer(containers, id) {
  if (Object.hasOwn(containers, id)) return id

  return Object.keys(containers).find((containerId) => containers[containerId].includes(id)) ?? null
}

export function moveBetweenContainers(containers, activeId, fromId, toId, overId) {
  if (!containers[fromId] || !containers[toId]) return containers

  const fromItems = containers[fromId].filter((itemId) => itemId !== activeId)
  const toItems = fromId === toId ? fromItems : containers[toId].filter((itemId) => itemId !== activeId)
  const overIndex = toItems.indexOf(overId)
  const insertAt = overIndex === -1 ? toItems.length : overIndex

  if (fromId === toId) {
    return {
      ...containers,
      [fromId]: [...toItems.slice(0, insertAt), activeId, ...toItems.slice(insertAt)],
    }
  }

  return {
    ...containers,
    [fromId]: fromItems,
    [toId]: [...toItems.slice(0, insertAt), activeId, ...toItems.slice(insertAt)],
  }
}

export function reorderWithinContainer(containers, containerId, activeId, overId) {
  const items = containers[containerId]
  if (!items) return containers

  const fromIndex = items.indexOf(activeId)
  const toIndex = items.indexOf(overId)
  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) return containers

  return { ...containers, [containerId]: arrayMove(items, fromIndex, toIndex) }
}

export function getChangedContainerIds(prev, next) {
  return Object.keys({ ...prev, ...next }).filter((containerId) => {
    const prevItems = prev[containerId] ?? []
    const nextItems = next[containerId] ?? []
    return prevItems.length !== nextItems.length ||
      prevItems.some((itemId, index) => itemId !== nextItems[index])
  })
}

export function buildItemRows(listId, containerIds, containers, itemsById) {
  return containerIds.flatMap((containerId) =>
    (containers[containerId] ?? []).map((itemId, position) => ({
      id: itemId,
      list_id: listId,
      tier_id: containerId === POOL_ID ? null : containerId,
      name: itemsById[itemId]?.name,
      position
    })).filter((row) => row.name != null)
  )
}
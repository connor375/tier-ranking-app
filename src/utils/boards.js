import { POOL_ID } from './constants.js'

export function buildBoard(row) {
  const tiers = (row.tiers ?? []).slice().sort((a, b) => a.position - b.position)
  const tierIds = new Set(tiers.map((tier) => tier.id))
  const itemsById = {}
  const containers = {
    [POOL_ID]: [],
    ...Object.fromEntries(tiers.map((tier) => [tier.id, []]))
  }

  for (const item of (row.items ?? []).slice()) {
    itemsById[item.id] = { id: item.id, name: item.name }
  }

  for (const item of (row.items ?? []).slice()) {
    const containerId = item.tier_id !== null && tierIds.has(item.tier_id) ? item.tier_id : POOL_ID
    containers[containerId].push(item.id)
  }

  for (const itemIds of Object.values(containers)) {
    itemIds.sort((leftId, rightId) => {
      const left = (row.items ?? []).find((item) => item.id === leftId)
      const right = (row.items ?? []).find((item) => item.id === rightId)
      return (left?.position ?? 0) - (right?.position ?? 0)
    })
  }

  return {
    list: {
      id: row.id,
      title: row.title,
      isShared: row.is_shared,
      shareId: row.share_id
    },
    tiers: tiers.map((tier) => ({ id: tier.id, name: tier.name, color: tier.color })),
    itemsById,
    containers
  }
}

export function buildSharedView(raw) {
  if (raw == null) return null

  const tiers = (raw.tiers ?? []).slice().sort((a, b) => a.position - b.position)
  const items = (raw.items ?? []).slice().sort((a, b) => a.position - b.position)

  return {
    title: raw.title,
    ownerName: raw.owner_name ?? 'Unknown',
    tiers: tiers.map((tier) => ({
      id: tier.id,
      name: tier.name,
      color: tier.color,
      items: items
        .filter((item) => item.tier_id === tier.id)
        .sort((a, b) => a.position - b.position)
        .map((item) => ({ id: item.id, name: item.name }))
    }))
  }
}

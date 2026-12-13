import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { useRef, useState } from 'react'
import { createCollisionDetection } from '../../utils/collision.js'
import { POOL_ID } from '../../utils/constants.js'
import { findContainer, moveBetweenContainers, reorderWithinContainer } from '../../utils/reorder.js'
import ItemChip from './ItemChip.jsx'
import TierRow from './TierRow.jsx'
import UnrankedPool from './UnrankedPool.jsx'

function TierList({
  tiers,
  itemsById,
  containers,
  onDragStart,
  onDragOver,
  onDragEnd,
  onDragCancel,
  onAddItem,
  onItemClick,
  onTierClick,
  setContainers,
  persistContainers,
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  )

  function resolveItems(containerId) {
    return (containers[containerId] ?? []).map((itemId) => itemsById[itemId]).filter(Boolean)
  }

  const [activeId, setActiveId] = useState(null)
  const [overContainerIdLocal, setOverContainerIdLocal] = useState(null)
  const snapshotRef = useRef(null)

  function handleDragStart(event) {
    snapshotRef.current = containers
    setActiveId(event.active.id)
    onDragStart?.(event)
  }

  function handleDragOver(event) {
    if (!event.over) {
      setOverContainerIdLocal(null)
      onDragOver?.(event)
      return
    }
    const activeContainer = findContainer(containers, event.active.id)
    const overContainer = findContainer(containers, event.over.id)
    setOverContainerIdLocal(overContainer)
    if (activeContainer && overContainer && activeContainer !== overContainer) {
      setContainers((current) =>
        moveBetweenContainers(current, event.active.id, activeContainer, overContainer, event.over.id)
      )
    }
    onDragOver?.(event)
  }

  function handleDragEnd(event) {
    if (!event.over) {
      if (snapshotRef.current) setContainers(snapshotRef.current)
      snapshotRef.current = null
      setActiveId(null)
      setOverContainerIdLocal(null)
      onDragEnd?.(event)
      return
    }

    const snapshot = snapshotRef.current ?? containers
    const activeContainer = findContainer(snapshot, event.active.id)
    const overContainer = findContainer(snapshot, event.over.id)
    let next = snapshot

    if (activeContainer && activeContainer === overContainer && event.active.id !== event.over.id) {
      next = reorderWithinContainer(snapshot, activeContainer, event.active.id, event.over.id)
    } else if (activeContainer && overContainer && activeContainer !== overContainer) {
      next = moveBetweenContainers(
        snapshot,
        event.active.id,
        activeContainer,
        overContainer,
        event.over.id,
      )
    }

    setContainers(next)
    persistContainers(next, snapshot)
    snapshotRef.current = null
    setActiveId(null)
    setOverContainerIdLocal(null)
    onDragEnd?.(event)
  }

  function handleDragCancel() {
    if (snapshotRef.current) setContainers(snapshotRef.current)
    snapshotRef.current = null
    setActiveId(null)
    setOverContainerIdLocal(null)
    onDragCancel?.()
  }

  const activeItem = activeId == null ? null : itemsById[activeId] ?? null
  const highlightedPool = overContainerIdLocal

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={createCollisionDetection(containers)}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="space-y-6">
        <UnrankedPool
          items={resolveItems(POOL_ID)}
          highlighted={highlightedPool === POOL_ID}
          onAddItem={onAddItem}
          onItemClick={onItemClick}
          onTierClick={onTierClick}
        />
        <section aria-label="Tier rankings" className="overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm">
          {[...tiers]
            .sort((left, right) => left.position - right.position)
            .map((tier) => (
              <TierRow
                key={tier.id}
                id={tier.id}
                name={tier.name}
                color={tier.color}
                items={resolveItems(tier.id)}
                highlighted={highlightedPool === tier.id}
                onItemClick={onItemClick}
                onTierClick={onTierClick}
              />
            ))}
        </section>
      </div>
      <DragOverlay>
        {activeItem ? (
          <span className="inline-block rotate-2">
            <ItemChip name={activeItem.name} style={{ boxShadow: 'var(--shadow-overlay)' }} />
          </span>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

export default TierList
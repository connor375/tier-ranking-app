import {
  closestCenter,
  getFirstCollision,
  pointerWithin,
  rectIntersection,
} from '@dnd-kit/core'

export function createCollisionDetection(containers) {
  return (args) => {
    const pointerCollisions = pointerWithin(args)
    const collisions = pointerCollisions.length > 0 ? pointerCollisions : rectIntersection(args)
    const overId = getFirstCollision(collisions, 'id')

    if (overId == null) return []

    if (Object.hasOwn(containers, overId) && containers[overId].length > 0) {
      const itemIds = new Set(containers[overId])
      const itemDroppables = args.droppableContainers.filter((droppable) => itemIds.has(droppable.id))
      const itemCollisions = closestCenter({ ...args, droppableContainers: itemDroppables })

      return itemCollisions.length > 0 ? itemCollisions : [{ id: overId }]
    }

    return [{ id: overId }]
  }
}
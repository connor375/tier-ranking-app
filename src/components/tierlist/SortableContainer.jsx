import { useDroppable } from '@dnd-kit/core'
import { rectSortingStrategy, SortableContext } from '@dnd-kit/sortable'

function SortableContainer({ id, itemIds, highlighted = false, className = '', children }) {
  const { setNodeRef } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`${className}${highlighted ? ' bg-sky-50 ring-2 ring-inset ring-sky-400' : ''}`}
    >
      <SortableContext items={itemIds} strategy={rectSortingStrategy}>
        {children}
      </SortableContext>
    </div>
  )
}

export default SortableContainer
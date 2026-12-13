import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import ItemChip from './ItemChip.jsx'

function SortableItem({ id, name, onClick }) {
  const {
    attributes,
    isDragging,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id })

  return (
    <ItemChip
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      isDragging={isDragging}
      name={name}
      {...attributes}
      {...listeners}
      onClick={onClick}
    />
  )
}

export default SortableItem
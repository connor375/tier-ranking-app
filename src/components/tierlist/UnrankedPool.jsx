import { POOL_ID } from '../../utils/constants.js'
import AddItemForm from './AddItemForm.jsx'
import SortableContainer from './SortableContainer.jsx'
import SortableItem from './SortableItem.jsx'

function UnrankedPool({ items = [], highlighted = false, onAddItem, onItemClick }) {
  return (
    <section className="rounded-xl border border-dashed border-gray-300 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-600">Unranked</h2>
      <div className="mb-4 max-w-xl">
        <AddItemForm onAddItem={onAddItem} />
      </div>
      <SortableContainer
        id={POOL_ID}
        itemIds={items.map((item) => item.id)}
        highlighted={highlighted}
        className="flex min-h-16 flex-wrap items-center gap-2 rounded-lg bg-gray-50 p-3"
      >
        {items.length > 0 ? (
          items.map((item) => (
            <SortableItem
              key={item.id}
              id={item.id}
              name={item.name}
              onClick={() => onItemClick(item.id)}
            />
          ))
        ) : (
          <p className="w-full py-3 text-center text-sm text-gray-500">No items yet. Add an item to get started.</p>
        )}
      </SortableContainer>
    </section>
  )
}

export default UnrankedPool
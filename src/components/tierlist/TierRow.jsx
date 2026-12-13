import ItemChip from './ItemChip.jsx'
import SortableContainer from './SortableContainer.jsx'
import SortableItem from './SortableItem.jsx'
import { getReadableTextColor } from '../../utils/color.js'
import Button from '../ui/Button.jsx'

const ITEMS_AREA_CLASS = 'flex min-h-24 flex-1 flex-wrap content-center items-center gap-2 bg-white p-3 transition-colors duration-150'

function TierRow({ id, name, color, items = [], readOnly = false, highlighted = false, onItemClick, onTierClick }) {
  return (
    <div className="flex min-h-24 overflow-hidden border-b border-gray-300 last:border-b-0">
      <Button
        disabled={readOnly}
        onClick={onTierClick ? () => onTierClick(id) : undefined}
        className={`h-auto w-28 shrink-0 rounded-none px-3 text-xl font-bold ${
          readOnly ? 'cursor-default' : 'cursor-pointer transition-[filter] duration-150 hover:brightness-95'
        }`}
        variant="ghost"
        style={{ backgroundColor: color, color: getReadableTextColor(color) }}
      >
        {name}
      </Button>
      {readOnly ? (
        <div className={ITEMS_AREA_CLASS}>
          {items.map((item) => (
            <ItemChip key={item.id} name={item.name} readOnly />
          ))}
        </div>
      ) : (
        <SortableContainer
          id={id}
          itemIds={items.map((item) => item.id)}
          highlighted={highlighted}
          className={ITEMS_AREA_CLASS}
        >
          {items.map((item) => (
            <SortableItem
              key={item.id}
              id={item.id}
              name={item.name}
              onClick={() => onItemClick(item.id)}
            />
          ))}
        </SortableContainer>
      )}
    </div>
  )
}

export default TierRow
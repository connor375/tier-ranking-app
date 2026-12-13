import { TIER_COLOR_PALETTE } from '../../utils/constants.js'
import { getReadableTextColor } from '../../utils/color.js'
import Button from '../ui/Button.jsx'

function ColorPalette({ value, onChange }) {
  return (
    <div className="grid grid-cols-5 gap-3">
      {TIER_COLOR_PALETTE.map((option) => {
        const selected = value === option
        const textColor = getReadableTextColor(option)
        return (
          <Button
            aria-label={`Choose ${option}`}
            aria-pressed={selected}
            className={`size-10 rounded-lg border-2 p-0 text-lg font-bold transition-[transform,box-shadow] duration-150 hover:scale-105 ${
              selected ? 'border-gray-950 ring-2 ring-white ring-offset-2 ring-offset-gray-950' : 'border-transparent'
            }`}
            variant="ghost"
            key={option}
            onClick={() => onChange(option)}
            style={{ backgroundColor: option, color: textColor }}
          >
            {selected ? '✓' : null}
          </Button>
        )
      })}
    </div>
  )
}

export default ColorPalette

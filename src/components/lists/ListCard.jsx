import { Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'

function ListCard({ list, onRename, onDelete }) {
  return (
    <li className="group relative min-h-32 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-[box-shadow,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[var(--shadow-card)]">
      <Link
        className="absolute inset-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        aria-label={`Open ${list.title}`}
        to={`/lists/${list.id}`}
      />
      <div className="relative pointer-events-none">
        <h2 className="pr-20 text-lg font-bold text-gray-950">{list.title}</h2>
      </div>
      <div className="absolute bottom-4 right-4 flex gap-1 opacity-100 sm:opacity-0 sm:transition-opacity sm:duration-150 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
        <Button
          aria-label={`Rename ${list.title}`}
          className="pointer-events-auto size-9 px-0"
          variant="ghost"
          size="sm"
          onClick={onRename}
        >
          <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4z" />
          </svg>
        </Button>
        <Button
          aria-label={`Delete ${list.title}`}
          className="pointer-events-auto size-9 px-0 text-red-600 hover:bg-red-50"
          variant="ghost"
          size="sm"
          onClick={onDelete}
        >
          <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M8 6V4h8v2m-9 0l1 14h8l1-14M10 10v6m4-6v6" />
          </svg>
        </Button>
      </div>
    </li>
  )
}

export default ListCard

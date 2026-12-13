function ItemChip({ name, readOnly = false, ref, style, isDragging = false, ...rest }) {
  return (
    <span
      ref={ref}
      style={style}
      className={`inline-flex max-w-full items-center break-words rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-800 shadow-sm transition-[border-color,box-shadow,transform,opacity] duration-150 ${
        readOnly ? 'cursor-default' : 'cursor-grab hover:-translate-y-0.5 hover:border-gray-400 hover:shadow-md'
      } ${isDragging ? 'opacity-40' : ''}`}
      {...rest}
    >
      {name}
    </span>
  )
}

export default ItemChip
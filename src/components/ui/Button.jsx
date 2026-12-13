const variants = {
  primary: 'border border-brand-600 bg-brand-600 text-white shadow-sm hover:bg-brand-700 active:bg-brand-700',
  secondary: 'border border-gray-300 bg-white text-gray-700 shadow-sm hover:border-gray-400 hover:bg-gray-50 active:bg-gray-100',
  danger: 'border border-red-600 bg-red-600 text-white shadow-sm hover:bg-red-700 active:bg-red-700',
  ghost: 'border border-transparent bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200',
}

const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
}

function Button({
  as: Component = 'button',
  ref,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      ref={ref}
      className={`inline-flex shrink-0 items-center justify-center rounded-md font-semibold outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Button

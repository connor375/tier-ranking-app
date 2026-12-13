function PageContainer({ children, className = '' }) {
  return (
    <main className={`mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 ${className}`}>
      {children}
    </main>
  )
}

export default PageContainer

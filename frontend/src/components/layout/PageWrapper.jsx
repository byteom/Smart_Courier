export function PageWrapper({ children, className = '' }) {
  return (
    <main className={['mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8', className].join(' ')}>
      {children}
    </main>
  );
}

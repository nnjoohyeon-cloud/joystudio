export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <span className="text-sm font-bold text-foreground">Joy Studio</span>
        <p className="text-xs text-muted-foreground">
          {'© 2026 Joy Studio. All rights reserved.'}
        </p>
      </div>
    </footer>
  )
}

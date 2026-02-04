export function DashboardPage() {
  return (
    <div className="space-y-4">
      <header className="flex items-baseline justify-between gap-2">
        <div>
          <h1 className="text-lg font-semibold text-primary">Author dashboard</h1>
          <p className="text-xs text-secondary">Drafts, published posts, and analytics mock will live here.</p>
        </div>
        <button className="rounded-full bg-accent-yellow px-3 py-1.5 text-xs font-semibold text-black shadow-soft-card transition hover:brightness-105">
          New post
        </button>
      </header>
      <div className="grid gap-3 text-xs text-secondary md:grid-cols-3">
        <div className="glass-panel border border-dashed border-subtle/80 p-3">
          Draft list placeholder
        </div>
        <div className="glass-panel border border-dashed border-subtle/80 p-3">
          Published posts placeholder
        </div>
        <div className="glass-panel border border-dashed border-subtle/80 p-3">
          Analytics mock placeholder
        </div>
      </div>
    </div>
  )
}


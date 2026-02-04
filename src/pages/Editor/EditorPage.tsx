export function EditorPage() {
  return (
    <div className="space-y-3">
      <header className="flex items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-secondary">Editor</p>
          <h1 className="mt-1 text-lg font-semibold text-primary">Writing studio shell</h1>
        </div>
        <p className="text-[11px] text-secondary">Core editor engine comes in the next phase.</p>
      </header>
      <div className="glass-panel h-[480px] rounded-2xl border border-dashed border-subtle/80 bg-background-primary/70 p-4 text-xs text-secondary">
        Editor canvas placeholder — Tiptap-based engine, block system, slash commands, and preview will mount here in
        Phase 2 and 3.
      </div>
    </div>
  )
}


import { motion } from 'framer-motion'

export function LandingPage() {
  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
      <div className="flex-1 space-y-6">
        <motion.h1
          className="text-balance text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          A modern, distraction-free space for serious writing.
        </motion.h1>
        <p className="max-w-xl text-sm leading-relaxed text-secondary">
          Muazalp blends the focus of Notion with the reach of Medium. Draft, refine, and publish long-form stories in a
          dark, calm environment built for 2026-scale content platforms.
        </p>
        <div className="flex flex-wrap gap-3 text-xs">
          <button className="rounded-full bg-accent-yellow px-4 py-2 font-semibold text-black shadow-soft-card transition hover:brightness-105">
            Start writing
          </button>
          <button className="rounded-full border border-subtle px-4 py-2 font-medium text-secondary transition hover:border-accent-yellow/70 hover:text-primary">
            Explore stories
          </button>
        </div>
      </div>
      <div className="flex-1">
        <div className="glass-panel h-64 rounded-2xl border border-subtle bg-gradient-to-br from-background-secondary to-background-primary/40 p-4 text-xs text-secondary">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-secondary">Preview</p>
          <div className="h-full rounded-xl border border-dashed border-subtle/80 bg-background-primary/60" />
        </div>
      </div>
    </div>
  )
}


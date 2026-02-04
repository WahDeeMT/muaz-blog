import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const navItems = [
  { to: '/', label: 'Landing' },
  { to: '/feed', label: 'Feed' },
  { to: '/editor', label: 'Write' },
  { to: '/dashboard', label: 'Dashboard' },
]

export function Sidebar() {
  return (
    <aside className="hidden w-64 border-r border-subtle bg-background-secondary/80 px-4 py-6 shadow-soft-xl backdrop-blur-xl md:flex md:flex-col">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="h-8 w-8 rounded-xl bg-accent-yellow" />
        <div>
          <p className="text-sm font-semibold tracking-wide text-primary">Muazalp</p>
          <p className="text-xs text-secondary">Modern Writing Studio</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 text-sm">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'relative flex items-center gap-2 rounded-xl px-3 py-2 transition-colors',
                'text-secondary hover:text-primary',
                isActive ? 'bg-background-primary text-primary' : '',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    className="absolute inset-0 rounded-xl border border-subtle/80 bg-background-primary/70"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-xl border border-dashed border-subtle/70 p-3 text-xs text-secondary">
        <p className="font-medium text-primary">Focus mode</p>
        <p className="mt-1 text-[11px]">
          Clean, dark canvas optimized for long-form writing. Editor lives at `/editor`.
        </p>
      </div>
    </aside>
  )
}


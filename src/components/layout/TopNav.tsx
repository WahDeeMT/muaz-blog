import { NavLink } from 'react-router-dom'

export function TopNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-subtle bg-background-secondary/70 backdrop-blur-xl">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8">
        <nav className="flex items-center gap-4 text-xs font-medium text-secondary">
          <NavLink
            to="/feed"
            className={({ isActive }) =>
              [
                'rounded-full px-3 py-1 transition-colors',
                isActive ? 'bg-background-primary text-primary' : 'hover:text-primary',
              ].join(' ')
            }
          >
            For you
          </NavLink>
          <NavLink
            to="/feed?tab=following"
            className={({ isActive }) =>
              [
                'rounded-full px-3 py-1 transition-colors',
                isActive ? 'bg-background-primary text-primary' : 'hover:text-primary',
              ].join(' ')
            }
          >
            Following
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/editor"
            className="rounded-full bg-accent-yellow px-3 py-1.5 text-xs font-semibold text-black shadow-soft-card transition hover:brightness-105"
          >
            New story
          </NavLink>
          <NavLink
            to="/profile"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-subtle bg-background-primary text-[11px] font-semibold text-secondary hover:text-primary"
          >
            MZ
          </NavLink>
        </div>
      </div>
    </header>
  )
}


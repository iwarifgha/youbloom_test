import { useAuthViewModel } from '@/viewmodels/useAuthViewModel'
import { NavLink, Outlet } from 'react-router'

const LINKS = [
  { to: '/posts', label: 'Posts' },
  { to: '/tasks', label: 'Tasks' },
]

export default function AppLayout() {
  const { logout } = useAuthViewModel()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      <header className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-xl items-center gap-1 px-4 py-3"
        >
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600 ${isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>


      <main>
        <Outlet />
      </main>

      <button
        onClick={logout}
        className="block mx-auto ml-auto rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-600"
      >
        Log out
      </button>
    </div>
  )
}
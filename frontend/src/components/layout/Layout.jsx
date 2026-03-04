import { Outlet, NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, ArrowLeftRight, BarChart3, Box } from 'lucide-react'

const nav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/products', icon: Package, label: 'Produtos' },
  { to: '/movements', icon: ArrowLeftRight, label: 'Movimentações' },
  { to: '/reports', icon: BarChart3, label: 'Relatórios' },
]

export default function Layout() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col shadow-xl">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-blue-800">
          <Box className="w-7 h-7 text-blue-300" />
          <span className="text-xl font-bold tracking-tight">StockFlow</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-blue-800 text-xs text-blue-400">
          StockFlow v1.0.0
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}

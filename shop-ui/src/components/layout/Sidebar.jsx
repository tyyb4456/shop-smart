// src/components/layout/Sidebar.jsx
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingCart, Package, Truck, Receipt,
  HandCoins, Store, BarChart3, TrendingUp, Bot, Mic,
  Users, Settings, LogOut, ChevronRight,
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

const NAV_SECTIONS = [
  {
    title: 'Core',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard',  to: '/dashboard' },
      { icon: ShoppingCart,    label: 'Sales',       to: '/sales' },
      { icon: Package,         label: 'Inventory',   to: '/inventory' },
      { icon: Truck,           label: 'Suppliers',   to: '/suppliers' },
      { icon: Receipt,         label: 'Expenses',    to: '/expenses' },
    ],
  },
  {
    title: 'CRM',
    items: [
      { icon: HandCoins, label: 'Loans',       to: '/loans' },
      { icon: Store,     label: 'Shopkeepers', to: '/shopkeepers' },
    ],
  },
  {
    title: 'AI & Insights',
    items: [
      { icon: BarChart3,  label: 'Analytics',   to: '/analytics' },
      { icon: TrendingUp, label: 'Predictions', to: '/predictions' },
      { icon: Bot,        label: 'AI Chatbot',  to: '/chatbot' },
      { icon: Mic,        label: 'Voice Sales', to: '/voice-sales' },
    ],
  },
  {
    title: 'Admin',
    ownerOnly: true,
    items: [
      { icon: Users,    label: 'Users',    to: '/users',    ownerOnly: true },
      { icon: Settings, label: 'Settings', to: '/settings' },
    ],
  },
]

function NavItem({ icon: Icon, label, to }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-item ${isActive ? 'active' : ''}`
      }
    >
      <Icon className="nav-icon" />
      <span className="flex-1 text-sm">{label}</span>
      <ChevronRight size={12} className="opacity-30" />
    </NavLink>
  )
}

export default function Sidebar({ collapsed = false }) {
  const { user, tenant, logout } = useAuthStore()
  const navigate = useNavigate()
  const isOwner = user?.role === 'owner'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside
      className={[
        'fixed left-0 top-0 bottom-0 z-40',
        'flex flex-col bg-bg-surface border-r border-bg-border',
        'transition-all duration-300',
        collapsed ? 'w-14' : 'w-60',
      ].join(' ')}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-[60px] border-b border-bg-border flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-plum-gradient flex items-center justify-center flex-shrink-0">
          <span className="font-display font-bold text-beige text-sm">S</span>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-display font-bold text-sm text-beige truncate">ShopSmart</p>
            <p className="text-2xs text-text-muted truncate">{tenant?.business_name || 'Business'}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto no-scrollbar py-3 px-2">
        {NAV_SECTIONS.map((section) => {
          // Skip owner-only sections for salespersons
          if (section.ownerOnly && !isOwner) return null
          return (
            <div key={section.title} className="section mb-1">
              {!collapsed && (
                <p className="section-title px-2">{section.title}</p>
              )}
              {section.items.map((item) => {
                if (item.ownerOnly && !isOwner) return null
                return collapsed ? (
                  <div
                    key={item.to}
                    title={item.label}
                    onClick={() => navigate(item.to)}
                    className="nav-item justify-center px-0"
                  >
                    <item.icon className="nav-icon w-5 h-5" />
                  </div>
                ) : (
                  <NavItem key={item.to} {...item} />
                )
              })}
            </div>
          )
        })}
      </nav>

      {/* User / Logout */}
      <div className="border-t border-bg-border p-2 flex-shrink-0">
        {!collapsed && (
          <div className="px-3 py-2 mb-1">
            <p className="text-sm font-medium text-text-primary truncate">{user?.full_name}</p>
            <p className="text-2xs text-text-muted truncate capitalize">{user?.role}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`nav-item w-full text-danger-text hover:bg-danger-bg hover:text-danger-text ${collapsed ? 'justify-center px-0' : ''}`}
          title="Logout"
        >
          <LogOut size={16} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}

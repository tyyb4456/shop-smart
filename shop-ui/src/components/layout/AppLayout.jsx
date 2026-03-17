// src/components/layout/AppLayout.jsx
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

// Map routes → page titles
const PAGE_TITLES = {
  '/dashboard':   { title: 'Dashboard',    subtitle: "Today's overview" },
  '/sales':       { title: 'Sales',         subtitle: 'Record and manage sales' },
  '/inventory':   { title: 'Inventory',     subtitle: 'Stock levels & varieties' },
  '/suppliers':   { title: 'Suppliers',     subtitle: 'Supply chain management' },
  '/expenses':    { title: 'Expenses',      subtitle: 'Track business costs' },
  '/loans':       { title: 'Customer Loans',subtitle: 'Loan & credit tracking' },
  '/shopkeepers': { title: 'Shopkeepers',   subtitle: 'Distributed stock management' },
  '/analytics':   { title: 'Analytics',     subtitle: 'Business performance insights' },
  '/predictions': { title: 'Predictions',   subtitle: 'AI-powered forecasting' },
  '/chatbot':     { title: 'AI Assistant',  subtitle: 'Ask anything about your business' },
  '/voice-sales': { title: 'Voice Sales',   subtitle: 'Record sales with your voice' },
  '/users':       { title: 'User Management', subtitle: 'Manage team members' },
  '/settings':    { title: 'Settings',      subtitle: 'Account & business settings' },
}

export default function AppLayout() {
  const { pathname } = useLocation()
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const pageInfo = PAGE_TITLES[pathname] || {}

  return (
    <div className="min-h-screen bg-black">
      {/* Sidebar — desktop always visible */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="lg:hidden">
            <Sidebar />
          </div>
        </>
      )}

      {/* Main content */}
      <div className="lg:pl-60 flex flex-col min-h-screen">
        <TopBar
          onMenuClick={() => setMobileSidebarOpen(true)}
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
        />

        {/* Page content */}
        <main className="flex-1 mt-[60px] p-5 lg:p-6 animate-fade-up">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

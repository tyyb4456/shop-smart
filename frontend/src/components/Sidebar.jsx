// frontend/src/components/Sidebar.jsx - PLUM/MILK THEME
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Mic,
  DollarSign,
  Wallet,
  Menu,
  X,
  ChevronRight,
  LineChart,
  MessageSquareText,
  Users,
  HandCoins,
  LogOut,
  User,
  Building2,
  Package,
  Truck,
  RotateCcw,
  ShoppingCart,
  Sparkles,
  BarChart3,
  Shield,
  UserPlus
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { logout, user, tenant } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      await logout();
    }
  };

  const isOwner = user?.role === 'owner';

  const menuItems = [
    {
      path: '/Dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      show: true
    },
    {
      section: 'Core Operations',
      show: true,
      items: [
        { path: '/varieties', icon: Package, label: 'Cloth Varieties', show: true },
        { path: '/supplier-inventory', icon: Truck, label: 'Supplier Inventory', show: true },
        { path: '/supplier-returns', icon: RotateCcw, label: 'Supplier Returns', show: isOwner },
        { path: '/sales', icon: ShoppingCart, label: 'Sales', show: true },
      ]
    },
    {
      section: 'Analytics & Reports',
      show: isOwner,
      items: [
        { path: '/analytics', icon: BarChart3, label: 'Analytics Dashboard', show: isOwner },
        { path: '/ProductDemandPredictor', icon: LineChart, label: 'Demand Predictor', show: isOwner },
        { path: '/PredictionsDashboard', icon: LineChart, label: 'Predictions Dashboard', show: isOwner },
      ]
    },
    {
      section: 'AI & Advanced',
      show: true,
      items: [
        { path: '/ai-agent', icon: Sparkles, label: 'AI Sales Manager', show: true },
        { path: '/AIChatbot', icon: MessageSquareText, label: 'AI Chatbot', show: isOwner },
        { path: '/VoiceSalesComponent', icon: Mic, label: 'Voice Sales', show: true },
      ]
    },
    {
      section: 'Financial',
      show: isOwner,
      items: [
        { path: '/ExpenseTracker', icon: Wallet, label: 'Expense Tracker', show: isOwner },
        { path: '/FinancialDashboard', icon: DollarSign, label: 'Financial Dashboard', show: isOwner },
        { path: '/CustomerLoanDashboard', icon: HandCoins, label: 'Customer Loans', show: isOwner },
      ]
    },
    {
      section: 'Inventory & Stock',
      show: true,
      items: [
        { path: '/shopkeeper-stock', icon: Users, label: 'Shopkeeper Stock', show: true },
      ]
    },
    {
      section: 'Administration',
      show: isOwner,
      items: [
        { path: '/team', icon: UserPlus, label: 'Team Management', show: isOwner },
      ]
    }
  ];

  const getVisibleMenuItems = () => {
    return menuItems.filter(item => item.show).map(item => {
      if (item.section && item.items) {
        const visibleItems = item.items.filter(subItem => subItem.show);
        return visibleItems.length > 0 ? { ...item, items: visibleItems } : null;
      }
      return item;
    }).filter(Boolean);
  };

  const visibleMenuItems = getVisibleMenuItems();

  const handleNavigate = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const renderMenuItem = (item) => {
    if (!item.show) return null;
    const Icon = item.icon;
    const isActive = location.pathname === item.path;

    return (
      <button
        key={item.path}
        onClick={() => handleNavigate(item.path)}
        title={!sidebarOpen ? item.label : undefined}
        className={`
          w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mx-2 transition-all duration-200 text-left
          ${sidebarOpen ? 'w-[calc(100%-16px)]' : 'w-10 mx-auto justify-center'}
          ${isActive
            ? 'bg-[#FFF3E6] text-[#381932] font-semibold shadow-sm'
            : 'text-[#c9b8c4] hover:bg-white/10 hover:text-white'
          }
        `}
        style={{ minHeight: '40px' }}
      >
        <Icon size={18} className={`shrink-0 ${isActive ? 'text-[#381932]' : ''}`} />
        {sidebarOpen && (
          <span className="text-sm truncate">{item.label}</span>
        )}
        {isActive && sidebarOpen && (
          <ChevronRight size={14} className="ml-auto shrink-0 text-[#381932]" />
        )}
      </button>
    );
  };

  const SidebarContent = () => (
    <>
      {/* Logo / Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 shrink-0">
        {sidebarOpen && (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FFF3E6] flex items-center justify-center">
              <ShoppingCart size={16} className="text-[#381932]" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">ShopSmart</span>
          </div>
        )}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors text-[#c9b8c4] hover:text-white hidden lg:flex"
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 overflow-y-auto overflow-x-hidden sidebar-scroll">
        {visibleMenuItems.map((item, index) => {
          if (item.section) {
            return (
              <div key={index} className="mb-1">
                {sidebarOpen && (
                  <div className="px-5 pt-4 pb-1 text-[10px] font-semibold text-[#8a6a7a] uppercase tracking-widest">
                    {item.section}
                  </div>
                )}
                {!sidebarOpen && index > 0 && (
                  <div className="mx-4 my-2 border-t border-white/10" />
                )}
                {item.items.map(subItem => renderMenuItem(subItem))}
              </div>
            );
          } else {
            return renderMenuItem(item);
          }
        })}
      </nav>

      {/* User Profile & Logout */}
      <div className="shrink-0 border-t border-white/10 p-3">
        {sidebarOpen ? (
          <div className="space-y-3">
            {/* User Card */}
            <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/5">
              <div className="w-9 h-9 rounded-full bg-[#FFF3E6] flex items-center justify-center shrink-0">
                {user?.role === 'owner' ? (
                  <Shield size={15} className="text-[#381932]" />
                ) : (
                  <User size={15} className="text-[#381932]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.full_name || 'User'}
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-[#8a6a7a] capitalize">{user?.role || 'User'}</span>
                  <span className="text-[#8a6a7a]">·</span>
                  <Building2 size={10} className="text-[#8a6a7a]" />
                  <span className="text-[10px] text-[#8a6a7a] truncate">{tenant?.business_name || 'Business'}</span>
                </div>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 text-[#c9b8c4] text-sm font-medium hover:bg-white/10 hover:text-white transition-all"
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>

            <p className="text-[10px] text-[#6a4a5a] text-center">© 2025 ShopSmart</p>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="w-10 h-10 mx-auto flex items-center justify-center rounded-xl hover:bg-white/10 text-[#c9b8c4] hover:text-white transition"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col transition-all duration-300 shrink-0 ${sidebarOpen ? 'w-64' : 'w-[72px]'}`}
        style={{ background: '#381932', minHeight: '100vh' }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed inset-y-0 left-0 w-64 z-50 flex flex-col transform transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: '#381932' }}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FFF3E6] flex items-center justify-center">
              <ShoppingCart size={16} className="text-[#381932]" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">ShopSmart</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-lg hover:bg-white/10 text-[#c9b8c4]"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 py-3 overflow-y-auto">
          {visibleMenuItems.map((item, index) => {
            if (item.section) {
              return (
                <div key={index} className="mb-1">
                  <div className="px-5 pt-4 pb-1 text-[10px] font-semibold text-[#8a6a7a] uppercase tracking-widest">
                    {item.section}
                  </div>
                  {item.items.map(subItem => renderMenuItem(subItem))}
                </div>
              );
            }
            return renderMenuItem(item);
          })}
        </nav>
        <div className="shrink-0 border-t border-white/10 p-3">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/5 mb-3">
            <div className="w-9 h-9 rounded-full bg-[#FFF3E6] flex items-center justify-center shrink-0">
              <User size={15} className="text-[#381932]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.full_name || 'User'}</p>
              <p className="text-[10px] text-[#8a6a7a] capitalize">{user?.role || 'User'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 text-[#c9b8c4] text-sm font-medium hover:bg-white/10 hover:text-white transition"
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setMobileMenuOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-30 p-2.5 rounded-xl shadow-lg transition text-white"
        style={{ background: '#381932' }}
      >
        <Menu size={20} />
      </button>
    </>
  );
}
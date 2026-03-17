// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastProvider } from './components/ui/Toast'
import { ProtectedRoute, OwnerRoute, GuestRoute } from './components/shared/ProtectedRoute'
import AppLayout from './components/layout/AppLayout'

// ── Auth pages
import LoginPage         from './pages/auth/LoginPage'
import RegisterPage      from './pages/auth/RegisterPage'
import VerifyEmailPage   from './pages/auth/VerifyEmailPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'

// ── App pages
import DashboardPage     from './pages/dashboard/DashboardPage'
import SalesPage         from './pages/sales/SalesPage'
import InventoryPage     from './pages/inventory/InventoryPage'
import SuppliersPage     from './pages/suppliers/SuppliersPage'
import ExpensesPage      from './pages/expenses/ExpensesPage'
import LoansPage         from './pages/loans/LoansPage'
import ShopkeepersPage   from './pages/shopkeepers/ShopkeepersPage'
import AnalyticsPage     from './pages/analytics/AnalyticsPage'
import PredictionsPage   from './pages/predictions/PredictionsPage'
import ChatbotPage       from './pages/chatbot/ChatbotPage'
import VoiceSalesPage    from './pages/voice/VoiceSalesPage'
import UsersPage         from './pages/users/UsersPage'
import SettingsPage      from './pages/settings/SettingsPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:  1000 * 60 * 2, // 2 minutes
      retry:      1,
      refetchOnWindowFocus: false,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            {/* ── Public / Guest routes ──────────────────── */}
            <Route path="/login"          element={<GuestRoute><LoginPage /></GuestRoute>} />
            <Route path="/register"       element={<GuestRoute><RegisterPage /></GuestRoute>} />
            <Route path="/verify-email"   element={<VerifyEmailPage />} />
            <Route path="/forgot-password" element={<GuestRoute><ForgotPasswordPage /></GuestRoute>} />
            <Route path="/reset-password" element={<GuestRoute><ResetPasswordPage /></GuestRoute>} />

            {/* ── Protected app routes ───────────────────── */}
            <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard"   element={<DashboardPage />} />
              <Route path="/sales"       element={<SalesPage />} />
              <Route path="/inventory"   element={<InventoryPage />} />
              <Route path="/suppliers"   element={<SuppliersPage />} />
              <Route path="/expenses"    element={<ExpensesPage />} />
              <Route path="/loans"       element={<LoansPage />} />
              <Route path="/shopkeepers" element={<ShopkeepersPage />} />
              <Route path="/analytics"   element={<AnalyticsPage />} />
              <Route path="/predictions" element={<PredictionsPage />} />
              <Route path="/chatbot"     element={<ChatbotPage />} />
              <Route path="/voice-sales" element={<VoiceSalesPage />} />
              <Route path="/settings"    element={<SettingsPage />} />
              {/* Owner-only */}
              <Route path="/users" element={<OwnerRoute><UsersPage /></OwnerRoute>} />
            </Route>

            {/* ── Fallback ───────────────────────────────── */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </QueryClientProvider>
  )
}

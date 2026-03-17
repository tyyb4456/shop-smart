// src/store/authStore.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user:   null,
      tenant: null,
      tokens: null,

      // ── Actions ──────────────────────────────────────────────
      setAuth: ({ user, tenant, access_token, refresh_token }) => {
        localStorage.setItem('access_token', access_token)
        localStorage.setItem('refresh_token', refresh_token)
        set({ user, tenant, tokens: { access_token, refresh_token } })
      },

      updateUser: (userData) => set((s) => ({ user: { ...s.user, ...userData } })),

      updateTenant: (tenantData) => set((s) => ({ tenant: { ...s.tenant, ...tenantData } })),

      logout: () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        set({ user: null, tenant: null, tokens: null })
      },

      // ── Computed ─────────────────────────────────────────────
      isAuthenticated: () => !!get().user && !!localStorage.getItem('access_token'),
      isOwner:         () => get().user?.role === 'owner',
      isSalesperson:   () => get().user?.role === 'salesperson',

      // RBAC helpers
      can: (permission) => {
        const user = get().user
        if (!user) return false
        if (user.role === 'owner') return true
        // Salesperson permissions
        const salespersonPermissions = [
          'view_varieties', 'add_sales', 'view_sales',
          'view_supplier_inventory', 'view_shopkeeper_stock',
        ]
        return salespersonPermissions.includes(permission)
      },
    }),
    {
      name: 'shopsmart-auth',
      // Only persist serializable fields
      partialize: (state) => ({
        user:   state.user,
        tenant: state.tenant,
      }),
    }
  )
)

// src/hooks/useAuth.js
import { useAuthStore } from '../store/authStore'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useToast } from '../components/ui/Toast'

export function useAuth() {
  const store     = useAuthStore()
  const navigate  = useNavigate()
  const toast     = useToast()

  const login = async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password })
    const { access_token, refresh_token, user, tenant } = res.data
    store.setAuth({ user, tenant, access_token, refresh_token })
    return res.data
  }

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload)
    const { access_token, refresh_token, user, tenant } = res.data
    store.setAuth({ user, tenant, access_token, refresh_token })
    return res.data
  }

  const logout = () => {
    store.logout()
    navigate('/login')
  }

  const refreshSubscription = async () => {
    try {
      const res = await api.get('/auth/subscription')
      store.updateTenant(res.data)
    } catch {}
  }

  return {
    user:            store.user,
    tenant:          store.tenant,
    isAuthenticated: store.isAuthenticated(),
    isOwner:         store.isOwner(),
    can:             store.can,
    login,
    register,
    logout,
    refreshSubscription,
  }
}

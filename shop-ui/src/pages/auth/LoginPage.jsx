// src/pages/auth/LoginPage.jsx
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'
import AuthLayout from './AuthLayout'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../components/ui/Toast'

const schema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

export default function LoginPage() {
  const { login }  = useAuth()
  const toast      = useToast()
  const navigate   = useNavigate()
  const location   = useLocation()
  const from       = location.state?.from?.pathname || '/dashboard'

  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)

  const { register, handleSubmit, formState: { errors }, setError } =
    useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await login(data)
      navigate(from, { replace: true })
    } catch (err) {
      const msg = err.response?.data?.detail || 'Login failed. Check your credentials.'
      if (err.response?.status === 401) {
        setError('password', { message: msg })
      } else {
        toast.error(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your ShopSmart account">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label className="label">Email</label>
          <div className="relative">
            <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              {...register('email')}
              type="email"
              placeholder="you@business.com"
              autoComplete="email"
              className={`input pl-9 w-full ${errors.email ? 'border-danger-DEFAULT' : ''}`}
            />
          </div>
          {errors.email && <p className="text-xs text-danger-text">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="label mb-0">Password</span>
            <Link to="/forgot-password" className="text-xs text-text-muted hover:text-beige transition-colors">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              {...register('password')}
              type={showPass ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="current-password"
              className={`input pl-9 pr-10 w-full ${errors.password ? 'border-danger-DEFAULT' : ''}`}
            />
            <button
              type="button"
              onClick={() => setShowPass(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
              tabIndex={-1}
            >
              {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-danger-text">{errors.password.message}</p>}
        </div>

        {/* Submit */}
        <button type="submit" disabled={loading} className="btn btn-lg btn-primary w-full mt-2">
          {loading && <span className="w-4 h-4 border-2 border-beige border-t-transparent rounded-full animate-spin" />}
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-sm text-text-muted mt-5">
        New business?{' '}
        <Link to="/register" className="text-beige hover:text-milk transition-colors font-medium">
          Create account
        </Link>
      </p>
    </AuthLayout>
  )
}
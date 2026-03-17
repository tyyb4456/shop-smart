// src/pages/auth/ResetPasswordPage.jsx
import { useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Lock, Eye, EyeOff, CheckCircle } from 'lucide-react'
import AuthLayout from './AuthLayout'
import api from '../../services/api'
import { useToast } from '../../components/ui/Toast'

const schema = z.object({
  new_password: z.string().min(8, 'Password must be at least 8 characters'),
  confirm:      z.string(),
}).refine(d => d.new_password === d.confirm, {
  message: 'Passwords do not match',
  path: ['confirm'],
})

export default function ResetPasswordPage() {
  const [params]   = useSearchParams()
  const token      = params.get('token')
  const navigate   = useNavigate()
  const toast      = useToast()

  const [showNew, setShowNew]         = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading]         = useState(false)
  const [done, setDone]               = useState(false)

  const { register, handleSubmit, formState: { errors } } =
    useForm({ resolver: zodResolver(schema) })

  const onSubmit = async ({ new_password }) => {
    if (!token) { toast.error('Invalid reset link.'); return }
    setLoading(true)
    try {
      await api.post('/auth/reset-password', { token, new_password })
      setDone(true)
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Reset failed. The link may have expired.')
    } finally {
      setLoading(false)
    }
  }

  if (done) {
    return (
      <AuthLayout title="Password reset!">
        <div className="flex flex-col items-center gap-4 py-2 text-center">
          <CheckCircle size={48} className="text-success-text" />
          <p className="text-sm text-text-secondary">Your password has been updated. You can now sign in.</p>
          <Link to="/login" className="btn btn-md btn-primary w-full mt-2">Go to Login</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Choose a new password for your account">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

        {/* New password */}
        <div className="flex flex-col gap-1">
          <label className="label">New Password</label>
          <div className="relative">
            <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              {...register('new_password')}
              type={showNew ? 'text' : 'password'}
              placeholder="Min. 8 characters"
              className={`input pl-9 pr-10 w-full ${errors.new_password ? 'border-danger-DEFAULT' : ''}`}
            />
            <button type="button" onClick={() => setShowNew(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary" tabIndex={-1}>
              {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {errors.new_password && <p className="text-xs text-danger-text">{errors.new_password.message}</p>}
        </div>

        {/* Confirm */}
        <div className="flex flex-col gap-1">
          <label className="label">Confirm Password</label>
          <div className="relative">
            <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              {...register('confirm')}
              type={showConfirm ? 'text' : 'password'}
              placeholder="Repeat password"
              className={`input pl-9 pr-10 w-full ${errors.confirm ? 'border-danger-DEFAULT' : ''}`}
            />
            <button type="button" onClick={() => setShowConfirm(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary" tabIndex={-1}>
              {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {errors.confirm && <p className="text-xs text-danger-text">{errors.confirm.message}</p>}
        </div>

        <button type="submit" disabled={loading} className="btn btn-lg btn-primary w-full mt-2">
          {loading && <span className="w-4 h-4 border-2 border-beige border-t-transparent rounded-full animate-spin" />}
          {loading ? 'Resetting…' : 'Reset Password'}
        </button>
      </form>

      <div className="flex justify-center mt-5">
        <Link to="/login" className="text-sm text-text-muted hover:text-beige transition-colors">
          Back to Login
        </Link>
      </div>
    </AuthLayout>
  )
}
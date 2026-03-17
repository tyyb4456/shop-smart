// src/pages/auth/ForgotPasswordPage.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import AuthLayout from './AuthLayout'
import api from '../../services/api'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
})

export default function ForgotPasswordPage() {
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [sentEmail, setSentEmail] = useState('')

  const { register, handleSubmit, formState: { errors } } =
    useForm({ resolver: zodResolver(schema) })

  const onSubmit = async ({ email }) => {
    setLoading(true)
    try {
      await api.post('/auth/forgot-password', { email })
      setSentEmail(email)
      setSent(true)
    } catch {
      // Always show success to prevent email enumeration
      setSentEmail(email)
      setSent(true)
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <AuthLayout title="Check your email">
        <div className="flex flex-col items-center gap-4 py-2 text-center">
          <CheckCircle size={48} className="text-success-text" />
          <div>
            <p className="text-sm text-text-secondary">
              If <span className="text-beige font-medium">{sentEmail}</span> is registered,
              we've sent a password reset link. Check your inbox.
            </p>
            <p className="text-xs text-text-muted mt-2">The link expires in 1 hour.</p>
          </div>
          <Link to="/login" className="btn btn-md btn-secondary w-full mt-2">
            <ArrowLeft size={14} />
            Back to Login
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Forgot password?" subtitle="Enter your email and we'll send a reset link">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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

        <button type="submit" disabled={loading} className="btn btn-lg btn-primary w-full mt-2">
          {loading && <span className="w-4 h-4 border-2 border-beige border-t-transparent rounded-full animate-spin" />}
          {loading ? 'Sending…' : 'Send Reset Link'}
        </button>
      </form>

      <div className="flex justify-center mt-5">
        <Link to="/login" className="flex items-center gap-1.5 text-sm text-text-muted hover:text-beige transition-colors">
          <ArrowLeft size={14} />
          Back to Login
        </Link>
      </div>
    </AuthLayout>
  )
}
// src/pages/auth/RegisterPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Mail, Lock, User, Building2, Phone } from 'lucide-react'
import AuthLayout from './AuthLayout'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../components/ui/Toast'

const schema = z.object({
  business_name: z.string().min(2, 'Business name must be at least 2 characters'),
  full_name:     z.string().min(2, 'Your name must be at least 2 characters'),
  email:         z.string().email('Enter a valid email'),
  phone:         z.string().optional(),
  password:      z.string().min(8, 'Password must be at least 8 characters'),
  confirm:       z.string(),
}).refine(d => d.password === d.confirm, {
  message: 'Passwords do not match',
  path: ['confirm'],
})

function FieldRow({ label, error, icon: Icon, children }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="label">{label}</label>}
      <div className="relative">
        {Icon && <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />}
        {children}
      </div>
      {error && <p className="text-xs text-danger-text">{error}</p>}
    </div>
  )
}

export default function RegisterPage() {
  const { register: authRegister } = useAuth()
  const toast    = useToast()
  const navigate = useNavigate()

  const [showPass, setShowPass]     = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading]       = useState(false)

  const { register, handleSubmit, formState: { errors } } =
    useForm({ resolver: zodResolver(schema) })

  const onSubmit = async ({ confirm, ...data }) => {
    setLoading(true)
    try {
      await authRegister(data)
      toast.success('Account created! Welcome to ShopSmart 🎉')
      navigate('/dashboard')
    } catch (err) {
      const msg = err.response?.data?.detail || 'Registration failed. Please try again.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Start your free trial" subtitle="7 days free — no credit card required">

      {/* Trial badge */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-success-bg border border-success mb-5">
        <span className="text-base">🎁</span>
        <div>
          <p className="text-xs font-semibold text-success-text">7-Day Free Trial</p>
          <p className="text-2xs text-text-muted">Full access to all features. No credit card needed.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

        {/* Business name */}
        <FieldRow label="Business Name" error={errors.business_name?.message} icon={Building2}>
          <input
            {...register('business_name')}
            type="text"
            placeholder="Ali Cloth House"
            className={`input pl-9 w-full ${errors.business_name ? 'border-danger-DEFAULT' : ''}`}
          />
        </FieldRow>

        {/* Owner name */}
        <FieldRow label="Your Name" error={errors.full_name?.message} icon={User}>
          <input
            {...register('full_name')}
            type="text"
            placeholder="Muhammad Ali"
            className={`input pl-9 w-full ${errors.full_name ? 'border-danger-DEFAULT' : ''}`}
          />
        </FieldRow>

        {/* Email */}
        <FieldRow label="Email" error={errors.email?.message} icon={Mail}>
          <input
            {...register('email')}
            type="email"
            placeholder="owner@business.com"
            autoComplete="email"
            className={`input pl-9 w-full ${errors.email ? 'border-danger-DEFAULT' : ''}`}
          />
        </FieldRow>

        {/* Phone (optional) */}
        <FieldRow label="Phone (optional)" error={errors.phone?.message} icon={Phone}>
          <input
            {...register('phone')}
            type="tel"
            placeholder="+92 300 0000000"
            className="input pl-9 w-full"
          />
        </FieldRow>

        {/* Password */}
        <FieldRow label="Password" error={errors.password?.message} icon={Lock}>
          <input
            {...register('password')}
            type={showPass ? 'text' : 'password'}
            placeholder="Min. 8 characters"
            autoComplete="new-password"
            className={`input pl-9 pr-10 w-full ${errors.password ? 'border-danger-DEFAULT' : ''}`}
          />
          <button type="button" onClick={() => setShowPass(s => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors" tabIndex={-1}>
            {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </FieldRow>

        {/* Confirm Password */}
        <FieldRow label="Confirm Password" error={errors.confirm?.message} icon={Lock}>
          <input
            {...register('confirm')}
            type={showConfirm ? 'text' : 'password'}
            placeholder="Repeat password"
            autoComplete="new-password"
            className={`input pl-9 pr-10 w-full ${errors.confirm ? 'border-danger-DEFAULT' : ''}`}
          />
          <button type="button" onClick={() => setShowConfirm(s => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors" tabIndex={-1}>
            {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </FieldRow>

        <button type="submit" disabled={loading} className="btn btn-lg btn-primary w-full mt-2">
          {loading && <span className="w-4 h-4 border-2 border-beige border-t-transparent rounded-full animate-spin" />}
          {loading ? 'Creating account…' : 'Create Account & Start Trial'}
        </button>
      </form>

      <p className="text-center text-sm text-text-muted mt-5">
        Already have an account?{' '}
        <Link to="/login" className="text-beige hover:text-milk transition-colors font-medium">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
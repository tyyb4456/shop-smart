// src/pages/auth/VerifyEmailPage.jsx
import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle, XCircle, Loader } from 'lucide-react'
import AuthLayout from './AuthLayout'
import api from '../../services/api'

export default function VerifyEmailPage() {
  const [params]  = useSearchParams()
  const token     = params.get('token')
  const [status, setStatus] = useState('loading') // loading | success | error
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!token) {
      setStatus('error')
      setMessage('No verification token found in the URL.')
      return
    }
    api.post('/auth/verify-email', { token })
      .then(() => setStatus('success'))
      .catch(err => {
        setStatus('error')
        setMessage(err.response?.data?.detail || 'Verification failed. The link may have expired.')
      })
  }, [token])

  return (
    <AuthLayout title="Email Verification">
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        {status === 'loading' && (
          <>
            <Loader size={40} className="text-plum animate-spin" />
            <p className="text-text-secondary text-sm">Verifying your email…</p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle size={48} className="text-success-text" />
            <div>
              <p className="font-semibold text-text-primary">Email verified!</p>
              <p className="text-sm text-text-muted mt-1">Your account is now active. You can sign in.</p>
            </div>
            <Link to="/login" className="btn btn-md btn-primary w-full mt-2">
              Go to Login
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <XCircle size={48} className="text-danger-text" />
            <div>
              <p className="font-semibold text-text-primary">Verification failed</p>
              <p className="text-sm text-text-muted mt-1">{message}</p>
            </div>
            <Link to="/login" className="btn btn-md btn-secondary w-full mt-2">
              Back to Login
            </Link>
          </>
        )}
      </div>
    </AuthLayout>
  )
}
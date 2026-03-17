// src/pages/auth/AuthLayout.jsx
export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* Background grain texture */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Ambient glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #381932 0%, transparent 70%)' }}
      />

      <div className="relative w-full max-w-[400px] animate-fade-up">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-plum-gradient flex items-center justify-center shadow-plum">
            <span className="font-display font-bold text-beige text-lg">S</span>
          </div>
          <div>
            <p className="font-display font-bold text-beige text-lg leading-none">ShopSmart</p>
            <p className="text-2xs text-text-muted">Cloth Shop Management</p>
          </div>
        </div>

        {/* Card */}
        <div className="ss-card-elevated">
          {(title || subtitle) && (
            <div className="mb-6">
              {title    && <h1 className="font-display font-bold text-xl text-text-primary">{title}</h1>}
              {subtitle && <p className="text-sm text-text-muted mt-1">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  )
}
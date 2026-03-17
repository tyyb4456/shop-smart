// src/components/shared/PageHeader.jsx
export default function PageHeader({ title, subtitle, action, breadcrumb }) {
  return (
    <div className="page-header">
      <div>
        {breadcrumb && (
          <p className="text-xs text-text-muted mb-1">{breadcrumb}</p>
        )}
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}

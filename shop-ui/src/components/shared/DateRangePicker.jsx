// src/components/shared/DateRangePicker.jsx
import { today, daysAgo } from '../../utils/formatters'

const PRESETS = [
  { label: 'Today',      getValue: () => ({ from: today(), to: today() }) },
  { label: 'Yesterday',  getValue: () => ({ from: daysAgo(1), to: daysAgo(1) }) },
  { label: 'Last 7d',    getValue: () => ({ from: daysAgo(6), to: today() }) },
  { label: 'Last 30d',   getValue: () => ({ from: daysAgo(29), to: today() }) },
  { label: 'This month', getValue: () => {
    const d = new Date()
    const from = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`
    return { from, to: today() }
  }},
]

export default function DateRangePicker({ from, to, onChange, className = '' }) {
  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      {/* Preset chips */}
      <div className="flex gap-1 flex-wrap">
        {PRESETS.map((p) => {
          const val = p.getValue()
          const active = from === val.from && to === val.to
          return (
            <button
              key={p.label}
              onClick={() => onChange(val)}
              className={active ? 'chip-active' : 'chip-default'}
            >
              {p.label}
            </button>
          )
        })}
      </div>

      {/* Custom date inputs */}
      <div className="flex items-center gap-1">
        <input
          type="date"
          value={from}
          onChange={(e) => onChange({ from: e.target.value, to })}
          className="input h-7 text-xs px-2 w-32"
          max={to || today()}
        />
        <span className="text-text-muted text-xs">→</span>
        <input
          type="date"
          value={to}
          onChange={(e) => onChange({ from, to: e.target.value })}
          className="input h-7 text-xs px-2 w-32"
          min={from}
          max={today()}
        />
      </div>
    </div>
  )
}

import React from 'react'

export default function WeekChart({ transactions }) {
    const days = Array.from({ length: 7 }).map((_, i) => {
        const dayTs = new Date(); dayTs.setHours(0, 0, 0, 0); dayTs.setDate(dayTs.getDate() - i)
        const start = dayTs.getTime();
        const end = start + 24 * 60 * 60 * 1000
        const total = transactions.filter(t => t.ts >= start && t.ts < end).reduce((s, t) => s + t.amount, 0)
        return { label: dayTs.toLocaleDateString(undefined, { weekday: 'short' }), total }
    }).reverse()
    const max = Math.max(...days.map(d => d.total), 1)
    const avg = (days.reduce((s, d) => s + d.total, 0) / 7)
    return (
        <div className="space-y-3">
            <div className="flex gap-2 items-end h-28">
                {days.map(d => (
                    <div key={d.label} className="flex-1 flex flex-col items-center">
                        <div className="w-full h-full flex items-end">
                            <div className="bg-brand rounded-t-md w-full" style={{ height: `${(d.total / max) * 100}%` }} />
                        </div>
                        <div className="text-xs text-slate-500 mt-1">{d.label}</div>
                    </div>
                ))}
            </div>
            <div className="text-sm text-slate-600">7-day avg: £{avg.toFixed(2)}</div>
        </div>
    )
}

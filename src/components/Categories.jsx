import React from 'react'

export default function Categories({ items }) {
    const totals = {}
    items.forEach(t => { totals[t.category] = (totals[t.category] || 0) + t.amount })
    const entries = Object.entries(totals).sort((a, b) => b[1] - a[1])
    if (entries.length === 0) return <div className="text-center text-slate-500 py-8">No spending yet today.</div>
    const max = entries[0][1]
    return (
        <div className="space-y-3">
            {entries.map(([cat, amt]) => (
                <div key={cat} className="card">
                    <div className="flex justify-between mb-2"><div className="font-medium">{cat}</div><div className="font-semibold">£{amt.toFixed(2)}</div></div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden"><div className="h-2 bg-brand" style={{ width: `${(amt / max) * 100}%` }} /></div>
                </div>
            ))}
        </div>
    )
}

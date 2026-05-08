import React from 'react'

const emojiFor = (cat) => {
    return {
        'Food': '☕', 'Shopping': '🛍️', 'Transport': '🚌', 'Entertainment': '🎮', 'Baby': '👶', 'Bills': '💡', 'Other': '🔸'
    }[cat] || '🔸'
}

export default function Transactions({ items, onDelete }) {
    if (!items || items.length === 0) return <div className="text-center text-slate-500 py-8">No transactions yet for today.</div>
    return (
        <div className="space-y-3">
            {items.map(t => (
                <div key={t.id} className="card flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-lg">{emojiFor(t.category)}</div>
                        <div>
                            <div className="font-medium">{t.shop}</div>
                            <div className="text-sm text-slate-500">{t.category} • {new Date(t.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="font-medium">£{t.amount.toFixed(2)}</div>
                        <div className="text-sm text-slate-500">{t.method}</div>
                        <button onClick={() => onDelete(t.id)} className="text-xs text-red-500 mt-1">Delete</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

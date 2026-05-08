import React from 'react'

export default function NavBar({ tab, setTab }) {
    const items = [
        ['overview', '🏠', 'Overview'],
        ['transactions', '📜', 'Transactions'],
        ['add', '➕', 'Add'],
        ['categories', '📊', 'Categories'],
        ['insights', '🔎', 'Insights']
    ]
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t py-2 px-4 safe-bottom" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
            <div className="max-w-md mx-auto flex justify-between">
                {items.map(([id, icon, label]) => (
                    <button key={id} onClick={() => setTab(id)} className={`flex flex-col items-center text-xs ${tab === id ? 'text-brand' : ''}`}>
                        <div className="text-lg">{icon}</div>
                        <div>{label}</div>
                    </button>
                ))}
            </div>
        </nav>
    )
}

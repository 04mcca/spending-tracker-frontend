import React from 'react'

export default function Header({ date }) {
    return (
        <div className="flex items-start justify-between">
            <div>
                <h1 className="text-xl font-semibold">Spending Tracker</h1>
                <div className="text-sm text-slate-500">{date}</div>
            </div>
        </div>
    )
}

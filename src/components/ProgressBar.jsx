import React from 'react'

export default function ProgressBar({ percent }) {
    const p = Math.min(100, Math.max(0, Math.round(percent)))
    return (
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div className={`h-3 ${p > 100 ? 'bg-red-500' : 'bg-brand'} transition-all`} style={{ width: `${Math.min(100, p)}%` }} />
        </div>
    )
}

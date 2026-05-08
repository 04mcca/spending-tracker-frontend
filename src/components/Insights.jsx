import React from 'react'
import WeekChart from './WeekChart'

export default function Insights({ transactions }) {
    return (
        <div className="space-y-4">
            <div className="card">
                <h3 className="font-medium mb-2">Weekly Overview</h3>
                <WeekChart transactions={transactions} />
            </div>
            <div className="card">
                <h3 className="font-medium mb-2">Quick Tips</h3>
                <ul className="text-sm text-slate-600 space-y-1"><li>Set a clear small daily budget.</li><li>Log purchases immediately after Apple Pay.</li><li>Review weekly average to spot trends.</li></ul>
            </div>
        </div>
    )
}

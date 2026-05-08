import React, { useMemo, useState, useEffect, useCallback } from 'react'
import Header from './components/Header'
import ProgressBar from './components/ProgressBar'
import AddExpenseModal from './components/AddExpenseModal'
import Transactions from './components/Transactions'
import Categories from './components/Categories'
import Insights from './components/Insights'
import NavBar from './components/NavBar'
import { fetchExpenses, deleteExpense } from './api/expenses'
import useLocalStorage from './hooks/useLocalStorage'

function formatDate(d) { return d.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }) }

export default function App() {
    const [tab, setTab] = useLocalStorage('st_tab', 'overview')
    const [transactions, setTransactions] = useState([])
    const [budget, setBudget] = useLocalStorage('st_budget', 30)
    const [showAdd, setShowAdd] = useState(false)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [message, setMessage] = useState(null)

    const load = useCallback(async () => {
        setLoading(true); setError(null)
        try {
            const data = await fetchExpenses()
            setTransactions(data)
        } catch (err) {
            setError(err.message || 'Failed to load expenses')
        } finally { setLoading(false) }
    }, [])

    useEffect(() => { load() }, [load])

    const todayStart = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime() }, [])
    const todays = transactions.filter(t => t.ts >= todayStart)
    const spentToday = todays.reduce((s, t) => s + t.amount, 0)
    const percent = (spentToday / (budget || 1)) * 100

    async function handleSave(tx) {
        // After successful creation (modal already posted), close modal, show success, and refresh
        try {
            setShowAdd(false)
            setTab('overview')
            setMessage('Expense added')
            setTimeout(() => setMessage(null), 3000)
            await load()
        } catch (err) {
            console.error('Refresh after save failed', err)
            setError(err.message || 'Refresh failed')
        }
    }

    async function handleDelete(id) {
        try {
            await deleteExpense(id)
            await load()
        } catch (err) {
            console.error('Delete failed', err)
            setError(err.message || 'Delete failed')
        }
    }

    const status = percent > 100 ? 'Over budget' : percent > 75 ? 'Careful now' : 'You\'re on track'

    return (
        <div className="min-h-screen flex flex-col">
            <div className="app-shell max-w-md mx-auto w-full">
                <Header date={formatDate(new Date())} />

                <div className="mt-4 card">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-sm text-slate-500">Spent Today</div>
                            <div className="text-3xl font-semibold">£{spentToday.toFixed(2)}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm text-slate-500">Remaining</div>
                            <div className="text-lg font-semibold">£{Math.max(0, (budget - spentToday)).toFixed(2)}</div>
                        </div>
                    </div>
                    <div className="mt-4 space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-slate-500">Daily budget</div>
                            <input value={budget} onChange={e => setBudget(Number(e.target.value))} className="w-24 text-right p-1 rounded-xl border" />
                        </div>
                        <ProgressBar percent={percent} />
                        <div className="text-sm text-slate-600">{status}</div>
                    </div>
                </div>

                <div className="mt-4">
                    {message && <div className="card text-center text-green-600">{message}</div>}
                    {loading && <div className="card text-center">Loading transactions…</div>}
                    {error && <div className="card text-center text-red-500">{error} <button className="ml-2 underline" onClick={load}>Retry</button></div>}
                    {tab === 'overview' && (
                        <div className="space-y-3">
                            <div className="card">
                                <h3 className="font-medium mb-2">Today</h3>
                                <Transactions items={todays} onDelete={handleDelete} />
                            </div>
                            <div className="card">
                                <h3 className="font-medium mb-2">By Category</h3>
                                <Categories items={todays} />
                            </div>
                        </div>
                    )}

                    {tab === 'transactions' && (
                        <div className="space-y-3">
                            <div className="card">
                                <h3 className="font-medium mb-2">Recent Transactions</h3>
                                <Transactions items={transactions} onDelete={handleDelete} />
                            </div>
                        </div>
                    )}

                    {tab === 'categories' && (
                        <div className="card">
                            <h3 className="font-medium mb-2">Categories</h3>
                            <Categories items={todays} />
                        </div>
                    )}

                    {tab === 'insights' && (
                        <Insights transactions={transactions} />
                    )}
                </div>

                <div className="floating-add">
                    <button onClick={() => { setShowAdd(true); setTab('add') }} className="bg-brand text-white w-16 h-16 rounded-full shadow-lg text-2xl">+</button>
                </div>

            </div>

            <NavBar tab={tab} setTab={(t) => { if (t === 'add') { setShowAdd(true); setTab('add') } else setTab(t) }} />

            {showAdd && <AddExpenseModal onClose={() => setShowAdd(false)} onSave={handleSave} />}
        </div>
    )
}

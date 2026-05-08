const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function mapServerToClient(s) {
    return {
        id: s.id,
        amount: Number(s.amount),
        shop: s.shop || 'Unknown',
        category: s.category || 'Other',
        method: s.payment_method || s.method || 'Card',
        ts: s.created_at ? new Date(s.created_at).getTime() : Date.now()
    }
}

export async function fetchExpenses() {
    const res = await fetch(`${API_URL}/api/expenses`)
    if (!res.ok) {
        const err = await res.text().catch(() => '')
        throw new Error(err || 'Failed to fetch expenses')
    }
    const data = await res.json()
    return data.map(mapServerToClient)
}

export async function createExpense(tx) {
    const body = {
        amount: tx.amount,
        shop: tx.shop,
        category: tx.category,
        paymentMethod: tx.paymentMethod || tx.method || 'Apple Pay'
    }
    const res = await fetch(`${API_URL}/api/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    })
    if (!res.ok) {
        const err = await res.json().catch(() => null)
        throw new Error(err?.error?.message || err?.error || 'Create failed')
    }
    const payload = await res.json()
    const server = payload.expense || payload
    return mapServerToClient(server)
}

export async function deleteExpense(id) {
    const res = await fetch(`${API_URL}/api/expenses/${id}`, { method: 'DELETE' })
    if (!res.ok) {
        const err = await res.text().catch(() => '')
        throw new Error(err || 'Delete failed')
    }
    return await res.json()
}

export default { fetchExpenses, createExpense, deleteExpense }

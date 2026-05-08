import React, { useState } from 'react'
import { categories } from '../utils/storage'
import { createExpense } from '../api/expenses'

export default function AddExpenseModal({ onClose, onSave }) {
  const [amount, setAmount] = useState('')
  const [shop, setShop] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  function validate() {
    const val = parseFloat(amount)
    if (!isFinite(val) || val <= 0) return 'Amount must be greater than 0'
    if (!shop || shop.trim().length === 0) return 'Shop / Description is required'
    if (!category) return 'Category is required'
    return null
  }

  async function save(e) {
    e.preventDefault()
    const clientErr = validate()
    if (clientErr) { setError(clientErr); return }
    const val = parseFloat(amount)
    setSaving(true)
    try {
      setError(null)
      const created = await createExpense({ amount: val, shop: shop || 'Unknown', category, paymentMethod: 'Apple Pay' })
      onSave(created)
      // clear form (optional since modal unmounts) then close
      setAmount(''); setShop(''); setCategory(categories[0])
      onClose()
    } catch (err) {
      console.error('Save failed', err)
      setError(err.message || 'Failed to save expense — is the backend running?')
    } finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-end">
      <form onSubmit={save} className="w-full p-6 bg-white rounded-t-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Add Expense</h3>
          <button type="button" onClick={onClose} className="text-slate-500">Close</button>
        </div>
        <div className="space-y-3">
          <input autoFocus inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount (e.g. 4.50)" className="w-full p-3 rounded-xl border" />
          <input value={shop} onChange={e => setShop(e.target.value)} placeholder="Shop / Description" className="w-full p-3 rounded-xl border" />
          <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-3 rounded-xl border">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input type="hidden" value="Apple Pay" />
          {error && <div className="text-sm text-red-500">{error}</div>}
          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="bg-brand text-white px-4 py-2 rounded-xl">{saving ? 'Saving…' : 'Save'}</button>
          </div>
        </div>
      </form>
    </div>
  )
}

export const sampleTransactions = () => {
    const now = Date.now()
    return [
        { id: 't1', amount: 3.5, shop: 'Coffee Shop', category: 'Food', method: 'Apple Pay', ts: now - 1000 * 60 * 60 },
        { id: 't2', amount: 12.0, shop: 'Grocer', category: 'Shopping', method: 'Apple Pay', ts: now - 1000 * 60 * 60 * 4 },
        { id: 't3', amount: 7.25, shop: 'Bus', category: 'Transport', method: 'Apple Pay', ts: now - 1000 * 60 * 60 * 24 }
    ]
}

export const categories = [
    'Food', 'Shopping', 'Transport', 'Entertainment', 'Baby', 'Bills', 'Other'
]

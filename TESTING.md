Frontend Add Expense testing checklist

- Start backend:
  - `cd spending-tracker-backend` (or your backend folder)
  - `npm run dev` (or `npm start`)
- Start frontend:
  - `cd money_tracking_app`
  - ensure `.env` contains: `VITE_API_URL=http://localhost:3000`
  - `npm run dev`
- In the app UI (Vite dev URL):
  - Tap the bottom + Add button to open the Add Expense screen
  - Fill: `Amount: 2.80`, `Shop: Tesco`, `Category: Food`, (Payment defaults to Apple Pay)
  - Submit -> you should see “Expense added”, the modal closes and the Overview updates
- Verify via API:
  - `curl http://localhost:3000/api/expenses` -> the new Tesco £2.80 entry should appear
- Verify in Supabase:
  - Open your Supabase project dashboard -> Table editor -> `expenses` -> confirm the row is present

Notes:
- Do NOT add Supabase service keys to the frontend `.env`. Only the backend should hold the Service Role key.
- If the frontend shows an error "Failed to load expenses", check the backend is running and `VITE_API_URL` is correct.

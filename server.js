import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(cors())
app.use(express.json())

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'thaluka123'

let orders = []
let calls = []
let orderSeq = 1
let callSeq = 1

function checkAdmin(req, res, next) {
  if (req.headers['x-admin-password'] !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

app.post('/api/orders', (req, res) => {
  const { table, items, total } = req.body
  const order = { id: orderSeq++, table, items, total, status: 'pending', createdAt: new Date().toISOString() }
  orders.push(order)
  res.json(order)
})

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === Number(req.params.id))
  if (!order) return res.status(404).json({ error: 'Not found' })
  res.json(order)
})

app.get('/api/orders', checkAdmin, (req, res) => {
  res.json(orders)
})

app.patch('/api/orders/:id', checkAdmin, (req, res) => {
  const order = orders.find(o => o.id === Number(req.params.id))
  if (!order) return res.status(404).json({ error: 'Not found' })
  order.status = req.body.status
  res.json(order)
})

app.post('/api/calls', (req, res) => {
  const call = { id: callSeq++, table: req.body.table, done: false, createdAt: new Date().toISOString() }
  calls.push(call)
  res.json(call)
})

app.get('/api/calls', checkAdmin, (req, res) => {
  res.json(calls.filter(c => !c.done))
})

app.patch('/api/calls/:id', checkAdmin, (req, res) => {
  const call = calls.find(c => c.id === Number(req.params.id))
  if (!call) return res.status(404).json({ error: 'Not found' })
  call.done = true
  res.json(call)
})

app.use(express.static(path.join(__dirname, 'dist')))

// SPA fallback (Express 5 fix)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

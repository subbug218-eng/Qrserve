const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'thaluka123'

let orders = []
let nextId = 1
let calls = []
let nextCallId = 1

function requireAdmin(req, res, next) {
  const pass = req.headers['x-admin-password']
  if (pass !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

app.post('/api/orders', (req, res) => {
  const { table, items, total } = req.body
  if (!table || !items || items.length === 0) {
    return res.status(400).json({ error: 'Invalid order' })
  }
  const order = {
    id: nextId++,
    table,
    items,
    total,
    status: 'pending',
    createdAt: new Date().toISOString()
  }
  orders.push(order)
  res.json(order)
})

app.get('/api/orders', requireAdmin, (req, res) => {
  res.json(orders)
})

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === Number(req.params.id))
  if (!order) return res.status(404).json({ error: 'Order not found' })
  res.json(order)
})

app.patch('/api/orders/:id', requireAdmin, (req, res) => {
  const order = orders.find(o => o.id === Number(req.params.id))
  if (!order) return res.status(404).json({ error: 'Order not found' })
  if (req.body.status) order.status = req.body.status
  res.json(order)
})

// CALL WAITER
app.post('/api/calls', (req, res) => {
  const { table } = req.body
  if (!table) return res.status(400).json({ error: 'Table required' })
  const call = { id: nextCallId++, table, done: false, createdAt: new Date().toISOString() }
  calls.push(call)
  res.json(call)
})

app.get('/api/calls', requireAdmin, (req, res) => {
  res.json(calls.filter(c => !c.done))
})

app.patch('/api/calls/:id', requireAdmin, (req, res) => {
  const call = calls.find(c => c.id === Number(req.params.id))
  if (!call) return res.status(404).json({ error: 'Call not found' })
  call.done = true
  res.json(call)
})

app.use(express.static(path.join(__dirname, '../dist')))
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'))
})

app.listen(PORT, () => console.log('Server running on port', PORT))

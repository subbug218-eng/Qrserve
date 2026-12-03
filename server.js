import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
app.use(cors())
app.use(express.json())

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || ''

let menu = [
  {id:1,name:'Veg Biryani',price:180},
  {id:2,name:'Chicken Biryani',price:250},
  {id:3,name:'Paneer Butter Masala',price:220},
  {id:4,name:'Cold Drink',price:40},
]
let orders = []
let nextId = 1

function checkAdmin(req, res, next) {
  if (!ADMIN_PASSWORD) return res.status(500).json({error:'Admin password set cheyyaledu'})
  if (req.headers['x-admin-password'] !== ADMIN_PASSWORD) {
    return res.status(401).json({error:'Wrong password'})
  }
  next()
}

app.get('/api/menu', (req,res)=> res.json(menu))

// Kitchen ki matrame: password tho motham orders
app.get('/api/orders', checkAdmin, (req,res)=> res.json(orders.slice().reverse()))

// Customer ki: tana order status matrame
app.get('/api/orders/:id', (req,res)=>{
  const o = orders.find(x=>x.id==req.params.id)
  if (!o) return res.status(404).json({error:'Order dorakaledu'})
  res.json({id:o.id, table:o.table, status:o.status})
})

app.post('/api/orders', (req,res)=>{
  const order = { id: nextId++, status:'pending', ...req.body }
  orders.push(order)
  console.log('New Order:', order)
  res.json(order)
})

app.patch('/api/orders/:id', checkAdmin, (req,res)=>{
  const o = orders.find(x=>x.id==req.params.id)
  if(o) o.status = req.body.status
  res.json(o)
})

const __dirname = path.dirname(fileURLToPath(import.meta.url))
app.use(express.static(path.join(__dirname, 'dist')))

app.use((req,res)=>{
  if(req.path.startsWith('/api')) return res.status(404).json({error:'Not found'})
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

const PORT = process.env.PORT || 3001
app.listen(PORT, '0.0.0.0', ()=> console.log('Server running on port', PORT))

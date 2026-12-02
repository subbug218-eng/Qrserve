import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
app.use(cors())
app.use(express.json())

let menu = [
  {id:1,name:'Veg Biryani',price:180},
  {id:2,name:'Chicken Biryani',price:250},
  {id:3,name:'Paneer Butter Masala',price:220},
  {id:4,name:'Cold Drink',price:40},
]
let orders = []
let nextId = 1

app.get('/api/menu', (req,res)=> res.json(menu))
app.get('/api/orders', (req,res)=> res.json(orders.slice().reverse()))

app.post('/api/orders', (req,res)=>{
  const order = { id: nextId++, status:'pending', ...req.body }
  orders.push(order)
  console.log('New Order:', order)
  res.json(order)
})

app.patch('/api/orders/:id', (req,res)=>{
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

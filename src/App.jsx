import { useState, useEffect } from 'react'

const API = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '')

function App() {
  const params = new URLSearchParams(window.location.search)
  const kitchenMode = params.get('kitchen') === '1'
  const table = params.get('table') || 'T1'

  if (kitchenMode) return <Kitchen />
  if (params.get('table')) return <Menu table={table} />
  return <Home />
}

// HOME - QR CODES
function Home() {
  const tables = ['T1','T2','T3','T4','T5','T6']
  return (
    <div style={{padding:20, textAlign:'center', fontFamily:'sans-serif'}}>
      <h1>🍽️ My Restaurant</h1>
      <p>Scan any table QR to order</p>
      <div style={{display:'flex', flexWrap:'wrap', gap:20, justifyContent:'center'}}>
        {tables.map(t => (
          <div key={t} style={{border:'1px solid #ddd', padding:15, borderRadius:12}}>
            <h2>{t}</h2>
            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`${window.location.origin}/?table=${t}`)}`} alt={t} />
            <p>Scan to Order</p>
          </div>
        ))}
      </div>
      <br/>
      <a href="/?kitchen=1">Open Kitchen Dashboard →</a>
    </div>
  )
}

// MENU - CUSTOMER
function Menu({ table }) {
  const [menu, setMenu] = useState([])
  const [cart, setCart] = useState({})
  const [placed, setPlaced] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [status, setStatus] = useState('pending')
  const [placing, setPlacing] = useState(false)

  useEffect(() => {
    fetch(`${API}/api/menu`)
      .then(r => {
        if (!r.ok) throw new Error('Menu load failed')
        return r.json()
      })
      .then(setMenu)
      .catch(() => setMenu([
        {id:1,name:'Veg Biryani',price:180},
        {id:2,name:'Chicken Biryani',price:250},
        {id:3,name:'Paneer Butter Masala',price:220},
        {id:4,name:'Cold Drink',price:40},
      ]))
  }, [])

  // LIVE STATUS POLLING
  useEffect(() => {
    if (!placed || !orderId) return
    const loadStatus = () => {
      fetch(`${API}/api/orders`)
        .then(r => r.json())
        .then(orders => {
          const my = orders.find(o => o.id === orderId)
          if (my) setStatus(my.status)
        })
        .catch(() => {})
    }
    loadStatus()
    const t = setInterval(loadStatus, 2000)
    return () => clearInterval(t)
  }, [placed, orderId])

  const add = (id) => setCart(c => ({...c, [id]:(c[id]||0)+1}))
  const total = menu.reduce((s,m)=> s + (cart[m.id]||0)*m.price, 0)

  const placeOrder = async () => {
    const items = menu.filter(m=>cart[m.id]).map(m=>({name:m.name, qty:cart[m.id], price:m.price}))
    if(items.length===0) return alert('Add items first')

    setPlacing(true)
    try {
      const res = await fetch(`${API}/api/orders`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({table, items, total})
      })
      if (!res.ok) throw new Error('Server error')

      const data = await res.json().catch(() => null)
      if (data && data.id) {
        setOrderId(data.id)
      } else {
        const orders = await fetch(`${API}/api/orders`).then(r=>r.json()).catch(()=>[])
        const mine = orders.filter(o=>o.table===table)
        if (mine.length) setOrderId(mine[mine.length-1].id)
      }

      setStatus('pending')
      setPlaced(true)
      setCart({})
    } catch (e) {
      alert('Order vellaledu. Server connection check cheyyi.')
    } finally {
      setPlacing(false)
    }
  }

  if (placed) {
    const steps = ['pending','preparing','ready','served']
    const labels = {pending:'⏳ Pending', preparing:'👨‍🍳 Preparing', ready:'✅ Ready', served:'🍽️ Served'}
    const current = steps.indexOf(status)
    return (
      <div style={{padding:30, textAlign:'center', fontFamily:'sans-serif', maxWidth:500, margin:'auto'}}>
        <h1>✅ Order Placed!</h1>
        <p>Table {table} {orderId ? `- Order #${orderId}` : ''}</p>
        <h2 style={{background:'#dcfce7', color:'#14532d', padding:12, borderRadius:10}}>{labels[status] || status}</h2>
        <div style={{textAlign:'left', margin:'20px 0'}}>
          {steps.map((s,i)=>(
            <div key={s} style={{padding:10, marginBottom:8, borderRadius:8, background: i<=current ? '#22c55e' : '#eee', color: i<=current ? 'white' : '#333'}}>
              {i < current ? '✓ ' : i === current ? '● ' : '○ '} {labels[s]}
            </div>
          ))}
        </div>
        <p>Status automatic ga update avuthundi, refresh cheyyalsina avasaram ledu.</p>
        <button onClick={()=>{setPlaced(false); setOrderId(null); setStatus('pending')}} style={{padding:12, borderRadius:10}}>Order More</button>
      </div>
    )
  }

  return (
    <div style={{padding:16, fontFamily:'sans-serif', maxWidth:500, margin:'auto'}}>
      <h1>🍽️ Menu - Table {table}</h1>
      {menu.map(m=>(
        <div key={m.id} style={{display:'flex', justifyContent:'space-between', border:'1px solid #ddd', padding:12, marginBottom:10, borderRadius:10}}>
          <div><b>{m.name}</b><br/>₹{m.price}</div>
          <div>
            <button onClick={()=>add(m.id)}>Add +</button>
            <span style={{margin:'0 8px'}}>{cart[m.id]||0}</span>
          </div>
        </div>
      ))}
      <h2>Total: ₹{total}</h2>
      <button onClick={placeOrder} disabled={placing} style={{width:'100%', padding:14, background:'#22c55e', color:'white', fontSize:18, border:'none', borderRadius:10, opacity: placing ? 0.6 : 1}}>
        {placing ? 'Placing Order...' : 'Place Order'}
      </button>
    </div>
  )
}

// KITCHEN DASHBOARD
function Kitchen() {
  const [orders, setOrders] = useState([])

  const load = () => {
    fetch(`${API}/api/orders`).then(r=>r.json()).then(setOrders).catch(()=>{})
  }
  useEffect(()=>{ load(); const t=setInterval(load, 2000); return ()=>clearInterval(t) }, [])

  const update = async (id, status) => {
    try {
      const res = await fetch(`${API}/api/orders/${id}`, {
        method:'PATCH', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({status})
      })
      if (!res.ok) throw new Error('Update failed')
      load()
    } catch (e) {
      alert('Status update avvaledu. Server connection check cheyyi.')
    }
  }

  const activeOrders = orders.filter(o => o.status !== 'served')

  return (
    <div style={{padding:20, fontFamily:'sans-serif'}}>
      <h1>👨‍🍳 Kitchen Dashboard</h1>
      <p>{activeOrders.length} Active Orders | Auto-refresh every 2 sec</p>
      {activeOrders.length===0 && <p>No active orders. Phone lo order pettu.</p>}
      <div style={{display:'flex', flexWrap:'wrap', gap:15}}>
        {activeOrders.map(o=>(
          <div key={o.id} style={{border:'2px solid #333', padding:15, borderRadius:12, width:260, background: o.status==='ready' ? '#dcfce7' : '#fff'}}>
            <h2>Table {o.table} - #{o.id}</h2>
            <p>Status: <b>{o.status}</b></p>
            {o.items?.map((it,i)=><div key={i}>{it.qty} x {it.name}</div>)}
            <p><b>Total: ₹{o.total}</b></p>
            <button onClick={()=>update(o.id,'preparing')}>Preparing</button>{' '}
            <button onClick={()=>update(o.id,'ready')}>Ready ✅</button>{' '}
            <button onClick={()=>update(o.id,'served')}>Served</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
import { useState, useEffect, useRef } from 'react'
import QRCode from 'qrcode'

const API = ''

const MENU = [
  { id: 1, name: 'Idli (2 pcs)', price: 40, veg: true, category: 'Breakfast', emoji: '🍥' },
  { id: 2, name: 'Masala Dosa', price: 70, veg: true, category: 'Breakfast', emoji: '🥞' },
  { id: 3, name: 'Vada (2 pcs)', price: 50, veg: true, category: 'Breakfast', emoji: '🍩' },
  { id: 4, name: 'Poori', price: 60, veg: true, category: 'Breakfast', emoji: '🫓' },
  { id: 5, name: 'Upma', price: 50, veg: true, category: 'Breakfast', emoji: '🍚' },
  { id: 6, name: 'Filter Coffee', price: 25, veg: true, category: 'Drinks', emoji: '☕' },
  { id: 7, name: 'Tea', price: 20, veg: true, category: 'Drinks', emoji: '🍵' },
  { id: 8, name: 'Chicken Biryani', price: 180, veg: false, category: 'Main Course', emoji: '🍗' },
  { id: 9, name: 'Veg Biryani', price: 120, veg: true, category: 'Main Course', emoji: '🍚' },
  { id: 10, name: 'Paneer Butter Masala', price: 160, veg: true, category: 'Main Course', emoji: '🧀' },
  { id: 11, name: 'Chicken Curry', price: 170, veg: false, category: 'Main Course', emoji: '🍛' },
  { id: 12, name: 'Butter Naan', price: 40, veg: true, category: 'Main Course', emoji: '🫓' },
  { id: 13, name: 'Gulab Jamun', price: 50, veg: true, category: 'Desserts', emoji: '🍮' },
  { id: 14, name: 'Ice Cream', price: 60, veg: true, category: 'Desserts', emoji: '🍨' },
]

const CATEGORIES = ['All', 'Breakfast', 'Main Course', 'Drinks', 'Desserts']

export default function App() {
  const params = new URLSearchParams(window.location.search)
  const table = params.get('table') || 'T1'
  const page = params.get('page')

  const [category, setCategory] = useState('All')
  const [vegOnly, setVegOnly] = useState(false)
  const [cart, setCart] = useState({})
  const [orderId, setOrderId] = useState(null)
  const [orderStatus, setOrderStatus] = useState('')
  const [called, setCalled] = useState(false)

  const [adminPass, setAdminPass] = useState('')
  const [orders, setOrders] = useState([])
  const [calls, setCalls] = useState([])
  const [qrImages, setQrImages] = useState({})
  const printableRef = useRef(null)

  const filtered = MENU.filter(item =>
    (category === 'All' || item.category === category) &&
    (!vegOnly || item.veg)
  )

  const cartItems = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ...MENU.find(m => m.id === Number(id)), qty }))

  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0)

  function changeQty(id, delta) {
    setCart(prev => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) }))
  }

  async function placeOrder() {
    const res = await fetch(`${API}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ table, items: cartItems.map(i => ({ name: i.name, price: i.price, qty: i.qty })), total })
    })
    const data = await res.json()
    setOrderId(data.id)
    setOrderStatus(data.status)
    setCart({})
  }

  async function callWaiter() {
    await fetch(`${API}/api/calls`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ table })
    })
    setCalled(true)
    setTimeout(() => setCalled(false), 30000)
  }

  useEffect(() => {
    if (!orderId) return
    const t = setInterval(async () => {
      const res = await fetch(`${API}/api/orders/${orderId}`)
      const data = await res.json()
      setOrderStatus(data.status)
    }, 3000)
    return () => clearInterval(t)
  }, [orderId])

  async function loadAdmin() {
    const headers = { 'x-admin-password': adminPass }
    const r1 = await fetch(`${API}/api/orders`, { headers })
    if (r1.ok) setOrders(await r1.json())
    const r2 = await fetch(`${API}/api/calls`, { headers })
    if (r2.ok) setCalls(await r2.json())
  }

  useEffect(() => {
    if (page !== 'admin' || !adminPass) return
    loadAdmin()
    const t = setInterval(loadAdmin, 3000)
    return () => clearInterval(t)
  }, [page, adminPass])

  async function updateStatus(id, status) {
    await fetch(`${API}/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPass },
      body: JSON.stringify({ status })
    })
    loadAdmin()
  }

  async function doneCall(id) {
    await fetch(`${API}/api/calls/${id}`, {
      method: 'PATCH',
      headers: { 'x-admin-password': adminPass }
    })
    loadAdmin()
  }

  useEffect(() => {
    if (page !== 'qr') return
    async function gen() {
      const imgs = {}
      for (let i = 1; i <= 10; i++) {
        imgs[`T${i}`] = await QRCode.toDataURL(`${window.location.origin}/?table=T${i}`, { width: 400 })
      }
      setQrImages(imgs)
    }
    gen()
  }, [page])

  function printQRs() {
    const content = printableRef.current.innerHTML
    const w = window.open('', '_blank')
    w.document.write(`<html><head><title>Table QR Codes</title><style>
      * { margin:0; padding:0; box-sizing:border-box; font-family:sans-serif; }
      .qr-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:20px; }
      .qr-card { border:3px solid #dc2626; border-radius:18px; padding:20px; text-align:center; page-break-inside:avoid; }
      .qr-header h2 { color:#dc2626; font-size:20px; }
      .qr-header p { color:#555; font-size:13px; }
      .table-badge { display:inline-block; background:#dc2626; color:white; font-weight:bold; padding:6px 20px; border-radius:20px; margin:12px 0; font-size:18px; }
      .qr-img { width:200px; height:200px; }
      .qr-steps { color:#333; font-size:13px; }
      .qr-note { color:#16a34a; font-size:12px; }
    </style></head><body>${content}</body></html>`)
    w.document.close()
    w.focus()
    setTimeout(() => w.print(), 500)
  }

  if (page === 'qr') {
    return (
      <div style={{ padding: 20 }}>
        <h1 style={{ textAlign: 'center', color: '#dc2626' }}>Table QR Codes</h1>
        <div style={{ textAlign: 'center', margin: 16 }}>
          <button onClick={printQRs} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '12px 28px', borderRadius: 10, fontSize: 16, cursor: 'pointer' }}>🖨️ Print All QR Codes</button>
        </div>
        <div ref={printableRef}>
          <div className="qr-grid">
            {Object.entries(qrImages).map(([t, img]) => (
              <div className="qr-card" key={t}>
                <div className="qr-header">
                  <div style={{ fontSize: 34 }}>🍽️</div>
                  <h2>Thaluka Restaurant</h2>
                  <p>Scan • Order • Enjoy</p>
                </div>
                <div className="table-badge">TABLE {t}</div>
                <div><img className="qr-img" src={img} alt={t} /></div>
                <h3>Scan to Order</h3>
                <p className="qr-steps">1. Open camera &nbsp; 2. Scan QR &nbsp; 3. Order food</p>
                <p className="qr-note">No app needed • Free</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (page === 'admin') {
    return (
      <div style={{ padding: 20, maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ color: '#dc2626' }}>🍽️ Admin - Orders</h1>
        <div style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
          <input type="password" placeholder="Admin password" value={adminPass} onChange={e => setAdminPass(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 8, border: '1px solid #ccc' }} />
          <button onClick={loadAdmin} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '12px 20px', borderRadius: 8, cursor: 'pointer' }}>Load</button>
        </div>

        {calls.length > 0 && (
          <div style={{ background: '#fef3c7', border: '2px solid #f59e0b', borderRadius: 12, padding: 16, marginBottom: 20 }}>
            <h2 style={{ color: '#b45309' }}>🔔 Waiter Calls</h2>
            {calls.map(c => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
                <span style={{ fontSize: 18, fontWeight: 'bold' }}>Table {c.table} is calling!</span>
                <button onClick={() => doneCall(c.id)} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}>Done</button>
              </div>
            ))}
          </div>
        )}

        {orders.slice().reverse().map(o => (
          <div key={o.id} style={{ background: 'white', borderRadius: 12, padding: 16, marginBottom: 14, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <b>Order #{o.id} • Table {o.table}</b>
              <span style={{ fontWeight: 'bold', color: o.status === 'ready' ? '#16a34a' : o.status === 'preparing' ? '#f59e0b' : '#dc2626' }}>{o.status.toUpperCase()}</span>
            </div>
            {o.items.map((i, idx) => <div key={idx}>{i.qty} × {i.name} — ₹{i.price * i.qty}</div>)}
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>Total: ₹{o.total}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button onClick={() => updateStatus(o.id, 'preparing')} style={{ background: '#f59e0b', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Preparing</button>
              <button onClick={() => updateStatus(o.id, 'ready')} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Ready</button>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 16, paddingBottom: 120 }}>
      <div style={{ background: '#dc2626', color: 'white', borderRadius: 16, padding: 20, textAlign: 'center' }}>
        <div style={{ fontSize: 36 }}>🍽️</div>
        <h1 style={{ margin: '4px 0' }}>Thaluka Restaurant</h1>
        <p>Table {table}</p>
        <button
          onClick={callWaiter}
          disabled={called}
          style={{ marginTop: 12, background: called ? '#16a34a' : '#f97316', color: 'white', border: 'none', padding: '12px 26px', borderRadius: 24, fontSize: 16, fontWeight: 'bold', cursor: called ? 'default' : 'pointer' }}
        >
          {called ? '✅ Waiter is coming!' : '🔔 Call Waiter'}
        </button>
      </div>

      {orderId && (
        <div style={{ background: '#ecfdf5', border: '1px solid #16a34a', borderRadius: 12, padding: 14, marginTop: 16, textAlign: 'center' }}>
          <b>Order #{orderId} placed!</b>
          <div>Status: <b style={{ color: '#16a34a' }}>{orderStatus.toUpperCase()}</b></div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '18px 0 10px' }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategory(c)} style={{ padding: '8px 16px', borderRadius: 20, border: 'none', cursor: 'pointer', background: category === c ? '#dc2626' : '#fee2e2', color: category === c ? 'white' : '#dc2626', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{c}</button>
        ))}
      </div>

      <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} />
        <span>🟢 Veg only</span>
      </label>

      {filtered.map(item => (
        <div key={item.id} style={{ background: 'white', borderRadius: 12, padding: 14, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 'bold' }}>{item.emoji} {item.name} {item.veg ? '🟢' : '🔴'}</div>
            <div style={{ color: '#dc2626', fontWeight: 'bold' }}>₹{item.price}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => changeQty(item.id, -1)} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid #dc2626', background: 'white', color: '#dc2626', fontSize: 18, cursor: 'pointer' }}>−</button>
            <b>{cart[item.id] || 0}</b>
            <button onClick={() => changeQty(item.id, 1)} style={{ width: 32, height: 32, borderRadius: 8, border: 'none', background: '#dc2626', color: 'white', fontSize: 18, cursor: 'pointer' }}>+</button>
          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', padding: 16, boxShadow: '0 -2px 12px rgba(0,0,0,0.12)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div><b>{cartItems.reduce((s, i) => s + i.qty, 0)} items</b><div style={{ color: '#dc2626', fontWeight: 'bold', fontSize: 18 }}>₹{total}</div></div>
          <button onClick={placeOrder} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '14px 28px', borderRadius: 10, fontSize: 16, fontWeight: 'bold', cursor: 'pointer' }}>Place Order</button>
        </div>
      )}
    </div>
  )
}

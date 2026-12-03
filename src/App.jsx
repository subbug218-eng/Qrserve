import { useState, useEffect } from 'react'

const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

// MENU - Pithapuram Vari Thaluka
const M = (cat, items) => items.map(([name, price]) => ({ cat, name, price }))
const MENU = [
  ...M('Veg Soup', [['Creamy Classic Tomato Soup',129],['Brunt Garlic Soup',129],['Veg Sweet Corn Soup',129],['Veg Soup Hot & Sour',129],['Veg Talumein',129],['Veg Manchow Soup',129],['Cream Of Spinach',129],['Veg Lemon Coriander Soup',129]]),
  ...M('Non-Veg Soup', [['Chicken Sweet Corn Soup',159],['Chicken Talumein',159],['Pithapuram Spl Brunt Garlic Chicken Soup',159],['Hot & Sour Chicken Soup',159],['Chicken Manchow Soup',159],['Chicken Lemon Coriander Soup',159]]),
  ...M('Salads', [['Green Salad',99],['Caesar Veg Salad',149],['Smoke Veg Salad',149],['Russian Veg Salad',149],['Caesar Chicken Salad',179],['Smoke Chicken Salad',179],['Russian Chicken Salad',179]]),
  ...M('Raita', [['Alu Mint Raita',99],['Onion Raita',99],['Mixed Fruit Raita',99]]),
  ...M('Indian Starters', [['Chicken Pepper',279],['Mutton Pepper Fry',419],['Fish Amritshari Fry',399],['Mushroom Pepper Fry',269],['Paneer Pepper Fry',269]]),
  ...M('Chinese Veg Starters', [['Veg Crispy Salt & Pepper',249],['Oriental Style Veg Manchurian Dry',249],['Gobhi Manchurian',249],['Vilayati Chilli Paneer',269],['Paneer Manchurian',269],['Mushroom Chilli',269],['Baby Corn Manchurian',249],['Crispy Corn',249],['Paneer 65',269]]),
  ...M('Chinese Chicken Starters', [['Egg Chilly',229],['Egg Manchurian',229],['Indo Chilli Chicken',289],['Chicken 65',289],['Chicken Majestic',289],['Chicken Manchurian',289],['Schezwan Chicken',289],['Dragon Chicken',289],['Shanghai Chicken',289],['Chicken 555',289],['Chicken Lollypop',289],['Honey Chilli Chicken With Sesame Seeds',289],['Garlic Chicken With Cashew Nut',289],['Diced Chicken In Devil Sauce',289],['Drums of Heaven',289],['Spicy Coriander Chicken',289]]),
  ...M('Chinese Fish & Prawns Starters', [['Chinese Fish Starter',289],['Ginger Fish',379],['Pepper Fish',379],['Fish Hot Garlic Sauce',379],['Chilli Fish',379],['Apollo Fish',379],['Chilli Prawns',399],['Garlic Prawns',399],['Ginger Prawns',399],['Loose Prawns',399]]),
  ...M('Tandoori Veg Starters', [['Paneer Reshami Tikka',269],['Paneer Malai Tikka',269],['Paneer Irani Tikka',269],['Veg Sheek Kebab',269],['Paneer Pahadi Tikka',269],['Tandoori Subz Khajana',599]]),
  ...M('Tandoori Non-Veg Starters', [['Murgh Shole Kebab (8pcs)',299],['Garlic Kebab (8pcs)',299],['Pahadi Kebab (8pcs)',299],['Malai Kebab (8pcs)',299],['Afghani Murgh Tikka (8pcs)',299],['Chicken Tikka (8pcs)',299],['Tangadi Kebab (2pcs)',229],['Murgh Banjara Kebab (8pcs)',299],['Tandoori Chicken Full',450],['Tandoori Chicken Half',279],['Hyderabadi Mutton Sheek Kebab',419],['Kasundi Fish Tikka',399],['Ajwain Fish Tikka',399],['Fish Tikka Hyderabadi',399],['Mix Non-Veg Platter',1199],['Chicken Platter (5 Types)',899],['Murgh Reshami Kebab (8pcs)',299]]),
  ...M('Veg Biryani', [['Mini Veg Biryani (Serves 1)',150],['Veg Biryani (Serves 1-2)',250],['Veg Biryani Family Pack (Serves 3-4)',480],['Veg Biryani Family Pack with Veg Manchurian',650],['Mini Paneer Biryani (Serves 1)',170],['Paneer Biryani (Serves 1-2)',300],['Paneer Tikka Biryani (Serves 1-2)',300],['Paneer Biryani Family Pack (Serves 3-4)',600],['Paneer Biryani Family Pack with Chilly Paneer',650],['Mushroom Tikka Biryani (Serves 1-2)',349],['Kaju Biryani (Serves 1-2)',450],['Kaju Paneer Biryani (Serves 1-2)',350]]),
  ...M('Zaffrani Chicken Biryani', [['Zaffrani Mini Chicken Biryani (Serves 1)',190],['Zaffrani Chicken Biryani (Serves 1-2)',300],['Zaffrani Spl Chicken Biryani (Serves 2)',400],['Zaffrani Chicken Family Pack Biryani (Serves 3-4)',720],['Egg Biryani (Serves 2)',200],['Biryani Rice',170],['Boiled Egg 1 Pcs',15],['Extra Pcs Chicken',100]]),
  ...M('Zaffrani Mutton Biryani', [['Zaffrani Mini Mutton Biryani (Serves 1)',220],['Zaffrani Mutton Biryani (Serves 1-2)',380],['Zaffrani SPL Mutton Biryani (Serves 2)',480],['Zaffrani Double Gosht Biryani (Serves 2)',650],['Zaffrani Mutton Family Pack Biryani (Serves 3-4)',800]]),
  ...M('Sea Food Biryani', [['Mini Fish Biryani (Serves 1)',220],['Fish Biryani (Serves 1-2)',350],['Mini Prawns Biryani (Serves 1)',220],['Prawn Biryani (Serves 1-2)',350]]),
  ...M('Fried Rice', [['Veg Fried Rice',199],['Veg Schezwan Fried Rice',199],['Chilli Garlic Fried Rice',199],['Egg Fried Rice',179],['Chicken Schezwan Fried Rice',219],['Chicken Fried Rice',219],['Prawn Fried Rice',239],['Mixed Non-Veg Fried Rice',259]]),
  ...M('Noodles', [['Veg Hakka Noodles',179],['Veg Chilli Garlic Noodles',179],['Veg Schezwan Noodles',179],['Egg Noodles',179],['Chicken Noodles',199],['Prawn Noodles',199],['Mix Noodles',259]]),
  ...M('Rice & Pulao', [['Paneer Pulao',199],['Veg Pulao',199],['Jeera Rice',179],['Curd Rice',149],['Steamed Rice',149]]),
  ...M('Veg Main Course', [['Paneer Tikka Masala',289],['Kaju Paneer Masala',299],['Kaju Masala',299],['Shahi Paneer',329],['Paneer Butter Masala',289],['Kadai Paneer',289],['Paneer Lababdar',269],['Kadai Vegetable',269],['Veg Diwani Handi',269],['Paneer Methi Chaman',269],['Palak Corn',269],['Vegetable Do Pyaza',269],['Subz Mohani',269],['Mushroom Masala',299],['Dal Fry',159],['Yellow Dal Tadka',159],['Dal Makhani',159]]),
  ...M('Chicken Main Course', [['Pithapuram Spl Party Pack',999],['Chicken Masala',329],['Chicken Lazeez',329],['Chicken Tikka Lababdar',329],['Kadai Chicken',329],['Butter Chicken',329],['Chicken Hyderabadi',329],['Pithapuram Spl Chicken Curry',329],['Egg Masala',269]]),
  ...M('Mutton Main Course', [['Bhuna Ghost Adraki',349],['Mutton Rogan Josh',349],['Mutton Do Pyaza',349],['Mutton Mughlai',349],['Kadai Mutton',349],['Mutton Rahra',349],['Rajasthani Laal Maas',349],['Pithapuram Spl Curry Mutton',349],['Mutton Keema Masala',349]]),
  ...M('Shawarma', [['Paneer Tikka Shawarma',140],['Chicken 65 Shawarma',140],['Chicken Shawarma with Salad',130],['Spl Chicken Shawarma',140],['Chicken Cheese Shawarma',160]]),
  ...M('Haleem', [['Mutton Haleem (Wed & Sun Only)',299],['Spl Mutton Haleem (Wed & Sun Only)',399],['Mutton Haleem Family Pack (Wed & Sun Only)',699]]),
  ...M('Mutton Paya', [['Mutton Paya',170],['Extra Pcs Paya',90],['Paya Naan',25],['Mutton Shorba',100]]),
  ...M('Chicken Grill', [['Grill Chicken Half',229],['Grill Chicken Full',450],['Extra Mayonnaise',25]]),
  ...M('Indian Breads', [['Tandoori Roti',29],['Roomali Roti',25],['Butter Roti',35],['Plain Naan',35],['Butter Naan',39],['Pudina Paratha / Lachha Paratha',39],['Aloo Paratha',59],['Paneer Paratha',59],['Butter Garlic Naan',49],['Masala Kulcha',39]]),
  ...M('Desserts', [['Chocolate Walnut Brownie with Ice Cream',169],['Qubani ka Meetha',99],['Double ka Meetha',99],['Gajar Halwa (Seasonal)',149],['Kaddu Ki Kheer',149],['Choice of Ice Cream',99]]),
  ...M('Beverages', [['Assorted Cold Drinks 300ml',49],['Packaged Drinking Water',20],['Fresh Lime Water',59],['Fresh Lime Soda',30],['Irani Tea',35],['Coffee',35]]),
].map((m, i) => ({ id: i + 1, ...m }))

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
      <h1>🍽️ Pithapuram Vari Thaluka</h1>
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
  const [cart, setCart] = useState({})
  const [placed, setPlaced] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [status, setStatus] = useState('pending')
  const [placing, setPlacing] = useState(false)
  const [search, setSearch] = useState('')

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
  const remove = (id) => setCart(c => ({...c, [id]:Math.max(0,(c[id]||0)-1)}))
  const total = MENU.reduce((s,m)=> s + (cart[m.id]||0)*m.price, 0)
  const itemCount = Object.values(cart).reduce((s,q)=>s+q,0)

  const placeOrder = async () => {
    const items = MENU.filter(m=>cart[m.id]).map(m=>({name:m.name, qty:cart[m.id], price:m.price}))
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

  const filtered = MENU.filter(m => m.name.toLowerCase().includes(search.toLowerCase()))
  const cats = [...new Set(filtered.map(m => m.cat))]

  return (
    <div style={{padding:16, fontFamily:'sans-serif', maxWidth:500, margin:'auto', paddingBottom:90}}>
      <h1>🍽️ Pithapuram Vari Thaluka</h1>
      <p>Menu - Table {table}</p>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Item search cheyyi... (ex: biryani)" style={{width:'100%', padding:12, borderRadius:10, border:'1px solid #ccc', marginBottom:15, boxSizing:'border-box'}} />
      {cats.map(cat => (
        <div key={cat}>
          <h2 style={{background:'#dc2626', color:'white', padding:'8px 12px', borderRadius:8}}>{cat}</h2>
          {filtered.filter(m=>m.cat===cat).map(m=>(
            <div key={m.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', border:'1px solid #ddd', padding:12, marginBottom:10, borderRadius:10}}>
              <div><b>{m.name}</b><br/>₹{m.price}</div>
              <div style={{display:'flex', alignItems:'center', gap:6}}>
                <button onClick={()=>remove(m.id)} style={{width:32, height:32, borderRadius:8}}>-</button>
                <span style={{minWidth:20, textAlign:'center'}}>{cart[m.id]||0}</span>
                <button onClick={()=>add(m.id)} style={{width:32, height:32, borderRadius:8, background:'#22c55e', color:'white', border:'none'}}>+</button>
              </div>
            </div>
          ))}
        </div>
      ))}
      <div style={{position:'fixed', bottom:0, left:0, right:0, background:'white', borderTop:'1px solid #ddd', padding:12}}>
        <div style={{maxWidth:500, margin:'auto'}}>
          <div style={{display:'flex', justifyContent:'space-between', marginBottom:8}}><b>{itemCount} items</b><b>Total: ₹{total}</b></div>
          <button onClick={placeOrder} disabled={placing} style={{width:'100%', padding:14, background:'#22c55e', color:'white', fontSize:18, border:'none', borderRadius:10, opacity: placing ? 0.6 : 1}}>
            {placing ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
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

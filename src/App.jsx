import { useState, useEffect, useRef } from 'react'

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

const NONVEG_WORDS = ['chicken','mutton','egg','fish','prawn','gosht','haleem','paya','shorba','tangadi','murgh','non-veg','non veg','party pack','platter','keema','laal maas','rogan','kebab','tikka chicken']
function isVeg(item) {
  const text = (item.name + ' ' + item.cat).toLowerCase()
  if (item.cat.includes('Non-Veg') || item.cat.includes('Chicken') || item.cat.includes('Mutton') || item.cat.includes('Sea Food') || item.cat.includes('Haleem') || item.cat.includes('Paya') || item.cat.includes('Grill')) return false
  return !NONVEG_WORDS.some(w => text.includes(w))
}

const CAT_EMOJI = {
  'Veg Soup':'🍲','Non-Veg Soup':'🍲','Salads':'🥗','Raita':'🥣','Indian Starters':'🔥',
  'Chinese Veg Starters':'🥟','Chinese Chicken Starters':'🍗','Chinese Fish & Prawns Starters':'🦐',
  'Tandoori Veg Starters':'🧀','Tandoori Non-Veg Starters':'🍢','Veg Biryani':'🍚',
  'Zaffrani Chicken Biryani':'🍗','Zaffrani Mutton Biryani':'🍖','Sea Food Biryani':'🦐',
  'Fried Rice':'🍚','Noodles':'🍜','Rice & Pulao':'🍚','Veg Main Course':'🥘',
  'Chicken Main Course':'🍗','Mutton Main Course':'🍖','Shawarma':'🌯','Haleem':'🍲',
  'Mutton Paya':'🍲','Chicken Grill':'🔥','Indian Breads':'🫓','Desserts':'🍮','Beverages':'🥤'
}

function App() {
  const params = new URLSearchParams(window.location.search)
  const kitchenMode = params.get('kitchen') === '1'
  const table = params.get('table') || 'T1'
  if (kitchenMode) return <Kitchen />
  if (params.get('table')) return <Menu table={table} />
  return <Home />
}

// HOME - QR PRINT CARDS
function Home() {
  const tables = ['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10']

  return (
    <div style={{padding:20, textAlign:'center', fontFamily:'sans-serif', background:'#fff8f0', minHeight:'100vh', color:'#111'}}>
      <div className="no-print" style={{maxWidth:700, margin:'auto'}}>
        <h1 style={{color:'#111'}}>🍽️ Pithapuram Vari Thaluka</h1>
        <p style={{color:'#333'}}>Table QR cards print cheyyadaniki kinda button click cheyyi.</p>
        <button
          onClick={() => window.print()}
          style={{padding:'14px 24px', background:'#dc2626', color:'white', border:'none', borderRadius:12, fontSize:18, fontWeight:'bold', margin:'14px 0 24px'}}
        >
          🖨️ Print QR Cards
        </button>
        <p style={{color:'#555', marginBottom:20}}>Print ayyaka cards cut chesi prathi table meeda pettukovachu.</p>
        <a href="/?kitchen=1">Open Kitchen Dashboard →</a>
      </div>

      <div className="qr-grid">
        {tables.map(t => {
          const url = `${window.location.origin}/?table=${t}`
          return (
            <div key={t} className="qr-card">
              <div className="qr-header">
                <div style={{fontSize:30}}>🍽️</div>
                <h2>Pithapuram Vari Thaluka</h2>
                <p>Authentic Taste • Fresh & Hot</p>
              </div>

              <div className="table-badge">TABLE {t}</div>

              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(url)}`}
                alt={t}
                className="qr-img"
              />

              <h3>QR Scan Cheyyi</h3>
              <p className="qr-steps">Menu chudu → Items select cheyyi → Order confirm cheyyi</p>
              <p className="qr-note">Nee order direct ga kitchen ki velthundi</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Menu({ table }) {
  const [cart, setCart] = useState({})
  const [placed, setPlaced] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [status, setStatus] = useState('pending')
  const [placing, setPlacing] = useState(false)
  const [search, setSearch] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [lastOrder, setLastOrder] = useState([])
  const [called, setCalled] = useState(false)

  const callWaiter = async () => {
    try {
      const res = await fetch(`${API}/api/calls`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({table})
      })
      if (!res.ok) throw new Error('failed')
      setCalled(true)
      alert('🔔 Waiter ki message vellindi. Konchem wait cheyyi.')
      setTimeout(()=>setCalled(false), 30000)
    } catch {
      alert('Call vellaledu. Malli try cheyyi.')
    }
  }

  useEffect(() => {
    if (!placed || !orderId) return
    const loadStatus = () => {
      fetch(`${API}/api/orders/${orderId}`)
        .then(r => r.json())
        .then(my => { if (my && my.status) setStatus(my.status) })
        .catch(() => {})
    }
    loadStatus()
    const t = setInterval(loadStatus, 2000)
    return () => clearInterval(t)
  }, [placed, orderId])

  const add = (id) => setCart(c => ({...c, [id]:(c[id]||0)+1}))
  const remove = (id) => setCart(c => ({...c, [id]:Math.max(0,(c[id]||0)-1)}))
  const removeItem = (id) => setCart(c => ({...c, [id]:0}))
  const cartItems = MENU.filter(m => cart[m.id] > 0)
  const total = cartItems.reduce((s,m)=> s + cart[m.id]*m.price, 0)
  const itemCount = cartItems.reduce((s,m)=>s+cart[m.id],0)

  const placeOrder = async () => {
    const items = cartItems.map(m=>({name:m.name, qty:cart[m.id], price:m.price}))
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
      }
      setLastOrder(items)
      setStatus('pending')
      setShowCart(false)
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
    const lastTotal = lastOrder.reduce((s,i)=>s+i.qty*i.price,0)
    return (
      <div style={{padding:30, textAlign:'center', fontFamily:'sans-serif', maxWidth:500, margin:'auto', background:'#fff8f0', minHeight:'100vh', color:'#111'}}>
        <h1 style={{color:'#14532d'}}>✅ Order Placed!</h1>
        <p style={{color:'#111'}}>Table {table} {orderId ? `- Order #${orderId}` : ''}</p>
        <h2 style={{background:'#dcfce7', color:'#14532d', padding:12, borderRadius:10}}>{labels[status] || status}</h2>
        {lastOrder.length > 0 && (
          <div style={{background:'white', padding:16, borderRadius:12, textAlign:'left', margin:'16px 0', boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}>
            <h3 style={{marginTop:0, color:'#111'}}>Your Order</h3>
            {lastOrder.map((it,i)=>(
              <div key={i} style={{display:'flex', justifyContent:'space-between', padding:'6px 0', color:'#111'}}>
                <span>{it.qty} × {it.name}</span><b>₹{it.qty*it.price}</b>
              </div>
            ))}
            <div style={{borderTop:'1px solid #eee', marginTop:8, paddingTop:8, display:'flex', justifyContent:'space-between', color:'#111'}}><b>Total</b><b>₹{lastTotal}</b></div>
          </div>
        )}
        <div style={{textAlign:'left', margin:'20px 0'}}>
          {steps.map((s,i)=>(
            <div key={s} style={{padding:10, marginBottom:8, borderRadius:8, background: i<=current ? '#22c55e' : '#eee', color: i<=current ? 'white' : '#333'}}>
              {i < current ? '✓ ' : i === current ? '● ' : '○ '} {labels[s]}
            </div>
          ))}
        </div>
        <p style={{color:'#111'}}>Status automatic ga update avuthundi, refresh cheyyalsina avasaram ledu.</p>
        <button onClick={()=>{setPlaced(false); setOrderId(null); setStatus('pending'); setLastOrder([])}} style={{padding:12, borderRadius:10, background:'#dc2626', color:'white', border:'none', fontWeight:'bold', marginRight:8}}>Order More</button>
        <button onClick={callWaiter} disabled={called} style={{padding:12, borderRadius:10, background: called ? '#9ca3af' : '#f59e0b', color:'white', border:'none', fontWeight:'bold'}}>{called ? '🔔 Waiter Vastunnaru...' : '🔔 Call Waiter'}</button>
      </div>
    )
  }

  if (showCart) {
    return (
      <div style={{fontFamily:'sans-serif', background:'#fff8f0', minHeight:'100vh', color:'#111', paddingBottom:170}}>
        <div style={{background:'linear-gradient(135deg,#dc2626,#ea580c)', color:'white', padding:'24px 20px', textAlign:'center'}}>
          <h1 style={{margin:0, fontSize:26, color:'white'}}>🛒 Your Cart</h1>
          <p style={{margin:'6px 0 0', color:'white'}}>Table {table} • Order confirm cheyyadaniki mundu check cheyyi</p>
        </div>

        <div style={{maxWidth:500, margin:'auto', padding:16}}>
          {cartItems.length === 0 ? (
            <div style={{background:'white', padding:24, borderRadius:14, textAlign:'center'}}>
              <div style={{fontSize:42}}>🛒</div>
              <h2 style={{color:'#111'}}>Cart empty ga undi</h2>
              <p style={{color:'#555'}}>Menu nundi items add cheyyi.</p>
              <button onClick={()=>setShowCart(false)} style={{padding:'12px 20px', borderRadius:10, background:'#dc2626', color:'white', border:'none', fontWeight:'bold'}}>Back to Menu</button>
            </div>
          ) : (
            <>
              {cartItems.map(m=>(
                <div key={m.id} style={{background:'white', padding:14, marginBottom:10, borderRadius:14, boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}>
                  <div style={{display:'flex', justifyContent:'space-between', gap:10}}>
                    <div>
                      <b style={{color:'#111'}}>{m.name}</b>
                      <div style={{color:'#555', marginTop:4}}>₹{m.price} each</div>
                    </div>
                    <b style={{color:'#16a34a'}}>₹{m.price * cart[m.id]}</b>
                  </div>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12}}>
                    <div style={{display:'flex', alignItems:'center', gap:6, background:'#22c55e', borderRadius:10, padding:4}}>
                      <button onClick={()=>remove(m.id)} style={{width:32, height:32, borderRadius:8, border:'none', background:'white', color:'#16a34a', fontSize:18, fontWeight:'bold'}}>-</button>
                      <span style={{minWidth:20, textAlign:'center', color:'white', fontWeight:'bold'}}>{cart[m.id]}</span>
                      <button onClick={()=>add(m.id)} style={{width:32, height:32, borderRadius:8, border:'none', background:'white', color:'#16a34a', fontSize:18, fontWeight:'bold'}}>+</button>
                    </div>
                    <button onClick={()=>removeItem(m.id)} style={{padding:'8px 12px', borderRadius:9, border:'1px solid #fecaca', background:'#fef2f2', color:'#dc2626', fontWeight:'bold'}}>Remove</button>
                  </div>
                </div>
              ))}

              <div style={{background:'white', padding:16, borderRadius:14, marginTop:16, boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}>
                <div style={{display:'flex', justifyContent:'space-between', color:'#111'}}><span>Items</span><b>{itemCount}</b></div>
                <div style={{display:'flex', justifyContent:'space-between', color:'#111', marginTop:8}}><span>Subtotal</span><b>₹{total}</b></div>
                <div style={{borderTop:'1px solid #eee', marginTop:10, paddingTop:10, display:'flex', justifyContent:'space-between', fontSize:18, color:'#111'}}><b>Total</b><b>₹{total}</b></div>
              </div>
            </>
          )}
        </div>

        <div style={{position:'fixed', bottom:0, left:0, right:0, background:'white', borderTop:'1px solid #eee', padding:12, boxShadow:'0 -3px 12px rgba(0,0,0,0.1)'}}>
          <div style={{maxWidth:500, margin:'auto'}}>
            <button onClick={()=>setShowCart(false)} style={{width:'100%', padding:13, background:'white', color:'#dc2626', fontSize:16, border:'2px solid #dc2626', borderRadius:12, fontWeight:'bold', marginBottom:8}}>← Back to Menu</button>
            <button onClick={placeOrder} disabled={placing || cartItems.length===0} style={{width:'100%', padding:14, background: cartItems.length ? '#22c55e' : '#9ca3af', color:'white', fontSize:18, border:'none', borderRadius:12, opacity: placing ? 0.6 : 1, fontWeight:'bold'}}>
              {placing ? 'Placing Order...' : `Confirm Order • ₹${total}`}
            </button>
          </div>
        </div>
      </div>
    )
  }

  const filtered = MENU.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) &&
    (!vegOnly || isVeg(m))
  )
  const cats = [...new Set(filtered.map(m => m.cat))]
  const allCats = [...new Set(MENU.map(m => m.cat))]
  const goToCat = (cat) => {
    const el = document.getElementById('cat-' + cat)
    if (el) el.scrollIntoView({ behavior:'smooth' })
  }

  return (
    <div style={{fontFamily:'sans-serif', background:'#fff8f0', minHeight:'100vh', color:'#111', paddingBottom:110}}>
      <div style={{background:'linear-gradient(135deg,#dc2626,#ea580c)', color:'white', padding:'28px 20px', textAlign:'center'}}>
        <div style={{fontSize:40}}>🍽️</div>
        <h1 style={{margin:'6px 0', fontSize:26, color:'white'}}>Pithapuram Vari Thaluka</h1>
        <p style={{margin:0, opacity:0.9, color:'white'}}>Authentic Taste • Fresh & Hot</p>
        <div style={{display:'inline-block', marginTop:12, background:'white', color:'#dc2626', padding:'6px 16px', borderRadius:20, fontWeight:'bold'}}>Table {table}</div>
        <div>
          <button onClick={callWaiter} disabled={called} style={{marginTop:12, padding:'10px 20px', borderRadius:20, background: called ? '#9ca3af' : '#f59e0b', color:'white', border:'none', fontWeight:'bold', fontSize:15}}>{called ? '🔔 Waiter Vastunnaru...' : '🔔 Call Waiter'}</button>
        </div>
      </div>

      <div style={{maxWidth:500, margin:'auto', padding:16}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Item search cheyyi... (ex: biryani)" style={{width:'100%', padding:13, borderRadius:12, border:'1px solid #ddd', marginBottom:12, boxSizing:'border-box', fontSize:15, background:'white', color:'#111'}} />

        <div style={{display:'flex', gap:8, overflowX:'auto', paddingBottom:10, marginBottom:6}}>
          <button onClick={()=>setVegOnly(!vegOnly)} style={{whiteSpace:'nowrap', padding:'8px 14px', borderRadius:20, border:'1px solid #16a34a', background: vegOnly ? '#16a34a' : 'white', color: vegOnly ? 'white' : '#16a34a', fontWeight:'bold'}}>🟢 Veg Only</button>
          {allCats.map(cat => (
            <button key={cat} onClick={()=>goToCat(cat)} style={{whiteSpace:'nowrap', padding:'8px 14px', borderRadius:20, border:'1px solid #ddd', background:'white', color:'#111'}}>{CAT_EMOJI[cat] || '🍽️'} {cat}</button>
          ))}
        </div>

        {cats.map(cat => (
          <div key={cat} id={'cat-' + cat} style={{scrollMarginTop:10}}>
            <h2 style={{background:'linear-gradient(90deg,#dc2626,#ea580c)', color:'white', padding:'10px 14px', borderRadius:10, fontSize:18, marginTop:22}}>{CAT_EMOJI[cat] || '🍽️'} {cat}</h2>
            {filtered.filter(m=>m.cat===cat).map(m=>(
              <div key={m.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'white', padding:14, marginBottom:10, borderRadius:14, boxShadow:'0 2px 8px rgba(0,0,0,0.08)', color:'#111'}}>
                <div style={{paddingRight:10}}>
                  <div style={{display:'flex', alignItems:'center', gap:6}}>
                    <span style={{display:'inline-flex', width:16, height:16, border:`2px solid ${isVeg(m) ? '#16a34a' : '#dc2626'}`, borderRadius:4, alignItems:'center', justifyContent:'center', flexShrink:0}}>
                      <span style={{width:8, height:8, borderRadius:'50%', background: isVeg(m) ? '#16a34a' : '#dc2626'}}></span>
                    </span>
                    <b style={{fontSize:15, color:'#111'}}>{m.name}</b>
                  </div>
                  <div style={{marginTop:5, color:'#16a34a', fontWeight:'bold', fontSize:16}}>₹{m.price}</div>
                </div>
                {cart[m.id] ? (
                  <div style={{display:'flex', alignItems:'center', gap:6, background:'#22c55e', borderRadius:10, padding:4}}>
                    <button onClick={()=>remove(m.id)} style={{width:32, height:32, borderRadius:8, border:'none', background:'white', color:'#16a34a', fontSize:18, fontWeight:'bold'}}>-</button>
                    <span style={{minWidth:20, textAlign:'center', color:'white', fontWeight:'bold'}}>{cart[m.id]}</span>
                    <button onClick={()=>add(m.id)} style={{width:32, height:32, borderRadius:8, border:'none', background:'white', color:'#16a34a', fontSize:18, fontWeight:'bold'}}>+</button>
                  </div>
                ) : (
                  <button onClick={()=>add(m.id)} style={{padding:'9px 20px', borderRadius:10, background:'white', color:'#16a34a', border:'2px solid #22c55e', fontWeight:'bold', fontSize:15}}>ADD +</button>
                )}
              </div>
            ))}
          </div>
        ))}

        {filtered.length===0 && <p style={{textAlign:'center', padding:30, color:'#111'}}>Items emi dorakaledu. Vere peru try cheyyi.</p>}
      </div>

      <div style={{position:'fixed', bottom:0, left:0, right:0, background:'white', borderTop:'1px solid #eee', padding:12, boxShadow:'0 -3px 12px rgba(0,0,0,0.1)', color:'#111'}}>
        <div style={{maxWidth:500, margin:'auto'}}>
          <div style={{display:'flex', justifyContent:'space-between', marginBottom:8}}><b>{itemCount} items</b><b>Total: ₹{total}</b></div>
          <button onClick={()=> itemCount ? setShowCart(true) : alert('Add items first')} style={{width:'100%', padding:14, background: itemCount ? '#22c55e' : '#9ca3af', color:'white', fontSize:18, border:'none', borderRadius:12, fontWeight:'bold'}}>
            {itemCount ? `Review Cart • ₹${total} →` : 'Add Items to Order'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Kitchen() {
  const [orders, setOrders] = useState([])
  const [calls, setCalls] = useState([])
  const [pass, setPass] = useState(sessionStorage.getItem('adminPass') || '')
  const [authed, setAuthed] = useState(false)
  const [error, setError] = useState('')
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef(null)
  const seenIdsRef = useRef(new Set())
  const seenCallsRef = useRef(new Set())
  const firstLoadRef = useRef(true)

  const beep = (freq = 880) => {
    if (!audioRef.current) return
    const ctx = audioRef.current
    ;[0, 0.35, 0.7].forEach(delay => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain); gain.connect(ctx.destination)
      osc.frequency.value = freq
      gain.gain.value = 0.3
      osc.start(ctx.currentTime + delay)
      osc.stop(ctx.currentTime + delay + 0.25)
    })
  }

  const enableSound = () => {
    audioRef.current = new (window.AudioContext || window.webkitAudioContext)()
    setSoundOn(true)
    setTimeout(()=>beep(), 100)
  }

  const load = async (p) => {
    try {
      const res = await fetch(`${API}/api/orders`, { headers: { 'x-admin-password': p } })
      if (!res.ok) throw new Error('wrong')
      const data = await res.json()
      const newOnes = data.filter(o => o.status === 'pending' && !seenIdsRef.current.has(o.id))
      if (!firstLoadRef.current && newOnes.length > 0) beep(880)
      data.forEach(o => seenIdsRef.current.add(o.id))
      setOrders(data)

      const cres = await fetch(`${API}/api/calls`, { headers: { 'x-admin-password': p } })
      if (cres.ok) {
        const cdata = await cres.json()
        const newCalls = cdata.filter(c => !seenCallsRef.current.has(c.id))
        if (!firstLoadRef.current && newCalls.length > 0) beep(660)
        cdata.forEach(c => seenCallsRef.current.add(c.id))
        setCalls(cdata)
      }

      firstLoadRef.current = false
      setAuthed(true)
      setError('')
      sessionStorage.setItem('adminPass', p)
    } catch {
      setAuthed(false)
      setError('Password tappu. Malli try cheyyi.')
      sessionStorage.removeItem('adminPass')
    }
  }

  useEffect(()=>{
    if (!pass) return
    load(pass)
    const t=setInterval(()=>load(pass), 2000)
    return ()=>clearInterval(t)
  }, [authed])

  const update = async (id, status) => {
    try {
      const res = await fetch(`${API}/api/orders/${id}`, {
        method:'PATCH',
        headers:{'Content-Type':'application/json', 'x-admin-password': pass},
        body: JSON.stringify({status})
      })
      if (!res.ok) throw new Error('Update failed')
      load(pass)
    } catch (e) {
      alert('Status update avvaledu. Server connection check cheyyi.')
    }
  }

  const doneCall = async (id) => {
    try {
      await fetch(`${API}/api/calls/${id}`, {
        method:'PATCH',
        headers:{'Content-Type':'application/json', 'x-admin-password': pass},
        body: JSON.stringify({done:true})
      })
      load(pass)
    } catch {}
  }

  const printBill = (o) => {
    const win = window.open('', '_blank', 'width=420,height=640')
    if (!win) return alert('Popup blocked ayindi. Browser lo popups allow cheyyi.')
    const now = new Date().toLocaleString('en-IN')
    const rows = (o.items || []).map(it => `
      <tr>
        <td>${it.name}</td>
        <td style="text-align:center">${it.qty}</td>
        <td style="text-align:right">₹${it.price}</td>
        <td style="text-align:right">₹${it.qty * it.price}</td>
      </tr>`).join('')
    win.document.write(`
      <html>
      <head>
        <title>Bill - Order #${o.id}</title>
        <style>
          body { font-family: monospace; width: 300px; margin: 0 auto; padding: 10px; color:#000; }
          h2 { text-align:center; margin:4px 0; font-size:18px; }
          .sub { text-align:center; font-size:12px; margin:2px 0; }
          .line { border-top:1px dashed #000; margin:8px 0; }
          table { width:100%; border-collapse:collapse; font-size:13px; }
          th { border-bottom:1px dashed #000; padding:4px 2px; text-align:left; }
          td { padding:4px 2px; }
          .total { font-size:16px; font-weight:bold; }
          .thanks { text-align:center; margin-top:10px; font-size:13px; }
        </style>
      </head>
      <body>
        <h2>Pithapuram Vari Thaluka</h2>
        <p class="sub">Authentic Taste • Fresh & Hot</p>
        <div class="line"></div>
        <p style="font-size:13px; margin:2px 0">Bill No: #${o.id}<br/>Table: ${o.table}<br/>Date: ${now}</p>
        <div class="line"></div>
        <table>
          <tr><th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Rate</th><th style="text-align:right">Amount</th></tr>
          ${rows}
        </table>
        <div class="line"></div>
        <table>
          <tr class="total"><td>TOTAL</td><td style="text-align:right">₹${o.total}</td></tr>
        </table>
        <div class="line"></div>
        <p class="thanks">Thank You! Visit Again 🙏</p>
      </body>
      </html>
    `)
    win.document.close()
    win.focus()
    setTimeout(() => win.print(), 300)
  }

  if (!authed) {
    return (
      <div style={{padding:30, textAlign:'center', fontFamily:'sans-serif', background:'#fff8f0', minHeight:'100vh', color:'#111'}}>
        <h1>🔐 Kitchen Login</h1>
        <p>Dashboard chudataniki password enter cheyyi.</p>
        <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password"
          style={{padding:12, borderRadius:10, border:'1px solid #ddd', fontSize:16, width:260}} />
        <br/><br/>
        <button onClick={()=>load(pass)} style={{padding:'12px 28px', background:'#dc2626', color:'white', border:'none', borderRadius:10, fontSize:16, fontWeight:'bold'}}>Login</button>
        {error && <p style={{color:'#dc2626', fontWeight:'bold'}}>{error}</p>}
      </div>
    )
  }

  const activeOrders = orders.filter(o => o.status !== 'served')
  const servedOrders = orders.filter(o => o.status === 'served').slice().reverse()
  return (
    <div style={{padding:20, fontFamily:'sans-serif', background:'#fff8f0', minHeight:'100vh', color:'#111'}}>
      <h1 style={{color:'#111'}}>👨‍🍳 Kitchen Dashboard</h1>
      <p style={{color:'#111'}}>{activeOrders.length} Active Orders | Auto-refresh every 2 sec</p>
      <button onClick={enableSound} style={{padding:'10px 20px', borderRadius:10, border:'none', background: soundOn ? '#22c55e' : '#dc2626', color:'white', fontWeight:'bold', fontSize:15, marginBottom:14}}>
        {soundOn ? '🔔 Sound ON undi' : '🔕 Sound ON Cheyyi (Important!)'}
      </button>

      {calls.length > 0 && (
        <div style={{marginBottom:18}}>
          {calls.map(c=>(
            <div key={c.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'#f59e0b', color:'white', padding:'14px 18px', borderRadius:12, marginBottom:8}}>
              <b style={{fontSize:18}}>🔔 Table {c.table} — Waiter Kavali!</b>
              <button onClick={()=>doneCall(c.id)} style={{background:'white', color:'#b45309', border:'none', borderRadius:8, padding:'8px 16px', fontWeight:'bold'}}>Done ✓</button>
            </div>
          ))}
        </div>
      )}

      {activeOrders.length===0 && <p style={{color:'#111'}}>No active orders. Phone lo order pettu.</p>}
      <div style={{display:'flex', flexWrap:'wrap', gap:15}}>
        {activeOrders.map(o=>(
          <div key={o.id} style={{border:'2px solid #333', padding:15, borderRadius:12, width:260, background: o.status==='ready' ? '#dcfce7' : '#fff', color:'#111'}}>
            <h2 style={{color:'#111'}}>Table {o.table} - #{o.id}</h2>
            <p style={{color:'#111'}}>Status: <b>{o.status}</b></p>
            {o.items?.map((it,i)=><div key={i} style={{color:'#111'}}>{it.qty} x {it.name}</div>)}
            <p style={{color:'#111'}}><b>Total: ₹{o.total}</b></p>
            <button onClick={()=>update(o.id,'preparing')}>Preparing</button>{' '}
            <button onClick={()=>update(o.id,'ready')}>Ready ✅</button>{' '}
            <button onClick={()=>update(o.id,'served')}>Served</button>{' '}
            <button onClick={()=>printBill(o)} style={{background:'#111', color:'white', border:'none', borderRadius:6, padding:'4px 10px', fontWeight:'bold'}}>🖨️ Bill</button>
          </div>
        ))}
      </div>

      {servedOrders.length > 0 && (
        <div style={{marginTop:30}}>
          <h2 style={{color:'#111'}}>✅ Completed Orders (Bill Print Kosam)</h2>
          <div style={{display:'flex', flexWrap:'wrap', gap:12}}>
            {servedOrders.map(o=>(
              <div key={o.id} style={{border:'1px solid #999', padding:12, borderRadius:10, width:220, background:'#f3f4f6', color:'#111'}}>
                <b>Table {o.table} - #{o.id}</b>
                <div style={{fontSize:13, margin:'6px 0'}}>{o.items?.map(it=>`${it.qty}× ${it.name}`).join(', ')}</div>
                <div><b>₹{o.total}</b></div>
                <button onClick={()=>printBill(o)} style={{marginTop:8, background:'#111', color:'white', border:'none', borderRadius:6, padding:'6px 12px', fontWeight:'bold'}}>🖨️ Print Bill</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App

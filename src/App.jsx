import { useMemo, useState } from 'react'
import { Menu, X, ShoppingBag, Search, Plus, Minus, Trash2, Phone, MapPin, Clock, Instagram, Facebook, Mail, ChefHat, ArrowRight, CheckCircle2 } from 'lucide-react'
import { menuItems } from './data/menu'

const categories = ['All', 'North Indian', 'South Indian']
const money = (n) => `₹${n}`

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const visibleItems = useMemo(() => menuItems.filter(item =>
    (activeCategory === 'All' || item.category === activeCategory) &&
    `${item.name} ${item.description} ${item.type}`.toLowerCase().includes(search.toLowerCase())
  ), [activeCategory, search])

  const cartItems = menuItems.filter(item => cart[item.id])
  const total = cartItems.reduce((sum, item) => sum + item.price * cart[item.id], 0)
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  const add = (id) => setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  const change = (id, amount) => setCart(prev => {
    const next = { ...prev, [id]: (prev[id] || 0) + amount }
    if (next[id] <= 0) delete next[id]
    return next
  })

  const placeOrder = () => {
    if (!count) return
    const lines = cartItems.map(item => `${item.name} x ${cart[item.id]} = ${money(item.price * cart[item.id])}`).join('\n')
    const message = `Hello Great Indian Restaurant! I would like to place an order:\n${lines}\nTotal: ${money(total)}\nPlease confirm availability and delivery details.`
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank')
  }

  const submitContact = (e) => {
    e.preventDefault()
    setNotice('Thank you! Your message is ready. Please contact us by phone or WhatsApp to confirm your enquiry.')
    e.target.reset()
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="bg-ink text-white/80 text-xs sm:text-sm">
        <div className="container-width flex justify-between py-2">
          <span>Authentic flavours. Warm hospitality.</span>
          <span className="hidden sm:block">Open daily · 11:00 AM – 10:30 PM</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-orange-100">
        <div className="container-width flex items-center justify-between h-[76px]">
          <a href="#home" className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-saffron text-ink grid place-items-center"><ChefHat size={25}/></span>
            <span><span className="block font-display text-lg sm:text-xl font-bold leading-tight">Great Indian</span><span className="block text-[10px] tracking-[.28em] uppercase text-leaf font-bold">Restaurant</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a className="hover:text-saffron" href="#home">Home</a>
            <a className="hover:text-saffron" href="#menu">Our Menu</a>
            <a className="hover:text-saffron" href="#about">Our Story</a>
            <a className="hover:text-saffron" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setCartOpen(true)} className="relative bg-ink text-white rounded-full px-4 py-3 flex items-center gap-2 text-sm font-bold hover:bg-leaf transition">
              <ShoppingBag size={17}/> <span className="hidden sm:inline">Your order</span>
              {count > 0 && <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-saffron text-ink text-xs grid place-items-center">{count}</span>}
            </button>
            <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
        {mobileOpen && <nav className="md:hidden px-6 pb-5 flex flex-col gap-4 font-semibold"><a onClick={()=>setMobileOpen(false)} href="#home">Home</a><a onClick={()=>setMobileOpen(false)} href="#menu">Our Menu</a><a onClick={()=>setMobileOpen(false)} href="#about">Our Story</a><a onClick={()=>setMobileOpen(false)} href="#contact">Contact</a></nav>}
      </header>

      <main>
        <section id="home" className="relative min-h-[590px] md:min-h-[660px] flex items-center overflow-hidden bg-ink">
          <img className="absolute inset-0 w-full h-full object-cover opacity-80" src="https://images.unsplash.com/photo-1547592180-85f173990554auto=format&fit=crop&w=2000&q=90" alt="Indian feast on a table" onError={e=>{e.currentTarget.src='https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=90'}}/>
          <div className="hero-overlay absolute inset-0"/>
          <div className="container-width relative z-10 py-24 text-white">
            <p className="text-saffron uppercase tracking-[.28em] text-xs sm:text-sm font-bold mb-5">A celebration of Indian cuisine</p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl max-w-3xl leading-[1.08]">A little taste of <span className="text-saffron italic">India</span>, in every bite.</h1>
            <p className="mt-6 text-white/80 max-w-xl leading-7">From the rich gravies of the North to the comforting classics of the South, discover honest food made with fresh ingredients and traditional spices.</p>
            <div className="flex flex-wrap gap-3 mt-9">
              <a href="#menu" className="bg-saffron text-ink font-bold rounded-full px-7 py-4 hover:bg-white transition flex items-center gap-2">Explore our menu <ArrowRight size={18}/></a>
              <a href="#contact" className="border border-white/60 text-white font-bold rounded-full px-7 py-4 hover:bg-white hover:text-ink transition">Find a table</a>
            </div>
            <div className="flex gap-8 mt-12 text-sm text-white/80"><span>✦ Freshly prepared</span><span>✦ North & South Indian</span><span className="hidden sm:inline">✦ Family friendly</span></div>
          </div>
        </section>

        <section className="py-8 bg-white border-b border-orange-100">
          <div className="container-width grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div><p className="font-display text-2xl font-bold">40 delicious dishes</p><p className="text-sm text-stone-500 mt-1">A menu for every craving</p></div>
            <div><p className="font-display text-2xl font-bold">Fresh, every day</p><p className="text-sm text-stone-500 mt-1">Quality ingredients, real flavour</p></div>
            <div><p className="font-display text-2xl font-bold">A seat for everyone</p><p className="text-sm text-stone-500 mt-1">Come hungry, leave happy</p></div>
          </div>
        </section>

        <section id="menu" className="section-pad">
          <div className="container-width">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-leaf uppercase tracking-[.25em] text-xs font-bold">Made with love</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3">Explore our menu</h2>
              <p className="text-stone-500 mt-4 leading-7">A delicious journey across India. Choose your favourites and add them to your order.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map(category => <button key={category} onClick={()=>setActiveCategory(category)} className={`px-5 py-2.5 rounded-full text-sm font-bold transition ${activeCategory===category?'bg-ink text-white':'bg-white border border-orange-100 hover:border-saffron'}`}>{category}</button>)}
              </div>
              <label className="flex items-center gap-2 bg-white border border-orange-100 rounded-full px-4 py-3 w-full md:w-72"><Search size={17} className="text-stone-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search dishes..." className="outline-none bg-transparent w-full text-sm"/></label>
            </div>
            <div className="flex items-center justify-between mb-5 text-sm text-stone-500"><span>{visibleItems.length} dishes</span><span>Prices in INR · Inclusive of applicable taxes</span></div>
            {visibleItems.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visibleItems.map(item => <article key={item.id} className="food-card bg-white rounded-2xl overflow-hidden border border-orange-100">
                <div className="h-48 overflow-hidden relative bg-orange-50"><img src={item.image} alt={item.name} loading="lazy" className="food-image w-full h-full object-cover" onError={e=>{e.currentTarget.src='https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'}}/><span className={`absolute top-3 left-3 text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full ${item.type==='Veg'?'bg-green-100 text-green-800':'bg-red-100 text-red-800'}`}>{item.type}</span></div>
                <div className="p-5"><div className="flex justify-between gap-3 items-start"><h3 className="font-display text-xl font-bold">{item.name}</h3><span className="font-bold text-leaf whitespace-nowrap">{money(item.price)}</span></div><p className="text-xs text-saffron font-bold mt-1">{item.category}</p><p className="text-sm text-stone-500 leading-6 mt-3 min-h-[48px]">{item.description}</p>
                  <div className="mt-4 flex items-center justify-between">{cart[item.id] ? <div className="flex items-center gap-3 bg-cream rounded-full px-2 py-1"><button onClick={()=>change(item.id,-1)} className="p-1.5 rounded-full hover:bg-orange-100" aria-label={`Remove one ${item.name}`}><Minus size={15}/></button><span className="font-bold text-sm">{cart[item.id]}</span><button onClick={()=>add(item.id)} className="p-1.5 rounded-full bg-ink text-white" aria-label={`Add one ${item.name}`}><Plus size={15}/></button></div> : <button onClick={()=>add(item.id)} className="rounded-full bg-ink text-white px-5 py-2.5 text-sm font-bold hover:bg-leaf transition flex items-center gap-2"><Plus size={15}/> Add</button>}<span className="text-xs text-stone-400">Freshly made</span></div>
                </div>
              </article>)}
            </div> : <div className="text-center py-16 bg-white rounded-2xl"><p className="font-display text-2xl">No dishes found</p><p className="text-stone-500 mt-2">Try another search or category.</p><button onClick={()=>{setSearch('');setActiveCategory('All')}} className="mt-4 underline text-leaf font-bold">Clear filters</button></div>}
          </div>
        </section>

        <section id="about" className="bg-[#f4ead9] section-pad">
          <div className="container-width grid md:grid-cols-2 gap-12 items-center">
            <div className="relative"><img className="rounded-[2rem] w-full h-[430px] object-cover shadow-xl" src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85" alt="Indian food being shared"/><div className="absolute -bottom-5 -right-3 sm:right-5 bg-saffron rounded-2xl p-5 shadow-lg"><p className="font-display text-3xl font-bold">Since 2024</p><p className="text-xs font-semibold">Sharing food & joy</p></div></div>
            <div><p className="text-leaf uppercase tracking-[.25em] text-xs font-bold">Our story</p><h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 leading-tight">Tradition on the plate. <span className="text-leaf italic">Love</span> at the table.</h2><p className="text-stone-600 leading-7 mt-6">At Great Indian Restaurant, we bring together the vibrant flavours of North and South India. Our kitchen celebrates familiar recipes, fragrant spices and the simple joy of sharing a good meal.</p><p className="text-stone-600 leading-7 mt-4">Whether you love a creamy paneer curry, a crisp dosa or a comforting biryani, we want every visit to feel warm, welcoming and delicious.</p><a href="#contact" className="inline-flex items-center gap-2 mt-7 font-bold text-leaf">Come say hello <ArrowRight size={17}/></a></div>
          </div>
        </section>

        <section className="section-pad bg-ink text-white">
          <div className="container-width text-center">
            <p className="text-saffron uppercase tracking-[.25em] text-xs font-bold">Good food brings us together</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3">Your table is waiting.</h2>
            <p className="text-white/65 mt-4">Bring your favourite people. We'll take care of the flavours.</p>
            <a href="#contact" className="inline-flex mt-8 rounded-full bg-saffron text-ink px-8 py-4 font-bold hover:bg-white transition">Contact us</a>
          </div>
        </section>

        <section id="contact" className="section-pad">
          <div className="container-width">
            <div className="text-center mb-12"><p className="text-leaf uppercase tracking-[.25em] text-xs font-bold">We'd love to hear from you</p><h2 className="font-display text-4xl sm:text-5xl font-bold mt-3">Visit or contact us</h2></div>
            <div className="grid lg:grid-cols-2 gap-10">
              <div className="space-y-5">
                <div className="bg-white border border-orange-100 rounded-2xl p-6 flex gap-4"><span className="w-12 h-12 rounded-full bg-orange-50 text-saffron grid place-items-center shrink-0"><MapPin/></span><div><h3 className="font-bold text-lg">Our location</h3><p className="text-stone-500 mt-1 leading-6">Hopes College, Peelamedu,<br/>Coimbatore, Tamil Nadu – 641004</p><a className="text-leaf font-bold text-sm inline-block mt-2" target="_blank" rel="noreferrer" href="https://maps.google.com/?q=Hopes+College+Coimbatore">Get directions ↗</a></div></div>
                <div className="bg-white border border-orange-100 rounded-2xl p-6 flex gap-4"><span className="w-12 h-12 rounded-full bg-orange-50 text-saffron grid place-items-center shrink-0"><Phone/></span><div><h3 className="font-bold text-lg">Call us</h3><p className="text-stone-500 mt-1">+91 98765 43210</p><a className="text-leaf font-bold text-sm inline-block mt-2" href="tel:+919876543210">Call restaurant</a></div></div>
                <div className="bg-white border border-orange-100 rounded-2xl p-6 flex gap-4"><span className="w-12 h-12 rounded-full bg-orange-50 text-saffron grid place-items-center shrink-0"><Clock/></span><div><h3 className="font-bold text-lg">Opening hours</h3><p className="text-stone-500 mt-1">Monday – Sunday<br/>11:00 AM – 10:30 PM</p></div></div>
                <div className="bg-white border border-orange-100 rounded-2xl p-6 flex gap-4"><span className="w-12 h-12 rounded-full bg-orange-50 text-saffron grid place-items-center shrink-0"><Mail/></span><div><h3 className="font-bold text-lg">Email</h3><p className="text-stone-500 mt-1">hello@greatindianrestaurant.com</p><a className="text-leaf font-bold text-sm inline-block mt-2" href="mailto:hello@greatindianrestaurant.com">Send an email</a></div></div>
              </div>
              <form onSubmit={submitContact} className="bg-white border border-orange-100 rounded-3xl p-7 sm:p-9 shadow-sm">
                <h3 className="font-display text-2xl font-bold">Send us a message</h3><p className="text-sm text-stone-500 mt-2 mb-6">For table enquiries, celebrations or feedback.</p>
                <label className="block text-sm font-semibold mb-2">Your name</label><input required className="w-full rounded-xl border border-orange-100 bg-cream px-4 py-3 mb-4 outline-none focus:border-saffron" placeholder="Enter your name"/>
                <label className="block text-sm font-semibold mb-2">Email address</label><input required type="email" className="w-full rounded-xl border border-orange-100 bg-cream px-4 py-3 mb-4 outline-none focus:border-saffron" placeholder="you@example.com"/>
                <label className="block text-sm font-semibold mb-2">Message</label><textarea required rows="4" className="w-full rounded-xl border border-orange-100 bg-cream px-4 py-3 mb-5 outline-none focus:border-saffron resize-none" placeholder="How can we help?"/>
                <button className="w-full bg-ink text-white rounded-full py-4 font-bold hover:bg-leaf transition">Send message</button>
                {notice && <p role="status" className="mt-4 text-sm text-leaf flex items-start gap-2"><CheckCircle2 size={18}/>{notice}</p>}
                <p className="text-xs text-stone-400 mt-4">Demo form: connect a backend or form service to receive messages online.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#100d0b] text-white/70 py-10">
        <div className="container-width flex flex-col md:flex-row justify-between gap-8">
          <div><div className="font-display text-2xl text-white font-bold">Great Indian Restaurant</div><p className="mt-2 text-sm">A taste of India, made with love.</p><div className="flex gap-3 mt-5"><a aria-label="Instagram" href="https://instagram.com" className="p-2 rounded-full bg-white/10 hover:bg-saffron hover:text-ink"><Instagram size={18}/></a><a aria-label="Facebook" href="https://facebook.com" className="p-2 rounded-full bg-white/10 hover:bg-saffron hover:text-ink"><Facebook size={18}/></a></div></div>
          <div className="text-sm space-y-2"><p className="text-white font-bold">Quick links</p><a className="block hover:text-saffron" href="#home">Home</a><a className="block hover:text-saffron" href="#menu">Menu</a><a className="block hover:text-saffron" href="#about">About us</a><a className="block hover:text-saffron" href="#contact">Contact</a></div>
          <div className="text-sm"><p className="text-white font-bold mb-2">Find us</p><p>Hopes College, Coimbatore</p><p className="mt-2">+91 98765 43210</p><p className="mt-2">Daily · 11 AM – 10:30 PM</p></div>
        </div>
        <div className="container-width border-t border-white/10 mt-8 pt-6 text-xs flex flex-col sm:flex-row justify-between gap-2"><span>© {new Date().getFullYear()} Great Indian Restaurant. All rights reserved.</span><span>Made with ♥ for food lovers</span></div>
      </footer>

      {cartOpen && <div className="fixed inset-0 z-50">
        <button aria-label="Close cart overlay" onClick={()=>setCartOpen(false)} className="absolute inset-0 bg-black/50"/>
        <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-cream shadow-2xl flex flex-col">
          <div className="p-6 border-b border-orange-100 flex justify-between items-center"><div><p className="text-xs uppercase tracking-widest text-leaf font-bold">Great Indian Restaurant</p><h2 className="font-display text-2xl font-bold">Your order ({count})</h2></div><button onClick={()=>setCartOpen(false)} className="p-2 rounded-full hover:bg-orange-100" aria-label="Close cart"><X/></button></div>
          <div className="flex-1 overflow-auto p-6 space-y-4">{cartItems.length ? cartItems.map(item=><div key={item.id} className="flex gap-3 items-center bg-white rounded-xl p-3"><img src={item.image} alt="" className="w-16 h-16 rounded-lg object-cover"/><div className="flex-1 min-w-0"><p className="font-bold truncate">{item.name}</p><p className="text-sm text-stone-500">{money(item.price)} × {cart[item.id]}</p><p className="text-sm font-bold text-leaf">{money(item.price*cart[item.id])}</p></div><div className="flex items-center gap-2"><button onClick={()=>change(item.id,-1)} className="p-1 rounded bg-cream"><Minus size={14}/></button><span className="text-sm font-bold">{cart[item.id]}</span><button onClick={()=>add(item.id)} className="p-1 rounded bg-cream"><Plus size={14}/></button></div><button onClick={()=>setCart(prev=>{const n={...prev};delete n[item.id];return n})} className="text-stone-400 hover:text-red-600" aria-label={`Remove ${item.name}`}><Trash2 size={16}/></button></div>) : <div className="text-center py-20"><ShoppingBag size={38} className="mx-auto text-stone-300"/><p className="font-display text-xl font-bold mt-4">Your cart is empty</p><p className="text-sm text-stone-500 mt-2">Add something delicious from our menu.</p><button onClick={()=>setCartOpen(false)} className="mt-5 text-leaf font-bold underline">Browse menu</button></div>}</div>
          <div className="p-6 border-t border-orange-100 bg-white"><div className="flex justify-between font-bold text-lg mb-4"><span>Subtotal</span><span>{money(total)}</span></div><p className="text-xs text-stone-400 mb-4">Delivery charges, if any, will be confirmed by the restaurant.</p><button disabled={!count} onClick={placeOrder} className="w-full bg-leaf text-white rounded-full py-4 font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink transition">Order on WhatsApp · {money(total)}</button><p className="text-[11px] text-stone-400 text-center mt-3">WhatsApp number is a demo placeholder. Update it in src/App.jsx.</p></div>
        </aside>
      </div>}
    </div>
  )
}

export default App
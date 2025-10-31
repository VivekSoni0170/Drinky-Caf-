import React, { useState } from 'react'
import { menuData } from '../data/menuData'
import MenuCard from '../components/MenuCard'
import Cart from '../components/Cart'

const categories = ['All','Coffee','Drinks','Snacks','Desserts','Breakfast']

export default function Home(){
  const [selected, setSelected] = useState('All')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const filtered = menuData.filter(i => (selected === 'All' || i.category === selected) &&
    (i.name.toLowerCase().includes(query.toLowerCase()) || i.desc.toLowerCase().includes(query.toLowerCase()))
  )

  function handleAdd(item){
    setCart(prev => {
      const found = prev.find(p => p.id===item.id)
      if(found){
        return prev.map(p => p.id===item.id ? {...p, qty: p.qty+1} : p)
      }
      return [...prev, {...item, qty:1}]
    })
  }

  function handleChangeQty(id, qty){
    setCart(prev => prev.map(p => p.id===id ? {...p, qty} : p))
  }

  function handleRemove(id){
    setCart(prev => prev.filter(p => p.id!==id))
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">Our Menu</h2>
        <p className="text-gray-600 mt-1">Tap a card to learn more or add to your order.</p>
      </div>

      <div className="flex gap-3 justify-center mb-6 flex-wrap">
        {categories.map(cat=>(
          <button key={cat} onClick={()=>setSelected(cat)} className={`px-4 py-2 rounded-full text-sm font-medium border ${selected===cat ? 'bg-brown-700 text-white' : 'bg-white'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="flex justify-center mb-6">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search menu..." className="w-full sm:w-96 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-amber-200"/>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(item => <MenuCard key={item.id} item={item} onAdd={handleAdd} />)}
      </div>

      <div className="mt-8 text-center text-gray-500">
        © {new Date().getFullYear()} Drinky Café — Crafted with ❤️
      </div>

      {cartOpen && <Cart items={cart} onClose={()=>setCartOpen(false)} onChangeQty={handleChangeQty} onRemove={handleRemove} />}
    </main>
  )
}

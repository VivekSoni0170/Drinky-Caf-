import React, { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Cart from './components/Cart'

export default function App(){
  const [cartOpen, setCartOpen] = useState(false)
  // We'll not centralize cart items here to keep sample simple (Home manages cart).
  return (
    <div>
      <Header onOpenCart={()=> setCartOpen(true)} />
      <Home />
      {cartOpen && <Cart items={[]} onClose={()=> setCartOpen(false)} onChangeQty={()=>{}} onRemove={()=>{}} />}
    </div>
  )
}

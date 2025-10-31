import React from 'react'
import logo from '../assets/logo.svg'

export default function Header({cartCount=0, onOpenCart}){
  return (
    <header className="py-4 bg-white shadow sticky top-0 z-40">
      <div className="container mx-auto flex items-center gap-3 px-4 justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Drinky Cafe" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-bold text-brown-700">Drinky Café</h1>
            <p className="text-sm text-gray-500">Fresh. Fast. Friendly.</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={onOpenCart} className="relative inline-flex items-center gap-2 px-3 py-2 rounded-full bg-brown-700 text-white hover:bg-brown-600 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 7h12l-2-7M9 21a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
            Cart
            {cartCount>0 && <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-amber-500 rounded-full">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}

import React from 'react'

// Dummy WhatsApp number
const WHATSAPP_NUMBER = '919510968461' // +91 9999999999 (no plus, for wa.me)

function buildWhatsAppMessage(items){
  if(items.length===0) return ''
  let lines = ['Hello Drinky Café! I would like to place an order:']
  items.forEach((it, idx)=>{
    lines.push(`${idx+1}. ${it.name} x${it.qty} — ${it.price}`)
  })
  const total = items.reduce((s,it)=> s + (parseFloat(it.price.replace(/[^0-9.]/g,'')) * it.qty), 0)
  lines.push(`Total: ₹${total.toFixed(2)}`)
  lines.push('Please confirm pickup/delivery details.')
  return encodeURIComponent(lines.join('\n'))
}

export default function Cart({items, onClose, onChangeQty, onRemove}){
  const msg = buildWhatsAppMessage(items)
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`

  const total = items.reduce((s,it)=> s + (parseFloat(it.price.replace(/[^0-9.]/g,'')) * it.qty), 0)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">Your Order</h3>
          <button onClick={onClose} className="text-sm text-gray-500">Close</button>
        </div>

        <div className="p-4 max-h-96 overflow-auto">
          {items.length===0 ? (
            <p className="text-gray-500 text-center py-12">Your cart is empty.</p>
          ) : (
            <ul className="space-y-3">
              {items.map((it, idx)=> (
                <li key={idx} className="flex items-center gap-3">
                  <img src={it.image} alt={it.name} className="w-16 h-12 object-cover rounded"/>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold">{it.name}</div>
                        <div className="text-sm text-gray-500">{it.category}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{it.price}</div>
                        <div className="text-xs text-gray-400">each</div>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={()=> onChangeQty(it.id, Math.max(1, it.qty-1))} className="px-2 py-1 rounded border">-</button>
                      <div className="px-3 py-1 border rounded">{it.qty}</div>
                      <button onClick={()=> onChangeQty(it.id, it.qty+1)} className="px-2 py-1 rounded border">+</button>
                      <button onClick={()=> onRemove(it.id)} className="ml-4 text-sm text-red-500">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-4 border-t">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500">Total</div>
            <div className="text-xl font-bold">₹{total.toFixed(2)}</div>
          </div>

          <div className="flex gap-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold` + (items.length===0 ? ' pointer-events-none opacity-60' : '')}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12.79A9 9 0 1111.21 3 9 9 0 0121 12.79z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M22 22l-4.35-1.04" />
              </svg>
              Place Order on WhatsApp
            </a>
            <button onClick={onClose} className="px-4 py-2 rounded-lg border">Continue Shopping</button>
          </div>
        </div>
      </div>
    </div>
  )
}

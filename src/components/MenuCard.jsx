import React from 'react'
import { motion } from 'framer-motion'

export default function MenuCard({item, onAdd}){
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="h-48 w-full overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover"/>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-sm text-gray-500">{item.category}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-brown-700">{item.price}</div>
            <div className="text-xs text-gray-400">Incl. taxes</div>
          </div>
        </div>
        <p className="mt-3 text-gray-600 text-sm line-clamp-2">{item.desc}</p>
        <div className="mt-4 flex justify-between items-center">
          <button onClick={()=> onAdd(item)} className="px-3 py-1 rounded-full bg-brown-700 text-white text-sm">Add</button>
          <button className="text-sm text-amber-600">Details</button>
        </div>
      </div>
    </motion.div>
  )
}

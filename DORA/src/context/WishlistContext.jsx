import React, { createContext, useContext, useEffect, useState } from 'react'


const WishlistContext = createContext()


export function WishlistProvider({ children }){
const [items, setItems] = useState(()=>{
try{return JSON.parse(localStorage.getItem('wishlist_v1')) || []}catch{return []}
})
useEffect(()=>{ localStorage.setItem('wishlist_v1', JSON.stringify(items)) }, [items])
function toggle(product){
setItems(prev => prev.find(p=>p.id===product.id) ? prev.filter(p=>p.id!==product.id) : [...prev, product])
}
return <WishlistContext.Provider value={{items, toggle}}>{children}</WishlistContext.Provider>
}
export const useWishlist = () => useContext(WishlistContext)
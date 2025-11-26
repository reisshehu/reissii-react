import React from 'react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'


export default function Wishlist(){
const { items, toggle } = useWishlist()
const { addToCart } = useCart()


if(items.length===0) return (
<div className="container"><div className="card" style={{padding:20}}><h3>Lista e dëshirave është bosh</h3><Link to="/">Shiko produktet</Link></div></div>
)


return (
<div className="container">
<h2>Lista e dëshirave</h2>
<div className="grid">
{items.map(it=> (
<div key={it.id} className="card">
<div className="wishlist-item">
<img src={it.image} alt={it.title} style={{width:80,height:80,objectFit:'cover',borderRadius:8}} />
<div style={{flex:1}}>
<div style={{fontWeight:700}}>{it.title}</div>
<div className="muted small">${it.price}</div>
<div style={{marginTop:8}}>
<button className="btn" onClick={()=>addToCart(it)}>Add to cart</button>
<button className="btn ghost" onClick={()=>toggle(it)} style={{marginLeft:8}}>Remove</button>
</div>
</div>
</div>
</div>
))}
</div>
</div>
)
}
import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'


export default function ProductCard({product}){
const { addToCart } = useCart()
const { items, toggle } = useWishlist()
const inWishlist = items.find(i=>i.id===product.id)


return (
<div className="card">
<Link to={`/product/${product.id}`} style={{textDecoration:'none',color:'inherit'}}>
<img src={product.image} alt={product.title} />
</Link>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:8}}>
<div>
<div style={{fontWeight:700}}>{product.title}</div>
<div className="muted small">{product.category} • {product.rating}★</div>
</div>
<div className="price">${product.price}</div>
</div>
<div style={{display:'flex',gap:8,marginTop:10}}>
<button className="btn" onClick={()=>addToCart(product)}>Add to cart</button>
<button className="btn ghost" onClick={()=>toggle(product)}>{inWishlist? '♥' : '♡'}</button>
</div>
</div>
)
}
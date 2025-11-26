import React from 'react'
import { useParams } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'


export default function ProductDetails(){
const { id } = useParams()
const product = products.find(p=>p.id===id)
const { addToCart } = useCart()
const { items, toggle } = useWishlist()
if(!product) return <div className="container">Product not found</div>


return (
<div className="container">
<div className="product-hero">
<img src={product.image} alt={product.title} />
<div style={{flex:1}}>
<h1>{product.title}</h1>
<div className="muted small">{product.category} • {product.rating}★</div>
<div style={{marginTop:8,fontSize:24,fontWeight:800}}>${product.price}</div>
<p style={{marginTop:12}}>{product.description}</p>


<div style={{display:'flex',gap:12,marginTop:16}}>
<button className="btn" onClick={()=>addToCart(product)}>Add to cart</button>
<button className="btn ghost" onClick={()=>toggle(product)}>{items.find(i=>i.id===product.id)?'Remove from wishlist':'Add to wishlist'}</button>
</div>


<div style={{marginTop:24}}>
<h4>Specifications</h4>
<ul className="muted small">
<li>Brand: TechBrand</li>
<li>Model: {product.id.toUpperCase()}</li>
<li>Warranty: 2 years</li>
</ul>
</div>
</div>
</div>
</div>
)
}
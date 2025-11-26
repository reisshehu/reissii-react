import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'


export default function Cart(){
const { cart, removeFromCart, updateQty, clearCart } = useCart()
const subtotal = cart.reduce((s,p)=>s + p.price * p.qty, 0).toFixed(2)


if(cart.length===0) return (
<div className="container">
<div className="card" style={{padding:20}}>
<h3>Shporta juaj është bosh</h3>
<Link to="/">Shiko produktet</Link>
</div>
</div>
)


return (
<div className="container">
<h2>Shporta</h2>
<div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20}}>
<div>
{cart.map(item=> (
<div key={item.id} className="card" style={{display:'flex',gap:12,alignItems:'center'}}>
<img src={item.image} alt={item.title} style={{width:96,height:96,objectFit:'cover',borderRadius:8}} />
<div style={{flex:1}}>
<div style={{fontWeight:700}}>{item.title}</div>
<div className="muted small">${item.price} • Qty</div>
<div style={{marginTop:8}}>
<input type="number" value={item.qty} min={1} onChange={(e)=>updateQty(item.id, Number(e.target.value||1))} style={{width:70}} />
<button className="btn ghost" onClick={()=>removeFromCart(item.id)} style={{marginLeft:8}}>Remove</button>
</div>
</div>
</div>
))}
</div>
<div className="checkout-box">
<h3>Order Summary</h3>
<div className="muted">Subtotal</div>
<div style={{fontWeight:800,fontSize:20}}>${subtotal}</div>
<div style={{marginTop:12}}>
<Link to="/checkout"><button className="btn">Proceed to Checkout</button></Link>
<button className="btn ghost" onClick={clearCart} style={{marginLeft:8}}>Clear</button>
</div>
</div>
</div>
</div>
)
}
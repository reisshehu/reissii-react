import React, { useState } from 'react'
import { useCart } from '../context/CartContext'


export default function Checkout(){
const { cart, clearCart } = useCart()
const [success, setSuccess] = useState(false)
const subtotal = cart.reduce((s,p)=>s + p.price * p.qty, 0).toFixed(2)


function payDemo(e){
e.preventDefault()
// demo behavior: pretend payment processed
setTimeout(()=>{ setSuccess(true); clearCart() }, 900)
}


if(success) return <div className="container"><div className="card" style={{padding:20}}><h2>Pagesa u krye (demo)</h2><p>Faleminderit për porosinë! Kjo është vetëm një pagesë demo.</p></div></div>


return (
<div className="container">
<h2>Checkout</h2>
<div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:20}}>
<form className="card" onSubmit={payDemo} style={{padding:20}}>
<h3>Detajet e pagesës (demo)</h3>
<div style={{display:'grid',gap:8}}>
<input className="input" placeholder="Emri" required />
<input className="input" placeholder="Adresa" required />
<input className="input" placeholder="Kartela (numër)" required />
<div style={{display:'flex',gap:8}}>
<input className="input" placeholder="MM/YY" required />
<input className="input" placeholder="CVC" required style={{width:120}} />
</div>
<button className="btn" type="submit">Paguaj ${subtotal}</button>
</div>
</form>
<div className="checkout-box">
<h4>Order Summary</h4>
<div className="muted">{cart.length} items</div>
<div style={{fontWeight:800,fontSize:20}}>${subtotal}</div>
</div>
</div>
</div>
)
}
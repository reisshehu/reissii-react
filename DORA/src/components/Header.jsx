import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'


export default function Header(){
const { cart } = useCart()
const { items } = useWishlist()


return (
<header className="container header">
<div className="logo">
<div style={{width:48,height:48,background:'linear-gradient(135deg,#06b6d4,#3b82f6)',borderRadius:12}}></div>
<div>
<div className="brand">TechMarket</div>
<div className="muted small">Smart gadgets • Best prices</div>
</div>
</div>


<div style={{display:'flex',alignItems:'center',gap:12,flex:1}}>
<div className="search">
<input className="input" placeholder="Kërko produktin, p.sh. keyboard, monitor..." />
</div>
<nav className="nav">
<Link to="/" className="muted">Home</Link>
<Link to="/" className="muted">Categories</Link>
<Link to="/checkout" className="muted">Checkout</Link>
<Link to="/wishlist" className="muted">Wishlist</Link>


<div className="icon-badge">
<Link to="/cart" className="muted">🛒</Link>
{cart.length>0 && <span className="badge">{cart.reduce((s,p)=>s+p.qty,0)}</span>}
</div>


<div className="icon-badge">
<Link to="/wishlist" className="muted">❤️</Link>
{items.length>0 && <span className="badge">{items.length}</span>}
</div>
</nav>
</div>
</header>
)
}
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import Cart from './components/Cart'
import Wishlist from './components/Wishlist'
import Checkout from './pages/Checkout'


export default function App(){
return (
<div>
<Header />
<main style={{paddingTop:12}}>
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/product/:id" element={<ProductPage/>} />
<Route path="/cart" element={<Cart/>} />
<Route path="/wishlist" element={<Wishlist/>} />
<Route path="/checkout" element={<Checkout/>} />
</Routes>
</main>
<footer className="footer">© {new Date().getFullYear()} TechMarket — Dizajn modern, pagesë demo</footer>
</div>
)
}
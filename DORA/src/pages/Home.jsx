import React, { useMemo, useState } from 'react'
import Slider from '../components/Slider'
import ProductGrid from '../components/ProductGrid'
import Filter from '../components/Filter'
import productsData from '../data/products'


export default function Home(){
const [filtered, setFiltered] = useState(productsData)


function onFilter({categories, priceRange}){
let res = productsData
if(categories && categories.length) res = res.filter(p=>categories.includes(p.category))
res = res.filter(p=>p.price >= priceRange[0] && p.price <= priceRange[1])
setFiltered(res)
}


return (
<div className="container">
<Slider />
<div className="layout" style={{marginTop:18}}>
<div>
<Filter products={productsData} onFilter={onFilter} />
</div>
<div>
<h3 style={{marginBottom:8}}>Products ({filtered.length})</h3>
<ProductGrid products={filtered} />
</div>
</div>
</div>
)
}

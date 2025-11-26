import React, { useMemo, useState } from 'react'


export default function Filter({products, onFilter}){
const categories = useMemo(()=>Array.from(new Set(products.map(p=>p.category))),[products])
const [selectedCats, setSelectedCats] = useState([])
const [priceRange, setPriceRange] = useState([0,2000])


function toggleCat(cat){ setSelectedCats(prev => prev.includes(cat) ? prev.filter(c=>c!==cat) : [...prev,cat]) }


function apply(){
onFilter({ categories: selectedCats, priceRange })
}


return (
<div className="filter-panel">
<h4>Filter</h4>
<div>
<div className="muted small">Categories</div>
{categories.map(cat=> (
<div key={cat}>
<label style={{display:'flex',alignItems:'center',gap:8}}>
<input type="checkbox" checked={selectedCats.includes(cat)} onChange={()=>toggleCat(cat)} /> {cat}
</label>
</div>
))}
</div>


<div style={{marginTop:12}}>
<div className="muted small">Price range</div>
<div style={{display:'flex',gap:8,alignItems:'center'}}>
<input type="number" value={priceRange[0]} onChange={(e)=>setPriceRange([Number(e.target.value||0), priceRange[1]])} style={{width:100}} />
<span className="muted">—</span>
<input type="number" value={priceRange[1]} onChange={(e)=>setPriceRange([priceRange[0], Number(e.target.value||2000)])} style={{width:100}} />
</div>
</div>
<div style={{marginTop:12}}>
<button className="btn" onClick={apply}>Apply</button>
</div>
</div>
)
}
import React, { useEffect, useState } from 'react'


const slides = [
{id:1,title:'Black Friday Deals', img:'https://assets-prd.ignimgs.com/2023/10/18/logitech-superlight-2-hero-1697656428842.jpg'},
{id:2,title:'Top gaming gear', img:'https://cms-assets.xboxservices.com/assets/9d/89/9d89c2a1-da01-4c12-87b9-b42aad36ed8d.jpg?n=465582_Gallery_4_1056x594.jpg'},
{id:3,title:'New arrivals', img:'https://i.pcmag.com/imagery/articles/06dKB5VRJeFMrc8TvRNrE9a-1..v1653401812.jpg'}
]


export default function Slider(){
const [index,setIndex] = useState(0)
useEffect(()=>{
const id = setInterval(()=> setIndex(i=> (i+1)%slides.length), 4000)
return ()=>clearInterval(id)
},[])


return (
<div className="slider card fade">
<img src={slides[index].img} alt={slides[index].title} />
</div>
)
}
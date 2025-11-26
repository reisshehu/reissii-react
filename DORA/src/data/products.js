const products = [
{ id: 'p1', title: 'Mechanical Keyboard K1 Pro', category: 'Keyboard', price: 129.99, rating: 4.6, image: 'https://www.keyboardco.com/product-images/k1_pro_qmk_rgb_low-profile_tenkeyless_bluetooth_keyboard_uk_large.jpg', description: 'Compact mechanical keyboard with RGB.' },
{ id: 'p2', title: 'Wireless Ergonomic Mouse M7', category: 'Mouse', price: 59.99, rating: 4.3, image: 'https://minixpc.com/cdn/shop/files/2b1cb7b82eb0bc7f8b1a932ebe3b6203_4cf1c288-9a5a-4ea0-bd2d-f1deec0cb1dd.jpg?v=1740984989', description: 'High‑precision wireless mouse.' },
{ id: 'p3', title: '4K Ultra Monitor X27', category: 'Monitor', price: 329.99, rating: 4.7, image: 'https://i.pcmag.com/imagery/reviews/074fs6JJYgfDgoy3QwAHelw-4..v1569469960.jpg', description: '27‑inch 4K IPS display.' },
{ id: 'p4', title: 'Gaming Headset H9', category: 'Headphones', price: 89.99, rating: 4.4, image: 'https://www.maxgaming.com/img/bilder/artiklar/27569.jpg?m=1688027848&w=720', description: 'Surround‑sound gaming headset.' },
{ id: 'p5', title: 'HD Webcam W300', category: 'Webcam', price: 49.99, rating: 4.1, image: 'https://m.media-amazon.com/images/I/51I5z4qc4CS._AC_UF1000,1000_QL80_.jpg', description: 'Crystal clear 1080p webcam.' },
{ id: 'p6', title: 'Portable SSD 1TB Ultra', category: 'SSD', price: 119.99, rating: 4.8, image: 'https://m.media-amazon.com/images/I/61coOJjHjXL._AC_UF894,1000_QL80_.jpg', description: 'Fast portable NVMe SSD.' },
{ id: 'p7', title: 'Laptop ProBook 15', category: 'Laptop', price: 899.99, rating: 4.5, image: 'https://m.media-amazon.com/images/I/61fteupSKNL.jpg', description: 'Powerful productivity laptop.' },
{ id: 'p8', title: 'Bluetooth Speaker S2', category: 'Speaker', price: 39.99, rating: 4.2, image: 'https://asset.conrad.com/media10/isa/160267/c1/-/en/003135702PI02/image.jpg?x=400&y=400&format=jpg&ex=400&ey=400&align=center', description: 'Portable wireless speaker.' },
{ id: 'p9', title: 'Fast Charger USB-C 30W', category: 'Charger', price: 19.99, rating: 4.6, image: 'https://m.media-amazon.com/images/I/71Ro22ipPRL.jpg', description: 'High-speed wall charger.' },
{ id: 'p10', title: 'Dual-Band WiFi Router R5', category: 'Router', price: 69.99, rating: 4.3, image: 'https://i.ebayimg.com/images/g/HAkAAOSwV71oA3Gs/s-l400.jpg', description: 'Fast and stable WiFi 5 router.' },


{ id: 'p11', title: 'Mechanical Keyboard K2 RGB', category: 'Keyboard', price: 99.99, rating: 4.5, image: 'https://i5.walmartimages.com/asr/05430374-a416-4873-ac8a-15a697c2860e.0ad5b64fc37b38e84529acbe262a4f23.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF', description: 'Hot‑swappable compact keyboard.' },
{ id: 'p12', title: 'Silent Mouse MX Lite', category: 'Mouse', price: 29.99, rating: 4.2, image: 'https://www.tradeinn.com/f/13918/139188353_2/logitech-mx-master-3s-wireless-mouse.webp', description: 'Ultra‑silent office mouse.' },
{ id: 'p13', title: '1080p Monitor M24', category: 'Monitor', price: 159.99, rating: 4.4, image: 'https://cdn.shopify.com/s/files/1/0552/0883/7292/products/M24FW.jpg?v=1679497026', description: '24‑inch IPS display.' },
{ id: 'p14', title: 'Studio Headphones X55', category: 'Headphones', price: 129.99, rating: 4.8, image: 'https://jo-cell.com/cdn/shop/files/1f801e_90ab9fcdea814a5da602af2133fa5d44_mv2_1024x.webp?v=1735024591', description: 'Professional studio monitoring.' },
{ id: 'p15', title: '4K Webcam UltraVision', category: 'Webcam', price: 119.99, rating: 4.6, image: 'https://m.media-amazon.com/images/I/61b4sT7kQeL._AC_UF894,1000_QL80_.jpg', description: 'Ultra‑sharp 4K image quality.' },
{ id: 'p16', title: 'Internal SSD 512GB NVMe', category: 'SSD', price: 69.99, rating: 4.7, image: 'https://www.firstshop.co.za/cdn/shop/files/ts512gmte400s-internal-solid-state-drives-1167856361.jpg?v=1747644781', description: 'High‑speed internal drive.' },
{ id: 'p17', title: 'Laptop AirMax 14', category: 'Laptop', price: 1099.99, rating: 4.6, image: 'https://joebz.com/cdn/shop/files/s14_pro_2_grande.jpg?v=1731942771', description: 'Slim lightweight laptop.' },
{ id: 'p18', title: 'Smart Speaker Mini', category: 'Speaker', price: 49.99, rating: 4.3, image: 'https://media.johnlewiscontent.com/i/JohnLewis/239091945?fmt=auto&$background-off-white$', description: 'Voice‑assistant smart speaker.' },
{ id: 'p19', title: 'Wireless Charger Pad Q1', category: 'Charger', price: 24.99, rating: 4.4, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKOxBi1shGrzyHJgKp4xzkIVEFGPmCp30aqw&s', description: 'Qi‑compatible wireless charging pad.' },
{ id: 'p20', title: 'Mesh WiFi Router R10', category: 'Router', price: 159.99, rating: 4.5, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZNQ67Fg2sMeNsSwrRf5IKtLnt41ap1fHICA&s', description: 'Whole‑home mesh system.' },


{ id: 'p21', title: 'Keyboard SlimBoard 87', category: 'Keyboard', price: 79.99, rating: 4.1, image: 'https://c1.neweggimages.com/BizIntell/item/32N/00PH/32N-00PH-00013/E-sport-87-key-Mechanical-Keyboard-a7.jpg', description: 'Slim TKL keyboard.' },
{ id: 'p22', title: 'Gaming Mouse X9 RGB', category: 'Mouse', price: 45.99, rating: 4.5, image: 'https://www.creatus.com.bd/image/cache/catalog/2022/03/fantech-x9-thor-500x500-1-500x500.png.webp', description: 'RGB gaming mouse.' },
{ id: 'p23', title: 'Ultrawide Monitor 34Q', category: 'Monitor', price: 499.99, rating: 4.7, image: 'https://target.scene7.com/is/image/Target/GUEST_a330834b-cde8-4ff8-95c5-64c4cb2d3cfb', description: '34‑inch ultrawide display.' },
{ id: 'p24', title: 'Noise‑Cancel Headphones ANC50', category: 'Headphones', price: 149.99, rating: 4.6, image: 'https://cdn.mos.cms.futurecdn.net/H7fvicVz9mMTkLjobQdC9N.jpg', description: 'Active noise cancellation.' },
{ id: 'p25', title: 'Conference Webcam Pro C10', category: 'Webcam', price: 79.99, rating: 4.4, image: 'https://m.media-amazon.com/images/I/61ZIESCdn4L.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg', description: 'Wide‑angle conference webcam.' },
{ id: 'p26', title: 'External SSD 2TB Max', category: 'SSD', price: 199.99, rating: 4.9, image: 'https://i5.walmartimages.com/seo/SanDisk-2TB-Portable-External-SSD-up-to-680MB-s-USB-C-USB-3-2-Gen-2-SDSSDE29-2T00-AW25_7a47b3a4-525f-4735-bc22-1d451d6b6381.de7ecc6682f6af9e7b6668524edd8864.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF', description: 'Ultra‑fast external SSD.' },
{ id: 'p27', title: 'Laptop Gamer GX17', category: 'Laptop', price: 1599.99, rating: 4.8, image: 'https://laptopmedia.com/wp-content/uploads/2017/06/Acer-Predator-17-X-GX-792-1.jpg', description: 'High‑end gaming laptop.' },
{ id: 'p28', title: 'Home Speaker BassX', category: 'Speaker', price: 89.99, rating: 4.4, image: 'https://m.media-amazon.com/images/I/51taGyIR-FL._AC_UF1000,1000_QL80_.jpg', description: 'Deep bass home speaker.' },
{ id: 'p29', title: 'Car Charger Dual‑USB', category: 'Charger', price: 14.99, rating: 4.2, image: 'https://m.media-amazon.com/images/I/51rM0Hd8LLL.jpg', description: 'Fast car charging adapter.' },
{ id: 'p30', title: 'Gaming Router XR300', category: 'Router', price: 129.99, rating: 4.6, image: 'https://m.media-amazon.com/images/I/51dof-0ruuL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg', description: 'Optimized for low‑latency gaming.' },


{ id: 'p31', title: 'Mechanical Keyboard K90 Optical', category: 'Keyboard', price: 149.99, rating: 4.8, image: 'https://img.overclockers.co.uk/images/KB-13V-RA/059f51466a5d43807c9dac33f5996f27.jpg', description: 'Optical switches for speed.' },
{ id: 'p32', title: 'Travel Mouse M2', category: 'Mouse', price: 19.99, rating: 4.0, image: 'https://www.keychron.com/cdn/shop/files/Keychron-M2-8K-Wireless-Mouse-Black.jpg?crop=center&height=1200&v=1750327364&width=1200', description: 'Ultra‑portable mouse.' },
{ id: 'p33', title: '144Hz Monitor G24', category: 'Monitor', price: 249.99, rating: 4.5, image: 'https://www.lg.com/ae/images/consumer-monitors/md07542588/gallery/N01_desktop-01.jpg', description: 'Gaming monitor with 144Hz.' },
{ id: 'p34', title: 'Wireless Headphones Lite30', category: 'Headphones', price: 59.99, rating: 4.1, image: 'https://shop.aynalfahad.com/public/tenant/tenantffdae9dd-cbee-42bc-8823-e6496e296b25/2025/Jun/RQm2iRJkXWwJ6usT92NLx4ibbrFkgKyP7vmEextr.jpg', description: 'Lightweight wireless headset.' },
{ id: 'p35', title: 'Webcam 60fps StreamCam', category: 'Webcam', price: 99.99, rating: 4.7, image: 'https://m.media-amazon.com/images/I/61uVH4tnRLL.jpg', description: 'Smooth 60fps streaming.' },
]
export default products
import { useMemo, useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, SlidersHorizontal, ChevronDown, ArrowUpRight } from 'lucide-react';

type Product={id:number;name:string;category:string;price:number;oldPrice?:number;image:string;tag?:string};
const products:Product[]=[
{id:1,name:'Minimal Ceramic Table Lamp',category:'Home & Living',price:1299,oldPrice:1799,image:'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&q=85',tag:'BESTSELLER'},
{id:2,name:'Everyday Kitchen Organizer',category:'Kitchen',price:649,oldPrice:899,image:'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=700&q=85',tag:'POPULAR'},
{id:3,name:'Wireless Desk Speaker',category:'Electronics',price:1899,image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=85'},
{id:4,name:'Classic Everyday Backpack',category:'Lifestyle',price:999,oldPrice:1399,image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=85'},
{id:5,name:'Soft Neutral Cushion Set',category:'Home & Living',price:799,image:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=700&q=85'},
{id:6,name:'Modern Kitchen Essentials',category:'Kitchen',price:549,image:'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=700&q=85'},
{id:7,name:'Portable Lifestyle Bottle',category:'Lifestyle',price:499,oldPrice:699,image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=85'},
{id:8,name:'Smart Home Desk Accessory',category:'Electronics',price:1199,image:'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&q=85'}
];
const categories=['All','Home & Living','Kitchen','Electronics','Lifestyle'];
const money=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export default function App(){
 const [category,setCategory]=useState('All'),[query,setQuery]=useState(''),[sort,setSort]=useState('featured'),[bag,setBag]=useState<number[]>([]),[saved,setSaved]=useState<number[]>([]),[mobileOpen,setMobileOpen]=useState(false),[showSearch,setShowSearch]=useState(false);
 const filtered=useMemo(()=>{let list=products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));if(sort==='low')list=[...list].sort((a,b)=>a.price-b.price);if(sort==='high')list=[...list].sort((a,b)=>b.price-a.price);return list},[category,query,sort]);
 const add=(id:number)=>setBag(v=>[...v,id]);
 return <div className="site">
  <div className="announcement">THOUGHTFUL FINDS FOR EVERYDAY LIVING <span>✦</span> HOMEKART INDIA</div>
  <header className="header">
   <button className="mobile-menu icon-btn" aria-label="Open menu" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button>
   <a className="brand" href="#" aria-label="HomeKart India home"><span className="brand-symbol">h<span>.</span></span><span className="brand-name">HOMEKART<small>INDIA</small></span></a>
   <nav className={mobileOpen?'nav open':'nav'}>{categories.slice(1).map(c=><button key={c} onClick={()=>{setCategory(c);setMobileOpen(false)}}>{c}</button>)}</nav>
   <div className="actions"><button className="icon-btn search-toggle" aria-label="Search" onClick={()=>setShowSearch(!showSearch)}><Search/></button><button className="icon-btn" aria-label="Wishlist"><Heart/></button><button className="bag-btn" aria-label="Shopping bag"><ShoppingBag/><span>Bag ({bag.length})</span></button></div>
  </header>
  {showSearch&&<div className="search-panel"><Search size={18}/><input autoFocus placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)}/><button onClick={()=>{setQuery('');setShowSearch(false)}}><X size={18}/></button></div>}
  <main className="catalog" id="shop">
   <div className="catalog-top"><div><span className="eyebrow">THE HOMEKART COLLECTION</span><h1>Find your everyday <em>favourites.</em></h1></div><div className="sort-wrap"><SlidersHorizontal size={16}/><label htmlFor="sort">Sort by</label><select id="sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={14}/></div></div>
   <div className="filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
   <div className="product-grid">{filtered.map(p=><article className="product" key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/>{p.tag&&<span className="tag">{p.tag}</span>}<button className={'save '+(saved.includes(p.id)?'saved':'')} aria-label="Save product" onClick={()=>setSaved(v=>v.includes(p.id)?v.filter(x=>x!==p.id):[...v,p.id])}><Heart size={17} fill={saved.includes(p.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>add(p.id)}>Add to bag</button></div><div className="product-info"><span>{p.category}</span><h2>{p.name}</h2><div className="price">{money(p.price)} {p.oldPrice&&<del>{money(p.oldPrice)}</del>}</div></div></article>)}</div>
   {filtered.length===0&&<div className="empty">No products found. Try another search or category.</div>}
  </main>
  <div className="toast-note">Secure checkout and delivery options will be enabled when store integrations are connected.</div>
 </div>
}
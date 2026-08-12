"use client";

import { useEffect, useMemo, useState } from "react";
import type { AnchorHTMLAttributes } from "react";
import { Film, films } from "./data";
import { buyers } from "./buyers";

export function Link({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) { return <a href={href} {...props}/>; }

const nav = [
  {label:"Market",href:"/",icon:"⌂"},
  {label:"Catalogue",href:"/catalogue",icon:"▦"},
  {label:"Rights",href:"/rights",icon:"◫"},
  {label:"Buyers",href:"/buyers",icon:"◌"},
  {label:"Auctions",href:"/auctions/rrr-india-theatrical",icon:"◉"},
  {label:"Deals",href:"/deals",icon:"◎"},
  {label:"Intelligence",href:"/insights",icon:"⌁"},
];

export function Header({ active }: { active: string }) {
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const results = useMemo(() => films.filter((film) => `${film.title} ${film.language} ${film.genre} ${film.rights.join(" ")}`.toLowerCase().includes(query.toLowerCase())).slice(0, 7), [query]);
  const buyerResults = useMemo(() => buyers.filter((buyer)=>`${buyer.name} ${buyer.type} ${buyer.markets.join(" ")} ${buyer.rights.join(" ")}`.toLowerCase().includes(query.toLowerCase())).slice(0,3),[query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setSearch(true); }
      if (event.key === "Escape") setSearch(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <>
    <aside className="sidebar">
      <Link className="wordmark" href="/"><span className="brand-mark"><i/><i/><i/></span><b>Studioverse</b></Link>
      <button className="side-search" onClick={()=>setSearch(true)}><span>⌕</span> Search <kbd>⌘K</kbd></button>
      <nav aria-label="Primary navigation">{nav.map(item=><Link key={item.label} className={active===item.label?"active":""} href={item.href}><i>{item.icon}</i><span>{item.label}</span>{item.label==="Auctions"&&<em>1</em>}</Link>)}</nav>
      <div className="side-collection"><span>MY STUDIO</span><Link href="/catalogue">Owned catalogue <b>18</b></Link><Link href="/rights">Open actions <b>08</b></Link><Link href="/deals">Data rooms <b>04</b></Link></div>
      <div className="side-bottom"><div className="market-online"><i/> Market open</div><button><span>SG</span><b>Sai Goutham</b><i>•••</i></button></div>
    </aside>
    <header className="mobile-header"><Link className="wordmark" href="/"><span className="brand-mark"><i/><i/><i/></span><b>Studioverse</b></Link><button onClick={()=>setSearch(true)}>⌕</button></header>
    {search&&<div className="search-backdrop" role="dialog" aria-modal="true" aria-label="Search Studioverse" onMouseDown={()=>setSearch(false)}><div className="search-panel" onMouseDown={e=>e.stopPropagation()}><div className="search-input"><span>⌕</span><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles, people, rights or markets"/><button onClick={()=>setSearch(false)}>Esc</button></div><div className="search-suggest"><span>{query?"TITLES":"QUICK ACCESS"}</span>{results.map(film=><Link href={`/title/${film.slug}`} key={film.slug} onClick={()=>setSearch(false)}><img src={film.image} alt=""/><span><b>{film.title}</b><small>{film.year} · {film.language} · {film.genre}</small></span><em>{film.rights[0]} ↗</em></Link>)}{query&&buyerResults.length>0&&<><span className="search-divider">BUYERS</span>{buyerResults.map(buyer=><Link href="/buyers" className="search-buyer" key={buyer.name} onClick={()=>setSearch(false)}><i style={{background:buyer.color}}>{buyer.initials}</i><span><b>{buyer.name}</b><small>{buyer.type} · {buyer.markets.slice(0,2).join(" · ")}</small></span><em>{buyer.fit}% fit ↗</em></Link>)}</>}</div></div></div>}
  </>;
}

export function FilmCard({ film, rank, compact=false }: { film: Film; rank?: number; compact?: boolean }) {
  const [saved,setSaved]=useState(false);
  return <article className={`media-card ${compact?"compact":""}`}>
    <Link className="media-art" href={`/title/${film.slug}`}><img src={film.image} alt={`${film.title} poster`}/>{rank&&<span className="media-rank">{rank}</span>}<span className="media-score">{film.score}</span><span className="media-open">Open title</span></Link>
    <div className="media-info"><div><Link href={`/title/${film.slug}`}>{film.title}</Link><span>{film.year} · {film.language}</span></div><button onClick={()=>setSaved(!saved)} aria-label={`${saved?"Remove":"Save"} ${film.title}`}>{saved?"✓":"•••"}</button></div>
  </article>;
}

export function SectionHead({title,eyebrow,href,label="See all"}:{title:string;eyebrow?:string;href?:string;label?:string}){
  return <div className="section-head"><div>{eyebrow&&<span>{eyebrow}</span>}<h2>{title}</h2></div>{href&&<Link href={href}>{label} <b>›</b></Link>}</div>;
}

export function MarketStrip(){return <div className="top-status"><span><i/> Market open</span><span>₹318.4 Cr live value</span><span>7 auctions</span><span>1,248 verified buyers</span><span>Updated 12:43 IST</span></div>}

export function Footer(){return <footer className="site-footer"><span>Studioverse</span><p>Rights intelligence for Indian cinema.</p><div><Link href="/catalogue">Catalogue</Link><Link href="/rights">Rights</Link><Link href="/buyers">Buyers</Link><Link href="/insights">Intelligence</Link><span>© 2026</span></div></footer>}

export function PageShell({active,children,noFooter=false}:{active:string;children:React.ReactNode;noFooter?:boolean}){return <div className="app-shell"><Header active={active}/><div className="app-content">{children}{!noFooter&&<Footer/>}</div><nav className="mobile-nav">{nav.filter(item=>["Market","Catalogue","Rights","Deals","Intelligence"].includes(item.label)).map(item=><Link key={item.label} href={item.href} className={active===item.label?"active":""}><i>{item.icon}</i><span>{item.label}</span></Link>)}</nav></div>}

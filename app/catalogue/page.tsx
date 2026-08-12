"use client";

import { useMemo, useState } from "react";
import { FilmCard, Link, MarketStrip, PageShell, SectionHead } from "../components";
import { Film, films } from "../data";

const languages=["All","Telugu","Tamil","Malayalam","Hindi","Kannada"];

type SlateFilm={film:Film;ownership:string;chain:number;health:number;open:number;deals:number;exposure:string;topRight:string;topMarket:string;guide:string;buyers:number;attention:string;window:string};
type RightRow={right:string;territory:string;status:"Available"|"Licensed"|"Holdback"|"Clearance";window:string;signal:string;buyers:number;guide:string;action:string};

const slate:SlateFilm[]=[
 {film:films[0],ownership:"100%",chain:96,health:91,open:5,deals:3,exposure:"₹46.8 Cr",topRight:"SVOD",topMarket:"North America",guide:"₹8–12 Cr",buyers:42,attention:"2 actions",window:"30 months"},
 {film:films[3],ownership:"72%",chain:92,health:86,open:4,deals:2,exposure:"₹21.4 Cr",topRight:"Remake",topMarket:"South Korea",guide:"₹6–9 Cr",buyers:18,attention:"1 action",window:"Perpetuity"},
 {film:films[4],ownership:"100%",chain:89,health:84,open:6,deals:4,exposure:"₹38.2 Cr",topRight:"Interactive",topMarket:"Worldwide",guide:"₹5–9 Cr",buyers:9,attention:"3 actions",window:"5 years"},
 {film:films[5],ownership:"68%",chain:94,health:88,open:4,deals:3,exposure:"₹17.6 Cr",topRight:"Remake",topMarket:"Hindi · India",guide:"₹4–7 Cr",buyers:23,attention:"1 action",window:"Perpetuity"},
 {film:films[8],ownership:"100%",chain:97,health:93,open:5,deals:2,exposure:"₹13.9 Cr",topRight:"Pay TV",topMarket:"MENA",guide:"₹3–5 Cr",buyers:14,attention:"Clear",window:"24 months"},
 {film:films[9],ownership:"81%",chain:90,health:87,open:7,deals:3,exposure:"₹19.8 Cr",topRight:"Game adaptation",topMarket:"Worldwide",guide:"₹3–6 Cr",buyers:11,attention:"2 actions",window:"5 years"},
];

const rightsProfiles:Record<string,RightRow[]>={
 rrr:[
  {right:"Free TV",territory:"India",status:"Available",window:"36 months",signal:"High",buyers:18,guide:"₹16–22 Cr",action:"Open buyer room"},
  {right:"SVOD",territory:"North America",status:"Available",window:"30 months",signal:"High",buyers:42,guide:"₹8–12 Cr",action:"Build shortlist"},
  {right:"Pay TV",territory:"MENA",status:"Available",window:"24 months",signal:"Rising",buyers:14,guide:"₹4–7 Cr",action:"Review mandate"},
  {right:"Remake / format",territory:"Japan + Korea",status:"Holdback",window:"Until Dec 2026",signal:"High",buyers:9,guide:"₹6–9 Cr",action:"Schedule release"},
  {right:"Interactive",territory:"Worldwide",status:"Clearance",window:"5 years",signal:"Emerging",buyers:9,guide:"₹3–7 Cr",action:"Clear likeness"},
 ],
 kantara:[
  {right:"Remake",territory:"South Korea",status:"Available",window:"Perpetuity",signal:"High",buyers:18,guide:"₹6–9 Cr",action:"Open buyer room"},
  {right:"SVOD",territory:"Southeast Asia",status:"Licensed",window:"Until Oct 2027",signal:"Stable",buyers:0,guide:"—",action:"Review licence"},
  {right:"Free TV",territory:"India",status:"Holdback",window:"Until Mar 2027",signal:"Rising",buyers:11,guide:"₹5–8 Cr",action:"Plan next window"},
  {right:"Interactive",territory:"Worldwide",status:"Available",window:"5 years",signal:"Emerging",buyers:7,guide:"₹2–4 Cr",action:"Test studios"},
  {right:"Audio",territory:"MENA",status:"Clearance",window:"36 months",signal:"Watch",buyers:5,guide:"₹0.8–1.4 Cr",action:"Attach schedule"},
 ],
 "kalki-2898-ad":[
  {right:"Interactive",territory:"Worldwide",status:"Available",window:"5 years",signal:"High",buyers:9,guide:"₹5–9 Cr",action:"Launch RFP"},
  {right:"Animation",territory:"Japan",status:"Available",window:"7 years",signal:"Rising",buyers:6,guide:"₹4–7 Cr",action:"Open buyer room"},
  {right:"Merchandise",territory:"India + MENA",status:"Licensed",window:"Until Jun 2028",signal:"High",buyers:0,guide:"—",action:"Track royalties"},
  {right:"SVOD",territory:"Europe",status:"Holdback",window:"Until Jan 2027",signal:"Stable",buyers:21,guide:"₹7–11 Cr",action:"Pre-market window"},
  {right:"Character likeness",territory:"Worldwide",status:"Clearance",window:"Per use",signal:"High",buyers:12,guide:"₹3–6 Cr",action:"Clear talent"},
 ],
 "manjummel-boys":[
  {right:"Remake",territory:"Hindi · India",status:"Available",window:"Perpetuity",signal:"High",buyers:23,guide:"₹4–7 Cr",action:"Open buyer room"},
  {right:"Remake",territory:"South Korea",status:"Available",window:"Perpetuity",signal:"Rising",buyers:10,guide:"₹3–5 Cr",action:"Build shortlist"},
  {right:"SVOD",territory:"MENA",status:"Available",window:"30 months",signal:"High",buyers:14,guide:"₹3–6 Cr",action:"Invite buyers"},
  {right:"Free TV",territory:"India",status:"Licensed",window:"Until Aug 2027",signal:"Stable",buyers:0,guide:"—",action:"Review licence"},
  {right:"Audio",territory:"Worldwide",status:"Clearance",window:"5 years",signal:"Watch",buyers:4,guide:"₹0.6–1 Cr",action:"Clear soundtrack"},
 ],
 "sita-ramam":[
  {right:"Pay TV",territory:"MENA",status:"Available",window:"24 months",signal:"High",buyers:14,guide:"₹3–5 Cr",action:"Open buyer room"},
  {right:"SVOD",territory:"Europe",status:"Available",window:"36 months",signal:"Rising",buyers:19,guide:"₹4–6 Cr",action:"Build shortlist"},
  {right:"Free TV",territory:"India",status:"Licensed",window:"Until May 2027",signal:"Stable",buyers:0,guide:"—",action:"Review licence"},
  {right:"Remake",territory:"Turkey",status:"Available",window:"Perpetuity",signal:"Emerging",buyers:7,guide:"₹2–4 Cr",action:"Test format fit"},
  {right:"Audio",territory:"Worldwide",status:"Holdback",window:"Until Nov 2026",signal:"High",buyers:8,guide:"₹1–2 Cr",action:"Schedule release"},
 ],
 tumbbad:[
  {right:"Game adaptation",territory:"Worldwide",status:"Available",window:"5 years",signal:"High",buyers:11,guide:"₹3–6 Cr",action:"Launch RFP"},
  {right:"Limited series",territory:"Worldwide",status:"Available",window:"7 years",signal:"Rising",buyers:13,guide:"₹5–8 Cr",action:"Open buyer room"},
  {right:"Remake",territory:"South Korea",status:"Available",window:"Perpetuity",signal:"High",buyers:16,guide:"₹4–7 Cr",action:"Build shortlist"},
  {right:"SVOD",territory:"North America",status:"Licensed",window:"Until Feb 2027",signal:"Stable",buyers:0,guide:"—",action:"Review licence"},
  {right:"Creature likeness",territory:"Worldwide",status:"Clearance",window:"Per use",signal:"Emerging",buyers:6,guide:"₹1–3 Cr",action:"Register design"},
 ],
};

export default function CataloguePage(){
 const[mode,setMode]=useState<"slate"|"market">("slate");const[language,setLanguage]=useState("All");const[query,setQuery]=useState("");const[selectedSlug,setSelectedSlug]=useState(slate[0].film.slug);
 const results=useMemo(()=>films.filter(film=>(language==="All"||film.language.includes(language))&&`${film.title} ${film.director} ${film.genre}`.toLowerCase().includes(query.toLowerCase())),[language,query]);
 const selected=slate.find(item=>item.film.slug===selectedSlug)??slate[0];const rows=rightsProfiles[selected.film.slug];const available=rows.filter(row=>row.status==="Available").length;const blocked=rows.filter(row=>row.status==="Clearance"||row.status==="Holdback").length;
 return <PageShell active="Catalogue"><MarketStrip/><main className="page catalogue-page">
  <header className="page-header"><div><span>Content operating system</span><h1>Catalogue</h1><p>Discover the market and manage every exploitable right across your own films.</p></div><div className="page-actions"><button className="button-secondary">Import title</button><button className="button-primary">Add film</button></div></header>
  <section className="catalogue-scope"><div><button className={mode==="slate"?"active":""} onClick={()=>setMode("slate")}><span>My films</span><b>06</b></button><button className={mode==="market"?"active":""} onClick={()=>setMode("market")}><span>Marketplace</span><b>12</b></button></div><p><i/> Your slate is synced · assessed 4 minutes ago</p></section>

  {mode==="slate"?<>
   <section className="summary-strip slate-summary">{[["Managed catalogue","6 films","18 active deals"],["Open rights value","₹157.7 Cr","+₹12.4 Cr this quarter"],["Buyer matches","149","31 high-intent"],["Needs attention","7 items","3 block marketability"]].map((item,index)=><div className="summary-card" key={item[0]}><span>{item[0]}</span><strong>{item[1]}</strong><small className={index===3?"attention":""}>{item[2]}</small></div>)}</section>

   <section className="slate-command" style={{"--slate-accent":selected.film.accent,"--slate-art":`url(${selected.film.backdrop??selected.film.image})`} as React.CSSProperties}>
    <div className="slate-identity"><img src={selected.film.image} alt={`${selected.film.title} poster`}/><div><span>OWNED TITLE · {selected.ownership} CONTROL</span><h2>{selected.film.title}</h2><p>{selected.film.year} · {selected.film.language} · {selected.film.genre}</p><div><Link href={`/title/${selected.film.slug}`}>Open dossier</Link><Link href={`/title/${selected.film.slug}?tab=rights`}>Manage rights</Link></div></div></div>
    <div className="rights-health"><span>RIGHTS HEALTH</span><div className="health-ring" style={{"--health":selected.health} as React.CSSProperties}><strong>{selected.health}</strong><small>/100</small></div><p><b>{available} rights</b> ready to market<br/><em>{blocked} items</em> need timing or clearance</p></div>
    <div className="slate-opening"><span>BEST CURRENT OPENING</span><h3>{selected.topMarket}</h3><p>{selected.topRight} · {selected.window}</p><strong>{selected.guide}</strong><small>Working guide · {selected.buyers} matched buyers</small><Link href={`/title/${selected.film.slug}?tab=rights`}>Build opportunity <b>›</b></Link></div>
   </section>

   <SectionHead eyebrow="Select a title to update the workbench" title="Your films"/>
   <section className="owned-film-row">{slate.map(item=><button className={selectedSlug===item.film.slug?"active":""} onClick={()=>setSelectedSlug(item.film.slug)} key={item.film.slug}><img src={item.film.image} alt=""/><span><b>{item.film.title}</b><small>{item.open} open rights · {item.deals} deals</small></span><em className={item.attention==="Clear"?"clear":""}>{item.attention}</em><div><i><b style={{width:`${item.health}%`}}/></i><strong>{item.health}</strong></div></button>)}</section>

   <section className="title-section"><div className="title-section-header"><div><h2>Rights assessment</h2><p>{selected.film.title} · current availability, restrictions and market potential.</p></div><Link href={`/title/${selected.film.slug}?tab=rights`}>Full rights workbench ›</Link></div><div className="owned-rights-table"><div className="owned-rights-head"><span>RIGHT</span><span>TERRITORY</span><span>STATUS / WINDOW</span><span>DEMAND</span><span>BUYERS</span><span>GUIDE</span><span>NEXT MOVE</span></div>{rows.map(row=><Link href={`/title/${selected.film.slug}?tab=rights`} className="owned-rights-line" key={row.right+row.territory}><span><i className={`right-state ${row.status.toLowerCase()}`}/><b>{row.right}</b></span><span>{row.territory}</span><span><em className={`owned-status ${row.status.toLowerCase()}`}>{row.status}</em><small>{row.window}</small></span><span className={row.signal==="High"?"signal-high":""}>{row.signal}</span><strong>{row.buyers||"—"}</strong><b>{row.guide}</b><span className="next-move">{row.action} <b>›</b></span></Link>)}</div></section>

   <section className="slate-bottom-grid"><article className="slate-actions"><div className="title-section-header"><div><h2>Next best actions</h2><p>Ordered by value unlocked and urgency.</p></div></div>{[["01","Clear interactive likeness","Unlocks ₹3–7 Cr · 9 studios matched","Legal · Due in 6 days"],["02",`Open ${selected.topMarket} buyer room`,`${selected.buyers} matched counterparties · ${selected.guide}`,"Commercial · Ready now"],["03","Review expiring window","Pre-market 90 days before current grant ends","Rights · Due in 18 days"]].map((item,index)=><Link href={index===1?`/title/${selected.film.slug}?tab=rights`:`/title/${selected.film.slug}?tab=chain`} key={item[0]}><i>{item[0]}</i><span><b>{item[1]}</b><small>{item[2]}</small></span><em>{item[3]}</em><strong>›</strong></Link>)}</article><article className="slate-value"><span>PORTFOLIO EXPOSURE</span><h3>{selected.exposure}</h3><p>Modeled addressable value across clear and near-clear rights.</p><div><span><i style={{width:"48%"}}/>Available <b>48%</b></span><span><i style={{width:"27%"}}/>Licensed <b>27%</b></span><span><i style={{width:"16%"}}/>Holdback <b>16%</b></span><span><i style={{width:"9%"}}/>Clearance <b>9%</b></span></div><small>CHAIN CONFIDENCE <b>{selected.chain}%</b></small></article></section>
  </>:<>
   <section className="catalogue-feature"><div><span>COLLECTION · 04 TITLES</span><h2>South Indian breakout films</h2><p>Recent originals with exceptional cross-language audience transfer.</p><Link href="/rights">Review 8 available rights ›</Link></div><section>{films.slice(3,6).map(film=><img src={film.image} alt="" key={film.slug}/>)}</section></section>
   <div className="catalogue-toolbar"><div className="filter-chips">{languages.map(item=><button onClick={()=>setLanguage(item)} className={language===item?"active":""} key={item}>{item}</button>)}</div><label className="catalogue-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles or people"/></label></div>
   <SectionHead eyebrow="Sorted by market fit" title={`${results.length} titles`} href="/rights" label="Rights view"/>
   <section className="catalogue-grid">{results.map(film=><FilmCard film={film} key={film.slug}/>)}</section>
  </>}
 </main></PageShell>
}

"use client";

import { FilmCard, Link, MarketStrip, PageShell, SectionHead } from "./components";
import { films } from "./data";
import { buyers } from "./buyers";

const opportunities=[
 {film:films[3],right:"Korean remake",territory:"South Korea",guide:"₹6–9 Cr",status:"Demand +36%"},
 {film:films[0],right:"SVOD window",territory:"North America",guide:"₹8–12 Cr",status:"42 buyers"},
 {film:films[4],right:"Interactive rights",territory:"Worldwide",guide:"₹5–9 Cr",status:"9 studios"},
 {film:films[5],right:"Hindi remake",territory:"India",guide:"₹4–7 Cr",status:"Closing soon"},
];

export default function MarketplacePage(){
 return <PageShell active="Discover"><MarketStrip/><main className="page">
  <section className="discover-intro"><h1>Discover</h1><p>Films, rights and market openings selected for your slate.</p></section>
  <section className="feature-grid">
   <Link className="feature-card" href="/title/rrr"><img src={films[0].backdrop??films[0].image} alt="RRR"/><span className="feature-kicker">Featured opportunity</span><div className="feature-copy"><h2>RRR</h2><p>North America SVOD is showing the strongest demand-to-price spread.</p><div className="feature-meta"><span>Score 94</span><span>42 buyers</span><span>₹8–12 Cr guide</span></div></div><span className="feature-action">›</span></Link>
   <Link className="feature-card" href="/title/tumbbad"><img src={films[9].image} alt="Tumbbad"/><span className="feature-kicker">Catalogue re-entry</span><div className="feature-copy"><h2>Tumbbad</h2><p>A cult re-release is reopening remake, game and limited-series conversations.</p><div className="feature-meta"><span>Demand +46%</span><span>7 mandates</span><span>Chain 96%</span></div></div><span className="feature-action">›</span></Link>
  </section>

  <SectionHead eyebrow="Matched to your portfolio" title="Opportunities this week" href="/rights"/>
  <section className="opportunity-row">{opportunities.map(item=><a className="opportunity-card" href={`/title/${item.film.slug}`} key={item.film.slug}><img src={item.film.image} alt=""/><div><span>{item.right}</span><h3>{item.film.title}</h3><p>{item.territory} · {item.film.language}</p></div><div className="opp-bottom"><span>Working guide<br/><strong>{item.guide}</strong></span><em>{item.status}</em></div></a>)}</section>

  <SectionHead eyebrow="Demand, buyer intent and portability" title="Titles moving now" href="/catalogue"/>
  <section className="media-row six">{films.slice(0,6).map((film,index)=><FilmCard film={film} rank={index+1} key={film.slug}/>)}</section>

  <SectionHead eyebrow="New requests from verified counterparties" title="Buyer mandates" href="/insights" label="View intelligence"/>
  <section className="listening-grid">
   <div className="mandate-card"><div className="mandate-list">{[
    ["Premium Telugu event films","North America · SVOD","24–36 months","11 matches","/title/rrr"],
    ["Contained folklore thrillers","Korea · Remake","Perpetuity","08 matches","/title/kantara"],
    ["Warm family dramas","MENA · Pay TV","24 months","14 matches","/title/sita-ramam"],
    ["Prestige survival stories","Hindi · Remake","Perpetuity","06 matches","/title/manjummel-boys"],
   ].map((item,index)=><a href={item[4]} key={item[0]}><i>0{index+1}</i><span><b>{item[0]}</b><small>{item[1]}</small></span><span>{item[2]}</span><em>{item[3]}</em><b>›</b></a>)}</div></div>
   <div className="release-card"><div><span>CURATED COLLECTION</span><h3>South Indian breakout pack</h3><p>Four finished films, eight rights and one coordinated buyer room.</p><a href="/rights">Open collection ›</a></div><div className="poster-stack"><img src={films[3].image} alt=""/><img src={films[5].image} alt=""/></div></div>
  </section>

  <SectionHead eyebrow="Counterparties with active matching mandates" title="Buyers listening now" href="/buyers" label="View network"/>
  <section className="buyer-listening-row">{buyers.slice(0,6).map(buyer=><Link href="/buyers" key={buyer.name}><i style={{background:buyer.color}}>{buyer.initials}</i><span><b>{buyer.name}</b><small>{buyer.appetite}</small></span><em>{buyer.fit}% fit</em></Link>)}</section>

  <SectionHead eyebrow="Recently cleared for review" title="New to the market" href="/catalogue"/>
  <section className="media-row six">{films.slice(6,12).map(film=><FilmCard film={film} key={film.slug}/>)}</section>
 </main></PageShell>
}

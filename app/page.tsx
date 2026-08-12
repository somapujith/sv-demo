"use client";

import { useMemo, useState } from "react";
import { FilmCard, Link, MarketStrip, PageShell, SectionHead } from "./components";
import { films } from "./data";
import { buyers } from "./buyers";

const markets=["All markets","India","North America","MENA","East Asia","Europe"];
const opportunities=[
 {film:films[3],right:"Remake",territory:"South Korea",guide:"₹6–9 Cr",score:92,buyers:18,chain:96,signal:"8 new mandates",move:"+18%",thesis:"Folklore is clearing above imported-IP comps while local production costs remain below the genre median.",market:"East Asia",stage:"Closing 02d 14h"},
 {film:films[0],right:"SVOD",territory:"North America",guide:"₹8–12 Cr",score:94,buyers:42,chain:98,signal:"High intent",move:"+11%",thesis:"Diaspora completion and repeat-viewing signals are 1.8× the premium event-film benchmark.",market:"North America",stage:"Room open"},
 {film:films[4],right:"Interactive",territory:"Worldwide",guide:"₹5–9 Cr",score:89,buyers:9,chain:89,signal:"RFP active",move:"+24%",thesis:"Mythic world-building, sequel visibility and combat taxonomy support a premium adaptation structure.",market:"India",stage:"Responses 16 Aug"},
 {film:films[5],right:"Remake",territory:"Hindi",guide:"₹4–7 Cr",score:91,buyers:23,chain:94,signal:"3 bids",move:"+16%",thesis:"Contained survival stories are converting with lower star dependency and strong theatrical upside.",market:"India",stage:"Best offer 18 Aug"},
 {film:films[9],right:"Series adaptation",territory:"Worldwide",guide:"₹5–8 Cr",score:88,buyers:13,chain:96,signal:"7 mandates",move:"+9%",thesis:"The cult re-release has reopened premium horror conversations across episodic and interactive formats.",market:"Europe",stage:"Private offers"},
 {film:films[8],right:"Pay TV",territory:"MENA",guide:"₹3–5 Cr",score:85,buyers:14,chain:91,signal:"4 offers",move:"+7%",thesis:"Romance and family co-viewing lift are outperforming dubbed drama comps in GCC households.",market:"MENA",stage:"Closes 21 Aug"},
];

const tape=[
 ["RRR","North America SVOD","₹10.2 Cr","+11.4%","42"],
 ["Kantara","Korea remake","₹7.6 Cr","+18.2%","18"],
 ["Manjummel Boys","Hindi remake","₹6.1 Cr","+15.8%","23"],
 ["Kalki 2898 AD","Interactive worldwide","₹8.4 Cr","+24.1%","09"],
 ["Maharaja","China theatrical","₹5.8 Cr","+12.7%","17"],
];

export default function MarketplacePage(){
 const [market,setMarket]=useState("All markets");
 const filtered=useMemo(()=>market==="All markets"?opportunities:opportunities.filter(item=>item.market===market),[market]);
 return <PageShell active="Market"><MarketStrip/><main className="page market-v2-page">
  <header className="market-v2-head">
   <div><span className="market-v2-kicker">STUDIOVERSE EXCHANGE · 12 AUG 2026</span><h1>Rights market</h1><p>Price discovery, buyer intent and executable opportunities across your slate.</p></div>
   <div className="market-v2-actions"><button className="market-icon-button">⌕ <span>Find a right</span></button><Link href="/catalogue" className="market-list-button">＋ List an opportunity</Link></div>
  </header>

  <section className="market-command-grid">
   <Link href="/auctions/rrr-india-theatrical" className="market-live-lot">
    <img src={films[0].backdrop??films[0].image} alt="RRR auction"/>
    <div className="market-live-shade"/>
    <div className="market-live-top"><span><i/> LIVE AUCTION</span><em>LOT SV–0826–014</em></div>
    <div className="market-live-copy"><div><span>RRR · INDIA THEATRICAL · 7 YEARS</span><h2>₹61.50 Cr</h2><p>Leading bid · 14 verified participants</p></div><div className="market-live-clock"><span>02</span><i>:</i><span>14</span><i>:</i><span>38</span><small>HRS&nbsp;&nbsp;&nbsp;&nbsp;MIN&nbsp;&nbsp;&nbsp;&nbsp;SEC</small></div></div>
    <div className="market-live-foot"><div className="market-mini-curve"><i style={{height:"28%"}}/><i style={{height:"36%"}}/><i style={{height:"34%"}}/><i style={{height:"49%"}}/><i style={{height:"52%"}}/><i style={{height:"66%"}}/><i style={{height:"74%"}}/><i style={{height:"92%"}}/></div><span>₹42 Cr reserve cleared</span><b>Enter auction room →</b></div>
   </Link>

   <article className="market-brief-card">
    <div className="market-card-label"><span>MARKET BRIEF</span><em>High conviction</em></div>
    <span className="market-brief-date">WEDNESDAY · 12 AUG</span>
    <h2>East Asia remake demand is moving before prices catch up.</h2>
    <p>Korean buyers have opened 11 folklore and contained-thriller mandates in 30 days. Indian IP asking prices remain 22% below comparable Southeast Asian packages.</p>
    <div className="market-brief-stats"><div><strong>+31%</strong><span>Mandate velocity</span></div><div><strong>0.78×</strong><span>Relative pricing</span></div><div><strong>6</strong><span>Ready titles</span></div></div>
    <Link href="/insights">Open intelligence brief <b>→</b></Link>
   </article>

   <article className="market-pulse-card">
    <div className="market-card-label"><span>MARKET PULSE</span><em>12:43 IST</em></div>
    <div className="market-index"><small>SV RIGHTS 50</small><strong>1,284.6</strong><em>+2.8%</em></div>
    <div className="market-pulse-line"><svg viewBox="0 0 260 72" preserveAspectRatio="none"><path d="M0 61 C18 55,24 60,42 51 S68 40,82 44 S111 30,128 35 S152 18,172 26 S204 12,220 17 S244 8,260 4"/><path className="fill" d="M0 61 C18 55,24 60,42 51 S68 40,82 44 S111 30,128 35 S152 18,172 26 S204 12,220 17 S244 8,260 4 L260 72 L0 72 Z"/></svg></div>
    <div className="market-pulse-list"><p><span>Remake</span><b>+6.4%</b></p><p><span>Interactive</span><b>+5.8%</b></p><p><span>SVOD</span><b>+2.1%</b></p><p><span>Free TV</span><b className="down">−1.3%</b></p></div>
   </article>
  </section>

  <section className="market-filter-line"><div><span>Opportunity feed</span><p>Underwritten matches ranked by likelihood of execution.</p></div><div>{markets.map(item=><button key={item} className={market===item?"active":""} onClick={()=>setMarket(item)}>{item}</button>)}</div></section>
  <section className="market-opportunity-grid">{filtered.map(item=><article className="market-opportunity-card" key={`${item.film.slug}-${item.territory}`}>
   <Link href={`/title/${item.film.slug}`} className="market-op-art"><img src={item.film.image} alt={`${item.film.title} poster`}/><span className="market-op-score"><b>{item.score}</b><small>OPP SCORE</small></span><em>{item.stage}</em></Link>
   <div className="market-op-body"><div className="market-op-title"><span>{item.right} · {item.territory}</span><h3>{item.film.title}</h3><p>{item.film.language} · {item.film.genre}</p></div><p className="market-op-thesis">{item.thesis}</p>
    <div className="market-op-metrics"><span><small>Guide</small><b>{item.guide}</b></span><span><small>Buyer pool</small><b>{item.buyers}</b></span><span><small>Chain</small><b>{item.chain}%</b></span><span><small>Demand</small><b className="positive">{item.move}</b></span></div>
    <div className="market-op-foot"><span><i/> {item.signal}</span><Link href="/rights">Underwrite right →</Link></div>
   </div>
  </article>)}</section>

  <section className="market-depth-grid">
   <article className="market-depth-card"><div className="market-panel-head"><div><span>MARKET DEPTH</span><h2>Rights moving now</h2></div><Link href="/rights">Open rights desk →</Link></div><div className="market-tape-head"><span>TITLE / RIGHT</span><span>INDICATED VALUE</span><span>30D</span><span>BUYERS</span></div>{tape.map(row=><Link href="/rights" className="market-tape-row" key={row[0]}><span><b>{row[0]}</b><small>{row[1]}</small></span><strong>{row[2]}</strong><em>{row[3]}</em><i>{row[4]}</i></Link>)}</article>
   <article className="market-mandate-card"><div className="market-panel-head"><div><span>BUY-SIDE INTENT</span><h2>New mandates</h2></div><Link href="/buyers">All buyers →</Link></div>{[
    ["Global streamer","Premium event films","India · SVOD","₹8–14 Cr","96"],
    ["Seoul mini-major","Folklore thrillers","Korea · Remake","₹5–9 Cr","92"],
    ["MENA broadcaster","Family & romance","GCC · Pay TV","₹3–6 Cr","87"],
    ["AAA game studio","Mythic universes","Worldwide · Interactive","₹6–12 Cr","89"],
   ].map((row,index)=><Link href="/buyers" className="market-mandate-row" key={row[1]}><i>0{index+1}</i><span><small>{row[0]}</small><b>{row[1]}</b><em>{row[2]}</em></span><strong>{row[3]}</strong><mark>{row[4]} fit</mark></Link>)}</article>
  </section>

  <SectionHead eyebrow="Your catalogue · benchmarked against live demand" title="Titles with untapped rights" href="/catalogue" label="Open catalogue"/>
  <section className="media-row six">{films.slice(6,12).map((film,index)=><FilmCard film={film} rank={index+1} key={film.slug}/>)}</section>

  <SectionHead eyebrow="Verified counterparties with active mandates" title="Buyers in market" href="/buyers" label="View network"/>
  <section className="buyer-listening-row">{buyers.slice(0,6).map(buyer=><Link href="/buyers" key={buyer.name}><i style={{background:buyer.color}}>{buyer.initials}</i><span><b>{buyer.name}</b><small>{buyer.appetite}</small></span><em>{buyer.fit}% fit</em></Link>)}</section>
 </main></PageShell>
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Link, PageShell } from "../../components";
import { films } from "../../data";

type BidRow={name:string;value:number;time:string;status:string};
const openingHistory:BidRow[]=[
 {name:"Peninsula Studios",value:61.5,time:"12:42:51",status:"Leading"},
 {name:"Redstone Films",value:61,time:"12:41:16",status:"Outbid"},
 {name:"Spectrum Pictures",value:60.5,time:"12:39:42",status:"Outbid"},
 {name:"Redstone Films",value:60,time:"12:38:08",status:"Outbid"},
 {name:"Bluewave Cinema",value:59.5,time:"12:35:19",status:"Outbid"},
];

const scenarios=[
 {label:"Downside",gross:"₹176 Cr",share:"₹77 Cr",cost:"₹64 Cr",irr:"8%",prob:"20%"},
 {label:"Base",gross:"₹224 Cr",share:"₹103 Cr",cost:"₹64 Cr",irr:"24%",prob:"55%"},
 {label:"Upside",gross:"₹286 Cr",share:"₹137 Cr",cost:"₹64 Cr",irr:"41%",prob:"25%"},
];

export default function AuctionPage(){
 const[seconds,setSeconds]=useState(8078);const[bid,setBid]=useState(62);const[leading,setLeading]=useState(61.5);const[placed,setPlaced]=useState(false);const[history,setHistory]=useState(openingHistory);const[tab,setTab]=useState<"Bid room"|"Underwriting"|"Rights & terms">("Bid room");
 useEffect(()=>{const timer=setInterval(()=>setSeconds(value=>Math.max(0,value-1)),1000);return()=>clearInterval(timer)},[]);
 const time=useMemo(()=>{const h=Math.floor(seconds/3600);const m=Math.floor((seconds%3600)/60);const s=seconds%60;return [h,m,s].map(value=>value.toString().padStart(2,"0"));},[seconds]);
 const next=Math.max(leading+.5,bid);
 function placeBid(){const value=Math.max(leading+.5,bid);setLeading(value);setBid(value+.5);setHistory([{name:"You · sealed",value,time:"Now",status:"Leading"},...history.map(item=>({...item,status:"Outbid"}))]);setPlaced(true);}
 return <PageShell active="Auctions" noFooter><main className="auction-v2-shell">
  <div className="auction-v2-tape"><span><i/> LIVE · BIDDING OPEN</span><span>LOT SV–0826–014</span><span>14 QUALIFIED BIDDERS</span><span>28 DATA ROOM VIEWS</span><b>RESERVE CLEARED</b></div>
  <header className="auction-v2-header"><div className="auction-v2-identity"><img src={films[0].image} alt="RRR poster"/><div><span>RRR · INDIA THEATRICAL</span><h1>India theatrical licence</h1><p>All languages · 7 years · Exclusive · India territory</p></div></div><div className="auction-v2-header-actions"><button>♡ Watch lot</button><Link href="/title/rrr">Title dossier ↗</Link></div></header>
  <nav className="auction-v2-tabs">{(["Bid room","Underwriting","Rights & terms"] as const).map(item=><button className={tab===item?"active":""} onClick={()=>setTab(item)} key={item}>{item}{item==="Bid room"&&<i/>}</button>)}</nav>

  <section className="auction-v2-layout"><div className="auction-v2-content">
   {tab==="Bid room"&&<>
    <article className="auction-stage-v2">
     <div className="auction-stage-head"><div><span>LEADING BID</span><strong>₹{leading.toFixed(2)} Cr</strong><p>{history[0].name} · verified bidder</p></div><div><span>VS RESERVE</span><b>+₹{(leading-42).toFixed(2)} Cr</b><small>+{Math.round((leading/42-1)*100)}.4%</small></div></div>
     <div className="auction-chart-v2"><div className="auction-axis"><span>₹65 Cr</span><span>₹55 Cr</span><span>₹45 Cr</span><span>₹35 Cr</span></div><svg viewBox="0 0 900 275" preserveAspectRatio="none"><defs><linearGradient id="bidfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff493d" stopOpacity=".3"/><stop offset="1" stopColor="#ff493d" stopOpacity="0"/></linearGradient></defs><path className="auction-fill" d="M0 250 L65 250 L65 227 L160 227 L160 202 L255 202 L255 174 L355 174 L355 148 L455 148 L455 120 L565 120 L565 91 L680 91 L680 55 L790 55 L790 28 L900 28 L900 275 L0 275 Z"/><path className="auction-step" d="M0 250 L65 250 L65 227 L160 227 L160 202 L255 202 L255 174 L355 174 L355 148 L455 148 L455 120 L565 120 L565 91 L680 91 L680 55 L790 55 L790 28 L900 28"/></svg><span className="auction-reserve-line">RESERVE · ₹42 CR</span><span className="auction-now-dot">₹{leading.toFixed(1)}</span><div className="auction-x"><span>10:00</span><span>11:00</span><span>12:00</span><span>NOW</span></div></div>
     <div className="auction-stage-foot"><span>Opening bid <b>₹35.0 Cr</b></span><span>Bid velocity <b>1 / 4m 12s</b></span><span>Last movement <b>+₹0.50 Cr</b></span><span>Bid count <b>{21+(history.length-openingHistory.length)}</b></span></div>
    </article>

    <article className="auction-book-v2"><div className="auction-panel-title"><div><span>LIVE ORDER BOOK</span><h2>Bid activity</h2></div><em><i/> Updating live</em></div><div className="auction-book-head"><span>EVENT</span><span>BIDDER</span><span>AMOUNT</span><span>TIME</span><span>STATE</span></div>{history.map((item,index)=><div className={`auction-book-row ${index===0?"leading":""}`} key={`${item.name}-${item.time}-${item.value}`}><i>{index===0?"↑":"·"}</i><span><b>{item.name}</b><small>{item.name.startsWith("You")?"Identity sealed":"Funds verified"}</small></span><strong>₹{item.value.toFixed(2)} Cr</strong><time>{item.time}</time><em>{item.status}</em></div>)}</article>

    <section className="auction-read-grid"><article><div className="auction-panel-title"><div><span>STUDIOVERSE UNDERWRITE</span><h2>Bid at or below ₹64 Cr</h2></div><mark>BUY · 86 CONFIDENCE</mark></div><p className="auction-read-copy">At the next bid, base-case distributor share covers consideration and P&A at 1.61×. Downside protection depends on retaining the first 18 months of regional non-theatrical upside.</p><div className="auction-read-metrics"><span><small>Fair value</small><b>₹60–67 Cr</b></span><span><small>Base IRR</small><b>24%</b></span><span><small>Break-even gross</small><b>₹159 Cr</b></span><span><small>Buyer density</small><b>High</b></span></div></article><article className="auction-risk-card"><span>DECISION FLAGS</span>{[["Valuation","Inside corridor","clear"],["Chain of title","98% complete","clear"],["Language carve-outs","2 exclusions","review"],["P&A sensitivity","₹14–22 Cr","watch"]].map(item=><p key={item[0]}><span>{item[0]}</span><b>{item[1]}</b><em className={item[2]}>{item[2]}</em></p>)}</article></section>
   </>}

   {tab==="Underwriting"&&<>
    <article className="auction-underwrite-hero"><div><span>VALUATION MEMO · REFRESHED 12:43 IST</span><h2>₹60–67 Cr fair-value corridor</h2><p>Modeled from theatrical comps, territory-language contribution, advance booking velocity and licensed-window optionality.</p></div><div className="auction-value-gauge"><span>RESERVE<strong>₹42 Cr</strong></span><i><b style={{left:`${Math.min(91,(leading-35)/.38)}%`}}/></i><span>MODEL HIGH<strong>₹67 Cr</strong></span><em style={{left:`${Math.min(88,(leading-35)/.38)}%`}}>Current ₹{leading.toFixed(1)}</em></div></article>
    <section className="auction-scenario-grid">{scenarios.map(item=><article key={item.label}><span>{item.label.toUpperCase()} · {item.prob} PROBABILITY</span><strong>{item.irr}</strong><small>Modeled IRR</small><div><p><span>India gross</span><b>{item.gross}</b></p><p><span>Distributor share</span><b>{item.share}</b></p><p><span>Rights + P&A</span><b>{item.cost}</b></p></div></article>)}</section>
    <article className="auction-waterfall"><div className="auction-panel-title"><div><span>BASE CASE WATERFALL</span><h2>Revenue construction</h2></div><em>INR CRORE</em></div>{[["Hindi theatrical",38,62],["Telugu theatrical",31,51],["Tamil theatrical",17,28],["Malayalam + Kannada",8,13],["Re-release / repertory",6,10]].map(item=><div className="auction-waterfall-row" key={item[0] as string}><span>{item[0]}</span><i><b style={{width:`${item[1]}%`}}/></i><strong>₹{item[2]} Cr</strong></div>)}<div className="auction-waterfall-total"><span>Modeled India gross</span><strong>₹224 Cr</strong><em>72% confidence interval</em></div></article>
   </>}

   {tab==="Rights & terms"&&<>
    <article className="auction-terms-v2"><div className="auction-panel-title"><div><span>GRANT OF RIGHTS</span><h2>Lot perimeter</h2></div><mark>CHAIN 98% VERIFIED</mark></div><div className="auction-terms-grid">{[["Right","Theatrical exhibition","Exclusive"],["Territory","Republic of India","All states / UTs"],["Language","All dubbed & original","Subject to censor"],["Term","7 years","From first release"],["Media","Cinema, multiplex, non-theatrical","No airline / ship"],["Consideration","Winning bid","20% deposit · T+2"]].map(item=><div key={item[0]}><span>{item[0]}</span><b>{item[1]}</b><small>{item[2]}</small></div>)}</div></article>
    <section className="auction-doc-grid"><article><div className="auction-panel-title"><div><span>CHAIN OF TITLE</span><h2>Document ledger</h2></div><em>12 / 13 CLEARED</em></div>{[["Producer declaration","Verified","06 Aug"],["Writer assignments","Verified","06 Aug"],["Cast agreements","Verified","08 Aug"],["Music / publishing carve-out","Verified","09 Aug"],["Lab access letter","Pending original","13 Aug"]].map(item=><p key={item[0]}><span><i className={item[1].startsWith("Pending")?"pending":""}/><b>{item[0]}</b></span><em>{item[1]}</em><time>{item[2]}</time></p>)}</article><article><div className="auction-panel-title"><div><span>HOLDBACKS & EXCLUSIONS</span><h2>Window conditions</h2></div></div>{[["SVOD","180-day holdback from first theatrical release"],["Satellite / Free TV","365-day holdback"],["Airline / ship","Excluded from grant"],["Music / soundtrack","Excluded from grant"],["Promotional clips","Up to 180 seconds · included"]].map(item=><p className="auction-condition" key={item[0]}><span>{item[0]}</span><b>{item[1]}</b></p>)}</article></section>
   </>}
  </div>

  <aside className="auction-console-v2">
   <div className="auction-clock-v2"><span>AUCTION CLOSES IN</span><div>{time.map((item,index)=><span key={index}><b>{item}</b><small>{["HRS","MIN","SEC"][index]}</small></span>)}</div><p>Today · 15:00 IST · anti-sniping enabled</p></div>
   <div className="auction-next"><span>CURRENT BID</span><strong>₹{leading.toFixed(2)} Cr</strong><p>Next minimum <b>₹{(leading+.5).toFixed(2)} Cr</b></p></div>
   <div className="auction-bid-entry"><label>YOUR BID</label><div><span>₹</span><input type="number" step="0.5" min={leading+.5} value={bid} onChange={e=>{setPlaced(false);setBid(Number(e.target.value)||leading+.5)}}/><em>Cr</em></div><small>₹0.50 Cr minimum increment</small></div>
   <div className="auction-bid-presets">{[.5,1,2,5].map(value=><button onClick={()=>{setPlaced(false);setBid(leading+value)}} key={value}>+{value.toFixed(2)}</button>)}</div>
   <div className="auction-bid-impact"><span>IF SUCCESSFUL</span><p><span>Deposit due · T+2</span><b>₹{(next*.2).toFixed(2)} Cr</b></p><p><span>Modeled base IRR</span><b>{Math.max(9,Math.round(48-next*.39))}%</b></p><p><span>Win likelihood</span><b>{next>64?"84%":"68%"}</b></p></div>
   <button className={`auction-place-v2 ${placed?"placed":""}`} onClick={placeBid}>{placed?`Leading at ₹${leading.toFixed(2)} Cr ✓`:`Place bid · ₹${next.toFixed(2)} Cr`}</button>
   <p className="auction-security-v2"><i>✓</i> Eligibility verified <span>•</span> Funds cleared <span>•</span> Bid encrypted</p>
   <div className="auction-limit-v2"><span>YOUR APPROVED LIMIT</span><b>₹68.00 Cr</b><i><em style={{width:`${Math.min(100,leading/68*100)}%`}}/></i><small>₹{Math.max(0,68-leading).toFixed(2)} Cr headroom</small></div>
   <button className="auction-help">Contact transaction counsel ↗</button>
  </aside>
  </section>
 </main></PageShell>
}

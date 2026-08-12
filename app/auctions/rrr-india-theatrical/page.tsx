"use client";

import { useEffect, useState } from "react";
import { Link, PageShell } from "../../components";
import { films } from "../../data";

const history=[["Peninsula Studios","₹61.50 Cr","12:42:51"],["Redstone Films","₹61.00 Cr","12:41:16"],["Spectrum Pictures","₹60.50 Cr","12:39:42"],["Redstone Films","₹60.00 Cr","12:38:08"],["Bluewave Cinema","₹59.50 Cr","12:35:19"]];

export default function AuctionPage(){
 const[seconds,setSeconds]=useState(1057);const[bid,setBid]=useState(62);const[placed,setPlaced]=useState(false);
 useEffect(()=>{const timer=setInterval(()=>setSeconds(value=>Math.max(0,value-1)),1000);return()=>clearInterval(timer)},[]);
 const time=`${Math.floor(seconds/60).toString().padStart(2,"0")}:${(seconds%60).toString().padStart(2,"0")}`;
 return <PageShell active="Auctions" noFooter><main className="auction-shell">
  <div className="auction-status"><span>● LIVE AUCTION</span><span>Lot AUC-IND-0425-001</span><span>India theatrical rights · 7 years</span><b>Reserve met</b></div>
  <header className="auction-header"><img src={films[0].image} alt="RRR poster"/><div><span>INDIA THEATRICAL RIGHTS</span><h1>RRR</h1><p>Telugu · 182 min · 7-year licence · Chain verified</p></div><Link href="/title/rrr">Open title dossier ›</Link></header>
  <section className="auction-grid"><article className="auction-main-card"><div className="auction-price"><div><span>LEADING BID</span><strong>₹61.50 Cr</strong></div><div><span>LEADING BIDDER</span><b>Peninsula Studios</b><small>Verified · funds cleared</small></div></div><div className="bid-chart"><span className="reserve">Reserve · ₹40 Cr</span><svg viewBox="0 0 760 260" preserveAspectRatio="none"><path d="M0 222 L90 222 L90 190 L200 190 L200 157 L310 157 L310 120 L430 120 L430 91 L550 91 L550 55 L660 55 L660 25 L760 25"/></svg></div><div className="bid-history">{history.map((item,index)=><div key={item[2]}><i>0{index+1}</i><span>{item[0]}</span><b>{item[1]}</b><small>{item[2]}</small></div>)}</div></article><aside className="bid-console"><div className="timer"><span>TIME REMAINING</span><strong>{time}</strong><small>Ends today · 13:00 IST</small></div><div className="bid-input"><label>YOUR BID</label><div className="bid-entry"><span>₹</span><input value={bid.toFixed(2)} onChange={e=>setBid(Number(e.target.value))}/><em>Cr</em></div><small>Minimum next bid ₹62.00 Cr</small></div><div className="bid-presets">{[.5,1,2,5].map(value=><button onClick={()=>{setPlaced(false);setBid(61.5+value)}} key={value}>+{value.toFixed(2)}</button>)}</div><button className={`place-bid ${placed?"placed":""}`} onClick={()=>setPlaced(true)}>{placed?"Bid submitted ✓":`Place bid · ₹${bid.toFixed(2)} Cr`}</button><p className="bid-security">Bid encrypted · identity sealed until close</p></aside></section>
  <section className="auction-lot-info">{[["Reserve","₹40.0 Cr"],["Guide","₹54–62 Cr"],["Bid increment","₹0.50 Cr"],["Qualified bidders","21"]].map(item=><div key={item[0]}><span>{item[0]}</span><b>{item[1]}</b></div>)}</section>
 </main></PageShell>
}

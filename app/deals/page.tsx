"use client";

import { useState } from "react";
import { MarketStrip, PageShell } from "../components";

const stages=[
 {name:"Intake",total:"₹2.3 Cr",tone:"#9b9b9f",cards:[["Arjun Reddy","Nordic Film Group","TV · Nordics","₹1.5 Cr"],["Jersey","StreamHub Asia","AVOD · SEA","₹0.8 Cr"]]},
 {name:"Review",total:"₹3.5 Cr",tone:"#2874e8",cards:[["Pushpa: The Rise","Euro View Media","TV · Europe","₹3.5 Cr"]]},
 {name:"Negotiation",total:"₹29.4 Cr",tone:"#eb342c",cards:[["RRR","StreamFlix Europe","SVOD · Europe","₹18.6 Cr"],["Kantara","CJ ENM","Remake · Korea","₹8.2 Cr"],["Sita Ramam","MUBI","SVOD · Europe","₹2.6 Cr"]]},
 {name:"Documents",total:"₹5.1 Cr",tone:"#b66a00",cards:[["RRR","Global Screens","Free TV · MENA","₹5.1 Cr"]]},
 {name:"Closed",total:"₹2.8 Cr",tone:"#208845",cards:[["RRR","Sun Broadcast","Satellite · India","₹2.8 Cr"]]},
];

export default function DealsPage(){
 const[selected,setSelected]=useState<{stage:string;card:string[]}|null>(null);
 return <PageShell active="Deals"><MarketStrip/><main className="page">
  <header className="page-header"><div><span>Commercial workflow</span><h1>Deals</h1><p>Move each opportunity from buyer mandate to signed rights schedule.</p></div><div className="page-actions"><button className="button-secondary">Export pipeline</button><button className="button-primary">New deal</button></div></header>
  <section className="deal-summary">{[["Pipeline value","₹43.1 Cr","8 active deals"],["Weighted value","₹27.8 Cr","64% probability"],["Closed this quarter","₹12.6 Cr","+18% vs plan"]].map(item=><div className="summary-card" key={item[0]}><span>{item[0]}</span><strong>{item[1]}</strong><small>{item[2]}</small></div>)}</section>
  <section className="deal-board">{stages.map(stage=><div className="deal-column" key={stage.name} style={{"--stage":stage.tone} as React.CSSProperties}><div className="column-head"><span><i/> {stage.name}</span><b>{stage.cards.length}</b></div><div className="deal-cards">{stage.cards.map(card=><button className="deal-card" onClick={()=>setSelected({stage:stage.name,card})} key={card[0]+card[1]}><span>{card[2]}</span><h3>{card[0]}</h3><p>{card[1]}</p><div><b>{card[3]}</b><i>SG</i></div></button>)}</div><div className="column-total"><span>STAGE VALUE</span><strong>{stage.total}</strong></div></div>)}</section>
 </main>{selected&&<div className="deal-drawer-shell" onMouseDown={()=>setSelected(null)}><aside className="deal-drawer" onMouseDown={e=>e.stopPropagation()}><button onClick={()=>setSelected(null)}>×</button><span>{selected.stage.toUpperCase()} · {selected.card[2]}</span><h2>{selected.card[0]}</h2><p>{selected.card[1]}</p><div className="drawer-value"><span>HEADLINE VALUE</span><strong>{selected.card[3]}</strong></div><div className="deal-timeline"><p><i>✓</i><span><b>Rights checked</b><small>Chain clear · no conflicting grants</small></span></p><p><i>✓</i><span><b>Counterparty verified</b><small>KYC and financial capacity confirmed</small></span></p><p><i>03</i><span><b>Commercial terms</b><small>Territory schedule awaiting approval</small></span></p></div><button className="drawer-cta">Open deal room</button></aside></div>}</PageShell>
}

"use client";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import type { Saree } from "@/lib/sanity";
import { inr, orderLink } from "@/lib/config";
import SareeDetailModal from "./SareeDetailModal";
export function OrderButton({ s }: { s:Saree }) {
  return s.inStock
    ? <a className="btn primary" href={orderLink(s)} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
    : <button className="btn cursor-not-allowed bg-ink/15" disabled>Sold Out</button>;
}
export default function CollectionGrid({ sarees }: { sarees:Saree[] }) {
  const [tab,setTab] = useState("All"); const [active,setActive] = useState<Saree|null>(null);
  const card = (s:Saree) => (
    <article key={s.slug} className="group flex flex-col border border-zari/40 bg-ivory p-3">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img src={s.images[0]} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/>
        <span className={`absolute left-2 top-2 px-3 py-1 text-xs text-ivory ${s.inStock ? "bg-emerald" : "bg-ink"}`}>{s.inStock ? "Available" : "Sold Out"}</span>
      </div>
      <h3 className="mt-3 font-serif text-2xl">{s.title}</h3>
      <p className="text-xs text-ink/70">{s.fabric}, {s.weave}</p>
      <p className="my-2 font-semibold text-sindoor">{inr(s.price)}</p>
      <div className="mt-auto grid gap-2"><button className="btn ghost" onClick={() => setActive(s)}>View Details</button><OrderButton s={s}/></div>
    </article>
  );
  const grid = (list:Saree[]) => <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(card)}</div>;
  const fresh = sarees.filter(s => s.featured).slice(0,3);
  const shown = sarees.filter(s => tab === "All" || s.category === tab);
  return (<>
    {fresh.length > 0 && <section className="wrap"><h2 className="h2">New arrivals from Instagram</h2>{grid(fresh)}</section>}
    <div className="zari"/>
    <section id="collections" className="wrap">
      <h2 className="h2">Collections</h2>
      <div className="mt-6 flex flex-wrap gap-2">{["All","Linen","Linen Kotta","Net Kotta","Modal Silk","Semi Silk","Organza"].map(t =>
        <button key={t} aria-pressed={tab===t} onClick={() => setTab(t)} className={`btn ${tab===t ? "primary" : "ghost"}`}>{t}</button>)}</div>
      {shown.length ? grid(shown) : <p className="mt-8">No sarees here yet. Try another tab or message us on WhatsApp.</p>}
    </section>
    <AnimatePresence>{active && <SareeDetailModal s={active} onClose={() => setActive(null)}/>}</AnimatePresence>
  </>);
}

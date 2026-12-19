"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import type { Saree } from "@/lib/sanity";
import { inr } from "@/lib/config";
import { OrderButton } from "./CollectionGrid";
export default function SareeDetailModal({ s, onClose }: { s:Saree; onClose:() => void }) {
  const [i,setI] = useState(0);
  useEffect(() => {
    const key = (e:KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", key); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [onClose]);
  const specs = [["Code",s.code],["Fabric",s.fabric],["Weave origin",s.weave],["Length",s.blouseIncluded ? "6.3 m including blouse piece" : "5.5 m, no blouse piece"],["Wash care","Dry clean for silk and zari. Store folded in muslin."]];
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 md:items-center md:p-6" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={s.title} onClick={e => e.stopPropagation()} initial={{y:40}} animate={{y:0}} className="relative grid max-h-[92dvh] w-full max-w-4xl gap-6 overflow-y-auto bg-ivory p-5 md:grid-cols-2">
        <button autoFocus onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 bg-ivory p-2"><X/></button>
        <div>
          <img src={s.images[i]} alt={s.title} className="aspect-[4/5] w-full object-cover"/>
          <div className="mt-2 flex gap-2">{s.images.map((src,n) => <button key={n} onClick={() => setI(n)} aria-label={`Photo ${n+1}`} className={`w-16 border-2 ${n===i ? "border-zari" : "border-transparent"}`}><img src={src} alt="" className="aspect-[4/5] object-cover"/></button>)}</div>
        </div>
        <div className="flex flex-col gap-4 pt-8">
          <h2 className="h2">{s.title}</h2><p className="text-xl font-semibold">{inr(s.price)}</p><p>{s.description}</p>
          <dl className="text-sm">{specs.map(([k,v]) => <div key={k} className="flex justify-between gap-4 border-b border-zari/40 py-2"><dt>{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl>
          <OrderButton s={s}/>
        </div>
      </motion.div>
    </motion.div>
  );
}

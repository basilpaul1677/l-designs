"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
const links = [["Home","home"],["Collections","collections"],["About Us","about"],["Contact","contact"]];
export default function Navbar() {
  const [open,setOpen] = useState(false);
  const items = links.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="text-sm font-medium hover:text-sindoor">{label}</a>);
  return (<>
    <header className="sticky top-0 z-30 border-b border-zari/40 bg-ivory/75 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-3"><img src="/logo.png" alt="" className="h-11 w-11 rounded-full"/><span className="font-serif text-2xl font-bold text-sindoor">L Designs</span></a>
        <div className="hidden gap-8 md:flex">{items}</div>
        <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu/></button>
      </nav>
    </header>
    <AnimatePresence>{open && <>
      <motion.div key="shade" className="fixed inset-0 z-40 bg-ink/40" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setOpen(false)}/>
      <motion.aside key="drawer" className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col gap-6 bg-ivory p-6" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}}>
        <button className="self-end" onClick={() => setOpen(false)} aria-label="Close menu"><X/></button>{items}
      </motion.aside>
    </>}</AnimatePresence>
  </>);
}

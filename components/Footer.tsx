import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { SITE, wa } from "@/lib/config";
export default function Footer() {
  const social = [["WhatsApp",wa("Hi L Designs"),MessageCircle],["Facebook",SITE.facebook,Facebook],["Instagram",SITE.instagram,Instagram]] as const;
  return (<footer className="bg-[#560005] text-ivory"><div className="zari"/><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-sm md:grid-cols-3">
    <div><p className="font-serif text-3xl">L Designs</p><p className="mt-2 text-ivory/80">Handpicked sarees, inspected with care. Elegance draped in tradition.</p></div>
    <nav className="flex flex-col gap-2">{[["Home","home"],["Collections","collections"],["About Us","about"],["Contact","contact"]].map(([l,id]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
    <div className="space-y-2"><p>WhatsApp: {SITE.display}</p><p>{SITE.email}</p><p>{SITE.city}</p>
      <div className="flex gap-4 pt-2">{social.map(([l,h,Icon]) => <a key={l} href={h} aria-label={l} target="_blank" rel="noopener noreferrer" className="text-zari hover:text-ivory"><Icon size={28}/></a>)}</div></div>
  </div></footer>);
}

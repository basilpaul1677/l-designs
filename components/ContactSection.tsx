import { SITE, wa } from "@/lib/config";
export default function ContactSection() {
  return (<section id="contact" className="wrap grid gap-8 md:grid-cols-2">
    <div className="border-2 border-zari bg-ivory p-8"><h2 className="h2">Order on WhatsApp</h2><p className="my-4">Send us the saree name or a screenshot and we will confirm availability.</p>
      <a className="btn primary" href={wa("Hi L Designs, I would like to order a saree.")} target="_blank" rel="noopener noreferrer">Message {SITE.display}</a></div>
    <ul className="space-y-4 self-center">
      <li>Instagram DM : <a className="underline" href={SITE.instagram} target="_blank" rel="noopener noreferrer">@ldesigns_2026</a></li>
      <li>Email : <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
      <li>Support hours : Monday to Saturday, 10 am to 6 pm IST</li>
    </ul>
  </section>);
}

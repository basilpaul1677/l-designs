import "./globals.css";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
const serif = Cormorant_Garamond({ subsets:["latin"], weight:["500","600","700"], variable:"--serif" });
const sans = Plus_Jakarta_Sans({ subsets:["latin"], variable:"--sans" });
export const metadata = { title:"L Designs | Sarees", description:"Elegance draped in tradition. Order sarees on WhatsApp." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${serif.variable} ${sans.variable}`}><body className="font-sans">{children}</body></html>;
}

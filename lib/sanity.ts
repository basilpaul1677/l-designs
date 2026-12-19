import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
export type Saree = { title:string; slug:string; code:string; images:string[]; price:number; category:string; fabric:string; weave:string; blouseIncluded:boolean; description:string; inStock:boolean; featured:boolean };

// Placeholder art, drawn locally so it never breaks. Real photos come from Sanity.
const art = (bg:string, step:number) => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><pattern id="p" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><path d="M${step/2} 8l5 7-5 7-5-7z" fill="#C59B27"/></pattern></defs><rect width="400" height="500" fill="${bg}"/><rect width="400" height="500" fill="url(#p)" opacity=".5"/><path d="M0 390H400M0 405H400M0 455H400" stroke="#C59B27" stroke-width="6"/></svg>`);
const make = (title:string, code:string, price:number, category:string, fabric:string, weave:string, color:string, inStock=true, featured=true):Saree => ({
  title, code, price, category, fabric, weave, inStock, featured, slug:code.toLowerCase(), blouseIncluded:true,
  images:[art(color,50), art(color,90)],
  description:`A ${fabric.toLowerCase()} saree with a ${weave.toLowerCase()}, chosen for its drape, texture and finish. Sample listing.` });
export const fallback: Saree[] = [
  make("Sindoor Linen","LD-LN01",2200,"Linen","Linen","Plain weave","#6B1D2F"),
  make("Emerald Linen Kotta","LD-LK02",2600,"Linen Kotta","Linen Kotta","Open check weave","#1B4332"),
  make("Rosewater Net Kotta","LD-NK03",1800,"Net Kotta","Net Kotta","Sheer net weave","#9B5263"),
  make("Peacock Modal","LD-MD04",2400,"Modal","Modal","Soft satin finish","#1D4E5F",false),
  make("Ivory Semi Silk","LD-SS05",2900,"Semi Silk","Semi Silk","Zari border weave","#D9CDB4"),
  make("Honey Organza","LD-OR06",3200,"Organza","Organza","Crisp sheer weave","#8A6227",true,false),
];

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export async function getSarees(): Promise<Saree[]> {
  if (!projectId) return fallback;
  try {
    const client = createClient({ projectId, dataset:process.env.NEXT_PUBLIC_SANITY_DATASET || "production", apiVersion:"2026-01-01", useCdn:true });
    const img = imageUrlBuilder(client);
    const rows = await client.fetch(`*[_type=="saree"]|order(_createdAt desc){...,"slug":slug.current}`, {}, { next:{ revalidate:60 } });
    // Once connected, show only real stock, never the samples.
    return rows.map((r:any) => ({ ...r, images:(r.images ?? []).map((i:any) => img.image(i).width(900).height(1125).fit("crop").url()) }));
  } catch (e) { console.error("Sanity fetch failed", e); return []; }
}

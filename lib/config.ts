// Replace the placeholder email, city and Facebook link before launch.
export const SITE = { phone:"918848902576", display:"+91 88489 02576", email:"ldesigns21826@gmail.com", city:"Ernakulam, Kerala",
  instagram:"https://instagram.com/ldesigns_2026", facebook:"https://facebook.com/share/1JHXUY1eZz/" };
export const inr = (n:number) => "₹" + n.toLocaleString("en-IN");
export const wa = (text:string) => `https://wa.me/${SITE.phone}?text=${encodeURIComponent(text)}`;
export const orderLink = (s:{title:string;price:number;code:string}) =>
  wa(`Hi L Designs I would like to order this saree:\n• Name: ${s.title}\n• Price: ${inr(s.price)}\n• Code: ${s.code}\nIs it currently available?`);

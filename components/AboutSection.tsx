const text = [
"Born out of a deep love for versatile weaves and effortless draping, L Designs was created to make shopping for sarees online simple, trustworthy, and inspiring. We believe a great saree doesn’t just look beautiful—it feels light, drapes seamlessly, and moves with you through every moment of your day.",
"Our collection is thoughtfully curated across fabrics that suit every mood and occasion. From the crisp, breathable elegance of Linen, Linen Kotta, and Net Kotta for workdays and casual gatherings, to the buttery-soft flow of Modal and the festive radiance of Semi Silk, Organza, and Shimmer Organza, every single piece is handpicked for its texture, quality, and finish.",
"At L Designs, every saree is inspected with care before it reaches your doorstep. Thank you for supporting our growing brand and letting us be a part of your wardrobe and celebrations."];
export default function AboutSection() {
  return (<section id="about" className="bg-sand/80"><div className="zari"/><div className="wrap grid gap-8 md:grid-cols-[2fr_3fr]">
    <h2 className="h2">Welcome to L Designs—where timeless grace meets everyday comfort.</h2>
    <div className="space-y-5 leading-8">{text.map(t => <p key={t}>{t}</p>)}</div>
  </div></section>);
}

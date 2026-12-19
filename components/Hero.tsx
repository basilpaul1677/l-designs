import { wa } from "@/lib/config";
export default function Hero() {
  return (
    <section id="home">
      <div className="bg-[#560005] text-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2">
          <div>
            <h1 className="font-serif text-5xl leading-tight md:text-7xl">Elegance draped in tradition</h1>
            <p className="mt-5 max-w-md text-ivory/80">Curated saree drops from our Instagram, ready to order in one message.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#collections" className="btn bg-zari text-ink hover:bg-ivory">Explore Collections</a>
              <a href={wa("Hi L Designs, I would like to know about your sarees.")} target="_blank" rel="noopener noreferrer" className="btn border border-zari hover:bg-ivory/10">Chat on WhatsApp</a>
            </div>
          </div>
          <img src="/logo.png" alt="L Designs: a woman draped in a saree" className="mx-auto w-full max-w-md"/>
        </div>
      </div>
      <div className="zari"/>

    </section>
  );
}

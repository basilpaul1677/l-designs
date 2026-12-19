import Navbar from "@/components/Navbar";
import SareeSwirlBackground from "@/components/SareeSwirlBackground";
import Hero from "@/components/Hero";
import CollectionGrid from "@/components/CollectionGrid";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { getSarees } from "@/lib/sanity";
export const revalidate = 60;
export default async function Page() {
  const sarees = await getSarees();
  return (<>
    <SareeSwirlBackground /><Navbar />
    <main><Hero /><CollectionGrid sarees={sarees} /><AboutSection /><ContactSection /></main>
    <Footer />
  </>);
}

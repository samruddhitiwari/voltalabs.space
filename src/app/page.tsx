import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import {
  HeroSection,
  ProductsSection,
  ResearchSection,
  BlogSection,
  AboutSection,
  ContactSection,
} from "./components/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection />
        <ResearchSection />
        <BlogSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

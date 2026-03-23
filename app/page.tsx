import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Menu from "@/components/Menu";
import HowToOrder from "@/components/HowToOrder";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Highlights />
      <Menu />
      <HowToOrder />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

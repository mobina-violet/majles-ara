import About from "@/components/About";
import Articles from "@/components/Articles";
import Brands from "@/components/Brands";
import Faq from "@/components/Faq";
import FloatingCall from "@/components/FloatingCall";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/States";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <Brands />
        <Faq/>
        <Articles/>
        <Footer/>
      </main>
      <FloatingCall />
    </>
  );
}

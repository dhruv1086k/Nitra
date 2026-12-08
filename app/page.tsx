import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import Bestsellers from "@/components/Bestsellers";
import Story from "@/components/Story";
import Why from "@/components/Why";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Collections />
        <Bestsellers />
        <Story />
        <Why />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

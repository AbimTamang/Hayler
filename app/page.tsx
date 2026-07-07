import Image from "next/image";
import Hero from "@/components/hero/Hero";
import Navbar from "@/components/navbar/Navbar";
import Hero2 from "@/components/hero/Hero2";
import Imagesec from "@/components/hero/Imagesec";
import SecondImage from "@/components/hero/SecondImage";
import TextSec from "@/components/hero/TextSec";
import BlockSection from "@/components/hero/BlockSection";
import Digital from "@/components/hero/Digital";
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Hero2 />
      <Imagesec />
      <SecondImage />
      <BlockSection />
      <TextSec />
      <Digital />
    </main>
  );
}

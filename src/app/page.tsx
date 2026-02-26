import { Navbar } from "@/components/Navbar";
import { Slide1Hero } from "@/components/Slide1Hero";
import { Slide2Lacuna } from "@/components/Slide2Lacuna";
import { Slide3PadraoOuro } from "@/components/Slide3PadraoOuro";
import { Slide4Arsenal } from "@/components/Slide4Arsenal";
import { Slide5Core } from "@/components/Slide5Core";
import { Slide6Timeline } from "@/components/Slide6Timeline";
import { Slide7Acesso } from "@/components/Slide7Acesso";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen text-white overflow-hidden selection:bg-[#F35E18]/30">
      <Navbar />
      <Slide1Hero />
      <Slide2Lacuna />
      <Slide3PadraoOuro />
      <Slide4Arsenal />
      <Slide5Core />
      <Slide6Timeline />
      <Slide7Acesso />
    </main>
  );
}

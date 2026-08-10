import Hero from "@/components/sections/hero";
import Navbar from "@/components/layout/Navbar";
import Powers from "@/components/sections/Powers";
import BackgroundBase from "@/components/layout/BackgroundBase";
import SuitLabs from "@/components/sections/SuitLabs";
import MissionControl from "@/components/missions/MissionControl";
import Achievements from "@/components/achievements/Achievements";
import ContactTerminal from "@/components/contact/ContactTerminal";
import Footer from "@/components/sections/footer";


export default function Home() {
  return (
    <>
      <BackgroundBase />

      <main >
        <Navbar />
        <Hero />
        <Powers />
        <SuitLabs />
        <MissionControl />
        <Achievements />
        <ContactTerminal />
        <Footer />
      </main>
    </>
  );
}
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TwoWorlds from "@/components/TwoWorlds";
import WhyChoose from "@/components/WhyChoose";
import Doctor from "@/components/Doctor";
import Stories from "@/components/Stories";
import Visit from "@/components/Visit";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TwoWorlds />
        <WhyChoose />
        <Doctor />
        <Stories />
        <Visit />
        <Booking />
      </main>
      <Footer />
    </>
  );
}

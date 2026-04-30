import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import PracticeAreas from "@/components/sections/PracticeAreas";
import Certifications from "@/components/sections/Certifications";
import Attorneys from "@/components/sections/Attorneys";
import Location from "@/components/sections/Location";
import Testimonials from "@/components/sections/Testimonials";
import Resources from "@/components/sections/Resources";
import Newsletter from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Newsletter />
        <PracticeAreas />
        <Certifications />
        <Attorneys />
        <Resources />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </>
  );
}

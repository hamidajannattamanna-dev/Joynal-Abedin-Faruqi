import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { About } from "./components/About";
import { Review } from "./components/Review";
import { Portfolio } from "./components/Portfolio";
import { CaseStudy } from "./components/CaseStudy";
import { Process } from "./components/Process";
import { Tools } from "./components/Tools";
import { Booking } from "./components/Booking";
import { Services } from "./components/Services";
import { Insights } from "./components/Insights";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Review />
        <Portfolio />
        <CaseStudy />
        <Process />
        <Tools />
        <Booking />
        <Services />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

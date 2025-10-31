import AboutSection from "./components/layout/AboutSection";
import Footbar from "./components/layout/Footbar";
import HeroSection from "./components/layout/HeroSection";
import Navbar from "./components/layout/Navbar";
import Section1 from "./components/layout/Section1";
import ServicesSection from "./components/layout/ServicesSection";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <HeroSection className="pt-20" />
      <AboutSection />
      <Section1 />
      <ServicesSection />
      <Footbar />
    </div>
  );
}

export default App;

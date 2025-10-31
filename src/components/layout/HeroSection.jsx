import { CircleChevronDown } from "lucide-react";
import heroImg from "../../assets/images/001.jpg";
import dots from "../../assets/patterns/004.png";
import Button from "../ui/Button";

function HeroSection() {
  // Scroll handler
  const handleScroll = () => {
    const nextSection = document.getElementById("about"); // 👈 target section id
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative bg-white h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Decorative Dots */}
      <img
        src={dots}
        alt="decorative pattern"
        className="absolute top-10 left-10 w-34 opacity-60 select-none pointer-events-none"
      />
      <img
        src={dots}
        alt="decorative pattern"
        className="absolute bottom-8 right-8 w-38 opacity-60 select-none pointer-events-none"
      />

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center justify-center px-8 space-y-8 md:space-y-0 md:space-x-12 relative z-10">
        <div className="text-center md:text-left max-w-3xl">
          <h1 className="text-5xl font-bold text-dark">
            We create <br />
            <span className="text-amber-500">BrandBuzz</span> for <br /> your
            business
          </h1>
          <p className="mt-6 text-lg text-gray-700">
            Elevate your brand with our expert design and marketing solutions.
            Our team is dedicated to crafting compelling brand identities that
            resonate with your target audience.
          </p>
          <Button className="mt-6">Get Started</Button>
        </div>

        {/* Image Section */}
        <div className="hidden md:block">
          <img
            src={heroImg}
            alt="Hero"
            className="w-[600px] md:w-[500px] h-auto max-w-none"
          />
        </div>
      </div>

      {/* Scroll Down Button */}
      <button
        onClick={handleScroll}
        className="absolute bottom-8 flex flex-col items-center group"
      >
        <div className="p-4 bg-white rounded-full shadow-md hover:bg-amber-500 transition">
          <CircleChevronDown
            size={42}
            className="text-amber-500 group-hover:text-white transition"
          />
        </div>
        <span className="mt-2 text-md font-medium text-gray-600 group-hover:text-amber-500 transition">
          Explore more
        </span>
      </button>
    </div>
  );
}

export default HeroSection;

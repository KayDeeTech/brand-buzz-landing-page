import { Flame } from "lucide-react";
import Button from "../ui/Button";

function Footbar() {
  return (
    <footer className="relative flex flex-col items-center justify-center bg-orange-100/30">
      <div className="absolute left-1/2 -translate-x-1/2 flex justify-between items-center -top-10 w-full lg:max-w-5xl md:max-w-3xl bg-amber-500 text-white rounded-md p-4 px-8 shadow-lg">
        <h2 className="text-2xl md:text-md font-bold">
          Ready to elevate your brand?
        </h2>
        <Button type="secondary" className="text-white border-white mt-4">
          Contact Us
        </Button>
      </div>
      <div className="items-center sm:max-w-xl md:max-w-2xl lg:max-w-7xl mx-auto grid grid-cols-4 gap-2 mt-16 pt-10">
        {/* Logo Section */}
        <div className="col-span-4 md:col-span-1 mb-6 px-4">
          <div className="flex items-start space-x-2 mb-4">
            <Flame className="text-amber-500" size={32} />
            <h2 className="text-2xl font-bold text-dark">BrandBuzz</h2>
          </div>
          <p className="text-sm text-gray-400">
            We craft brands that ignite emotions and build lasting
            relationships. Your vision, our creativity.
          </p>
        </div>

        {/* Company Links */}
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-dark mb-3">Company</h3>
          <ul className="space-y-2">
            <li>
              <a href="#about" className="hover:text-amber-500 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-amber-500 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#careers" className="hover:text-amber-500 transition">
                Careers
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-amber-500 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Design Links */}
        <div>
          <h3 className="text-lg font-semibold text-dark mb-3">Design</h3>
          <ul className="space-y-2">
            <li>
              <a href="#branding" className="hover:text-amber-500 transition">
                Branding
              </a>
            </li>
            <li>
              <a href="#uiux" className="hover:text-amber-500 transition">
                UI/UX Design
              </a>
            </li>
            <li>
              <a href="#graphics" className="hover:text-amber-500 transition">
                Graphic Design
              </a>
            </li>
            <li>
              <a href="#marketing" className="hover:text-amber-500 transition">
                Marketing Design
              </a>
            </li>
          </ul>
        </div>

        {/* Resources Links */}
        <div>
          <h3 className="text-lg font-semibold text-dark mb-3">Resources</h3>
          <ul className="space-y-2">
            <li>
              <a href="#blog" className="hover:text-amber-500 transition">
                Blog
              </a>
            </li>
            <li>
              <a
                href="#case-studies"
                className="hover:text-amber-500 transition"
              >
                Case Studies
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:text-amber-500 transition">
                FAQs
              </a>
            </li>
            <li>
              <a href="#support" className="hover:text-amber-500 transition">
                Support
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright section */}
      <section className="relative">
        {/* Top curved orange section */}
        <div className="relative w-screen overflow-hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-screen h-20"
          >
            {/* Light background */}
            <rect width="1440" height="100" className="fill-orange-100/30" />
            {/* Orange curve */}
            <path
              d="M0,80 Q720,0 1440,80 L1440,120 L0,120 Z"
              className="fill-amber-500"
            />
            {/* Center text */}
            <text
              x="50%"
              y="90"
              textAnchor="middle"
              className="fill-white font-sans"
              fontSize="clamp(14px, 3.5vw, 18px)"
            >
              © 2025 BrandBuzz. All rights reserved.
            </text>
          </svg>
        </div>
      </section>
    </footer>
  );
}

export default Footbar;

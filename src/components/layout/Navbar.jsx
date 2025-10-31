import { useState } from "react";
import { Flame, Menu, X } from "lucide-react"; // icons
import Button from "../ui/Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary cursor-pointer flex ">
          <Flame size={32} className="text-amber-600" /> BrandBuzz
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li className="hover:text-amber-500 transition cursor-pointer">
            Home
          </li>
          <li className="hover:text-amber-500 transition cursor-pointer">
            About us
          </li>
          <li className="hover:text-amber-500 transition cursor-pointer">
            Services
          </li>
          <li className="hover:text-amber-500 transition cursor-pointer">
            Blog
          </li>
          <li className="hover:text-amber-500 transition cursor-pointer">
            Contact
          </li>
        </ul>

        {/* Sign Up Button */}
        <Button hiddenOnMobile>Sign Up</Button>

        {/* Hamburger Icon (Mobile) */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden bg-white shadow-lg border-t border-gray-100 fixed top-16 left-0 w-full z-50 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center py-4 space-y-2 text-gray-700 font-medium">
          {["Home", "About us", "Services", "Blog", "Contact us"].map(
            (item) => (
              <li
                key={item}
                className="hover:bg-amber-500 hover:text-white w-11/12 py-2 rounded-md text-center transition cursor-pointer"
              >
                {item}
              </li>
            )
          )}
          <button className="w-11/12 bg-amber-500 text-white px-5 py-2 rounded-md hover:bg-amber-800 transition">
            Sign Up
          </button>
        </ul>
      </div>
    </nav>
  );
}

import React, { useState } from "react";
import Button from "./Button";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <h1   onClick={() => handleScroll("home")}  className="text-2xl font-bold text-gray-800">Delivary</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
        <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          Home
        </li>
        <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("about")}
        >
          About
        </li>
        <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("services")}
        >
          Services
        </li>
        <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("contact")}
        >
          Contact Us
        </li>
        </nav>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Button title="Order Now" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="block w-6 h-0.5 bg-black"></span>
          <span className="block w-6 h-0.5 bg-black"></span>
          <span className="block w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-inner">
          <ul className="flex flex-col items-center gap-4 py-4 text-gray-700 font-medium">
               <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          Home
        </li>
        <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("about")}
        >
          About
        </li>
        <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("services")}
        >
          Services
        </li>
        <li 
          className="list-none hover:text-yellow-500 cursor-pointer"
          onClick={() => handleScroll("contact")}
        >
          Contact Us
        </li> 
            <Button title="Order Now" />
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;

import React from "react";
import logo from "../images/logo.avif";

const Navbar = () => {
  return (
    <nav className="navBar w-full flex justify-between items-center 
      p-3 sm:p-4  
      bg-gray-900 shadow-xl 
      text-base sm:text-lg md:text-xl lg:text-2xl">

      <h1 className="text-gray-100 hover:scale-110 cursor-pointer transition">
        Datify
      </h1>

      <img 
        src={logo} 
        alt="logo" 
        className="w-10 h-10 
          sm:w-12 sm:h-12 
          md:w-14 md:h-14 
          rounded-md hover:scale-105 cursor-pointer transition" 
      />
      
    </nav>
  );
};

export default Navbar;

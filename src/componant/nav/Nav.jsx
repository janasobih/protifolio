import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="w-full py-4 sm:py-6 px-4 sm:px-8 relative z-50">
      <div className="flex items-center justify-between sm:justify-center w-full">
        <button
          className="sm:hidden p-3 bg-brown-200 rounded-full shadow-lg z-50"
          onClick={toggleMenu}
        >
          {isMenuOpen ? (
            <FaTimes className="text-xl text-brown-700" />
          ) : (
            <FaBars className="text-xl text-brown-700" />
          )}
        </button>

        <div className="hidden sm:flex flex-wrap justify-center gap-1 sm:gap-2 bg-brown-200/70 backdrop-blur-sm rounded-full p-1 sm:p-2 shadow-lg max-w-2xl">
          <a
            href="#home"
            className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
          >
            Home
          </a>
          <a
            href="#home"
            className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
          >
            About
          </a>
          <a
            href="#project"
            className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
          >
            Contact
          </a>
        </div>

        <div className="sm:hidden w-10"></div>
      </div>

      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 sm:hidden"
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="fixed top-20 left-4 right-4 bg-brown-100/95 backdrop-blur-md rounded-2xl shadow-2xl z-40 sm:hidden animate-fade-in-down border border-brown-200/50 w-[50%]">
            <ul className="flex flex-col p-2">
              {["About", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="flex items-center justify-center px-6 py-4 rounded-xl hover:bg-brown-200/80 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-lg mx-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </nav>
  );
};

export default Nav;

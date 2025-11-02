import React from "react";
import { Button } from "@material-tailwind/react";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
// import { MdEmail } from "react-icons/md";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brown-50 to-brown-100 text-brown-800 flex flex-col justify-between">
      <nav className="w-full py-6 px-4 sm:px-8">
        <div className="flex items-center justify-center w-full">
          <ul className="flex flex-wrap justify-center gap-1 sm:gap-2 bg-brown-200/70 backdrop-blur-sm rounded-full p-1 sm:p-2 shadow-lg max-w-full">
            <li className="flex-1 sm:flex-none min-w-[120px] sm:min-w-0 text-center">
              <a
                href="#"
                className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
              >
                Home
              </a>
            </li>
            <li className="flex-1 sm:flex-none min-w-[120px] sm:min-w-0 text-center">
              <a
                href="#"
                className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
              >
                About
              </a>
            </li>
            <li className="flex-1 sm:flex-none min-w-[120px] sm:min-w-0 text-center">
              <a
                href="#"
                className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
              >
                Portfolio
              </a>
            </li>
            <li className="flex-1 sm:flex-none min-w-[120px] sm:min-w-0 text-center">
              <a
                href="#"
                className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-brown-300 hover:text-brown-900 transition-all duration-300 font-medium text-brown-700 text-sm sm:text-base"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <div className="flex flex-col md:flex-row justify-between items-center px-8 lg:px-16 flex-1">
        <div className="text-center lg:text-left mb-12 lg:mb-0 lg:w-1/2">
          <div className="inline-block px-4 py-2 bg-brown-200 rounded-full mb-6">
            <span className="text-sm font-semibold text-brown-800">
              👋 Welcome to my portfolio
            </span>
          </div>

          <h3 className="text-xl mb-4 text-brown-600 font-light">Hello I'm</h3>
          <h1 className="font-bold text-5xl lg:text-6xl mb-4 text-brown-900">
            Jana Sobih
          </h1>
          <div className="relative inline-block">
            <h2 className="font-bold text-2xl lg:text-3xl text-brown-700 relative z-10">
              Front-End Developer
            </h2>
            <div className="absolute bottom-1 left-0 w-full h-3 bg-brown-300/60 -z-0"></div>
          </div>

          <p className="my-8 text-brown-700 max-w-md mx-auto lg:mx-0 leading-relaxed">
            I create beautiful and functional web experiences using modern
            technologies. Passionate about clean code and user-friendly design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="/Jana.Sobih.cv.pdf" download>
              <Button
                variant="outlined"
                className="border-brown-800 text-brown-800 hover:bg-brown-800 hover:text-white transition-all duration-300 px-8 py-3 rounded-full font-medium"
              >
                Download CV
              </Button>
            </a>
            <Button className="bg-brown-700 hover:bg-brown-800 px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl text-white">
              Let's Talk
            </Button>
          </div>
        </div>
        <div className="relative lg:w-1/2 flex justify-center">
          <div className="absolute -inset-4 bg-gradient-to-r  rounded-full blur-lg opacity-30"></div>
          <img
            src="./me.jpg"
            alt="Jana Sobih"
            className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover  shadow-2xl z-10"
          />
        </div>
      </div>

      <footer className="w-full py-8 px-8">
        <div className="flex justify-center gap-6">
          <a
            target="blank"
            href="https://www.linkedin.com/in/jana-sobih/"
            className="p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <FaLinkedin className="text-2xl" />
          </a>
          <a
            target="blank"
            href="https://github.com/janasobih"
            className="p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <FaGithub className="text-2xl" />
          </a>
          {/* <a
            target="blank"
            href="#"
            className="p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <MdEmail className="text-2xl" />
          </a> */}
          <a
            target="blank"
            href="https://wa.me/201023447878"
            className="p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <FaWhatsapp className="text-2xl" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;

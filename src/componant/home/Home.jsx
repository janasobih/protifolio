import React, { useState } from "react";
import { Button } from "@material-tailwind/react";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";
import About_page from "../../pages/about_page/About_page";

const Home = () => {
  return (
    <div
      id="home"
      className="min-h-screen flex flex-col justify-between relative"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center px-4 sm:px-8 lg:px-16 flex-1 ">
        <div className="text-center lg:text-left mb-12 lg:mb-0 lg:w-1/2">
          <div className="hidden md:inline-block px-3 py-1 sm:px-4 sm:py-2 bg-brown-200 rounded-full mb-4 sm:mb-6">
            <span className=" text-xs sm:text-sm font-semibold text-brown-800">
              👋 Welcome to my portfolio
            </span>
          </div>

          <h3 className="mt-10 md:mt-0 text-lg sm:text-xl mb-3 sm:mb-4 text-brown-600 font-light">
            Hello I'm
          </h3>
          <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4 text-brown-900">
            Jana Sobih
          </h1>
          <div className="relative inline-block">
            <h2 className="font-bold text-xl sm:text-2xl lg:text-3xl text-brown-700 relative z-10">
              Front-End Developer
            </h2>
            <div className="absolute bottom-1 left-0 w-full h-3 bg-brown-300/60 -z-0"></div>
          </div>

          <p className="my-6 sm:my-8 text-brown-700 max-w-md mx-auto lg:mx-0 leading-relaxed text-sm sm:text-base">
            I create beautiful and functional web experiences using modern
            technologies. Passionate about clean code and user-friendly design.
          </p>

          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center lg:items-start lg:justify-start">
            <a href="/Jana.Sobih.cv.pdf" download className="w-full xs:w-auto">
              <Button
                variant="outlined"
                className="border-brown-800 text-brown-800 hover:bg-brown-800 hover:text-white transition-all duration-300 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium w-fit xs:w-auto text-sm sm:text-base"
              >
                Download CV
              </Button>
            </a>
            <Link to="/about">
              <Button className="bg-brown-700 hover:bg-brown-800 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl text-white w-fit xs:w-auto text-sm sm:text-base">
                Learn More
              </Button>
            </Link>
            {/* <a href="https://wa.me/201023447878" target="blank">
              <Button className="bg-brown-700 hover:bg-brown-800 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl text-white w-fit xs:w-auto text-sm sm:text-base">
                Let's Talk
              </Button>
            </a> */}
          </div>
        </div>
        <div className="relative lg:w-1/2 flex justify-center mt-8 lg:mt-0">
          <div className="absolute rounded-full blur-lg opacity-30"></div>
          <img
            src="./me.jpg"
            alt="Jana Sobih"
            className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-2xl z-10"
          />
        </div>
      </div>
      <div className="flex justify-center gap-4 sm:gap-6 flex-wrap mb-5">
        <a
          target="blank"
          href="https://www.linkedin.com/in/jana-sobih/"
          className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
        >
          <FaLinkedin className="text-xl sm:text-2xl" />
        </a>
        <a
          target="blank"
          href="https://github.com/janasobih"
          className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
        >
          <FaGithub className="text-xl sm:text-2xl" />
        </a>

        <a
          target="blank"
          href="https://wa.me/201023447878"
          className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
        >
          <FaWhatsapp className="text-xl sm:text-2xl" />
        </a>
        <a
          target="blank"
          href="#"
          className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
        >
          <MdEmail className="text-xl sm:text-2xl" />
        </a>
      </div>
    </div>
  );
};

export default Home;

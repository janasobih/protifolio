import React from "react";

import Nav from "../../componant/nav/Nav";
import Home from "../../componant/home/Home";
import Project from "../../componant/project/Project";
import Contact from "../../componant/contact/Contact";
import Footer from "../../componant/footer/Footer";
const Home_page = () => {
  return (
    <div>
      <Nav />
      <Home />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home_page;

import React from "react";

import { Route, Routes } from "react-router-dom";
import About_page from "./pages/about_page/About_page";
import Home_page from "./pages/home_page/Home_page";

const App = () => {
  return (
    <div className="bg-[#f7f7f7]">
      <Routes>
        <Route path="/" element={<Home_page />} />
        <Route path="about" element={<About_page />} />
      </Routes>
    </div>
  );
};

export default App;

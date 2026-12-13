import React from "react";
import Testimonials from "./Testimonials";
import Address from "./Address";
import Home_About from "./Home-About";
import Core_Values from "./Core-Values";
import Join from "./Join";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Join />
        <Home_About />
        <Core_Values />
        <Address />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

export default Home;

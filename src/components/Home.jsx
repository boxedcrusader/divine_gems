import React from "react";
import Testimonials from "./Testimonials";
import Address from "./Address";
import Home_About from "./Home-About";
import Core_Values from "./Core-Values";
import Join from "./Join";
import KeyFacts from "./KeyFacts";
import Classes from "./Classes";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Join />
        <KeyFacts />
        <Home_About />
        <Classes />
        <Core_Values />
        <Address />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

export default Home;

import React from "react";
import Navbar from "./components/Navbar";
import HeroForm from "./components/HeroForm";
import ProvidersGrid from "./components/ProvidersGrid";
import AboutUs from "./components/AboutUs";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import "./styles/main.css";

function App() {
  return (
    <>
      <Navbar />
      <HeroForm />
      <ProvidersGrid />
      <AboutUs />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;

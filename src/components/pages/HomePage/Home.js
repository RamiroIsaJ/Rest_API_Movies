import React from "react";
import HeroSection from "../../HeroSection";
import Carouselm from "../../Carouselm";
import Pricing from "../../Pricing";
import Footer from "../Footer/Footer";
import { homeObjOne, homeObjTwo, homeObjThree, homeObjFour } from "./Data";

function Home() {
  return (
    <>
      <Carouselm />
      <HeroSection {...homeObjOne} />
      <HeroSection {...homeObjThree} />
      <HeroSection {...homeObjTwo} />
      <Pricing />
      <HeroSection {...homeObjFour} />
      <Footer />
    </>
  );
}

export default Home;

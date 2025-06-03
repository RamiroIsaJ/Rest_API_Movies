import React from "react";
import HeroSection from "../../HeroSection";
import Pricing from "../../Pricing";
import Footer from "../Footer/Footer";
import {homeObjTwo } from "./Data";
import SignUp from "../SignUp/SignUp";
import Service from "./Service";

import Home from "../HomePage/Home";
function Services() {
   const [isAuthenticated, setIsAuthenticated] = useState(SignUp.isAuthenticated);
   console.log(isAuthenticated)
  return (
     <>
      {isAuthenticated ? (
        <HeroSection {...homeObjOne} />
      ) : (
        <Service />
      )}
      <Pricing />
      <Footer />
    </>
  );
}

export default Services;
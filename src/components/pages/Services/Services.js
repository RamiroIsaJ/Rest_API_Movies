import React, { useState, useEffect} from 'react';
import HeroSection from "../../HeroSection";
import Pricing from "../../Pricing";
import Footer from "../Footer/Footer";
import {homeObjThree, homeObjTwo} from "./Data";
import Service from "./Service";

function Services() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
  useEffect(() => {
      setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
    }, []);
 

  return (
     <>
     <HeroSection {...homeObjTwo} />
      {isAuthenticated ? (
        <Service setIsAuthenticated={setIsAuthenticated}/>
      ) : (
        <HeroSection {...homeObjThree} />
      )}
      <Pricing />
      <Footer />
    </>
  );
}

export default Services;
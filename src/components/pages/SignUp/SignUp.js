import React, {useState, useEffect } from 'react';
import HeroSection from "../../HeroSection";
import Footer from "../Footer/Footer";
import { homeObjOne } from "./Data";
import FormSign from "./FormSign";
import Home from '../HomePage/Home';
function SignUp() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
  useEffect(() => {
      setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
    }, []);
 
  return (
    <>
      <HeroSection {...homeObjOne} />
      {isAuthenticated ? (
        <Home/>
      ) : (
        <FormSign setIsAuthenticated={setIsAuthenticated} />
      )}
      <Footer />
    </>
  );
}

export default SignUp;

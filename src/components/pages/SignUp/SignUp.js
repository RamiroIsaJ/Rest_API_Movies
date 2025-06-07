import React, {useState, useEffect } from 'react';
import Footer from "../Footer/Footer";
import FormSign from "./FormSign";
import Home from '../HomePage/Home';
function SignUp() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
  useEffect(() => {
      setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
    }, []);
 
  return (
    <>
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

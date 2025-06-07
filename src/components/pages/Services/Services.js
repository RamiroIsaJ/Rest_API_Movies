import React, { useState, useEffect} from 'react';
import Footer from "../Footer/Footer";
import ViewServices from './ViewServices';
import Service from "./Service";

function Services() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
  useEffect(() => {
      setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
    }, []);
 

  return (
     <>
      {isAuthenticated ? (
        <Service />
      ) : (
          null
      )}
      <ViewServices />
      <Footer />
    </>
  );
}

export default Services;
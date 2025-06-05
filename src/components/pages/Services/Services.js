import React, { useState, useEffect} from 'react';
import ActorSection from '../../ActorSection';
import Footer from "../Footer/Footer";
import { movieObjOne, movieObjTwo, movieObjThree, movieObjFour } from '../HomePage/DataMovies';
import Service from "./Service";

function Services() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
  useEffect(() => {
      setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
    }, []);
 

  return (
     <>
      <ActorSection {...movieObjThree} />
      <ActorSection {...movieObjOne} />
      <ActorSection {...movieObjFour} />
      {isAuthenticated ? (
        <Service />
      ) : (
          <ActorSection {...movieObjTwo} />
      )}
      <Footer />
    </>
  );
}

export default Services;
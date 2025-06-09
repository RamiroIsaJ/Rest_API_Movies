import React, { useState, useEffect} from 'react';
import Footer from "../Footer/Footer";
import ViewProducts from './ViewProducts';
import Product from "./Product";

function Products() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
  useEffect(() => {
      setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
    }, []);
 

  return (
     <>
      {isAuthenticated ? (
        <Product />
      ) : (
        <ViewProducts />
      )}
      
      <Footer />
    </>
  );
}

export default Products;

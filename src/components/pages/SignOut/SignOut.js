import React, {useState, useEffect } from 'react';
import Home from '../HomePage/Home';
import Footer from '../Footer/Footer';
import SignOutView from './SignOutView';

function SignOut() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
  useEffect(() => {
      setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
    }, []);
 
 
  return (
    <>
      {isAuthenticated ? (
        <SignOutView setIsAuthenticated={setIsAuthenticated} />
      ) : (
        <Home />
      )}
      <Footer />
    </>
  );
}

export default SignOut;
import React from 'react';
import Home from '../HomePage/Home';
import Footer from '../Footer/Footer';
import SignOutView from './SignOutView';

function SignOut({isAuthenticated, setIsAuthenticated}) {

 
  return (
    <>
      {isAuthenticated ? (
        <SignOutView setIsAuthenticated={setIsAuthenticated} />
      ) : (
        <Home/>
      )}
      <Footer />
    </>
  );
}

export default SignOut;
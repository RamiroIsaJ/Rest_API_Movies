import React, {useState, useEffect } from 'react';
import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/pages/HomePage/Home";
import Services from "./components/pages/Services/Services";
import Products from "./components/pages/Products/Products";
import SignUp from "./components/pages/SignUp/SignUp";
import SignOut from "./components/pages/SignOut/SignOut";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('is_authenticated'));
      useEffect(() => {
          setIsAuthenticated(JSON.parse(localStorage.getItem('is_authenticated')));
        }, []);
  return (
    <BrowserRouter>
      <Navbar/>
        <Routes>
        <Route exact path="/" element={<Home/>} />
        <Route path="/services" element={<Services/>}/>
        <Route path="/products" element={<Products/>} />
        <Route path="/sign-up" element={<SignUp/>} />
        <Route path="/sign-out" element={<SignOut isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated}/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/pages/HomePage/Home";
import Services from "./components/pages/Services/Services";
import Products from "./components/pages/Products/Products";
import SignUp from "./components/pages/SignUp/SignUp";
import SignOut from "./components/pages/SignOut/SignOut";
import Requests from "./Requests";

function App() {

  return (
    <BrowserRouter>
      <Navbar/>
        <Routes>
        <Route exact path="/" element={<Home/>} />
        <Route path="/movies" element={<Services/>}/>
        <Route path="/actors" element={<Products/>} />
        <Route path="/sign-up" element={<SignUp/>} />
        <Route path="/sign-out" element={<SignOut/>} />
        <Route path="/requests" element={<Requests/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

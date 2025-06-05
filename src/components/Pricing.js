import React from "react";
import "./Pricing.css";
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { Gi3dMeeple } from "react-icons/gi";
import { GiCrystalize } from "react-icons/gi";
import { GiAbstract004 } from "react-icons/gi";
import { IconContext } from "react-icons/lib";
import { Gi3dGlasses } from "react-icons/gi";

function Pricing() {
  return (
    <IconContext.Provider value={{ color: "#fff", size: 64 }}>
      <div>
        <div className="pricing__section">
          <div className="pricing__wrapper">
            <h1 className="pricing__heading">Premieres</h1>
            <div className="pricing__container">
              <Link to="https://www.imdb.com/es/title/tt26584495/" className="pricing__container-card">
                <div className="pricing__container-cardInfo">
                  <div className="icon">
                    <Gi3dMeeple />
                  </div>
                  <h3>1. Compañera Perfecta </h3>
                  <h4>2025</h4>
                  <p>Movie</p>
                  <ul className="pricing__container-features">
                    <li>1h 37 m</li>
                    <li>Director: Drew Hancock</li>
                    <li>Stars: Sophie Thatcher, Jack Quaid, Lukas Gage</li>
                  </ul>
                  <Button buttonSize="btn--wide" buttonColor="primary">
                    View details
                  </Button>
                </div>
              </Link>
              <Link to="https://www.imdb.com/es/title/tt32221196/" className="pricing__container-card">
                <div className="pricing__container-cardInfo">
                  <div className="icon">
                    <GiAbstract004 />
                  </div>
                  <h3>2. One of Them Days</h3>
                  <h4>2025</h4>
                  <p>Serie</p>
                  <ul className="pricing__container-features">
                    <li>1h 40 m</li>
                    <li>Director: Lawrence Lamont</li>
                    <li>Stars: Keke Palmer, SZA, Vanessa Bell Calloway</li>
                  </ul>
                  <Button buttonSize="btn--wide" buttonColor="primary">
                    View details
                  </Button>
                </div>
              </Link>
              <Link to="https://www.imdb.com/es/title/tt10954718/" className="pricing__container-card">
                <div className="pricing__container-cardInfo">
                  <div className="icon">
                    <GiCrystalize />
                  </div>
                  <h3>3. Dog Man</h3>
                  <h4>2025</h4>
                  <p>Movie</p>
                  <ul className="pricing__container-features">
                    <li>1h 29 m</li>
                    <li>Director: Peter Hastings</li>
                    <li>Stars: Pete Davidson, Poppy Liu</li>
                  </ul>
                  <Button buttonSize="btn--wide" buttonColor="primary">
                    View details
                  </Button>
                </div>
              </Link>
              <Link to="https://www.filmaffinity.com/es/film471640.html" className="pricing__container-card">
                <div className="pricing__container-cardInfo">
                  <div className="icon">
                    <Gi3dGlasses />
                  </div>
                  <h3>4. Twinless</h3>
                  <h4>2025</h4>
                  <p>Serie</p>
                  <ul className="pricing__container-features">
                    <li>1h 50 m</li>
                    <li>Director: James Sweeney</li>
                    <li>Stars: Dylan O'Brien, Lauren Graham</li>
                  </ul>
                   <Button buttonSize="btn--wide" buttonColor="primary">
                    View details
                  </Button>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </IconContext.Provider>
  );
}

export default Pricing;

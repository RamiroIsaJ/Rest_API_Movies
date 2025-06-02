import React from "react";
import "./Pricing.css";
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { FaFire } from "react-icons/fa";
import { BsXDiamondFill } from "react-icons/bs";
import { GiCrystalize } from "react-icons/gi";
import { IconContext } from "react-icons/lib";

function Pricing() {
  return (
    <IconContext.Provider value={{ color: "#fff", size: 64 }}>
      <div>
        <div className="pricing__section">
          <div className="pricing__wrapper">
            <h1 className="pricing__heading">Actors and Actresses</h1>
            <div className="pricing__container">
              <Link to="/sign-up" className="pricing__container-card">
                <div className="pricing__container-cardInfo">
                  <div className="icon">
                    <FaFire />
                  </div>
                  <h3>Actor 1</h3>
                  <h4>Name</h4>
                  <p>Movie</p>
                  <ul className="pricing__container-features">
                    <li>Number movies</li>
                    <li>Years active</li>
                    <li>Type</li>
                  </ul>
                  <Button buttonSize="btn--wide" buttonColor="primary">
                    View details
                  </Button>
                </div>
              </Link>
              <Link to="/sign-up" className="pricing__container-card">
                <div className="pricing__container-cardInfo">
                  <div className="icon">
                    <BsXDiamondFill />
                  </div>
                  <h3>Actor 2</h3>
                  <h4>Name</h4>
                  <p>Movie</p>
                  <ul className="pricing__container-features">
                    <li>Number movies</li>
                    <li>Years active</li>
                    <li>Type</li>
                  </ul>
                  <Button buttonSize="btn--wide" buttonColor="secondary">
                    View details
                  </Button>
                </div>
              </Link>
              <Link to="/sign-up" className="pricing__container-card">
                <div className="pricing__container-cardInfo">
                  <div className="icon">
                    <GiCrystalize />
                  </div>
                  <h3>Actor 3</h3>
                  <h4>Name</h4>
                  <p>Movie</p>
                  <ul className="pricing__container-features">
                    <li>Number movies</li>
                    <li>Years active</li>
                    <li>Type</li>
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

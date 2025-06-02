import React from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import Carousel from 'react-bootstrap/Carousel';


function Carouselm() {

  return (
      <Carousel>
        <Carousel.Item interval={1500}>
          <input type="image" img
            className="d-block w-100"
            src="images/caro0.jpg"
            alt="Image One"
          />
          <Carousel.Caption>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={1000}>
          <input type="image" img
            className="d-block w-100"
            src="images/caro1.jpeg"
            alt="Image Two"
          />
          <Carousel.Caption>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={1000}>
          <input type="image" img
            className="d-block w-100"
            src="images/caro2.jpg"
            alt="Image Three"
          />
          <Carousel.Caption>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
  );
}

export default Carouselm;
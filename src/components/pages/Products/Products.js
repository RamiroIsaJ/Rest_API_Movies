import React from "react";
import ActorSection from "../../ActorSection";
import Footer from "../Footer/Footer";
import { actorObjOne, actorObjTwo, actorObjThree, actorObjFour } from "../HomePage/DataActors";

function Products() {
  return (
    <>
      <ActorSection {...actorObjThree} />
      <ActorSection {...actorObjOne} />
      <ActorSection {...actorObjFour} />
      <ActorSection {...actorObjTwo} />
      <Footer />
    </>
  );
}

export default Products;

import React from "react";
import Hero from "../compotents/Hero.jsx"
import BuyOnline from "../compotents/buyonline.jsx";
import Brand from "../compotents/brand.jsx";
import Services from "../compotents/services.jsx";
import Form from "../compotents/form.jsx"

function Home(){
  return (
    <>
      <Hero />
       <BuyOnline/>
        <Brand />
        <Services />
        <Form />
    </>
  );
}

export default Home;

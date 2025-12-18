import React from "react";
import Footer from "../Common/Footer";
import Header from "../Common/Header";
import AboutSection from "../Common/AboutSection";

import Hero from "../Common/Hero";
import Members from "./Members";
const About = () => {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}

        <Hero
  preheading="Quality. Integrity. Value.  "
  Heading= 'About Us'
 
  
  text={
    <>
      We excel at transforming visions into reality <br />
      through outstanding craftsmanship and precise.
    </>
  }
/>

        {/* About us */}

        <AboutSection />

        {/* Our Team */}

      <Members/>
      </main>
      <Footer />
    </>
  );
};

export default About;

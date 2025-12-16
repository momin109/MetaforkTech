import React from "react";
import HeroSlider from "../components/Home/HeroSlider";
import About from "../components/Home/About";
import Services from "../components/Home/Services";
import Portfolio from "../components/Home/Portfolio";
import Contact from "../components/Home/Contact";
import SkillCircles from "../components/Home/SkillCircles";
import ParallaxSection from "../components/Home/ParallaxSection";
import StatsSection from "../components/Home/StatsSection";
import WhoWeAre from "../components/Home/WhoWeAre";
import HowWeWorkSection from "../components/Home/HowWeWorkSection";
import ServicesCards from "../components/Home/ServicesCards";
import WhyChooseUsSection from "../components/Home/WhyChooseUsSection";
import ContactPopup from "../components/Home/ContactPopup";
import ScrollToTop from "../components/ScrollToTop";
import ScrollAndWhatsApp from "../components/ScrollAndWhatsApp";

const Home = () => {
  return (
    <>
      <section>
        <ContactPopup />
      </section>
      <section id="home">
        <HeroSlider />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Services />
      </section>
      <section id="services">
        <StatsSection />
      </section>
      {/* <section id="services">
        <WhoWeAre />
      </section> */}
      <section id="services">
        <HowWeWorkSection />
      </section>

      <section id="parallax">
        <ServicesCards />
      </section>
      <section id="parallax">
        <WhyChooseUsSection />
      </section>

      <section id="skills">
        <SkillCircles />
      </section>

      <section id="portfolio">
        <Portfolio />
      </section>

      <section id="parallax">
        <ParallaxSection />
      </section>

      <section id="contact">
        <Contact />
      </section>
      <section>
        <ScrollAndWhatsApp />
      </section>
    </>
  );
};

export default Home;

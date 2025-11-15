"use client";

import Footer from "@/components/Footer/Index";
import Navbar from "@/components/Navbar/Index";
import ContactUs from "@/sections/ContactUs";
import FAQ from "@/sections/FAQ";
import Features from "@/sections/Features";
import HeroSection from "@/sections/HeroSection";
import HowItWorks from "@/sections/HowItWorks";
import Impact from "@/sections/Impact";
import { MarqueeSlider } from "@/sections/MarqueeSlider";
import OurTeam from "@/sections/OurTeam";
import Pricing from "@/sections/Pricing";
import ServicesCarousel from "@/sections/Services";
import Testimonial from "@/sections/Testimonial";
import WhyChooseUs from "@/sections/WhyChooseUs";
import React from "react";

const ConsultingLanding: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="overflow-x-hidden">
        <section id="hero">
          <HeroSection />
        </section>

        <MarqueeSlider />
        <WhyChooseUs />
        <section id="services">
          <ServicesCarousel />
        </section>
        <Testimonial />
        <section id="features">
          <Features />
        </section>

        <section id="pricing">
          <Pricing />
        </section>

        <section id="how-it-works">
          <HowItWorks />
        </section>

        <Impact />
        <OurTeam />
        <FAQ />
        <ContactUs />
        <Footer />
      </div>
    </>
  );
};

export default ConsultingLanding;

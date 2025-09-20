import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/Hero";
import FeaturesSection from "./components/Features";
import TestimonialsSection from "./components/Testimonials";
import CTASection from "./components/CtaSection";
import Footer from "./components/Footer";
import TrustedSection from "./components/TrustedSection";

function App() {

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <TrustedSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App

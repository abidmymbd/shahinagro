"use client";

import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import Features from "@/components/Features";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Products from "@/components/Products";
import CTASection from "@/components/CTASection";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import News from "@/components/News";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Custom Animated Cursor */}
      <CustomCursor />
      
      {/* Header with Navigation */}
      <Header />
      
      {/* Hero Slider */}
      <HeroSlider />
      
      {/* Features Section */}
      <Features />
      
      {/* About Section */}
      <About />
      
      {/* Services Section */}
      <Services />
      
      {/* Gallery Section */}
      <Gallery />
      
      {/* Products Section */}
      <Products />
      
      {/* CTA Section */}
      <CTASection />
      
      {/* Testimonials Section */}
      <Testimonials />
      
      {/* Contact Section */}
      <Contact />
      
      {/* News Section */}
      <News />
      
      {/* Footer */}
      <Footer />
    </main>
  );
}

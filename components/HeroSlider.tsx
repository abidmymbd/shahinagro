"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "FARMING",
    subtitle: "best agricultural",
    description: "We provide the best agricultural solutions for sustainable farming and organic products.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80",
  },
  {
    title: "ORGANIC",
    subtitle: "fresh products",
    description: "100% organic and fresh products directly from our farms to your table.",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&q=80",
  },
  {
    title: "NATURAL",
    subtitle: "healthy living",
    description: "Experience the taste of nature with our naturally grown vegetables and fruits.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 700);
  };

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === currentSlide 
              ? "opacity-100 scale-100" 
              : "opacity-0 scale-105"
          }`}
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A2803]/80 via-[#0A2803]/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl">
              <div 
                className={`transition-all duration-700 delay-200 ${
                  index === currentSlide 
                    ? "translate-y-0 opacity-100" 
                    : "translate-y-10 opacity-0"
                }`}
              >
                <span className="inline-block bg-[#EDDD5E] text-[#0A2803] px-4 py-1 rounded-full text-sm font-medium mb-4 animate-pulse">
                  Welcome to Shahin Agro Farm
                </span>
              </div>
              
              <h1 
                className={`text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 transition-all duration-700 delay-300 ${
                  index === currentSlide 
                    ? "translate-y-0 opacity-100" 
                    : "translate-y-10 opacity-0"
                }`}
              >
                {slide.title}
              </h1>
              
              <h2 
                className={`text-3xl md:text-4xl lg:text-5xl font-light text-[#EDDD5E] mb-6 transition-all duration-700 delay-400 ${
                  index === currentSlide 
                    ? "translate-y-0 opacity-100" 
                    : "translate-y-10 opacity-0"
                }`}
              >
                {slide.subtitle}
              </h2>
              
              <p 
                className={`text-white/80 text-lg mb-8 max-w-lg transition-all duration-700 delay-500 ${
                  index === currentSlide 
                    ? "translate-y-0 opacity-100" 
                    : "translate-y-10 opacity-0"
                }`}
              >
                {slide.description}
              </p>

              <div 
                className={`flex flex-wrap gap-4 transition-all duration-700 delay-600 ${
                  index === currentSlide 
                    ? "translate-y-0 opacity-100" 
                    : "translate-y-10 opacity-0"
                }`}
              >
                <Link 
                  href="#about"
                  className="group bg-[#5B8C51] text-white px-8 py-4 rounded-full font-medium hover:bg-[#EDDD5E] hover:text-[#0A2803] transition-all duration-300 flex items-center gap-2"
                >
                  Discover More
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link 
                  href="#services"
                  className="group bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-[#0A2803] transition-all duration-300 flex items-center gap-2"
                >
                  Our Services
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-[#5B8C51] transition-all duration-300 hover:scale-110 group"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-[#5B8C51] transition-all duration-300 hover:scale-110 group"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true);
                setCurrentSlide(index);
                setTimeout(() => setIsAnimating(false), 700);
              }
            }}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? "bg-[#EDDD5E] w-10" 
                : "bg-white/50 w-3 hover:bg-white"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path 
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (isVisible && counter < 1286644) {
      const interval = setInterval(() => {
        setCounter((prev) => {
          const increment = Math.ceil((1286644 - prev) / 20);
          return Math.min(prev + increment, 1286644);
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isVisible, counter]);

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-[#f9faf7]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Images */}
          <div 
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80"
                  alt="Farmer in field"
                  width={500}
                  height={400}
                  className="w-full h-[400px] object-cover"
                />
              </div>

              {/* Secondary Image */}
              <div className="absolute -bottom-10 -right-10 w-64 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white animate-bounce-slow hidden md:block">
                <Image
                  src="https://organicandnatural.com/wp-content/uploads/2020/08/Untitled-design-2-1024x536.png?w=400&q=80"
                  alt="Fresh vegetables"
                  width={256}
                  height={192}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute top-6 -left-6 bg-[#5B8C51] text-white p-6 rounded-2xl shadow-lg">
                <div className="text-4xl font-bold">25+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div 
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[#5B8C51] font-medium mb-4">
              <span className="w-8 h-[2px] bg-[#5B8C51]" />
              About Our Farm
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0A2803] mb-6 leading-tight">
              Shahin Agro is the Largest{" "}
              <span className="text-[#5B8C51]">Organic Farm</span>
            </h2>

            <p className="text-gray-600 mb-6 leading-relaxed">
              We are committed to providing the highest quality organic products directly from our farms. 
              With over 25 years of experience in sustainable agriculture, we ensure every product meets 
              the highest standards of quality and freshness.
            </p>

            {/* Stats */}
            <div className="bg-[#0A2803] text-white p-6 rounded-2xl mb-8">
              <div className="flex items-center gap-4">
                <div className="text-4xl md:text-5xl font-bold text-[#EDDD5E]">
                  {counter.toLocaleString()}+
                </div>
                <div className="text-sm opacity-80">
                  Happy Customers<br />Worldwide
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                "100% Organic Certified",
                "Fresh Farm Products",
                "Sustainable Farming",
                "Expert Farmers Team",
              ].map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-6 h-6 bg-[#5B8C51] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[#0A2803] font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a 
              href="#services"
              className="inline-flex items-center gap-2 bg-[#5B8C51] text-white px-8 py-4 rounded-full font-medium hover:bg-[#0A2803] transition-all duration-300 hover:scale-105"
            >
              Discover More
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Phone, Play } from "lucide-react";

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80"
          alt="Farm background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0A2803]/80" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#5B8C51]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#EDDD5E]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div 
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[#EDDD5E] font-medium mb-4">
              <span className="w-8 h-[2px] bg-[#EDDD5E]" />
              Grow Together
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Currently {"We're"} Growing{" "}
              <span className="text-[#EDDD5E]">and Selling Organic Food</span>
            </h2>

            <p className="text-white/80 mb-8 text-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed 
              dapibus leo nec ornare diam sed commodo nibh ante facilisis.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a 
                href="tel:+4903983493999"
                className="flex items-center gap-3 bg-[#5B8C51] text-white px-6 py-4 rounded-full hover:bg-[#EDDD5E] hover:text-[#0A2803] transition-all duration-300"
              >
                <Phone size={20} />
                <span>
                  <span className="text-xs block opacity-80">Call Us Anytime</span>
                  <span className="font-bold">+49 (03) 9834 939 99</span>
                </span>
              </a>
            </div>
          </div>

          {/* Right - Image */}
          <div 
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="https://i1.wp.com/agnetwest.com/wp-content/uploads/2019/12/vegetables.shutterstock_192109703-scaled.jpg?w=600&q=80"
                alt="Fresh organic produce"
                width={600}
                height={500}
                className="w-full h-[500px] object-cover"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-[#0A2803] text-lg">100% Organic</h4>
                    <p className="text-[#5B8C51]">Certified Products</p>
                  </div>
                  <div className="w-16 h-16 bg-[#5B8C51] rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                      <path d="M7.5 12l3 3 6-6"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

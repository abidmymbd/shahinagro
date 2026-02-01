"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sprout, Wheat, Apple, Tractor } from "lucide-react";

const services = [
  {
    icon: Sprout,
    title: "Agriculture Products",
    description: "We provide high-quality agriculture products grown with sustainable practices and organic methods.",
    image: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=600&q=80",
  },
  {
    icon: Wheat,
    title: "Organic Farming",
    description: "Our organic farming methods ensure the highest quality produce without harmful chemicals.",
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&q=80",
  },
  {
    icon: Apple,
    title: "Fresh Vegetables",
    description: "Fresh vegetables picked daily from our farms and delivered straight to your table.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80",
  },
  {
    icon: Tractor,
    title: "Modern Farming",
    description: "Using modern technology and equipment for efficient and sustainable farming practices.",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&q=80",
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);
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
    <section ref={sectionRef} id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-flex items-center gap-2 text-[#5B8C51] font-medium mb-4">
            <span className="w-8 h-[2px] bg-[#5B8C51]" />
            What We Offer
            <span className="w-8 h-[2px] bg-[#5B8C51]" />
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2803] mb-4">
            Services We Offer
          </h2>
          <p className="text-gray-600">
            We offer a wide range of agricultural services to meet all your farming and organic product needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Service Cards */}
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all duration-500 cursor-pointer ${
                  activeService === index
                    ? "bg-[#5B8C51] text-white shadow-xl scale-105"
                    : "bg-[#f5f7f4] text-[#0A2803] hover:bg-[#5B8C51]/10"
                } ${
                  isVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => setActiveService(index)}
                onKeyDown={(e) => e.key === 'Enter' && setActiveService(index)}
                tabIndex={0}
                role="button"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    activeService === index ? "bg-white/20" : "bg-[#5B8C51]/10"
                  }`}>
                    <service.icon className={`w-7 h-7 ${
                      activeService === index ? "text-white" : "text-[#5B8C51]"
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className={activeService === index ? "text-white/80" : "text-gray-600"}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Service Image */}
          <div 
            className={`relative transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={services[activeService].image || "/placeholder.svg"}
                alt={services[activeService].title}
                width={600}
                height={500}
                className="w-full h-[500px] object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2803]/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="text-2xl font-bold mb-2">{services[activeService].title}</h3>
                <a 
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#EDDD5E] hover:underline"
                >
                  Learn More →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

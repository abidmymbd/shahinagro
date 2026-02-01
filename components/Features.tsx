"use client";

import { useEffect, useRef, useState } from "react";
import { Leaf, Truck, Award, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Organic Products",
    description: "All our products are certified organic and grown without pesticides.",
  },
  {
    icon: Truck,
    title: "Fresh Vegetables",
    description: "Farm fresh vegetables delivered directly to your doorstep.",
  },
  {
    icon: Award,
    title: "Positive Products",
    description: "High-quality products that promote a healthy lifestyle.",
  },
  {
    icon: ShieldCheck,
    title: "Guaranteed Harvest",
    description: "We guarantee fresh and quality harvest all year round.",
  },
];

export default function Features() {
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
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group text-center p-6 rounded-2xl hover:bg-[#5B8C51]/5 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-[#5B8C51]/10 rounded-full flex items-center justify-center group-hover:bg-[#5B8C51] group-hover:scale-110 transition-all duration-500">
                <feature.icon className="w-10 h-10 text-[#5B8C51] group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2803] mb-3 group-hover:text-[#5B8C51] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

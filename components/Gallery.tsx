"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Plus, X } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80",
    alt: "Farm landscape",
    category: "Farm",
  },
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
    alt: "Harvesting",
    category: "Harvest",
  },
  {
    src: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80",
    alt: "Organic vegetables",
    category: "Vegetables",
  },
  {
    src: "https://tse2.mm.bing.net/th/id/OIP.4wsQLqZ1SdIAApaglxAYwwHaEl?rs=1&pid=ImgDetMain&o=7&rm=3",
    alt: "Fresh produce",
    category: "Products",
  },
  {
    src: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80",
    alt: "Green fields",
    category: "Farm",
  },
  {
    src: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&q=80",
    alt: "Tractor",
    category: "Equipment",
  },
];

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section ref={sectionRef} id="gallery" className="py-20 bg-[#f9faf7]">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div 
            className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[#5B8C51] font-medium mb-4">
              <span className="w-8 h-[2px] bg-[#5B8C51]" />
              Photo Gallery
              <span className="w-8 h-[2px] bg-[#5B8C51]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A2803] mb-4">
              Gallery of our Products
            </h2>
            <p className="text-gray-600">
              Take a glimpse into our farms and see how we grow and harvest our organic products.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`relative group overflow-hidden rounded-2xl transition-all duration-700 ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : ""
                } ${
                  isVisible
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`relative ${index === 0 ? "h-[300px] md:h-[500px]" : "h-[200px] md:h-[240px]"}`}>
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-[#0A2803]/0 group-hover:bg-[#0A2803]/60 transition-all duration-500 flex items-center justify-center">
                    <button
                      onClick={() => setSelectedImage(index)}
                      className="w-14 h-14 bg-[#5B8C51] rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 hover:bg-[#EDDD5E] hover:text-[#0A2803]"
                      aria-label={`View ${image.alt}`}
                    >
                      <Plus size={24} />
                    </button>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <span className="text-sm font-medium text-[#0A2803]">{image.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>
          
          <div 
            className="relative max-w-4xl w-full max-h-[80vh] animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage].src || "/placeholder.svg"}
              alt={galleryImages[selectedImage].alt}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="font-medium text-[#0A2803]">{galleryImages[selectedImage].category}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

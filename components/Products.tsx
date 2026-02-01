"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Eye, Star } from "lucide-react";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  oldPrice: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
}

// Dummy product images since we're using placeholders
const productImages: Record<string, string> = {
  "fresh-apples": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80",
  "organic-oranges": "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&q=80",
  "sweet-bananas": "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&q=80",
  "fresh-strawberries": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80",
  "fresh-carrots": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80",
  "green-broccoli": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80",
  "red-tomatoes": "https://static1.backyardbossimages.com/wordpress/wp-content/uploads/2024/04/red-fresh-tomatoes-on-the-vine.jpg",
  "fresh-spinach": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80",
};

export default function Products() {
  const [isVisible, setIsVisible] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState("all");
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

  // Fetch products
  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        const allProducts = [...data.fruits, ...data.vegetables];
        setProducts(allProducts);
      })
      .catch(console.error);
  }, []);

  const filteredProducts = activeTab === "all" 
    ? products 
    : products.filter((p) => p.category === activeTab);

  return (
    <section ref={sectionRef} id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-flex items-center gap-2 text-[#5B8C51] font-medium mb-4">
            <span className="w-8 h-[2px] bg-[#5B8C51]" />
            Fresh Products
            <span className="w-8 h-[2px] bg-[#5B8C51]" />
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2803] mb-4">
            Our Best Selling Products
          </h2>
          <p className="text-gray-600">
            Discover our selection of fresh, organic products straight from our farms.
          </p>
        </div>

        {/* Filter Tabs */}
        <div 
          className={`flex justify-center gap-4 mb-12 flex-wrap transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {["all", "fruits", "vegetables"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-medium capitalize transition-all duration-300 ${
                activeTab === tab
                  ? "bg-[#5B8C51] text-white"
                  : "bg-gray-100 text-[#0A2803] hover:bg-[#5B8C51]/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.slice(0, 8).map((product, index) => (
            <div
              key={product.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={productImages[product.slug] || product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Discount Badge */}
                {product.oldPrice > product.price && (
                  <div className="absolute top-4 left-4 bg-[#EDDD5E] text-[#0A2803] px-3 py-1 rounded-full text-sm font-bold">
                    -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                  </div>
                )}

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-[#0A2803]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <Link
                    href={`/products/${product.category}/${product.slug}`}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0A2803] hover:bg-[#5B8C51] hover:text-white transition-all duration-300 hover:scale-110"
                  >
                    <Eye size={20} />
                  </Link>
                  <button 
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0A2803] hover:bg-[#5B8C51] hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label="Add to cart"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <span className="text-sm text-[#5B8C51] capitalize">{product.category}</span>
                <h3 className="text-lg font-bold text-[#0A2803] mt-1 mb-2 group-hover:text-[#5B8C51] transition-colors">
                  <Link href={`/products/${product.category}/${product.slug}`}>
                    {product.name}
                  </Link>
                </h3>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? "fill-[#EDDD5E] text-[#EDDD5E]" : "text-gray-300"}
                    />
                  ))}
                  <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3">
                  <span className="text-xl font-bold text-[#5B8C51]">${product.price.toFixed(2)}</span>
                  {product.oldPrice > product.price && (
                    <span className="text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/products/fruits"
            className="inline-flex items-center gap-2 bg-[#5B8C51] text-white px-8 py-4 rounded-full font-medium hover:bg-[#0A2803] transition-all duration-300 hover:scale-105"
          >
            View All Products
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

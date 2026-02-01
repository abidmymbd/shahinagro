"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Eye, Star, Home, ChevronRight } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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
  inStock: boolean;
}

// Dummy product images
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

export default function ProductsPage() {
  const params = useParams();
  const category = params.category as string;
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        if (category === "fruits") {
          setProducts(data.fruits);
        } else if (category === "vegetables") {
          setProducts(data.vegetables);
        } else {
          setProducts([...data.fruits, ...data.vegetables]);
        }
        setLoading(false);
      })
      .catch(console.error);
  }, [category]);

  const categoryTitle = category === "fruits" ? "Fresh Fruits" : category === "vegetables" ? "Fresh Vegetables" : "All Products";

  return (
    <main className="min-h-screen bg-white">
      <CustomCursor />
      <Header />

      {/* Page Header */}
      <section className="relative h-[300px] bg-[#0A2803] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2803] to-transparent" />

        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-in fade-in slide-in-from-bottom duration-700">
            {categoryTitle}
          </h1>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/70 animate-in fade-in slide-in-from-bottom duration-700 delay-150">
            <Link href="/" className="flex items-center gap-1 hover:text-[#EDDD5E] transition-colors">
              <Home size={16} />
              Home
            </Link>
            <ChevronRight size={16} />
            <span className="text-[#EDDD5E]">{categoryTitle}</span>
          </nav>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12 pb-6 border-b">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-[#0A2803]">{products.length}</span> products
            </p>

            <div className="flex gap-4">
              <Link
                href="/products/fruits"
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${category === "fruits"
                    ? "bg-[#5B8C51] text-white"
                    : "bg-gray-100 text-[#0A2803] hover:bg-[#5B8C51]/10"
                  }`}
              >
                Fruits
              </Link>
              <Link
                href="/products/vegetables"
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${category === "vegetables"
                    ? "bg-[#5B8C51] text-white"
                    : "bg-gray-100 text-[#0A2803] hover:bg-[#5B8C51]/10"
                  }`}
              >
                Vegetables
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-[#5B8C51] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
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

                    {/* Stock Badge */}
                    {!product.inStock && (
                      <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        Out of Stock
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
                  <div className="p-6">
                    <span className="text-sm text-[#5B8C51] capitalize font-medium">{product.category}</span>
                    <h3 className="text-xl font-bold text-[#0A2803] mt-1 mb-3 group-hover:text-[#5B8C51] transition-colors">
                      <Link href={`/products/${product.category}/${product.slug}`}>
                        {product.name}
                      </Link>
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < Math.floor(product.rating) ? "fill-[#EDDD5E] text-[#EDDD5E]" : "text-gray-300"}
                        />
                      ))}
                      <span className="text-sm text-gray-500 ml-2">({product.reviews} reviews)</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-[#5B8C51]">${product.price.toFixed(2)}</span>
                      {product.oldPrice > product.price && (
                        <span className="text-gray-400 line-through text-lg">${product.oldPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

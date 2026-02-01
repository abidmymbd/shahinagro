"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Home, ChevronRight, Check, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import Swal from "sweetalert2";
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
  description: string;
  weight: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  features: string[];
}

// Dummy product images
const productImages: Record<string, string> = {
  "fresh-apples": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&q=80",
  "organic-oranges": "https://images.unsplash.com/photo-1547514701-42782101795e?w=800&q=80",
  "sweet-bananas": "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=800&q=80",
  "fresh-strawberries": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&q=80",
  "fresh-carrots": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=800&q=80",
  "green-broccoli": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80",
  "red-tomatoes": "https://static1.backyardbossimages.com/wordpress/wp-content/uploads/2024/04/red-fresh-tomatoes-on-the-vine.jpg",
  "fresh-spinach": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&q=80",
};

export default function SingleProductPage() {
  const params = useParams();
  const { category, slug } = params as { category: string; slug: string };
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("description");
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        const allProducts = [...data.fruits, ...data.vegetables];
        const foundProduct = allProducts.find((p: Product) => p.slug === slug);
        setProduct(foundProduct || null);
        
        // Get related products from same category
        const related = allProducts.filter((p: Product) => p.category === category && p.slug !== slug).slice(0, 4);
        setRelatedProducts(related);
        setLoading(false);
      })
      .catch(console.error);
  }, [slug, category]);

  const handleAddToCart = () => {
    Swal.fire({
      title: "Added to Cart!",
      text: `${quantity} x ${product?.name} has been added to your cart.`,
      icon: "success",
      confirmButtonColor: "#5B8C51",
      confirmButtonText: "Continue Shopping",
      showCancelButton: true,
      cancelButtonText: "View Cart",
      cancelButtonColor: "#0A2803",
      customClass: {
        popup: "rounded-2xl",
      },
    });
  };

  const handleWishlist = () => {
    Swal.fire({
      title: "Added to Wishlist!",
      text: `${product?.name} has been added to your wishlist.`,
      icon: "success",
      confirmButtonColor: "#5B8C51",
      timer: 2000,
      timerProgressBar: true,
      customClass: {
        popup: "rounded-2xl",
      },
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-white">
        <CustomCursor />
        <Header />
        <div className="flex items-center justify-center py-40">
          <div className="w-16 h-16 border-4 border-[#5B8C51] border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-white">
        <CustomCursor />
        <Header />
        <div className="container mx-auto px-4 py-40 text-center">
          <h1 className="text-4xl font-bold text-[#0A2803] mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you are looking for does not exist.</p>
          <Link 
            href="/products/fruits"
            className="inline-flex items-center gap-2 bg-[#5B8C51] text-white px-8 py-4 rounded-full hover:bg-[#0A2803] transition-colors"
          >
            Browse Products
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <CustomCursor />
      <Header />

      {/* Breadcrumb */}
      <div className="bg-[#f9faf7] py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="flex items-center gap-1 text-gray-600 hover:text-[#5B8C51] transition-colors">
              <Home size={14} />
              Home
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link href={`/products/${category}`} className="text-gray-600 hover:text-[#5B8C51] transition-colors capitalize">
              {category}
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-[#5B8C51] font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="relative animate-in fade-in slide-in-from-left duration-700">
              <div className="relative h-[500px] rounded-3xl overflow-hidden bg-[#f9faf7]">
                <Image
                  src={productImages[product.slug] || product.image}
                  alt={product.name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Discount Badge */}
                {product.oldPrice > product.price && (
                  <div className="absolute top-6 left-6 bg-[#EDDD5E] text-[#0A2803] px-4 py-2 rounded-full text-lg font-bold">
                    -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="animate-in fade-in slide-in-from-right duration-700 delay-200">
              {/* Category & Stock */}
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-[#5B8C51]/10 text-[#5B8C51] px-4 py-1 rounded-full text-sm font-medium capitalize">
                  {product.category}
                </span>
                {product.inStock ? (
                  <span className="flex items-center gap-1 text-green-600 text-sm">
                    <Check size={14} />
                    In Stock
                  </span>
                ) : (
                  <span className="text-red-500 text-sm">Out of Stock</span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-[#0A2803] mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating) ? "fill-[#EDDD5E] text-[#EDDD5E]" : "text-gray-300"}
                    />
                  ))}
                </div>
                <span className="text-gray-600">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-[#5B8C51]">${product.price.toFixed(2)}</span>
                {product.oldPrice > product.price && (
                  <span className="text-2xl text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

              {/* Weight */}
              <div className="flex items-center gap-2 mb-6 text-[#0A2803]">
                <span className="font-medium">Weight:</span>
                <span>{product.weight}</span>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                {/* Quantity Selector */}
                <div className="flex items-center border border-gray-200 rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-[#0A2803] hover:bg-[#5B8C51]/10 rounded-l-full transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-bold text-[#0A2803]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-[#0A2803] hover:bg-[#5B8C51]/10 rounded-r-full transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 min-w-[200px] flex items-center justify-center gap-2 bg-[#5B8C51] text-white px-8 py-4 rounded-full font-medium hover:bg-[#0A2803] transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>

                {/* Wishlist Button */}
                <button
                  onClick={handleWishlist}
                  className="w-14 h-14 border border-gray-200 rounded-full flex items-center justify-center text-[#0A2803] hover:bg-[#5B8C51] hover:text-white hover:border-[#5B8C51] transition-all duration-300"
                  aria-label="Add to wishlist"
                >
                  <Heart size={20} />
                </button>

                {/* Share Button */}
                <button
                  className="w-14 h-14 border border-gray-200 rounded-full flex items-center justify-center text-[#0A2803] hover:bg-[#5B8C51] hover:text-white hover:border-[#5B8C51] transition-all duration-300"
                  aria-label="Share product"
                >
                  <Share2 size={20} />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-[#5B8C51] rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-[#0A2803]">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-[#f9faf7] rounded-2xl">
                <div className="text-center">
                  <Truck className="w-6 h-6 mx-auto text-[#5B8C51] mb-2" />
                  <span className="text-xs text-gray-600">Free Shipping</span>
                </div>
                <div className="text-center">
                  <ShieldCheck className="w-6 h-6 mx-auto text-[#5B8C51] mb-2" />
                  <span className="text-xs text-gray-600">Secure Payment</span>
                </div>
                <div className="text-center">
                  <RefreshCw className="w-6 h-6 mx-auto text-[#5B8C51] mb-2" />
                  <span className="text-xs text-gray-600">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mt-16">
            {/* Tab Buttons */}
            <div className="flex gap-4 border-b">
              {["description", "reviews", "shipping"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 font-medium capitalize transition-colors relative ${
                    activeTab === tab
                      ? "text-[#5B8C51]"
                      : "text-gray-600 hover:text-[#0A2803]"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5B8C51]" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="py-8">
              {activeTab === "description" && (
                <div className="animate-in fade-in duration-300">
                  <p className="text-gray-600 leading-relaxed mb-4">{product.description}</p>
                  <p className="text-gray-600 leading-relaxed">
                    Our {product.name.toLowerCase()} are carefully selected and harvested at peak freshness to ensure 
                    you receive the best quality produce. We use sustainable farming practices and avoid harmful 
                    pesticides to bring you organic products that are good for you and the environment.
                  </p>
                </div>
              )}
              {activeTab === "reviews" && (
                <div className="animate-in fade-in duration-300">
                  <p className="text-gray-600">Customer reviews coming soon!</p>
                </div>
              )}
              {activeTab === "shipping" && (
                <div className="animate-in fade-in duration-300">
                  <p className="text-gray-600 leading-relaxed">
                    We offer free shipping on orders over $50. Standard delivery takes 2-3 business days. 
                    Express delivery is available for an additional fee. Fresh produce is carefully packaged 
                    to ensure it arrives in perfect condition.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-[#f9faf7]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#0A2803] mb-8 text-center">Related Products</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <div
                  key={relatedProduct.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={productImages[relatedProduct.slug] || relatedProduct.image}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#0A2803] mb-2 group-hover:text-[#5B8C51] transition-colors">
                      <Link href={`/products/${relatedProduct.category}/${relatedProduct.slug}`}>
                        {relatedProduct.name}
                      </Link>
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-[#5B8C51]">${relatedProduct.price.toFixed(2)}</span>
                      {relatedProduct.oldPrice > relatedProduct.price && (
                        <span className="text-gray-400 line-through">${relatedProduct.oldPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}

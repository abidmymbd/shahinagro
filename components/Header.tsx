"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import Sidebar from "./Sidebar";
import Image from "next/image";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    {
      name: "Shop",
      href: "#",
      dropdown: [
        { name: "Fruits", href: "/products/fruits" },
        { name: "Vegetables", href: "/products/vegetables" },
      ]
    },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#0A2803] text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="shahin.agro.bangladesh@gmail.com" className="flex items-center gap-2 hover:text-[#EDDD5E] transition-colors">
              <Mail size={14} />
              shahin.agro.bangladesh@gmail.com
            </a>
            <a href="tel:+8801748717236" className="flex items-center gap-2 hover:text-[#EDDD5E] transition-colors">
              <Phone size={14} />
              +8801748717236
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span> Daily : 9:00 AM - 9:00 PM </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled
          ? "bg-white shadow-lg py-2"
          : "bg-white/95 py-4"
          }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/mainLogo.png"
                  alt="Shahin Agro Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <span className="text-2xl font-bold text-[#0A2803]">
                SHAHIN AGRO
              </span>
            </Link>


            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 text-[#0A2803] font-medium hover:text-[#5B8C51] transition-colors duration-300 py-2"
                  >
                    {item.name}
                    {item.dropdown && <ChevronDown size={16} className="transition-transform group-hover:rotate-180" />}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === item.name && (
                    <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 min-w-[180px] animate-in fade-in slide-in-from-top-2 duration-300">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-[#0A2803] hover:bg-[#5B8C51] hover:text-white transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              <Link
                href="#contact"
                className="hidden md:flex items-center gap-2 bg-[#5B8C51] text-white px-6 py-3 rounded-full hover:bg-[#0A2803] transition-all duration-300 hover:scale-105"
              >
                {"Let's Talk"}
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>

              {/* Sidebar Toggle Button */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="hidden md:flex w-12 h-12 bg-[#0A2803] text-white rounded-full items-center justify-center hover:bg-[#5B8C51] transition-all duration-300 hover:scale-110"
                aria-label="Open sidebar"
              >
                <Menu size={20} />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-[#0A2803]"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t mt-2 animate-in slide-in-from-top duration-300">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="block py-3 px-4 text-[#0A2803] font-medium hover:bg-[#5B8C51] hover:text-white rounded-lg transition-colors"
                    onClick={() => !item.dropdown && setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.dropdown && (
                    <div className="pl-4 mt-1 space-y-1">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block py-2 px-4 text-sm text-[#5B8C51] hover:text-[#0A2803] transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="#contact"
                className="mt-4 text-center bg-[#5B8C51] text-white px-6 py-3 rounded-full hover:bg-[#0A2803] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {"Let's Talk"}
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}

"use client";

import { X, Phone, Mail, MapPin, Facebook, Twitter, Youtube, Linkedin } from "lucide-react";
import Link from "next/link";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-8 h-full overflow-y-auto">
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 bg-[#0A2803] text-white rounded-full flex items-center justify-center hover:bg-[#5B8C51] transition-all duration-300 hover:rotate-90"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 animate-in fade-in slide-in-from-right duration-500 delay-100">
            <div className="w-10 h-10 bg-[#5B8C51] rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
              </svg>
            </div>
            <span className="text-2xl font-bold text-[#0A2803]">SHAHIN AGRO</span>
          </div>

          {/* Hello Section */}
          <div className="mb-8 animate-in fade-in slide-in-from-right duration-500 delay-200">
            <h2 className="text-3xl font-bold text-[#0A2803] mb-4">Hello There!</h2>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi natus quasi sunt eum ducimus.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 mb-8 animate-in fade-in slide-in-from-right duration-500 delay-300">
            {[
              { icon: Facebook, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Youtube, href: "#" },
              { icon: Linkedin, href: "#" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-12 h-12 border border-gray-200 rounded-lg flex items-center justify-center text-gray-600 hover:bg-[#5B8C51] hover:text-white hover:border-[#5B8C51] transition-all duration-300 hover:scale-110"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>

          {/* Contact Info */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500 delay-400">
            <h3 className="text-xl font-bold text-[#0A2803]">Contact Us</h3>
            
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 bg-[#5B8C51]/10 rounded-full flex items-center justify-center text-[#5B8C51] group-hover:bg-[#5B8C51] group-hover:text-white transition-all duration-300">
                <Phone size={20} />
              </div>
              <div>
                <span className="text-sm text-[#5B8C51]">Call Us</span>
                <p className="font-semibold text-[#0A2803]">+8801748717236</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 bg-[#5B8C51]/10 rounded-full flex items-center justify-center text-[#5B8C51] group-hover:bg-[#5B8C51] group-hover:text-white transition-all duration-300">
                <Mail size={20} />
              </div>
              <div>
                <span className="text-sm text-[#5B8C51]">Send Email</span>
                <p className="font-semibold text-[#0A2803]">shahin.agro.bangladesh@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 bg-[#5B8C51]/10 rounded-full flex items-center justify-center text-[#5B8C51] group-hover:bg-[#5B8C51] group-hover:text-white transition-all duration-300">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-sm text-[#5B8C51]">Location</span>
                <p className="font-semibold text-[#0A2803]">Sadar, Mymensingh, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Let's Talk Button */}
          <div className="mt-8 animate-in fade-in slide-in-from-right duration-500 delay-500">
            <Link 
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 bg-[#5B8C51] text-white px-8 py-4 rounded-full hover:bg-[#0A2803] transition-all duration-300 hover:scale-105 w-full justify-center"
            >
              {"Let's Talk"}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

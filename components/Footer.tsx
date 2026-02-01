"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Twitter, Youtube, Linkedin, ArrowRight, Leaf } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A2803] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#5B8C51] rounded-full flex items-center justify-center">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Subscribe Our Newsletter</h3>
                <p className="text-white/70">To Get More Updates</p>
              </div>
            </div>

            <form className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-4 bg-white/10 rounded-l-full w-full md:w-80 border border-white/10 focus:border-[#5B8C51] outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-[#5B8C51] rounded-r-full hover:bg-[#EDDD5E] hover:text-[#0A2803] transition-colors font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#5B8C51] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor" />
                </svg>
              </div>
              <span className="text-2xl font-bold">SHAHIN AGRO</span>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              We are committed to providing the highest quality organic products directly from our farms, ensuring fresh and healthy produce for your family.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Youtube, href: "#" },
                { icon: Linkedin, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#5B8C51] transition-colors duration-300"
                  aria-label={`Follow us on ${social.icon.displayName || 'social media'}`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["About Us", "Our Services", "Our Team", "Gallery", "Contact Us"].map((link, index) => (
                <li key={index}>
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-white/70 hover:text-[#EDDD5E] transition-colors group"
                  >
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {["Organic Farming", "Fresh Vegetables", "Agriculture Products", "Modern Equipment", "Quality Seeds"].map((service, index) => (
                <li key={index}>
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-white/70 hover:text-[#EDDD5E] transition-colors group"
                  >
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#5B8C51] group-hover:bg-[#5B8C51] group-hover:text-white transition-colors shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-sm text-white/50 block">Call Us</span>
                  <a href="tel:+4903983493999" className="hover:text-[#EDDD5E] transition-colors">
                    +8801748717236
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#5B8C51] group-hover:bg-[#5B8C51] group-hover:text-white transition-colors shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-sm text-white/50 block">Email Us</span>
                  <a href="shahin.agro.bangladesh@gmail.com" className="hover:text-[#EDDD5E] transition-colors">
                    shahin.agro.bangladesh@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#5B8C51] group-hover:bg-[#5B8C51] group-hover:text-white transition-colors shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-sm text-white/50 block">Location</span>
                  <span>Sadar, Mymensingh, Bangladesh</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-white/70">
              © {currentYear} Shahin Agro. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-white/70">
              <Link href="#" className="hover:text-[#EDDD5E] transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-[#EDDD5E] transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import Image from "next/image";
import Swal from "sweetalert2";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Show success alert with SweetAlert2
    Swal.fire({
      title: "Message Sent!",
      text: "Thank you for contacting us. We will get back to you soon!",
      icon: "success",
      confirmButtonColor: "#5B8C51",
      confirmButtonText: "Okay",
      customClass: {
        popup: "rounded-2xl",
      },
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-[#f9faf7]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content & Image */}
          <div 
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[#5B8C51] font-medium mb-4">
              <span className="w-8 h-[2px] bg-[#5B8C51]" />
              Get in Touch
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0A2803] mb-6 leading-tight">
              Contact Us for Organic{" "}
              <span className="text-[#5B8C51]">and Natural</span>
            </h2>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Have questions about our organic products or farming practices? 
              {"We'd"} love to hear from you! Fill out the form and our team will 
              get back to you within 24 hours.
            </p>

            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80"
                alt="Contact us"
                width={500}
                height={350}
                className="w-full h-[350px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2803]/60 to-transparent" />
            </div>
          </div>

          {/* Right - Form */}
          <div 
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-[#0A2803] mb-6">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="sr-only">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-5 py-4 bg-[#f9faf7] rounded-xl border border-transparent focus:border-[#5B8C51] focus:ring-2 focus:ring-[#5B8C51]/20 outline-none transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">Your Email</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-5 py-4 bg-[#f9faf7] rounded-xl border border-transparent focus:border-[#5B8C51] focus:ring-2 focus:ring-[#5B8C51]/20 outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="sr-only">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-4 bg-[#f9faf7] rounded-xl border border-transparent focus:border-[#5B8C51] focus:ring-2 focus:ring-[#5B8C51]/20 outline-none transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="sr-only">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="w-full px-5 py-4 bg-[#f9faf7] rounded-xl border border-transparent focus:border-[#5B8C51] focus:ring-2 focus:ring-[#5B8C51]/20 outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="sr-only">Your Message</label>
                  <textarea
                    id="message"
                    placeholder="Your Message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-5 py-4 bg-[#f9faf7] rounded-xl border border-transparent focus:border-[#5B8C51] focus:ring-2 focus:ring-[#5B8C51]/20 outline-none transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#5B8C51] text-white py-4 rounded-xl font-medium hover:bg-[#0A2803] transition-all duration-300 hover:scale-[1.02] active:scale-100"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

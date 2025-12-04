"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

// NeonWordmark Component (kept as-is)
function NeonWordmark() {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0.7 }}
        animate={{ opacity: [0.7, 1, 0.8, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="absolute -inset-3 rounded-[40px] bg-emerald-500/30 blur-3xl" />
        <p className="relative px-10 py-3 text-3xl md:text-4xl font-bold tracking-[0.25em] text-emerald-600 drop-shadow-[0_0_18px_rgba(16,185,129,0.7)]">
          FARM2CITY
        </p>
      </motion.div>
    </div>
  );
}

export function Footer() {
  const footerLinks = {
    about: [
      { label: "Our Story", href: "#" },
      { label: "How It Works", href: "#" },
      { label: "Trust & Safety", href: "#" },
      { label: "Careers", href: "#" },
    ],
    categories: [
      { label: "Vegetables", href: "#" },
      { label: "Grains", href: "#" },
      { label: "Tubers", href: "#" },
      { label: "Proteins", href: "#" },
    ],
    support: [
      { label: "Help Center", href: "#" },
      { label: "FAQs", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Shipping Info", href: "#" },
    ],
    sellers: [
      { label: "Become a Seller", href: "#" },
      { label: "Seller Policies", href: "#" },
      { label: "Payouts", href: "#" },
      { label: "Seller Support", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative mt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDF6TTM2IDI0djJIMjR2LTJoMXoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 py-16">
        {/* Top Section - Logo & Description */}
        <div className="mb-16 text-center space-y-6">
          <NeonWordmark />
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Connecting farmers, market women and city buyers with simple tools and escrow-protected payments
          </p>
          
          {/* Social Links */}
          <div className="flex justify-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="group h-12 w-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-500 transition-all duration-300"
              >
                <social.icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* About Column */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">About</h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors inline-flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">Categories</h3>
            <ul className="space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors inline-flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors inline-flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* For Sellers Column */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">For Sellers</h3>
            <ul className="space-y-3">
              {footerLinks.sellers.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors inline-flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info Section */}
        <div className="mb-12 grid md:grid-cols-3 gap-6">
          <div className="backdrop-blur-sm bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-600/20 flex items-center justify-center">
              <Mail className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Email Us</h4>
              <a href="mailto:support@farm2city.com" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                support@farm2city.com
              </a>
            </div>
          </div>

          <div className="backdrop-blur-sm bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-600/20 flex items-center justify-center">
              <Phone className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Call Us</h4>
              <a href="tel:+2341234567890" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                +234 123 456 7890
              </a>
            </div>
          </div>

          <div className="backdrop-blur-sm bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-600/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Location</h4>
              <p className="text-sm text-slate-400">
                Lagos, Nigeria
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2024 Farm2City. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-slate-500 hover:text-emerald-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600 italic">
              Make it fresh. Make it local. Make it trusted.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
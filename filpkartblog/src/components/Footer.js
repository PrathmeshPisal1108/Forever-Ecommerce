import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [policyModal, setPolicyModal] = useState(null); // "privacy" | "terms" | "security" | null

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const policies = {
    privacy: {
      title: "Privacy Policy",
      badge: "User Protection",
      content: [
        {
          heading: "Information We Collect",
          text: "We collect personal details such as your full name, email address, contact number, shipping destination, and billing preferences when you register, place an order, or interact with customer support.",
        },
        {
          heading: "How Your Data is Used",
          text: "Your data is used strictly for fulfilling orders, sending dispatch updates, improving catalog selections, and ensuring smooth deliveries. We never sell or rent your personal information to third parties.",
        },
        {
          heading: "Cookies & Browsing Preferences",
          text: "We utilize security and performance cookies to remember your cart items, speed up search results, and ensure an optimal shopping experience. You can modify cookies in your browser settings at any time.",
        },
        {
          heading: "Data Protection & Encryption",
          text: "All customer information is protected with industry-standard 256-bit SSL encryption. Payment transactions are processed directly by RBI-authorized payment gateways without storing your sensitive credentials.",
        },
        {
          heading: "Your Data Rights",
          text: "You retain full rights to inspect, update, or request removal of your personal profile and order history by reaching out to us at forever@gmail.com.",
        },
      ],
    },
    terms: {
      title: "Terms & Conditions",
      badge: "Service Agreement",
      content: [
        {
          heading: "Platform Acceptance",
          text: "By accessing or shopping on the Forever marketplace, you accept and agree to follow all platform policies, service conditions, and purchase guidelines detailed herein.",
        },
        {
          heading: "Pricing & Product Availability",
          text: "All prices listed on our platform include applicable GST and duties. While we strive for absolute accuracy, stock availability and promotional prices remain subject to real-time verification.",
        },
        {
          heading: "Fast Shipping & Delivery",
          text: "Orders over ₹499 enjoy free nationwide delivery. Typical transit times range from 3 to 7 business days, with express doorstep options active across major metropolitan zones.",
        },
        {
          heading: "7-Day Easy Return Policy",
          text: "Eligible items may be returned or exchanged within 7 days of delivery, provided tags and original packaging remain intact. Approved refunds are credited directly within 5–7 business days.",
        },
        {
          heading: "Platform Liability & Warranties",
          text: "Forever works exclusively with authorized distributors and brand partners to guarantee authentic products. Any manufacturer claims remain supported under brand warranty terms.",
        },
      ],
    },
    security: {
      title: "Security & Safety",
      badge: "Bank-Grade Encryption",
      content: [
        {
          heading: "256-Bit SSL Encryption",
          text: "Every interaction, credential submission, and checkout process on Forever is guarded with high-grade HTTPS SSL encryption, stopping unauthorized interception.",
        },
        {
          heading: "PCI-DSS Level 1 Payment Gateways",
          text: "Online payments (UPI, Credit/Debit cards, Net Banking) are routed through certified, bank-grade payment providers adhering strictly to RBI and NPCI payment security guidelines.",
        },
        {
          heading: "Two-Factor Authentication",
          text: "All card transactions and OTP-based mobile logins require explicit two-factor authentication, ensuring complete safety against unauthorized account access.",
        },
        {
          heading: "Proactive Fraud Monitoring",
          text: "Automated risk management monitors transactions 24/7 to catch suspicious order activities, spoof attempts, or unauthorized card charges before order fulfillment.",
        },
        {
          heading: "Emergency Security Assistance",
          text: "For any unexpected account behavior or security queries, immediately contact our dedicated response team at forever@gmail.com or call +91 89543 78643.",
        },
      ],
    },
  };

  return (
    <>
      <footer className="w-full bg-gradient-to-b from-[#f8fbff] via-white to-[#f0f7ff] text-gray-700 border-t border-blue-100/80 rounded-3xl shadow-sm overflow-hidden my-6">

        {/* ── 1. Value Highlights Bar (Clean App Theme) ── */}
        <div className="border-b border-blue-100/70 bg-white/70 backdrop-blur-xs">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
              {[
                { icon: "🚚", title: "Free Delivery", desc: "On orders above ₹499", color: "from-blue-500/10 to-indigo-500/10 text-[#2874f0]" },
                { icon: "🔄", title: "7-Day Returns", desc: "Easy hassle-free returns", color: "from-amber-500/10 to-orange-500/10 text-amber-600" },
                { icon: "🛡️", title: "100% Genuine", desc: "Forever Assured products", color: "from-emerald-500/10 to-teal-500/10 text-emerald-600" },
                { icon: "🔒", title: "Secure Payments", desc: "UPI, Cards & Net Banking", color: "from-sky-500/10 to-cyan-500/10 text-[#2874f0]" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white border border-blue-100/80 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all duration-200"
                >
                  <span className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-base sm:text-xl shrink-0 shadow-2xs`}>
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-bold text-gray-900 tracking-tight truncate">{item.title}</p>
                    <p className="text-[9.5px] sm:text-[11px] text-gray-500 font-medium truncate">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 2. Main Footer 4-Column Grid ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">

            {/* Column 1: Brand & Identity */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-xs border border-blue-100">
                  <img src={assets.logo} alt="Forever Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-[#0f3460] tracking-wider">FOREVER</h2>
                  <p className="text-[#2874f0] text-xs font-bold tracking-wide">Explore Modern Shopping</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                India's favorite online destination for trending fashion, smartphones, electronics, home essentials, and lifestyle collections. Guaranteed authentic with Forever Assured.
              </p>

              <div className="inline-flex items-center gap-2 bg-blue-50/80 border border-blue-200/80 rounded-full px-3.5 py-1.5 text-xs">
                <span className="text-amber-500 font-black">★ 4.8 / 5</span>
                <span className="w-px h-3 bg-blue-200"></span>
                <span className="text-gray-700 font-semibold">2.5M+ Happy Shoppers</span>
              </div>

              {/* Social Channels */}
              <div className="pt-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Connect With Us</p>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-xl bg-white border border-blue-100 text-gray-500 hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50/60 flex items-center justify-center transition-all shadow-2xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-xl bg-white border border-blue-100 text-gray-500 hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50/60 flex items-center justify-center transition-all shadow-2xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.66 1.66 0 0 0-1.66 1.66c0 .92.74 1.66 1.66 1.66.92 0 1.66-.74 1.66-1.66 0-.92-.74-1.66-1.66-1.66Z" />
                    </svg>
                  </a>

                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X"
                    className="w-9 h-9 rounded-xl bg-white border border-blue-100 text-gray-500 hover:text-gray-900 hover:border-gray-400 hover:bg-gray-50 flex items-center justify-center transition-all shadow-2xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href="https://wa.me/919574488501"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-9 h-9 rounded-xl bg-white border border-blue-100 text-gray-500 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50/60 flex items-center justify-center transition-all shadow-2xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Top Categories */}
            <div>
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-4 pb-1 border-b border-blue-100 flex items-center gap-2">
                <span className="w-1.5 h-3.5 bg-[#2874f0] rounded-full"></span>
                Top Categories
              </h3>
              <ul className="space-y-2.5 text-xs font-semibold text-gray-600">
                {[
                  { to: "/collection?category=Mobiles", icon: "📱", label: "Mobiles & 5G Phones" },
                  { to: "/collection?category=Electronics", icon: "💻", label: "Laptops & Electronics" },
                  { to: "/collection?category=Appliances", icon: "📺", label: "Smart TVs & Appliances" },
                  { to: "/collection?category=Fashion", icon: "👗", label: "Men, Women & Kids Fashion" },
                  { to: "/collection?category=Sports", icon: "⚽", label: "Sports & Fitness Gear" },
                  { to: "/collection?category=Toys", icon: "🧸", label: "Kids Toys & Games" },
                  { to: "/collection?category=Furniture", icon: "🛋️", label: "Home Decor & Living" },
                ].map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.to}
                      onClick={scrollToTop}
                      className="hover:text-[#2874f0] hover:translate-x-1 inline-flex items-center gap-2 transition-all"
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick Links & Customer Care */}
            <div>
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-4 pb-1 border-b border-blue-100 flex items-center gap-2">
                <span className="w-1.5 h-3.5 bg-[#2874f0] rounded-full"></span>
                Customer Service
              </h3>
              <ul className="space-y-2.5 text-xs font-semibold text-gray-600">
                {[
                  { to: "/", label: "Home Page" },
                  { to: "/collection", label: "All Collections" },
                  { to: "/cart", label: "Shopping Cart" },
                  { to: "/orders", label: "Track My Orders" },
                  { to: "/about", label: "About Forever" },
                  { to: "/contact", label: "Contact & Help Desk" },
                ].map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.to}
                      onClick={scrollToTop}
                      className="hover:text-[#2874f0] hover:translate-x-1 inline-block transition-all"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => setPolicyModal("terms")}
                    className="hover:text-[#2874f0] hover:translate-x-1 inline-block text-left transition-all cursor-pointer font-semibold"
                  >
                    Returns &amp; Refund Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Info & CTA */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-4 pb-1 border-b border-blue-100 flex items-center gap-2">
                <span className="w-1.5 h-3.5 bg-[#2874f0] rounded-full"></span>
                Get in Touch
              </h3>

              <a
                href="mailto:forever@gmail.com"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-blue-100 hover:border-[#2874f0] hover:bg-blue-50/50 transition-all shadow-2xs group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2874f0] flex items-center justify-center flex-shrink-0 group-hover:bg-[#2874f0] group-hover:text-white transition">
                  ✉️
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase font-bold text-gray-400">Email Support</p>
                  <p className="text-xs font-bold text-gray-800 truncate group-hover:text-[#2874f0]">forever@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+918954378643"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-blue-100 hover:border-[#2874f0] hover:bg-blue-50/50 transition-all shadow-2xs group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2874f0] flex items-center justify-center flex-shrink-0 group-hover:bg-[#2874f0] group-hover:text-white transition">
                  📱
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">Toll-Free Phone</p>
                  <p className="text-xs font-bold text-gray-800 group-hover:text-[#2874f0]">+91 95744 88501</p>
                </div>
              </a>

              <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white border border-blue-100 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2874f0] flex items-center justify-center flex-shrink-0 mt-0.5">
                  📍
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">Head Office</p>
                  <p className="text-xs font-semibold text-gray-700 leading-snug">
                    40-A, Uma Colony, Waghodia Road, Vadodara, Gujarat – 390019
                  </p>
                </div>
              </div>

              <Link
                to="/collection"
                onClick={scrollToTop}
                className="inline-flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#2874f0] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-black text-xs uppercase tracking-wider py-3 px-4 rounded-xl shadow-md shadow-blue-500/20 hover:shadow-lg transition-all"
              >
                <span>Explore All Collections</span>
                <span className="text-sm">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── 3. We Accept Payment Methods (React Base Theme Cards) ── */}
        <div className="border-t border-blue-100/80 bg-white/60 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-xs font-black text-gray-700 uppercase tracking-wider">
                  100% Secure &amp; Verified Payment Gateways
                </p>
              </div>

              {/* Payment Method Badges */}
              <div className="flex items-center gap-2.5 flex-wrap justify-center">
                {/* UPI Badge */}
                <div className="flex items-center gap-1.5 bg-white border border-blue-200/90 rounded-xl px-3 py-1.5 shadow-2xs hover:border-[#2874f0] transition-colors">
                  <span className="w-5 h-5 rounded-md bg-emerald-700 text-white flex items-center justify-center text-[10px] font-black">
                    ▲
                  </span>
                  <span className="text-xs font-bold text-gray-800">UPI</span>
                </div>

                {/* Visa Badge */}
                <div className="flex items-center gap-1.5 bg-white border border-blue-200/90 rounded-xl px-3 py-1.5 shadow-2xs hover:border-[#2874f0] transition-colors">
                  <span className="text-xs font-black italic text-[#1A1F71] tracking-tighter">VISA</span>
                </div>

                {/* Mastercard Badge */}
                <div className="flex items-center gap-1.5 bg-white border border-blue-200/90 rounded-xl px-3 py-1.5 shadow-2xs hover:border-[#2874f0] transition-colors">
                  <div className="flex -space-x-1.5 items-center">
                    <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block"></span>
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-400 inline-block opacity-90"></span>
                  </div>
                  <span className="text-xs font-bold text-gray-800">Mastercard</span>
                </div>

                {/* RuPay Badge */}
                <div className="flex items-center gap-1.5 bg-white border border-blue-200/90 rounded-xl px-3 py-1.5 shadow-2xs hover:border-[#2874f0] transition-colors">
                  <span className="text-xs font-black text-[#1E3264]">Ru<span className="text-[#F37021]">Pay</span></span>
                </div>

                {/* Net Banking Badge */}
                <div className="flex items-center gap-1.5 bg-white border border-blue-200/90 rounded-xl px-3 py-1.5 shadow-2xs hover:border-[#2874f0] transition-colors">
                  <span className="text-sm">🏦</span>
                  <span className="text-xs font-bold text-gray-800">NetBanking</span>
                </div>

                {/* COD Badge */}
                <div className="flex items-center gap-1.5 bg-white border border-blue-200/90 rounded-xl px-3 py-1.5 shadow-2xs hover:border-[#2874f0] transition-colors">
                  <span className="text-sm">💵</span>
                  <span className="text-xs font-bold text-emerald-700">Cash on Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 4. Bottom Copyright & Working Policy Modals Trigger ── */}
        <div className="border-t border-blue-100 bg-[#f4f9ff] py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
              
              <p className="text-center sm:text-left">
                © {currentYear} <strong className="text-[#0f3460] font-black">FOREVER</strong>. All rights reserved. Built with modern React and Tailwind CSS.
              </p>

              {/* Working Privacy, Terms & Security Buttons */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                  <button
                    type="button"
                    onClick={() => setPolicyModal("privacy")}
                    className="hover:text-[#2874f0] hover:underline cursor-pointer transition-colors"
                  >
                    Privacy Policy
                  </button>
                  <span className="text-gray-300">•</span>
                  <button
                    type="button"
                    onClick={() => setPolicyModal("terms")}
                    className="hover:text-[#2874f0] hover:underline cursor-pointer transition-colors"
                  >
                    Terms of Use
                  </button>
                  <span className="text-gray-300">•</span>
                  <button
                    type="button"
                    onClick={() => setPolicyModal("security")}
                    className="hover:text-[#2874f0] hover:underline cursor-pointer transition-colors"
                  >
                    Security
                  </button>
                </div>

                {/* Scroll to Top Button */}
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Scroll to top"
                  title="Scroll to top"
                  className="bg-white hover:bg-[#2874f0] border border-blue-200 text-[#2874f0] hover:text-white p-2 rounded-full hover:scale-110 active:scale-95 transition-all shadow-xs cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </button>
              </div>

            </div>
          </div>
        </div>

      </footer>

      {/* ══ Working Interactive Policy Modal ══ */}
      {policyModal && policies[policyModal] && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-hidden border border-blue-100 animate-scaleUp flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4.5 bg-gradient-to-r from-[#0f3460] to-[#2874f0] text-white shrink-0">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 flex items-center justify-center text-xs sm:text-sm">
                  {policyModal === "privacy" ? "🔒" : policyModal === "terms" ? "📜" : "🛡️"}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold leading-tight">{policies[policyModal].title}</h3>
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold bg-white/20 px-2 py-0.5 rounded-full inline-block mt-0.5">
                    {policies[policyModal].badge}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer text-xs"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3 sm:space-y-4 text-gray-700 overscroll-contain">
              {policies[policyModal].content.map((item, idx) => (
                <div key={idx} className="p-3 sm:p-3.5 rounded-xl bg-blue-50/40 border border-blue-100/70">
                  <h4 className="text-[11px] sm:text-xs font-black text-[#0f3460] uppercase tracking-wide mb-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2874f0]"></span>
                    {item.heading}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed font-medium pl-3.5">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="px-4 sm:px-6 py-3 sm:py-3.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between shrink-0">
              <span className="text-[10px] sm:text-[11px] text-gray-400 font-medium">Forever Standards</span>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-4 sm:px-5 py-2 bg-[#2874f0] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;

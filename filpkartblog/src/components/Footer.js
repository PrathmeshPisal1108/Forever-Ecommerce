import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import AnimatedSection from "./AnimatedSection";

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
          text: "We utilize security and performance cookies to remember your cart items, speed up search results, and ensure an optimal shopping experience.",
        },
        {
          heading: "Data Protection & Encryption",
          text: "All customer information is protected with industry-standard 256-bit SSL encryption. Payment transactions are processed directly by RBI-authorized payment gateways.",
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
          text: "All prices listed on our platform include applicable GST and duties. Stock availability and promotional prices remain subject to real-time verification.",
        },
        {
          heading: "Fast Shipping & Delivery",
          text: "Orders over ₹499 enjoy free nationwide delivery. Typical transit times range from 3 to 7 business days, with express doorstep options active across major metropolitan zones.",
        },
        {
          heading: "7-Day Easy Return Policy",
          text: "Eligible items may be returned or exchanged within 7 days of delivery, provided tags and original packaging remain intact.",
        },
        {
          heading: "Platform Liability & Warranties",
          text: "Forever works exclusively with authorized distributors and brand partners to guarantee authentic products.",
        },
      ],
    },
    security: {
      title: "Security & Safety",
      badge: "Bank-Grade Encryption",
      content: [
        {
          heading: "256-Bit SSL Encryption",
          text: "Every interaction, credential submission, and checkout process on Forever is guarded with high-grade HTTPS SSL encryption.",
        },
        {
          heading: "PCI-DSS Level 1 Payment Gateways",
          text: "Online payments (UPI, Credit/Debit cards, Net Banking) are routed through certified, bank-grade payment providers adhering strictly to RBI and NPCI guidelines.",
        },
        {
          heading: "Two-Factor Authentication",
          text: "All card transactions and OTP-based mobile logins require explicit two-factor authentication, ensuring complete safety against unauthorized account access.",
        },
        {
          heading: "Proactive Fraud Monitoring",
          text: "Automated risk management monitors transactions 24/7 to catch suspicious order activities before order fulfillment.",
        },
        {
          heading: "Emergency Security Assistance",
          text: "For any unexpected account behavior or security queries, immediately contact our dedicated response team at forever@gmail.com or call +91 95744 88501.",
        },
      ],
    },
  };

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com",
      hoverClass: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 hover:text-white hover:border-transparent",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com",
      hoverClass: "hover:bg-blue-600 hover:text-white hover:border-blue-600",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com",
      hoverClass: "hover:bg-red-600 hover:text-white hover:border-red-600",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "X / Twitter",
      href: "https://twitter.com",
      hoverClass: "hover:bg-slate-800 hover:text-white hover:border-slate-700",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com",
      hoverClass: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.66 1.66 0 0 0-1.66 1.66c0 .92.74 1.66 1.66 1.66.92 0 1.66-.74 1.66-1.66 0-.92-.74-1.66-1.66-1.66Z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/919574488501",
      hoverClass: "hover:bg-emerald-600 hover:text-white hover:border-emerald-600",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <AnimatedSection>
      <footer className="w-full bg-gradient-to-b from-sky-50 via-blue-50/40 to-sky-100/70 text-slate-700 border-t border-sky-200">
        {/* ── 1. Value Highlights Bar ── */}
        <div className="border-b border-sky-200/80 bg-gradient-to-r from-sky-50/90 via-white to-blue-50/90">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {[
                { icon: "🚚", title: "Free Delivery", desc: "On orders above ₹499", bg: "bg-sky-100/80 text-sky-600 border border-sky-200" },
                { icon: "🔄", title: "7-Day Returns", desc: "Easy hassle-free returns", bg: "bg-blue-100/80 text-blue-600 border border-blue-200" },
                { icon: "🛡️", title: "100% Genuine", desc: "Forever Assured products", bg: "bg-emerald-50 text-emerald-600 border border-emerald-200/80" },
                { icon: "🔒", title: "Secure Payments", desc: "UPI, Cards & Net Banking", bg: "bg-sky-100/80 text-sky-700 border border-sky-200" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 sm:p-4 rounded-2xl bg-white/90 border border-sky-100 hover:border-sky-300 hover:bg-sky-50/60 transition-all duration-300 shadow-xs shadow-sky-500/5"
                >
                  <span className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${item.bg} flex items-center justify-center text-lg sm:text-xl shrink-0`}>
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight truncate">{item.title}</p>
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 2. Main Footer 4-Column Grid ── */}
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Column 1: Brand & Social Media */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 border border-sky-200 p-1.5 flex items-center justify-center shadow-xs">
                  <img src={assets.logo} alt="Forever Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 tracking-wider">FOREVER</h2>
                  <p className="text-sky-600 text-xs font-bold tracking-wide">Modern Fashion &amp; Tech</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                India's premier destination for Men's, Women's &amp; Kids' fashion, flagship smartphones, electronics, and lifestyle collections.
              </p>

              <div className="inline-flex items-center gap-2 bg-sky-100/70 border border-sky-200 rounded-full px-3.5 py-1.5 text-xs shadow-2xs">
                <span className="text-amber-500 font-black">★ 4.8 / 5</span>
                <span className="w-px h-3 bg-sky-300" />
                <span className="text-sky-900 font-semibold">2.5M+ Happy Shoppers</span>
              </div>

              {/* Social Media Channels */}
              <div className="pt-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">
                  Follow Us On Social Media
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className={`w-9 h-9 rounded-xl bg-white border border-sky-200 text-sky-700 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md shadow-2xs ${social.hoverClass}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Fashion & Top Categories */}
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4 pb-2 border-b border-sky-200/80 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-gradient-to-b from-sky-500 to-blue-600 rounded-full" />
                Shop Categories
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-600">
                {[
                  {
                    to: "/collection?category=Men",
                    label: "Men's Fashion",
                    iconBg: "bg-indigo-50 border-indigo-200/80",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                        <path d="M8.5 3L5 6.5V10h3v10h8V10h3V6.5L15.5 3h-7z" fill="#3B82F6" opacity="0.2" />
                        <path d="M8.5 3L5 6.5V10h3v10h8V10h3V6.5L15.5 3" stroke="#1D4ED8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.5 3l2.5 3.5L14.5 3" stroke="#1D4ED8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12 6.5l-1.5 5 1.5 2 1.5-2-1.5-5z" fill="#2563EB" />
                      </svg>
                    ),
                  },
                  {
                    to: "/collection?category=Women",
                    label: "Women's Fashion",
                    iconBg: "bg-rose-50 border-rose-200/80",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                        <path d="M9 3h6l-1 5 4 12H6l4-12-1-5z" fill="#F43F5E" opacity="0.2" />
                        <path d="M9 3l1 5-4 12h12l-4-12 1-5" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9 3c1 1.5 5 1.5 6 0" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M8.5 11.5h7" stroke="#FB7185" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    ),
                  },
                  {
                    to: "/collection?category=Kids",
                    label: "Kids' Collection",
                    iconBg: "bg-amber-50 border-amber-200/80",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" fill="#FBBF24" opacity="0.25" />
                        <circle cx="12" cy="12" r="9" stroke="#D97706" strokeWidth="1.8" />
                        <circle cx="9" cy="10" r="1.2" fill="#B45309" />
                        <circle cx="15" cy="10" r="1.2" fill="#B45309" />
                        <path d="M8.5 14.2c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    ),
                  },
                  {
                    to: "/collection?category=Mobiles",
                    label: "Mobiles & 5G Phones",
                    iconBg: "bg-sky-50 border-sky-200/80",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                        <rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="#0EA5E9" opacity="0.2" stroke="#0284C7" strokeWidth="1.8" />
                        <path d="M10.5 5.5h3" stroke="#0284C7" strokeWidth="1.6" strokeLinecap="round" />
                        <circle cx="12" cy="18" r="1" fill="#0284C7" />
                      </svg>
                    ),
                  },
                  {
                    to: "/collection?category=Electronics",
                    label: "Laptops & Electronics",
                    iconBg: "bg-violet-50 border-violet-200/80",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                        <rect x="4" y="4.5" width="16" height="11" rx="2" fill="#8B5CF6" opacity="0.2" stroke="#7C3AED" strokeWidth="1.8" />
                        <path d="M2.5 18.5h19" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
                        <path d="M9.5 15.5l-.5 3M14.5 15.5l.5 3" stroke="#7C3AED" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    ),
                  },
                  {
                    to: "/collection?category=Appliances",
                    label: "Smart TVs & Appliances",
                    iconBg: "bg-teal-50 border-teal-200/80",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="4" width="18" height="12.5" rx="2" fill="#14B8A6" opacity="0.2" stroke="#0D9488" strokeWidth="1.8" />
                        <path d="M8 20h8M12 16.5V20" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
                        <circle cx="17.5" cy="13.5" r="0.9" fill="#0D9488" />
                      </svg>
                    ),
                  },
                  {
                    to: "/collection?category=Furniture",
                    label: "Home Decor & Living",
                    iconBg: "bg-yellow-50 border-yellow-200/80",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                        <path d="M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" fill="#B45309" opacity="0.18" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M3.5 11.5A1.5 1.5 0 015 10h14a1.5 1.5 0 011.5 1.5V16a2 2 0 01-2 2h-13a2 2 0 01-2-2v-4.5z" fill="#D97706" opacity="0.28" stroke="#92400E" strokeWidth="1.8" />
                        <path d="M6 18v2.5M18 18v2.5" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    ),
                  },
                ].map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.to}
                      onClick={scrollToTop}
                      className="hover:text-blue-600 hover:translate-x-1.5 inline-flex items-center gap-2.5 transition-all duration-200"
                    >
                      <span className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 shadow-2xs ${item.iconBg}`}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Customer Service */}
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4 pb-2 border-b border-sky-200/80 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-gradient-to-b from-sky-500 to-blue-600 rounded-full" />
                Customer Service
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-600">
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
                      className="hover:text-blue-600 hover:translate-x-1.5 inline-block transition-all duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal("terms")}
                    className="hover:text-blue-600 hover:translate-x-1.5 inline-block text-left transition-all duration-200 cursor-pointer"
                  >
                    Returns &amp; Refund Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Info & CTA */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4 pb-2 border-b border-sky-200/80 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-gradient-to-b from-sky-500 to-blue-600 rounded-full" />
                Get in Touch
              </h3>

              <a
                href="mailto:forever@gmail.com"
                className="flex items-center gap-3 p-3 rounded-xl bg-white/90 border border-sky-200/80 hover:border-sky-400 hover:bg-sky-50/60 transition-all group shadow-xs shadow-sky-500/5"
              >
                <div className="w-9 h-9 rounded-lg bg-sky-100/80 text-sky-600 border border-sky-200 flex items-center justify-center shrink-0 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                  ✉️
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Email Support</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 truncate group-hover:text-sky-700 transition-colors">
                    forever@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+919574488501"
                className="flex items-center gap-3 p-3 rounded-xl bg-white/90 border border-sky-200/80 hover:border-sky-400 hover:bg-sky-50/60 transition-all group shadow-xs shadow-sky-500/5"
              >
                <div className="w-9 h-9 rounded-lg bg-sky-100/80 text-sky-600 border border-sky-200 flex items-center justify-center shrink-0 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                  📱
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Toll-Free Phone</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-sky-700 transition-colors">
                    +91 95744 88501
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/90 border border-sky-200/80 shadow-xs shadow-sky-500/5">
                <div className="w-9 h-9 rounded-lg bg-sky-100/80 text-sky-600 border border-sky-200 flex items-center justify-center shrink-0 mt-0.5">
                  📍
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Head Office</p>
                  <p className="text-xs font-medium text-slate-600 leading-snug">
                    40-A, Uma Colony, Waghodia Road, Vadodara, Gujarat – 390019
                  </p>
                </div>
              </div>

              <Link
                to="/collection"
                onClick={scrollToTop}
                className="group inline-flex items-center justify-center gap-2 w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl shadow-md shadow-sky-500/25 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
              >
                <span>Explore All Collections</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── 3. Payment Methods Bar ── */}
        <div className="border-t border-sky-200/80 bg-gradient-to-r from-sky-100/60 via-blue-50/60 to-sky-100/60 py-5">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-xs font-bold text-sky-900 uppercase tracking-wider">
                  100% Secure &amp; Verified Payment Gateways
                </p>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap justify-center">
                <div className="flex items-center gap-1.5 bg-white border border-sky-200/80 rounded-lg px-3 py-1.5 shadow-2xs">
                  <span className="w-4 h-4 rounded bg-emerald-700 text-white flex items-center justify-center text-[9px] font-black">▲</span>
                  <span className="text-xs font-bold text-slate-800">UPI</span>
                </div>
                <div className="flex items-center bg-white border border-sky-200/80 rounded-lg px-3 py-1.5 shadow-2xs">
                  <span className="text-xs font-black italic text-[#1A1F71]">VISA</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-sky-200/80 rounded-lg px-3 py-1.5 shadow-2xs">
                  <div className="flex -space-x-1.5">
                    <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block" />
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-400 inline-block opacity-90" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">Mastercard</span>
                </div>
                <div className="flex items-center bg-white border border-sky-200/80 rounded-lg px-3 py-1.5 shadow-2xs">
                  <span className="text-xs font-black text-[#1E3264]">Ru<span className="text-[#F37021]">Pay</span></span>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-sky-200/80 rounded-lg px-3 py-1.5 shadow-2xs">
                  <span className="text-xs">🏦</span>
                  <span className="text-xs font-bold text-slate-800">NetBanking</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-sky-200/80 rounded-lg px-3 py-1.5 shadow-2xs">
                  <span className="text-xs">💵</span>
                  <span className="text-xs font-bold text-emerald-700">Cash on Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 4. Bottom Copyright & Policy Links ── */}
        <div className="border-t border-sky-200 bg-sky-100/70 py-4">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600">
              <p className="text-center sm:text-left">
                © {currentYear} <strong className="text-slate-900 font-black">FOREVER</strong>. All rights reserved. Crafted for modern shopping.
              </p>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                  <button
                    type="button"
                    onClick={() => setPolicyModal("privacy")}
                    className="hover:text-sky-700 hover:underline cursor-pointer transition-colors"
                  >
                    Privacy Policy
                  </button>
                  <span className="text-sky-300">•</span>
                  <button
                    type="button"
                    onClick={() => setPolicyModal("terms")}
                    className="hover:text-sky-700 hover:underline cursor-pointer transition-colors"
                  >
                    Terms of Use
                  </button>
                  <span className="text-sky-300">•</span>
                  <button
                    type="button"
                    onClick={() => setPolicyModal("security")}
                    className="hover:text-sky-700 hover:underline cursor-pointer transition-colors"
                  >
                    Security
                  </button>
                </div>

                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Scroll to top"
                  title="Scroll to top"
                  className="bg-white hover:bg-sky-600 border border-sky-300 hover:border-sky-600 text-sky-600 hover:text-white p-2 rounded-full hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xs cursor-pointer"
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
      </AnimatedSection>

      {/* ══ Interactive Policy Modal ══ */}
      {policyModal && policies[policyModal] && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-xs animate-fadeIn"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-hidden border border-slate-200 animate-scaleUp flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r from-slate-900 to-blue-700 text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm">
                  {policyModal === "privacy" ? "🔒" : policyModal === "terms" ? "📜" : "🛡️"}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold leading-tight">{policies[policyModal].title}</h3>
                  <span className="text-[10px] uppercase tracking-wider font-semibold bg-white/20 px-2 py-0.5 rounded-full inline-block mt-0.5">
                    {policies[policyModal].badge}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer text-xs"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-3.5 text-slate-700 overscroll-contain">
              {policies[policyModal].content.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide mb-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    {item.heading}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium pl-3.5">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-slate-400 font-medium">Forever Standards</span>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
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

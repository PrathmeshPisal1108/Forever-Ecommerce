import React, { useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import NewsletterBox from "../components/NewsletterBox";
import { useScrollReveal } from "../components/useScrollReveal";

const Contact = () => {
  const [heroRef, heroVisible] = useScrollReveal(0.05);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you shortly.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const faqs = [
    {
      q: "How long does delivery take?",
      a: "Standard delivery takes 3–7 business days. Express delivery (1–2 days) is available for select pin codes.",
    },
    {
      q: "What is your return policy?",
      a: "We offer a 7-day easy return policy on most products. Items must be unused and in original packaging.",
    },
    {
      q: "How do I track my order?",
      a: "Once your order is shipped, you'll receive a tracking link via SMS and email. You can also track it under 'My Orders'.",
    },
    {
      q: "Do you offer Cash on Delivery?",
      a: "Yes! COD is available for orders below ₹5,000 at select pin codes across India.",
    },
    {
      q: "How can I cancel my order?",
      a: "Orders can be cancelled before they are shipped. Go to My Orders → Select Order → Cancel.",
    },
  ];

  const contactInfo = [
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: "Phone",
      value: "+91 95744 88501",
      sub: "Mon–Sat, 9 AM – 8 PM IST",
      href: "tel:+9574488501",
      color: "blue",
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: "Email",
      value: "forever@gmail.com",
      sub: "We reply within 24 hours",
      href: "mailto:forever@gmail.com",
      color: "indigo",
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
      label: "WhatsApp",
      value: "+91 95744 88501",
      sub: "Chat with us instantly",
      href: "https://wa.me/9574488501",
      color: "green",
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: "Store Address",
      value: "40-A, Uma Colony, Waghodia Rd",
      sub: "Vadodara, Gujarat – 390019",
      href: "https://maps.google.com/?q=Uma+Colony+Waghodia+Road+Vadodara",
      color: "rose",
    },
  ];

  const colorMap = {
    blue:   { bg: "bg-blue-50/80",   icon: "text-[#2874f0]",   border: "border-blue-200",   badge: "bg-blue-100 text-[#2874f0]" },
    indigo: { bg: "bg-indigo-50/80", icon: "text-indigo-600", border: "border-indigo-200", badge: "bg-indigo-100 text-indigo-700" },
    green:  { bg: "bg-emerald-50/80",icon: "text-emerald-600",border: "border-emerald-200",badge: "bg-emerald-100 text-emerald-700" },
    rose:   { bg: "bg-rose-50/80",   icon: "text-rose-600",   border: "border-rose-200",   badge: "bg-rose-100 text-rose-700" },
  };

  return (
    <div className="min-h-screen bg-[#f0f7ff] max-w-full overflow-hidden">

      {/* ── Hero Banner ── */}
      <div
        ref={heroRef}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl sm:rounded-3xl shadow-xl mx-2 sm:mx-0 my-3 sm:my-6 transition-all duration-700 ${
          heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-indigo-400 rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 flex flex-col md:flex-row items-center gap-8 sm:gap-10">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-[10px] sm:text-xs font-semibold tracking-widest uppercase mb-3">
              Forever Support
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black leading-tight mb-3">
              We're Here to <span className="text-blue-400">Help You</span>
            </h1>
            <p className="text-slate-300 text-xs sm:text-base max-w-md mx-auto md:mx-0">
              Have a question, feedback, or need help with your order? Our support team is ready to assist you.
            </p>
            <div className="flex flex-wrap gap-3 mt-6 sm:mt-8 justify-center md:justify-start">
              <a
                href="https://wa.me/9574488501"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 transition rounded-xl font-bold text-xs sm:text-sm shadow-md active:scale-95"
              >
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
              <a
                href="mailto:forever@gmail.com"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 transition rounded-xl font-bold text-xs sm:text-sm active:scale-95"
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Send Email
              </a>
            </div>
          </div>
          <div className="shrink-0 w-full max-w-[260px] sm:w-64 md:w-72">
            <img
              src={assets.contact_img}
              alt="Forever Store"
              className="w-full h-44 sm:h-52 md:h-64 object-cover rounded-2xl shadow-xl border-2 border-white/10"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* ── Contact Info Cards ── */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
        <div className="text-center mb-6 sm:mb-8">
          <p className="text-[10px] sm:text-xs font-bold tracking-widest text-[#2874f0] uppercase mb-1">Reach Us</p>
          <Title text1="GET IN" text2="TOUCH" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {contactInfo.map((item, i) => {
            const c = colorMap[item.color];
            return (
              <a
                key={i}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={`group flex flex-col items-start gap-2.5 p-4 sm:p-5 rounded-2xl border ${c.border} ${c.bg} hover:shadow-md transition-all duration-200 active:scale-[0.99]`}
              >
                <span className={`p-2 sm:p-2.5 rounded-xl ${c.badge}`}>
                  <span className={c.icon}>{item.icon}</span>
                </span>
                <div className="min-w-0 w-full">
                  <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                  <p className="font-bold text-gray-800 text-xs sm:text-sm leading-snug truncate">{item.value}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{item.sub}</p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Hours Strip */}
        <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white border border-blue-100 rounded-2xl px-4 sm:px-6 py-3.5 shadow-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
            <span className="text-xs sm:text-sm font-bold text-gray-800">Support Hours:</span>
            <span className="text-xs sm:text-sm text-gray-600">Mon–Sat | 9:00 AM – 8:00 PM IST</span>
          </div>
          <span className="text-[11px] sm:text-xs bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full font-bold">
            🚀 Avg. response time: &lt; 2 hours
          </span>
        </div>
      </div>

      {/* ── Contact Form + FAQ ── */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

        {/* Form Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-sky-100 shadow-xs p-5 sm:p-8">
          <p className="text-[10px] sm:text-xs font-bold tracking-widest text-[#2874f0] uppercase mb-1">Contact Form</p>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-5">Send Us a Message</h2>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 sm:py-14 text-center gap-3">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <svg className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800">Message Sent!</h3>
              <p className="text-gray-500 text-xs sm:text-sm max-w-xs">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 px-5 py-2.5 bg-[#2874f0] text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-blue-700 transition"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[#2874f0] focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[#2874f0] focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[#2874f0] focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Subject
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-gray-700 focus:outline-none focus:border-[#2874f0] focus:ring-2 focus:ring-blue-100 transition bg-white"
                >
                  <option value="">Select a topic</option>
                  <option value="Order Issue">Order Issue</option>
                  <option value="Return & Refund">Return &amp; Refund</option>
                  <option value="Payment Problem">Payment Problem</option>
                  <option value="Product Query">Product Query</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your query in detail..."
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[#2874f0] focus:ring-2 focus:ring-blue-100 transition resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-[#2874f0] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-black uppercase tracking-wider rounded-xl text-xs sm:text-sm transition-all duration-200 shadow-md shadow-blue-500/25 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* FAQ Card */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[10px] sm:text-xs font-bold tracking-widest text-[#2874f0] uppercase mb-1">FAQ</p>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-5">Frequently Asked Questions</h2>
            <div className="space-y-2.5">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white border border-sky-100 rounded-2xl shadow-2xs overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-4 sm:px-5 py-3.5 text-left hover:bg-sky-50/40 transition cursor-pointer"
                  >
                    <span className="font-bold text-gray-800 text-xs sm:text-sm pr-3">{faq.q}</span>
                    <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all ${openFaq === i ? "bg-[#2874f0] border-[#2874f0] text-white rotate-45" : "border-gray-300 text-gray-500"}`}>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </button>
                  {openFaq === i && (
                    <div className="px-4 sm:px-5 pb-3.5">
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Careers teaser */}
          <div className="mt-6 bg-gradient-to-br from-[#0f3460] to-[#2874f0] rounded-2xl p-5 sm:p-6 text-white shadow-md">
            <p className="text-[10px] font-bold tracking-widest uppercase text-blue-200 mb-1">Careers</p>
            <h3 className="text-base sm:text-lg font-black mb-1.5">Join the Forever Team</h3>
            <p className="text-xs sm:text-sm text-blue-100 mb-3.5">We're always looking for passionate people to grow with us in fashion, tech, and retail.</p>
            <a
              href="mailto:forever@gmail.com?subject=Career Enquiry"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#2874f0] rounded-xl text-xs font-bold hover:bg-blue-50 transition active:scale-95 shadow-xs"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              View Openings
            </a>
          </div>
        </div>
      </div>

      {/* ── Newsletter ── */}
      <div className="bg-white border-t border-gray-200">
        <NewsletterBox />
      </div>
    </div>
  );
};

export default Contact;

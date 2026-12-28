import React, { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'react-toastify';

const NewsletterBox = () => {
  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);

  const onSubmitHandler = (e) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('🎉 Thank you for subscribing! Your 20% discount code has been sent.');
      setEmail('');
    }
  };

  const benefits = [
    { icon: '🚚', label: 'Free Shipping' },
    { icon: '👑', label: 'VIP Access' },
    { icon: '🏷️', label: 'Exclusive Deals' },
  ];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden my-6 sm:my-14 lg:my-20 rounded-2xl sm:rounded-3xl text-center w-full"
      style={{
        background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 40%, #3b82f6 70%, #60a5fa 100%)',
        boxShadow: '0 16px 45px rgba(29,78,216,0.25)',
      }}
    >
      {/* ── Decorative blurred blobs ── */}
      <div
        className="absolute -top-16 -left-16 w-48 sm:w-64 h-48 sm:h-64 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #93c5fd, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-20 -right-20 w-56 sm:w-80 h-56 sm:h-80 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #bfdbfe, transparent 70%)' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ffffff, transparent 70%)' }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 py-6 sm:py-12 md:py-16 px-3.5 sm:px-8 lg:px-12">

        {/* Top Badge */}
        <span
          className="inline-flex items-center gap-1.5 text-[9.5px] sm:text-[11px] font-bold uppercase tracking-widest
                     text-blue-700 bg-white/95 border border-white/60 px-3 py-1 rounded-full
                     shadow-sm mb-3 sm:mb-4 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          Exclusive Member Offer
        </span>

        {/* Heading */}
        <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
          Subscribe now &amp; get{' '}
          <span
            className="relative inline-block px-1 sm:px-2"
            style={{
              background: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            20% off
          </span>
        </h2>

        {/* Description */}
        <p className="w-full sm:w-4/5 md:w-2/3 lg:w-1/2 mx-auto text-xs sm:text-sm md:text-base text-blue-100 mt-2 leading-relaxed">
          Be the first to discover new arrivals, private VIP sales, and style inspirations
          delivered right to your inbox.
        </p>

        {/* Benefit Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 mt-3 sm:mt-6 mb-5 sm:mb-8">
          {benefits.map((b) => (
            <span
              key={b.label}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full
                         bg-white/15 border border-white/20 text-white text-[10.5px] sm:text-xs font-medium backdrop-blur-sm"
            >
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </span>
          ))}
        </div>

        {/* ── Subscribe Form (stacked on extra-small, inline on sm+) ── */}
        <form
          onSubmit={onSubmitHandler}
          className={`flex flex-col sm:flex-row items-stretch max-w-lg mx-auto rounded-2xl sm:rounded-full p-1.5
                      transition-all duration-300 gap-2 sm:gap-0
                      ${focused
                        ? 'bg-white shadow-2xl ring-4 ring-white/30'
                        : 'bg-white/95 shadow-lg hover:bg-white'
                      }`}
        >
          <div className="flex items-center flex-1 pl-3.5 pr-2 py-1">
            <span className="text-gray-400 text-sm mr-2 select-none">✉️</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Enter your email address"
              required
              className="w-full text-base sm:text-sm text-gray-800 placeholder-gray-400
                         bg-transparent outline-none py-1.5 font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase
                       text-white rounded-xl sm:rounded-full shrink-0 cursor-pointer
                       transition-all duration-300 active:scale-95 shadow-md hover:shadow-lg"
            style={{
              background: 'linear-gradient(135deg,#0f172a 0%,#1e293b 100%)',
            }}
          >
            Subscribe →
          </button>
        </form>

        <p className="text-[9.5px] sm:text-[11px] text-blue-200 mt-2.5 sm:mt-4">
          🔒 No spam, ever. Unsubscribe anytime with one click.
        </p>

      </div>
    </motion.div>
  );
};

export default NewsletterBox;

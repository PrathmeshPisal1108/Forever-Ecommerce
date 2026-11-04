import React from 'react';
import { assets } from '../assets/assets';

const OurPolicy = () => {
  const policies = [
    {
      icon: assets.exchange_icon,
      title: 'Easy Exchange Policy',
      description: 'We offer a hassle-free, smooth exchange policy on all eligible items. No questions asked.',
      badge: '01',
      accent: 'from-blue-500 to-blue-400',
      bgLight: 'from-blue-50 to-sky-50',
    },
    {
      icon: assets.quality_icon,
      title: '7 Days Return Policy',
      description: 'Enjoy 7 days free returns with simple, straightforward instant refunds directly to your account.',
      badge: '02',
      accent: 'from-sky-500 to-cyan-400',
      bgLight: 'from-sky-50 to-cyan-50',
    },
    {
      icon: assets.support_img,
      title: 'Best Customer Support',
      description: 'Our dedicated customer support team is ready to assist you 24/7, every day of the year.',
      badge: '03',
      accent: 'from-indigo-500 to-blue-400',
      bgLight: 'from-indigo-50 to-blue-50',
    },
  ];

  return (
    <section className="my-6 sm:my-14 lg:my-20 w-full px-1">
      {/* ── Section Header ── */}
      <div className="text-center mb-5 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-2.5 sm:mb-4">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: 'linear-gradient(135deg,#1d4ed8,#3b82f6)' }}
          />
          <span className="text-[10px] sm:text-xs font-semibold text-blue-600 tracking-wider uppercase">
            Why Shop With Us
          </span>
        </div>
        <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 tracking-tight leading-tight">
          Our{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(135deg,#1d4ed8,#3b82f6)' }}
          >
            Promise
          </span>{' '}
          to You
        </h2>
        <p className="mt-1 sm:mt-2 text-[11px] sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          Shopping should be simple and stress-free. Here's what you can always count on.
        </p>
      </div>

      {/* ── Policy Cards: 1 col on mobile, 3 on tablet/desktop ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
        {policies.map((policy, index) => (
          <div
            key={index}
            className="group relative flex flex-col items-center text-center rounded-2xl overflow-hidden
                       bg-white border border-blue-100 shadow-2xs
                       hover:shadow-xl hover:shadow-blue-200/40 hover:-translate-y-1
                       transition-all duration-300 cursor-default"
          >
            {/* Top gradient accent bar */}
            <div className={`w-full h-1 bg-gradient-to-r ${policy.accent}`} />

            <div className="p-4 sm:p-6 lg:p-7 flex flex-col items-center w-full">
              {/* Step badge */}
              <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4">
                <span
                  className={`text-[9px] sm:text-[10px] font-bold bg-gradient-to-br ${policy.accent} text-white
                               px-2 py-0.5 rounded-full opacity-80`}
                >
                  {policy.badge}
                </span>
              </div>

              {/* Icon container with gradient background */}
              <div
                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${policy.bgLight}
                            border border-blue-100 flex items-center justify-center mb-3 sm:mb-5
                            group-hover:scale-110 transition-transform duration-300 shadow-2xs`}
              >
                <img
                  src={policy.icon}
                  alt={policy.title}
                  className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-xs sm:text-base font-bold text-gray-800 mb-1 tracking-tight">
                {policy.title}
              </h3>

              {/* Description */}
              <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed font-normal max-w-xs">
                {policy.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurPolicy;

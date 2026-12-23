import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsletterBox from '../components/NewsletterBox';
import { useScrollReveal } from '../components/useScrollReveal';

const About = () => {
  const [storyRef, storyVisible] = useScrollReveal(0.08);
  const values = [
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Artisan Precision',
      desc: 'Each garment undergoes multi-stage inspections for stitching precision, colorfastness, and prolonged fabric integrity.'
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      title: 'Ethical & Conscious',
      desc: 'We are committed to sustainable sourcing, low-waste packaging, and partnering exclusively with certified fair-trade ateliers.'
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Agile & Trend-Forward',
      desc: 'Blending runway elegance with everyday street style to keep your wardrobe fresh, functional, and modern.'
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
        </svg>
      ),
      title: 'Customer-Centric Care',
      desc: 'Enjoy 24/7 dedicated support, personal styling advice, and an effortless 30-day hassle-free return window.'
    }
  ];

  const whyChooseUs = [
    {
      step: '01',
      tag: 'Quality Standard',
      title: 'Meticulous Quality Assurance',
      description: 'We rigorously evaluate every single piece of apparel against stringent standards. From tensile fabric strength to wash resistance, we guarantee garments made to outlast seasons.'
    },
    {
      step: '02',
      tag: 'Effortless Journey',
      title: 'Seamless Convenience',
      description: 'Enjoy a friction-free digital shopping experience. With our responsive catalog, smart size guides, and one-click rapid checkout, refreshing your style has never been easier.'
    },
    {
      step: '03',
      tag: 'Dedicated Support',
      title: 'Concierge Customer Care',
      description: 'Our customer success team is available 24/7. Whether you need sizing advice, order tracking assistance, or effortless returns, our team is always ready to assist.'
    }
  ];

  return (
    <div className='pt-4 sm:pt-8 md:pt-10 border-t border-gray-100 max-w-full overflow-hidden'>
      
      {/* Page Header */}
      <div className='text-center py-4 sm:py-8 max-w-2xl mx-auto px-2'>
        <span className='inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#2874f0] bg-blue-50 border border-blue-100 px-3.5 py-1 rounded-full mb-3 shadow-2xs'>
          Who We Are & What We Stand For
        </span>
        <div className='text-xl sm:text-2xl md:text-3xl font-medium tracking-tight'>
          <Title text1={'ABOUT'} text2={'FOREVER'} />
        </div>
        <p className='text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed px-2'>
          Crafting timeless silhouettes and redefining modern luxury for everyone, everywhere.
        </p>
      </div>

      {/* Brand Story Section */}
      <div
        ref={storyRef}
        className={`my-6 sm:my-10 md:my-14 flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16 transition-all duration-700 ${
          storyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        
        {/* Left Side: Media Banner with Floating Badges */}
        <div className='w-full lg:w-1/2 relative group'>
          <div className='relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg border border-gray-100 bg-stone-100 aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center'>
            <img
              className='w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out'
              src={assets.about_img}
              alt='About Forever brand workshop'
              loading="lazy"
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none'></div>
          </div>

          {/* Floating Pill: Est. Year */}
          <div className='absolute -bottom-3 left-2 sm:left-6 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-xl sm:rounded-2xl py-2 px-3 sm:py-3 sm:px-5 shadow-lg flex items-center gap-2.5 sm:gap-3 max-w-[90%]'>
            <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-black text-white flex items-center justify-center font-bold text-xs sm:text-sm shrink-0'>
              ∞
            </div>
            <div className='min-w-0'>
              <p className='text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-gray-400 truncate'>Established</p>
              <p className='text-xs sm:text-sm font-semibold text-gray-900 truncate'>2024 • Timeless Design</p>
            </div>
          </div>

          {/* Floating Pill: Satisfaction */}
          <div className='hidden sm:flex absolute -top-3 -right-2 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl py-2 px-3.5 shadow-lg items-center gap-2'>
            <span className='flex text-amber-400 text-xs sm:text-sm'>★★★★★</span>
            <span className='text-xs font-semibold text-gray-800'>4.9 / 5.0 Rating</span>
          </div>
        </div>

        {/* Right Side: Narrative */}
        <div className='w-full lg:w-1/2 flex flex-col justify-center gap-4 sm:gap-5 text-gray-600 text-xs sm:text-sm leading-relaxed px-1'>
          <div className='flex items-center gap-2'>
            <span className='h-[1px] w-6 sm:w-8 bg-[#2874f0]'></span>
            <span className='text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#2874f0]'>
              Our Heritage & Philosophy
            </span>
          </div>

          <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight leading-snug'>
            Redefining Modern Style Through Conscious Craftsmanship.
          </h2>

          <p className='text-gray-700 font-medium'>
            Forever was established with a singular mission: to make modern, high-quality fashion effortlessly accessible without cutting corners on ethics or design precision.
          </p>

          <p>
            We curate an expansive, versatile line of apparel that effortlessly transitions with your lifestyle. From crisp, breathable cotton staples to statement season-defining outerwear, each silhouette is thoughtfully engineered to inspire confidence and ease.
          </p>

          {/* Quote / Highlight Card */}
          <div className='relative bg-stone-50 border-l-4 border-[#2874f0] p-4 sm:p-5 rounded-r-xl sm:rounded-r-2xl mt-1 shadow-2xs'>
            <p className='text-xs sm:text-sm italic text-gray-700 leading-relaxed'>
              “We believe personal style shouldn't be governed by fleeting trends. Our focus is creating wardrobe essentials that you reach for day after day, year after year.”
            </p>
            <span className='block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-gray-400 mt-2'>
              — The Design Team @ Forever
            </span>
          </div>

          {/* Value Checklist */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs sm:text-sm font-medium text-gray-800'>
            <div className='flex items-center gap-2'>
              <span className='w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0'>✓</span>
              <span>100% Premium Fabrics</span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0'>✓</span>
              <span>Zero Exploitation Policy</span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0'>✓</span>
              <span>Plastic-Free Packaging</span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0'>✓</span>
              <span>Global Fast Delivery</span>
            </div>
          </div>

        </div>
      </div>

      {/* Core Values Grid */}
      <div className='my-10 sm:my-16 md:my-20'>
        <div className='text-center mb-6 sm:mb-10 px-2'>
          <span className='text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#2874f0]'>
            What Guides Us
          </span>
          <h3 className='text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 tracking-tight mt-1'>
            Our Core Values
          </h3>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
          {values.map((val, idx) => (
            <div
              key={idx}
              className='p-5 sm:p-6 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-300 flex flex-col justify-between group'
            >
              <div>
                <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50/70 group-hover:bg-[#2874f0] group-hover:text-white flex items-center justify-center transition-colors duration-300 mb-3.5'>
                  <div className='group-hover:filter group-hover:invert transition-all duration-300'>
                    {val.icon}
                  </div>
                </div>
                <h4 className='text-sm sm:text-base font-semibold text-gray-900 mb-1.5'>
                  {val.title}
                </h4>
                <p className='text-xs sm:text-sm text-gray-500 leading-relaxed'>
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Metrics / Achievement Strip */}
      <div className='my-10 sm:my-16 md:my-20 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-900 border border-neutral-800 text-white p-6 sm:p-10 md:p-12 shadow-xl'>
        {/* Subtle decorative background gradient */}
        <div className='absolute -top-24 -left-24 w-72 h-72 bg-blue-900/30 rounded-full blur-3xl pointer-events-none'></div>
        <div className='absolute -bottom-24 -right-24 w-72 h-72 bg-neutral-700/30 rounded-full blur-3xl pointer-events-none'></div>

        <div className='relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center'>
          <div className='border-r border-neutral-800 last:border-r-0 pr-2'>
            <p className='text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white'>15K+</p>
            <p className='text-[11px] sm:text-xs md:text-sm text-neutral-400 mt-1 font-medium'>Happy Customers</p>
          </div>
          <div className='border-r-0 md:border-r border-neutral-800'>
            <p className='text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white'>600+</p>
            <p className='text-[11px] sm:text-xs md:text-sm text-neutral-400 mt-1 font-medium'>Curated Silhouettes</p>
          </div>
          <div className='border-r border-neutral-800 last:border-r-0 pr-2'>
            <p className='text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white'>99.4%</p>
            <p className='text-[11px] sm:text-xs md:text-sm text-neutral-400 mt-1 font-medium'>Satisfaction Rate</p>
          </div>
          <div>
            <p className='text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white'>24/7</p>
            <p className='text-[11px] sm:text-xs md:text-sm text-neutral-400 mt-1 font-medium'>Live Concierge</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className='my-10 sm:my-16 md:my-20'>
        <div className='text-center sm:text-left mb-6 sm:mb-8 px-1'>
          <div className='text-lg sm:text-xl md:text-2xl'>
            <Title text1={'WHY'} text2={'CHOOSE US'} />
          </div>
          <p className='text-xs sm:text-sm text-gray-500 mt-1'>
            Discover what sets the Forever shopping experience apart from the rest.
          </p>
        </div>

        {/* Feature Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>
          {whyChooseUs.map((feature, index) => (
            <div
              key={index}
              className='group relative p-6 sm:p-8 rounded-2xl bg-white border border-gray-200/90 hover:border-blue-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between'
            >
              <div>
                <div className='flex items-center justify-between mb-3.5'>
                  <span className='text-2xl sm:text-3xl font-extrabold text-gray-300 group-hover:text-[#2874f0] transition-colors'>
                    {feature.step}
                  </span>
                  <span className='text-[10px] font-bold uppercase tracking-widest text-[#2874f0] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full'>
                    {feature.tag}
                  </span>
                </div>
                <h3 className='text-sm sm:text-base font-semibold text-gray-900 mb-2 group-hover:text-[#2874f0] transition-colors'>
                  {feature.title}
                </h3>
                <p className='text-xs sm:text-sm text-gray-500 leading-relaxed'>
                  {feature.description}
                </p>
              </div>

              <div className='pt-5 mt-5 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-gray-800 group-hover:text-[#2874f0]'>
                <span>Guaranteed Standard</span>
                <span className='group-hover:translate-x-1 transition-transform duration-200'>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Guarantee Banner (Light Theme Responsive) */}
      <div className='my-8 sm:my-12 py-6 px-4 sm:px-8 md:px-12 rounded-2xl bg-blue-50/60 border border-blue-100 flex flex-col sm:flex-row flex-wrap items-center justify-around gap-5 text-center sm:text-left'>
        <div className='flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start'>
          <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#2874f0] flex items-center justify-center shadow-xs shrink-0 border border-blue-100'>
            <svg className='w-4 h-4 sm:w-5 sm:h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M5 13l4 4L19 7' />
            </svg>
          </div>
          <div>
            <p className='text-xs sm:text-sm font-semibold text-gray-900'>Quality Guaranteed</p>
            <p className='text-[10px] sm:text-[11px] text-gray-500'>Verified fabric and fit standards</p>
          </div>
        </div>

        <div className='flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start'>
          <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#2874f0] flex items-center justify-center shadow-xs shrink-0 border border-blue-100'>
            <svg className='w-4 h-4 sm:w-5 sm:h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
            </svg>
          </div>
          <div>
            <p className='text-xs sm:text-sm font-semibold text-gray-900'>30-Day Easy Exchange</p>
            <p className='text-[10px] sm:text-[11px] text-gray-500'>Hassle-free size and style swap</p>
          </div>
        </div>

        <div className='flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start'>
          <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#2874f0] flex items-center justify-center shadow-xs shrink-0 border border-blue-100'>
            <svg className='w-4 h-4 sm:w-5 sm:h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' />
            </svg>
          </div>
          <div>
            <p className='text-xs sm:text-sm font-semibold text-gray-900'>100% Secure Checkout</p>
            <p className='text-[10px] sm:text-[11px] text-gray-500'>Encrypted payment protection</p>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <NewsletterBox />

    </div>
  );
};

export default About;

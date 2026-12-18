import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setTilt({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className='group relative flex flex-col sm:flex-row items-center border border-gray-200/90 rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-neutral-50 via-white to-stone-50 shadow-sm my-2 sm:my-4 transition-all duration-300 hover:shadow-lg'
    >
      {/* Subtle floating ambient accent */}
      <div className='pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-blue-500/5 blur-2xl animate-float-slow' />

      {/* Hero Left Content */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-6 sm:py-10 md:py-16 px-4 sm:px-8 lg:px-14 relative z-10'>
        <div className='text-gray-800 max-w-lg'>

          {/* Subheading / Category Tag */}
          <div className='flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-3 animate-hero-reveal'>
            <span className='w-5 sm:w-8 md:w-12 h-[2px] bg-gray-800 rounded-full'></span>
            <p className='font-semibold text-[10px] sm:text-xs md:text-sm tracking-widest uppercase text-gray-600'>
              OUR BESTSELLERS
            </p>
          </div>

          {/* Main Title */}
          <h1
            className='prata-regular text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-gray-900 leading-tight my-1.5 sm:my-2 animate-hero-reveal'
            style={{ animationDelay: '90ms' }}
          >
            Latest Arrivals
          </h1>

          {/* Tagline */}
          <p
            className='text-xs sm:text-sm text-gray-500 my-2 sm:my-4 leading-relaxed line-clamp-2 animate-hero-reveal'
            style={{ animationDelay: '170ms' }}
          >
            Discover our fresh curated fashion pieces designed for effortless elegance and timeless style.
          </p>

          {/* Interactive CTA Link */}
          <div
            className='mt-4 sm:mt-8 flex items-center gap-4 animate-hero-reveal'
            style={{ animationDelay: '250ms' }}
          >
            <Link
              to='/collection'
              className='group/btn inline-flex items-center gap-2 sm:gap-3 bg-black hover:bg-neutral-800 text-white text-[11px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full shadow-md hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300'
            >
              <span>SHOP NOW</span>
              <svg
                className='w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover/btn:translate-x-1.5 transition-transform duration-200'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M14 5l7 7m0 0l-7 7m7-7H3'></path>
              </svg>
            </Link>

            <span className='hidden lg:inline-block w-12 h-[1px] bg-gray-300'></span>
          </div>

        </div>
      </div>

      {/* Hero Right Side - Image Banner with subtle parallax */}
      <div className='w-full sm:w-1/2 overflow-hidden bg-gray-100 flex items-center justify-center self-stretch relative'>
        <img
          style={{
            transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0) scale(1.04)`,
          }}
          className='w-full h-full object-cover object-center transition-transform duration-500 ease-out max-h-[220px] sm:max-h-none min-h-[170px] sm:min-h-[300px] md:min-h-[420px]'
          src={assets.hero_img}
          alt='Latest Arrivals Hero Banner'
        />
      </div>

    </div>
  );
};

export default Hero;

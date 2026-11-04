import React from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className='group relative flex flex-col sm:flex-row items-center border border-gray-200/90 rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-neutral-50 via-white to-stone-50 shadow-sm my-2 sm:my-4 transition-all duration-300 hover:shadow-md'>
      
      {/* Hero Left Content */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-6 sm:py-10 md:py-16 px-4 sm:px-8 lg:px-14'>
        <div className='text-gray-800 max-w-lg'>
          
          {/* Subheading / Category Tag */}
          <div className='flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-3'>
            <span className='w-5 sm:w-8 md:w-12 h-[2px] bg-gray-800 rounded-full'></span>
            <p className='font-semibold text-[10px] sm:text-xs md:text-sm tracking-widest uppercase text-gray-600'>
              OUR BESTSELLERS
            </p>
          </div>

          {/* Main Title */}
          <h1 className='prata-regular text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-gray-900 leading-tight my-1.5 sm:my-2'>
            Latest Arrivals
          </h1>

          {/* Tagline */}
          <p className='text-xs sm:text-sm text-gray-500 my-2 sm:my-4 leading-relaxed line-clamp-2'>
            Discover our fresh curated fashion pieces designed for effortless elegance and timeless style.
          </p>

          {/* Interactive CTA Link */}
          <div className='mt-4 sm:mt-8 flex items-center gap-4'>
            <Link
              to='/collection'
              className='group/btn inline-flex items-center gap-2 sm:gap-3 bg-black hover:bg-neutral-800 text-white text-[11px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all duration-300'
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

      {/* Hero Right Side - Image Banner */}
      <div className='w-full sm:w-1/2 overflow-hidden bg-gray-100 flex items-center justify-center self-stretch'>
        <img
          className='w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out max-h-[220px] sm:max-h-none min-h-[170px] sm:min-h-[300px] md:min-h-[420px]'
          src={assets.hero_img}
          alt='Latest Arrivals Hero Banner'
        />
      </div>

    </div>
  );
};

export default Hero;

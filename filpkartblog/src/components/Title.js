import React from 'react';

const Title = ({ text1, text2, subtitle, badge }) => {
  return (
    <div className="flex flex-col items-center justify-center mb-3 sm:mb-4 text-center px-1">
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 mb-1.5 sm:mb-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#2874f0] bg-blue-50 border border-blue-100 rounded-full shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2874f0] animate-pulse"></span>
          {badge}
        </span>
      )}
      <div className="inline-flex items-center gap-1.5 sm:gap-2.5 max-w-full flex-wrap justify-center">
        <span className="w-2 sm:w-2.5 h-5 sm:h-7 bg-[#2874f0] rounded-sm hidden sm:inline-block shadow-2xs"></span>
        <h2 className="text-base sm:text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 break-words leading-tight">
          <span className="text-gray-800 font-bold">{text1}</span>{' '}
          <span className="text-[#2874f0] font-black">{text2}</span>
        </h2>
        <span className="w-5 sm:w-8 md:w-12 h-[2.5px] sm:h-[3px] bg-gradient-to-r from-[#2874f0] to-[#ffd814] rounded-full inline-block"></span>
      </div>
      {subtitle && (
        <p className="mt-1 text-[11px] sm:text-sm text-gray-500 font-normal max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default Title;

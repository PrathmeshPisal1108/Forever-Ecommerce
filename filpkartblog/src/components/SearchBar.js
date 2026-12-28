import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useLocation, useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);

  const trendingTags = [
    { label: '📱 Mobiles',      query: 'Mobiles' },
    { label: '🌟 Galaxy S25',   query: 'Galaxy S25' },
    { label: '💻 Laptops',      query: 'Laptops' },
    { label: '🏋️ Sports',      query: 'Sports' },
    { label: '🧸 Toys',         query: 'Toys' },
    { label: '🛋️ Furniture',   query: 'Furniture' },
    { label: '📺 Smart TVs',    query: 'Smart TVs' },
    { label: '👟 Sneakers',     query: 'Sneaker' },
  ];

  useEffect(() => {
    if (location.pathname.includes('collection') && showSearch) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location, showSearch]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && showSearch) {
        setShowSearch(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSearch, setShowSearch]);

  const handleTagClick = (tagQuery) => {
    setSearch(tagQuery);
    if (!location.pathname.includes('collection')) {
      navigate('/collection');
    }
  };

  if (!showSearch || !visible) return null;

  return (
    <div
      className="w-full border-b transition-all duration-300 animate-hero-reveal"
      style={{
        background: 'linear-gradient(to bottom, #eff6ff 0%, #f8faff 100%)',
        borderColor: 'rgba(59,130,246,0.18)',
        boxShadow: '0 4px 20px rgba(29,78,216,0.08)',
      }}
    >
      {/* Blue gradient top accent line */}
      <div
        className="h-0.5 w-full"
        style={{ background: 'linear-gradient(90deg,#1d4ed8,#3b82f6,#93c5fd,#3b82f6,#1d4ed8)' }}
      />

      <div className="max-w-4xl lg:max-w-5xl mx-auto py-3 sm:py-4 px-3 sm:px-6 lg:px-8 flex flex-col gap-3">

        {/* ── Search Row ── */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Search Input Container */}
          <div
            className={`flex-1 flex items-center rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 transition-all duration-200
                        bg-white border-2
                        ${focused
                          ? 'border-blue-500 shadow-lg shadow-blue-100/60'
                          : 'border-blue-200 shadow-xs hover:border-blue-300'
                        }`}
          >
            {/* Search icon */}
            <svg
              className="w-4 h-4 text-blue-500 mr-2 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="flex-1 outline-none bg-transparent text-base sm:text-sm text-gray-800 placeholder-gray-400 font-medium"
              type="text"
              placeholder="Search smartphones, laptops, clothing, sports gear, toys..."
              autoFocus
            />

            {/* Clear text button */}
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search input"
                className="w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600
                           text-[10px] font-bold flex items-center justify-center shrink-0
                           transition-colors mr-1 cursor-pointer"
                title="Clear input"
              >
                ✕
              </button>
            )}
          </div>

          {/* Close Search Button */}
          <button
            type="button"
            onClick={() => setShowSearch(false)}
            aria-label="Close search bar"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-white border border-blue-200
                       hover:bg-red-50 hover:border-red-300 hover:text-red-500
                       text-gray-500 flex items-center justify-center shrink-0
                       shadow-xs transition-all active:scale-95 cursor-pointer"
            title="Close search"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ── Trending Search Chips (horizontal scroll on mobile with touch-pan-x) ── */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x pb-1 sm:pb-0 sm:flex-wrap">
          <span className="text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <span>🔥</span>
            <span>Trending:</span>
          </span>
          {trendingTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={() => handleTagClick(tag.query)}
              className="text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full
                         bg-white border border-blue-100 text-gray-600
                         hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600
                         shadow-2xs transition-all shrink-0 active:scale-95 cursor-pointer"
            >
              {tag.label}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SearchBar;

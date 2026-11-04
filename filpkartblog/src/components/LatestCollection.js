import React, { useContext, useEffect, useState } from 'react';
import Title from './Title';
import { ShopContext } from '../context/ShopContext';
import ProductItem from './ProductItem';
import { Link } from 'react-router-dom';

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [selectedType, setSelectedType] = useState('All');
  const [latestProducts, setLatestProducts] = useState([]);

  // Updated filter categories matching Flipkart catalog
  const productTypes = [
    { label: 'All Deals', value: 'All' },
    { label: '📱 Mobiles', value: 'Mobiles' },
    { label: '💻 Electronics', value: 'Electronics' },
    { label: '📺 Appliances', value: 'Appliances' },
    { label: '⚽ Sports', value: 'Sports' },
    { label: '🧸 Kids Toys', value: 'Toys' },
    { label: '🛋️ Furniture', value: 'Furniture' },
    { label: '👗 Fashion', value: 'Fashion' },
    { label: '💄 Beauty', value: 'Beauty' },
  ];

  useEffect(() => {
    if (products && products.length > 0) {
      let filtered = [...products];

      if (selectedType !== 'All') {
        if (selectedType === 'Electronics') {
          filtered = products.filter(
            (item) => String(item.category || '').toLowerCase() === 'electronics'
          );
        } else if (selectedType === 'Appliances') {
          filtered = products.filter(
            (item) => String(item.category || '').toLowerCase() === 'appliances'
          );
        } else if (selectedType === 'Sports') {
          filtered = products.filter(
            (item) => String(item.category || '').toLowerCase() === 'sports'
          );
        } else if (selectedType === 'Toys') {
          filtered = products.filter(
            (item) => String(item.category || '').toLowerCase() === 'toys'
          );
        } else if (selectedType === 'Furniture') {
          filtered = products.filter(
            (item) => String(item.category || '').toLowerCase() === 'furniture'
          );
        } else if (selectedType === 'Fashion') {
          filtered = products.filter((item) =>
            ['fashion', 'men', 'women', 'kids'].includes(
              String(item.category || '').toLowerCase()
            )
          );
        } else if (selectedType === 'Beauty') {
          filtered = products.filter(
            (item) => String(item.category || '').toLowerCase() === 'beauty'
          );
        } else {
          filtered = products.filter(
            (item) =>
              String(item.category || '').toLowerCase() === selectedType.toLowerCase() ||
              String(item.subCategory || '').toLowerCase() === selectedType.toLowerCase()
          );
        }
      }

      setLatestProducts(filtered.slice(0, 10));
    }
  }, [products, selectedType]);

  return (
    <section className="my-4 sm:my-8 lg:my-12 w-full">
      {/* Section Header */}
      <div className="text-center py-1 sm:py-2 px-1">
        <Title
          text1="LATEST"
          text2="ARRIVALS"
          badge="⚡ Fresh Drops"
          subtitle="Explore the latest smartphones, laptops, sports gear, toys, and luxury home furniture with verified warranty."
        />

        {/* Product Type Filter Pills (Horizontal scroll on mobile with touch-pan-x, wrap on tablet/desktop) */}
        <div className="flex items-center gap-1.5 sm:gap-2 mt-3 sm:mt-6 overflow-x-auto no-scrollbar touch-pan-x pb-1.5 sm:pb-0 sm:flex-wrap sm:justify-center">
          {productTypes.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => setSelectedType(type.value)}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
                selectedType === type.value
                  ? 'bg-[#2874f0] text-white shadow-xs'
                  : 'bg-blue-50/70 text-gray-700 hover:bg-blue-100 hover:text-[#2874f0] border border-blue-100'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid: 2 cols on mobile, 3 cols on tablet, 4-5 on desktop */}
      {latestProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3.5 md:gap-4 mt-3.5 sm:mt-6">
          {latestProducts.map((item, index) => (
            <ProductItem
              key={item._id || index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              originalPrice={item.originalPrice}
              discount={item.discount}
              rating={item.rating}
              ratingCount={item.ratingCount}
              category={item.category}
              subCategory={item.subCategory}
              bestseller={item.bestseller}
              flipkartAssured={item.flipkartAssured ?? true}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 sm:py-12 text-gray-400 text-xs sm:text-sm">
          No new products found in this category.
        </div>
      )}

      {/* Bottom CTA to explore all collection */}
      <div className="text-center mt-6 sm:mt-10">
        <Link
          to={`/collection${
            selectedType !== 'All' ? `?category=${selectedType}` : ''
          }`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 border-2 border-[#2874f0] text-[#2874f0] hover:bg-[#2874f0] hover:text-white px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all active:scale-95 shadow-2xs"
        >
          <span>View All in Catalog</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  );
};

export default LatestCollection;

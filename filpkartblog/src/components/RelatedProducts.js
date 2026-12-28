import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import ProductCardMotion from "./ProductCardMotion";

const RelatedProducts = ({ category, subCategory, currentProductId }) => {
  const [related, setRelated] = useState([]);
  const { products } = useContext(ShopContext);

  useEffect(() => {
    if (Array.isArray(products) && products.length > 0) {
      let productsCopy = products.slice();

      // Exclude current product if provided
      if (currentProductId) {
        productsCopy = productsCopy.filter(
          (item) => String(item._id || item.id) !== String(currentProductId)
        );
      }

      const normCategory = (category || "").trim().toLowerCase();
      const normSubCategory = (subCategory || "").trim().toLowerCase();

      // Filter by category and subCategory
      let filtered = productsCopy.filter((item) => {
        const itemCat = (item.category || "").trim().toLowerCase();
        const itemSubCat = (item.subCategory || "").trim().toLowerCase();

        if (normCategory && normSubCategory) {
          return itemCat === normCategory && itemSubCat === normSubCategory;
        }
        if (normCategory) {
          return itemCat === normCategory;
        }
        return true;
      });

      // Fallback 1: If less than 5 matching both, include other items from same category
      if (filtered.length < 5 && normCategory) {
        const categoryFallback = productsCopy.filter((item) => {
          const itemCat = (item.category || "").trim().toLowerCase();
          return (
            itemCat === normCategory &&
            !filtered.some((f) => String(f._id || f.id) === String(item._id || item.id))
          );
        });
        filtered = [...filtered, ...categoryFallback];
      }

      // Fallback 2: If still less than 5, include general catalog items
      if (filtered.length < 5) {
        const remainingFallback = productsCopy.filter(
          (item) => !filtered.some((f) => String(f._id || f.id) === String(item._id || item.id))
        );
        filtered = [...filtered, ...remainingFallback];
      }

      setRelated(filtered.slice(0, 5));
    } else {
      setRelated([]);
    }
  }, [products, category, subCategory, currentProductId]);

  if (!related || related.length === 0) return null;

  return (
    <section className="my-6 sm:my-10 lg:my-14 bg-white p-2.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-blue-100 shadow-xs w-full">
      {/* Header */}
      <div className="py-1 sm:py-3 text-center">
        <Title
          text1="SIMILAR"
          text2="PRODUCTS"
          badge="⚡ Recommended"
          subtitle="Customers who viewed this item also explored these top-rated alternatives."
        />
      </div>

      {/* Product Grid: 2 cols on mobile, 3 on tablet, 4-5 on desktop */}
      <div className="mt-3.5 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-3.5 md:gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {related.map((item, index) => (
          <ProductCardMotion key={item._id || item.id || `related-${index}`}>
            <ProductItem
              id={item._id || item.id}
              name={item.name}
              image={item.image}
              price={item.price}
              originalPrice={item.originalPrice}
              discount={item.discount}
              rating={item.rating}
              ratingCount={item.ratingCount}
              category={item.category}
              subCategory={item.subCategory}
              bestseller={item.bestseller}
              sizes={item.sizes}
              inStock={item.inStock !== false}
              flipkartAssured={item.flipkartAssured ?? true}
            />
          </ProductCardMotion>
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;

import React from "react";

const ProductSkeleton = ({ count = 5 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 mt-4 sm:mt-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between h-full bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden p-2.5 sm:p-3.5"
          aria-hidden="true"
        >
          {/* Image Placeholder (Consistent Aspect Ratio) */}
          <div className="relative aspect-[4/5] w-full rounded-xl skeleton-shimmer mb-3" />

          {/* Details Placeholder */}
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="h-3 w-16 rounded-full skeleton-shimmer" />
              <div className="h-3.5 w-14 rounded-full skeleton-shimmer" />
            </div>

            <div className="space-y-1.5 pt-0.5">
              <div className="h-3.5 w-full rounded-md skeleton-shimmer" />
              <div className="h-3.5 w-3/4 rounded-md skeleton-shimmer" />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <div className="h-4 w-10 rounded skeleton-shimmer" />
              <div className="h-3 w-12 rounded skeleton-shimmer" />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <div className="h-5 w-16 rounded-md skeleton-shimmer" />
              <div className="h-3.5 w-12 rounded-md skeleton-shimmer" />
            </div>
          </div>

          {/* Footer Placeholder */}
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
            <div className="h-3 w-20 rounded-full skeleton-shimmer" />
            <div className="h-3 w-14 rounded-full skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;

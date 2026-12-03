import React, { useContext } from 'react';
import Title from './Title';
import { ShopContext } from '../context/ShopContext';

const CartTotal = ({ discountAmount = 0, couponCode = "" }) => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

  const subtotal = Number(getCartAmount() || 0);
  const validDiscount = Math.min(subtotal, Math.max(0, Number(discountAmount) || 0));
  const shippingFee = subtotal === 0 ? 0 : Number(delivery_fee || 0);
  const total = subtotal === 0 ? 0 : Math.max(0, subtotal - validDiscount) + shippingFee;

  // Helper function for clean currency formatting
  const formatPrice = (amount) => {
    return Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className='w-full'>
      <div className='text-lg sm:text-2xl mb-2 sm:mb-4'>
        <Title text1={'CART'} text2={'TOTALS'} />
      </div>

      <div className='bg-gray-50/70 border border-gray-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-2xs space-y-2.5 sm:space-y-3.5'>
        {/* Subtotal */}
        <div className='flex justify-between items-center text-xs sm:text-sm text-gray-600'>
          <p className='font-medium'>Subtotal</p>
          <p className='font-bold text-gray-900'>
            {currency} {formatPrice(subtotal)}
          </p>
        </div>

        {/* Coupon Discount (when applied) */}
        {validDiscount > 0 && (
          <>
            <hr className='border-gray-200/70' />
            <div className='flex justify-between items-center text-xs sm:text-sm text-emerald-700'>
              <p className='font-semibold flex items-center gap-1.5'>
                <span>Coupon Discount</span>
                {couponCode && (
                  <span className='bg-emerald-100 text-emerald-800 text-[10px] font-black px-1.5 py-0.5 rounded uppercase'>
                    {couponCode}
                  </span>
                )}
              </p>
              <p className='font-bold'>
                − {currency} {formatPrice(validDiscount)}
              </p>
            </div>
          </>
        )}

        <hr className='border-gray-200/70' />

        {/* Delivery Charges */}
        <div className='flex justify-between items-center text-xs sm:text-sm text-gray-600'>
          <p className='font-medium'>Delivery Charges</p>
          <p className='font-bold text-gray-900'>
            {subtotal === 0 ? (
              `${currency} 0.00`
            ) : shippingFee === 0 ? (
              <span className='text-emerald-600 font-bold uppercase text-[10px] sm:text-xs tracking-wider bg-emerald-50 px-2 py-0.5 rounded'>
                Free
              </span>
            ) : (
              `${currency} ${formatPrice(shippingFee)}`
            )}
          </p>
        </div>

        <hr className='border-gray-200/70' />

        {/* Final Total */}
        <div className='flex justify-between items-center text-sm sm:text-base md:text-lg font-bold text-gray-900 pt-0.5'>
          <p>Final Total</p>
          <p className='text-base sm:text-lg md:text-xl font-black text-slate-900'>
            {currency} {formatPrice(total)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;

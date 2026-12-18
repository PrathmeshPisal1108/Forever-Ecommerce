import React, { useEffect, useState } from "react";

const PaymentSuccessModal = ({ data, onClose, onGoToOrders, onContinueShopping, isMobile = false }) => {
  const [countdown, setCountdown] = useState(isMobile ? 3 : 5);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onGoToOrders) onGoToOrders();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onGoToOrders]);

  const copyTxnId = () => {
    if (data?.txnId) {
      navigator.clipboard?.writeText(data.txnId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formattedAmount = Number(data?.amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/75 backdrop-blur-md animate-fadeIn">
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full max-w-md max-h-[92vh] overflow-y-auto overscroll-contain border border-slate-100 text-slate-800 transition-all transform scale-100">
        
        {/* Top Header Background */}
        <div className="bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700 px-4 sm:px-6 pt-6 sm:pt-8 pb-8 sm:pb-10 text-center text-white relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/10 blur-lg pointer-events-none" />

          {/* Animated Success Check Icon */}
          <div className="relative mx-auto w-16 h-16 sm:w-20 sm:h-20 mb-2.5 sm:mb-3 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-75" />
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-emerald-600 flex items-center justify-center shadow-lg transform transition duration-500 hover:scale-105">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 stroke-current text-emerald-600 stroke-[3.5] fill-none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            ORDER PLACED SUCCESSFULLY
          </h3>
          <p className="text-emerald-100 text-[11px] sm:text-xs mt-1 font-medium">
            {data?.method === "COD"
              ? "Your Cash on Delivery order is confirmed and ready for dispatch."
              : "Payment verified. Order confirmed & moving directly to tracking."}
          </p>
        </div>

        {/* Content Body */}
        <div className="px-4 sm:px-6 py-5 sm:py-6 space-y-4 sm:space-y-5 -mt-4 bg-white rounded-t-3xl relative z-10">
          
          {/* Amount Box */}
          <div className="text-center bg-emerald-50/70 border border-emerald-200/80 rounded-2xl py-3 px-4 shadow-2xs">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-emerald-700 uppercase block mb-0.5">
              Total Amount Paid
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              ₹{formattedAmount}
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-1 text-[10px] sm:text-[11px] text-emerald-700 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              <span>UPI Verified &amp; Payment Received</span>
            </div>
          </div>

          {/* Transaction & Order Summary Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-2.5 text-xs">
            {data?.orderId && (
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/70">
                <span className="text-slate-500 font-medium">Order ID</span>
                <span className="font-mono font-bold text-slate-900 text-[11px]">
                  #{String(data.orderId).slice(-10).toUpperCase()}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between pb-2 border-b border-slate-200/70">
              <span className="text-slate-500 font-medium">Transaction ID</span>
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-slate-800 text-[11px]">
                  {data?.txnId || "TXN-000000"}
                </span>
                <button
                  type="button"
                  onClick={copyTxnId}
                  title="Copy Transaction ID"
                  className="px-1.5 py-0.5 rounded text-[10px] bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition cursor-pointer"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {data?.bankOrApp && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Bank / UPI App</span>
                <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                  {data.bankOrApp}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Date &amp; Time</span>
              <span className="font-semibold text-slate-700">
                {data?.date || new Date().toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-slate-200/70">
              <span className="text-slate-500 font-medium">Payment Status</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                {data?.method === "COD" ? "✓ CASH ON DELIVERY" : "✓ VERIFIED & PAID"}
              </span>
            </div>
          </div>

          {/* Auto Redirect Countdown */}
          <div className="bg-sky-50 border border-sky-100 rounded-xl px-3.5 py-2.5 text-center">
            <p className="text-xs text-sky-800 font-medium">
              Opening Live Order Tracking in{" "}
              <span className="font-extrabold text-sky-600 text-sm">{countdown}</span> seconds…
            </p>
            <div className="w-full bg-sky-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-sky-600 h-full rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${(countdown / (isMobile ? 3 : 5)) * 100}%` }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={onGoToOrders}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-extrabold text-sm shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>📦 View My Orders →</span>
            </button>
            <button
              type="button"
              onClick={onContinueShopping}
              className="w-full py-2.5 px-4 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessModal;

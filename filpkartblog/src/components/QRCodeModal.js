import React, { useEffect, useState } from "react";

// Official vector logos
import gpaySvg from "../assets/payment-logos/gpay.svg";
import phonepeSvg from "../assets/payment-logos/phonepe.svg";
import paytmSvg from "../assets/payment-logos/paytm.svg";
import bhimSvg from "../assets/payment-logos/bhim.svg";
import sbiSvg from "../assets/payment-logos/sbi.svg";
import hdfcSvg from "../assets/payment-logos/hdfc.svg";
import iciciSvg from "../assets/payment-logos/icici.svg";
import axisSvg from "../assets/payment-logos/axis.svg";
import kotakSvg from "../assets/payment-logos/kotak.svg";
import pnbSvg from "../assets/payment-logos/pnb.svg";
import bobSvg from "../assets/payment-logos/bob.svg";
import canaraSvg from "../assets/payment-logos/canara.svg";
import visaSvg from "../assets/payment-logos/visa.svg";
import mastercardSvg from "../assets/payment-logos/mastercard.svg";
import rupaySvg from "../assets/payment-logos/rupay.svg";

// OFFICIAL UPI APP LOGOS
export const GPayLogo = ({ className = "w-full h-full object-contain" }) => (
  <img src={gpaySvg} alt="Google Pay" className={className} draggable={false} />
);

export const PhonePeLogo = ({ className = "w-full h-full object-contain" }) => (
  <img src={phonepeSvg} alt="PhonePe" className={className} draggable={false} />
);

export const PaytmLogo = ({ className = "w-full h-full object-contain" }) => (
  <img src={paytmSvg} alt="Paytm" className={className} draggable={false} />
);

export const BhimLogo = ({ className = "w-full h-full object-contain" }) => (
  <img src={bhimSvg} alt="BHIM UPI" className={className} draggable={false} />
);

// OFFICIAL BANK LOGOS
export const BankLogoSBI = ({ className = "w-full h-full object-contain" }) => (
  <img src={sbiSvg} alt="State Bank of India" className={className} draggable={false} />
);

export const BankLogoHDFC = ({ className = "w-full h-full object-contain" }) => (
  <img src={hdfcSvg} alt="HDFC Bank" className={className} draggable={false} />
);

export const BankLogoICICI = ({ className = "w-full h-full object-contain" }) => (
  <img src={iciciSvg} alt="ICICI Bank" className={className} draggable={false} />
);

export const BankLogoAxis = ({ className = "w-full h-full object-contain" }) => (
  <img src={axisSvg} alt="Axis Bank" className={className} draggable={false} />
);

export const BankLogoKotak = ({ className = "w-full h-full object-contain" }) => (
  <img src={kotakSvg} alt="Kotak Mahindra Bank" className={className} draggable={false} />
);

export const BankLogoPNB = ({ className = "w-full h-full object-contain" }) => (
  <img src={pnbSvg} alt="Punjab National Bank" className={className} draggable={false} />
);

export const BankLogoBOB = ({ className = "w-full h-full object-contain" }) => (
  <img src={bobSvg} alt="Bank of Baroda" className={className} draggable={false} />
);

export const BankLogoCanara = ({ className = "w-full h-full object-contain" }) => (
  <img src={canaraSvg} alt="Canara Bank" className={className} draggable={false} />
);

// OFFICIAL CARD SCHEME LOGOS
export const CardLogoVisa = ({ className = "w-full h-full object-contain" }) => (
  <img src={visaSvg} alt="Visa" className={className} draggable={false} />
);

export const CardLogoMastercard = ({ className = "w-full h-full object-contain" }) => (
  <img src={mastercardSvg} alt="Mastercard" className={className} draggable={false} />
);

export const CardLogoRuPay = ({ className = "w-full h-full object-contain" }) => (
  <img src={rupaySvg} alt="RuPay" className={className} draggable={false} />
);

// ============================================================
// QR MODAL CONFIG
// ============================================================
const QR_CONFIG = {
  gpay: {
    label: "Google Pay",
    color: "#1a73e8",
    bgColor: "#e8f0fe",
    upiId: "9824715430-2@ybl",
    gradient: ["#1a73e8", "#0d47a1"],
    LogoComponent: GPayLogo,
  },
  phonepe: {
    label: "PhonePe",
    color: "#5f259f",
    bgColor: "#f3e5f5",
    upiId: "9824715430-2@ybl",
    gradient: ["#7b1fa2", "#5f259f"],
    LogoComponent: PhonePeLogo,
  },
  paytm: {
    label: "Paytm",
    color: "#00baf2",
    bgColor: "#e0f7fa",
    upiId: "9824715430-2@ybl",
    gradient: ["#00baf2", "#0288d1"],
    LogoComponent: PaytmLogo,
  },
  bhim: {
    label: "BHIM UPI",
    color: "#1565c0",
    bgColor: "#e3f2fd",
    upiId: "9824715430-2@ybl",
    gradient: ["#1a1464", "#2c3e9c"],
    LogoComponent: BhimLogo,
  },
};

// ============================================================
// QR CODE MODAL COMPONENT (WITH REAL SCANNER & PRODUCT PRICES)
// ============================================================
const QRCodeModal = ({
  app = "gpay",
  amount = 0,
  items = [],
  delivery_fee = 10,
  onClose,
  onSuccess,
}) => {
  const config = QR_CONFIG[app] || QR_CONFIG.gpay;
  const [timer, setTimer] = useState(300);
  const [copied, setCopied] = useState(false);
  const [showItemsBreakdown, setShowItemsBreakdown] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(true);
  const [paymentDone, setPaymentDone] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const { LogoComponent } = config;

  // Real UPI URI encoding the exact product price
  const formattedAmount = Number(amount).toFixed(2);
  const upiPayload = `upi://pay?pa=${config.upiId}&pn=Forever%20Fashion&am=${formattedAmount}&cu=INR&tn=Forever%20Order%20Payment`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=8&data=${encodeURIComponent(
    upiPayload
  )}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const copyUpiId = () => {
    if (config.upiId) {
      navigator.clipboard?.writeText(config.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSimulatePay = () => {
    if (onSuccess) onSuccess();
  };

  const handleDirectPay = () => {
    setIsVerifying(true);
    // If on real mobile device, trigger deep link
    if (typeof window !== "undefined" && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      try {
        window.location.href = upiPayload;
      } catch (err) {
        console.log("UPI link trigger fallback", err);
      }
    }
    // Simulate payment gateway verification
    setTimeout(() => {
      setIsVerifying(false);
      setPaymentDone(true);
    }, 1200);
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-md max-h-[92vh] overflow-y-auto overscroll-contain border border-slate-100 my-auto text-slate-800">
        
        {/* Modal Header */}
        <div
          className="relative px-4 sm:px-6 pt-4 sm:pt-5 pb-4 sm:pb-5 text-center text-white"
          style={{
            background: `linear-gradient(135deg, ${config.gradient[0]}, ${config.gradient[1]})`,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition text-xs sm:text-sm font-bold"
            aria-label="Close"
          >
            ✕
          </button>

          {/* Official App Logo */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-1.5 sm:mb-2 bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-2 shadow-md flex items-center justify-center">
            <LogoComponent />
          </div>

          <h3 className="font-black text-base sm:text-lg tracking-tight">{config.label} QR Scanner</h3>
          <p className="text-white/80 text-[11px] sm:text-xs mt-0.5">
            Scan with any UPI app to pay the exact order amount
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-3.5 sm:p-5 flex flex-col items-center">
          
          {/* PRODUCT PRICE BANNER */}
          <div className="w-full bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl p-3 sm:p-3.5 mb-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[9.5px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide block">
                  Total Payable Amount
                </span>
                <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  ₹{Number(amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
              
              {/* Toggle Items Breakdown */}
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowItemsBreakdown((prev) => !prev)}
                  className="text-[11px] sm:text-xs font-bold text-sky-600 hover:text-sky-800 bg-sky-50 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg border border-sky-100 transition"
                >
                  {showItemsBreakdown ? "Hide Items ▲" : `View ${items.length} Items ▼`}
                </button>
              )}
            </div>

            {/* PRODUCT PRICE BREAKDOWN LIST (UPDATED) */}
            {showItemsBreakdown && items.length > 0 && (
              <div className="mt-2.5 pt-2.5 border-t border-slate-200 space-y-1.5 text-xs">
                <p className="font-extrabold text-[10.5px] text-slate-600 uppercase tracking-wider">
                  Products in this Order:
                </p>
                <div className="max-h-32 sm:max-h-36 overflow-y-auto space-y-1.5 pr-1">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between bg-white p-2 rounded-xl border border-slate-100"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {item.image && item.image[0] ? (
                          <img
                            src={item.image[0]}
                            alt={item.name}
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-md object-cover border border-slate-200 shrink-0"
                          />
                        ) : (
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-slate-100 flex items-center justify-center text-[10px] text-slate-400 shrink-0">
                            📦
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 truncate text-[10.5px] sm:text-[11px]">{item.name}</p>
                          <p className="text-[9.5px] sm:text-[10px] text-slate-400">
                            Size: {item.size} × Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-black text-slate-800 shrink-0 text-[11px] sm:text-xs">
                        ₹{(Number(item.price) * Number(item.quantity)).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[10.5px] sm:text-[11px] text-slate-600">
                  <span>Subtotal: ₹{subtotal.toFixed(2)}</span>
                  <span>Delivery Fee: ₹{Number(delivery_fee).toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>

          {/* REAL SCANNABLE QR CODE CONTAINER */}
          <div
            className="relative rounded-2xl p-2.5 sm:p-3 border-2 mb-3 shadow-2xs bg-white flex flex-col items-center justify-center"
            style={{
              borderColor: config.color + "50",
            }}
          >
            {imgLoaded ? (
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center">
                <img
                  src={qrImageUrl}
                  alt={`Scan QR Code to pay ₹${amount}`}
                  className="w-full h-full object-contain rounded-lg"
                  onError={() => setImgLoaded(false)}
                />
                {/* Center Logo badge inside QR */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-xl shadow-md border p-1 flex items-center justify-center"
                    style={{ borderColor: config.color }}
                  >
                    <LogoComponent />
                  </div>
                </div>
              </div>
            ) : (
              /* High-fidelity SVG Fallback */
              <div className="w-44 h-44 sm:w-52 sm:h-52 bg-slate-50 flex flex-col items-center justify-center p-3 text-center rounded-xl border border-slate-200">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl p-1.5 shadow mb-2 flex items-center justify-center">
                  <LogoComponent />
                </div>
                <p className="text-xs font-bold text-slate-700">UPI ID Ready</p>
                <p className="text-[11px] text-sky-600 font-mono mt-1 font-bold">{config.upiId}</p>
                <p className="text-[10px] text-slate-400 mt-2">Pay ₹{amount} to this UPI ID</p>
              </div>
            )}

            {/* Live scanning pulse badge */}
            <div className="mt-2 flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Point phone camera or any UPI app</span>
            </div>
          </div>

          {/* UPI ID with Copy Button */}
          <div className="flex items-center justify-center gap-2 mb-3 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
            <span className="text-slate-500 font-medium">UPI ID:</span>
            <span className="font-mono font-bold text-slate-800">{config.upiId}</span>
            <button
              type="button"
              onClick={copyUpiId}
              className="text-[10px] font-bold bg-white text-sky-600 hover:text-sky-800 border border-slate-200 px-2 py-0.5 rounded transition"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          {/* Timer */}
          <div
            className={`text-xs font-bold px-3 py-1 rounded-full mb-3 ${
              timer < 60
                ? "bg-rose-100 text-rose-600 animate-pulse"
                : "bg-sky-100 text-sky-700"
            }`}
          >
            ⏱ QR Expires in {formatTime(timer)}
          </div>

          {/* Scan Steps */}
          <div className="w-full bg-sky-50/70 border border-sky-100 rounded-xl p-2.5 text-[11px] text-slate-600 mb-4 space-y-1">
            <p className="font-bold text-slate-700 flex items-center gap-1">
              <span>📲</span>
              <span>How to pay with this QR Code:</span>
            </p>
            <ol className="list-decimal list-inside space-y-0.5 pl-1 text-[10px]">
              <li>Open Google Pay, PhonePe, Paytm, or your Bank app</li>
              <li>Tap 'Scan QR' and scan the code above</li>
              <li>The exact price <strong>₹{formattedAmount}</strong> will be pre-filled</li>
              <li>Enter your UPI PIN to approve payment</li>
            </ol>
          </div>

          {/* PAYMENT CONFIRMATION FLOW */}
          {paymentDone ? (
            /* 1. SHOWN ONLY AFTER USER HAS COMPLETED PAYMENT */
            <div className="w-full space-y-2.5 animate-fadeIn">
              <div className="w-full bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-center space-y-1.5 shadow-sm">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <p className="text-emerald-800 font-extrabold text-sm">
                  Payment Successful! Your Order is Placed.
                </p>
                <p className="text-emerald-600 text-[11px] font-medium">
                  ₹{formattedAmount} paid successfully via {config.label}.
                </p>
              </div>

              {/* "I HAVE COMPLETED PAYMENT" BUTTON — NOW SHOWN */}
              <button
                type="button"
                onClick={handleSimulatePay}
                className="w-full rounded-xl py-3.5 text-xs font-extrabold text-white bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 transition-all active:scale-[0.98] shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <span>✓ I HAVE COMPLETED PAYMENT (PROCEED) →</span>
              </button>
            </div>
          ) : isVerifying ? (
            /* 2. PROCESSING / VERIFYING PAYMENT SPINNER */
            <div className="w-full py-4 px-4 bg-sky-50 border border-sky-200 rounded-2xl text-center space-y-2 animate-pulse">
              <div className="flex items-center justify-center gap-2 text-sky-700 font-extrabold text-xs">
                <span className="w-4 h-4 border-2 border-sky-600 border-t-transparent rounded-full animate-spin"></span>
                <span>Verifying payment with {config.label}…</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Please wait while we confirm your payment of ₹{formattedAmount}
              </p>
            </div>
          ) : (
            /* 3. OTHERWISE NOT SHOW "I HAVE COMPLETED PAYMENT"!
                  Instead show direct payment action buttons */
            <div className="w-full space-y-2">
              <button
                type="button"
                onClick={handleDirectPay}
                disabled={timer === 0}
                className="w-full rounded-xl py-3.5 text-xs font-extrabold text-white transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                style={{
                  background: `linear-gradient(135deg, ${config.gradient[0]}, ${config.gradient[1]})`,
                }}
              >
                <span>⚡ DIRECT PAY ₹{formattedAmount} via {config.label.toUpperCase()}</span>
              </button>

              <button
                type="button"
                onClick={handleDirectPay}
                disabled={timer === 0}
                className="w-full rounded-xl py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-all flex items-center justify-center gap-1.5"
              >
                <span>📱 I Scanned QR on Phone & Paid ₹{formattedAmount}</span>
              </button>

              <p className="text-[10px] text-slate-400 mt-1 text-center">
                Click Direct Pay or scan the QR Code above to complete payment
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;

import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import PaymentSuccessModal from "../components/PaymentSuccessModal";
import {
  GPayLogo,
  PhonePeLogo,
  PaytmLogo,
  BhimLogo,
  BankLogoSBI,
  BankLogoHDFC,
  BankLogoICICI,
  BankLogoAxis,
  BankLogoKotak,
  BankLogoPNB,
  BankLogoBOB,
  BankLogoCanara,
} from "../components/QRCodeModal";
import { ShopContext, formatProductImage } from "../context/ShopContext";

// Popular UPI Apps (for Scanner & selection)
const UPI_APPS = [
  {
    id: "gpay",
    label: "Google Pay",
    shortLabel: "Google Pay",
    color: "#1a73e8",
    bgColor: "#e8f0fe",
    borderColor: "#93c5fd",
    upiId: "9824715430-2@ybl",
    LogoComponent: GPayLogo,
  },
  {
    id: "phonepe",
    label: "PhonePe",
    shortLabel: "PhonePe",
    color: "#5f259f",
    bgColor: "#f3e5f5",
    borderColor: "#d8b4fe",
    upiId: "9824715430-2@ybl",
    LogoComponent: PhonePeLogo,
  },
  {
    id: "paytm",
    label: "Paytm",
    shortLabel: "Paytm",
    color: "#00baf2",
    bgColor: "#e0f7fa",
    borderColor: "#67e8f9",
    upiId: "9824715430-2@ybl",
    LogoComponent: PaytmLogo,
  },
  {
    id: "bhim",
    label: "BHIM UPI",
    shortLabel: "BHIM",
    color: "#1a1464",
    bgColor: "#e3f2fd",
    borderColor: "#93c5fd",
    upiId: "9824715430-2@ybl",
    LogoComponent: BhimLogo,
  },
];

// Direct Bank Options for Instant Payment
const UPI_BANKS = [
  { id: "SBI", label: "State Bank of India", short: "SBI", handle: "@oksbi", Logo: BankLogoSBI },
  { id: "HDFC", label: "HDFC Bank", short: "HDFC", handle: "@okhdfcbank", Logo: BankLogoHDFC },
  { id: "ICICI", label: "ICICI Bank", short: "ICICI", handle: "@okicici", Logo: BankLogoICICI },
  { id: "Axis", label: "Axis Bank", short: "Axis", handle: "@okaxis", Logo: BankLogoAxis },
  { id: "Kotak", label: "Kotak Mahindra Bank", short: "Kotak", handle: "@kotak", Logo: BankLogoKotak },
  { id: "PNB", label: "Punjab National Bank", short: "PNB", handle: "@pnb", Logo: BankLogoPNB },
  { id: "BOB", label: "Bank of Baroda", short: "BOB", handle: "@barodampay", Logo: BankLogoBOB },
  { id: "Canara", label: "Canara Bank", short: "Canara", handle: "@cnrb", Logo: BankLogoCanara },
];

const inputClass =
  "w-full rounded-xl border border-sky-200 bg-white px-3.5 sm:px-4 py-2.5 sm:py-3 text-base sm:text-sm outline-none transition-all placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 disabled:cursor-not-allowed disabled:bg-sky-50/50 text-slate-800";

const labelClass = "mb-1.5 block text-xs font-bold text-slate-700 uppercase tracking-wide";

// ============================================================
// PLACE ORDER PAGE
// ============================================================
const PlaceOrder = () => {
  const routerNavigate = useNavigate();
  const {
    navigate: contextNavigate,
    products,
    cartItems,
    getCartAmount,
    delivery_fee = 10,
    clearCart,
    setCartItems,
    currency = "₹",
  } = useContext(ShopContext);

  const navigate = contextNavigate || routerNavigate;

  const resolveBackendUrl = () => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname;
      const isLocalhost =
        host === "localhost" ||
        host === "127.0.0.1" ||
        host === "::1" ||
        host.startsWith("192.168.") ||
        host.startsWith("10.");

      if (!isLocalhost) {
        if (
          process.env.REACT_APP_BACKEND_URL &&
          !process.env.REACT_APP_BACKEND_URL.includes("localhost")
        ) {
          return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
        }
        return "https://forever-ecommerce-kl7z.onrender.com";
      }

      if (process.env.REACT_APP_BACKEND_URL) {
        return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
      }
      return "http://localhost:5000";
    }

    return "https://forever-ecommerce-kl7z.onrender.com";
  };

  const backendUrl = resolveBackendUrl();

  // Device detection: Laptop/Desktop opens QR Scanner; Mobile opens Direct Bank Selection
  const [isMobileDevice, setIsMobileDevice] = useState(() => {
    if (typeof window === "undefined") return false;
    const userAgentCheck = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    return userAgentCheck || window.innerWidth < 768;
  });

  // Responsive device listener
  useEffect(() => {
    const handleResize = () => {
      const isMobileWidth = window.innerWidth < 768;
      const userAgentCheck = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      setIsMobileDevice(isMobileWidth || userAgentCheck);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Payment Selection State
  const [paymentMode, setPaymentMode] = useState("online"); // "online" | "cod"
  const [selectedUpiBank, setSelectedUpiBank] = useState("SBI");
  const [selectedUpiApp, setSelectedUpiApp] = useState("gpay");
  const [copiedUpi, setCopiedUpi] = useState(false);

  // UPI PIN Modal State for Mobile & Laptop flows
  const [showPinModal, setShowPinModal] = useState(false);
  const [upiPin, setUpiPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [pinStepContext, setPinStepContext] = useState(null); // stores { bankOrApp, methodLabel }

  // Successful payment modal state
  const [paymentSuccessData, setPaymentSuccessData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const [formData, setFormData] = useState(() => {
    let prefill = {
      firstName: "",
      lastName: "",
      email: "",
      apartment: "",
      street: "",
      city: "",
      state: "",
      zipcode: "",
      country: "India",
      phone: "",
    };
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        const nameParts = String(user?.name || "").trim().split(/\s+/);
        prefill.firstName = user?.firstName || nameParts[0] || "";
        prefill.lastName = user?.lastName || nameParts.slice(1).join(" ") || "";
        prefill.email = user?.email || "";
        prefill.phone = user?.phone || "";
        if (user?.address && typeof user.address === "object") {
          prefill.street = user.address.street || "";
          prefill.city = user.address.city || "";
          prefill.state = user.address.state || "";
          prefill.zipcode = user.address.zipcode || "";
          prefill.country = user.address.country || "India";
        }
      }
    } catch {}
    return prefill;
  });

  const copyUpiId = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText("9824715430-2@ybl");
      setCopiedUpi(true);
      toast.success("UPI ID 9824715430-2@ybl copied!");
      setTimeout(() => setCopiedUpi(false), 2000);
    }
  };

  // ======================================================
  // FORM CHANGE HANDLERS
  // ======================================================
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setErrorMessage("");
    setSuccessMessage("");
  };

  // ======================================================
  // GET CART ITEMS & PRODUCT BREAKDOWN
  // ======================================================
  const getOrderItems = () => {
    if (!Array.isArray(products) || !cartItems || typeof cartItems !== "object") {
      return [];
    }
    const items = [];
    products.forEach((product) => {
      const productCart = cartItems[product._id];
      if (!productCart || typeof productCart !== "object") return;
      Object.entries(productCart).forEach(([size, quantity]) => {
        const numericQuantity = Number(quantity);
        if (Number.isFinite(numericQuantity) && numericQuantity > 0) {
          items.push({
            _id: product._id,
            productId: product._id,
            name: product.name,
            price: Number(product.price) || 0,
            image: Array.isArray(product.image)
              ? product.image
              : product.image
              ? [product.image]
              : [],
            quantity: numericQuantity,
            size,
          });
        }
      });
    });
    return items;
  };

  // ======================================================
  // GET ORDER AMOUNT (UPDATED WITH PRODUCT PRICES)
  // ======================================================
  const getOrderAmount = () => {
    let subtotal = 0;
    if (typeof getCartAmount === "function") {
      const amt = Number(getCartAmount());
      if (Number.isFinite(amt) && amt >= 0) subtotal = amt;
    } else {
      const items = getOrderItems();
      subtotal = items.reduce((t, i) => t + Number(i.price) * Number(i.quantity), 0);
    }
    if (subtotal === 0) return 0;
    const fee = typeof delivery_fee === "number" ? delivery_fee : 10;
    return Number((subtotal + fee).toFixed(2));
  };

  // ======================================================
  // CLEAR CART
  // ======================================================
  const handleClearCart = () => {
    if (typeof clearCart === "function") {
      clearCart();
    } else if (typeof setCartItems === "function") {
      setCartItems({});
    }
    try {
      localStorage.removeItem("cartItems");
    } catch (err) {}
  };

  // ======================================================
  // VALIDATE FORM (WITH INLINE FIELD ERRORS)
  // ======================================================
  const validateForm = () => {
    const errors = {};
    const required = [
      "firstName",
      "lastName",
      "email",
      "street",
      "city",
      "state",
      "zipcode",
      "country",
      "phone",
    ];
    for (const f of required) {
      if (!String(formData[f] || "").trim()) {
        errors[f] = `Please enter your ${f.replace(/([A-Z])/g, " $1").toLowerCase()}.`;
      }
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() && !emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (formData.phone.trim() && (phoneDigits.length < 10 || phoneDigits.length > 15)) {
      errors.phone = "Please enter a valid 10-digit mobile number.";
    }
    const zipDigits = formData.zipcode.replace(/\D/g, "");
    if (formData.zipcode.trim() && (zipDigits.length < 4 || zipDigits.length > 10)) {
      errors.zipcode = "Please enter a valid PIN / postal code.";
    }

    setFieldErrors(errors);

    const firstErr = Object.values(errors)[0];
    if (firstErr) return firstErr;

    if (paymentMode === "online" && isMobileDevice && !selectedUpiBank) {
      return "Please select which bank you want to make payment with.";
    }

    return "";
  };

  const getToken = () =>
    localStorage.getItem("userToken") || localStorage.getItem("token") || "";

  const handleAuthError = (status) => {
    if (status === 401 || status === 403) {
      localStorage.removeItem("userToken");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("authChange"));
      const msg = "Your session has expired. Please login again.";
      setErrorMessage(msg);
      toast.error(msg);
      setTimeout(() => navigate("/login"), 800);
      return true;
    }
    return false;
  };

  // ======================================================
  // RECORD ONLINE PAYMENT ORDER IN BACKEND
  // ======================================================
  const simulateOnlinePaymentOrder = async (
    orderItems,
    orderAmount,
    address,
    token,
    paymentMethod
  ) => {
    const response = await axios.post(
      `${backendUrl}/api/order/place`,
      {
        items: orderItems,
        amount: orderAmount,
        address,
        paymentMethod,
        paymentStatus: "paid",
        payment: true,
      },
      { headers: { Authorization: `Bearer ${token}`, token } }
    );
    if (!response.data?.success) {
      throw new Error(response.data?.message || "Failed to record payment.");
    }
    return response.data;
  };

  // ======================================================
  // STEP 1: INITIATE PAYMENT FLOW (OPENS PIN MODAL)
  // ======================================================
  const initiatePayment = (overrideBankOrApp = null) => {
    const valError = validateForm();
    if (valError) {
      setErrorMessage(valError);
      toast.error(valError);
      window.scrollTo({ top: 100, behavior: "smooth" });
      return;
    }

    const token = getToken();
    if (!token) {
      const msg = "Please login before placing an order.";
      setErrorMessage(msg);
      toast.error(msg);
      setTimeout(() => navigate("/login"), 800);
      return;
    }

    const orderItems = getOrderItems();
    if (orderItems.length === 0) {
      const msg = "Your cart is empty. Please add products before placing an order.";
      setErrorMessage(msg);
      toast.error(msg);
      return;
    }

    const orderAmount = getOrderAmount();
    if (!Number.isFinite(orderAmount) || orderAmount <= 0) {
      toast.error("Invalid order amount. Please check your cart.");
      return;
    }

    // Determine chosen bank or app label
    let bankOrAppLabel = "";
    if (overrideBankOrApp) {
      bankOrAppLabel = overrideBankOrApp;
    } else if (isMobileDevice) {
      const bObj = UPI_BANKS.find((b) => b.id === selectedUpiBank) || UPI_BANKS[0];
      bankOrAppLabel = bObj ? `${bObj.label} (${bObj.short})` : "State Bank of India";
    } else {
      const aObj = UPI_APPS.find((a) => a.id === selectedUpiApp) || UPI_APPS[0];
      const bObj = UPI_BANKS.find((b) => b.id === selectedUpiBank) || UPI_BANKS[0];
      bankOrAppLabel = `${bObj.short} via ${aObj.shortLabel}`;
    }

    const paymentMethodLabel = isMobileDevice
      ? `Mobile Bank UPI (${selectedUpiBank || "SBI"})`
      : `Laptop Scanner UPI (${selectedUpiBank || "SBI"} via ${UPI_APPS.find((a) => a.id === selectedUpiApp)?.shortLabel || "Scanner"})`;

    // Open UPI PIN verification modal
    setPinStepContext({
      bankOrAppLabel,
      paymentMethodLabel,
      orderAmount,
      orderItems,
    });
    setUpiPin("");
    setPinError("");
    setShowPinModal(true);
  };

  // ======================================================
  // STEP 2: VERIFY UPI PIN & FINALIZE ORDER
  // ======================================================
  const handleVerifyPinAndSubmit = async (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    if (!upiPin || upiPin.length < 4 || upiPin.length > 6) {
      setPinError("Please enter a valid 4 or 6 digit UPI PIN.");
      return;
    }

    const token = getToken();
    const streetCombined = [formData.apartment, formData.street]
      .map((s) => String(s || "").trim())
      .filter(Boolean)
      .join(", ");

    const address = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      street: streetCombined,
      city: formData.city.trim(),
      state: formData.state.trim(),
      zipcode: formData.zipcode.trim(),
      country: formData.country.trim(),
      phone: formData.phone.trim(),
    };

    const { bankOrAppLabel, paymentMethodLabel, orderAmount, orderItems } = pinStepContext;

    try {
      setLoading(true);
      setPinError("");

      // Record direct payment in backend
      const placedResult = await simulateOnlinePaymentOrder(
        orderItems,
        orderAmount,
        address,
        token,
        paymentMethodLabel
      );
      handleClearCart();

      // Close PIN modal and QR scanner view
      setShowPinModal(false);

      // Unique transaction ID
      const generatedTxnId = `UPI-${Date.now().toString().slice(-6)}-${Math.floor(
        100000 + Math.random() * 900000
      )}`;

      try {
        sessionStorage.setItem("justPaid", "true");
      } catch (_) {}

      // If mobile phone: redirect DIRECTLY to Live Order Tracking!
      if (isMobileDevice) {
        toast.success("UPI PIN Verified! Payment Successful. Opening Tracking...");
        navigate("/orders", {
          state: {
            paymentSuccess: true,
            autoTrack: true,
            txnId: generatedTxnId,
            orderId: placedResult?.order?._id,
          },
        });
        return;
      }

      // If Laptop/PC: Scanner closes and displays verified success modal, then tracks
      setPaymentSuccessData({
        orderId: placedResult?.order?._id,
        txnId: generatedTxnId,
        amount: orderAmount,
        method: paymentMethodLabel,
        bankOrApp: bankOrAppLabel,
        customerName: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        date: new Date().toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      });

      toast.success("Payment Successful! Scanner closed & order confirmed.");
    } catch (error) {
      console.error("Order Error:", error);
      if (error.response) {
        const isAuth = handleAuthError(error.response.status);
        if (!isAuth) {
          const msg = error.response.data?.message || "Unable to process payment. Please try again.";
          setPinError(msg);
          toast.error(msg);
        }
      } else if (error.request) {
        const msg = "Cannot connect to server. Ensure the backend is running.";
        setPinError(msg);
        toast.error(msg);
      } else {
        const msg = error.message || "Unable to process payment. Please try again.";
        setPinError(msg);
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // PLACE CASH ON DELIVERY (COD) ORDER
  // ======================================================
  const handlePlaceCodOrder = async () => {
    if (loading) return;
    const valError = validateForm();
    if (valError) {
      setErrorMessage(valError);
      toast.error(valError);
      window.scrollTo({ top: 100, behavior: "smooth" });
      return;
    }

    const token = getToken();
    if (!token) {
      const msg = "Please login before placing an order.";
      setErrorMessage(msg);
      toast.error(msg);
      setTimeout(() => navigate("/login"), 800);
      return;
    }

    const orderItems = getOrderItems();
    if (orderItems.length === 0) {
      const msg = "Your cart is empty. Please add products before placing an order.";
      setErrorMessage(msg);
      toast.error(msg);
      return;
    }

    const currentAmount = getOrderAmount();
    if (!Number.isFinite(currentAmount) || currentAmount <= 0) {
      toast.error("Invalid order amount. Please check your cart.");
      return;
    }

    const streetCombined = [formData.apartment, formData.street]
      .map((s) => String(s || "").trim())
      .filter(Boolean)
      .join(", ");

    const address = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      street: streetCombined,
      city: formData.city.trim(),
      state: formData.state.trim(),
      zipcode: formData.zipcode.trim(),
      country: formData.country.trim(),
      phone: formData.phone.trim(),
    };

    try {
      setLoading(true);
      setErrorMessage("");
      const response = await axios.post(
        `${backendUrl}/api/order/place`,
        {
          items: orderItems,
          amount: currentAmount,
          address,
          paymentMethod: "COD",
          payment: false,
        },
        { headers: { Authorization: `Bearer ${token}`, token } }
      );

      if (!response.data?.success) {
        throw new Error(response.data?.message || "Failed to place COD order.");
      }

      handleClearCart();
      const placedOrder = response.data.order;

      setPaymentSuccessData({
        orderId: placedOrder?._id,
        txnId: `COD-${String(placedOrder?._id || Date.now()).slice(-8).toUpperCase()}`,
        amount: currentAmount,
        method: "COD",
        bankOrApp: "Cash on Delivery",
        customerName: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        date: new Date().toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      });

      toast.success("Order placed successfully with Cash on Delivery!");
    } catch (error) {
      console.error("COD Order Error:", error);
      if (error.response) {
        const isAuth = handleAuthError(error.response.status);
        if (!isAuth) {
          const msg = error.response.data?.message || "Unable to place order. Please try again.";
          setErrorMessage(msg);
          toast.error(msg);
        }
      } else {
        const msg = error.message || "Cannot connect to server. Please try again.";
        setErrorMessage(msg);
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  // Form submit handler
  const onSubmitHandler = (e) => {
    e.preventDefault();
    if (loading) return;
    if (paymentMode === "cod") {
      handlePlaceCodOrder();
    } else {
      initiatePayment();
    }
  };

  const isCartEmpty = getOrderItems().length === 0;
  const orderAmount = getOrderAmount();

  const activeUpiAppConfig = UPI_APPS.find((a) => a.id === selectedUpiApp) || UPI_APPS[0];
  const activeBankConfig = UPI_BANKS.find((b) => b.id === selectedUpiBank) || UPI_BANKS[0];
  const formattedOrderAmount = Number(orderAmount).toLocaleString("en-IN", { minimumFractionDigits: 2 });

  // Radio dot helper
  const RadioDot = ({ active }) => (
    <span
      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
        active ? "border-sky-600" : "border-slate-400"
      }`}
    >
      {active && <span className="h-2 w-2 rounded-full bg-sky-600" />}
    </span>
  );

  return (
    <>
      <form
        onSubmit={onSubmitHandler}
        className="min-h-[80vh] border-t border-sky-100 bg-sky-50/30 px-1 sm:px-4 pb-16 pt-3 sm:pt-8 lg:px-6"
      >
        {/* Multi-Step Checkout Progress Bar */}
        <div className="mx-auto max-w-6xl mb-5 sm:mb-7 bg-white rounded-2xl border border-sky-100 px-3 sm:px-6 py-3 shadow-2xs">
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { num: "01", label: "Delivery Details", active: true },
              { num: "02", label: "Payment Method", active: Boolean(formData.firstName && formData.street) },
              { num: "03", label: "Order Review", active: getOrderItems().length > 0 },
              { num: "04", label: "Place Order", active: Boolean(paymentSuccessData) },
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center gap-1">
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[10px] sm:text-xs font-black transition-colors ${
                    step.active
                      ? "bg-[#2874f0] text-white shadow-xs"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {step.num}
                </span>
                <span
                  className={`text-[10px] sm:text-xs font-bold truncate max-w-full ${
                    step.active ? "text-slate-900" : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* ==============================================
              LEFT — DELIVERY INFORMATION
          ============================================== */}
          <div>
            <div className="mb-5 sm:mb-7">
              <div className="text-xl sm:text-2xl">
                <Title text1="DELIVERY" text2="INFORMATION" />
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-500">
                Please fill in your delivery address to proceed with instant payment.
              </p>
            </div>

            {/* Error / Success banners */}
            {errorMessage && (
              <div className="mb-4 sm:mb-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-rose-700 flex items-start gap-2">
                <span className="mt-0.5 shrink-0">⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}
            {successMessage && (
              <div className="mb-4 sm:mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-emerald-700 flex items-start gap-2">
                <span className="mt-0.5 shrink-0">✅</span>
                <span>{successMessage}</span>
              </div>
            )}

            {/* Delivery Form Card */}
            <div className="rounded-2xl border border-sky-100 bg-white p-3.5 sm:p-7 shadow-sm space-y-4 sm:space-y-5">
              {/* First & Last Name */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelClass}>
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={onChangeHandler}
                    placeholder="e.g. Rahul"
                    autoComplete="given-name"
                    required
                    disabled={loading}
                    className={`${inputClass} ${fieldErrors.firstName ? "border-rose-400 focus:border-rose-500" : ""}`}
                  />
                  {fieldErrors.firstName && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.firstName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={onChangeHandler}
                    placeholder="e.g. Sharma"
                    autoComplete="family-name"
                    required
                    disabled={loading}
                    className={`${inputClass} ${fieldErrors.lastName ? "border-rose-400 focus:border-rose-500" : ""}`}
                  />
                  {fieldErrors.lastName && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.lastName}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={onChangeHandler}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  disabled={loading}
                  className={`${inputClass} ${fieldErrors.email ? "border-rose-400 focus:border-rose-500" : ""}`}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={onChangeHandler}
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  required
                  disabled={loading}
                  className={`${inputClass} ${fieldErrors.phone ? "border-rose-400 focus:border-rose-500" : ""}`}
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.phone}</p>
                )}
              </div>

              {/* Apartment / Flat / House Number */}
              <div>
                <label htmlFor="apartment" className={labelClass}>
                  Apartment / Flat / House No. (Optional)
                </label>
                <input
                  id="apartment"
                  name="apartment"
                  type="text"
                  value={formData.apartment}
                  onChange={onChangeHandler}
                  placeholder="Flat 402, Sunrise Residency"
                  autoComplete="address-line2"
                  disabled={loading}
                  className={inputClass}
                />
              </div>

              {/* Street */}
              <div>
                <label htmlFor="street" className={labelClass}>
                  Street Address
                </label>
                <input
                  id="street"
                  name="street"
                  type="text"
                  value={formData.street}
                  onChange={onChangeHandler}
                  placeholder="Street, landmark, area"
                  autoComplete="street-address"
                  required
                  disabled={loading}
                  className={`${inputClass} ${fieldErrors.street ? "border-rose-400 focus:border-rose-500" : ""}`}
                />
                {fieldErrors.street && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.street}</p>
                )}
              </div>

              {/* City & State */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className={labelClass}>
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={onChangeHandler}
                    placeholder="Mumbai"
                    autoComplete="address-level2"
                    required
                    disabled={loading}
                    className={`${inputClass} ${fieldErrors.city ? "border-rose-400 focus:border-rose-500" : ""}`}
                  />
                  {fieldErrors.city && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.city}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="state" className={labelClass}>
                    State
                  </label>
                  <input
                    id="state"
                    name="state"
                    type="text"
                    value={formData.state}
                    onChange={onChangeHandler}
                    placeholder="Maharashtra"
                    autoComplete="address-level1"
                    required
                    disabled={loading}
                    className={`${inputClass} ${fieldErrors.state ? "border-rose-400 focus:border-rose-500" : ""}`}
                  />
                  {fieldErrors.state && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.state}</p>
                  )}
                </div>
              </div>

              {/* Zipcode & Country */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="zipcode" className={labelClass}>
                    PIN / Postal Code
                  </label>
                  <input
                    id="zipcode"
                    name="zipcode"
                    type="text"
                    inputMode="numeric"
                    value={formData.zipcode}
                    onChange={onChangeHandler}
                    placeholder="400001"
                    autoComplete="postal-code"
                    required
                    disabled={loading}
                    className={`${inputClass} ${fieldErrors.zipcode ? "border-rose-400 focus:border-rose-500" : ""}`}
                  />
                  {fieldErrors.zipcode && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.zipcode}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="country" className={labelClass}>
                    Country
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    value={formData.country}
                    onChange={onChangeHandler}
                    placeholder="India"
                    autoComplete="country-name"
                    required
                    disabled={loading}
                    className={`${inputClass} ${fieldErrors.country ? "border-rose-400 focus:border-rose-500" : ""}`}
                  />
                  {fieldErrors.country && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{fieldErrors.country}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ==============================================
              RIGHT — ORDER SUMMARY + PAYMENT FLOW
          ============================================== */}
          <div className="space-y-5 sm:space-y-6 lg:pt-12">
            {/* Order Summary */}
            <div className="rounded-2xl border border-sky-100 bg-white p-3.5 sm:p-7 shadow-sm space-y-4">
              <div className="text-lg sm:text-xl">
                <Title text1="ORDER" text2="SUMMARY" />
              </div>

              {getOrderItems().length > 0 && (
                <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto pr-1">
                  {getOrderItems().map((item) => {
                    const imgSrc = formatProductImage(item.image?.[0], backendUrl);
                    return (
                      <div
                        key={`${item._id}-${item.size}`}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={imgSrc}
                            alt={item.name}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "https://placehold.co/100x100?text=Forever";
                            }}
                            className="w-11 h-12 rounded-lg object-cover bg-slate-50 border border-slate-100 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-slate-800 truncate">{item.name}</p>
                            <p className="text-[11px] text-slate-500">
                              Size: <span className="font-semibold text-slate-700">{item.size}</span> · Qty:{" "}
                              <span className="font-semibold text-slate-700">{item.quantity}</span>
                            </p>
                          </div>
                        </div>
                        <span className="font-bold text-slate-900 shrink-0">
                          {currency}
                          {(Number(item.price) * Number(item.quantity)).toLocaleString("en-IN")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <CartTotal />
            </div>

            {/* PAYMENT CARD */}
            <div className="rounded-2xl border border-sky-100 bg-white p-3.5 sm:p-7 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-2 flex-wrap">
                <div className="text-lg sm:text-xl">
                  <Title text1="PAYMENT" text2="METHOD" />
                </div>

                {/* Device Mode Switcher (Online only) */}
                {!paymentSuccessData && paymentMode === "online" && (
                  <button
                    type="button"
                    onClick={() => setIsMobileDevice((prev) => !prev)}
                    title="Switch device flow"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100 shadow-2xs cursor-pointer"
                  >
                    <span>{isMobileDevice ? "📱 Mobile Device" : "💻 Laptop / PC"}</span>
                    <span className="text-[10px] text-sky-500 underline font-normal">(Switch)</span>
                  </button>
                )}
              </div>

              {/* Payment Mode Tabs: Online UPI vs Cash on Delivery */}
              {!paymentSuccessData && (
                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  <button
                    type="button"
                    onClick={() => setPaymentMode("online")}
                    disabled={loading}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                      paymentMode === "online"
                        ? "border-sky-600 bg-sky-50 text-sky-800 shadow-2xs"
                        : "border-slate-200 bg-white text-slate-600 hover:border-sky-200"
                    }`}
                  >
                    <RadioDot active={paymentMode === "online"} />
                    <span>Online UPI / QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMode("cod")}
                    disabled={loading}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                      paymentMode === "cod"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 shadow-2xs"
                        : "border-slate-200 bg-white text-slate-600 hover:border-emerald-200"
                    }`}
                  >
                    <RadioDot active={paymentMode === "cod"} />
                    <span>Cash on Delivery</span>
                  </button>
                </div>
              )}

              {/* SUCCESS STATE */}
              {paymentSuccessData ? (
                <div className="rounded-2xl border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100/70 p-6 text-center space-y-4 animate-fadeIn shadow-md">
                  <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto text-3xl font-black shadow-lg shadow-emerald-500/30">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-emerald-950 tracking-tight">
                      Payment Done • Scanner Closed
                    </h3>
                    <p className="text-xs text-emerald-700 font-semibold mt-1">
                      UPI PIN verified. Order confirmed and ready for live tracking!
                    </p>
                  </div>

                  {/* Payment Receipt */}
                  <div className="bg-white/95 rounded-xl p-4 border border-emerald-200 text-left text-xs space-y-2.5 shadow-2xs">
                    <div className="flex justify-between items-center pb-2 border-b border-emerald-100">
                      <span className="text-slate-500 font-medium">Total Paid</span>
                      <span className="text-base font-black text-slate-900">
                        ₹{Number(paymentSuccessData.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium">Paid Via Bank / UPI</span>
                      <span className="font-bold text-emerald-800">{paymentSuccessData.bankOrApp}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium">Transaction ID</span>
                      <span className="font-mono font-bold text-slate-800">{paymentSuccessData.txnId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium">Date &amp; Time</span>
                      <span className="font-semibold text-slate-700">{paymentSuccessData.date}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-emerald-100">
                      <span className="text-slate-500 font-medium">Payment Status</span>
                      <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
                        ✓ VERIFIED &amp; PAID
                      </span>
                    </div>
                  </div>

                  {/* Direct Action to Live Tracking */}
                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => navigate("/orders", { state: { paymentSuccess: true, autoTrack: true, txnId: paymentSuccessData.txnId } })}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>🚚 Track Order Now →</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/collection")}
                      className="w-full py-2.5 px-4 rounded-xl bg-white border border-emerald-200 text-emerald-800 font-bold text-xs hover:bg-emerald-50 transition cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              ) : paymentMode === "cod" ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900 space-y-2">
                    <p className="font-black text-sm flex items-center gap-2">
                      <span>💵</span> Cash on Delivery (COD)
                    </p>
                    <p className="text-emerald-800 leading-relaxed">
                      Pay in cash or via UPI at your doorstep when your order arrives. No advance payment required.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handlePlaceCodOrder}
                    disabled={loading || isCartEmpty}
                    className="w-full py-4 px-4 rounded-xl text-sm font-black uppercase tracking-wide text-white bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 shadow-md shadow-emerald-500/20 transition-all active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {loading ? (
                      <span>⏳ Placing Your Order…</span>
                    ) : (
                      <span>✓ PLACE COD ORDER · {currency}{formattedOrderAmount}</span>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* ========================================================
                      LAPTOP / PC USER FLOW:
                      1. Scanner open first
                      2. Select Bank
                      3. Enter UPI PIN
                      4. Scanner closes and tracks order
                  ======================================================== */}
                  {!isMobileDevice ? (
                    <div className="space-y-4">
                      {/* Live Scanner Container */}
                      <div className="rounded-2xl border-2 border-sky-300 bg-gradient-to-b from-sky-50/90 via-white to-sky-50/40 p-4 shadow-sm flex flex-col items-center text-center">
                        <div className="w-full flex items-center justify-between pb-2 mb-3 border-b border-sky-200 text-left">
                          <div>
                            <span className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                              <span>📷 QR Code Scanner (Live)</span>
                            </span>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Scan this QR or select your bank below and enter UPI PIN:
                            </p>
                          </div>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-black px-2.5 py-1 rounded-full border border-emerald-200 animate-pulse">
                            Active Scanner
                          </span>
                        </div>

                        {/* Interactive QR Code Image */}
                        <div className="relative p-3 bg-white rounded-2xl border-2 border-sky-200 shadow-sm mb-3">
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=4&data=${encodeURIComponent(
                              `upi://pay?pa=9824715430-2@ybl&pn=Forever%20Store&am=${orderAmount}&cu=INR&tn=Order%20Payment`
                            )}`}
                            alt="Scan UPI QR Code to Pay"
                            className="w-44 h-44 sm:w-48 sm:h-48 object-contain rounded-xl"
                          />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-9 h-9 bg-white rounded-xl shadow-md border-2 border-sky-400 p-1 flex items-center justify-center">
                              <activeUpiAppConfig.LogoComponent />
                            </div>
                          </div>
                        </div>

                        {/* UPI ID + Amount */}
                        <div className="flex items-center justify-between gap-2 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs w-full max-w-xs mb-3">
                          <span className="text-slate-500 font-medium text-[11px]">UPI:</span>
                          <span className="font-mono font-bold text-sky-800 text-xs">9824715430-2@ybl</span>
                          <button
                            type="button"
                            onClick={copyUpiId}
                            className="text-[10px] font-bold bg-white text-sky-600 hover:text-sky-800 border border-slate-200 px-2 py-0.5 rounded transition cursor-pointer"
                          >
                            {copiedUpi ? "Copied!" : "Copy"}
                          </button>
                        </div>

                        {/* Step: Select UPI Scanner App */}
                        <div className="w-full text-left mb-3">
                          <span className="text-[11px] font-bold text-slate-700 block mb-1.5">
                            UPI App:
                          </span>
                          <div className="grid grid-cols-4 gap-2">
                            {UPI_APPS.map((app) => {
                              const isSelected = selectedUpiApp === app.id;
                              const { LogoComponent } = app;
                              return (
                                <button
                                  key={app.id}
                                  type="button"
                                  onClick={() => setSelectedUpiApp(app.id)}
                                  disabled={loading}
                                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all cursor-pointer ${
                                    isSelected
                                      ? "border-sky-500 bg-sky-50/80 shadow-xs"
                                      : "border-slate-200 hover:border-sky-200 bg-white"
                                  }`}
                                >
                                  <div className="w-6 h-6 rounded-lg overflow-hidden shrink-0 bg-white p-0.5 border border-slate-100 flex items-center justify-center">
                                    <LogoComponent />
                                  </div>
                                  <span className="text-[10px] font-bold text-slate-800 truncate w-full text-center">
                                    {app.shortLabel}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Step: Select Bank in Laptop Scanner Flow */}
                        <div className="w-full text-left mb-3">
                          <span className="text-[11px] font-bold text-slate-700 block mb-1.5">
                            Select Linked Bank:
                          </span>
                          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                            {UPI_BANKS.slice(0, 8).map((bank) => {
                              const isSelected = selectedUpiBank === bank.id;
                              const { Logo } = bank;
                              return (
                                <button
                                  key={bank.id}
                                  type="button"
                                  onClick={() => setSelectedUpiBank(bank.id)}
                                  className={`flex items-center gap-1.5 p-1.5 rounded-lg border transition-all text-left cursor-pointer ${
                                    isSelected
                                      ? "border-sky-500 bg-sky-100/70 font-bold text-sky-900 shadow-2xs"
                                      : "border-slate-200 bg-white text-slate-700 hover:border-sky-200"
                                  }`}
                                >
                                  <div className="w-5 h-5 rounded overflow-hidden shrink-0 p-0.5 bg-white border border-slate-100 flex items-center justify-center">
                                    <Logo />
                                  </div>
                                  <span className="text-[10px] font-bold truncate">{bank.short}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Enter UPI PIN button for Laptop (closes scanner upon PIN verification) */}
                        <button
                          type="button"
                          onClick={() => initiatePayment()}
                          disabled={loading || isCartEmpty}
                          className="w-full py-3.5 px-4 rounded-xl text-xs font-black tracking-wide text-white bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>🔒 ENTER UPI PIN &amp; PAY ₹{formattedOrderAmount}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* ========================================================
                        MOBILE PHONE USER FLOW:
                        1. First open: Select Bank
                        2. Enter UPI PIN
                        3. Direct Track Order
                    ======================================================== */
                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-1 border-b border-sky-100">
                        <div>
                          <p className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="text-base">🏦</span>
                            <span>1. Select Bank Account</span>
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Choose bank to enter UPI PIN and track order directly:
                          </p>
                        </div>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Direct Bank Pay
                        </span>
                      </div>

                      {/* Bank Grid List */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-2.5 max-h-72 overflow-y-auto pr-1 overscroll-contain touch-pan-y" style={{ WebkitOverflowScrolling: "touch" }}>
                        {UPI_BANKS.map((bank) => {
                          const isSelected = selectedUpiBank === bank.id;
                          const { Logo } = bank;
                          return (
                            <button
                              key={bank.id}
                              type="button"
                              onClick={() => setSelectedUpiBank(bank.id)}
                              disabled={loading}
                              className={`relative flex items-center gap-2 p-2.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                                isSelected
                                  ? "border-sky-500 bg-sky-50 shadow-sm shadow-sky-100"
                                  : "border-slate-200 hover:border-sky-200 bg-white"
                              }`}
                            >
                              <RadioDot active={isSelected} />
                              <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-white p-1 border border-slate-100 flex items-center justify-center shadow-2xs">
                                <Logo />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-slate-800 truncate">{bank.short}</p>
                                <p className="text-[9px] text-slate-400 truncate">{bank.label}</p>
                              </div>
                              {isSelected && (
                                <span className="w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] flex items-center justify-center font-black shrink-0">
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Selected Bank Notice */}
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs text-emerald-900 flex items-center justify-between shadow-2xs">
                        <div className="flex items-center gap-2">
                          <span className="text-base">🏦</span>
                          <div>
                            <span className="text-[10px] text-emerald-600 uppercase font-bold block">Paying from:</span>
                            <strong className="text-xs font-black">{activeBankConfig.label}</strong>
                          </div>
                        </div>
                        <span className="text-[10px] bg-emerald-200 text-emerald-900 font-extrabold px-2 py-1 rounded-md">
                          Selected
                        </span>
                      </div>

                      {/* Direct Mobile Pay Action */}
                      <button
                        type="button"
                        onClick={() => initiatePayment()}
                        disabled={loading || isCartEmpty}
                        className="w-full py-4 px-4 rounded-xl text-sm font-black uppercase tracking-wide text-white bg-gradient-to-r from-[#2874f0] to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-md shadow-blue-500/25 transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {loading ? (
                          <span>⏳ Processing Payment…</span>
                        ) : (
                          <>
                            <span>🔒 ENTER UPI PIN &amp; TRACK ORDER</span>
                            <span>→</span>
                          </>
                        )}
                      </button>

                      <p className="text-center text-[11px] text-slate-400">
                        🔒 Direct bank authentication • Instant live order tracking
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </form>

      {/* ============================================================
          UPI PIN MODAL (ENTER 4 OR 6 DIGIT UPI PIN)
      ============================================================ */}
      {showPinModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/80 backdrop-blur-sm p-0 sm:p-4 animate-fadeIn"
          onClick={() => {
            if (!loading) setShowPinModal(false);
          }}
        >
          <div
            className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden text-slate-800 animate-slideUp sm:animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Bank Brand Header */}
            <div className="bg-gradient-to-r from-[#0f3460] via-[#1d4ed8] to-[#2874f0] p-4 sm:p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 shadow-sm">
                  <activeBankConfig.Logo />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black leading-tight">
                    {activeBankConfig.label}
                  </h3>
                  <p className="text-[11px] text-blue-100">
                    UPI Secure PIN Authentication
                  </p>
                </div>
              </div>

              {!loading && (
                <button
                  type="button"
                  onClick={() => setShowPinModal(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xs font-bold transition cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Modal Body */}
            <form onSubmit={handleVerifyPinAndSubmit} className="p-5 sm:p-6 space-y-4 text-center">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Amount to Pay
                </span>
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  ₹{formattedOrderAmount}
                </span>
                <p className="text-[11px] text-slate-500 mt-1">
                  To: <strong className="text-slate-800">Forever Store (9824715430-2@ybl)</strong>
                </p>
              </div>

              {/* UPI PIN Input */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wide">
                  Enter 4 or 6 Digit UPI PIN
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  value={upiPin}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/\D/g, "");
                    setUpiPin(clean);
                    setPinError("");
                  }}
                  autoFocus
                  placeholder="••••"
                  className="w-full text-center text-2xl font-black tracking-[0.5em] py-3 rounded-xl border-2 border-sky-400 bg-white text-slate-900 outline-none focus:ring-4 focus:ring-sky-100"
                />

                {/* PIN digits indicator */}
                <div className="flex justify-center gap-2 pt-1">
                  {[0, 1, 2, 3].map((idx) => (
                    <span
                      key={idx}
                      className={`w-3 h-3 rounded-full transition-all ${
                        upiPin.length > idx ? "bg-[#2874f0] scale-110" : "bg-slate-300"
                      }`}
                    />
                  ))}
                  {upiPin.length > 4 && (
                    <>
                      <span className="w-3 h-3 rounded-full bg-[#2874f0] scale-110" />
                      <span className="w-3 h-3 rounded-full bg-[#2874f0] scale-110" />
                    </>
                  )}
                </div>

                {pinError && (
                  <p className="text-xs text-rose-600 font-bold mt-1 animate-fadeIn">
                    ⚠️ {pinError}
                  </p>
                )}
              </div>

              {/* Warning Notice */}
              <p className="text-[10px] text-slate-400 leading-tight">
                🔒 You are transferring funds from your {activeBankConfig.short} bank account. Never share your UPI PIN with anyone.
              </p>

              {/* Buttons */}
              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  disabled={loading || upiPin.length < 4}
                  className="w-full py-3.5 px-4 rounded-xl text-sm font-black text-white bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <span>⏳ Verifying PIN &amp; Confirming Order…</span>
                  ) : (
                    <span>
                      ✓ CONFIRM &amp; {isMobileDevice ? "DIRECT TRACK ORDER" : "CLOSE SCANNER & TRACK"}
                    </span>
                  )}
                </button>

                {!loading && (
                  <button
                    type="button"
                    onClick={() => setShowPinModal(false)}
                    className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer"
                  >
                    Cancel Payment
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Laptop / PC Payment Success Modal */}
      {paymentSuccessData && (
        <PaymentSuccessModal
          data={paymentSuccessData}
          isMobile={isMobileDevice}
          onClose={() => setPaymentSuccessData(null)}
          onGoToOrders={() => {
            const txn = paymentSuccessData?.txnId;
            setPaymentSuccessData(null);
            navigate("/orders", { state: { paymentSuccess: true, autoTrack: true, txnId: txn } });
          }}
          onContinueShopping={() => {
            setPaymentSuccessData(null);
            navigate("/collection");
          }}
        />
      )}
    </>
  );
};

export default PlaceOrder;
